# POD Studio v0.66

**Koleksiyon tasarım yönleri:** Botanik poster → Üç tasarım yönünü karşılaştır. Üç yerel seçenek veya açık onayla bağlı metin modelinden üç farklı kompozisyon ayarı. Yalnız hazır yön seçimi modele gider; isim/not gönderilmez. Görseller yerel çizim motorundan, gerçek görsel modeli değildir. Seçim mevcut yazıyı korur, arşiv otomatik değişmez. AI önerisi uygulanırsa tarif, arşiv ve ilan metninde beyan korunur. Canlı model ve telefon kabulü açık.

**Yeni tasarım stili:** Botanik poster → Tasarım stili → Vintage botanik levha. İnce çerçeveli, özgün çizimli farklı kompozisyon; üç palet, çiçek sayısı ve kişisel yazı korunur. Aynı çizim tekil baskı, üçlü set, ilan kapağı ve arşivde kullanılır. Eski tarifler modern kemer olarak açılır. Tasarımın satıcı tarafından yaratıcı biçimde düzenlenmesi ve gerçek içeriğin önizlemesi gereklidir. Etsy uyumu veya satış garantisi değildir.

**Üçlü set:** Botanik poster → Üçlü duvar seti oluştur. Aynı renk ve yazıyla üç farklı çiçek, seçilen ortak ölçüde üç PNG + kılavuz ZIP'i, ayrı 2400×2400 ilan kapağı ve İngilizce ilan metni. Her paket 20 MB altında olmalıdır; diğer ölçüler ayrı paketlerdir. Set arşivi: aynı tarif ve ölçü tekrar kaydedilmez; en fazla 50 set, mevcut IndexedDB ve JSON yedeğine dahil. Arşivden açarak aynı baskı ve ilanı yeniden oluştur. Tek poster kaydını değiştirmez. Gerçek baskı ve telefon kabulü bekliyor.

**Panel → Botanik poster tasarla** ile çiçek, renk, yerleşim, başlık ve notu değiştir. Dosyalar cihazda çizilir. API gerekmez. Taslağa kaydettiğinde ayrı bir dijital ürün ve düzenlenebilir İngilizce ilan oluşur. Seçili taslağı aç düğmesiyle poster ayarlarına dön. Baskıdaki metni ve renkleri onayla.

- Alıcı ZIP paketinde 8×12, 9×12 ve 8×10 inç için 300 piksel/inç baskıya uygun üç PNG ve İngilizce baskı kılavuzu bulunur. İndirme öncesi dosya boyutu kontrol edilir.
- Satıcı için hazırlanan 2400×2400 kapak ve ölçü görselleri paketten ayrıdır. Çerçeve dekor amaçlıdır.
- İlan örneği sabit dijital indirme içindir. Siparişe özel çalışma için teslim türünü ve ilanı değiştir. Fiyat, özgün katkı, haklar ve gerekiyorsa AI beyanı satıcının kontrolündedir. Otomatik yayın yapılmaz.
- Mobil tarayıcı testi için Playwright Chromium ve unzip ile `node tests/flora.cjs` çalıştır.

**Mobil başlangıç:** Ana panelde tema, hedef kitle ve ürün seç → AI ile yeni ürün oluştur → grafik alanı. Yeni taslakta örnek yazı/fiyat/üretim/kargo değeri yok; model çağrısı yapılmaz. Mevcut taslağa dön düğmesi önceki çalışmayı açar. Gerçek telefon/model doğrulaması bekliyor.

**Tek ürün AI kurtarma adayı:** Bağlı model → Tasarım → AI baskı grafiği üret → vektör önizlemesi → ayrı yerel taslak → şeffaf PNG → İlan → AI ile ilan üret → önizleme/onay. Vektör şekilleri düzenlenebilir; bu metin modelinden yapılandırılmış kompozisyondur, görsel üretim modeli değildir. GitHub Pages canlı LLM sunmaz. [Android HTTPS köprüsü](docs/MOBILE-BRIDGE.md). Gerçek model ve telefon kabulü henüz doğrulanmadı.

**Android (sunucusuz ücretsiz model):** [Önceki doğrulanmış main v0.57 test APK ZIP](https://github.com/utsenel/pod-studio/actions/runs/49711171267/artifacts/16959612567) (23 Aralık 2026 06:37 TSİ'ye kadar) → ZIP'i aç → app-debug.apk. Ayarlar → Mobil API bağlantısı → OpenRouter ücretsiz → kişisel API anahtarını yalnız native pencerede gir → Modeli test et → Tasarım → AI baskı grafiği üret → onayla → PNG indir → İlan → AI ile ilan üret → onayla. Ücretsiz model kotası ve sağlayıcı uygunluğu değişebilir; gerçek model ve fiziksel telefon kabulü bekleniyor. Pages bu doğrudan bağlantıyı desteklemez. [Anahtar oluştur](https://openrouter.ai/settings/keys).

**Android:** [Son başarılı derlemeler](https://github.com/utsenel/pod-studio/actions/workflows/android-apk.yml?query=branch%3Amain+event%3Apush) → Artifacts → POD-Studio-Android. Debug APK; JSON yedeği al. Fiziksel kurulum teyit edilmedi.

**İsteğe bağlı LLM:** Ayarlar → Yapay zekâ. Manuel ChatGPT modu ücretsiz PWA ve APK'da; OpenAI/OpenRouter/Groq/özel uyumlu API için sunucu tarafı ortam değişkenleri ve isteğe bağlı kimlik doğrulamalı özel HTTPS erişimi. [Kurulum ve güvenlik](docs/LLM.md).

GitHub Pages: ayrı `pod-studio` deposunda Settings > Pages > Deploy from a branch > main > /(root) > Save. ZIP içindeki dosyaları depo köküne yükleyin (ZIP dosyasını değil). `index.html`, manifest, ikonlar ve `sw.js` aynı dizinde olmalıdır. HTTPS adresini Android Chrome'da açıp tarayıcı menüsünden uygulamayı yükleyin. Bu kişisel prototip bir mağaza veya işlem hizmeti değildir; canlı ticari dağıtım için barındırma şartlarını ayrıca değerlendirin.

Statik GitHub Pages sürümünde canlı Etsy/Printify API bağlantısı kapalı. İsteğe bağlı yerel katalog köprüsü aşağıda açıklanmıştır. API anahtarı yüklemeyin. Taslaklar cihazın tarayıcı depolamasındadır; JSON yedekleri tasarım görselini de içerebilir ve özel tutulmalıdır. v0.4, aynı uygulama adresindeki eski `pod-studio-v1` kaydını IndexedDB’ye tek işlemde taşır; eski kaydı silmez veya güncellemez. Eski sürümün açık sekmelerini kapatın. Yeni kayıt varsa eski kopya üzerine otomatik geri dönülmez. Kayıt engellenirse JSON yedeği alın; farklı web adresleri ve tarayıcılar ayrı depolama kullanır. Tek görsel 8 MiB, yeni görseller ve kopyalar toplamda 100 MiB base64 karakter bütçesi ile sınırlıdır. JSON yedek yükleme sınırı 128 MiB; tarayıcı kotası daha düşük olabilir.

Test: `node tests/storage.cjs`, `node tests/sw.cjs` ve `node tests/batch.cjs`. Mobil tarayıcı testi: Playwright ve Chromium mevcutsa `python tests/mobile.py` ve `python tests/mobile-storage.py`. Node testleri harici paket gerektirmez. Depolama testleri bir IndexedDB test çiftini kullanır; gerçek HTTPS/Android üzerinde doğrulama ayrıca gereklidir. Ayrıntılar: CHANGELOG.md.

Toplu ilan: Panel > taslakları filtrele > İndirilecek taslakları seç > tek tek veya tüm hazırları seç > dosya adlarını incele ve onayla > Seçilen JSON paketini indir. Filtre veya taslak değişirse seçim sıfırlanır. İlan ekranında aynı yerel biçim/beyan kontrolleri görünür; boş etiket listesi engel değildir. Yerel kontrol göstergesi Etsy onayı değildir; JSON paketi görselleri içermez. PNG dosyalarını ayrıca kaydet ve aynı adlı dosyaları ayır.

Araştırma (v0.5): izinli 30 günlük veriyi kelime, kaynak, kapsam ve tarih ile gir. Yalnız aynı ölçüm grubundaki oranları kıyasla; tarih/kaynak bulunmayan eski kayıtlar ayrı gruptadır. JSON şablonunu kendi verinle doldurup içe aktarabilirsin (en fazla 100 toplam kayıt, 256 KiB dosya; geçersiz ya da çakışan ölçümde toplu aktarım reddedilir). Araştırma dışa aktarımı yalnız yeni şemalı kayıtları, genel yedek tüm kayıtları içerir. Sayılar kullanıcı beyanıdır, satış tahmini veya doğrulanmış canlı Etsy verisi değildir. Yeni testler: `node tests/research.cjs` ve `python tests/mobile-research.py`.

Fikirden ürüne (v0.6): Araştırma > kaynak/tarihi belirli bir ölçümde Fikir oluştur > ürün tipi, hedef kitle ve tasarım yaklaşımı seç. Mevcut ürünü değiştirmeden boş bir yeni taslak açılır. Kaynak ölçümünün bağımsız bir kopyası tasarım ekranında ve genel JSON yedeğinde tutulur; ilan JSON'una eklenmez. Araştırma verisi doğrulanmış satış tahmini değildir. Yeni taslakta fiyat/üretim/kargo sıfır başlar; gerçek değerleri gir ve diğer ücret varsayımlarını kontrol et. Özgün metin/görsel eklenmeden adaydan baskı PNG'si veya ilan çıktısı alınamaz. Marka/ticari hak kontrolü satıcının sorumluluğundadır; tasarım değişiklikleri hak onayını sıfırlar. Yeni testler: `node tests/ideas.cjs` ve `python tests/mobile-ideas.py`.

Tedarikçi teklifi (v0.7): İlan & kârlılık > Tedarikçi ve ürün doğrulama. Fiziksel ürün için tedarikçi, varyant, gönderim pazarı, kaynak, tarih, USD üretim/kargo ve baskı şablonu piksel ölçülerini kaydet. Bu kullanıcı beyanıdır; API doğrulaması değildir. Uygula düğmesi maliyetleri değiştirir ve ilan/üretim ortağı onaylarını sıfırlar. Teklif varsa maliyet veya piksel uyumsuzluğu yerel hazır durumunu engeller; bireysel JSON taslağı yine indirilebilir ama inceleme tamamlanmamış işaretlenir. Eski taslaklar teklif olmadan çalışır, maliyetler varsayım olarak gösterilir. Tasarım ekranında teklif ölçüsünü seçerek çıktıyı eşleştirebilirsin; DPI ve gerçek baskı alanı ayrıca kontrol edilmeli. Kaynak ve varyant genel yedekte kalır, Etsy ilan çıktısına girmez. Teklifi kaldırınca maliyetler korunur. +%10 üretim/kargo senaryosu tahmin değil duyarlılık hesabıdır. Testler: `node tests/quotes.cjs`, `python tests/mobile-quotes.py`.

Baskı ölçüsü ve ön kontrol (v0.8): Tasarım > Baskı çıktı ölçüsü. Özel ölçüyü veya kayıtlı teklif ölçüsünü uygula, gerekirse varsayılana dön. 64–8192 piksel kenar, en fazla 25 milyon toplam piksel. Cihaz bellek sınırı daha düşük olabilir. Değişiklik ilan incelemesini sıfırlar; ürün tipi değişince varsayılan boyut kullanılır. PNG, mockup, prompt ve ilan dosya adı aynı ölçüyü kullanır. Kaynak görsel kayıtlı piksel ölçülerine göre büyütme uyarısı verir; DPI, gerçek baskı alanı, çözünürlük ve ticari uygunluk ayrıca incelenmelidir. Testler: `node tests/output.cjs`, `python tests/mobile-output.py`.


## v0.9 — İsteğe bağlı Printify katalog köprüsü (yerel, salt okunur)

Node.js 22+ olan kişisel cihazda ZIP'i açın. Bash terminalinde, depo kökünde:

```bash
read -rsp 'Printify API token: ' PRINTIFY_API_TOKEN; echo
export PRINTIFY_API_TOKEN
node backend/server.cjs
unset PRINTIFY_API_TOKEN
```

Anahtarın yalnızca gerekli katalog okuma izinleri olmalı. Anahtarı kaynak dosyaya, komut argümanına, tarayıcıya, GitHub'a veya yedeğe koymayın. Sunucu açıkken aynı cihazda `http://127.0.0.1:8787/` adresini açın; Bağlantı > Kataloğu getir > ürün > sağlayıcı > varyant. Yalnız açık düğme tıklamasıyla istek yapılır. Fiyat, kargo, mağaza/sipariş verisi veya ilan yayınlama yoktur. Katalog sonuçları geçicidir; v0.10 ile seçili baskı alanı kullanıcı onayıyla taslağa aktarılabilir. Örnek/fikstür sonuçları gerçek katalog verisi değildir.

Sunucu yalnız 127.0.0.1 üzerinde dinler; aynı kaynak, özel istek başlığı, sabit Printify HTTPS uç noktaları, yönlendirme reddi, istek sınırı, zaman aşımı ve sınırlı JSON boyutu uygulanır. Çok kullanıcılı veya internet üzerinden erişilen bir servis değildir: internete açmayın, proxy/tünel ile yayımlamayın. Mobil cihazdan uzak bağlantı için kimlik doğrulamalı, TLS'li ayrı bir dağıtım tasarımı gerekir. Statik Pages uygulamasının API modu kapalı kalır. Yerel adres ile Pages farklı depolamaya sahiptir; taslak aktarımı için özel JSON yedeği kullanın.

API dokümantasyonu: https://developers.printify.com/ (13 Aralık 2026 kontrolü). `node tests/catalog.cjs`: HTTP sunucu + taklit upstream, `python tests/mobile-catalog.py`: Chromium + taklit API; gerçek anahtar ve ağ üzerinden Printify doğrulaması yapılmamıştır.


## v0.10 — Katalogdan tasarıma ölçü aktarımı

Bağlantı > ürün > sağlayıcı > varyant > baskı alanı seç. Hedef taslağın adını ve ürün tipini kontrol et, **Seçili ölçüyü taslağa uygula** düğmesine bas ve onayla. Tasarım ekranında çıktı ölçüsü ve kaynak özeti görünür. Katalog kaydı yalnız seçilen ürün/sağlayıcı/varyant kimlikleri ve adları, baskı konumu/yöntemi ve okuma zamanı ile sınırlıdır. Bu anlık kopya genel yedekte kalır; ilan JSON'una girmez. Yeni kaynak seçimi ilan ve üretim ortağı onayını sıfırlar, fiyatları ve tasarım hakları onayını değiştirmez. Manuel ölçü veya varsayılan seçimi kaynak kaydını kaldırır. Ürün tipi değişince kaynak ve özel ölçü kaldırılır. Dijital taslaklar ve desteklenen piksel sınırları dışındaki ölçüler için aktarım kapalıdır. Ürün tipi eşleşmesi, maliyet, gerçek baskı alanı ve DPI kullanıcı tarafından doğrulanmalıdır. Gerçek katalog verisi ve fiyatlar doğrulanmadı. Kargo entegrasyonu, uzak mobil bağlantı ve yayın henüz yok.

Test: `node tests/catalog-output.cjs`, `python tests/mobile-catalog.py`. Statik Pages modunda API kapalıdır; eski taslaklar ve önceki işlevler korunur.

## v0.14 — Android kaynak eşitleme

Ana kaynak `index.html`. Değişiklikten sonra `node scripts/sync-android.cjs` çalıştır; `node scripts/sync-android.cjs --check` ile eşitliği doğrula. `node tests/restore-recovery.cjs` ve `node tests/restore-recovery.cjs --android` iki platformun kurtarma kodunu sahte IndexedDB ile test eder. Android kaynak sürümü 0.14; yeni APK'nın derleme sonucu ayrıca doğrulanmalı. Eski README'deki tam regresyon komutlarının bir kısmı henüz depoya aktarılmamıştır.


Android mobil API: [Güvenli eşleştirme kılavuzu](docs/MOBILE-API.md).


AI tipografi fikirleri: 1–5 fikir önizle, ayrı yerel taslak oluştur. PNG ve mockup editörden indirilir; orijinal taslak korunur.


### PWA güncellemesi
Ana panel → Uygulama sürümü → Güncellemeyi kontrol et. Yeni yayın varsa yeniden açma onayı alınır. Taslakları korumak için tarayıcı verisini silme. AI promptu/yanıtı kaydedilmez; önce kopyala. Sürüm yayımlarken version.json, HTML APP_VERSION, SW cache ve Android sürümünü birlikte artır; CI bunu doğrular.


### v0.22 — Telefonda özel PWA API
Ücretsiz Pages manuel modda kalır; kendi kimlik doğrulamalı HTTPS adresinden PWA ve model API'si kullanılabilir. Kurulum ve varsayılan kapalı güvenlik katmanı: [PRIVATE-PWA.md](docs/PRIVATE-PWA.md).

AI tasarım önizlemesinde tek fikri veya tüm 1–5 fikri ayrı yerel taslaklara dönüştür. Kaynak korunur; fiyat ve hak onayları yeni taslaklarda sıfırlanır. Yayın yapılmaz.

Toplu AI SEO: Ayarlar → Yapay zekâ → Toplu AI ilan metni. 1–5 taslak seç, promptu hazırla, JSON yanıtını incele, açık onayla yerel kaydet. Gerçek yayın yok.

Araştırma v0.26: grup içinde kelime filtresi, arama/ilan, arama hacmi, rakip ilan ve karşılaştırılabilir arama değişimi sıralaması. Her kelimenin aynı kaynak/kapsam ölçüm geçmişi açılabilir. Çakışan veya örtüşen ölçümler trend hesabında kullanılmaz; eksik oran ve yüzde sona gider. Canlı veri veya satış tahmini değildir.

Araştırma bağlamlı AI (v0.28): araştırmadan açılmış taslağın Tasarım ekranında Araştırmayla fikir geliştir veya Araştırmayla SEO hazırla. Yalnız kendi başlangıç ölçümü ve varsa aynı kapsamda çakışmayan dönem karşılaştırması düzenlenebilir prompta eklenir. Tema değişmişse veya ölçüm çakışıyorsa kullanılmaz. Normal AI seçenekleri değişmez. Otomatik gönderim/yayın yok; ölçümler satış garantisi veya canlı doğrulanmış veri değildir.

SEO metin kalitesi (v0.29): İlan ekranında isteğe bağlı yerel öneriler; az etiket, uzun/tekrarlı başlık ve bilinen şablon notları. Hazır durumunu değiştirmez, sıralama veya satış tahmini değildir. Eski AI SEO kopyalama düğmesi artık yalnız seçili ürün bilgilerini kullanır; araştırma verisi yalnız açık araştırma seçeneğiyle eklenir.


Fırsat portföyü (v0.30): Araştırma > Fikir oluştur > Araştırmayla fikir geliştir > AI fikirlerini yerel taslağa dönüştür. Tam başlangıç ölçümü yeni taslakta korunur; Panel'de ilgili portföy ve eksik kontroller otomatik gösterilir. Aynı ölçüm/ürün/hedef kitle ve normalleştirilmiş baskı metni tekrar oluşturulamaz. Portföy SEO düğmesi yalnız tasarımı olan ve üç ilan alanı da boş ilk 1–5 taslağı seçer; seçim ve önizleme onayı hâlâ gerekir. Portföy, mevcut JSON/IndexedDB taslaklarından yeniden hesaplanır; tema değişirse üyelik kalkar. Farklı ölçüm veya düzenlenmiş metin farklıdır, silinen taslakların geçmişi tutulmaz. Satış tahmini ve gerçek yayın yok. Sonraki: karşılaştırılabilir fırsatların açıklanabilir sıralaması, maliyet kanıtı ve devam ettirilebilir toplu iş kuyruğu.


Fırsat önceliği (v0.31): aynı kaynak, kapsam ve tarihte arama sayısı yüksek/rakip ilan sayısı düşük, diğer ölçüm tarafından baskılanmayan kayıtlar ilk katmanda; çıkarıldıktan sonra sonraki katmanlar. Katman içinde karşılaştırılabilir büyüme, sonra arama ve ilan sayısı. Çakışan, eski veya sıfır aramalı kayıt öncelik dışı. Filtre katmanları değiştirmez. Aynı fırsattan oluşturulmuş fiziksel taslaklarda girilmiş fiyat, pazarla birebir eşleşen ve taslak maliyeti/baskı ölçüsüyle uyumlu kullanıcı teklifi varsa senaryo kârı gösterilir. Teklif tarihi görünür; gerçek fiyat doğrulaması veya net kazanç garantisi değildir. Dijital, eksik ve uyumsuz maliyetler ayrı gösterilir; farklı ürünler tek kâr puanına karıştırılmaz.


Satış hazırlık kuyruğu (v0.32): Panelde fırsat portföyü seç. Kaydedilmiş taslaklardan fikir kaynağı, boş SEO, inceleme ve yerel kontrol tamam durumları yeniden hesaplanır. Yeniden açılışta aynı portföyü seçerek devam et. Sıradaki düğme en çok beş tamamen boş ilan için doğrudan manuel AI promptu hazırlar; kısmi ilanı ezmez, inceleme ekranına yönlendirir. Fikir kaynağı üretilmiş varyantların tamamlanmasını engellemez. Yayın, otomatik model çağrısı veya garanti yok. Sonraki: kalıcı parti hedefi ve tekrar güvenli üretim.


Üretim hedefi (v0.33): fırsat portföyü → ürün/hedef kitle → 1–50 benzersiz baskı metni hedefini kaydet. Hedef yedekte ve IndexedDB'de saklanır; mevcut taslaklardan kalan sayı hesaplanır. Her tur 1–5 yeni fikir için önceki metinleri içeren sınırlı prompt hazırlanır, tüm tekrarlar kayıtta kontrol edilir. Manuel veya açık onaylı API modu, yeni yanıtın önizlemesi ve yerel kayıt onayı zorunludur. Bu henüz arka planda otonom LLM yürütme veya gerçek yayın değildir.

Kampanya akışı (v0.34): seçili fırsat, ürün ve hedef kitle için Sıradaki kampanya adımı düğmesi boş SEO partisini, yeni tasarım partisini veya incelemeyi sırayla açar. Hedef tamamlanmadan veya kapasite dolduğunda tamamlandı gösterilmez; diğer ürün/kitleler karışmaz. Kayıtlı taslaklardan yeniden hesaplanır. Manuel AI ve açık onaylar korunur; otomatik çağrı/yayın yok.


v0.35: Kampanya tasarım partisi oluşturulduktan sonra Ayarlar'da **Kampanya fikirlerini sonra incelemek için kaydet**. Panelde aynı kampanyadan incelemeye devam et. Tek yerel kayıt tutulur; başka partiyle değiştirmek onay ister. Yalnız geçerli fikir alanları özel JSON yedeğine dahil edilir; ham model yanıtı veya API ayarı kaydedilmez. Hedef/kaynak/önceki tasarımlar değişirse eski parti kullanılamaz. Taslak oluşturma yeniden açık onay ister; otomatik model çağrısı veya yayın yok.


### v0.36 — Yerel toplu SEO parti kaydı
Toplu SEO yanıtını önizle → boş ilanlı, görselsiz tipografi taslakları için parti kaydet. Bağlantı/Yapay zekâ ekranından kayıtlı partiye dön veya sil. Bir parti saklanır, 1–5 öneri; kayıt ve genel JSON yedeği cihazda tutulur. Taslak değişir, silinir veya ilan doldurulursa kayıt geçersizleşir. Yeniden açma uygulama veya yayın onayı değildir; tüm ilan metinlerini kaydetmek için tekrar açık onay gerekir. Görselli veya dolu ilanlarda normal manuel önizleme çalışır. Gerçek API çağrısı yapılmaz.


### v0.37 — Kampanyada kayıtlı partiden devam
Panel → Portföy → Kampanya → Sıradaki iş: aynı kampanyaya ait doğrulanmış SEO kaydı varsa önce onu, yoksa doğrulanmış tasarım kaydını açar. Karışık kampanyalı SEO kayıtları yalnız Yapay zekâ ekranından manuel açılır. Kayıtlı yanıtı tekrar modele göndermeden incele; taslak/ilan değişiklikleri açık onay gerektirir. Kayıt yoksa normal iş sırasına döner. Yeni API çağrısı veya yayın yapılmaz.


v0.38: Panelden hazırlanan tasarım veya toplu SEO partisi için yapılandırılmış API'de açık ücret onayıyla tek isteği gönder. Yanıt aynı partiye aitse mevcut doğrulayıcı ile otomatik inceleme açılır; yerel kayıt, değişiklik ve yayın otomatik yapılmaz. İstek öncesi/sonrası kapsam değişirse eski yanıt korunur, otomatik tekrar yoktur. Manuel ChatGPT modu değişmez. Sonraki: doğrulanmış yanıtın açık kullanıcı tercihiyle dayanıklı kontrol noktası ve tedarikçi karşılaştırması.


v0.39: İsteğe bağlı API çağrısında ücret onayından sonra **Bu isteğin doğrulanmış parti önerisini cihazda sakla** seçeneği geçerli önizlemeyi yerel kontrol noktasına alır. Eski parti varsa değiştirilmez; geçersiz, kapsamı değişen veya kayıt türüne uymayan yanıt saklanmaz. İlan ve tasarım kaydı ayrıca onaylanır. Manuel mod değişmez. Kayıt hatası açıkça gösterilir; otomatik yeniden çağrı/yayın yok.


v0.64: Botanik üçlü set → İlan galerisi. Her baskıyı ayrı çerçeveli 2400 × 2400 px detay olarak önizle ve indir. Seçilen baskı ölçüsü ve aynı tarif kullanılır; alıcı ZIP'i değişmez. Temsili galeri, gerçek ürün fotoğrafı veya Etsy onayı değildir.


v0.65 — Botanik sipariş provası: ayrı geçici isim/not, seçili ölçü, filigranlı PNG ve kullanıcı inceleme onayından sonra aynı tarifin tam çözünürlüklü nihai PNG'si. Düzenleme onayı sıfırlar. Alıcı adı/notu taslağa, arşive, yedeğe veya modele gönderilmez; indirilen dosyalar özel tutulmalı. Etsy'de siparişe özel dijital ilanı ayrı yönet. Gerçek cihaz kabulü bekliyor.
