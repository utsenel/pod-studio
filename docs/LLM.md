## v0.40 — Gerçek model bağlantı testi

API bağlantısını kontrol et yalnız sunucu yapılandırmasını okur; ardından sağlayıcı/modeli seçip **Modeli test et (1 istek)** düğmesini kullan. Açık onaydan sonra yalnız sabit test mesajı gönderilir. Gerçek model yanıtı ve kimliği doğrulanır; taslak, prompt, önceki yanıt ve kontrol noktaları değişmez. Hata durumunda model/anahtar/kota veya Android eşleştirmesini kontrol et ve yeniden dene. Test de sağlayıcı kotasını ve olası ücreti tüketebilir; otomatik çağrı yok. GitHub Pages'te bu kontrol kapalıdır. Gerçek sağlayıcı erişimi ve fiziksel cihaz henüz doğrulanmadı.

**v0.22:** Özel HTTPS web modu ek oturum doğrulaması olmadan kapalıdır. [Mobil PWA kurulum kılavuzu](PRIVATE-PWA.md). Native APK ve yerel sunucu akışı korunur.

**Android v0.19:** [Mobil API eşleştirme](MOBILE-API.md). Aşağıdaki eski çevrimdışı APK sınırlaması v0.17 ve öncesine aittir. Sunucu sağlayıcı anahtarı kuralları değişmedi.

# Yapay zekâ bağlantısı (v0.16)

Araştırma, Tasarım ve İlan ekranlarından doğrudan göreve uygun AI promptu hazırlayabilirsin. Eski promptu değiştirmeden önce onay alınır. ChatGPT bağlantısı yalnız resmi ana sayfayı açar; prompt otomatik olarak gönderilmez. Yanıtı elle yapıştır veya özel API modunu kullan.

**Ücretsiz PWA / çevrimdışı APK:** Ayarlar → Yapay zekâ → görev seç → taslaktan prompt hazırla veya kendin yaz → Promptu kopyala → ChatGPT uygulamasına yapıştır → yanıtı POD Studio'ya yapıştır. Hiçbir API anahtarı gerekmez. Abonelik oturum çerezi, parola, OAuth tokenı veya Codex oturum bilgisi alınmaz. ChatGPT aboneliği otomatik API kimliği değildir; uygun planların API kredi avantajı varsa resmi OpenAI API hesabında etkinleştirilir.

**Doğrudan API (isteğe bağlı, Node 22, aynı kaynak):** Anahtarları yalnız sunucu ortam değişkenlerine tanımla. Model kimliğini sağlayıcı hesabından seç. Aşağıdaki değişkenler sunucuda ayarlanır; gerçek anahtarları bu belgeye, GitHub'a, tarayıcıya veya komut geçmişine yazma. Yapılandırılmayan sağlayıcı listelenmez.

| Sağlayıcı | Gerekli ortam değişkenleri | İstek adresi |
|---|---|---|
| OpenAI | POD_OPENAI_API_KEY, POD_OPENAI_MODEL | https://api.openai.com/v1/chat/completions |
| OpenRouter | POD_OPENROUTER_API_KEY, POD_OPENROUTER_MODEL | https://openrouter.ai/api/v1/chat/completions |
| Groq | POD_GROQ_API_KEY, POD_GROQ_MODEL | https://api.groq.com/openai/v1/chat/completions |
| Özel (vLLM, Ollama vb.) | POD_CUSTOM_BASE_URL, POD_CUSTOM_MODEL, gerekiyorsa POD_CUSTOM_API_KEY | Yönetici tarafından tanımlanan OpenAI uyumlu base URL + /chat/completions |

Özel base URL örneği: http://127.0.0.1:8000/v1 veya güvenilir HTTPS /v1 adresi. HTTP yalnız loopback için kabul edilir. Model ve URL tarayıcıdan değiştirilemez. Yapılandırma değişince sunucuyu yeniden başlat.

1. Sunucuda depoyu indir ve gerekli ortam değişkenlerini güvenli olarak tanımla (örn. yalnız sahibinin okuyabildiği yerel secret store veya servis yöneticisi).
2. node backend/server.cjs çalıştır; varsayılan adres http://127.0.0.1:8787.
3. O adresteki uygulamada Ayarlar → Yapay zekâ → API bağlantısını kontrol et. Bu adım sağlayıcıya çağrı yapmaz.
4. Sağlayıcı/model seç, promptu incele, onay kutusunu işaretle ve AI ile üret. Yanıt yalnız öneri olarak görünür, otomatik ilan veya görsel üretimi yapılmaz.

**Telefondan özel HTTPS erişimi (isteğe bağlı, kurulum kullanıcı tarafından):** Sunucu loopback'e bağlı kalmalı. Kimlik doğrulaması yapan, yalnız yetkili kullanıcıların erişebildiği özel HTTPS ters proxy (örn. mevcut özel VPN üzerinden erişim) kullan. Sunucuda POD_PRIVATE_ORIGIN (tam HTTPS origin, yol olmadan) ve POD_PROXY_SECRET (en az 32 karakter rastgele sır) tanımla. Proxy gelen X-POD-Private-Proxy başlığını silip kendi sunucu tarafındaki sırrıyla yeniden yazmalı; Host tam özel HTTPS hostu olmalı, X-Forwarded-Proto: https ayarlanmalı. Proxy kimlik doğrulaması zorunludur; bu başlık tek başına son kullanıcı doğrulaması değildir. İnternete açık, kimlik doğrulamasız proxy kurma. Anahtar ve proxy sırrı istemciye gönderilmez. Uygulamayı telefonunda özel HTTPS adresinden aç; GitHub Pages adresinden uzak API bağlantısı yapılmaz. Özel origin farklı olduğundan taslaklar ayrıdır; JSON yedeği ile elle aktar. Native çevrimdışı APK'da manuel mod sürer. Printify kataloğu eski yerel modda kalır.

Her çağrıda yalnız düzenlediğin prompt gönderilir. Sağlayıcı kendi veri politikası ve ücret/kotasına tabidir. Süreç başına aynı anda bir, en az 3 saniye aralıklı, saatte en fazla 20 çağrı ve 1200 çıktı tokenı sınırı vardır; yeniden başlatmayla sıfırlanır, kesin parasal bütçe değildir. Sağlayıcının harcama sınırlarını ayrıca ayarla. Canlı model ve özel proxy kurulumu doğrulanmamıştır. Görsel API, otomatik ilan uygulama ve gerçek mağaza yayını kapsam dışıdır.

Test: node --test tests/llm.cjs (sahte upstream; ücretli istek yok).

## v0.17 — Yerel ilan aktarımı

SEO görevini seç, JSON yanıtını üret veya ChatGPT'den yapıştır. İlan önizlemesi hazırla; seçili taslağı ve yeni üç alanı kontrol et. Onay kutusundan sonra yalnız başlık, açıklama, etiketler değişir; ilan inceleme onayı sıfırlanır. Eski metnin üzerine yazılır; önceden JSON yedeği al. Taslak/yanıt değişirse önizleme geçersiz olur. Biçim kontrolü Etsy'nin onayı değildir. Gerçek ilan yayımlanmaz. Test: node --test tests/llm-listing.cjs.

## v0.18 — AI fikrinden yeni tipografi tasarımı

Tasarım ekranından AI görevine geç, promptu kullan ve JSON yanıtını yapıştır. 1–5 fikirden birini seç; metin, stil ve renk önizlemesini incele. Onaydan sonra kaynak taslağa dokunmadan yeni taslak açılır; fiyat ve üretim/kargo sıfır, ilan alanları boş, AI işareti açık ve hak/inceleme onayları kapalıdır. Görsel üretim değildir; PNG mevcut tipografi editöründen alınır. Değişen yanıt veya kaynak için yeniden önizleme gerekir. Test: node --test tests/llm-design.cjs.

## v0.24 — Toplu AI SEO

1–5 taslak seç ve tek prompt hazırla. Yalnız seçilen ürün tipi, hedef kitle, tema ve baskı metni kullanılır; yerel kimlik ve görseller gönderilmez. Manuel ChatGPT veya mevcut onaylı API akışını kullan. Yanıtta her sıra numarası tam bir kez bulunmalı. Tüm başlık/açıklama/etiketleri incele ve onayla; değişen taslak, seçim veya promptta yeniden hazırlama gerekir. Tek kayıt kuyruğu, ilan inceleme onayı sıfırlanır, fiyat ve hak alanları korunur. Hatalı ya da eksik yanıt tümüyle reddedilir. API çıktı sınırı nedeniyle kısa yanıt istenir; gerekirse daha az taslak seç. Etsy'ye yayın yapılmaz.
