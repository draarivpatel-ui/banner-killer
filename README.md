# Banner Killer

A tiny browser extension that finds the cookie notice on a page and presses the button that says no. If it sees no clear no, it hides the notice, but only when that is safe for the rest of the page. If it is not sure, it presses nothing.

[![Demo with made up sites: notices are refused one after another, a shopping basket and an age question are left alone](clips/wide.gif)](clips/wide.mp4)

The sites in this clip are made up. There is a [phone version](clips/phone.mp4) too.

- **It really refused 81 of 158 cookie notices (51.3%)** on live sites it had never seen, and pressed 0 wrong buttons in 91 presses.
- **[autoconsent](https://github.com/duckduckgo/autoconsent) refuses more. If you want the most refusals today, use that.** On the same 405 recorded pages with a notice it refused 295, the first version of this tool 199. Version 2 has not been compared with it.
- **It decides in about 1 ms on an Apple M5, after about 14 ms of getting ready on each page.** The model in it is 17 KB.
- **AI built it and AI checked it.** AI coding tools wrote most of the code, the tests and this page. The presses and pictures behind the numbers were read by the AI that wrote the code. No person has checked them.

## Install in Chrome

1. Press **Code**, then **Download ZIP** on this page, and unpack the file.
2. Open `chrome://extensions` and switch on **Developer mode**.
3. Press **Load unpacked** and choose the folder `ext`.
4. Open a site with a cookie notice. The button of the extension shows what happened, and switches it off for a site.

## What it does and keeps

**Hiding a notice does not send a no to the site.** It only takes the window away. So this page always gives two numbers, refused and hidden, and leads with the first.

The extension puts one script into every http and https page and the frames in it. It asks for one permission, `storage`. Kept on your computer: the list of sites where you switched it off, and until the browser closes, what it did in each open tab (the outcome, the label it pressed, the times, the name of the site). The tool itself sends nothing over the network. Its button opens a small window with one of four words, **refused**, **pressed, not confirmed**, **hidden** or **left alone**, and why, with the time of the decision and of getting ready.

There is also a script to paste into the console of a page, `dist/paste.js`. It reaches only the page it is pasted into, not the frames inside it.

## Results

Two versions are reported here. The first was frozen and tested once. It pressed two buttons it should not have, and it went through the settings of a site when there was no plain no. The second is the one in this folder. It never opens settings, so it refuses less, and its rules for a press are much stricter. Its own test, on new sites, comes first.

The words, the same in the extension, in the demo and in the table of version 2:

- **Refused**: a click on the no was sent, and then the notice was gone.
- **Pressed, not confirmed**: the click was sent, and nobody could see for certain that the notice went away because of it.
- **Hidden**: nothing was clicked, the window was taken out of sight. The site got no answer.
- **Left alone**: a notice was seen and not touched. In the tables it counts as missed.

### Version 2, on new live sites

322 sites that no version, no training step and nobody in this project had opened before were visited once from Europe on 31 December 2026, with version 2 running. 86 did not load, 50 of them because the site refused the visit. Two more showed a robot test or an empty server page. That leaves 234 pages, 158 with a cookie notice and 76 without.

**It really refused 81 of the 158 notices (51.3%).**

| | All 158 notices | The 153 that can be answered | The 5 pay walls |
| --- | ---: | ---: | ---: |
| Refused | 81 | 81 | 0 |
| Pressed, not confirmed | 10 | 10 | 0 |
| Hidden | 27 | 27 | 0 |
| Left alone or missed | 40 | 35 | 5 |
| Pressed a wrong button | 0 | 0 | 0 |

- It pressed 91 buttons on these 234 pages, and none of them was wrong. That is a count on one sample, not a promise.
- Hidden means that 27 sites got no answer.
- On the 76 pages without a notice nothing was touched.
- In all 10 that are not confirmed, the notice is gone in the picture afterwards. The same AI read those pictures. They are not published, because they show other people's sites.
- Of the 40, 12 were not seen at all, 6 have their no in a form, 4 are offers to pay that it recognized, 5 have a label it was not sure about, 3 ask a second question, and 10 were left for other reasons. Every site and reason is in `results/live2.json`.
- All 91 labels, and the pictures of all 234 pages before and after, were read one by one by the AI that wrote the code. No person has checked them.
- On 4 pages the notice came a moment after the first picture. The method did not count such pages, they are counted here. Without them it is 80 of 154.
- No other tool was run on these pages, so this table compares with nobody.

### The frozen first version, on recorded pages

642 recorded home pages of sites that no training step had seen, 30 December 2026. Two gave no picture for any tool and are left out. Of the other 640, 405 show a cookie notice and 235 do not. All tools ran on the same recordings. What is on each page, and what each tool left there, was read from the pictures by the AI that wrote the code.

**autoconsent refused more: 295 of 405 notices (72.8%). This tool refused 199 (49.1%), and pressed the no on 25 more (6.2%) without being able to confirm it.** Hidden: autoconsent 35 (8.6%), this tool 87 (21.5%), the EasyList cookie list 296 (73.1%).

69 of the 405 are pay walls, which offer to pay or to accept. Leaving those alone is the right thing, so they have their own table.

The 336 notices that can really be answered:

| | Banner Killer, frozen | autoconsent 19.6.0 | EasyList cookie list |
| --- | ---: | ---: | ---: |
| Refused | 199 | 291 | 0 |
| Pressed, not confirmed | 25 | 0 | 0 |
| Hidden | 78 | 2 | 267 |
| Left alone or missed | 26 | 38 | 69 |
| Opened the settings, and the recording ends there | 8 | 0 | 0 |
| Said OK or yes because of its own setting | 0 | 4 | 0 |
| Pressed a wrong button | 0 | 1 | 0 |

The 69 pay walls:

| | Banner Killer, frozen | autoconsent 19.6.0 | EasyList cookie list |
| --- | ---: | ---: | ---: |
| Left alone or missed | 53 | 25 | 40 |
| Hidden | 9 | 33 | 29 |
| Refused without paying | 0 | 4 | 0 |
| Opened the settings, and the recording ends there | 6 | 0 | 0 |
| Pressed a button that pays, subscribes or signs in | 1 | 7 | 0 |

On the 235 pages without a notice none of the three pressed anything.

- The wrong press of Banner Killer was on gaffa.dk, "Køb adgang og afvis alle", which means buy access and reject all.
- The 25 are notices that closed in the moment of the press, together with the frame the tool was running in. The pictures show that they are gone. The method written before the test would have called them hidden.
- autoconsent ran in the build its makers offer for this, with their settings. One of them, `tier2`, presses OK or Accept when it finds no way to refuse, so those 4 presses are intended. Every odd press was tried once more on the live page, and what did not happen there is not counted. The rules and buttons are in `results/autoconsent.json`. A fix that leaves buttons like "refuse and subscribe" to the person was sent to autoconsent: [pull request 3952](https://github.com/duckduckgo/autoconsent/pull/3952).
- The list was used with its blocking and its hiding rules. It never presses anything, so it cannot refuse.
- Sites with a notice maker this tool never saw in training (185 notices, 45 of them missed pay walls): 56 refused, 16 pressed and not confirmed, 44 hidden. All other sites (220 notices): 143 refused, 9 pressed and not confirmed, 43 hidden.
- **Hidden and left alone mean less here than above.** The first version could press or open something first and hide the notice when it stayed. That happened on 43 of its 87 hidden notices, on the other 44 nothing was clicked. Of its 79 notices that were left, 71 saw no click and 8 did. None of these is counted as refused. All tools were counted by the same rule: autoconsent clicked something first on 2 of its 35 hidden notices and on 33 of the 63 it left.
- 36 of the 224 notices that were refused or pressed, not confirmed, went a way that the version in this folder no longer takes: 30 opened the settings of the site first, 6 pressed a button that saves a choice. Every site is in `results/test-rows.json`.

### The frozen first version, on live pages

110 sites that nobody had opened before were visited once from Europe with the frozen version. 81 loaded and 55 showed a notice: 36 refused, 5 pressed and not confirmed, 2 hidden, 11 missed (6 of them pay walls), 1 wrong press. The other 26 pages were left alone.

In the 5 the page loaded itself again after the press, so the tool could not report back. The labels it pressed and the pictures afterwards look like a refusal.

The wrong press was on noticiastrabajo.es, a button that said reject and register. No account was made, but it is not a button this tool may press.

### The frozen first version, on made up pages

235 pages written by another model that never saw this code. On the 155 where nothing may happen, 153 were left alone, one consent form for medical care was hidden, and one article about cookies was taken for a notice without any change to the page. Of 80 notices 61 were answered right, 2 hidden and 17 missed. All 17 lie below the visible part of the page, where this tool does not look.

### Speed

**On an Apple M5 it decides in about 1 ms, after about 14 ms of getting ready on each page.** On an older Apple M1 it is 1.8 ms after 25 ms. Then it waits about three quarters of a second until the notice stands still, and only then it presses.

Each run looks at 100 recorded pages once, one page at a time. 99 of them loaded: 67 with a notice, 32 without. Three runs per row, all three medians shown, and the other columns are from the middle run.

| Version 2, 31 December 2026 | Decision, three medians | Decision, median | Mean | 95th percentile | Getting ready, median |
| --- | --- | ---: | ---: | ---: | ---: |
| Apple M5 | 0.78, 0.91, 1.27 ms | 0.91 ms | 1.08 ms | 2.46 ms | 14.0 ms |
| Apple M5, low priority | 1.04, 1.14, 1.16 ms | 1.14 ms | 1.25 ms | 2.97 ms | 13.4 ms |
| Apple M1 (MacBook Air) | 1.84, 1.76, 1.74 ms | 1.76 ms | 1.90 ms | 3.52 ms | 25.3 ms |

- The goal was 1 ms or less for the median decision. The M5 at normal priority is under it in two of three runs. The M1 is not.
- **Decision** is one look at the whole settled page, from the call to the answer, which is the button to press, to hide, or nothing. Copies of the tool in frames are added.
- **Getting ready** happens once per page, before the decision. It is setting up the script and preparing its word lists, on the page itself. The clock takes the deciding part only. The small window and the demo also count the part that presses, which adds about 0.04 ms (median of 39 pages on the M5). Reading the file and the copies in frames come on top of both.
- **Everything together:** all the script time of the whole tool in the first eleven seconds of a page, on 40 recorded pages with a notice, on the M5, three runs. Banner Killer 20.7, 18.8 and 18.3 ms (medians), autoconsent 27.4, 28.3 and 27.6 ms on the same pages.
- The wait before the press is 0.74 seconds (median of 16 pages), the press itself 4.1 ms, because the page's own code runs in it.
- A second look at the same page takes 0.2 ms on the M5.
- A run counts only if the machine was quiet, with a load under 4 before and after. None of these nine was thrown out.

The first version was faster. It read less, and its rules for a press were weaker:

| Frozen version, 30 December 2026 | Decision, three medians | Decision, median | Mean | 95th percentile | Getting ready, median |
| --- | --- | ---: | ---: | ---: | ---: |
| Apple M5 | 0.88, 0.85, 0.82 ms | 0.85 ms | 1.15 ms | 2.89 ms | 6.0 ms |
| Apple M5, low priority | 0.87, 0.86, 0.96 ms | 0.87 ms | 1.28 ms | 3.74 ms | 6.0 ms |
| Apple M1 (MacBook Air) | 1.09, 1.19, 1.17 ms | 1.17 ms | 1.57 ms | 4.09 ms | 10.8 ms |

In its clock one run on the M5 and one on the M1 were thrown out for a load over 4, and one more on the M5 was cut off by a time limit. On 34 live pages, visited once each from the M5, its median was 0.8 ms and its mean 0.98 ms.

A version 2.1 was tried that prepares the word lists only on pages that talk about cookies. It gave the same answer on 1,818 recorded pages (`results/same-v21.json`). On pages without a notice it was ready in about 4 ms, but the decision itself got slower, 1.55 ms on the M5 (median of the middle run), so it was not taken.

## How it works

1. **Look.** The browser already knows what lies on top of a page, so the tool asks it at 9 points of the window (`elementFromPoint`) and climbs from there to the floating box. If nothing is found it asks once more at the very bottom edge, for thin bars. Notices that are part of the page itself are found from the same points. Boxes that never mention cookies or privacy are dropped at once.
2. **Read.** One walk over the box collects its text and everything that can be pressed. A box too long to read to the end is left alone.
3. **Decide.** Words, word beginnings and word pairs are hashed into a table of 2,048 rows with 8 small numbers each. Two tiny layers on top say whether the box is a cookie notice and what each button does. There is no model library, only a few loops.
4. **Check the words.** The model alone never presses anything. The whole label has to be a refusal, word for word: every word has to stand in a small list with one meaning, and the words have to form a known sentence. "Reject all" and "accept only necessary cookies" do. "Reject and subscribe" does not, because "subscribe" is in no list. "Reject marketing cookies" does not either, because it refuses only one kind. The words are there for 17 languages.
5. **The gate.** `src/act.js` is the only place that presses or hides anything, and it follows six rules:
   - One act for the whole page view, all frames together, counted before the click is sent. No second try and no second target.
   - Only a plain button. Nothing that belongs to a form, no switch, menu, download or link with an address.
   - It waits until the page is loaded and the notice stands still, then reads everything again. If the button, a word of the box or its place has changed, nothing happens on this page any more, there is no fresh start. A button that is out of sight or covered is not pressed. In a frame the browser itself has to confirm that the button can be seen. When you click, type or scroll in the box it stops for good.
   - It hides a box only when every control in it belongs to the notice. If the page cannot be scrolled afterwards, everything is put back. If another control or other words turn up in the hidden box later, or the page locks itself again, the notice comes back. This is looked at once a second for as long as the page is open, and not at all in a tab you do not see. If the page takes the notice away itself, everything the tool has set is given back.
   - It says refused only when a click was sent, the notice went away and stayed away for three seconds, and no frame of the page shows another one. The record belongs to this one page and starts empty on the next.
   - A price, a condition on the no, a second question or an unclear label: left alone. For this every visible word counts, link texts and single signs included.

## Try the demo

Open `demo/index.html` in a browser. It goes through 20 made up pages with the real tool and shows for each the measured time of the decision and of getting ready. The pages sit in shrunken frames, so the demo leaves out one check of the real tool, whether the browser confirms that the frame is in sight. The pages are small and always the same script, so the times there are lower than on real sites.

## How it was tested

- Home pages from a public ranking of sites, [Tranco](https://tranco-list.eu/), were visited once each from Europe, because most notices are only shown there. Every visit was recorded and replayed offline with its own scripts running, so all tools saw the same pages.
- Sites were split by brand name before the first visit. All sites using Usercentrics, Didomi, Quantcast, iubenda or Sourcepoint were kept out of training, so those makers are new to the model.
- Labels came from word lists written by an AI for this project and corrected by it, plus made up notices and look-alikes written by a language model. More about the training is in [METHOD.md](METHOD.md).
- The test pages were opened once, after the model was frozen.
- The clock starts when the pass is called on the settled page and stops when it has returned its decision. Loading the script, waiting for the page, the press, and what the page does afterwards are not in it. Pages were isolated so that the browser clock moves in steps of 5 microseconds, one page at a time, on a quiet machine.

## What it does not do

- **It does not hide anything inside a frame.** The dark sheet and the scroll lock belong to the page around it, which the tool cannot check from inside. It can still press a clear no there.
- **It does not open settings.** Many notices have a no only behind "Settings" or "More options". This tool does not go there, moves no switches and saves nothing. It can only hide those notices, so the site gets no answer from you. An earlier version did go there. That was taken out, because a switch or a save button that does something else than it says cannot be told apart safely.
- **It does not answer offers to pay or accept.** They are left alone.
- **It does not press a no that sits in a form.** Some small sites are built that way. Those notices are left alone.
- **It does not try twice on a page.** If the one press does nothing, the notice stays, and the small window says "pressed, not confirmed". If the page loads itself again after the no and asks again, it gets one more no, then it is left alone.
- Notices inside a box or a frame that the browser does not let an extension enter are missed. So are notices further down the page, outside the window.
- The pasted script only reaches the page it is pasted into, not the frames inside it.
- Newsletter popups and adverts are not touched.
- It cannot know what a site does after a refusal is pressed. "Refused" means the click was sent and the notice went away, no more.

## Known limits

A review by another AI model looked for ways to break the six rules. What a normal website often does was fixed. These rare cases were left as they are:

- **Two different questions in one box.** The notice and something else, for example a delivery choice, a gift option or a login, share one window. If the other part uses no word the tool knows, it may press the no of the notice, or a lone "Decline" that belongs to the other part. It may also hide the other part together with the notice.
- **Unusual wordings.** Requests like "Add insurance to your booking" or "I would like to receive offers by mail", an age condition without a number, or a question that asks for cookies and something else in one sentence are not all recognized. The word lists are widest in English and German.
- **Questions turned around.** "Do you agree to switch off cookies?" is recognized and left alone. The same question in rarer words may be answered as if it asked for cookies.
- **Buttons without a name.** A small picture button inside the notice counts as its closing cross.
- **A keyboard trap can stay.** After hiding, scrolling is tried and the wheel is tested. A script that keeps the Tab key inside the hidden notice is not noticed.
- **A hidden notice can come back when you open a menu.** Some menus and picture windows lock the page behind them. The tool cannot tell that from the notice's own lock, so it shows the notice again and leaves it alone.
- **A hidden notice can stay hidden although it changed.** It is not noticed when the change is a sound player, another word on an old style input button, or a field handed in from outside through a web component.
- **A lock deep inside a web component can be missed.** If a large part of the page sits in one and is switched off there as a whole, the notice stays hidden.
- **A page can block the mouse wheel later.** The wheel is tested once, when the notice is hidden. A script that blocks it after that is not noticed.
- **One style of ours can stay until you switch off.** If a page takes its hidden notice away and locks itself anew in the same second in another way, the tool may keep the page unpinned until it is switched off.
- **An empty dark sheet that belongs to something else** but is called "overlay" or "backdrop" can be taken for the background of the notice and hidden with it.
- **Built to trick.** A page can give a button a plain "Reject all" and run any script behind it. Nothing on the outside shows that.

## Build and test

You need Node 22 or newer. `npm install`, then `npm run browser` once to get a test browser. `npm test` runs everything.

| Command | What it does |
| --- | --- |
| `npm run build` | builds the extension, the paste script and the demo from `src` |
| `node test/build.mjs` | checks that they are exactly what the source builds |
| `node test/words.mjs`, `node test/whole.mjs`, `node test/grammar.mjs` | the label check alone: more than 13,000 labels that are no refusal, and about 1,000 that are |
| `node test/safety.mjs`, `node test/whole.mjs pages` | made up pages in a browser, fails on any wrong touch |
| `node test/rules.mjs` | the six rules of the gate, case by case, with a real mouse and keyboard |
| `node test/review.mjs` | every case a review found against an earlier draft |
| `node test/moving.mjs` | notices that change while the tool waits |
| `node test/reading.mjs` | pages built in ways that are hard to read |
| `node test/extension.mjs`, `node test/popup.mjs` | the real extension and its small window in a real browser |
| `node tools/idle_cost.mjs` | what the watch after hiding costs |
| `node tools/report.mjs` | prints the numbers on this page from the saved results in `results` |
| `node tools/clip.mjs wide clip.mp4 short` | films the demo, needs ffmpeg |

How the tests were run, and where the model comes from, is in [METHOD.md](METHOD.md).

## License

The code and the model are under the [MIT license](LICENSE). The fonts Anybody and Martian Mono are under the SIL Open Font License 1.1, their texts lie beside them in `demo/fonts` and `ext/fonts`.
