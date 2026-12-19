# Terra Four V6.8
# Terra Four V7.0

Bu sürüm, mevcut V6.8 uygulamasını ve tüm paket/kat/apartman işlevlerini korur. Aktif V7 katmanı Three.js PBR/ACES/WebGL render sunarken, mevcut WebGL/CPU motoru fallback olarak çalışma akışında kalır.

## Çalıştırma

```bash
npm install
npm run dev
npm run build
npm test
```

`BeforeBuild_V68_BACKUP.html` korunmuş V6.8 HTML yedeğidir. `index.html` aktif V7 giriş dosyasıdır.
`npm run build`, ayrıca Three.js kodu HTML içine gömülü tek dosyalı `dist/BeforeBuild_Terra_Four_V7.html` çıktısını üretir.
Terra_Four_V68.blend dosyasında üstteki sahne listesinden beş mekân arasında geçiş yapın. Kamera görünümü için Numpad 0, Cycles render için F12 kullanın. Malzemeye göre gruplanan parçaları düzenleme modunda L ile seçebilirsiniz.

## Yeniden üretim
Node ve Blender 4.3.2 ile proje kökünde çalıştırın. Önce elle düzenlediğiniz Blender dosyasını farklı adla kaydedin. Komutlar mevcut çıktının üzerine yazar.

    node export.cjs
    blender -b --python-exit-code 1 -P build.py

Aktarım tek yönlüdür. Prestij sahneleri sabit geometri olarak aktarılır. Etkileşimler HTML içinde çalışır. Web ve Cycles gölgelendiricileri farklıdır. GitHub Actions dört paket ve yedi görünümde geometri üretimini kontrol eder. Tarayıcı, fiziksel cihaz ve yansıma testleri ayrıca yapılmalıdır.
V67_README ve CODEX_MASTER_PROMPT önceki sürümün belgeleridir.
