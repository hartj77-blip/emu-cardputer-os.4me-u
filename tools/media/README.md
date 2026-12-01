# The README clips and videos

Everything here records the GIFs in the OS and Apps READMEs, the app screenshots in the Apps
README and the two videos in `videos/`, from this simulator. When a screen changes, record its clip again instead of describing the change in
words.

Each clip taps the keys on the drawn Cardputer, so the recording shows the key being pressed large
on the right and lit up on the keyboard. A second tap of Shift, Fn or Sym shows as locked.

## What you need

- Node with Playwright and Chromium (`npm i playwright`, then `npx playwright install chromium`),
  Python 3 with Pillow and numpy, and ffmpeg
- Emscripten 3.1.74, to build the simulator page

## 1. Build the simulator and serve it

From checkouts of both repositories:

```sh
ZS_APPS=$PWD/CardPuter-Apps.4ME-U CardPuter-OS.4ME-U/web/build.sh $PWD/web/index.html
python3 emu-cardputer-os.4me-u/tools/apps-json.py CardPuter-Apps.4ME-U web/apps.json
python3 -m http.server 8765 --directory web
```

The scripts open `http://localhost:8765/index.html`.

## 2. Record a GIF

Run these from a working folder (they write `rec/`, `clips/`, `seg/` and `gifs/` there), with
this folder's files copied in or on the path:

```sh
mkdir -p gifs
GIF=1 node rec.js g_pin            # records the scene into rec/g_pin-gif/
python3 gif.py g_pin gifs/g_pin.gif
```

Scenes are in `scenes.js`. Each has a `setup` (not recorded: getting to the right screen) and a
`run` (recorded). The helpers: `k.tap('enter')`, `k.tap('esc', {hold: 1400})`, `k.type('wifi')`
(Shift and Sym are tapped for capitals and symbols), `k.arrow('down')` (Fn, then X).
Wait at least 0.4 s between Fn and the next key; quicker than that, the simulator keeps Fn on for
one key more.

| Scene | README file |
| --- | --- |
| `tour` | OS `docs/gifs/welcome-tour.gif` |
| `wifi` | OS `docs/gifs/wifi.gif` |
| `timezone` | OS `docs/gifs/time-zone.gif` |
| `g_search` | OS `docs/gifs/search.gif` |
| `g_allapps` | OS `docs/gifs/all-apps.gif` |
| `g_pin` | OS `docs/gifs/pin-an-app.gif` |
| `g_numbers` | OS `docs/gifs/number-keys.gif` |
| `g_sticky` | OS `docs/gifs/sticky-keys.gif` |
| `g_fnlock` | OS `docs/gifs/fn-lock.gif` |
| `g_quick` | OS `docs/gifs/quick-settings.gif` |
| `g_help` | OS `docs/gifs/keys-help.gif` |
| `lock` | OS `docs/gifs/home-and-lock.gif` |
| `notes` | OS `docs/gifs/word-suggestions.gif` |
| `g_install` | OS `docs/gifs/install-an-app.gif`, Apps `docs/gifs/install.gif` |
| `g_update` | OS `docs/gifs/update-zeroos.gif` |
| `a_tour` | Apps `docs/gifs/browse.gif` |
| `g_updateall` | Apps `docs/gifs/update-all.gif` |
| `g_remove` | Apps `docs/gifs/remove.gif` |
| `a_sources` | Apps `docs/gifs/add-a-source.gif` |

Every app is already installed in the simulator, so `g_install` removes Compass in its setup and
records installing it again.

## Take the app screenshots

The Apps README's "A look at the apps" gallery is `docs/screens/<id>.png` in the Apps repository,
taken by `shots.js`. It opens each app from All apps and saves the screen at 640 x 340 (twice its
size, sharp pixels):

```sh
node shots.js                                   # from the published page
node shots.js http://localhost:8765/index.html  # or from a local build
find shots -name '*.png' ! -name home.png -exec cp {} ../CardPuter-Apps.4ME-U/docs/screens/ \;
```

The OS README has a smaller strip, `docs/screens/` in the OS repository: the home screen and
Jellyfin, Remote, Media, DigiCam and Pi-hole from the same set. `shots.js` saves the home screen
first, as the page starts, before any key is pressed.

```sh
cp shots/{home,jellyfin,remote,media,camera,pihole}.png ../CardPuter-OS.4ME-U/docs/screens/
```

The apps it takes are listed at the top of `shots.js`. Change that list and the READMEs' tables
together.

## 3. Rebuild a video

Record the clips in the video layout (no `GIF=1`), render the slides, then put them together.
`assemble.py` also writes the background music (`lofi.py`) to the video's length.

```sh
mkdir -p clips seg slides2 slides3
for s in tour wifi timezone home v_pin v_numbers v_sticky v_fnlock v_install notes lock \
         a_tour a_update a_sources; do node rec.js $s && python3 clip.py $s; done
node slides2.js && node slides3.js       # needs shots/ next to them
python3 assemble.py slides2 zeroos-install-and-use.mp4 title,need,repos,tryit,ch1,dl,check,imager,settings,write,power,boot,ch2,@tour,@wifi,@timezone,login,ch3,@home,@v_pin,@v_numbers,@v_sticky,@v_fnlock,@v_install,@notes,@lock,term,update,trouble,end
python3 assemble.py slides3 zeroos-apps-guide.mp4 title,where,ch1,@a_tour,@v_install,@a_update,m5,term,ch2,what,trust,@a_sources,ch3,easy,minimal,m5way,trouble,end
```

A name with `@` is a recorded clip; the others are slides, defined in `slides2.js` (install and
use) and `slides3.js` (apps guide). `shots/` holds the pictures the slides use.
