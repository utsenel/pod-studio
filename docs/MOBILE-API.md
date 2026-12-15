# Android kişisel OpenRouter ücretsiz modu (v0.42 adayı)

Sunucu kurmadan yalnız Android APK'da: kendi [OpenRouter API anahtarını](https://openrouter.ai/settings/keys) oluştur; ücretli kredi satın almak gerekmez. Ayarlar → Yapay zekâ → Mobil API bağlantısı → OpenRouter ücretsiz · sunucusuz → anahtarı **yalnız açılan Android yerel şifreli penceresine** gir. Anahtarı sohbet, web ekranı, yedek veya repoya koyma. API bağlantısını kontrol et (yalnız kayıt yapılandırması), sonra Modeli test et ve native gönderim onayını ver. Başarılı gerçek yanıt sonrası Tasarım → AI grafik → PNG; İlan → AI ilan → önizleme ve kaydet. Sabit `openrouter/free`, ücretli fallback yok; ücretsiz kota ve model erişimi değişebilir. Her çağrı promptu OpenRouter'a gönderir, hassas veri gönderme. Kişisel anahtarın cihazda şifreli saklanması riski tümüyle ortadan kaldırmaz; gerekirse OpenRouter hesabından iptal et. Android ayarlarından bağlantıyı silebilirsin. Eski özel HTTPS köprüsü aşağıdaki yöntemle kullanılabilir; Pages manuel kalır. Canlı model ve fiziksel telefon henüz doğrulanmadı.

# Android mobil API eşleştirme (v0.19)

Bu sürüm gerçek LLM sağlayıcı anahtarını APK, WebView, PWA veya GitHub içine koymaz. Android'de yalnız ayrı, LLM uç noktalarıyla sınırlı mobil eşleştirme kodu Android Keystore AES-GCM ile şifrelenir. Cihazın güvenliği yine önemlidir; kodu gerektiğinde döndür. OpenAI'nin resmi anahtar güvenliği önerisi: https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety .

## Telefon
1. Güncel APK'yı kur (güncellemeden önce JSON yedek al).
2. Ayarlar → Yapay zekâ → Mobil API bağlantısı. Özel HTTPS köprüsünün adresini ve 64 karakterlik küçük harfli hex eşleştirme kodunu gir. Sağlayıcı API anahtarı değil!
3. API bağlantısını kontrol et → sağlayıcı/model seç → promptu incele → onayla → AI ile üret → native onay penceresinde Gönder.
4. Sonuç mevcut AI yanıt alanına gelir; v0.17 ilan önizlemesiyle yerel taslağa uygulanabilir. Otomatik yayın yok.

## Mevcut özel sunucuda köprü
Node 22 ile backend/server.cjs çalışır. Mevcut sunucu kullanılabilir; yeni ücretli servis zorunlu değildir. Ayrı bir servis olarak kur; başka uygulamalara dokunma. Asıl sağlayıcı API anahtarı ve model değişkenleri docs/LLM.md'deki gibidir. Sunucu sırrı ve mobil kodu birbirinden ayrı rastgele değerler olarak üret (örnek: openssl rand -hex 32), ortam değişkenleriyle güvenli şekilde sakla:

- POD_PRIVATE_ORIGIN: tam güvenilir HTTPS origin (örn. https://pod.example.com).
- POD_PROXY_SECRET: ters proxy ile sunucu arasındaki ayrı sır.
- POD_MOBILE_TOKEN: telefona girilecek 64 küçük harfli hex kod.
- POD_OPENAI_API_KEY + POD_OPENAI_MODEL, veya OpenRouter/Groq/özel uyumlu API için mevcut değişkenler.

Sunucu 127.0.0.1:8787 üzerinde kalır. HTTPS ters proxy yalnız /api/mobile/llm/config ve /api/mobile/llm/generate rotalarına izin verebilir; diğer rotalar varsayılan olarak engellenmelidir veya mevcut ayrı kullanıcı kimlik doğrulamasına tabi olmalıdır. Proxy, istemciden gelen X-POD-Private-Proxy ve X-Forwarded-Proto başlıklarını silip kendi güvenilir değerlerini (proxy sırrı, https) yazmalı; Host özel origin hostu, Authorization ise mobil istekten sunucuya aktarılmalıdır. Sırrı istemciye verme, Authorization başlığını loglama. Dış erişimi mümkünse özel VPN ile sınırla. Sunucu mobil eşleştirme kodunu sabit zamanlı karşılaştırır, tarayıcı kaynaklı istekleri reddeder, yönlendirme takip edilmez. Kod yalnız iki LLM rotası içindir; mağaza ve katalog erişimi vermez. Mevcut 20 istek/saat sınırı ve 1200 token çıktı limiti korunur; kesin bütçe sınırı değildir.

Bu turda sunucu, DNS, proxy, sağlayıcı hesabı veya gerçek API isteği kurulmadı. Android'de cihaz testi gerekli. GitHub Pages statik sürümünde manuel ChatGPT modu devam eder. Sunucu anahtarı hiçbir zaman mobil ayara girilmez.


v0.22: Özel web/PWA erişimi ayrıca etkinleştirilebilir: [PRIVATE-PWA.md](PRIVATE-PWA.md). Android eşleştirme rotaları değişmedi.
