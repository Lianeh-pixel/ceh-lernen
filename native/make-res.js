// Erzeugt die Android-Symbole und das Startbild aus icons/maskable.svg.
// Einmalig lokal ausführen: node native/make-res.js  (braucht Playwright/Chromium)
const fs = require("fs"), path = require("path"), { chromium } = require("playwright");
const root = path.join(__dirname, ".."), out = path.join(__dirname, "res");
const mask = fs.readFileSync(path.join(root, "icons", "maskable.svg"), "utf8");
const fg = mask.replace(/<rect[^>]*\/>/, "");
const round = mask.replace('<rect width="512" height="512" fill="#ffffff"/>', '<circle cx="256" cy="256" r="256" fill="#ffffff"/>');
const sq = mask.replace('<rect width="512" height="512" fill="#ffffff"/>', '<rect width="512" height="512" rx="96" fill="#ffffff"/>');
const D = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  async function png(src, size, file, pad = 0) {
    await p.setViewportSize({ width: size, height: size });
    const inner = size - 2 * pad;
    await p.setContent(`<html><body style="margin:0;background:transparent"><div style="padding:${pad}px">${src.replace("<svg ", `<svg width="${inner}" height="${inner}" style="display:block" `)}</div></body></html>`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    await p.screenshot({ path: file, omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
  }
  for (const [d, f] of Object.entries(D)) {
    await png(sq, 48 * f, `${out}/mipmap-${d}/ic_launcher.png`);
    await png(round, 48 * f, `${out}/mipmap-${d}/ic_launcher_round.png`);
    // Vordergrund für adaptive Symbole: 108dp, sichtbar sind die mittleren 72dp
    await png(fg, 108 * f, `${out}/mipmap-${d}/ic_launcher_foreground.png`, 18 * f);
  }
  await png(round, 288, `${out}/drawable-nodpi/splash_icon.png`);
  await b.close();
  console.log("fertig");
})();
