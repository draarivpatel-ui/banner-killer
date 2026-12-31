# Method

This page was written in two steps, each before the test it describes. Changes made for this public copy: names of files and machines that are not part of it were taken out, and the part about the training was added.

## Training

The model sorts short texts: is this box a cookie notice, and what does each button do. Its 17 KB of numbers are trained from scratch, on hashed words and a few layout numbers.

- **Pages.** Texts and buttons of boxes on fewer than 1,000 public home pages, each visited once, almost all from Europe. The names come from the [Tranco](https://tranco-list.eu/) ranking of 29 December 2026. Sites were drawn by country, adult and malware sites were filtered out, a site that refused the visit was skipped. A rented machine in Europe recorded the pages. The recordings are not published, because the pages belong to other people.
- **Made up texts.** 2,763 lines, written by Mistral 5 Flash: notices, button labels and look-alikes in 21 languages.
- **Labels.** Most first labels came from word lists written by Claude. Claude also read the labels and corrected them. Qwen3 14B labelled 1,654 short texts as a second opinion. It made more mistakes than the word lists, so only about 20 corrections were taken from it.
- **Not used for training.** The test pages, the live pages, and the 235 made up test pages, which SWE-2.1 wrote.

Claude also wrote the training script and most of this project. The training script and the recorder are not part of this copy, because they do nothing without the recordings.

# The first version: how its last test was run

Written and committed before any test page is opened. After the first test run nothing in `src/` changes.

## Frozen

One commit was marked as frozen. It held the code, the weights and the tests. All results of the first version come from it. This copy holds only version 2.

## Sealed made up pages

235 pages were written by another model that never saw our code. They run once. Every wrong touch is reported. The pages are not part of this copy, the outcome of each one is in `results/sealed.json`.

## Recorded pages

- Pages: every recorded page that loaded and belongs to the test part, that is sites whose brand name hash falls in the test part and every site using one of the five held out makers. 647 pages. (Added later: 5 of them have no run without a tool, so nobody can say what is on them. They are not counted, that leaves 642.)
- Tools, each in a fresh browser window on the same recording: nothing, Banner Killer, the EasyList cookie list (blocking and hiding rules, applied with the Ghostery engine), autoconsent (its standalone build, set to refuse). Each gets 11 seconds after the page starts, and the hiding rules of the list are applied again every second. A run that crashes is repeated once.
- What is on the page is read from the run without any tool, by a slow separate finder, and corrected by eye on the pictures. They are made from the pictures without a tool, before the scores of the tools are printed.
- Counted for every tool in the same way: refused (its notice is gone and a refuse or save button was pressed, or the tool itself says it refused and the notice is gone), hidden (gone without that), missed (still there), wrong (an accept button was pressed on a page with a notice, or anything was pressed or hidden on a page without one). What the filter list hides on a page without a notice cannot be seen this way, so it is never counted against it. Banner Killer is only counted as refused when it also says so itself.
- Notices that offer to pay or accept count as missed when a tool leaves them. Notices in frames or closed boxes that a tool cannot reach count as missed.
- Reported: all pages, sites with makers seen in training or homemade notices, sites with the five unseen makers.

## Live pages

Sites of the live part were never opened. 110 of them are visited once from Europe with the tool, the other 40 once from the M5, for the clock only.

## Clock

- Timed: from the call of the pass on the settled page to its returned decision (which box, which button, or nothing), first call, code never run on that page before except the small dry run at setup. Time in frames is added. Not timed: loading and setting up the script (reported apart), waiting for the page, waiting until the notice stands still, the press, what the page does afterwards.
- Pages: the first 100 pages of the first half of the test pages, in that fixed order, one page at a time, one browser, recordings replayed with cross origin isolation so the clock moves in steps of 5 microseconds.
- Exactly 3 runs at normal priority on the Apple M5, with no other browser job of ours beside them. All three are reported. The headline is the run with the middle median.
- The niceness and priority of the page processes are written into every result.
- A run is thrown out only when the one minute load was 4 or more at its start or its end, or when the script itself crashed. The README says how many were thrown out. A thrown out run is replaced by a new one.
- The same 3 runs at low priority, which gives slower cores, and 3 on a MacBook Air with an M1, which was in low power mode.
- Reported: median, mean, 95th percentile, for all pages, pages with a notice and pages without one.
- Against another tool: all script time of Banner Killer and of autoconsent in the first 11 seconds of the main page, by the browser's own profiler with samples every 0.1 ms, at normal priority, on the first 40 of those pages that have a notice, taking turns page by page, 3 runs, same conditions. The filter list works inside the browser engine and is not timed.
- If a number is above 1 ms it is written as it is. Nothing is tuned on test pages.

# Version 2: how its live test and clock are run

Written and committed before any of these sites is opened. The frozen version pressed two buttons it should not have: a reject and register button on a live page, and a buy access and reject all button on a recorded page.

What version 2 is:

- One act for a whole page view, the frames in it included. It is counted before the click is sent. There is no second try and no second target.
- Only a plain button may be pressed, and only when its whole label is a refusal. Every word has to stand in a list with one meaning, and the words have to form a known sentence. No button that belongs to a form, no switch, menu, download or link with an address.
- Right before the act everything is read again. If the button, its label, the words of the box or its place have changed, nothing happens on this page any more. As soon as the person clicks, types or scrolls in the box, the tool stops for good.
- A notice is hidden only when every control in it belongs to a cookie notice, and only if the page can be used and scrolled afterwards. Otherwise everything is put back, also later when another control turns up in the hidden box or the page locks itself again.
- A price, a condition on the no, a second question or an unclear label: left alone.
- The way through the settings is gone. No settings are opened, no switch is moved, nothing is saved. In the frozen test 30 of the 224 refusals went through the settings and 6 more used a button that saves a choice (first written here as 37, counted again on 31 December), so version 2 will really refuse less.
- The model is the same file.
- After the frozen test was scored, its missed notices (26 without the pay walls) and the 8 where only the settings were opened were looked at, and reading mistakes found there were fixed. So the frozen test pages can never be a test for version 2, and no number of version 2 on them is reported as a result.

## The words

- **Refused**: a click was sent, the notice went away and stayed away for three seconds, and no cookie notice was left in any frame of the page.
- **Pressed, not confirmed**: a click was sent, and nobody could see for certain that the notice went away because of it.
- **Hidden**: nothing was clicked, the notice was taken out of sight. The site got no answer.
- **Left alone**: a notice was seen and not touched.

The tool, its small window, the demo and the table of version 2 use these four. The tables of the frozen version were counted by the rule above under Recorded pages: there a notice also counts as hidden, or as left, when something was clicked first and the notice stayed.

## New sites

- 322 sites drawn by the same rule from the same public ranking, with every site of the first draw left out. 40 of them end in .es and 34 in .pt. No version, no training step and no person of this project has opened them.
- All 322 are visited once from Europe, on a rented machine, at most 6 pages at once, in the order of the file, with version 2 running. A picture is taken before the tool starts and 11 seconds after. A site that refuses the visit is skipped, not tried again.
- Counted by eye from the pictures: pages that loaded, pages that show a cookie notice before the tool starts, then refused, pressed and not confirmed, hidden, left alone or missed, wrong. The aim is at least 100 pages with a notice. If there are fewer, the number is written as it is.
- "Refused" and "hidden" are always two numbers, never only their sum. Hiding a notice does not send a no to the site.
- Every single press is read by eye, whatever the tool itself says. Wrong is: a yes button, a settings or save button, a button that also buys, subscribes, registers, signs in, downloads or leaves the page, any press on a page without a cookie notice, and hiding something that is not a cookie notice.
- In the live run the tool is put into every frame by hand. A frame asks the top page before it acts, and before anything counts as refused every frame is asked whether it still shows a cookie notice, as in the extension (`src/ext.js`).
- If a frame is gone three seconds after its press, the page around it is still the same one and no frame shows a cookie notice, that is refused, and the number of those is given. If the whole page loaded again after the press, it is pressed and not confirmed, whatever the picture shows, and the number of those is given too.
- Decided before the run: "only functional cookies" counts as a refusal, because on Dutch and German sites it is the usual smallest choice. A notice that is left alone on purpose counts as missed, and the number of those is given.
- Run once. Whatever comes out is reported in its own table. If there is a wrong press, work stops there and the table says so. No second draw.

## Clock

The same as for the frozen version: the same 100 recorded pages, 3 runs at normal priority on the M5, the same rules for throwing out a run.
Other heavy work on the same machine is paused for the three runs.

# Version 2.1: the same decisions, less work on every page

Written on 31 December 2026 before any clock run of 2.1.

Version 2 prepared all its word lists on every page. 2.1 takes a cheap first look, and only if a box talks about cookies does it prepare the lists and look again.

- **Same answers.** A script puts both versions into the same recorded page at the same moment, in every frame, and compares the outcome, the reason, the box, the button and the score of the model. All recorded pages that loaded are used, training pages and test pages. One different answer means 2.1 does not ship. The tests of the gate run again on the final code.
- **No new live run.** The live numbers were measured with version 2 and stay labeled that way.
- **Clock.** The same 100 pages, the same machines and the same rules as version 2: three runs each, all reported, the middle one is the headline, a run is thrown out only for a load over 4. On a page where the first look says no notice, that look is the decision. On all others the first and the second look together are the decision. Getting ready is reported beside it: setting up the script on every page, plus preparing the lists where that is needed.

**What came out:** the same answers, but a slower decision (M5 1.55 ms instead of 0.91, M1 2.08 instead of 1.76, medians of the middle runs). 2.1 is not used. The runs for script time, low priority and the press were stopped when that was clear. Its code is not part of this copy, its results are in `results/same-v21.json` and in the files of `results` whose names have `v21` in them.
