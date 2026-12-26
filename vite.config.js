import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOCAL_ASSET_SOURCE =
  'C:\\Users\\Prashant Sahu\\.gemini\\antigravity\\brain\\db26b390-794c-4c12-91f7-7cb8d78a4072';

const LOCAL_IMAGES = [
  ['hero_ghee_dosa_1798286355007.jpg', 'hero-ghee-dosa.jpg'],
  ['ghee_roast_dosa_editorial_v2_1798286876365.jpg', 'neru-ghee-dosa.jpg'],
  ['podi_masala_dosa_editorial_1798286851988.jpg', 'podi-masala-dosa.jpg'],
  ['ghee_podi_idli_editorial_1798286907332.jpg', 'ghee-podi-idli.jpg'],
  ['medu_vada_editorial_1798286980310.jpg', 'medu-vada.jpg'],
  ['south_indian_filter_coffee_1798286954390.jpg', 'filter-coffee.jpg'],
  ['neru_cafe_storefront_enhanced_1798287083655.jpg', path.join('gallery', 'neru-cafe-front.jpg')],
];

function ensurePublicImages() {
  try {
    if (!fs.existsSync(LOCAL_ASSET_SOURCE)) return;
    const targetRoot = path.join(__dirname, 'public', 'images');
    for (const [srcName, destRel] of LOCAL_IMAGES) {
      const destPath = path.join(targetRoot, destRel);
      if (fs.existsSync(destPath)) continue;
      const srcPath = path.join(LOCAL_ASSET_SOURCE, srcName);
      if (!fs.existsSync(srcPath)) continue;
      fs.mkdirSync(path.dirname(destPath), { recursive: true });
      fs.copyFileSync(srcPath, destPath);
    }
  } catch {
    // Non-fatal on external machines or CI deployments where images are already committed.
  }
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'neru-ensure-public-images',
      configResolved() {
        ensurePublicImages();
      },
    },
  ],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    assetsInlineLimit: 4096,
  },
});
