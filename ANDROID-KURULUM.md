# POD Studio – Android kurulum

## Hazır test APK'sı (v0.10)
13 Aralık 2026: [Android derlemesi](https://github.com/utsenel/pod-studio/actions/run/49122635647) başarılı; APK arşivi [POD-Studio-Android](https://github.com/utsenel/pod-studio/actions/runs/49122635647/artifacts/16678969122) 20 Aralık 2026 14:39 UTC'ye kadar saklanır. GitHub oturumu gerekebilir. ZIP'i çıkar ve app-debug.apk dosyasını aç. Yalnız kendi güvenilir derlemene kurulum izni ver. Bu debug APK'sıdır; fiziksel cihaz kurulumu ve işlev testi henüz yapılmadı.

## Güncel APK derlemeleri
[Android APK workflow](https://github.com/utsenel/pod-studio/actions/workflows/android-apk.yml) → başarılı çalıştırma → Artifacts. Yeni derleme gerektiğinde Run workflow. Web PWA ve Android sürümleri farklı olabilir. Debug imzası CI çalıştırmaları arasında değişebilir; üretim/Play Store için ayrı kalıcı imza gerekir. Güncelleme öncesi JSON yedeği al. PWA ve APK'nın taslak depoları ayrıdır; yedek dışa aktarımı ve içe aktarımı gerekir.

GitHub Pages için kök dizindeki mevcut PWA aynı kalmıştır. Pages üzerinden HTTPS yayınlandığında Chrome menüsünden uygulama kurulabilir. Android kabuğu statik çevrimdışı işlevlerle sınırlıdır; canlı Printify/Etsy bağlantısı yoktur. APK için ağ izni eklenmemiştir; Etsy ve Printify bağlantıları harici tarayıcıda açılır. API anahtarı saklanmaz. Tasarım ve yedek dışa aktarımı Android'in sistem dosya kaydetme penceresini kullanmak üzere hazırlanmıştır.

GitHub'ın ücretli servisleri veya ücretli mağaza işlemleri açılmamıştır. Public repoda standart GitHub-hosted runner ücretsizdir; özel depo kotaları ve kullanım koşulları geçerlidir.

## v0.14 kaynak güncellemesi
Android/web kaynakları eşitlendi; yeni APK sonucu henüz doğrulanmadı. v0.10 APK bağlantısı eski test sürümüdür. v0.14 için güncel başarılı derlemeyi ve sürümü kontrol et. Yükseltmeden önce JSON yedeği al; CI debug imzası farklıysa mevcut APK'nın üzerine kurulamayabilir. Verileri silmeden önce yedeğin geçerli olduğunu doğrula.
