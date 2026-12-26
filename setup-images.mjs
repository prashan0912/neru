import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicImagesDir = path.join(__dirname, 'public', 'images');
const galleryDir = path.join(publicImagesDir, 'gallery');

const sourceDir =
  'C:\\Users\\Prashant Sahu\\.gemini\\antigravity\\brain\\db26b390-794c-4c12-91f7-7cb8d78a4072';

const files = [
  { src: 'hero_ghee_dosa_1798286355007.jpg', dest: 'hero-ghee-dosa.jpg' },
  { src: 'ghee_roast_dosa_editorial_v2_1798286876365.jpg', dest: 'neru-ghee-dosa.jpg' },
  { src: 'podi_masala_dosa_editorial_1798286851988.jpg', dest: 'podi-masala-dosa.jpg' },
  { src: 'ghee_podi_idli_editorial_1798286907332.jpg', dest: 'ghee-podi-idli.jpg' },
  { src: 'medu_vada_editorial_1798286980310.jpg', dest: 'medu-vada.jpg' },
  { src: 'south_indian_filter_coffee_1798286954390.jpg', dest: 'filter-coffee.jpg' },
  {
    src: 'neru_cafe_storefront_enhanced_1798287083655.jpg',
    dest: path.join('gallery', 'neru-cafe-front.jpg'),
  },
];

let copied = 0;
let alreadyPresent = 0;
let missingSource = 0;

for (const file of files) {
  const destPath = path.join(publicImagesDir, file.dest);
  if (fs.existsSync(destPath)) {
    alreadyPresent += 1;
    continue;
  }

  const srcPath = path.join(sourceDir, file.src);
  if (!fs.existsSync(srcPath)) {
    missingSource += 1;
    continue;
  }

  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.copyFileSync(srcPath, destPath);
  copied += 1;
  console.log(`[neru-images] Copied public/images/${file.dest.replace(/\\/g, '/')}`);
}

if (copied > 0) {
  console.log(`[neru-images] Done: ${copied} image(s) copied into public/images/.`);
} else if (alreadyPresent === files.length) {
  console.log(`[neru-images] All ${alreadyPresent} images are already in public/images/.`);
} else if (missingSource > 0) {
  fs.mkdirSync(galleryDir, { recursive: true });
  console.log(
    `[neru-images] ${alreadyPresent}/${files.length} present; ${missingSource} source file(s) not found on this machine.`
  );
}
