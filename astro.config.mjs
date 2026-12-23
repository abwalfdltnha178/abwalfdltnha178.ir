// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://abwalfdltnha178.ir',
  output: 'static',
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Vazirmatn',
      cssVariable: '--font-sans',
      weights: [600, 700, 800],
      styles: ['normal'],
      subsets: ['arabic'],
      fallbacks: ['Tahoma', 'Segoe UI', 'Arial', 'sans-serif'],
      optimizedFallbacks: true,
    },
  ],
});
