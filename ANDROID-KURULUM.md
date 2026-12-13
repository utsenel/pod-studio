# POD Studio v0.10 – Android hazırlığı

Bu paket v0.10 web uygulamasını değiştirmeden Android'e özel bir WebView kabuğu ve GitHub Actions APK derleme tarifi ekler. **APK değildir; Android SDK bulunmayan hazırlık ortamında derlenememiştir.** Android cihaz testi yapılmamıştır.

## APK oluşturma
1. Yalnız `utsenel/pod-studio` deposuna bu ZIP'in içeriğini (gizli `.github` dizini dahil) yükle. Mevcut dosyalar varsa karşılaştırıp koru.
2. GitHub Actions > Android APK > Run workflow; derleme başarılı olursa Artifacts > POD-Studio-Android ZIP'ini indir ve aç.
3. `app-debug.apk` dosyasına dokun. Android uyarısını okuyup yalnız güvenilir kendi derlemene kurulum izni ver. Debug imzası deneme içindir; üretim/Play Store için ayrı kalıcı imza gerekir. CI ortamında yeniden oluşturulan debug anahtarı ileride APK güncellemesine engel olabilir. Güncelleme öncesi JSON yedeği al.

GitHub Pages için kök dizindeki mevcut PWA aynı kalmıştır. Pages üzerinden HTTPS yayınlandığında Chrome menüsünden uygulama kurulabilir. Android kabuğu statik çevrimdışı işlevlerle sınırlıdır; canlı Printify/Etsy bağlantısı yoktur. APK için ağ izni eklenmemiştir; Etsy ve Printify bağlantıları harici tarayıcıda açılır. API anahtarı saklanmaz. Tasarım ve yedek dışa aktarımı Android'in sistem dosya kaydetme penceresini kullanmak üzere hazırlanmıştır.

GitHub'ın ücretli servisleri veya ücretli mağaza işlemleri açılmamıştır. Public repoda standart GitHub-hosted runner ücretsizdir; özel depo kotaları ve kullanım koşulları geçerlidir.
