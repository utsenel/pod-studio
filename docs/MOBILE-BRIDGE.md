# Android: tek Node servisiyle özel HTTPS LLM köprüsü

Bu alternatif mevcut `backend/llm.cjs` işleyicisini kullanır. Ters proxy veya Docker gerektirmez; yalnız iki native LLM uç noktası açıktır. Pages veya özel PWA modu değildir. Mağaza, web, katalog, sipariş, yayın rotası yoktur. Model anahtarı sunucuda kalır.

## Ön koşul (yeni hizmet satın alma gerektirmez)

- Yetkilendirilmiş mevcut Linux/Node 22 sunucusu, telefonun eriştiği özel ağ/VPN IPv4 adresi. Güvenlik duvarında yalnız kendi özel ağın/cihazın erişebilsin. İnternete port yönlendirme yapma.
- O özel adrese çözümlenen, telefonda güvenilir HTTPS adı ve mevcut geçerli TLS sertifikası (full chain) / özel anahtarı. Özel anahtar sadece servis kullanıcısınca okunmalı (0600). 443 yerine örneğin 8443 kullanabilirsin; TLS ve adres doğrulamasını devre dışı bırakma.
- Kendi Groq/OpenRouter hesabında izinli model ve anahtar; ücretsiz kota/model uygunluğunu sağlayıcı hesabından kontrol et. Alternatif OpenAI ya da mevcut OpenAI uyumlu yerel sunucu. Hiçbir sağlayıcı çağrısı kurulum sırasında yapılmaz.

## Kurulum (depo dışında, özel dosya)

Servis kullanıcısının home dizininde `umask 077` çalıştır, sonra yalnız kendi okuyabileceğin bir env dosyasını editörle oluştur (örneğin `~/.pod-mobile.env`, izin 0600). Aşağıdakiler **örnek alan adlarıdır; kendi değerlerini güvenli biçimde yerelde gir.** Depoya, terminal geçmişine, sohbet veya ekran görüntüsüne gerçek sır koyma. Mobil eşleştirme kodu için ayrı bir rastgele 32 bayt (64 küçük hex karakter) oluştur: `openssl rand -hex 32`. Kod sağlayıcı anahtarı değildir.

```dotenv
POD_PRIVATE_ORIGIN=https://SANA_AIT_GUVENILIR_AD:8443
POD_MOBILE_BIND=OZEL_IPV4_ADRESI
POD_MOBILE_TOKEN=AYRI_64_HEX_KOD
POD_TLS_CERT=/ozel/tls/fullchain.pem
POD_TLS_KEY=/ozel/tls/privkey.pem
POD_GROQ_MODEL=HESABINDAKI_MODEL_ID
POD_GROQ_API_KEY=SUNUCUDAKI_KENDI_ANAHTARIN
```

OpenRouter için son iki alanı `POD_OPENROUTER_MODEL` ve `POD_OPENROUTER_API_KEY` ile değiştir. Diğer desteklenen ortam değişkenleri: [LLM.md](LLM.md).

Depo kökünden:

```sh
node --env-file="$HOME/.pod-mobile.env" backend/mobile-bridge.cjs --check
node --env-file="$HOME/.pod-mobile.env" backend/mobile-bridge.cjs
```

İlk komut sadece yapılandırmayı, sertifika adresini/süresini ve anahtar eşleşmesini kontrol eder; Android güven zinciri veya gerçek model erişimi testi değildir. İkinci komut yalnız belirtilen özel IPv4/portu dinler; başka hizmetleri değiştirmez. Kalıcı servis gerekiyorsa mevcut sunucu yöneticinle ayrı servis olarak çalıştır.

## Model çağrısı yapmadan çalışan köprüyü doğrula

Köprü çalışırken aynı özel ağdaki yetkili Node 22 ortamında mevcut özel env dosyasıyla:

```sh
node --env-file="$HOME/.pod-mobile.env" backend/mobile-probe.cjs
```

Bu komut HTTPS güven zinciri, gerçek config rotası, mobil eşleştirme ve sunucudaki sağlayıcı listesini kontrol eder. Yalnız sağlayıcı kimlikleri gösterilir; API anahtarı, eşleştirme kodu ve yanıt gövdesi yazdırılmaz. TLS güveni atlanmaz, yönlendirme takip edilmez ve model çağrısı yapılmaz. Başarılı olsa bile fiziksel telefon ve canlı model kabulü değildir. Kendi sunucunda ağ erişimini doğrulamadan telefon kurulumuna geçme. Yerel test: `node --test tests/mobile-probe.cjs` (taklit HTTP yanıtları).

## Android kabul testi

1. Güncel APK → Ayarlar → Mobil API bağlantısı → özel HTTPS adresi ve ayrı mobil eşleştirme kodu.
2. API bağlantısını kontrol et. Sağlayıcı/model listelenmeli. **Modeli test et** ile açık çağrı onayını ver; ancak gerçek yanıt gelirse canlı bağlantı doğrulanmış sayılır.
3. Tek ürünle AI tasarım ve SEO akışını dene; PNG ve başlık/açıklama/etiket taslağını kontrol et. Baskı grafiği kalitesi ve canlı model doğrulaması ayrıca gereklidir.

Hata varsa: adresin özel ağdan çözümlendiğini, portu, TLS güven zincirini ve eşleştirme kodunu kontrol et. Sağlayıcı listelenip model çağrısı başarısızsa model kimliği/anahtar/kota kontrolü gerekir. TLS güveni atlanmaz. Mevcut ters proxy/PWA yöntemi için [PRIVATE-PWA.md](PRIVATE-PWA.md).

## Test kapsamı

`node --test tests/mobile-bridge.cjs`: gerçek localhost HTTPS taşıma, geçici test sertifikası, eşleştirme, kapalı diğer rotalar, yanlış host/browser/proxy başlığı, sahte model yanıtı, tekrar sınırı, başlangıç TLS/izin doğrulaması. Sağlayıcıya ağ çağrısı yoktur. Gerçek telefon, gerçek model ve kullanıcı ağı henüz doğrulanmadı.
