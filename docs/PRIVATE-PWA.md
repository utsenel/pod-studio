# Özel PWA ile telefondan API kullanımı — v0.22

GitHub Pages yayını ücretsiz statik/manual mod olarak kalır. API kullanımı için **ayrı, kullanıcı kimlik doğrulamalı özel HTTPS origin** gerekir. Aynı index.html/PWA dosyaları mevcut Node 22 sunucusundan servis edilir; GitHub Pages'den farklı origin'e API isteği yapılmaz. CORS açılmaz, anahtar veya eşleştirme kodu web ekranına girilmez.

## Sunucu tarafı (isteğe bağlı, mevcut altyapıda)

1. docs/LLM.md'deki sağlayıcı/model ortam değişkenlerini sunucuda yapılandır. node backend/server.cjs yalnız loopback 127.0.0.1:8787 üzerinde dinler.
2. POD_PRIVATE_ORIGIN, POD_PROXY_SECRET ve yeni **POD_WEB_SESSION_SECRET** ortam değişkenlerini tanımla. Üç ayrı sır kullan (Android eşleştirme için ayrıca POD_MOBILE_TOKEN gerekebilir). Web oturum sırrı, 64 küçük harfli hex karakterli ayrı bir rastgele değer olmalı; ör. openssl rand -hex 32. Sırları loglama, repoya yazma veya istemciye gönderme.
3. Mevcut kimlik doğrulamalı HTTPS ters proxy'de tüm web rotalarında kullanıcı doğrulaması zorunlu olsun. İstemciden gelen X-POD-Private-Proxy, X-POD-Web-Session ve X-Forwarded-Proto başlıklarını sil. Yalnız başarılı kullanıcı kimlik doğrulamasından sonra proxy kendi X-POD-Private-Proxy ve X-POD-Web-Session değerlerini (ilgili iki ayrı sır) ve X-Forwarded-Proto: https başlığını eklesin; Host, özel origin'in hostu olmalı. Bu başlıklar kullanıcı kimlik doğrulaması yerine geçmez; başarısız doğrulamada proxy isteği iletmemeli. Kimlik doğrulama altyapısı yoksa web modunu açma. Sunucu portunu internete açma. Mümkünse erişimi mevcut özel VPN ile sınırla.
4. APK için /api/mobile/llm/config ve /api/mobile/llm/generate ayrı native rotalar olarak kalır; yalnız proxy sırrı ve mobil eşleştirme koduyla çalışırlar. Web oturum sırrı bu rotalarda mobil kod yerine geçmez. Android-only kurulumlar değişmeden devam eder.
5. Özel web modu varsayılan kapalıdır. Eski özel HTTPS web kurulumlarında yeni ortam değişkeni ve proxy kuralı eklenmedikçe web rotaları 403 döndürür. Yerel loopback ve Android native akışı değişmez.

## Telefonda

- Eski Pages uygulamasında Panel → JSON yedeğini al.
- Özel HTTPS adresini Chrome'da aç, kimlik doğrulamasını tamamla. Ana ekrana ekle / Uygulamayı yükle.
- Özel adreste JSON yedeğini içe aktar; ayrı origin olduğu için taslaklar otomatik taşınmaz. Yedek dosyanı özel tut.
- Bağlantı → Yapay zekâ → API bağlantısını kontrol et. Bu sadece yapılandırmayı okur; sağlayıcı çağrısı değildir. Model seç, promptu kontrol et, ücret/veri gönderimi onayını işaretle ve AI ile üret. Yanıt bir öneridir; yayın yapılmaz.
- Çevrimdışı tasarım ve taslaklar korunur. Oturum sona ererse API işlemi başarısız olur; tekrar kimlik doğrula. Uygulama önbelleği kişisel cihazda kalabilir, ortak cihazda kullanma.

Canlı proxy, gerçek sağlayıcı ve fiziksel cihaz testi henüz yapılmadı. Yeni ücretli servis gerektiren bir işlem yapılmadı. Node testleri sentetik proxy başlıkları ve sahte upstream kullanır. Saatlik 20 istek, 1200 çıktı tokenı ve tek eşzamanlı istek sınırı aynı sunucu sürecinde native/web ortak uygulanır; maliyet garantisi değildir.
