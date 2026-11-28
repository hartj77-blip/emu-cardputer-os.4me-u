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
 title: [7, `<div class="wrap title"><div class=row><div style="flex:1">${T('ZeroOS apps guide','Apps for the Cardputer Zero')}<div class=p>Install, update and remove apps, add your own sources, and publish apps of your own.</div></div><img src="${img('device-local.png')}" style="width:740px;border-radius:24px"></div></div>`],
 where: [11, `<div class=wrap>${T('The basics','Where apps come from')}<div class=p>ZeroOS ships with Apps, Settings and Update. Everything else is installed from <b>sources</b>, most trusted first:</div>${L([
   ['1  hartj77-blip/CardPuter-Apps.4ME-U','29 apps, built and tested in public, one release per change'],
   ['2  hartj77-blip/CardPuter-OS.4ME-U','The OS\'s own releases, a fallback'],
   ['3  M5Stack\'s app store','About 190 community apps made for M5\'s launcher, marked M5'] ])}
   <div class=note>You can add more: any GitHub repository or web address that publishes a ZeroOS app index. Recordings in this video come from the browser simulator.</div></div>`],
 ch1: [3.5, `<div class=chap><div class=num>1</div><h1>Using Apps</h1><div class=p>Browse, install, update, remove.</div></div>`],
 m5: [12, `<div class=wrap>${T('Apps marked M5','Apps from M5Stack\'s store')}${L([
   ['What they are','Programs made for M5\'s own launcher. ZeroOS installs them the same way and hands them the whole screen'],
   ['Leaving one','Hold Esc for 3 seconds if the app has no way out of its own'],
   ['Checked by','M5\'s community review. ZeroOS only checks each download matches M5\'s list'],
   ['Does it work?','Most do. The compatibility checklist in the OS repository (docs/M5-APPS.md) has every app'],
   ['Hide them','Apps → Tab → P, highlight M5Stack\'s app store, Tab → D. Add it back by typing m5stack'] ])}</div>`],
 term: [12, `<div class=wrap>${T('From the Terminal or SSH','Everything Apps does, by command')}<div class=term><div class=bar><i></i><i></i><i></i></div><pre><span class=dim>$</span> <span class=c>zeroos-apps list</span>                     <span class=dim># available and installed</span>
<span class=dim>$</span> <span class=c>sudo zeroos-apps install media</span>       <span class=dim># by id (the folder name)</span>
<span class=dim>$</span> <span class=c>sudo zeroos-apps remove media</span>
<span class=dim>$</span> <span class=c>sudo zeroos-apps upgrade</span>             <span class=dim># every app with a newer version</span>
<span class=dim>$</span> <span class=c>zeroos-apps sources</span>                  <span class=dim># most trusted first</span>
<span class=dim>$</span> <span class=c>sudo zeroos-apps add-source jo/weather-apps</span>
<span class=dim>$</span> <span class=c>sudo zeroos-apps source-up jo/weather-apps</span>   <span class=dim># or source-down</span>
<span class=dim>$</span> <span class=c>sudo zeroos-apps install-file my.deb</span>  <span class=dim># a package you copied over</span></pre></div></div>`],
 ch2: [3.5, `<div class=chap><div class=num>2</div><h1>Your own sources</h1><div class=p>Add a repository, put it in order, remove it.</div></div>`],
 what: [12, `<div class=wrap>${T('Sources','What a source can be')}${L([
   ['owner/repo','A GitHub repository whose newest release (not a draft or pre-release) holds zeroos-apps.index and the packages it lists'],
   ['https://… address','Any web server, GitHub Pages or bucket that serves zeroos-apps.index with the packages next to it. Plain http:// is refused'],
   ['https://…/registry.json','A store in M5Stack\'s format'] ])}
   <div class=note>The list lives in /etc/zeroos/apps.sources, one per line, most trusted first.</div></div>`],
 trust: [11, `<div class=wrap>${T('Before you add one','Only add sources you trust')}${L([
   ['Full access','A source\'s packages install as root, and its apps run inside the home screen'],
   ['Same id, higher wins','A new source goes to the bottom, so it can\'t replace an app from a source above it'],
   ['Checked downloads','Every package is checked against the SHA-256 in that source\'s index before it\'s installed'] ])}
   <div class=warn>That checks the file is the one the source meant. It doesn't make the source trustworthy.</div></div>`],
 ch3: [3.5, `<div class=chap><div class=num>3</div><h1>Publish your own apps</h1><div class=p>Your own repository, as a source anyone can add.</div></div>`],
 easy: [14, `<div class=wrap>${T('The easy way','Start from the apps repository')}${L([
   ['1  Copy it','Fork CardPuter-Apps.4ME-U, or copy it with its base submodule'],
   ['2  Your apps','Delete the folders you don\'t want, add yours under apps/ (one folder per app)'],
   ['3  Unique ids','Use a prefix of your own (jo-weather): a clashing id is hidden by the source above'],
   ['4  Turn on Actions','Enable workflows on the fork. Release needs Read and write permissions'],
   ['5  Release','Merge a change or run Actions → Release. Your newest release is now a source'] ])}
   <div class=note>The release workflow follows new ZeroOS versions, so your apps are rebuilt when the OS changes.</div></div>`],
 minimal: [14, `<div class=wrap>${T('The minimal way','Publish the files yourself')}<div class=p>A device needs only the index and the packages. The OS has the tool that makes both:</div>
   <div class=term><pre><span class=c>ZEROOS_APP_ABI=4 ZEROOS_FILES=myapp/files \\
  base/image/apps/make-app-deb.sh myapp/jo-weather.pkg out 1.0.0-abi4 \\
  build/jo-weather.so >> out/zeroos-apps.index</span></pre></div>
   ${L([['App level','Build against the ZeroOS your users run; set ZEROOS_APP_ABI to match'],['arm64','Build or cross-compile for arm64 Debian trixie'],['Versions','Raise the version on every change, or devices won\'t update'],['Checksums','Re-write the index whenever a package changes']])}</div>`],
 m5way: [10, `<div class=wrap>${T('Not a ZeroShell module?','Package it the M5 way')}${L([
   ['Standalone programs','Python, SDL or LVGL apps: an ordinary Debian package with a .desktop launcher in /usr/share/APPLaunch/applications/'],
   ['Share it','Submit it to CardputerZero/packages (M5\'s store), or publish your own registry.json and add its https:// address'] ])}
   <div class=note>Say plainly what each app installs, what permissions it adds and what it sends over the network.</div></div>`],
 trouble: [13, `<div class=wrap>${T('If something goes wrong','Troubleshooting')}${L([
   ['An app isn\'t listed','Check you\'re online, then Apps → Tab → R. Apps built for another ZeroOS are hidden: update ZeroOS'],
   ['Update all offers nothing','After a new ZeroOS, the matching builds arrive within about 3 hours'],
   ['Not on the home screen','journalctl -b -u zeroshell | grep -i module'],
   ['Install fails',"journalctl -b -u 'zeroos-apps@*'   Usually the network, or a wrong date and time"],
   ['An app crashes','Open an issue on CardPuter-Apps.4ME-U with its version and what you did'] ])}</div>`],
 end: [8, `<div class="wrap title"><div class=row><div style="flex:1">${T('More','Have fun with it')}<div class=p>Apps: github.com/hartj77-blip/CardPuter-Apps.4ME-U<br>Try them: hartj77-blip.github.io/emu-cardputer-os.4me-u</div></div><img src="${img('device-local.png')}" style="width:680px;border-radius:24px"></div></div><div class=small>A community project. Not made, endorsed or supported by M5Stack.</div>`],
};
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1920,height:1080}});
  const d={};
  for (const [k,[dur,body]] of Object.entries(S)){ await p.setContent(`<html><head><style>${css}</style></head><body>${body}</body></html>`); await p.waitForTimeout(120); await p.screenshot({path:`slides3/${k}.png`}); d[k]=dur; }
  fs.writeFileSync('slides3/durations.json', JSON.stringify(d)); await b.close();
})();
