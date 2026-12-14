package com.podstudio.mobile;

import java.io.IOException;
import java.net.*;
import javax.net.ssl.SSLHandshakeException;

public final class MobileConnectionErrorsTest {
    private static int count;
    private static void expect(String value, String expected) {
        if (!value.contains(expected) || value.contains("fixture-secret")) throw new AssertionError("Unexpected diagnostic: " + value);
        count++;
    }
    public static void main(String[] args) {
        expect(MobileConnectionErrors.transport(new UnknownHostException("fixture-secret")), "çözümlenemedi");
        expect(MobileConnectionErrors.transport(new SSLHandshakeException("fixture-secret")), "güven zinciri");
        expect(MobileConnectionErrors.transport(new SocketTimeoutException("fixture-secret")), "zaman aşımı");
        expect(MobileConnectionErrors.transport(new ConnectException("fixture-secret")), "erişilemiyor");
        expect(MobileConnectionErrors.transport(new IOException(new NoRouteToHostException("fixture-secret"))), "erişilemiyor");
        expect(MobileConnectionErrors.transport(new IOException("fixture-secret")), "geçersiz");
        expect(MobileConnectionErrors.http(403, "fixture-secret"), "eşleştirme kodunu");
        expect(MobileConnectionErrors.http(404, null), "uç noktası");
        expect(MobileConnectionErrors.http(302, null), "yönlendirme");
        expect(MobileConnectionErrors.http(429, null), "kotası");
        expect(MobileConnectionErrors.http(503, null), "yapılandırılmamış");
        expect(MobileConnectionErrors.http(502, "Sağlayıcı kimlik/izin hatası."), "anahtarı veya izni");
        expect(MobileConnectionErrors.http(502, "fixture-secret"), "model kimliği");
        expect(MobileConnectionErrors.http(500, "fixture-secret"), "HTTP 500");
        System.out.println(count + " native diagnostic checks passed");
    }
}
