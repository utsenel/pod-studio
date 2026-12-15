package com.podstudio.mobile;

import java.net.ConnectException;
import java.net.NoRouteToHostException;
import java.net.SocketTimeoutException;
import java.net.UnknownHostException;
import javax.net.ssl.SSLException;

// Only fixed local messages cross into the WebView; never echo exception or upstream text.
final class MobileConnectionErrors {
    static String transport(Throwable error) {
        return transport(error, false);
    }
    static String transport(Throwable error, boolean openRouter) {
        if (openRouter) {
            for (Throwable e = error; e != null; e = e.getCause()) {
                if (e instanceof UnknownHostException) return "OpenRouter adresi çözümlenemedi. Telefonun internet ve DNS bağlantısını kontrol et.";
                if (e instanceof SSLException) return "OpenRouter HTTPS güven zinciri doğrulanamadı. Telefonun tarihini ve ağını kontrol et.";
                if (e instanceof SocketTimeoutException) return "OpenRouter bağlantısı veya model yanıtı zaman aşımına uğradı. İnterneti kontrol et; otomatik tekrar yapılmadı.";
                if (e instanceof ConnectException || e instanceof NoRouteToHostException) return "OpenRouter hizmetine erişilemiyor. Telefonun internet bağlantısını kontrol et.";
            }
            return "OpenRouter yanıtı alınamadı veya geçersiz. İnterneti ve ücretsiz model erişimini kontrol et.";
        }
        for (Throwable e = error; e != null; e = e.getCause()) {
            if (e instanceof UnknownHostException) return "HTTPS adresi çözümlenemedi. Telefonun özel ağ/VPN bağlantısını ve adresi kontrol et.";
            if (e instanceof SSLException) return "HTTPS sertifikası veya güven zinciri doğrulanamadı. Güvenilir sertifikayı ve telefon tarihini kontrol et.";
            if (e instanceof SocketTimeoutException) return "Bağlantı veya model yanıtı zaman aşımına uğradı. Ağ ve sunucuyu kontrol et; otomatik tekrar yapılmadı.";
            if (e instanceof ConnectException || e instanceof NoRouteToHostException) return "HTTPS köprüsüne erişilemiyor. Özel ağ/VPN, sunucu ve portu kontrol et.";
        }
        return "Mobil API yanıtı alınamadı veya geçersiz. HTTPS köprüsünü kontrol et.";
    }
    static String http(int status, String known) {
        if (status == 401 || status == 403) return "Mobil bağlantı yetkisi reddedildi. HTTPS köprüsü ve eşleştirme kodunu kontrol et.";
        if (status == 404) return "Mobil LLM uç noktası bulunamadı. Güncel POD Studio HTTPS köprüsünü kullan.";
        if (status >= 300 && status < 400) return "HTTPS köprüsü yönlendirme döndürdü. Doğrudan köprü adresini kullan.";
        if (status == 429) return "İstek sınırı veya model kotası doldu. Bir süre sonra kendin yeniden dene.";
        if (status == 503) return "Seçilen sağlayıcı sunucuda yapılandırılmamış. Sunucu model ayarını kontrol et.";
        if (status == 502 && "Sağlayıcı kimlik/izin hatası.".equals(known)) return "Model sağlayıcısı anahtarı veya izni reddetti. Sunucu API anahtarını ve model yetkisini kontrol et.";
        if (status == 502) return "Model sağlayıcısı yanıt vermedi veya geçersiz yanıt verdi. Sunucudaki model kimliği ve ağı kontrol et.";
        return "API köprüsü yanıt veremedi (HTTP " + status + ").";
    }
}
