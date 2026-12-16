package com.podstudio.mobile;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.util.Base64;
import android.webkit.*;
import android.widget.Toast;
import android.view.View;
import androidx.webkit.WebViewAssetLoader;
import androidx.webkit.WebViewCompat;
import androidx.webkit.WebViewFeature;
import org.json.JSONObject;
import java.io.*;
import java.util.Collections;
import java.util.Set;

public final class MainActivity extends Activity {
    private static final String ORIGIN = "https://appassets.androidplatform.net";
    private static final String START = ORIGIN + "/assets/index.html";
    private static final int PICK = 40, SAVE = 41;
    private static final long MAX_BYTES = 128L * 1024 * 1024;
    private static final Set<String> MIME = Set.of("application/zip", "image/png", "application/json", "text/plain");
    private WebView web;
    private MobileLlm mobileLlm;
    private ValueCallback<Uri[]> picker;
    private File pending;
    private FileOutputStream stream;
    private long received, expected;
    private String fileName, mime;
    private boolean saving;
    private void notifyUser(String s) { Toast.makeText(this, s, Toast.LENGTH_LONG).show(); }
    private boolean local(Uri u) { return "https".equals(u.getScheme()) && "appassets.androidplatform.net".equals(u.getHost()) && u.getPort() == -1 && u.getPath()!=null && u.getPath().startsWith("/assets/"); }
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        setContentView(web);
        // Android 15 edge-to-edge: respect system bars and keyboard insets.
        web.setOnApplyWindowInsetsListener((v,i) -> {
            if (android.os.Build.VERSION.SDK_INT >= 30) { android.graphics.Insets b = i.getInsets(android.view.WindowInsets.Type.systemBars() | android.view.WindowInsets.Type.displayCutout() | android.view.WindowInsets.Type.ime()); v.setPadding(b.left,b.top,b.right,b.bottom); }
            else v.setPadding(i.getSystemWindowInsetLeft(),i.getSystemWindowInsetTop(),i.getSystemWindowInsetRight(),i.getSystemWindowInsetBottom());
            return i;
        });
        web.requestApplyInsets();
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(true); // user-selected document input only
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setSupportMultipleWindows(false);
        WebView.setWebContentsDebuggingEnabled(false);
        WebViewAssetLoader loader = new WebViewAssetLoader.Builder().addPathHandler("/assets/",new WebViewAssetLoader.AssetsPathHandler(this)).build();
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u=r.getUrl();
                if (local(u)) { WebResourceResponse response=loader.shouldInterceptRequest(u); if(response!=null)return response; }
                return new WebResourceResponse("text/plain","UTF-8",403,"Blocked",Collections.emptyMap(),new ByteArrayInputStream(new byte[0]));
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u=r.getUrl(); if(local(u))return false;
                if(r.isForMainFrame() && r.hasGesture() && "https".equals(u.getScheme()) && (Set.of("www.etsy.com","printify.com").contains(u.getHost()) || ("chatgpt.com".equals(u.getHost()) && u.getPort()==-1 && "/".equals(u.getPath()) && u.getQuery()==null && u.getFragment()==null && u.getUserInfo()==null))) {
                    try {startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(Exception e){notifyUser("Tarayıcı açılamadı.");}
                }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if(picker!=null)picker.onReceiveValue(null); picker=cb;
                try {Intent intent=new Intent(Intent.ACTION_OPEN_DOCUMENT);intent.addCategory(Intent.CATEGORY_OPENABLE);intent.setType("*/*");intent.putExtra(Intent.EXTRA_MIME_TYPES,new String[]{"image/png","image/jpeg","image/webp","application/json","text/plain"});startActivityForResult(intent,PICK);return true;}
                catch(Exception e){picker.onReceiveValue(null);picker=null;return false;}
            }
            @Override public boolean onJsConfirm(WebView view,String url,String message,JsResult result){new AlertDialog.Builder(MainActivity.this).setMessage(message).setPositiveButton("Onayla",(d,w)->result.confirm()).setNegativeButton("İptal",(d,w)->result.cancel()).setOnCancelListener(d->result.cancel()).show();return true;}
        });
        if (WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER)) {
            mobileLlm=new MobileLlm(this);
            WebViewCompat.addWebMessageListener(web,"PodLlm",Collections.singleton(ORIGIN),(v,message,source,isMain,reply)-> {
                if(!isMain || !ORIGIN.equals(source.toString()) || !START.equals(v.getUrl()) || message.getData()==null)return;
                mobileLlm.handle(message.getData(),reply);
            });
            WebViewCompat.addWebMessageListener(web,"PodAndroid",Collections.singleton(ORIGIN),(v,message,source,isMain,reply)-> {
                if(!isMain || !ORIGIN.equals(source.toString()) || message.getData()==null) {return;}
                try { reply.postMessage(handle(new JSONObject(message.getData()))); }
                catch(Exception e) {if(!saving)cleanup();reply.postMessage("error");}
            });
        } else notifyUser("Dosya dışa aktarımı için Android System WebView'i güncelle.");
        web.loadUrl(START);
    }
    private String handle(JSONObject o) throws Exception {
        switch(o.getString("op")) {
            case "start":
                if(saving || stream!=null)return "busy";
                String proposedMime=o.getString("mime");long size=o.getLong("size");
                if(!MIME.contains(proposedMime)||size<0||size>MAX_BYTES)return "error";
                String proposed=o.getString("name"); if(!proposed.matches("[A-Za-z0-9][A-Za-z0-9_.-]{0,119}"))return "error";
                expected=size;received=0;fileName=proposed;mime=proposedMime;pending=File.createTempFile("pod-export-",".tmp",getCacheDir());stream=new FileOutputStream(pending);return "ok";
            case "chunk":
                if(stream==null||saving)return "error";
                String chunk=o.getString("data");if(chunk.length()>180000)throw new IOException();
                byte[] bytes=Base64.decode(chunk,Base64.DEFAULT);if(received+bytes.length>expected)throw new IOException();stream.write(bytes);received+=bytes.length;return "ok";
            case "finish":
                if(stream==null||saving||received!=expected)throw new IOException();stream.close();stream=null;
                Intent save=new Intent(Intent.ACTION_CREATE_DOCUMENT);save.addCategory(Intent.CATEGORY_OPENABLE);save.setType(mime);save.putExtra(Intent.EXTRA_TITLE,fileName);saving=true;
                try {startActivityForResult(save,SAVE);}catch(Exception e){cleanup();throw e;}return "ok";
            case "cancel":if(!saving)cleanup();return "ok";
            default:return "error";
        }
    }
    private void cleanup(){try{if(stream!=null)stream.close();}catch(IOException ignored){}stream=null;if(pending!=null)pending.delete();pending=null;saving=false;}
    @Override protected void onActivityResult(int req,int result,Intent data){super.onActivityResult(req,result,data);
        if(req==PICK){if(picker!=null){picker.onReceiveValue(result==RESULT_OK&&data!=null&&data.getData()!=null?new Uri[]{data.getData()}:null);picker=null;}return;}
        if(req==SAVE){if(result!=RESULT_OK||data==null||data.getData()==null||pending==null){cleanup();return;}
            File file=pending;Uri uri=data.getData();new Thread(()->{boolean ok=false;try(InputStream in=new FileInputStream(file);OutputStream out=getContentResolver().openOutputStream(uri,"w")){if(out==null)throw new IOException();byte[] buffer=new byte[65536];int n;while((n=in.read(buffer))!=-1)out.write(buffer,0,n);ok=true;}catch(IOException|SecurityException ignored){}final boolean done=ok;runOnUiThread(()->{cleanup();notifyUser(done?"Dosya kaydedildi.":"Dosya kaydedilemedi.");});}).start();}
    }
    @Override protected void onDestroy(){if(mobileLlm!=null)mobileLlm.close();if(picker!=null)picker.onReceiveValue(null);cleanup();if(web!=null)web.destroy();super.onDestroy();}
}
