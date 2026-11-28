const { chromium } = require('playwright');
const fs = require('fs');
const img = f => 'data:image/png;base64,' + fs.readFileSync('shots/' + f).toString('base64');
const esc = s => (s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;');
const css = `
*{margin:0;box-sizing:border-box} body{width:1920px;height:1080px;overflow:hidden;font-family:Inter,sans-serif;color:#f3eee9;
background:radial-gradient(1400px 900px at 30% 30%,#2a1913 0%,#120c0a 65%,#0b0807 100%)}
.wrap{position:absolute;inset:0;padding:100px 120px;display:flex;flex-direction:column;justify-content:center}
.tag{font:600 26px Inter;letter-spacing:.14em;text-transform:uppercase;color:#ff6a2b;margin-bottom:20px}
h1{font:700 80px/1.05 'Inter Display',Inter;letter-spacing:-.02em;margin-bottom:30px}
.p{font:400 36px/1.45 Inter;color:#d9d0c8;max-width:1500px}
.list{margin-top:34px;display:grid;grid-template-columns:max-content 1fr;column-gap:48px;row-gap:22px}
.list b{font:600 34px Inter;color:#fff}.list span{font:400 32px/1.4 Inter;color:#cfc5bc}
.term{margin-top:34px;background:#000;border:1px solid #3a2a22;border-radius:16px;overflow:hidden;max-width:1500px}
.term .bar{height:40px;background:#1c1512;display:flex;align-items:center;gap:10px;padding-left:18px}
.term .bar i{width:14px;height:14px;border-radius:50%;background:#4a3a33;display:block}
.term pre{font:500 32px/1.6 'DejaVu Sans Mono',monospace;color:#e9e2da;padding:26px 34px;white-space:pre-wrap}
.term .c{color:#ffb070}.term .ok{color:#7ee08a}.term .dim{color:#8a7f78}
.note{margin-top:34px;font:400 28px/1.45 Inter;color:#9e928a;max-width:1550px}
.warn{margin-top:30px;font:500 30px/1.4 Inter;color:#ffcf9e;border-left:6px solid #ff6a2b;padding:6px 0 6px 24px;max-width:1550px}
.steps{display:flex;gap:36px;margin-top:40px}
.step{flex:1;background:#1b1310;border:2px solid #3a2a22;border-radius:22px;padding:34px}
.step .n{font:700 28px Inter;color:#ff6a2b;letter-spacing:.1em}
.step .btn{margin:18px 0;font:700 34px Inter;background:#2c201b;border-radius:12px;padding:18px 22px;text-align:center;color:#fff}
.step .v{font:600 32px/1.35 Inter;color:#ffd7a8}.step .d{font:400 27px/1.4 Inter;color:#b9ada5;margin-top:12px}
.form{display:grid;grid-template-columns:1fr 1fr;gap:26px;margin-top:36px}
.field{background:#1b1310;border:2px solid #3a2a22;border-radius:18px;padding:24px 30px}
.field .l{font:600 24px Inter;letter-spacing:.1em;text-transform:uppercase;color:#ff6a2b}
.field .v{font:500 34px 'DejaVu Sans Mono',monospace;color:#fff;margin:10px 0 8px}
.field .d{font:400 26px/1.4 Inter;color:#b9ada5}
.row{display:flex;gap:70px;align-items:center}
.boot{flex:none;background:#000;border-radius:18px;padding:22px 26px;width:720px;height:383px;border:14px solid #050505;box-shadow:0 0 0 2px #2e2420,0 30px 90px rgba(0,0,0,.7);overflow:hidden;position:relative}
.boot pre{font:400 17px/1.42 'DejaVu Sans Mono',monospace;color:#cfcfcf}.boot .g{color:#4ee06a}
.boot .lab{position:absolute;right:16px;bottom:12px;font:600 18px Inter;letter-spacing:.12em;color:#ff6a2b;background:rgba(0,0,0,.8);padding:4px 10px;border-radius:6px}
.title h1{font-size:110px}
.small{position:absolute;bottom:60px;left:120px;font:400 24px Inter;color:#7d726b}
.chap{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 160px}
.chap .num{font:700 200px/1 'Inter Display',Inter;color:#ff6a2b;opacity:.9}
.chap h1{font-size:100px;margin-top:10px}
`;
const L = l => `<div class=list>${l.map(([a,b])=>`<b>${esc(a)}</b><span>${esc(b)}</span>`).join('')}</div>`;
const T = (tag,h) => `<div class=tag>${esc(tag)}</div><h1>${esc(h)}</h1>`;
const S = {
 title: [7, `<div class="wrap title"><div class=row><div style="flex:1">${T('Install & use guide','ZeroOS for the Cardputer Zero')}<div class=p>From a blank microSD card to installing apps, with real recordings of every step.</div></div><img src="${img('device-local.png')}" style="width:760px;border-radius:24px"></div></div>`],
 need: [10, `<div class=wrap>${T('Before you start','What you need')}${L([
   ['An M5Stack Cardputer Zero','The one with a Raspberry Pi CM0 inside. The original Cardputer and the ADV can\'t run ZeroOS'],
   ['A microSD card','Everything on it will be erased'],
   ['A computer with a card reader','Windows, Mac or Linux, to write the card'],
   ['Raspberry Pi Imager','Free, from raspberrypi.com/software (or balenaEtcher)'],
   ['About 1.3 GB of download','And your Wi-Fi name and password'] ])}</div>`],
 repos: [9, `<div class=wrap>${T('How it fits together','Three repositories')}${L([
   ['CardPuter-OS.4ME-U','ZeroOS itself: home screen, Settings, Update, Apps, and the SD card image you install'],
   ['CardPuter-Apps.4ME-U','Every other app. You install them from the device, when you want them'],
   ['emu-cardputer-os.4me-u','The simulator in your browser. The recordings in this video come from it'] ])}
   <div class=note>A community project, all open source. Not made, endorsed or supported by M5Stack.</div></div>`],
 tryit: [8, `<div class=wrap style="align-items:center;text-align:center">${T('Optional','Try it in your browser first')}<div class=p style="color:#ff9a6b;margin-bottom:30px">hartj77-blip.github.io/emu-cardputer-os.4me-u</div><img src="${img('page-local.png')}" style="width:1300px;border-radius:18px;box-shadow:0 30px 90px rgba(0,0,0,.6)"></div>`],
 ch1: [3.5, `<div class=chap><div class=num>1</div><h1>Install</h1><div class=p>Download, check, write the card, first boot.</div></div>`],
 dl: [11, `<div class=wrap>${T('Install · Step 1','Download the image')}<div class=p>Open the latest release on GitHub and scroll to <b>Assets</b>. Download these two files into the same folder:</div>
   <img src="${img('release-hl.png')}" style="width:1680px;margin-top:36px;border-radius:14px">
   <div class=term style="margin-top:30px"><pre><span class=c>github.com/hartj77-blip/CardPuter-OS.4ME-U/releases/latest</span></pre></div>
   <div class=note>For about 10 minutes after a new release the image can say "not found" while it is still being built. Wait a little, or take an older release and update from the device later.</div></div>`],
 check: [12, `<div class=wrap>${T('Install · Step 2 (optional, recommended)','Check the download')}<div class=p>Open a terminal in the folder with both files and run:</div>
   <div class=term><div class=bar><i></i><i></i><i></i></div><pre><span class=dim>$</span> <span class=c>sha256sum -c zeroos-cardputerzero-arm64.img.xz.sha256</span>
zeroos-cardputerzero-arm64.img.xz: <span class=ok>OK</span></pre></div>
   ${L([['Mac','shasum -a 256 -c zeroos-cardputerzero-arm64.img.xz.sha256'],['Windows (PowerShell)','Get-FileHash zeroos-cardputerzero-arm64.img.xz   then compare with the .sha256 file']])}
   <div class=warn>Not OK? An older download is probably in the folder: the new one was saved as …img(1).xz. Delete the old file and download again.</div></div>`],
 imager: [12, `<div class=wrap>${T('Install · Step 3','Write the card with Raspberry Pi Imager')}<div class=p>Put the microSD card in your computer and open Imager. Make three choices:</div>
   <div class=steps>
    <div class=step><div class=n>1 · DEVICE</div><div class=btn>Choose device</div><div class=v>Raspberry Pi Zero 2 W</div><div class=d>The CM0 inside is the same chip.</div></div>
    <div class=step><div class=n>2 · OS</div><div class=btn>Choose OS</div><div class=v>Use custom → the .img.xz</div><div class=d>Pick the file as it is. No need to unzip it.</div></div>
    <div class=step><div class=n>3 · STORAGE</div><div class=btn>Choose storage</div><div class=v>Your microSD card</div><div class=d>Check the size: whatever you pick is erased.</div></div>
   </div></div>`],
 settings: [13, `<div class=wrap>${T('Install · Step 3 (continued)','Customise it before writing')}<div class=p>When Imager asks about OS customisation, choose <b>Edit settings</b>. All of these are optional:</div>
   <div class=form>
    <div class=field><div class=l>Hostname</div><div class=v>cardputer</div><div class=d>Then it's cardputer.local on your network (otherwise raspberrypi.local)</div></div>
    <div class=field><div class=l>Username & password</div><div class=v>your own</div><div class=d>Skips the "choose a new password" step. Default is pi / raspberry</div></div>
    <div class=field><div class=l>Wireless LAN</div><div class=v>name · password · country</div><div class=d>It joins your Wi-Fi on the first boot</div></div>
    <div class=field><div class=l>Services: SSH</div><div class=v>on</div><div class=d>With a password, or better, your public key</div></div>
   </div></div>`],
 write: [10, `<div class=wrap>${T('Install · Step 3 (continued)','Write, then eject')}${L([
   ['Write','Confirm that the card will be erased. Imager writes, then checks what it wrote. This takes a few minutes'],
   ['Eject','When it says it\'s finished, eject the card and take it out'],
   ['balenaEtcher instead?','Flash from file → the .img.xz → select the card → Flash. Same result, no customisation'] ])}</div>`],
 power: [10, `<div class=wrap><div class=row><div style="flex:1">${T('Install · Step 4','Card in, switch on')}${L([
   ['Insert the card','Into the Cardputer Zero\'s microSD slot'],
   ['Switch on','Slide the power switch, top right, to ON'],
   ['Plug in USB-C','If the battery is low'] ])}</div><img src="${img('device-power.png')}" style="width:820px;border-radius:24px"></div></div>`],
 boot: [13, `<div class=wrap><div class=row><div style="flex:1">${T('Install · Step 5','The first boot')}${L([
   ['Boot text scrolls by','For a few minutes. The card is grown to fill its space and Imager\'s settings are applied'],
   ['Leave it alone','Don\'t switch off, even if it seems to sit still for a while'],
   ['Then: the welcome tour','The next part of this video is the tour, recorded'] ])}</div>
   <div class=boot><pre>[  <span class=g>OK</span>  ] Started systemd-journald.service
[  <span class=g>OK</span>  ] Mounted boot firmware
[  <span class=g>OK</span>  ] Finished resizing the root filesystem
[  <span class=g>OK</span>  ] Reached target Local File Systems
[  <span class=g>OK</span>  ] Started NetworkManager
         Starting cloud-init…
[  <span class=g>OK</span>  ] Applied your Imager settings
[  <span class=g>OK</span>  ] Reached target Multi-User System
         Starting ZeroShell…
_</pre><div class=lab>ILLUSTRATION · EXACT LINES DIFFER</div></div></div></div>`],
 ch2: [3.5, `<div class=chap><div class=num>2</div><h1>Set it up</h1><div class=p>The welcome tour, Wi-Fi, time zone. Recorded in the simulator.</div></div>`],
 login: [11, `<div class=wrap>${T('Good to know','Logging in')}${L([
   ['User and password','pi / raspberry, unless you set your own in Imager'],
   ['First time in Terminal','It makes you choose a new password before anything else'],
   ['SSH','ssh pi@cardputer.local. Until the password is changed, only SSH keys work: everyone knows "raspberry"'] ])}</div>`],
 ch3: [3.5, `<div class=chap><div class=num>3</div><h1>Everyday use</h1><div class=p>Getting around, apps, typing, locking.</div></div>`],
 term: [10, `<div class=wrap>${T('From the Terminal or SSH','Apps from the command line')}<div class=term><div class=bar><i></i><i></i><i></i></div><pre><span class=dim>$</span> <span class=c>zeroos-apps list</span>                <span class=dim># what's available and installed</span>
<span class=dim>$</span> <span class=c>sudo zeroos-apps install media</span>  <span class=dim># install one app by its id</span>
<span class=dim>$</span> <span class=c>sudo zeroos-apps remove media</span>
<span class=dim>$</span> <span class=c>sudo zeroos-apps upgrade</span>        <span class=dim># update every app</span></pre></div></div>`],
 update: [10, `<div class=wrap>${T('Keeping it current','Updating ZeroOS')}${L([
   ['Open Update','On the device. It checks, downloads and installs. No re-writing the card'],
   ['Checked first','Every update is checked against the project\'s signature before it\'s installed'],
   ['Safe to try','If the new version doesn\'t start, the previous one goes back on'] ])}</div>`],
 trouble: [13, `<div class=wrap>${T('If something goes wrong','Troubleshooting')}${L([
   ['Download says "not found"','A release was just published. Wait about 10 minutes'],
   ['Checksum not OK','An old download is in the folder. Delete it and download again'],
   ['cardputer.local not found','Hostname wasn\'t set in Imager: try raspberrypi.local'],
   ['SSH refuses the password','Change it in Terminal first (or use your SSH key)'],
   ['Screen stays black','Over SSH: journalctl -u zeroshell -b | tail -50'],
   ['Still stuck?','Open an issue on CardPuter-OS.4ME-U, or use Report a problem in the simulator'] ])}</div>`],
 end: [8, `<div class="wrap title"><div class=row><div style="flex:1">${T('That\'s it','Enjoy your Cardputer Zero')}<div class=p>Try it: hartj77-blip.github.io/emu-cardputer-os.4me-u<br>Download: github.com/hartj77-blip/CardPuter-OS.4ME-U</div></div><img src="${img('device-local.png')}" style="width:700px;border-radius:24px"></div></div><div class=small>A community project. Not made, endorsed or supported by M5Stack.</div>`],
};
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1920,height:1080}});
  const d={};
  for (const [k,[dur,body]] of Object.entries(S)){ await p.setContent(`<html><head><style>${css}</style></head><body>${body}</body></html>`); await p.waitForTimeout(120); await p.screenshot({path:`slides2/${k}.png`}); d[k]=dur; }
  fs.writeFileSync('slides2/durations.json', JSON.stringify(d)); await b.close();
})();
