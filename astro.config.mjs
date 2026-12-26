// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Özel alan adı kullanıldığı için `base` ayarlanmaz.
  site: 'https://eskisehirpodolojimerkezi.com',
  integrations: [sitemap()],

  // Astro 7'de varsayılan 'jsx' davranışı satır sonlarındaki boşlukları
  // kaldırdığı için metin içi bağlantılarda kelimeler birleşebiliyor.
  compressHTML: true,

  vite: {
    build: {
      // Lightning CSS üretim derlemesinde vendor ön eklerini atmasın.
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },
});
