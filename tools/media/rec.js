// Usage: node rec.js <scene-name>   -> rec/<scene>/frames + times.json
const { chromium } = require('playwright');
const fs = require('fs');
const scenes = require('./scenes.js');
const name = process.argv[2]; const sc = scenes[name]; const scene = sc.run || sc; const setup = sc.setup;
const KEYS = ['1','2','3','4','5','6','7','8','9','0','backspace','sym','q','w','e','r','t','y','u','i','o','p','shift','a','s','d','f','g','h','j','k','l','enter','fn','ctrl','alt','z','x','c','v','b','n','m','space','esc','tab'];
const LABEL = {backspace:'DEL ⌫', enter:'OK ↵', space:'space', esc:'Esc', tab:'Tab', fn:'fn', ctrl:'ctrl', shift:'shift', sym:'sym', alt:'alt'};
const ARROW = {f:'▲', z:'◀', x:'▼', c:'▶'};
const GIFCSS = `
 #top,#cap{display:none!important}
 #mirror{left:20px;top:56px;padding:16px;border-radius:22px}
 #mirror canvas{width:880px;height:467px}
 #hud{left:960px;top:22px;width:460px}
 #hud .lab{font-size:15px;margin-bottom:10px}
 #now{min-height:96px;display:flex;align-items:center}
 #now .cap{font-size:52px;padding:12px 28px;box-shadow:0 7px 0 #8c7f76;border-radius:16px}
 #now .cap.fn{box-shadow:0 7px 0 #9c3f10}
 #now .cap.pop{animation:pop .25s ease-out}
 @keyframes pop{from{transform:scale(1.25)}to{transform:scale(1)}}
 #lock{display:inline-block;font:700 18px Inter;letter-spacing:.12em;text-transform:uppercase;color:#fff;background:#c2410c;border-radius:8px;padding:5px 12px;margin-top:10px}
 #lock:empty{display:none}
 #hud .caps{gap:8px;min-height:44px;margin-top:14px;flex-wrap:nowrap;overflow:hidden}
 #hud .caps .cap{font-size:22px;padding:6px 12px;opacity:.45}
 #devwrap{left:960px;top:262px;width:460px}
 .key.hit{outline:5px solid #ff6a2b;outline-offset:-1px;border-radius:12px;box-shadow:0 0 24px 6px rgba(255,106,43,.85);z-index:5}
`;
const CSS = `
 body{background:radial-gradient(1400px 900px at 30% 30%,#2a1913 0%,#120c0a 65%,#0b0807 100%)!important;overflow:hidden!important}
 body > *:not(#stage){display:none!important}
 #stage{position:fixed;inset:0;z-index:10;font-family:Inter,sans-serif;color:#f3eee9}
 #mirror{position:absolute;left:64px;top:96px;padding:22px;background:#050505;border-radius:28px;border:2px solid #2e2420;box-shadow:0 30px 90px rgba(0,0,0,.7)}
 #mirror canvas{display:block;width:960px;height:510px;image-rendering:pixelated;border-radius:4px}
 #devwrap{position:absolute;left:1180px;top:110px;width:690px;container-type:inline-size}
 #devwrap #device{margin:0!important;width:100%!important;max-width:none!important}
 #cap{position:absolute;left:70px;top:700px;width:1060px}
 #cap .tag{font:600 23px Inter;letter-spacing:.14em;text-transform:uppercase;color:#ff6a2b;margin-bottom:14px}
 #cap h1{font:700 56px/1.08 'Inter Display',Inter;letter-spacing:-.02em;margin:0 0 18px}
 #cap p{font:400 31px/1.45 Inter;color:#d9d0c8;margin:0}
 #hud{position:absolute;left:1180px;top:640px;width:690px}
 #hud .lab{font:600 20px Inter;letter-spacing:.14em;color:#8d8079;text-transform:uppercase;margin-bottom:16px}
 #hud .caps{display:flex;flex-wrap:wrap;gap:14px;min-height:64px}
 .cap{font:600 32px Inter;padding:10px 22px;border-radius:12px;background:#f4efe8;color:#1b1310;box-shadow:0 5px 0 #8c7f76;transition:opacity .5s}
 .cap.fn{background:#ff7a2f;color:#fff;box-shadow:0 5px 0 #9c3f10}
 .cap.old{opacity:.32}
 .cap.hold{outline:4px solid #ff6a2b;outline-offset:2px}
 #top{position:absolute;left:70px;top:38px;font:600 24px Inter;color:#a89b92;letter-spacing:.04em}
 #top b{color:#ff6a2b}

 #now{min-height:84px;display:flex;align-items:center}
 #now .cap{font-size:44px;padding:10px 24px;border-radius:14px;box-shadow:0 6px 0 #8c7f76}
 #now .cap.fn{box-shadow:0 6px 0 #9c3f10}
 #now .cap.pop{animation:pop .25s ease-out}
 @keyframes pop{from{transform:scale(1.25)}to{transform:scale(1)}}
 #lock{display:inline-block;font:700 18px Inter;letter-spacing:.12em;text-transform:uppercase;color:#fff;background:#c2410c;border-radius:8px;padding:5px 12px;margin-top:10px}
 #lock:empty{display:none}
 #hud .caps .cap{font-size:22px;padding:6px 12px;opacity:.45}
 #hud .caps{margin-top:12px;flex-wrap:nowrap;overflow:hidden;min-height:44px}
 .key.hit{outline:5px solid #ff6a2b;outline-offset:-1px;border-radius:12px;box-shadow:0 0 24px 6px rgba(255,106,43,.85);z-index:5}
`;
(async () => {
  const b = await chromium.launch();
  const GIF = !!process.env.GIF;
  const ctx = await b.newContext({ viewport: GIF ? { width: 1440, height: 600 } : { width: 1920, height: 1080 } });
  const p = await ctx.newPage();
  await p.goto('http://localhost:8765/index.html');
  await p.waitForSelector('#device.ready', { timeout: 20000 }).catch(()=>{});
  await p.evaluate(css => {
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const stage = document.createElement('div'); stage.id = 'stage';
    stage.innerHTML = '<div id=top>ZeroOS · <b>recorded in the simulator</b> · keys tapped on the Cardputer\'s keyboard</div><div id=mirror><canvas width=320 height=170></canvas></div><div id=devwrap></div><div id=cap><div class=tag></div><h1></h1><p></p></div><div id=hud><div class=lab>Key pressed</div><div id=now></div><div id=lock></div><div class=caps></div></div>';
    document.body.appendChild(stage);
    stage.querySelector('#devwrap').appendChild(document.querySelector('#device'));
    const src=document.querySelector('#screen'), dst=stage.querySelector('#mirror canvas'), g=dst.getContext('2d');
    dst.width=src.width; dst.height=src.height;
    (function loop(){ try{ g.drawImage(src,0,0,dst.width,dst.height);}catch(e){} requestAnimationFrame(loop); })();
    window.__cap = (t,h,pp) => { stage.querySelector('.tag').textContent=t; stage.querySelector('h1').textContent=h; stage.querySelector('#cap p').textContent=pp; };
    window.__key = (txt, cls, merge) => { const now=stage.querySelector('#now'), c=stage.querySelector('.caps');
      if (merge && now.firstChild) { now.firstChild.textContent += ' + ' + txt; now.firstChild.className='cap fn pop'+(cls?' '+cls:''); return; }
      if (now.firstChild) { const old=now.firstChild; old.classList.remove('pop'); c.appendChild(old); while (c.children.length>8) c.firstChild.remove(); }
      const e=document.createElement('span'); e.className='cap pop '+(cls||''); e.textContent=txt; now.appendChild(e); };
    window.__lock = (t) => { stage.querySelector('#lock').textContent = t || ''; };
    window.__key2 = (txt, cls) => { const now=stage.querySelector('#now'); if (now.firstChild) { now.firstChild.textContent=txt; now.firstChild.className='cap pop '+cls; } };
    window.__hit = (i, ms) => { const el=document.querySelector(`#device button.key[data-i="${i}"]`); if(!el) return; el.classList.add('hit'); setTimeout(()=>el.classList.remove('hit'), ms); };
    window.__clear = () => { stage.querySelector('.caps').innerHTML=''; const n=stage.querySelector('#now'); if(n) n.innerHTML=''; };
  }, CSS + (process.env.GIF ? GIFCSS : ''));
  const dir = `rec/${name}${process.env.GIF?'-gif':''}`; fs.rmSync(dir,{recursive:true,force:true}); fs.mkdirSync(dir,{recursive:true});
  const cdp = await ctx.newCDPSession(p); const times = []; let n = 0; let t0 = null;
  cdp.on('Page.screencastFrame', async f => {
    const ts = f.metadata.timestamp; if (t0===null) t0=ts;
    const fn = `${dir}/${String(n++).padStart(5,'0')}.jpg`; fs.writeFileSync(fn, Buffer.from(f.data,'base64')); times.push([fn, ts-t0]);
    try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch(e){}
  });
  const box = async i => { const el = p.locator(`#device button.key[data-i="${i}"]`); return await el.boundingBox(); };
  let pendingMod = null, lockedMod = null, lastModAt = 0;
  const api = {
    wait: ms => p.waitForTimeout(ms),
    cap: (t,h,pp) => p.evaluate(([t,h,pp])=>window.__cap(t,h,pp),[t,h,pp]),
    clear: () => p.evaluate(()=>window.__clear()),
    // tap one Cardputer key; label shown in the HUD
    tap: async (k, {hold=0, show=true, gap=650}={}) => {
      const i = KEYS.indexOf(k); if (i<0) throw new Error('no key '+k);
      const bb = await box(i); await p.mouse.move(bb.x+bb.width/2, bb.y+bb.height/2);
      if (show) {
        let txt = LABEL[k] || k.toUpperCase(), cls='', merge=false;
        const MODS=['fn','ctrl','shift','sym'], SYMOUT={b:'.',v:',',n:'/',r:'-',e:'_',m:'?',y:'=',t:'+',q:'~',w:'`'};
        if (MODS.includes(k) && !hold && lockedMod===k) { lockedMod=null; pendingMod=null; await p.evaluate(()=>window.__lock('')); txt=k+' · unlocked'; cls='fn'; }
        else if (MODS.includes(k) && !hold && pendingMod===k && Date.now()-lastModAt<900) { lockedMod=k; pendingMod=null; await p.evaluate(([a])=>{window.__key2(a,'fn hold'); window.__lock(a.split(' ')[0]+' locked');},[k+' ×2 · locked']); txt=null; }
        else if (MODS.includes(k) && !hold) { pendingMod = k; lastModAt=Date.now(); cls='fn'; }
        else {
          const mod = pendingMod || lockedMod;
          if (mod==='fn' && ARROW[k]) txt = `${k.toUpperCase()} ${ARROW[k]}`;
          else if (mod==='sym' && SYMOUT[k]) txt = `${k.toUpperCase()} ( ${SYMOUT[k]} )`;
          if (pendingMod) { merge=true; pendingMod=null; }
        }
        if (hold) { txt = 'hold '+txt; cls+=' hold'; }
        if (txt!==null) await p.evaluate(([a,c,m])=>window.__key(a,c,m),[txt,cls,merge]);
      }
      if (show) await p.evaluate(([i,ms])=>window.__hit(i,ms),[i,(hold||0)+700]);
      await p.mouse.down(); await p.waitForTimeout(hold || 90); await p.mouse.up();
      await p.waitForTimeout(gap);
    },
    type: async (s, gap=260) => { const SYMK={'/':'n','-':'r','_':'e','.':'b',',':'v','?':'m','=':'y','+':'t'}; for (const ch of s) { if (SYMK[ch]) { await api.tap('sym',{gap:420}); await api.tap(SYMK[ch],{gap}); continue; } if (ch===' ') await api.tap('space',{gap}); else if (/[A-Z]/.test(ch)) { await api.tap('shift',{gap:120}); await api.tap(ch.toLowerCase(),{gap}); } else await api.tap(ch,{gap}); } },
    arrow: async (d, gap=550) => { await api.tap('fn',{gap:420}); await api.tap({up:'f',left:'z',down:'x',right:'c'}[d],{gap}); },
    shot: f => p.screenshot({ path: f }),
    page: p,
  };
  if (setup) { await setup(api); await api.clear(); }
  await cdp.send('Page.startScreencast', { format:'jpeg', quality:90, maxWidth:1920, maxHeight:1080, everyNthFrame:1 });
  await scene(api);
  await p.waitForTimeout(300);
  await cdp.send('Page.stopScreencast');
  await p.waitForTimeout(300);
  fs.writeFileSync(`${dir}/times.json`, JSON.stringify(times));
  console.log(name, times.length, 'frames', times.length? times[times.length-1][1].toFixed(1)+'s':'');
  await b.close();
})();
