// Builds static/og.jpg, the Open Graph / Twitter card image (1200x630, the 1.91:1 format used by
// LinkedIn, Facebook and X): dark background like the site, the profile photo in a circle on the
// left, and the name plus a short line on the right, in the site's font (Inter).
//
// The card is laid out in HTML/CSS and captured with headless Chrome, because the Inter font in
// @fontsource-variable/inter is WOFF2 only, which sharp (Pango/FreeType) cannot read.
// Needs Chrome or Chromium: set CHROME_PATH if it is not found on the PATH.
//
// Run with `npm run og` whenever the photo or the text changes, and commit static/og.jpg.
// Keep OG_IMAGE in src/lib/site.ts in sync with the size.
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));

const WIDTH = 1200;
const HEIGHT = 630;
const NAME = 'Daniel Rama';
const LINE = 'Informatics and Computing Engineering student at FEUP, Porto.';

function findChrome() {
	const candidates = [process.env.CHROME_PATH, 'google-chrome-stable', 'google-chrome', 'chromium', 'chromium-browser'].filter(Boolean);
	for (const bin of candidates) {
		try {
			execFileSync(bin, ['--version'], { stdio: 'ignore' });
			return bin;
		} catch {
			// try the next one
		}
	}
	throw new Error('Chrome/Chromium not found: install it or set CHROME_PATH');
}

// Photo at 2x the displayed size, embedded as a data URL
const photo = await sharp(root('src/lib/assets/profile.webp')).resize(800, 800, { fit: 'cover' }).jpeg({ quality: 90 }).toBuffer();
const fontUrl = pathToFileURL(root('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')).href;

// Colours are the dark theme tokens from src/routes/layout.css
const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
@font-face { font-family: 'Inter Variable'; src: url('${fontUrl}') format('woff2'); font-weight: 100 900; font-display: block; }
html, body { margin: 0; width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; }
body { display: flex; align-items: center; gap: 80px; padding: 0 90px 0 110px; box-sizing: border-box;
	background: oklch(0.145 0 0); font-family: 'Inter Variable', sans-serif; -webkit-font-smoothing: antialiased; }
img { width: 400px; height: 400px; border-radius: 50%; object-fit: cover; flex-shrink: 0;
	box-shadow: 0 0 0 3px oklch(1 0 0 / 12%); }
h1 { margin: 0; font-size: 84px; font-weight: 700; letter-spacing: -0.025em; line-height: 1.05; color: oklch(0.985 0 0); }
p { margin: 24px 0 0; font-size: 36px; line-height: 1.35; color: oklch(0.708 0 0); }
</style></head>
<body><img src="data:image/jpeg;base64,${photo.toString('base64')}" alt=""><div><h1>${NAME}</h1><p>${LINE}</p></div></body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'og-'));
try {
	const page = join(dir, 'og.html');
	const shot = join(dir, 'og.png');
	writeFileSync(page, html);
	execFileSync(findChrome(), [
		'--headless=new',
		'--disable-gpu',
		'--hide-scrollbars',
		'--force-device-scale-factor=1',
		`--window-size=${WIDTH},${HEIGHT}`,
		'--virtual-time-budget=5000', // let the web font load before the capture
		`--screenshot=${shot}`,
		pathToFileURL(page).href
	], { stdio: 'ignore' });

	const info = await sharp(shot)
		.extract({ left: 0, top: 0, width: WIDTH, height: HEIGHT })
		.jpeg({ quality: 85, mozjpeg: true, progressive: true })
		.toFile(root('static/og.jpg'));
	console.log(`og.jpg: ${info.width}x${info.height}, ${info.size} bytes -> static/og.jpg`);
} finally {
	rmSync(dir, { recursive: true, force: true });
}
