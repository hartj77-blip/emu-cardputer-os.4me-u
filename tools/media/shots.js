// Usage: node shots.js [url] -> shots/<id>.png: the home screen, then one per app, at 640 x 340
// Opens each app from All apps (Tab, type its name, Enter), saves the screen at twice its size
// with sharp pixels, then holds Esc to go home. The default url is the published page; pass
// http://localhost:8765/index.html to use a local build.
const { chromium } = require('playwright');
const fs = require('fs');
// [file name, what to type in All apps]: the gallery in the Apps README
const APPS = [['clock','clock'],['files','files'],['notes','notes'],['browser','browser'],['sysmon','system'],['compass','compass'],
  ['media','media'],['jellyfin','jellyfin'],['recorder','recorder'],['camera','digicam'],['car','car'],['car2','car v2'],
  ['remote','remote'],['desktop','remote desktop'],['dock','dock'],['sync','sync'],['tether','tether'],['router','router'],
  ['pihole','pi-hole'],['net','net tools'],['mesh','mesh'],['reticulum','reticulum'],['grove','grove'],['rf','rf tools'],['flasher','esp flasher']];
const url = process.argv[2] || 'https://hartj77-blip.github.io/emu-cardputer-os.4me-u/';
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1400, height: 1000 } });
  await p.goto(url);
  await p.waitForSelector('#device.ready', { timeout: 60000 }).catch(() => {});
  await p.waitForTimeout(4000);
  fs.mkdirSync('shots', { recursive: true });
  const save = async id => {
    const png = await p.evaluate(() => {
      const s = document.querySelector('#screen'), c = document.createElement('canvas');
      c.width = s.width * 2; c.height = s.height * 2;
      const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(s, 0, 0, c.width, c.height);
      return c.toDataURL('image/png').split(',')[1];
    });
    fs.writeFileSync(`shots/${id}.png`, Buffer.from(png, 'base64'));
  };
  await save('home'); console.log('home');
  for (const [id, name] of APPS) {
    await p.keyboard.press('Tab'); await p.waitForTimeout(700);
    await p.keyboard.type(name, { delay: 120 }); await p.waitForTimeout(700);
    await p.keyboard.press('Enter'); await p.waitForTimeout(3500);
    await save(id);
    await p.keyboard.down('Escape'); await p.waitForTimeout(1600); await p.keyboard.up('Escape'); await p.waitForTimeout(800);
    console.log(id);
  }
  await b.close();
})();
