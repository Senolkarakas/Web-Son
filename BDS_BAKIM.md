# Küresel BDS Bölümü — Bakım ve Güncelleme Notu

Bu sitedeki **Küresel BDS** içeriği otomatik güncellenmez; hem ana sayfadaki tanıtım bölümü (`index.html#kuresel-bds`) hem de ayrıntılı sayfa (`bds.html`) tek bir ortak veri dosyasından beslenir: **`bds-data.js`**.

Her güncelleme öncesinde bilgiler yalnızca şu iki resmî kaynaktan doğrulanmalıdır:
- https://bdsmovement.net/
- https://bdsturkiye.org/

## 1. Yeni BDS Haberi veya Kazanım Ekleme

1. `bds-data.js` dosyasındaki `news` dizisini açın.
2. **Eski haberleri silmeyin.** Yeni haberi dizinin en başına ekleyin; eski kayıtlar tarihe göre **Tüm BDS Haberleri** arşivinde görünmeye devam eder.
3. Yeni haberin öne çıkmasını istiyorsanız yeni kayıtta `featured: true` yapın, önceki öne çıkan kayıtta `featured: false` yapın.
4. Haberin kendi görseli kullanım koşullarına uygunsa görseli `assets/bds/` klasörüne açıklayıcı bir adla kaydedin ve `image`, `imageAlt`, `imageWidth`, `imageHeight`, `imageCredit` alanlarını doldurun. Kaynakta görsel yoksa `image: ""` bırakın; başka bir haberin fotoğrafını kullanmayın.
5. `sourceUrl`, `sourceDate`, `sourceDateISO` (`YYYY-MM-DD`) ve `lastChecked` alanlarını doldurun.

## 2. Boykot Hedefi Ekleme, Güncelleme veya Arşivleme

1. `bds-data.js` dosyasındaki `targets` dizisini açın.
2. Yalnızca resmî BDS rehberinde (`https://bdsmovement.net/Guide-to-BDS-Boycott`) veya `https://bdsturkiye.org/` çağrılarında doğrulanabilen hedefleri ekleyin.
3. `category` alanı şu beş değerden biri olmalıdır:
   - `oncelikli-tuketici` — Öncelikli tüketici boykotları
   - `tabandan-organik` — BDS’nin desteklediği tabandan boykot kampanyaları
   - `baski` — Baskı kampanyaları
   - `yatirim-dislama` — Yatırımların geri çekilmesi ve sözleşmelerden dışlama
   - `turkiye-kampanyalari` — Türkiye’deki kampanyalar
4. Kampanyası başarıyla sona eren bir şirketi güncel hedef gibi göstermeyin: ilgili kayıtta `archived: true` yapın (veya aktif listeden çıkarın) ve kazanım haberini `news` arşivinde tutun.

## 3. Son Kontrol Tarihini Güncelleme

- İnceleme tamamlandığında `bds-data.js` içindeki `meta.lastChecked` ve `meta.lastCheckedISO` alanları ile güncellenen kayıtların `lastChecked` alanını gerçek kontrol tarihiyle güncelleyin.
- Yeni bir resmî boykot rehberi görseli yayımlandığında dosyayı `assets/bds/` içine kaydedip `bds.html` içindeki `<figure class="bds-guide-infographic">` görsel yolunu ve `meta.officialGuideDate` alanını güncelleyin.
