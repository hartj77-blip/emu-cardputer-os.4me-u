const toDone = async k => { await k.wait(1200); await k.type('tour',60); await k.tap('enter',{gap:400}); for (let i=0;i<8;i++) await k.tap('enter',{gap:200}); await k.wait(700); };
module.exports = {
  tour: { setup: async k => { await k.wait(1200); await k.type('tour',60); await k.tap('enter',{gap:300}); await k.wait(600);
      await k.cap('First boot','The welcome tour','When the first boot is done, ZeroOS opens a one-minute tour of the keys. Enter turns the page, Esc goes back.'); },
    run: async k => {
      await k.wait(4500);
      await k.tap('enter',{gap:300}); await k.cap('Tour · page 1','Practise the arrow keys','There are no arrow keys. Tap fn, then F ▲, Z ◀, X ▼ or C ▶. Each one ticks off as you press it.');
      await k.wait(2500);
      for (const d of ['up','left','down','right']) await k.arrow(d, 900);
      await k.wait(2500);
      const pages = [
        ['Tour · page 2','Open and go back','Enter opens. Esc goes back, and holding Esc goes home. 1 to 9 pick a row.'],
        ['Tour · page 3','The home screen','Just type to search. 1 to 7 open pinned apps. Tab lists every app.'],
        ['Tour · page 4','Menus and help','Tab shows a menu on every screen. 0 lists the keys for that screen.'],
        ['Tour · page 5','Quick settings','Ctrl + Space opens Wi-Fi, Bluetooth, sound and battery. Fn + S / D is volume.'],
        ['Tour · page 6','Typing','Tab finishes the word shown in the top bar. Shift, Fn, Ctrl and Sym are tap-then-key.'],
        ['Tour · page 7','Lock and screenshots','Hold Tab to lock. Fn + J takes a screenshot.'],
        ['Tour · last page','You\'re all set','From here: 1 sets up Wi-Fi, 2 the date and time zone, 3 gets more apps. Enter goes home.'],
      ];
      for (const [t,h,p] of pages) { await k.tap('enter',{gap:200}); await k.cap(t,h,p); await k.wait(4200); }
    } },
  wifi: { setup: async k => { await toDone(k); await k.cap('Getting online','Join your Wi-Fi','On the tour\'s last page, press 1. (Or later: Settings → Wi-Fi, or type wifi on the home screen.)'); },
    run: async k => {
      await k.wait(2500); await k.tap('1',{gap:1200});
      await k.cap('Getting online','Pick your network','Move down to it with fn + X, then press Enter. These networks are made up by the simulator.');
      await k.wait(1200); await k.arrow('down',900); await k.arrow('down',900); await k.tap('enter',{gap:900});
      await k.cap('Getting online','Type the password','It shows as you type, so you can check it. Enter connects.');
      await k.wait(900); await k.type('pocketpi',230); await k.wait(600); await k.tap('enter',{gap:2600});
      await k.cap('Getting online','Connected','A tick marks the network you\'re on. Esc takes you back to the tour.');
      await k.wait(2500); await k.tap('esc',{gap:2500});
    } },
  timezone: { setup: async k => { await toDone(k); await k.cap('Date and time','Set your time zone','A new card starts on UTC. On the tour\'s last page press 2 (or type time on the home screen).'); },
    run: async k => {
      await k.wait(2500); await k.tap('2',{gap:1300});
      await k.cap('Date and time','Pick Time zone','Online, the time sets itself. You only need to choose where you are: row 4.');
      await k.wait(900); await k.tap('4',{gap:1300});
      await k.cap('Date and time','Type your city','Type the start of its name and the list narrows. Enter picks it.');
      await k.wait(600); await k.type('york',300); await k.wait(1200); await k.tap('enter',{gap:2200});
      await k.cap('Date and time','Done','The clock and the hardware clock now use your time zone, even with the power off.');
      await k.wait(2000); await k.tap('esc',{gap:1500}); await k.tap('esc',{gap:2000});
    } },
  home: { setup: async k => { await k.wait(1500); await k.cap('Using it','The home screen','Seven pinned apps on 1 to 7, the apps you opened last, the time. Everything is a key away.'); },
    run: async k => {
      await k.wait(3500);
      await k.cap('Using it','Just start typing','Search finds apps, settings and actions. Enter opens the best match.');
      await k.type('bri',350); await k.wait(2500); await k.tap('esc',{gap:900});
      await k.cap('Using it','All apps','Tab lists every app, A to Z. Move with fn + X and fn + F, or type to filter.');
      await k.tap('tab',{gap:1400}); for (let i=0;i<4;i++) await k.arrow('down',550); await k.wait(1200); await k.tap('esc',{gap:900});
      await k.cap('Using it','Quick settings','Ctrl then Space, from anywhere: Wi-Fi, Bluetooth, volume, brightness, battery.');
      await k.tap('ctrl',{gap:420}); await k.tap('space',{gap:2000}); await k.arrow('right',700); await k.arrow('right',1500); await k.tap('esc',{gap:900});
      await k.cap('Using it','Stuck? Press 0','0 shows the keys for whatever screen you are on. Any key closes it.');
      await k.tap('0',{gap:3500}); await k.tap('esc',{gap:1200});
    } },
  notes: { setup: async k => { await k.wait(1500); await k.tap('3',{gap:600}); await k.tap('enter',{gap:600}); await k.arrow('down',100); for(let i=0;i<8;i++) await k.arrow('down',80); await k.clear();
      await k.cap('Typing','Word suggestions','In any text box, ZeroOS offers ways to finish the word you are typing. Here in Notes.'); },
    run: async k => {
      await k.wait(3000); await k.tap('enter',{gap:500});
      await k.type('I wan',330); await k.cap('Typing','Tab finishes the word','After two letters, suggestions appear at the top left. Tab types the bright one and a space.');
      await k.wait(1800); await k.tap('tab',{gap:1300});
      await k.type('to mee',330); await k.wait(1000); await k.tap('tab',{gap:1200});
      await k.type('tom',330); await k.wait(1000); await k.tap('tab',{gap:900}); await k.tap('sym',{gap:420}); await k.tap('b',{gap:1500});
      await k.cap('Typing','Fewer key presses','Tab again swaps for the next suggestion. It learns your own words; it never looks at passwords.');
      await k.wait(3500);
    } },
  lock: { setup: async k => { await k.wait(1500); await k.tap('7',{gap:900}); await k.cap('Getting around','Hold Esc to go home','From any app, hold Esc for a second and you\'re back on the home screen.'); },
    run: async k => {
      await k.wait(2500); await k.tap('esc',{hold:1400, gap:2000});
      await k.cap('Getting around','Hold Tab to lock','The screen goes off. The next key shows the lock screen, and Tab unlocks.');
      await k.wait(1500); await k.tap('tab',{hold:1500, gap:2200}); await k.tap('a',{gap:2600}); await k.tap('tab',{gap:2500});
    } },
};
const openApps = async k => { await k.wait(1200); await k.type('apps',60); await k.tap('enter',{gap:1500}); };
module.exports.a_tour = { setup: async k => { await k.wait(1200); await k.cap('Using Apps','Open Apps','On the home screen, type apps and press Enter. You need to be online.'); },
  run: async k => {
    await k.wait(2200); await k.type('apps',300); await k.tap('enter',{gap:2200});
    await k.cap('Using Apps','One list, every source','Apps from every source in one list. Installed apps are ticked, Update means a newer version is waiting, M5 marks M5Stack\'s store.');
    await k.wait(3000); for (let i=0;i<4;i++) await k.arrow('down',650); await k.wait(1500);
    for (let i=0;i<4;i++) await k.arrow('up',350);
    await k.cap('Using Apps','Filter by source','On the Source row, fn + C (▶) shows one source at a time. Round again for All.');
    await k.wait(1500); await k.arrow('right',2200); await k.arrow('right',2400); await k.arrow('right',1800);
    await k.cap('Using Apps','The menu','Tab opens the menu: U updates everything, R looks for new apps, P manages your sources.');
    await k.tap('tab',{gap:3800}); await k.tap('esc',{gap:1200});
  } };
module.exports.a_update = { setup: async k => { await openApps(k); await k.cap('Using Apps','Update all','Row 2 counts the apps with a newer version. Press 2 (or Ctrl + U) to update them all.'); },
  run: async k => {
    await k.wait(3200); await k.tap('2',{gap:5000});
    await k.cap('Using Apps','Remove an app','Open its details, then Tab and D (Remove). What it brought along goes too, unless another app still needs it.');
    await k.type('car',350); await k.wait(900); await k.tap('enter',{gap:1800});
    await k.tap('tab',{gap:2200}); await k.tap('d',{gap:2500}); await k.shot('rec/upd-after-d.png'); await k.tap('enter',{gap:4500});
  } };
module.exports.a_sources = { setup: async k => { await openApps(k); await k.cap('Sources','Where apps come from','Tab, then P opens Sources: every place this device takes apps from.'); },
  run: async k => {
    await k.wait(2500); await k.tap('tab',{gap:1200}); await k.tap('p',{gap:2200});
    await k.cap('Sources','Higher wins','Most trusted first. If two sources offer an app with the same id, the higher one\'s is used.');
    await k.wait(4000);
    await k.cap('Sources','Add a GitHub repo','Pick Add a GitHub repo and type owner/name. Its newest release must hold a zeroos-apps.index.');
    await k.tap('4',{gap:1800}); await k.type('jo/weather-apps',230); await k.wait(2500); await k.tap('enter',{gap:1500});
    await k.cap('Sources','Your password','Apps from a source can run anything on the device, so adding one asks for your password.');
    await k.wait(1500); await k.type('mypass',220); await k.tap('enter',{gap:3500});
    await k.cap('Sources','Order and remove','New sources go to the bottom. On a source, Tab then K moves it up, J down, D removes it.');
    await k.tap('tab',{gap:2800}); await k.tap('esc',{gap:800}); await k.wait(1500);
  } };
const home = async k => { await k.wait(1500); };
module.exports.g_search = { setup: home, run: async k => { await k.wait(1500); await k.type('bri',450); await k.wait(2200); await k.tap('enter',{gap:2500}); await k.tap('esc',{gap:1200}); } };
module.exports.g_allapps = { setup: home, run: async k => { await k.wait(1200); await k.tap('tab',{gap:1500}); for (let i=0;i<5;i++) await k.arrow('down',600); await k.wait(800); await k.type('cl',500); await k.wait(1200); await k.tap('enter',{gap:2500}); } };
module.exports.g_quick = { setup: home, run: async k => { await k.wait(1200); await k.tap('ctrl',{gap:420}); await k.tap('space',{gap:2000}); await k.arrow('right',800); await k.arrow('right',800); await k.tap('enter',{gap:1500}); await k.tap('esc',{gap:1200}); } };
module.exports.g_help = { setup: async k => { await k.wait(1500); await k.tap('7',{gap:900}); }, run: async k => { await k.wait(1500); await k.tap('0',{gap:4000}); await k.tap('esc',{gap:1200}); } };
module.exports.g_update = { setup: home, run: async k => { await k.wait(1200); await k.type('update',250); await k.tap('enter',{gap:4500}); await k.tap('enter',{gap:6000}); } };
module.exports.g_updateall = { setup: openApps, run: async k => { await k.wait(1500); await k.tap('2',{gap:5000}); } };
module.exports.g_remove = { setup: openApps, run: async k => { await k.wait(1200); await k.type('car',350); await k.wait(900); await k.tap('enter',{gap:1800}); await k.tap('tab',{gap:2000}); await k.tap('d',{gap:2500}); await k.tap('enter',{gap:3500}); } };
module.exports.g_install = { setup: async k => { await openApps(k); await k.type('compass',40); await k.tap('enter',{gap:900}); await k.tap('tab',{gap:500}); await k.tap('d',{gap:800}); await k.tap('enter',{gap:3500}); await k.tap('esc',{gap:800}); for (let i=0;i<7;i++) await k.tap('backspace',{gap:60}); await k.wait(800); },
  run: async k => { await k.wait(1500); await k.type('comp',400); await k.wait(1500); await k.tap('enter',{gap:2500}); await k.tap('enter',{gap:5500}); await k.wait(1500); } };
module.exports.g_pin = { setup: async k => { await k.wait(1500); }, run: async k => {
  await k.wait(1500); await k.tap('tab',{gap:1200}); await k.type('cl',450); await k.wait(900);
  await k.tap('tab',{gap:1500}); await k.tap('p',{gap:1600}); await k.tap('4',{gap:2400});
  await k.tap('esc',{gap:500}); await k.tap('esc',{gap:2000}); await k.tap('4',{gap:2500}); } };
module.exports.g_numbers = { setup: async k => { await k.wait(1500); }, run: async k => {
  await k.wait(1500); await k.tap('7',{gap:1600}); await k.tap('3',{gap:2200}); await k.tap('esc',{gap:1200});
  await k.tap('5',{gap:2200}); await k.tap('esc',{gap:1200}); await k.tap('2',{gap:2200}); await k.tap('esc',{gap:1000}); } };
module.exports.g_sticky = { setup: async k => { await k.wait(1500); await k.tap('3',{gap:700}); await k.tap('enter',{gap:700}); for(let i=0;i<9;i++) await k.arrow('down',60); await k.tap('enter',{gap:300}); }, run: async k => {
  await k.wait(1500);
  await k.tap('shift',{gap:600}); await k.tap('h',{gap:350}); await k.tap('i',{gap:1200});
  await k.tap('space',{gap:400}); await k.tap('shift',{gap:180}); await k.tap('shift',{gap:1200});
  await k.type('zero',380); await k.wait(700); await k.tap('shift',{gap:1100}); await k.type('os',380); await k.wait(900);
  await k.tap('space',{gap:400}); await k.tap('sym',{gap:180}); await k.tap('sym',{gap:1100});
  await k.tap('t',{gap:400}); await k.tap('y',{gap:400}); await k.tap('n',{gap:900}); await k.tap('sym',{gap:2000}); } };
module.exports.g_fnlock = { setup: async k => { await k.wait(1500); await k.tap('7',{gap:900}); }, run: async k => {
  await k.wait(1500); await k.tap('fn',{gap:180}); await k.tap('fn',{gap:1300});
  for (let i=0;i<4;i++) await k.tap('x',{gap:650}); await k.tap('f',{gap:650}); await k.wait(600);
  await k.tap('fn',{gap:1300}); await k.tap('enter',{gap:2200}); } };
const withCap = (sc, tag, h, p) => ({ setup: async k => { await sc.setup(k); await k.cap(tag,h,p); }, run: sc.run });
module.exports.v_install = withCap(module.exports.g_install,'Using it','Install an app','Open Apps, type part of a name, Enter for its details, Enter again to install. Here: Compass.');
module.exports.v_pin = withCap(module.exports.g_pin,'Shortcuts','Pin your own apps to 1-7','In All apps, Tab then P on an app, then a number. That key opens it from the home screen.');
module.exports.v_numbers = withCap(module.exports.g_numbers,'Shortcuts','Numbers pick a row','In any list, 1 to 9 open the row with that number. 7 opens Settings, then 3 is Display.');
module.exports.v_sticky = withCap(module.exports.g_sticky,'Shortcuts','Shift and Sym: tap, or tap twice','Tap once for the next key only. Tap twice to lock it on, and tap again to unlock.');
module.exports.v_fnlock = withCap(module.exports.g_fnlock,'Shortcuts','Lock Fn for the arrows','Tap Fn twice and X, F, Z and C stay arrows until you tap Fn again.');
