# v0.66 — Koleksiyon tasarım yönleri (16 Aralık 2026)

- Üç farklı koleksiyon kompozisyonunu gerçek yerel çizimle karşılaştır; hazır yerel öneri veya açık onayla tek bağlı model çağrısı. Model sadece sabit tasarım yönünü alır, kişisel yazıyı almaz. Geçersiz/tekrarlı yanıt reddedilir, mevcut öneriler korunur. AI yardımı tarif ve ilan metninde belirtilir. Mobil ve taklit servis regresyonu eklendi; CI, fiziksel cihaz ve canlı model kabulü bekliyor. Sonraki: özgün motif ve palet seçeneklerini genişlet.

# v0.65 — Kişiye özel botanik sipariş provası (16 Aralık 2026)

- Ayrı geçici kişiselleştirme, filigranlı prova ve seçili boyutta onaylı nihai PNG. Kaynak taslak, ilan ve arşiv korunur; kişisel alanlar yedeğe yazılmaz. Mobil Chromium regresyonuna ölçüler, onay iptali, tam PNG eşitliği ve veri yalıtımı eklendi. CI ve gerçek cihaz kabulü bekliyor. Sonraki: prova ile alıcı paketi arasında daha hızlı inceleme ve gerçek model bağlantısının doğrulanması.

# v0.64 — Üçlü set ilan galerisi (16 Aralık 2026)

- Üçlü kapak yanında her baskı için ayrı, seçili ölçü ve tarifle eşleşen 2400 × 2400 px temsili detay görseli. Alıcı ZIP ve arşiv değişmez. Chromium regresyonu: üç detay, ölçü değişimi ve ZIP bütünlüğü. Gerçek telefon/canlı AI doğrulaması açık. Sonraki: kişisel sipariş provası.

# v0.63 — Vintage botanik levha (16 Aralık 2026)

- İkinci özgün çizim motoru: ince kenarlık, botanik etüt kompozisyonu, farklı yaprak ve çiçek geometrileri. Stil tek poster ve üçlü sete yansır; eski tariflerin modern çizimi değişmez. Stil arşiv ve yedekte korunur. Yerel Chromium çizim motoru örnekleri: 3 çiçek × 3 ölçü, 9 farklı tam boyutlu PNG. Uçtan uca CI ve gerçek telefon/model kabulü bekliyor. Sonraki: alıcının alacağı içeriğin çerçevesiz ilan galeri görseli.

# v0.62 — Kalıcı botanik set arşivi (16 Aralık 2026)

- Tarif ve seçili baskı ölçüsü ayrı, en fazla 50 kayıtlı set olarak mevcut atomik çalışma alanına kaydedilir. Mükerrer tarif/ölçü engellenir, arşivden açma ve onaylı silme mevcut tekil posterleri değiştirmez. JSON yedek/geri yükleme kapsamına alınır. Chromium regresyonu genişletildi; fiziksel cihaz ve canlı AI kabulü açık. Sonraki: farklı kompozisyon ve tipografi stilleri.

# v0.61 — Uyumlu botanik üçlü set (16 Aralık 2026)

- Seçili tasarımdan üç farklı çiçek, ortak renk paleti ve yazıyla ölçüye bağlı önizleme, üç baskılı ZIP, ayrı kapak ve İngilizce ilan metni. Tek poster akışı korunur; set kaydı sonraki adım. Etsy yükleme üst sınırına göre ZIP boyutu kontrolü. Tarayıcı regresyonu genişletildi; gerçek baskı ve telefon kabulü bekliyor.

# v0.59 — Mobil AI önizlemesine doğrudan odaklan (16 Aralık 2026)

- Grafik ve ilan yanıtı hazır olunca kilit açılır ve aktif ekrandaki erişilebilir önizlemeye kaydırılır/odaklanılır; klavye otomatik açılmaz. Gizli veya başka ekrandaki öneri odağı çalmaz. Doğrulanmış main v0.57 APK bağlantısı ve süresi güncellendi. Gerçek cihaz ve canlı model kabulü açık; sonraki: tek ürünün fiziksel telefonda doğrulanması. Android ve PWA metadata eşitlendi.

# v0.58 — Onay bekleyen AI önerisini koru (16 Aralık 2026)

- Grafik veya ilan üretimine yeniden dokunmak kaydedilmemiş aynı türdeki öneriyi silmez ve yeni model isteği başlatmaz. Önce kaydet/iptal yönlendirmesi ve önizlemeye kaydırma eklendi; web ve Android eşit. Sentetik tekrar senaryoları ve Chromium regresyonu eklendi. Fiziksel cihaz ve gerçek model kabulü açık; otomatik çağrı yok. Cache ve Android metadata eşitlendi.

# v0.57 — Güncellemede AI önizlemesini koru (16 Aralık 2026)

- Web güncellemesi, kaydedilmemiş doğrudan grafik veya ilan önerisi varken ve güncelleme sırasında yeni öneri oluştuğunda yeniden açmayı engeller. Önce kaydet veya iptal et. Android/PWA metadata eşitlendi; canlı model/telefon kabulü açık. Sonraki: gerçek cihazda tek ürün kabulü.

# v0.56 — Özel HTTPS model bağlantısından ürüne dönüş (16 Aralık 2026)

- Grafik/ilan üretiminde sağlayıcı bulunmazsa ayarlara yönlendirme artık aynı ürüne bağlı dönüş düğmesini gösterir; model listesi boşken de görünür. Dönüş kendi başına model çağrısı başlatmaz; değişen taslak önceki iş olarak açılmaz. Sekiz sentetik senaryo ve iki JS ayrıştırma kontrolü geçti. Android kaynak üretildi. CI ve gerçek cihaz/model kabulü bekliyor.

# v0.55 — Mobil bağlantıdan aynı ürüne dönüş (16 Aralık 2026)

- Grafik veya ilan içinden Android bağlantısını açan kullanıcı, model testi yanında aynı işe dönen tek düğme görür. Taslak değişmişse eski işe geçilmez; dönüş tek kullanımlı ve model çağrısı yapmaz. Sentetik kontrol başarılı; Chromium regresyonu eklendi, CI ve canlı cihaz/model kabulü bekleniyor. Uygulama ve önbellek metadata eşitlendi.

# v0.54 — Kurulu Android PWA'dan doğrudan AI uygulamasına geçiş (16 Aralık 2026)

- Kurulu manuel Android PWA, APK seçeneğini artık gizlemez; yeniden PWA yükleme talimatı yerine yedek uyarısıyla Android uygulamasına geçişi gösterir. Özel HTTPS, iPhone ve native kurulum davranışı korunur. Doğrulanmış main v0.52 APK bağlantısı ve süre sınırı güncellendi. 30 sentetik kontrol başarılı; Chromium/Android CI ve fiziksel telefon/model kabulü bekleniyor. Cache ve Android sürümü eşitlendi.

# v0.53 — Mobil model bağlantısı önceliği (16 Aralık 2026)

- Sağlayıcı seçimi ve model testi teknik prompt alanının üstüne taşındı; Android bağlantı ayarından sonra test görünür, tasarım kısayolu aynı taslağa döner. Model çağrısı otomatik yapılmaz. Manuel Pages modu değişmez. Mobil taklit köprü regresyonu genişletildi; CI, canlı cihaz ve model kabulü bekleniyor. Cache ve Android metadata eşitlendi.

# v0.52 — Model bağlantısında yapılandırılmış yanıt testi (15 Aralık 2026)

- Tek kullanıcı onaylı test, taslak göndermeden grafik/ilan için gerekli yapılandırılmış JSON cevabını doğrular. Android OpenRouter ücretsiz modu gerçek grafikle aynı JSON yönlendirme koşulunu kullanır; düz metin, yanlış değer, ek alan ve geçersiz yanıt başarı sayılmaz. Otomatik tekrar yok. Gerçek grafik/ilan ve fiziksel telefon kabulü hâlâ açık. Web cache ve Android sürümü eşitlendi; CI bekleniyor.

# v0.51 — Android indirme güvenliği (15 Aralık 2026)

- Eski v0.43 APK bağlantısı doğrulanmış main v0.49 paketiyle değiştirildi; kalıcı derleme listesi yalnız main/push sonuçlarına yönlendirir. Son kullanma tarihi uygulama açık kalırken odak, görünürlük ve tıklamada yeniden denetlenir. İmza uyuşmazlığında eski uygulamayı silmeden önce yedeği doğrulama yönlendirmesi eklendi. 9 zaman sınırı kontrolü ve 2 JS sözdizimi kontrolü geçti; Chromium ve APK CI bekleniyor. Web cache ve Android metadata eşitlendi. Canlı model ve fiziksel telefon kabulü açık.

# v0.50 — Android model yanıtı güvenliği (15 Aralık 2026)

- Doğrudan OpenRouter çağrısı da eksik, reddedilmiş, araç çağrılı veya bilinmeyen bitiş nedenli yanıtı taslak olarak kabul etmez. Eksik/null bitiş nedeni eski uyumlu yanıtlar için korunur; otomatik tekrar yapılmaz. 72 ek sentetik Java politika senaryosu; tam Android CI ve canlı cihaz/model kabulü bekleniyor. Native güncelleme için sürüm metadata eşitlendi. Sonraki: modelden gerçek grafik ve ilan kabulü.

# v0.49 — HTTPS model yanıtı güvenliği (15 Aralık 2026)

- Özel HTTPS ve yerel model köprüsü yarım, reddedilmiş veya araç çağrısı içeren yanıtı başarılı tasarım/ilan metni olarak iletmez; otomatik tekrar yok. Standart bitiş nedeni olmayan eski uyumlu sağlayıcı yanıtları korunur. 22 sentetik köprü senaryosu çalıştırıldı; Node CI ve gerçek model/cihaz doğrulaması bekleniyor. Yalnız backend değiştiği için uygulama sürümü artırılmadı.

# v0.49 — Android OpenRouter ağ teşhisi (15 Aralık 2026)

- Doğrudan ücretsiz OpenRouter bağlantısındaki DNS, TLS, zaman aşımı ve ağ hataları artık özel HTTPS köprüsü/VPN kurulumu önermiyor. Yerel sabit mesajlar kullanılıyor; otomatik tekrar veya yeni model isteği yok. Özel köprü teşhisi korunuyor. 26 yerel Java teşhis kontrolü başarılı; APK CI, fiziksel telefon ve canlı model kabulü bekleniyor. Android güncellemesi için sürüm metadata eşitlendi. Sonraki: gerçek cihazda grafik ve ilan kabulü.

# v0.48 — Model bağlantısı teşhisi (15 Aralık 2026)

- Bağlantı testi yalnız beklenen POD_OK yanıtını başarı olarak gösterir; model yanıtı biçime uymuyorsa üretim doğrulandı sanılmaz. Android WebView köprüsü yoksa güncelleme ve manuel aktarım yönlendirmesi görünür. Canlı model ve fiziksel cihaz kabulü bekleniyor.

# v0.47 — Mobil ilan önerisini düzenle (15 Aralık 2026)

- AI ilan önizlemesinde başlık, açıklama ve etiketleri yeniden model çağrısı yapmadan düzenle. Aynı doğrulayıcıyla geçersiz öneriyi engelle; taslak, fiyat ve hak onayı korunur. Geçerli kayıt ilan incelemesini sıfırlar. Yerel sentetik doğrulama başarılı, Chromium/Android CI ve gerçek cihaz/model kabulü bekleniyor.

# v0.46 — Mobil grafik renk düzenleme (15 Aralık 2026)

- Şekli seçerek JSON kullanmadan rengini değiştir; mevcut doğrulama, hak/ilan onayı sıfırlama ve yerel kayıt korunur. Geometri düzenleme gelişmiş bölümde. PNG/ilan akışı ve yeniden açılış için regresyon genişletildi. Canlı model ve fiziksel cihaz bekleniyor.

# v0.45 — Kayıtlı tasarımdan devam (15 Aralık 2026)

- Tasarım açıldığında veya değiştirildiğinde PNG, temsili ürün önizlemesi ve ilana geçiş kısayolları görünür; boş taslakta gizlenir. Önizleme hazır olmadan mockup indirme kapalıdır. Yeniden açılış ve 320/360/412 px kontrolleri genişletildi. Sürüm/cache eşitlendi; CI ve gerçek telefon/model kabulü bekleniyor.

# v0.44 — Mobil AI bağlantı ve iptal akışı (15 Aralık 2026)

- Grafik ve ilan isteği iptal edildiğinde kullanıcıya taslağının korunduğu açıkça bildirilir. Asenkron bağlantı kontrolü sonrası Chromium onay testinde diyalog tamamlanmadan ikinci tıklama yapılması engellendi; iki akış için iptal, sıfır ek çağrı ve önizleme kontrolü eklendi. CI ve gerçek cihaz/model kabulü bekleniyor.
- Önceki başarılı main v0.43 APK bağlantısı güncellendi. Web cache ve Android sürümü yeni yayın adayıyla eşitlendi.

# v0.43 — Mobilde doğrudan ürün başlangıcı (15 Aralık 2026)

- Doğrudan grafik ve ilan üretimi, özel sunucuda da kayıtlı bağlantıyı ayar ekranına gitmeden kontrol eder. Kontrol sürerken taslak/tema veya kayıt durumu değişirse ücretli model onayı ve çağrısı yapılmaz. Birim regresyonu ve Chromium senaryosu eklendi; yeni CI bekleniyor.
- Ana panelden tema, isteğe bağlı hedef kitle ve ürün seçilerek yeni boş taslak açılır; örnek yazı, satış fiyatı, üretim veya kargo bedeli kopyalanmaz. Mevcut taslak korunur, kayıt sonrası doğrudan AI grafik alanı açılır. Model çağrısı veya kota tüketimi yoktur.
- Pages ve Android bağlantı farkı ana ekranda görünür. Mevcut taslağa dön seçeneği korunur. 320/360/412 px gerçek Chromium regresyon senaryosu, ayrı depolama, yeniden açılış ve sıfır model isteği kontrolleri CI'a eklenmiştir. Yeni test ve APK sonucu bekleniyor; gerçek cihaz/model kabulü yok.
- Önceki doğrulanmış main APK (150d70c) bağlantısı ve sona erme tarihi güncellendi. v0.43 web/Android/cache metadata eşitliği sağlanmalı; fiziksel kurulum teyit edilmedi.

# v0.42 — Android model yanıtı sözleşme düzeltmesi (15 Aralık 2026)

- P0: Native OpenRouter ve özel HTTPS köprüsü, başarı yanıtlarında `provider` alanını atlıyordu; web katmanı bu alanı doğruladığından geçerli model yanıtlarını bile bağlantı testi/tasarım/ilan akışında reddediyordu. İki native dönüşte doğrulanmış sağlayıcı kimliği korunur; web doğrulaması gevşetilmedi.
- Kaynak sözleşmesi ve iki web kopyasının gerçek campaignModel fonksiyonu ile taklit native yanıt üzerinde 19 yerel kontrol geçti; regresyon mevcut CI testlerine eklendi. APK/Chromium CI ve gerçek telefon/model testi bekliyor. Ücretli işlem ve sürüm numarası değişikliği yok. Sonraki kabul: güncel APK ile tek ürünün canlı AI grafiği, PNG ve ilan kaydı.

# v0.42 — Android kişisel OpenRouter ücretsiz bağlantı adayı (15 Aralık 2026)

- Native ayarlarda özel HTTPS köprüsüne ek olarak sunucusuz kişisel OpenRouter modu. Sabit `openrouter/free` ve resmi HTTPS endpoint; ücretli model fallback yok. API anahtarı sadece Android şifreli Keystore kaydında, WebView mesajına veya yedeğe girmez. Yapılandırma kontrolü model çağrısı değildir; her üretim native onaylı, sınırlandırılmış ve tekrar yok. Mevcut köprü ve Pages manuel mod korunur.
- 18 saf Java güvenlik/limit politika kontrolü yerelde geçti; CI'a eklendi. Android derleme, gerçek telefon ve canlı model doğrulanmadı. Sonraki kabul: kişisel OpenRouter anahtarıyla gerçek model testi, bir baskı PNG ve bir ilan kaydı. Ücretli çağrı/yayın yok.

# v0.42 — çalışır mobil köprü ön kontrolü (15 Aralık 2026, sürüm numarası değişmedi)

- Mevcut PR #28 üzerinde `backend/mobile-probe.cjs` eklendi. Çalışan HTTPS köprüsünün native config rotasına gerçek TLS ve eşleştirmeyle erişebilir, sağlayıcı yapılandırmasını kontrol eder; model isteği, ödeme, yayın ve sır çıktısı yok. Yerel 5/5 Node testi taklit HTTP yanıtlarıyla başarılı.
- Önceki PR head SHA 8f94741a7ff10c09e46abc309d119c849c214985 için push/pull_request workflow sorguları ve birleşik durum boş döndü. Son commit yalnız CHANGELOG olduğu ve mevcut Android workflow push path filtreli olduğu için kesin head CI doğrulanamadı; PR birleştirilmedi. Android CI'ı PR olayında ve main push'ında çalıştıracak şekilde düzenle, yeni probe testini CI'a dahil et.
- Gerçek kullanıcı ağı, sunucu barındırması, model hesabı ve fiziksel cihaz hâlâ doğrulanmadı. Ücretsiz/izinli özel HTTPS köprüsü kurulumu ve kullanıcı onaylı tek ürün canlı testi bir sonraki kabul kapısıdır; [kurulum](docs/MOBILE-BRIDGE.md).

# v0.42 — mobil bağlantı tanısı (sürüm numarası değişmedi, 15 Aralık 2026)

- PR #27 head 1f6bc594f0de4c5720e1940568b09bf0d34e1707: kaynak, mobil Chromium ve APK CI başarılı (https://github.com/utsenel/pod-studio/actions/runs/49386727257); main'e d07666b8009748bbd68f339841360cd1b74c8b7d olarak birleştirildi. Chromium modeli taklit upstream; canlı kabul değildir.
- Android artık eşleştirme kaydı, DNS, TLS güven zinciri, bağlantı/timeout, yanlış köprü rotası, kota, sağlayıcı ayarı ve sağlayıcı kimlik/izin hatalarını ayırır. Hata gövdesinden yalnız bilinen sabit mesaj tanınır; uzak hata metni ve sırlar WebView'e yansıtılmaz. Otomatik yeniden çağrı yok.
- 14 bağımsız Java tanı kontrolü yerelde geçti; aynı kontrol Android CI'a eklendi. APK ve gerçek cihaz testi bekleniyor.
- Canlı kullanım için yetkili özel HTTPS köprüsü ve kendi model hesabının sunucuda yapılandırılması gerekir; [kurulum](docs/MOBILE-BRIDGE.md). Sonraki kapı gerçek modelle tek PNG + ilan kabulü; Pages, gerçek model ve cihaz doğrulanmadan MVP açık kalır.

# v0.42 — tek ürün AI grafik + ilan kurtarma adayı (14 Aralık 2026)

- PR #26 head 183559fc6a1609ecaf3cf11ccb6b6707ab2fd55b: kaynak, mobil Chromium ve APK CI başarılı (https://github.com/utsenel/pod-studio/actions/runs/49376177431); main'e 578464b9cb6353605fa3e7cdf00e066bd9dadfae olarak birleştirildi. Gerçek model/telefon hâlâ engelli.
- Tasarım ekranından bağlı modele bir onaylı çağrı: 2–8 güvenli, sınırlandırılmış şekil ve tipografi kompozisyonu, gerçek Canvas önizleme, yeni yerel taslak, düzenlenebilir JSON ve şeffaf PNG. Harici SVG/HTML/URL/script kabul edilmez; eski taslak korunur. Modelin oluşturduğu geometri, fotoğraf/görsel modeli değildir.
- İlan ekranından bir onaylı çağrı: aynı tasarımın metni ve varsa vektör geometrisiyle başlık/açıklama/etiket, yerel önizleme/onay, kayıt. Fiyat, hak ve yayın onayı verilmez. Otomatik tekrar yok. Bağlantı yoksa kurulum yönlendirmesi; manuel mod korunur.
- Web/Android JS sözdizimi ve eşzamanlı kaynak üretimi; 26 hedefli geometri/yanıt/çizim kontrolü iki kaynakta geçti. Mobil Chromium/PNG/SEO ve APK yeni CI bekliyor (sahte upstream). Canlı model, fiziksel Android, ücretsiz/izinli sunucu ve gerçek mağaza bağlantısı doğrulanmadı. Sonraki yayın kapısı: izinli özel sunucuda gerçek modelle tek ürün testi; gerekirse bağlantı kurulumunu sadeleştir.
- Yeni veri alanı motif, yerel yedekte tutulur; eski sürüm bu alanı tanımaz. Eski sürüme dönmeden önce güncel özel JSON yedeğini koru.

# v0.41 — mobil bağlantı kurtarma adayı (sürüm numarası değişmedi)

- PR #25 tam head SHA 6c88a06288eb74921edd50b2172a4fd22587b5ea Android APK, kaynak ve mobil Chromium CI başarılı; main'e 28bb701871ddfc1aea8ed7e7dae89e604b966daf olarak birleştirildi. Canlı kullanıcı kabulü başarısız; MVP açık.
- Ayrı, yalnız native Android LLM HTTPS giriş noktası mevcut LLM işleyicisini kullanır; özel IPv4, mevcut TLS sertifikası, mobil kod ve sunucu tarafı sağlayıcı yapılandırması zorunlu. Başka rotalar kapalı. [Kurulum](docs/MOBILE-BRIDGE.md).
- Yerel 3/3 test (gerçek HTTPS, taklit upstream), CI adayı. Gerçek sağlayıcı, fiziksel cihaz ve barındırma yetkisi henüz yok. Sonraki: yetkili özel sunucu/model ile bir ürünün tasarım ve ilan kabul testi; AI baskı grafiği kalitesini doğrula.

# v0.41 — 14 Aralık 2026

- v0.40 PR #24 head 4fdef62f: mobil Chromium/sahte upstream, kaynak ve APK CI başarılı (https://github.com/utsenel/pod-studio/actions/runs/49349856549); main'e birleştirildi.
- Kampanyada tek onayla bir sınırlı AI partisi: en fazla 5 tasarım ve bunların boş SEO ilanları (2 çağrı); mevcut boş SEO önce (1 çağrı). Her geçerli yanıt önce yerel kontrol noktasına, sonra onaysız taslaklara kaydedilir. Eski kayıtlar/ilanlar korunur; hata halinde otomatik yeniden çağrı veya yayın yok. Önceki manuel mod korunur.
- Mobil Chromium sahte upstream senaryosu: tek onay, iki model çağrısı, kayıtlı tasarım ve SEO, yeniden açma. CI sonucu bekleniyor; canlı model, native Android çalıştırma ve fiziksel telefon doğrulanmadı. Sonraki: bütçeli çok partili devam ve hata/yeniden başlatma senaryoları; gerçek backend/model için kullanıcı yetkisi.

# v0.40 — 14 Aralık 2026

- v0.39 PR #23 doğrulanan head 7f57e225 üzerinde kaynak, gerçek mobil Chromium ve APK CI başarılı (https://github.com/utsenel/pod-studio/actions/runs/49337425371); main'e birleştirildi.
- Ayarlar: yapılandırma kontrolü ile gerçek model denemesi ayrıldı. Seçili modele tek sabit ve taslaksız test mesajı, açık olası ücret onayı, model kimliği ve yanıt doğrulaması, hata/yeniden deneme; mevcut taslak/prompt/yanıt korunur. Android aynı güvenli native köprüyü kullanır. Pages manuel mod korunur.
- Yeni Chromium testi gerçek yerel backend ve tamamen sahte upstream ile model bağlantısı/ret/hata/tekrar ve tasarım→SEO akışını sınar. Canlı sağlayıcı veya fiziksel Android doğrulaması değildir; CI sonucu bekleniyor. Sonraki: tek kampanya onayıyla kalıcı otomatik yürütme; gerçek özel backend kurulum ve model bağlantısı kullanıcı yetkisi gerektirir.

# v0.39–v0.38 — 14 Aralık 2026

- PR #22 ve #23: mevcut parti doğrulayıcılarıyla otomatik önizleme ve isteğe bağlı yerel kontrol noktası; kapsam değişiminde uygulanmaz, eski kayıt korunur.

# v0.37 — 14 Aralık 2026

- v0.36 PR #20 Android APK CI başarılı (https://github.com/utsenel/pod-studio/actions/runs/49299318785); main'e birleştirildi.
- Kampanya sıradaki iş düğmesi, aynı kapsamdaki geçerli SEO veya tasarım kontrol noktasını yeni prompt yerine açar. Öncelik SEO, ardından tasarım; karışık kampanyalı SEO yalnız manuel olarak açılır. Var olan önizleme/onay, veri modeli ve ücretsiz mod korunur. Yeni API çağrısı veya yayın yok.
- 12 saf yönlendirme kontrolü araç ortamında başarılı; Web/Android toplam 24 kaynak içi kontrol ve mobil yeniden açma senaryosu CI'a eklendi, sonuç bekleniyor. Sonraki: tek kampanyada açık model çalıştırma onayını ve güvenli hata yönetimini birleştirme. Canlı Pages/telefon/API doğrulanmadı.

# v0.36 — 14 Aralık 2026

- v0.35 PR #19 ilk CI hatasından sonra düzeltilen head 80e7f976 üzerinde gerçek mobil Chromium ve APK başarılı; main'e alındı (https://github.com/utsenel/pod-studio/actions/runs/49287684347).
- Toplu SEO önizlemesinden açık seçimle 1–5 boş ilanlı, görselsiz tipografi taslağına ait doğrulanmış önerileri yerel kontrol noktası olarak kaydet, yeniden aç, incele veya sil. Taslak/yanıt değişimi kontrolü; eski ilanlar ezilmez, devamda tekrar onay gerekir. Raw yanıt, API anahtarı veya prompt kaydedilmez; genel yedeğe dahil. Görselli ve dolu ilanlar normal manuel akışta kalır.
- Web/Android 34 yeni saf JS kontrolü ve inline sözdizimi başarılı. Gerçek mobil yeniden açma senaryosu CI'a eklendi; sonuç bekleniyor. Sonraki: tek kampanya kuyruğundan kayıtlı SEO partisine doğrudan devam ve isteğe bağlı backend otomasyonunda açık çağrı onayı. Canlı API/telefon doğrulanmadı; ücretli çağrı yok.

# v0.35 — 14 Aralık 2026

- v0.34 PR #18 Android APK workflow başarılı; main'e birleştirildi (https://github.com/utsenel/pod-studio/actions/runs/49276904607).
- Kampanya tasarım partisi için açık onaylı tek yerel kontrol noktası: doğrulanmış fikirler, IndexedDB/özel yedek, yeniden açma, kapsam/hedef/kaynak ve tekrar kontrolü, taslak üretiminden sonra geçersiz kaydın kaldırılması. Ham yanıt/anahtar kaydedilmez; otomatik API çağrısı yok.
- Web/Android yeni saf JS ve sözdizimi kontrolleri; mobil yeniden açma testi CI'a eklenir. Sonraki: toplu SEO kontrol noktası ve güvenli isteğe bağlı model yürütme. Canlı Pages/telefon/API doğrulanmadı.

# v0.34 — 14 Aralık 2026

- v0.33 PR #17 Android APK workflow başarılı; main'e birleştirildi (https://github.com/utsenel/pod-studio/actions/runs/49267110676).
- Kampanyaya özgü birleşik sonraki adım: boş SEO → kalan tasarım hedefi → yerel inceleme; diğer ürün/kitleler dışarıda, kapasite ve hedef yok durumu ayrı. Taslaklar üzerinden yeniden hesaplanır; mevcut prompt ve onaylar korunur, yayın yok.
- Web/Android 24 yeni saf JS kontrolü, inline sözdizimi ve kaynak eşitliği kontrol edildi. Mobil regresyon CI'a eklendi; sonuç bekleniyor. Sonraki: kesintiye dayanıklı parti yanıtı ve güvenli yeniden deneme. Canlı Pages/telefon/API doğrulanmadı.

# v0.33 — 14 Aralık 2026

- v0.32 PR #16 mobil Chromium ve APK CI başarılı; main'e birleştirildi. APK: https://github.com/utsenel/pod-studio/actions/runs/49256619527/artifacts/16735587333
- Fırsat/ürün/hedef kitle bazlı 1–50 benzersiz metin hedefi; IndexedDB ve JSON yedeğinde kalıcı, mevcut taslaklardan hesaplanan 1–5 fikir partileri. Önceki metinler prompt boyutu dahilinde eklenir; tüm portföy tekrar kontrolü, kapasite ve eski yanıt koruması. Kullanıcı onayı, manuel mod ve mevcut taslaklar korunur.
- Web/Android yeni 34 saf JS kontrolü ve iki inline sözdizimi başarılı; mobil regresyon CI'a eklendi, sonuç bekleniyor. Canlı Pages/telefon/API doğrulanmadı. Sonraki: parti yanıtı güvenli kayıt/geri dönüş ve otomasyon adımlarını tek ekranda devam ettirme.

# v0.32 — 14 Aralık 2026

- v0.31 PR #15 gerçek mobil Chromium ve APK başarılı; main'e birleştirildi.
- Fırsat portföyünde kayıtlı taslaklardan yeniden hesaplanan satış hazırlık kuyruğu; en çok beş boş SEO için tek tıkla prompt, kısmi ilanlar için inceleme, boş fikir kaynağı için tasarım. Veri şeması değişmedi, mevcut ilanlar ezilmez, yayın yok.
- Web/Android 24 yeni saf JS kontrolü ve iki inline sözdizimi başarılı. Mobil yeniden yükleme ve prompt geçişi regresyonu CI'a eklendi. Canlı Pages/telefon/API doğrulanmadı. Sonraki: kalıcı parti hedefi ve tekrar güvenli üretim.

# v0.31 — 14 Aralık 2026

- v0.30 PR #14 mobil Chromium ve APK CI başarılı; main'e birleştirildi. APK bağlantısı: https://github.com/utsenel/pod-studio/actions/runs/49237575548/artifacts/16726349832
- Araştırma varsayılanı: aynı kaynak/kapsam/tarihte Pareto fırsat katmanları, katman içinde karşılaştırılabilir büyüme ve arama/ilan sırası. Çakışan, eski ve sıfır aramalı ölçümler öncelik dışı; sıfır ilan geçerli sayıdır, oran uydurulmaz. Filtre katmanları değiştirmez.
- Maliyet kanıtı: aynı fırsat portföyündeki fiyat ve eşleşen pazar/teklif/baskı ölçüsüne sahip fiziksel ürünler için mevcut hesapla senaryo kârı; eksik/uyumsuz/dijital durumlar ayrı. Gerçek kazanç veya satış tahmini değil; maliyet farklı ürünlerde tek sıralama puanına karıştırılmaz.
- Web/Android toplam 40 saf JS kontrolü ve inline sözdizimi geçti. Mobil Chromium ve APK CI bekleniyor. Sonraki: fırsat portföyü için devam ettirilebilir parti kuyruğu. Canlı API/telefon doğrulanmadı.

# v0.30 — 14 Aralık 2026

- v0.29 PR #13 mobil Chromium ve APK başarılı; main'e birleştirildi. Doğrulanmış APK bağlantısı yenilendi.
- Fırsat → AI tipografi → yerel portföy → eksik kontrol ve boş ilanları toplu SEO seçimine aktarma. Ölçüm kopyası korunur; aynı ölçüm/ürün/hedef kitlede tekrar baskı metni engellenir, mevcut taslaklar ve onay kapıları korunur. Üyelik tam başlangıç ölçümünden türetilir; yeniden yüklemede seçici kullanılabilir, mevcut ilanların üstüne otomatik yazılmaz.
- Web/Android 38 saf JS kontrolü ve inline sözdizimi başarılı; mobil Chromium senaryosu ve CI testi eklendi. Canlı Pages/telefon/API doğrulanmadı. Sonraki: kanıta dayalı fırsat sıralama ve maliyet eksikliği, kalıcı parti yürütme. Gerçek satış veya ücretli çağrı yok.

# v0.29 — 14 Aralık 2026

- v0.28 PR #12 mobil Chromium ve APK CI başarılı; main'e birleştirildi. Doğrulanmış v0.28 APK bağlantısı güncellendi.
- İlan ekranında yerel SEO önerileri: eksik etiket, uzun/tekrarlı başlık ve bilinen doğrulama şablon notu. Engelleyici değil, hazır durumunu ve veri şemasını değiştirmez; sıralama iddiası yok.
- Eski SEO kopyalama düğmesi artık tüm araştırma kelimelerini taşımıyor; yalnız ürün verisi, açık araştırma seçeneği ayrı. Web/Android 20 saf JS kontrolü ve sözdizimi başarılı; mobil senaryo CI'a eklendi. Canlı Pages erişilemedi, fiziksel telefon ve API doğrulanmadı. Sonraki: katalog UX.

# v0.28 — 14 Aralık 2026

- v0.27 PR #11 mobil Chromium ve APK CI başarılı; main'e birleştirildi. Doğrulanmış v0.27 APK bağlantısı yenilendi.
- Araştırma kökenli taslakta açık seçimle AI tasarım ve SEO promptuna yalnız kendi başlangıç ölçümü ve varsa aynı kaynak/kapsamda çakışmayan dönem değişimi eklenir. Tema değişimi, ölçüm çakışması, belirsiz yüzde kontrolü; metriklerin alıcıya yönelik metne taşınmaması talimatı. Normal AI akışı, JSON şeması ve manuel PWA korunur. Otomatik gönderim yok.
- Web/Android 30 saf JS kontrolü başarılı; CI ve mobil senaryo eklendi. Canlı Pages, fiziksel telefon ve sağlayıcı doğrulanmadı. Sonraki: yerel SEO kontrolü ve izinli katalog bağlantı UX'i.

# v0.27 — 14 Aralık 2026

- v0.26 PR #11 gerçek mobil Chromium testi, yeniden açılışta eski v0.25 statik durum yazısı nedeniyle başarısız oldu; APK adımı atlandı, main v0.25 olarak korundu.
- Güncelleme kartının ilk sürüm bilgisi artık APP_VERSION üzerinden üretilir. Mobil güncelleme senaryosu version.json üzerinden mevcut ve bir sonraki sürümü hesaplar; sürüme bağlı sabit test metinleri kaldırıldı. İlk açılış ve yeniden açılış durumu kesin eşitlikle test edilir. Yeni Node regresyon kontrolü eklendi.
- v0.26 araştırma iyileştirmeleri aynı PR içinde korunur. Yeni CI sonucuna kadar main'e alınmaz. Sonraki: ürün araştırma kanıtı ile SEO bağlantısı. Canlı Pages/telefon/API doğrulanmadı; ücretli çağrı yok.

# v0.26 — 14 Aralık 2026

- v0.25 PR #10 mobil Chromium/APK CI başarılı; main'e birleştirildi. Doğrulanmış APK bağlantısı yenilendi.
- Araştırmada grup içi kelime filtresi, beş sıralama ve açılabilir aynı kaynak/kapsam ölçüm geçmişi. Çakışan dönemlerin trendi engellendi; sıfır baz veya sıfır ilan oranı uydurulmaz. Yerel veri şeması korunur. Legacy kayıtları metrik sıralamasında sona gider.
- Web ve Android üzerinde 30 saf JS kontrolü başarılı. Node ve mobil Chromium senaryoları eklendi. CI, canlı Pages ve fiziksel cihaz doğrulaması bekleniyor; ücretli API çağrısı yok. Sonraki: ürün bazlı araştırma kanıtı/SEO hazırlık kontrolü.

# v0.25 — 14 Aralık 2026

- v0.24 PR #9 mobil Chromium ve APK CI başarılı; main'e birleştirildi, doğrulanmış APK bağlantısı güncellendi.
- Görünür ve yerel kontrolü tamamlanan taslaklar arasından tek tek veya tümünü seçme, ürün başlığı/PNG adı önizlemesi, çakışma uyarısı ve açık indirme onayı. Seçim/filtre/taslak değişiminde onay iptal edilir. JSON şeması ve ayrı PNG çıktısı korunur; gerçek yayın yok.
- Tekil/toplu ilan dışa aktarımı ve hazır durumunda ortak biçim kontrolü: boş tasarım, başlık/açıklama sınırları ve kontrol karakterleri, Unicode normalizasyonlu tekrar etiketi. İlan ekranında eksik beyanlar da gösterilir. Bu Etsy onayı değildir.
- Web/Android kaynakları eşitlendi; seçili paket Node kontrolleri ve mobil Chromium senaryosu eklendi. CI ve fiziksel cihaz doğrulaması bekleniyor; canlı Pages erişimi bu ortamdan başarısız, canlı API kurulmadı. Sonraki: araştırma verisi kökeni ve ürün bazlı ön kontrol.

# v0.24 — 14 Aralık 2026

- v0.23 gerçek mobil Chromium ve Android APK CI başarılı, PR #8 main'e alındı. APK bağlantısı güncellendi.
- Seçilen 1–5 taslağa toplu AI SEO promptu, numaralı JSON yanıtı, tüm ilanlar için önizleme ve açık onay. Yanlış/eksik/tekrarlanan sıra, hatalı etiket ve değişmiş taslak reddi. Yerel kimlik ve görsel prompta eklenmez. Fiyat, görsel, hak alanları korunur; inceleme onayı sıfırlanır. Tek kayıt kuyruğu, başarısız kayıt uyarısı. Yayın yok.
- Web/Android eşitlendi, parser/izolasyon ve gerçek mobil regresyon testleri eklendi. Canlı Pages, fiziksel telefon ve özel API doğrulanmadı. Sonraki: seçilebilir yerel ilan ihracatı ve Etsy uygunluk kontrolü.

# v0.23 — 14 Aralık 2026

- v0.22 sunucu, mobil Chromium ve Android APK CI başarılı; PR #7 main'e birleştirildi.
- AI tasarım önizlemesinden tek fikir veya tüm 1–5 fikir: ayrı renk/metin önizlemeleri, seçim değiştiğinde yeniden onay, toplu kapasite kontrolü (100 taslak), kaynak taslağın korunması, yeni taslaklarda maliyet/fiyat ve hak/ilan onayı sıfırlama. Tek IndexedDB kayıt kuyruğu kullanılır; başarısız kayıt açıkça belirtilir. Gerçek ilan veya model çağrısı yapılmaz.
- Web ve Android kaynakları eşitlendi, sürüm/cache 0.23, Node parser/izolasyon ve mobil Chromium toplu kayıt regresyonları genişletildi. Canlı Pages, fiziksel cihaz ve özel API köprüsü teyidi bekliyor. Sonraki: toplu ilan metni hazırlama ve daha seçilebilir yerel ihracat.

# v0.22 — 14 Aralık 2026

- v0.21 CI başarılı, PR #6 main'e birleştirildi; doğrulanmış v0.21 APK bağlantısı güncellendi.
- Özel HTTPS PWA için ayrı, varsayılan kapalı proxy oturum doğrulaması. Web rotaları ikinci sunucu tarafı sır olmadan kapalı; native eşleştirme ve yerel loopback ayrı kalır. Pages manuel modu, taslak aktarım kılavuzu ve API yönlendirme reddi eklendi.
- Yeni HTTP sahte upstream testleri ve mobil statik mod kontrolleri. Eski özel web kurulumları yeni proxy kuralı gerektirir. Canlı Pages bu ortamdan erişilemedi; gerçek proxy/sağlayıcı ve telefon kurulumu henüz doğrulanmadı. Sonraki: toplu taslak UX.

# v0.21 — 14 Aralık 2026

- v0.20 PR #4 gerçek mobil Chromium (PNG/mockup dahil), Node ve APK derlemesi başarılı; main'e birleştirildi. Son doğrulanmış v0.20 APK bağlantısı güncellendi.
- Kurulu PWA dahil ana panelde yayın sürümünü çevrimiçi kontrol etme ve açık onayla yeniden açma. Başarısız/çevrimdışı kontrol güncel sürüm iddiasında bulunmaz. Kayıt hatası veya devam eden işlem güncellemeyi durdurur; kaydedilmemiş AI metinleri için uyarı; veriler ve önbellek zorla silinmez. PWA kurulumunda HTTP önbelleğinden eski dosya alma riski azaltıldı.
- Yeni sürüm tutarlılığı testi ve gerçek mobil tarayıcıda simüle edilen yayın yükseltme, çevrimdışı kontrol, iptal, kaydedilmemiş değişiklik engeli ve taslak korunması senaryoları. CI ve fiziksel cihaz sonucu henüz doğrulanmadı; canlı Pages adresine bu ortamdan erişilemedi. Sonraki: özel HTTPS PWA API köprüsünün kurulum/doğrulama kılavuzu ve toplu taslak UX.

# v0.20 — 14 Aralık 2026

- v0.19 gerçek mobil Chromium, Node testleri ve Android APK başarılı; #5 main'e birleştirildi. v0.19 doğrulanmış APK bağlantısı güncellendi.
- v0.18 AI tipografi taslak iş akışı, güncel v0.19 native mobil API ve statik PWA üzerine entegre edildi; v0.18 dalındaki başarısız mobil testte hak onayı yanlış ekranda aranıyordu, düzeltildi.
- Gerçek mobil tarayıcı testine AI tasarımından PNG ve mockup indirme, PNG imzası ve boyut kontrolleri eklendi. Mevcut hak/AI/ilan kontrolü, orijinal taslak korunması ve offline yedek testleri sürüyor. Yeni CI sonucu ve fiziksel telefon kurulumu henüz doğrulanmadı; canlı API kurulmadı. Sonraki: toplu taslak UX ve güvenli PWA API erişimi.

# v0.19 — Mobil API köprüsü

- Android APK, ayrı bir özel HTTPS API köprüsüne native bağlantı ve Android Keystore ile şifreli, LLM kapsamlı eşleştirme kodu ekler. Gerçek sağlayıcı anahtarları sunucuda kalır. Kullanıcı onayı ve native gönderim onayı zorunlu. WebView dış ağ blokajı korunur; yalnız native HTTPS istemcisi izinli köprüye bağlanır.
- Sunucu iki mobil LLM rotasını güvenilir ters proxy, ayrı token ve tarayıcı isteği reddiyle korur; mevcut istek limitleri korunur. PWA manuel modu ve v0.17 yerel ilan akışı değişmedi. v0.18 ayrı PR'da, mobil regresyon hatası nedeniyle bu dalın tabanı v0.17.
- Yeni Node sahte sağlayıcı/kimlik doğrulama testleri ve CI kontrolü; cihaz ve canlı API henüz doğrulanmadı. Yeni ücretli servis veya sağlayıcı çağrısı yapılmadı.

# v0.17 — 13 Aralık 2026

- v0.16 gerçek mobil Chromium/IndexedDB ve Android APK CI başarılı; ana dala birleştirildi. v0.16 doğrulanmış APK bağlantısı ve son kullanma tarihi güncellendi.
- SEO promptu üç alanlı JSON ister; elle yapıştırılan veya API yanıtından yerel ilan önizlemesi, biçim kontrolü, açık onay ve hedef taslak/yanıt değişikliği koruması. Başlık, açıklama, etiketler dışında alan değişmez (ilan inceleme onayı sıfırlanır). Eski ilan metni üzerine yazılır; önce yedek alın. Gerçek yayın yok.
- Yerel 12 parser kontrolü ve iki HTML sözdizimi geçti; CI'a parser ve gerçek mobil aktarım testi eklendi. Yeni APK, canlı API, Pages ve fiziksel cihaz henüz doğrulanmadı. PWA cache v17; Android kaynak v0.17.

# v0.16 (web/PWA + Android kaynak) — 13 Aralık 2026

- Son doğrulanmış v0.15 Android derlemesi için süreli doğrudan indirme, güncel adresi kopyalama; eski APK indirme bağlantısı süresi dolduğunda gizlenir. Kalıcı Actions bağlantısı korunur. Fiziksel cihaz kurulumu doğrulanmadı.
- Araştırma, tasarım ve ilan ekranından doğrudan AI görevine geçiş, mevcut promptu koruma onayı, ChatGPT ana sayfasına açık bağlantı. Android yalnız kullanıcı tıklamasıyla sabit HTTPS ChatGPT adresini dış tarayıcıda açabilir. Otomatik API çağrısı ve ilana yazma yok.
- Gerçek Chromium mobil görünüm, service worker çevrimdışı yükleme, IndexedDB taslak/geri yükleme, JSON kurtarma, AI gezinme ve yatay taşma regresyon testi CI’a eklendi. Özel sunucu ve gerçek model denenmedi. PWA cache v16 ve APK kaynak v0.16.

# v0.15 (web/PWA + Android kaynak) — 13 Aralık 2026

- Ayarlar → Yapay zekâ: taslak verisinden düzenlenebilir özgün fikir / SEO / araştırma promptu, manuel ChatGPT kopyalama, yanıt alanı. Anahtar ve URL tarayıcıya konmaz; yanıt otomatik uygulanmaz.
- İsteğe bağlı OpenAI, OpenRouter, Groq ve özel OpenAI uyumlu Chat Completions bağlantısı; sunucu ortam değişkenleri, açık kullanıcı onayı, aynı kaynak kontrolü, sınırlı istek ve çıktı. Varsayılan loopback; özel HTTPS erişimi için kimlik doğrulamalı ters proxy ve sunucu sırrı zorunlu. Statik Pages ve native APK manuel modda kalır. Canlı API, ücretli çağrı ve proxy kurulumu yapılmadı.
- PWA önbelleği v15, Android kaynak v0.15; taslak şeması aynı. Yeni Node testleri ve Android CI kontrolü eklendi. Canlı cihaz ve yayın testi ayrıca gerekli.

# v0.14 (web/PWA + Android kaynak) — 13 Aralık 2026

- Android HTML artık ana web kaynağından `node scripts/sync-android.cjs` ile üretilir; yerel dosya kaydetme köprüsü korunur, PWA kurulum ekranı ve service worker Android içinde devre dışı kalır. APK kaynak sürümü 0.14; veritabanı adı, şeması ve uygulama kimliği değişmedi. v0.13 kurtarma kopyası ve zaman damgalı JSON yedekleri Android'e taşındı.
- Android Actions derlemesi kaynak eşitliği ile web ve Android kurtarma testlerini kontrol eder; web HTML değişiklikleri de derlemeyi tetikler. PWA önbelleği v14. Canlı API veya ücretli hizmet açılmadı.
- Doğrulama: 14 üretim/sözdizimi kontrolü; her iki HTML üzerinde 15 recovery checks passed / 15 recovery checks passed. Sahte IndexedDB kullanıldı; gerçek cihaz, Pages ve yeni APK derleme sonucu henüz doğrulanmadı. Debug imzası farklı olabileceğinden güncelleme öncesi JSON yedeği alın.
- Sonraki: gerçek tarayıcıda kayıt ve geri yükleme regresyonu, eski testlerin geri kazanılması, APK derleme sonucunun doğrulanması.

# v0.13 (web/PWA) — 13 Aralık 2026

- Yedek yükleme öncesinde mevcut çalışma (kaydedilmemiş değişiklikler dahil) tek yerel kurtarma kopyası olarak saklanır. Yeni çalışma ve kurtarma kopyası aynı IndexedDB işlemi içinde yazılır; kota/yazma hatasında ikisi de geri alınır. Normal otomatik kayıt kurtarma kopyasını değiştirmez. Eski sekme sürümü kontrolü korunur.
- Ana sayfada önceki çalışmayı JSON indirme, zaman damgalı yedek dosya adı ve içe aktarmadan önce taslak/araştırma sayısı gösteren açık onay eklendi. Yeni başarılı içe aktarma önceki kurtarma kopyasını değiştirir; cihaz verileri silinirse kopya da silinir. Ayrı JSON yedeği önerilir.
- PWA önbelleği v13; mevcut veritabanı adı, şema sürümü, ana kayıt anahtarı, tasarım editörü, PNG, mockup, kâr ve ilan işlevleri korunur. Android APK v0.10 olarak kaldı.
- Doğrulama: depodaki `node tests/restore-recovery.cjs` kontrolü JavaScript ortamında sahte IndexedDB işlemleriyle yürütüldü, 15 kontrol başarılı; inline JS ve SW sözdizimi geçerli. Gerçek cihaz, gerçek IndexedDB ve canlı Pages yayın doğrulaması yapılamadı. Eski tam regresyon paketi henüz depoya taşınmadı.
- Sonraki: gerçek tarayıcıda geri yükleme/kota/yeniden açma testi, eski regresyon paketini depoya kazandırma ve Android/web sürüm eşitleme.

# v0.12 (web/PWA) — 13 Aralık 2026

- Android APK derlemesinin tüm adımları başarılı (Actions 49122635647); POD-Studio-Android arşivi 1.172.591 bayt, 20 Aralık 2026 14:39 UTC'ye kadar geçerli. Android sürümü v0.10 debug; fiziksel cihaz kurulumu doğrulanmadı.
- Ana sayfada PWA kurulumuna alternatif kalıcı Android derleme ekranı bağlantısı, indirme adımları, 7 günlük saklama süresi, debug imzası ve ayrı taslak depoları uyarısı eklendi. PWA önbelleği v12. İş mantığı ve önceki HTML'nin geri kalanı değişmedi.
- Doğrulama: 12 kontrol başarılı; inline JS ve SW sözdizimi, iş mantığı ve mevcut HTML'nin korunması, bağlantı güvenliği ve kurulum metni. Canlı Pages adresine bu ortamdan erişilemedi; fiziksel cihaz veya tam regresyon testi yapılmadı.
- Sonraki: orijinal regresyon testlerini depoya geri kazandır; gerçek cihazda taslak yedekleme/aktarım ve APK kurulumunu doğrula; güvenilir taslak yönetimine devam et.

# v0.11 (web/PWA) — 13 Aralık 2026

- Ana ekrana sürekli erişilebilir telefon kurulum kartı, tarayıcı gerçek kurulum olayı sunduğunda iki yükleme düğmesi, Android/iOS alternatif adımları, seçilebilir uygulama adresi ve çevrimdışı altyapı tanısı eklendi. Yükleme onayı gerçek kurulumla karıştırılmıyor. Taslakların silinmesini gerektirmiyor.
- PWA önbelleği v11; taslak depolama şeması ve işlevleri değiştirilmedi. Android yerel HTML sürümü v0.10 olarak korunuyor.
- Android APK ilk Actions çalışması 49120029794, SDK adımında `sdkmanager: command not found` ile durdu. SDK kurulum eylemi eklendi. Yeni derleme sonucu ayrıca doğrulanmalı; APK varmış gibi sunulmaz.
- Doğrulama: tam inline JS ve SW sözdizimi başarılı; sahte tarayıcı olaylarıyla 11 kontrol geçti (kurulum seçeneği yok, olay geldi, iptal, çift tetikleme, kabul, kuruldu, standalone, HTTPS, zaman aşımı, SW hazır ve benzersiz ID). Gerçek Android/Pages erişimi ve önceki tam regresyon paketi bu turda doğrulanmadı.
- Sonraki: APK derlemesini ve canlı PWA kurulumunu doğrula, önceki testleri depoya taşı. Ardından güvenilir taslak yönetimi ve kargo maliyeti geliştirmesi.

# v0.10 — 13 Aralık 2026

Temel: v0.9 ZIP ve değişiklik kaydı incelendi. GitHub API `utsenel/pod-studio` yine 404 döndürdü; başka depoya yazılmadı.

- Katalogda varyantın baskı alanı ayrıca seçilebilir; hedef fiziksel taslak adı/ürün tipi gösterilir. Açık onayla ölçü tasarıma aktarılır ve ölçü paneli açılır. İptal taslağı değiştirmez. Dijital ürün, geçersiz kaynak veya desteklenmeyen piksel ölçüsü engellenir; ürün/sağlayıcı değişince önceki katalog seçimi temizlenir.
- Seçilen ürün/sağlayıcı/varyant kimliği ve adı, konum, baskı yöntemi ve okuma zamanı `output.catalog` alanında sınırlı bir anlık kopya olarak saklanır; genel yedekte kalır, ilan JSON'una girmez. Boyutla birlikte yeni kaynak değişikliği ilan ve üretim ortağı onayını sıfırlar. Maliyet, hak onayı ve diğer taslaklar korunur. Manuel ölçü, teklif ölçüsü, varsayılan veya ürün tipi değişimi katalog kaynağını kaldırır. Kaynak kaydı imzalı doğrulama değildir. Fiziksel ürün tipinin katalog ürünüyle eşleşmesi kullanıcı onayına bırakıldı. PWA önbelleği v10, depolama anahtarı aynı.
- Bu tur yeni Printify API rotası, kargo maliyeti, uzak erişim, ücretli servis veya gerçek mağaza işlemi eklenmedi. Yerel salt okunur bağlantı korunur; statik Pages modu API'ye erişmez.

## Doğrulama
- 49 önceki Node kontrolü ve 4 yeni katalog aktarım test grubu geçti: maliyet ve hakların korunması, kaynak ayrımı ve yedek, boyut/tip/kaynak doğrulaması, manuel değişiklikte kaynağın temizlenmesi ve eşit boyutta kaynak değişiminin onayı sıfırlaması. Inline JS ve SW sözdizimi geçerli.
- 7 Chromium mobil senaryosu geçti. Genişletilen katalog senaryosu taklit API ve IndexedDB test çifti ile onay/iptal, hedef taslak, ölçü, kaynak yedeği, dijital engeli ve eski seçimin temizlenmesini doğruladı. İlk mobil katalog testinde filtre nedeniyle bulunmayan seçeneğe ilişkin test adımı düzeltildi ve yeniden geçti. Önceki PNG, toplu ilan, depolama, araştırma, fikir, teklif ve özel PNG senaryoları da geçti.
- Gerçek yerel origin navigasyonu tekrar `ERR_BLOCKED_BY_ADMINISTRATOR` döndürdü. Gerçek IndexedDB kalıcılığı, canlı Printify, Android ve GitHub Pages doğrulanmadı.

## Sonraki öncelik
Depo erişimini yeniden kontrol et; resmi Printify dokümantasyonuna göre ülke ve varyant bazlı salt okunur kargo maliyeti akışını tasarla, para birimini ve kaynak tarihini açıkça göster. Maliyet aktarımı ayrı kullanıcı onayı gerektirmeli. Uzak mobil erişim güvenli kimlik doğrulama ve TLS olmadan açılmamalı.

---

# v0.9 — 13 Aralık 2026

Temel: v0.8 ZIP ve önceki rapor incelendi. GitHub `utsenel/pod-studio` API sonucu 404; başka depoya yazılmadı.

- İsteğe bağlı, harici bağımlılıksız Node.js 22 yerel katalog köprüsü eklendi. Printify resmi API'sindeki blueprint, print provider ve variant GET uç noktaları kullanılır. Token yalnız sunucu ortam değişkeninden okunur. Sabit upstream, yalnız izinli GET rotaları, loopback bağlama, Host/origin ve özel başlık denetimi, yönlendirme reddi, 12 saniye timeout, 8 MiB yanıt sınırı, tek eşzamanlı istek ve 1 saniye aralık; yanıt alanları sınırlandırıldı, hata gövdesi/anahtar iletilmez. CORS izni verilmez.
- Bağlantı ekranında ürün arama, sağlayıcı ve varyant seçimi, konum/yöntem bazlı piksel ölçüleri eklendi. Gerçek veri olmadan örnek katalog gösterilmez. Fiyat ve taslaklar otomatik değiştirilmez. Yalnız aynı cihazdaki yerel modda etkin; statik PWA'da kapalı. Mağaza, sipariş, ürün oluşturma/yayınlama ve ücretli işlemler bu sürümde yok. Katalog sonuçları yedek veya tarayıcı kalıcı depolamasına yazılmaz; SW API'yi önbelleğe almaz. PWA önbelleği v9.
- Kullanım kararı: çok kullanıcılı/ağ üzerinden erişilen backend yerine güvenli yerel salt-okunur prototip. Telefon üzerinden uzak sunucu bağlantısı henüz desteklenmez; bu prototipi internete açmayın.

## Doğrulama
- Önceki 42 Node kontrolü ve 7 yeni katalog kontrol grubu başarılı. Yerel gerçek HTTP sunucusu ve taklit Printify yanıtı ile rotalar, şema, yanıt sınırları, yetkisiz isteklere ret, anahtarın tarayıcıya iletilmemesi, fiyat/mağaza alanlarının dışlanması, hız sınırı, hata ve anahtarsız mod doğrulandı. JS sözdizimi geçerli.
- Chromium 360 px: yeni katalog arayüzü test fikstürüyle doğrulandı. Statik modun kapalı kalması, üç seviyeli seçim, ölçü gösterimi ve yatay taşma kontrolü başarılı. Önceki altı mobil senaryo tekrar başarılı (ilk seri depolama testi sırasında zaman aşımına uğradı; depolama ve temel mobil test ayrı yeniden çalıştırıldı ve geçti).
- Gerçek Printify anahtarı, gerçek API yanıtı, Android cihaz, HTTPS Pages ve gerçek IndexedDB kalıcılığı doğrulanmadı. Ücretli servis, mağaza verisi, gerçek ilan/sipariş yok.

## Sonraki öncelik
Depo erişimini tekrar kontrol et. Katalog çıktısından kullanıcı onaylı taslak baskı ölçüsü seçimi ve kaynak kaydı; sonrasında gönderim maliyeti için para birimi/ülke bazlı salt okunur akış. Uzak mobil erişim için ayrı kimlik doğrulamalı güvenli sunucu tasarımı; gerçek yayın kapalı kalmalı.

---

# v0.8 — 13 Aralık 2026

Temel: v0.7 ZIP ve önceki rapor incelendi. GitHub API `utsenel/pod-studio` için yine 404 döndürdü; başka depoya yazılmadı.

- Tasarım > Baskı çıktı ölçüsü: ürün başına özel piksel genişliği/yüksekliği veya kayıtlı tedarikçi ölçüsü seçilebilir. Varsayılanlar ve eski kayıtlar korunur. Ürün tipi değişince özel ölçü sıfırlanır. Boyutlar 64–8192 px ve toplam 25 milyon piksel ile sınırlandırıldı; cihaz kapasitesi daha düşük olabilir. Ölçü değişikliği ilan inceleme onayını sıfırlar, tasarım hakları ve maliyetler korunur.
- Seçili ölçü baskı PNG'si, temsili mockup, AI görsel promptu, ilan JSON'undaki PNG adı ve teklif uyumluluğunda ortak kullanılır. Özel ölçüler genel yedekte saklanır, geçersiz boyutlu yedekler reddedilir. PNG üretimi paralel tetiklenemez; başarılı/başarısız kodlama sonrası çıktı canvas'ı küçültülür.
- Kaynak görselin kayıtlı piksel boyutlarından, en-boy oranı korunarak hedefe yerleştiğinde gereken büyütme katsayısı ve düşük çözünürlük uyarısı hesaplanır. Bu ön kontrol uyarıdır, kalite onayı veya DPI/gerçek baskı alanı doğrulaması değildir. Tipografi hedef çözünürlükte çizilir. Varsa gerçek tedarikçi şablonunun piksel ölçüsü kullanıcı tarafından seçilir; canlı katalog yoktur.
- PWA önbelleği v8; depolama anahtarı ve mevcut işlevler korunur.

## Doğrulama
- Node: önceki 37 kontrol ve 5 yeni test grubu geçti (boyut/PNG adı/onay, sınırlar ve geçersiz yedek, eski kayıt ve ürün tipi, teklif eşleşmesi, ölçek hesabı). Inline JS ve SW sözdizimi geçerli.
- Chromium 360 px: yeni mobil senaryo ve önceki 5 senaryo geçti. Yeni testte 100 × 200 PNG içe aktarıldı, 8× büyütme uyarısı görüldü, gerçek 1200 × 1600 PNG indirildi; dosya başlığı ve ilan dosya adı doğrulandı. Varsayılan 4500 × 5400 PNG, yedek, geçersiz boyut reddi, ürün değişimi, teklif uyumu ve yatay taşma kontrol edildi. Depolama simülasyonu kullanıldı.
- Gerçek HTTPS origin navigasyonu yine `ERR_BLOCKED_BY_ADMINISTRATOR`; gerçek IndexedDB, Android cihaz, canlı Pages yayını ve cihaz bellek sınırı doğrulanmadı. Ücretli servis, gerçek ilan, sipariş veya API çağrısı yok.

## Sonraki öncelik
Depo erişimini tekrar kontrol et. İsteğe bağlı, sunucu tarafında anahtar saklayan Printify bağlantısı için güvenli salt-okunur katalog/mağaza akışı, demo etiketleri ve testler; canlı yayın için ayrı açık onay. Gerçek origin doğrulaması mümkün olursa IndexedDB/PWA testlerini çalıştır.

---

# v0.7 — 13 Aralık 2026

Temel: v0.6 ZIP ve değişiklik kaydı incelendi. GitHub API `utsenel/pod-studio` için 404 döndürdü; başka depoya yazılmadı.

- Fiziksel ürün başına kullanıcı kaynaklı tedarikçi, varyant, hedef pazar, kaynak, teklif tarihi, USD üretim ve kargo maliyeti ile baskı şablonu piksel boyutları kaydedilebilir. Gerekli alanlar, tarih, negatif/geçersiz maliyetler ve tam sayı boyutlar doğrulanır. Canlı katalog veya fiyat doğrulaması yoktur.
- Teklifi açıkça uygulamak mevcut üretim/kargo maliyetlerini değiştirir ve ilan/üretim ortağı onaylarını sıfırlar. Satış fiyatı ve diğer ücretler korunur. Sonradan maliyet veya ürün tipi değişirse uyuşmazlık belirtilir. Piksel ölçüsü uyuşmazlığı da yerel hazır durumunu engeller. Bireysel ilan taslağı indirilebilir; inceleme bayrağı yanlış biçimde tamamlanmış görünmez. Gerçek DPI/baskı alanı kontrolü ve yeni boyutlarda otomatik çıktı üretimi bu sürümde yoktur.
- Teklif kaydı ve kaynak genel JSON yedeğinde kalır; bireysel/toplu ilan çıktısına eklenmez. Eski taslaklar teklif olmadan çalışır; maliyetlerin varsayım olduğu belirtilir. Dijital ürünlerde teklif paneli gizlenir. Üretim/kargo %10 artışının katkı kârına etkisi ayrı bir senaryo olarak gösterilir. Bu oran varsayımsal, fiyat tahmini değildir.
- Tasarım, PNG, mockup, araştırma, toplu ilan ve depolama yapısı korunur. PWA önbelleği v7.

## Doğrulama
- Node: önceki 32 kontrol ve 5 yeni teklif test grubu geçti (maliyet uygulama/onay, uyumsuzluk ve geriye uyumluluk, geçersiz veri reddi, yedek/ilan ayrımı, maliyet duyarlılığı). Inline JS ve SW sözdizimi geçerli.
- Chromium 360 px: beş mobil senaryo geçti; yeni teklif uygulama, maliyet farkı, ürün tipi geçişi, yedekte kaynak ve yatay taşma testleri başarılı. Mevcut PNG (4500 × 5400), toplu ilan, araştırma, fikir üretimi ve depolama simülasyonu yeniden çalıştırıldı.
- Gerçek HTTPS origin navigasyonu (Playwright yerel fixture üzerinden) `ERR_BLOCKED_BY_ADMINISTRATOR` ile engellendi. Gerçek IndexedDB kalıcılığı, canlı Pages yayını, Android kurulumu ve gerçek tedarikçi fiyatları doğrulanmadı. Mobil teklif senaryosu IndexedDB test çiftiyle yürütüldü. Ücretli servis veya gerçek ilan yayını yok.

## Sonraki öncelik
Depo erişimini tekrar kontrol et; gerçek origin testlerini mümkün olduğunda çalıştır. Ürün/baskı şablonu uyumluluğu için özel çıktı boyutları ve görsel çözünürlük ön kontrolü; sonrasında güvenli Printify/Etsy bağlantı protokolü ve yayın öncesi onay.

---

# v0.6 — 13 Aralık 2026

Temel: v0.5 ZIP ve önceki rapor doğrulandı. GitHub API `utsenel/pod-studio` için yine 404 döndürdü; başka depoya yazılmadı.

- Kaynak/tarih/kapsamı bulunan araştırma ölçümü artık mevcut taslağı değiştirmek yerine yeni, bağımsız bir ürün fikrine dönüştürülebiliyor. Kullanıcı ürün tipini, hedef kitleyi ve üç yaratıcı yaklaşım arasından tercihini belirliyor; otomatik trend veya satış iddiası yok. Kaynağı bilinmeyen eski ölçümler fikir üretimi için kullanılmıyor.
- Araştırma ölçümünün bir anlık kopyası ve yaklaşım yeni taslağın içinde saklanır; araştırma kaydı silinse/değişse bile başlangıç bağlamı korunur. Kaynak bilgisi yalnız yerel stüdyo ve genel yedekte bulunur, Etsy ilan JSON'una aktarılmaz. Depolama adı değişmedi.
- Yeni fikirde tasarım metni boş, fiyat/üretim/kargo sıfır, hak/ilan/üretim ortağı onayları kapalı. Diğer ücret varsayımları kullanıcı tarafından doğrulanmalı. Özgün metin ya da görsel yoksa adayın baskı PNG'si, ilan üretimi ve ilan dışa aktarımı engellenir. Stil/renk/AI beyanı değişiminde hak onayı sıfırlanır. Tasarım yaklaşımı görsel üretim promptuna eklenir; canlı AI veya otomatik hukuki hak doğrulaması yok.
- Önceki ürün editörü, kâr hesabı, toplu ilan, yedekleme ve PWA yapısı korunur. Önbellek v6.

## Doğrulama
- Node: önceki 28 kontrol ve 4 yeni fikir test grubu geçti (bağımsız taslak, kaynak kopyası ve normalizasyon, geçersiz seçim/kaynak reddi, boş tasarım engeli ve geriye uyumluluk). Inline JS ve SW sözdizimi geçerli.
- Chromium 360 px: yeni fikir senaryosu geçti; zorunlu hedef kitle, eski taslağın değişmemesi, boş PNG engeli, ilan üretimi, hak onayının sıfırlanması, yedekte kaynak ve yatay taşma kontrolü. Önceki 3 mobil senaryo da tekrar geçti (ilan/toplu çıktı/4500×5400 PNG, depolama simülasyonu, araştırma). Gerçek origin navigasyonu tekrar `ERR_BLOCKED_BY_ADMINISTRATOR`; IndexedDB kalıcılığı ve Android/Pages yayını uçtan uca doğrulanmadı. Yeni fikir testi IndexedDB test çifti kullandı.

## Sonraki öncelik
Depo erişimi ve gerçek origin testi; tasarım ve ilan için tedarikçi/ürün spesifikasyonu doğrulama, fiyat varsayımları ve telif/marka kontrolünü daha açık hale getirme. Gerçek API/yayın olmadan yerel güvenli taslaklar korunmalı.

---

# v0.5 — 13 Aralık 2026

Temel: v0.4 ZIP ve önceki değişiklik kaydı. GitHub API `utsenel/pod-studio` için tekrar 404 döndürdü; başka depoya yazılmadı.

- Araştırma ekranında 30 günlük arama, ilan sayısı, kaynak adı, pazar/kapsam ve dönem bitiş tarihiyle kullanıcı tarafından sağlanan ölçümler kaydedilir. Aynı kaynak/kapsam/tarihteki kayıtlar ayrı grupta karşılaştırılır. Sıfır ilan için oran hesaplanmaz; bu oran satış tahmini değildir.
- Aynı anahtar kelime, kaynak ve kapsam için en az 30 gün aralıklı önceki ölçümden mutlak ve yüzdesel değişim hesaplanır. Önceki arama sayısı sıfırsa yüzde gösterilmez. Eksik veya kaynağı belirsiz eski ölçümler korunur ancak kıyas dışında tutulur; veri uydurulmaz.
- 256 KiB sınırı olan JSON araştırma içe aktarımı, boş şablon ve kaynak bilgili JSON dışa aktarımı eklendi. Toplam 100 ölçüm sınırı. Tam tekrarlar atlanır; çakışan sayı, geçersiz tarih veya ölçüm tüm içe aktarımı reddeder. Genel uygulama yedeği eski tarihsiz kayıtları da içerir; araştırma aktarımı yalnız yeni şemalı kayıtları kapsar.
- AI araştırma promptu kaynak/kapsam/tarih ayrımını ve verinin kullanıcı beyanı olduğunu içerir. Otomatik Etsy taraması, canlı veri doğrulaması veya AI API çağrısı yok.
- IndexedDB adı ve genel yedek yapısı değişmedi. PWA önbelleği v5. Ürün tasarım, PNG, mockup, ilan ve kâr akışları değiştirilmedi.

## Doğrulama
- Node: önceki 21 kontrol (8 depolama/fiyat, 12 toplu işlem, 1 SW simülasyonu) ve 7 yeni araştırma test grubu başarılı. İlk yeni test çalıştırmasında test VM'inde eksik `nonneg` yardımcı fonksiyonu düzeltildi; tekrarında tüm gruplar geçti. JS sözdizimi kontrolü başarılı.
- Chromium 360 px: manuel araştırma girişi, toplu JSON aktarımı, sıfır ilan, dönem değişimi, çakışma reddi ve JSON indirme başarılı. Yatay taşma ve JS hatası yok. Önceki mobil ilan/PNG ve depolama/geri yükleme senaryoları da tekrar başarılı.
- Gerçek origin navigasyonu yine `ERR_BLOCKED_BY_ADMINISTRATOR`; bu nedenle gerçek IndexedDB kalıcılığı, Android yükleme ve Pages yayını doğrulanmadı. Mobil araştırma ve depolama testleri IndexedDB test çiftiyle çalıştı. Kaynağı belirtilen arama sayıları kullanıcı beyanıdır, dış kaynaktan doğrulanmaz.

## Sonraki öncelik
Depo erişimini tekrar kontrol et; gerçek origin testi mümkünse kalıcılık ve sekme çakışması testlerini çalıştır. Araştırma verisine dayalı tasarım/ilan adayları ve özgün tasarım hak kontrolü iş akışını iyileştir. Canlı mağaza bağlantısı için güvenli backend gereklilikleri ve kullanıcı onayını koru.

---

# v0.4 — 13 Aralık 2026

Temel: v0.3 ZIP ve önceki değişiklik kaydı incelendi. GitHub API `utsenel/pod-studio` için yeniden 404 döndürdü. Başka depoya yazılmadı.

- Taslaklar, araştırma kayıtları ve özgün görsel data URL’leri artık uygulama yoluna ayrılmış IndexedDB deposunda tek işlemle kaydedilir. İlk açılışta eski localStorage verisi doğrulanır ve kayıpsız taşınır; eski kayıt silinmez veya değiştirilmez. Mevcut yeni kayıt her zaman önceliklidir. Geçersiz görsel içeren yedek sessizce kırpılmaz, reddedilir.
- Sıralı ve birleştirilen otomatik kayıt kuyruğu, sürüm kontrolüyle eski sekmenin daha yeni kaydı ezmesini önler. Başarısız yazmada son başarılı kayıt korunur; kayıt uyarısı tüm ekranlarda görünür. Kaydedilmemiş değişiklikler için desteklenen tarayıcılarda ayrılma uyarısı vardır. IndexedDB engellenirse eski kayıt yalnız kurtarma kopyası olarak gösterilir; düzenlemeler kalıcı yazılmaz.
- Yedek yükleme ancak başarılı işlemden sonra ekrandaki taslakları değiştirir. Yedek yükleme sınırı 128 MiB, yeni görsel ve çoğaltma için toplam 100 MiB base64 karakter bütçesi. Tek görsel sınırı 8 MiB olarak korundu. Gerçek tarayıcı kotası daha düşük olabilir; düzenli yedek önerilir. PWA önbelleği v4.
- Önceki tasarım, PNG, mockup, fiyat, yerel ilan/SEO, toplu işlem ve çevrimdışı altyapısı korunuyor; canlı API kapalı.

## Doğrulama
- Node: 8 depolama/fiyat test grubu (asenkron IndexedDB test çifti), 12 toplu işlem kontrolü, 1 servis çalışanı simülasyonu başarılı. JS sözdizimi geçerli.
- Chromium 360 px: mevcut mobil ilan akışı, filtre, toplu JSON ve 4500 × 5400 PNG testi başarılı. Ayrı mobil testte IndexedDB test çiftiyle eski görselin yedek içeriğinde korunması, başarılı geri yükleme ve başarısız geri yüklemede önceki kaydın korunması başarılı. Sayfa JS hatası yok.
- Gerçek origin navigasyonu `ERR_BLOCKED_BY_ADMINISTRATOR` ile engellendi. Bu nedenle gerçek IndexedDB kalıcılığı, tarayıcı kotası, çok sekmeli yarış, Android kurulumu ve HTTPS yayını henüz uçtan uca doğrulanmadı. Test çiftinin başarısı gerçek tarayıcı veritabanı garantisi değildir. Eski sürüm sekmeleri kapatılmalı; yeni sürümün kayıtları eski sürümle eşzamanlanmaz.

## Sonraki öncelik
Depo erişimini kontrol et. Kaynak/tarih bilgili anahtar kelime verileri, arama hacmi ve rekabet oranının güvenilir yorumlanması; izinli veri içe aktarımı. Gerçek HTTPS testi mümkün olunca IndexedDB migrasyonu, kalıcılık, kota ve çok sekme testi ekle.

---

# v0.3 — 13 Aralık 2026

Temel: önceki doğrulanmış v0.2 paketi. GitHub API `utsenel/pod-studio` için yeniden 404 döndürdü; başka depoya yazılmadı.

- Mobil panel: ürün adı, tema, başlık ve hedef kitle üzerinden taslak arama; yerel kontrol durumuna göre filtreleme; taslağın eksik kontrollerinin açıkça gösterimi ve doğrudan ilan ekranına geçiş.
- Toplu JSON dışa aktarımı: yalnız görünen ve yerel kontrolü tamamlanmış taslaklar, kullanıcı onayı ile indirilir. Başlık/açıklama, etiket sınırı/tekrarı, pozitif fiyat ve hak/inceleme/üretim ortağı beyanı kontrol edilir. AI açıklaması mevcut bireysel dışa aktarımla aynı şekilde korunur. Bu, Etsy'nin onayı veya tüm yasal/platform şartlarının doğrulanması değildir.
- Paket ilan metinlerini içerir; baskı PNG'leri ayrı indirilir. Aynı adlı PNG'ler için çakışma uyarısı eklenir. Canlı API çağrısı ve ilan yayını yoktur.
- Mockup indirmenin önizleme hazır olmadan çalışması engellendi; hızlı taslak geçişlerinde yanlış dosya adı riski azaltıldı.
- PWA önbelleği v3; yerel taslak veri anahtarı ve yedek şeması korunuyor.

## Doğrulama
- Node: mevcut 5 kayıt/fiyat kontrolü, 1 servis çalışanı simülasyonu ve 12 yeni toplu işlem/filtre kontrolü geçti. Inline JS ve servis çalışanı sözdizimi geçerli.
- Chromium, 360 px: yatay taşma yok; ilan oluşturma ve kontrol işaretleme, taslak arama ve filtre, JSON indirme (içerik kontrolü), 4500 × 5400 PNG indirme başarılı; sayfa JS hatası yok. Test HTML enjekte edilerek çalıştırıldı; navigasyon ERR_BLOCKED_BY_ADMINISTRATOR nedeniyle mümkün olmadı. Gerçek kalıcılık, Android kurulumu ve canlı Pages yayını doğrulanmadı.
- Görsel depolama halen localStorage; yüksek çözünürlüklü görseller kotaya takılabilir. Bu tur daha az riskli toplu taslak ve arama işlevleri önceliklendirildi. IndexedDB geçişi yapılmadı.

## Sonraki öncelik
Depo erişimini kontrol et. Görseller için kayıpsız IndexedDB geçişi, kota/geri yükleme testleri; sonrasında kaynak ve tarih bilgili anahtar kelime kayıtları. Kullanıcı verilerini koru; gerçek API/yayın yetkisi yoksa demo olarak kal.

---

# v0.2 — 13 Aralık 2026

Temel: POD-Studio-GitHub-Pages.zip (v0.1). Önceki yerel sunucu sürümü değiştirilmedi; bu paket statik demo içindir.

- Mobil taslak listesi artık taşmadan sarılır; mevcut taslak kopyalanabilir, yeni kimlik alır ve ilan incelemesi sıfırlanır.
- Kalıcı kayıt durum göstergesi; kayıt başarısız olursa yedek alma uyarısı. Okunamayan eski verinin otomatik üzerine yazılması engellendi.
- Yedek yükleme doğrulaması: 1–100 taslak, benzersiz kimlikler ve geçerli aktif taslak. Depolamaya yazma başarısızsa mevcut taslaklar korunur.
- Kurulum durum göstergesi ve PWA servis çalışanı önbelleğinin kapsam bazlı izolasyonu. Yalnız uygulama statik dosyaları önbelleğe alınır; diğer projelerin önbellekleri ve API istekleri etkilenmez.
- Mevcut tasarım, PNG, mockup, fiyat ve ilan işlevleri korunur. Canlı bağlantı kapalı.

## Doğrulama
- Node: inline JS ve servis çalışanı sözdizimi geçerli.
- Node: 5 kontrol geçti (yerel kayıt, kimlik düzeltme, bozuk ve aşırı büyük yedek reddi, kota hatası göstergesi, kâr formülü).
- Node: servis çalışanı simülasyonu geçti (kapsam, önbellek ayrımı, çevrimdışı geri dönüş, API hariç tutma).
- Chromium: 360 px mobil viewport, taşma yok; taslak çoğaltma, ilan oluşturma, örnek kâr $6.84; sayfa JS hatası yok. HTML doğrudan test sayfasına enjekte edildi.
- Gerçek HTTP navigasyonu test ortamı tarafından ERR_BLOCKED_BY_ADMINISTRATOR ile engellendi. Gerçek çevrimdışı kurulum, Android cihaz ve tarayıcı kalıcılığı uçtan uca doğrulanmadı. PNG akışı değiştirilmedi, bu tur PNG çıktısı yeniden doğrulanmadı.
- GitHub API `utsenel/pod-studio` için 404 döndürdü. Canlı yayın/URL doğrulanmadı.

## Sonraki öncelik
Depo erişimi yeniden kontrolü; depolama kapasitesini görseller için IndexedDB ile iyileştirme, taslak arama/filtre ve toplu ilan kontrolü. Yeni paket tek kaynak kabul edilebilir; kullanıcı kaynaklarıyla çakışırsa onları koru.


## v0.38 — API parti yanıtından doğrudan incelemeye
- Kullanıcının açık onayladığı tek model isteği, mevcut kampanya tasarımı veya SEO partisiyle bağlanır. İstek öncesi ve sonrasında kapsam doğrulanır. Geçerli yanıt mevcut önizleme doğrulayıcısını otomatik çalıştırır; hiçbir taslak otomatik uygulanmaz veya yayınlanmaz. Otomatik yeniden çağrı yok.
- 13 taklit model senaryosu her iki platform kaynağında (26 toplam) ve JS sözdizimi araç ortamında geçti; CI gerçek mobil regresyonu ve APK ayrıca doğrulayacak. Canlı API veya ücretli istek yok.
- Sonraki: açık tercihle geçerli yanıtın yerel kontrol noktasına alınması ve tedarikçi seçeneklerinin karşılaştırması.


## v0.39 — İsteğe bağlı API parti kontrol noktası
- Tek çağrıya bağlı açık yerel kayıt tercihi; geçerli tasarım/boş SEO önizlemesi eski kaydı ezmeden saklanır. Hata ve kapsam değişiminde yeniden çağrı veya ilan uygulaması yok.
- 26 taklit model senaryosu her iki platform kaynağında (52 toplam), JS sözdizimi ve Android kaynak üretimi doğrulandı. Canlı API/fiziksel telefon yok; CI ayrıca doğrulayacak.
- Sonraki: aynı ürün/pazar için izinli tedarikçi tekliflerinin açıklanabilir karşılaştırması.


### v0.42 — Android ücretsiz modelde JSON uyumlu yönlendirme (15 Aralık 2026)
- Tek ürün AI grafik ve AI ilan çağrısında `response_format: json_object` ve `provider.require_parameters: true`; `openrouter/free` dışında model yok. Bağlantı testi ve serbest metin akışı değişmez. Mevcut yerel şema doğrulaması zorunlu; JSON modu doğru içerik garantisi değildir.
- Yarım kesilen veya filtrelenen cevap başarı olarak kabul edilmez; uygun ücretsiz model yoksa hata gösterilir, otomatik tekrar/ücretli modele geçiş yok.
- Yerel Java politika testi 28 kontrol; Android derleme/CI bekleniyor. Canlı model veya telefon doğrulanmadı.


### v0.42 — Mobil ayardan tek adımda model testine (15 Aralık 2026)
- Native ayar ekranı kapanınca kayıtlı sağlayıcı yapılandırması otomatik okunur; ayrı API kontrolü gerekmez. Model çağrısı ve kota tüketimi yoktur; açık Modeli test et onayı korunur.
- Android durum metni yerel yapılandırmayı canlı bağlantıdan ayırır. Chromium sentetik native köprü senaryosu eklendi; fiziksel Android ve gerçek model henüz doğrulanmadı. CI bekleniyor.


### v0.42 — Eski APK indirme engelini kaldır (15 Aralık 2026)
- Kurulum ekranı v0.38 yerine head SHA doğrulanmış PR #32 test APK paketine yönlendirir. Artefakt son kullanma zamanı 2026-12-22 05:42:19 UTC; süresi dolunca derleme listesi kalır. README sunucusuz OpenRouter kabul yolunu açıklar. Canlı model/telefon doğrulanmadı. CI bekleniyor.
