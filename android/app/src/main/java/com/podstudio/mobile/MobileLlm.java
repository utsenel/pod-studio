package com.podstudio.mobile;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Context;
import android.content.SharedPreferences;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.text.InputType;
import android.util.Base64;
import android.view.WindowManager;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.TextView;
import androidx.webkit.JavaScriptReplyProxy;
import org.json.JSONObject;
import org.json.JSONArray;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;
import javax.net.ssl.HttpsURLConnection;
import java.net.URI;
import java.net.URL;
import java.security.KeyStore;
import java.nio.charset.StandardCharsets;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

// Native-only private HTTPS bridge or explicitly selected personal OpenRouter free mode.
final class MobileLlm {
    private static final String ALIAS="pod-studio-mobile-pair-v1";
    private static final String[] PROVIDERS={"openai","openrouter","groq","custom"};
    private final Activity activity;
    private final SharedPreferences prefs;
    private final ExecutorService executor=Executors.newSingleThreadExecutor();
    private boolean busy,closed;
    private AlertDialog dialog;
    MobileLlm(Activity activity){this.activity=activity;this.prefs=activity.getSharedPreferences("pod-mobile-pair",Context.MODE_PRIVATE);}
    static String origin(String raw) throws Exception {
        URI u=new URI(raw.trim());
        if(!"https".equalsIgnoreCase(u.getScheme())||u.getHost()==null||u.getUserInfo()!=null||u.getQuery()!=null||u.getFragment()!=null||!(u.getPath().isEmpty()||"/".equals(u.getPath()))||u.getPort()==0||u.getPort()>65535)throw new Exception("origin");
        return new URI("https",null,u.getHost(),u.getPort(),null,null,null).toASCIIString();
    }
    private static boolean tokenValid(String token){return token!=null&&token.matches("[a-f0-9]{64}");}
    private SecretKey key() throws Exception {
        KeyStore store=KeyStore.getInstance("AndroidKeyStore");store.load(null);
        if(store.containsAlias(ALIAS))return (SecretKey)store.getKey(ALIAS,null);
        KeyGenerator gen=KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES,"AndroidKeyStore");
        gen.init(new KeyGenParameterSpec.Builder(ALIAS,KeyProperties.PURPOSE_ENCRYPT|KeyProperties.PURPOSE_DECRYPT)
          .setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).setKeySize(256).build());
        return gen.generateKey();
    }
    private void store(String origin,String token) throws Exception {
        if(!tokenValid(token))throw new Exception("token");
        seal(new JSONObject().put("origin",origin).put("token",token));
    }
    private void seal(JSONObject record) throws Exception {
        Cipher c=Cipher.getInstance("AES/GCM/NoPadding");c.init(Cipher.ENCRYPT_MODE,key());
        byte[] ciphertext=c.doFinal(record.toString().getBytes(StandardCharsets.UTF_8));
        if(!prefs.edit().putString("iv",Base64.encodeToString(c.getIV(),Base64.NO_WRAP)).putString("sealed",Base64.encodeToString(ciphertext,Base64.NO_WRAP)).commit())throw new Exception("storage");
    }
    private JSONObject read() throws Exception {
        String data=prefs.getString("sealed",null),iv=prefs.getString("iv",null);
        if(data==null||iv==null)throw new Exception("not paired");
        Cipher c=Cipher.getInstance("AES/GCM/NoPadding");c.init(Cipher.DECRYPT_MODE,key(),new GCMParameterSpec(128,Base64.decode(iv,Base64.DEFAULT)));
        JSONObject pair=new JSONObject(new String(c.doFinal(Base64.decode(data,Base64.DEFAULT)),StandardCharsets.UTF_8));
        if(direct(pair)){
            if(!FreeOpenRouterPolicy.ORIGIN.equals(pair.getString("origin"))||!FreeOpenRouterPolicy.validKey(pair.getString("token")))throw new Exception("pair");
        }else if(pair.has("mode")||!origin(pair.getString("origin")).equals(pair.getString("origin"))||!tokenValid(pair.getString("token")))throw new Exception("pair");
        return pair;
    }
    private void forget() throws Exception {
        if(!prefs.edit().clear().commit())throw new Exception("storage");
        KeyStore store=KeyStore.getInstance("AndroidKeyStore");store.load(null);if(store.containsAlias(ALIAS))store.deleteEntry(ALIAS);
    }
    private static JSONObject msg(String k,String v){try{return new JSONObject().put(k,v);}catch(Exception e){return new JSONObject();}}
    private void complete(JavaScriptReplyProxy reply,JSONObject result){
        busy=false;if(!closed)try{reply.postMessage(result.toString());}catch(Exception ignored){}
    }
    void handle(String raw,JavaScriptReplyProxy reply){
        if(closed)return;
        if(busy){reply.postMessage(msg("error","Önceki mobil işlem sürüyor.").toString());return;}
        try{
            if(raw.length()>20000)throw new Exception("request");
            JSONObject req=new JSONObject(raw);String op=req.getString("op");
            if("settings".equals(op)&&req.length()==1){busy=true;settings(reply);return;}
            if("config".equals(op)&&req.length()==1){busy=true;network(reply,null,null);return;}
            if("generate".equals(op)&&req.length()==3){
                String provider=req.getString("provider"),prompt=req.getString("prompt").trim();
                boolean valid=false;for(String p:PROVIDERS)if(p.equals(provider))valid=true;
                if(!valid||prompt.isEmpty()||prompt.length()>4000)throw new Exception("prompt");
                busy=true;
                JSONObject pair;try{pair=read();}catch(Exception e){complete(reply,msg("error","Önce Mobil API bağlantısını ayarla."));return;}
                boolean free=direct(pair);
                if(free&&!FreeOpenRouterPolicy.allowedProvider(provider)){complete(reply,msg("error","Ücretsiz modda yalnız OpenRouter seçilebilir."));return;}
                dialog=new AlertDialog.Builder(activity).setTitle("Model isteğini onayla")
                 .setMessage(pair.getString("origin")+"\nSağlayıcı: "+provider+(free?"\nYalnız openrouter/free; prompt OpenRouter'a gönderilir. Ücretsiz kota geçerlidir.":"\nBu istek ücret oluşturabilir.")+"\n\n"+prompt)
                 .setPositiveButton("Gönder",(d,w)->network(reply,provider,prompt))
                 .setNegativeButton("İptal",(d,w)->complete(reply,msg("error","İstek iptal edildi.")))
                 .setOnCancelListener(d->complete(reply,msg("error","İstek iptal edildi."))).create();
                dialog.show();return;
            }
            throw new Exception("operation");
        }catch(Exception e){complete(reply,msg("error","Geçersiz mobil API işlemi."));}
    }
    private static boolean direct(JSONObject pair){return "openrouter-free".equals(pair.optString("mode"));}
    private void settings(JavaScriptReplyProxy reply){
        dialog=new AlertDialog.Builder(activity).setTitle("Mobil AI bağlantısı")
          .setItems(new String[]{"OpenRouter ücretsiz · sunucusuz","Özel HTTPS köprüsü"},(d,which)->{if(which==0)directSettings(reply);else bridgeSettings(reply);})
          .setNegativeButton("İptal",(d,w)->complete(reply,msg("message","Ayarlar değiştirilmedi.")))
          .setOnCancelListener(d->complete(reply,msg("message","Ayarlar değiştirilmedi."))).create();
        dialog.show();
    }
    private void directSettings(JavaScriptReplyProxy reply){
        LinearLayout layout=new LinearLayout(activity);layout.setOrientation(LinearLayout.VERTICAL);int pad=(int)(20*activity.getResources().getDisplayMetrics().density);layout.setPadding(pad,0,pad,0);
        TextView info=new TextView(activity);info.setText("Kendi OpenRouter hesabında API anahtarı oluştur (openrouter.ai/settings/keys). Sadece openrouter/free kullanılır; ücretli modele geçilmez. Anahtar Android Keystore ile şifrelenir, web ekranına verilmez. İstekler OpenRouter'a gider; hassas veri gönderme.");
        EditText code=new EditText(activity);code.setSingleLine(true);code.setInputType(InputType.TYPE_CLASS_TEXT|InputType.TYPE_TEXT_VARIATION_PASSWORD);code.setHint("Kişisel OpenRouter API anahtarı");code.setSaveEnabled(false);
        if(android.os.Build.VERSION.SDK_INT>=26)code.setImportantForAutofill(android.view.View.IMPORTANT_FOR_AUTOFILL_NO);
        layout.addView(info);layout.addView(code);
        dialog=new AlertDialog.Builder(activity).setTitle("OpenRouter ücretsiz bağlantı").setView(layout)
          .setPositiveButton("Kaydet",null).setNeutralButton("Bağlantıyı sil",null)
          .setNegativeButton("İptal",(d,w)->complete(reply,msg("message","Ayarlar değiştirilmedi.")))
          .setOnCancelListener(d->complete(reply,msg("message","Ayarlar değiştirilmedi."))).create();
        if(dialog.getWindow()!=null)dialog.getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
        dialog.show();
        dialog.getButton(AlertDialog.BUTTON_POSITIVE).setOnClickListener(v->{
            try{
                String t=code.getText().toString().trim();
                if(!FreeOpenRouterPolicy.validKey(t)){code.setError("Kendi sk-or-v1- anahtarını gir.");return;}
                seal(new JSONObject().put("mode","openrouter-free").put("origin",FreeOpenRouterPolicy.ORIGIN).put("token",t));
                code.setText("");dialog.dismiss();complete(reply,msg("message","OpenRouter ücretsiz yapılandırıldı. API bağlantısını kontrol et, sonra Modeli test et."));
            }catch(Exception e){code.setError("Güvenli kayıt başarısız.");}
        });
        dialog.getButton(AlertDialog.BUTTON_NEUTRAL).setOnClickListener(v->{try{forget();code.setText("");dialog.dismiss();complete(reply,msg("message","Mobil bağlantı silindi."));}catch(Exception e){code.setError("Bağlantı silinemedi.");}});
    }
    private void bridgeSettings(JavaScriptReplyProxy reply){
        LinearLayout layout=new LinearLayout(activity);layout.setOrientation(LinearLayout.VERTICAL);int pad=(int)(20*activity.getResources().getDisplayMetrics().density);layout.setPadding(pad,0,pad,0);
        TextView info=new TextView(activity);info.setText("Kendi POD Studio HTTPS köprüsünün adresini ve 64 karakterlik mobil eşleştirme kodunu gir. OpenAI/Groq/OpenRouter anahtarını buraya yazma.");
        EditText address=new EditText(activity);address.setSingleLine(true);address.setInputType(InputType.TYPE_CLASS_TEXT|InputType.TYPE_TEXT_VARIATION_URI);address.setHint("https://pod.example.com");
        try{JSONObject pair=read();if(!direct(pair))address.setText(pair.getString("origin"));}catch(Exception ignored){}
        EditText code=new EditText(activity);code.setSingleLine(true);code.setInputType(InputType.TYPE_CLASS_TEXT|InputType.TYPE_TEXT_VARIATION_PASSWORD);code.setHint("Mobil eşleştirme kodu");
        layout.addView(info);layout.addView(address);layout.addView(code);
        dialog=new AlertDialog.Builder(activity).setTitle("Mobil API bağlantısı").setView(layout)
          .setPositiveButton("Kaydet",null).setNeutralButton("Bağlantıyı sil",null)
          .setNegativeButton("İptal",(d,w)->complete(reply,msg("message","Ayarlar değiştirilmedi.")))
          .setOnCancelListener(d->complete(reply,msg("message","Ayarlar değiştirilmedi."))).create();
        if(dialog.getWindow()!=null)dialog.getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
        dialog.show();
        dialog.getButton(AlertDialog.BUTTON_POSITIVE).setOnClickListener(v->{
            try{String o=origin(address.getText().toString()),t=code.getText().toString().trim();if(!tokenValid(t)){code.setError("64 küçük harfli hex karakter gerekli.");return;}
                store(o,t);code.setText("");dialog.dismiss();complete(reply,msg("message","Mobil bağlantı kaydedildi. API bağlantısını kontrol et."));
            }catch(Exception e){address.setError("Geçerli HTTPS köprüsü veya güvenli kayıt gerekli.");}
        });
        dialog.getButton(AlertDialog.BUTTON_NEUTRAL).setOnClickListener(v->{try{forget();code.setText("");dialog.dismiss();complete(reply,msg("message","Mobil bağlantı silindi."));}catch(Exception e){code.setError("Bağlantı silinemedi.");}});
    }
    private void network(JavaScriptReplyProxy reply,String provider,String prompt){
        executor.execute(()->{
            JSONObject result;
            JSONObject pair=null;
            try{pair=read();}catch(Exception ignored){}
            if(pair==null)result=msg("error","Mobil eşleştirme yok veya güvenli kayıt okunamadı. Mobil API bağlantısını yeniden eşleştir.");
            else try{result=direct(pair)?requestFree(pair,provider,prompt):request(pair,provider,prompt);}
            catch(Exception e){result=msg("error",MobileConnectionErrors.transport(e,direct(pair)));}
            final JSONObject output=result;
            activity.runOnUiThread(()->complete(reply,output));
        });
    }
    private JSONObject requestFree(JSONObject pair,String provider,String prompt) throws Exception {
        if(provider==null)return new JSONObject().put("providers",new JSONArray().put(new JSONObject().put("id","openrouter").put("label","OpenRouter · ücretsiz").put("model",FreeOpenRouterPolicy.MODEL)));
        if(!FreeOpenRouterPolicy.allowedProvider(provider))return msg("error","Ücretsiz modda yalnız OpenRouter seçilebilir.");
        // Local best-effort call cap; provider account quotas are authoritative.
        long now=System.currentTimeMillis(),last=prefs.getLong("freeLast",0),window=prefs.getLong("freeWindow",0);
        int count=prefs.getInt("freeCount",0);
        if(!FreeOpenRouterPolicy.mayCall(now,last,window,count))return msg("error","İstek sınırı: 3 saniye aralık, saatte en fazla 20.");
        if(now-window>=3600000){window=now;count=0;}
        if(!prefs.edit().putLong("freeLast",now).putLong("freeWindow",window).putInt("freeCount",count+1).commit())return msg("error","İstek sınırı güvenli kaydedilemedi.");
        String token=pair.getString("token");
        HttpsURLConnection conn=(HttpsURLConnection)new URL(FreeOpenRouterPolicy.ENDPOINT).openConnection();
        try{
            conn.setInstanceFollowRedirects(false);conn.setConnectTimeout(10000);conn.setReadTimeout(35000);conn.setUseCaches(false);
            conn.setRequestProperty("Accept","application/json");conn.setRequestProperty("Authorization","Bearer "+token);
            conn.setRequestMethod("POST");conn.setDoOutput(true);conn.setRequestProperty("Content-Type","application/json");
            JSONArray messages=new JSONArray().put(new JSONObject().put("role","system").put("content","Assist a print-on-demand seller with original design and draft listings. Follow the requested JSON format. Never invent market metrics or claim rights clearance. No publishing or purchases.")).put(new JSONObject().put("role","user").put("content",prompt));
            JSONObject requestBody=new JSONObject().put("model",FreeOpenRouterPolicy.MODEL).put("messages",messages).put("stream",false).put("max_tokens",1200);
            boolean jsonOutput=FreeOpenRouterPolicy.requiresJson(prompt);
            if(jsonOutput){
                requestBody.put("response_format",new JSONObject().put("type","json_object"));
                requestBody.put("provider",new JSONObject().put("require_parameters",true));
            }
            byte[] body=requestBody.toString().getBytes(StandardCharsets.UTF_8);
            conn.setFixedLengthStreamingMode(body.length);
            try(OutputStream out=conn.getOutputStream()){out.write(body);}
            int status=conn.getResponseCode();
            if(status!=200){
                if(status==401||status==403)return msg("error","OpenRouter anahtarı veya izin geçersiz. Mobil ayarlardan yeniden bağlan.");
                if(status==429)return msg("error","OpenRouter ücretsiz kota veya hız sınırı.");
                if(status==402)return msg("error","OpenRouter hesap/model erişimi uygun değil. Ücretli modele geçilmedi.");
                if(jsonOutput&&(status==400||status==404||status==503))return msg("error","Şu anda uygun ücretsiz JSON modeli kullanılamıyor veya istek reddedildi. Ücretli modele geçilmedi; otomatik tekrar yok.");
                return msg("error","OpenRouter ücretsiz model isteği başarısız. Otomatik tekrar yok.");
            }
            String type=conn.getContentType();if(type==null||!type.toLowerCase(java.util.Locale.ROOT).startsWith("application/json"))throw new Exception("type");
            long deadline=android.os.SystemClock.elapsedRealtime()+40000;
            ByteArrayOutputStream bytes=new ByteArrayOutputStream();
            try(InputStream in=conn.getInputStream()){byte[] b=new byte[4096];int n;while((n=in.read(b))!=-1){if(bytes.size()+n>524288||android.os.SystemClock.elapsedRealtime()>deadline)throw new Exception("bound");bytes.write(b,0,n);}}
            JSONObject raw=new JSONObject(new String(bytes.toByteArray(),StandardCharsets.UTF_8));
            if(raw.has("error"))return msg("error","OpenRouter ücretsiz model yanıtı başarısız.");
            JSONObject choice=raw.getJSONArray("choices").getJSONObject(0);
            JSONObject message=choice.getJSONObject("message");
            String reason=choice.isNull("finish_reason")?null:choice.optString("finish_reason","");
            boolean refused=!message.isNull("refusal")&&!message.optString("refusal","").isEmpty();
            JSONArray calls=message.optJSONArray("tool_calls");
            boolean tools=!message.isNull("tool_calls")&&(calls==null||calls.length()>0);
            if(FreeOpenRouterPolicy.rejectOutput(reason,refused,tools,!message.isNull("function_call")))return msg("error","Model yanıtı yarım kaldı veya sağlayıcı tarafından reddedildi. Tasarım/ilan kaydedilmedi; otomatik tekrar yok.");
            Object value=message.opt("content");
            if(!(value instanceof String)||!FreeOpenRouterPolicy.safeAnswer((String)value,token))return msg("error","Model yanıtı geçersiz veya güvenli değil.");
            JSONObject usage=new JSONObject(),u=raw.optJSONObject("usage");if(u!=null){long t=u.optLong("total_tokens",-1);if(t>=0&&t<=10000000)usage.put("total_tokens",t);}
            return new JSONObject().put("provider",provider).put("text",value).put("model",FreeOpenRouterPolicy.MODEL).put("usage",usage);
        }finally{conn.disconnect();}
    }
    private JSONObject request(JSONObject pair,String provider,String prompt) throws Exception {
        String endpoint=origin(pair.getString("origin"))+"/api/mobile/llm/"+(provider==null?"config":"generate");
        HttpsURLConnection conn=(HttpsURLConnection)new URL(endpoint).openConnection();
        try{
            conn.setInstanceFollowRedirects(false);conn.setConnectTimeout(10000);conn.setReadTimeout(40000);conn.setUseCaches(false);
            conn.setRequestProperty("Accept","application/json");conn.setRequestProperty("Authorization","Bearer "+pair.getString("token"));
            conn.setRequestMethod(provider==null?"GET":"POST");
            if(provider!=null){
                byte[] body=new JSONObject().put("provider",provider).put("prompt",prompt).toString().getBytes(StandardCharsets.UTF_8);
                conn.setDoOutput(true);conn.setRequestProperty("Content-Type","application/json");conn.setFixedLengthStreamingMode(body.length);
                try(OutputStream out=conn.getOutputStream()){out.write(body);}
            }
            int status=conn.getResponseCode();
            if(status!=200)return msg("error",MobileConnectionErrors.http(status,status==502?knownError(conn):null));
            String type=conn.getContentType();if(type==null||!type.toLowerCase(java.util.Locale.ROOT).startsWith("application/json"))throw new Exception("type");
            long deadline=android.os.SystemClock.elapsedRealtime()+45000;
            ByteArrayOutputStream bytes=new ByteArrayOutputStream();
            try(InputStream in=conn.getInputStream()){byte[] b=new byte[4096];int n;while((n=in.read(b))!=-1){if(bytes.size()+n>524288||android.os.SystemClock.elapsedRealtime()>deadline)throw new Exception("bound");bytes.write(b,0,n);}}
            JSONObject raw=new JSONObject(new String(bytes.toByteArray(),StandardCharsets.UTF_8));
            if(provider==null){
                JSONArray items=raw.getJSONArray("providers"),clean=new JSONArray();if(items.length()>4)throw new Exception("providers");
                for(int i=0;i<items.length();i++){
                    JSONObject item=items.getJSONObject(i);String id=item.getString("id"),label=item.getString("label"),model=item.getString("model");
                    boolean allowed=false;for(String p:PROVIDERS)if(p.equals(id))allowed=true;
                    if(!allowed||label.length()>120||model.length()>160)throw new Exception("provider");
                    clean.put(new JSONObject().put("id",id).put("label",label).put("model",model));
                }
                return new JSONObject().put("providers",clean);
            }
            String text=raw.getString("text"),model=raw.getString("model");if(text.trim().isEmpty()||text.length()>16000||model.length()>160||!provider.equals(raw.getString("provider")))throw new Exception("answer");
            JSONObject usage=new JSONObject(),u=raw.optJSONObject("usage");if(u!=null){long t=u.optLong("total_tokens",-1);if(t>=0&&t<=10000000)usage.put("total_tokens",t);}
            return new JSONObject().put("provider",provider).put("text",text).put("model",model).put("usage",usage);
        }finally{conn.disconnect();}
    }
    // Never forward arbitrary remote error text, even from a configured bridge.
    private String knownError(HttpsURLConnection conn){
        String type=conn.getContentType();
        if(type==null||!type.toLowerCase(java.util.Locale.ROOT).startsWith("application/json"))return null;
        try(InputStream in=conn.getErrorStream()){
            if(in==null)return null;
            long deadline=android.os.SystemClock.elapsedRealtime()+5000;
            ByteArrayOutputStream bytes=new ByteArrayOutputStream();byte[] b=new byte[1024];int n;
            while((n=in.read(b))!=-1){
                if(bytes.size()+n>4096||android.os.SystemClock.elapsedRealtime()>deadline)return null;
                bytes.write(b,0,n);
            }
            String e=new JSONObject(new String(bytes.toByteArray(),StandardCharsets.UTF_8)).optString("error","");
            return "Sağlayıcı kimlik/izin hatası.".equals(e)?e:null;
        }catch(Exception ignored){return null;}
    }
    void close(){closed=true;executor.shutdownNow();if(dialog!=null)dialog.dismiss();}
}
