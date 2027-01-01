# Method

This page was written in steps, each before the test it describes. How the model in this folder was trained is under Version 3. Changes made for this public copy: names of files and machines that are not part of it were taken out, and the part about the training was added.

## Training of version 1 and 2

The model sorts short texts: is this box a cookie notice, and what does each button do. Its 17 KB of numbers are trained from scratch, on hashed words and a few layout numbers.

- **Pages.** Texts and buttons of boxes on fewer than 1,000 public home pages, each visited once, almost all from Europe. The names come from the [Tranco](https://tranco-list.eu/) ranking of 29 December 2026. Sites were drawn by country, adult and malware sites were filtered out, a site that refused the visit was skipped. A rented machine in Europe recorded the pages. The recordings are not published, because the pages belong to other people.
- **Made up texts.** 2,763 lines, written by Mistral 5 Flash: notices, button labels and look-alikes in 21 languages.
- **Labels.** Most first labels came from word lists written by Claude. Claude also read the labels and corrected them. Qwen3 14B labelled 1,654 short texts as a second opinion. It made more mistakes than the word lists, so only about 20 corrections were taken from it.
- **Not used for training.** The test pages, the live pages, and the 235 made up test pages, which SWE-2.1 wrote.

Claude also wrote the training script and most of this project. The training script and the recorder are not part of this copy, because they do nothing without the recordings.

# The first version: how its last test was run

Written and committed before any test page is opened. After the first test run nothing in `src/` changes.

## Frozen

One commit was marked as frozen. It held the code, the weights and the tests. All results of the first version come from it. This copy holds only the newest version.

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

- 322 sites drawn by the same rule from the same public ranking, with every site of the first draw left out. 40 of them end in .es and 34 in .pt. No version, no training step and no person of this project has opened them. (Found later: one of them, versatel.de, led on to 1und1.net, a brand of the first draw.)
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

# Version 3: a model that learned nothing from Claude

Written on 31 December 2026, before any label was compared, before any training and before any of the new sites was opened.

Claude wrote the code of this project: the page finder, the six rules for a press, the word rules that check each label, the training script and the question both labellers get. In version 1 and 2 most training labels came from Claude too. In version 3 none does. The model learns only from labels of Qwen3 14B and Mistral 5 Flash.

## Terms, read again on 31 December 2026

- **Qwen3 14B** is under the Apache License 2.0. Section 2: "each Contributor hereby grants to You a perpetual, worldwide, non-exclusive, no-charge, royalty-free, irrevocable copyright license to reproduce, prepare Derivative Works of, publicly display, publicly perform, sublicense, and distribute the Work and such Derivative Works in Source or Object form." It has no rule about what its answers are used for. Used file: `Qwen/Qwen3-14B-AWQ`, also Apache 2.0.
- **Mistral 5 Flash** was used through Mistral's Vibe. Mistral's consumer terms outside the European Economic Area, effective 12 October 2026: "To the extent permitted by applicable law, as between you and Mistral AI, you (i) retain all ownership rights in Input and (ii) own all Output." The one limit on training: "you may not use image Outputs to develop or train any image generation product that competes with a Mistral AI Product." No image was used. They also forbid to "reverse engineer, decompile, or otherwise attempt to discover the source code or underlying components" of the products. Sorting cookie notices does none of that. The European consumer terms (8 October 2026) and the commercial terms (25 September 2026) say the same on these three points.

## Labels

- **Same question for both**, `label/question.txt`. It explains the letters and gives no example text. Boxes: cookie notice, notice with a pay wall, anything else. The model learns "a notice to act on", so a pay wall counts as no, as in version 2, because it is left alone. Buttons: refuse, accept, open settings, save, close, anything else.
- **What is asked:** every box the recorder saw on training and development pages, not filtered by any word, and made up boxes. The older made up lines are not used, because the task that asked for them contained example wordings by Claude. The new ones are written by Qwen and Mistral from a list of kinds that Claude wrote (`label/kinds.json`, `label/write.txt`), for example "a login window". For about half of the boxes that are no cookie notice the order also says that the text shall speak of cookies, data protection, tracking, partners or consent. No example sentence and no button text is given. The kind is not used as a label. Both label them like every other box.
- **Blind.** Neither sees the other's answers or an older label. Mistral works in a folder that holds only the question and the texts, and reads them. Mistral gets some boxes twice. Two different answers count as no answer. Qwen answers once, always with its most likely letter.
- **How Qwen is asked, decided at 11:43 AM on 31 December, before the second run.** In the first run Qwen answered with single letters. Only the counts were looked at, no text and no single answer: Qwen called 330 of 1,367 real boxes a cookie notice, Mistral 746, and in the 329 boxes both called a notice 108 buttons that Mistral calls a refusal were an acceptance for Qwen. (Corrected later: this said 329 for Qwen alone.) So the letters may be the trouble, not the opinion. The same question is now asked in several forms on 300 real boxes drawn by chance: letters; the same meanings with a word instead of each letter; one line for the whole box, as Mistral does it; the same after thinking. The form with the best agreement with Mistral beyond chance (Cohen's kappa, mean of boxes and buttons) is used for everything, and its numbers are written here. No answer is read before that choice.

  | Form, 300 real boxes with 1,618 buttons | Same box | Same button | Kappa boxes | Kappa buttons | Mean |
  | --- | ---: | ---: | ---: | ---: | ---: |
  | letters | 68.3% | 76.5% | 0.417 | 0.615 | 0.516 |
  | **words** | 97.0% | 76.6% | 0.940 | 0.595 | **0.768** |
  | one line for the box | 79.7% | 80.3% | 0.627 | 0.687 | 0.657 |
  | one line after thinking | 85.7% | 75.5% | 0.749 | 0.606 | 0.678 |

  Words are used for everything. After thinking, 39 of the 300 answers did not fit the form or were not finished within 2,000 tokens, they count as different.
- **Only agreement counts.** A box is used only if both give the same letter. A button in a used box where they differ stays in its box, but is not trained on. Everything left out is counted.
- **Nobody corrects a label.** If a kind is weak, both get more texts.
- One layout number of version 2 counts words from a list written by Claude. Version 3 does not get it. It is 0 in the training file, and the training script sets its weight to exactly 0. The older training file also had the names of notice makers taken out by a list. Version 3 learns from the texts as they are.
- Both see the first 700 signs of a box and its first 14 buttons, cut to 90 signs. Boxes that look the same in that view are one question. Later buttons are not trained on.
- A check makes the questions and the training file again in an empty folder without any older label file and compares. A fresh SWE-2.1 also read the whole label path and followed 40 boxes from the page to the training file.
- The recordings, the answers and the training script are not part of this copy, because the texts belong to other people's pages. The question, the order for the made up boxes and its list of kinds are in `label/`, all counts are in `results/labels3.txt`.

## Choosing

Trained and judged in five parts of the training and development sites, each judged by a model that has not seen these sites. (Added after a check: 39 of the 1,367 different questions stand on sites of more than one part, because some publishers use the same notice on all their sites. For those the model had seen the same text, so these counts are a little too good. They only served to choose the setting.) What is right there comes only from the agreed labels. The tests of the gate have to pass as before. Nothing but the weights changes against version 2.

Written down at 1 PM, after a first look with the real boxes alone and before the made up boxes were labelled: tried are real boxes alone or with the made up ones, weight 1.5 or 3 for made up boxes that are no notice, 60 epochs, three seeds each. First come the fewest presses outside a notice, then the fewest hidden boxes that are no notice, then the most presses inside a notice, summed over the three seeds. The final model is trained on all training and development sites with that setting. Its seed is the first of 0, 1, 2 that passes every test of the gate.

**What came out, 1:30 PM.** 0 presses and 0 hidden boxes outside a notice with the made up boxes, for both weights; weight 1.5 pressed more in notices (1,387 against 1,384 over three seeds) and is taken. Seeds 0 and 1 then failed one case of the gate, with no press: a refusal that is a link to another page was left alone where the test expects it to be hidden. The reason was in the training script, not in a label: made up buttons got the layout numbers of random real buttons, except the number for "leads to another page", which was always 0. So every such link in the data was a real one, and those are mostly links to policies. Now that number is drawn like the others. Setting and seed are chosen again by the same rule.

Again 0 and 0 outside a notice, 1,384 presses with weight 1.5 against 1,383, so 1.5. Seed 0 failed two cases of rule 4 in three runs out of three, without any press: when the page itself took a hidden notice away, its empty dark sheet came back. The reason is that this model gives the sheet a slightly higher score than the notice in it. Seed 1 passed the rules in two runs out of two and is taken.

## The live test and the line

- 318 new sites, drawn by the same rule from the Tranco ranking downloaded on 31 December 2026, no site of an older draw. Visited once from Europe with version 3 running, counted by the rules written above for version 2. Every press is read.
- **Both versions on the same pages.** Version 2 refused 51.3% on other sites. With about 150 notices, two different draws can differ by ten points by chance alone, so that number cannot show a difference of three. So on every page, in every frame, just before version 3 starts, both versions look at the same page and say what they would do, without doing it. The code that acts is the same, so where they say the same, the result is the same for both. Where they differ, version 2 counts as refused if it would press a real no, which is generous to version 2.
- **Version 3 replaces version 2** if it presses 0 wrong buttons and its refused share is not more than 3 points lower on these same pages. Otherwise nothing is replaced and the numbers are written here.
- Clock: the same 100 recorded pages and rules as before, three runs on the M5, one on the M1.

## What came out, 3:04 PM

- 318 visited, 75 not loaded, 3 blocked or an error page. 240 pages, 147 with a notice.
- Version 3: 76 refused, 7 pressed and not confirmed, 19 hidden, 45 left alone or missed, 0 wrong presses in 83. Version 2 on the same pages: 76, 7, 22, 42, and 0 wrong. **Same share refused (51.7%), no wrong press: the line is met, version 3 replaces version 2.**
- Clock on the M5: 1.20, 1.17 and 1.12 ms, over the goal of 1 ms. Version 2, once more in the same hour, 1.32 ms. That extra run was not planned here, it was added to see whether the machine or the model was slower.
- All pictures and labels were read by the AI that wrote the code, not by a person.

**Found by the check afterwards, by a fresh SWE-2.1, and counted again:**

- The draw compares names. 5 counted pages ended on a brand that an older draw holds or an older recording had ended on: horizon-magazine.eu, netsor.fi, ibrand.pt, obspm.fr and pole-emploi.fr. For all but netsor.fi a page that ended on the same brand was in the training file. Without the five both versions refuse 73 of 142 (51.4%), so the line is met without them too.
- rundetaarn.dk had been opened by an older recording, before the list of the first draw was final. It answered with an error page and is not counted. The tool pressed a real no there as well, that press is not among the 83.
- 31 of the 147 notices share at least 200 signs in a row with a real training text, because many sites use the same maker. Letters and the spaces between words are counted. Of the other 116 both versions refuse 56 (48.3%). On 5 pages the recorder kept no text, there the recording was searched by hand. One of them, rblive.de, is among the 31. The list is in `results/live3-seen.json`.
- The same look at the recorded test of the first version: 9 of its pages ended on a brand where a page of the training file ended too, 8 of them with a notice. Without them it is 197 of 397 refused (49.6%), autoconsent 290 (73.0%).
- On rblive.de the notice came after the look of both versions. Version 2 is given the result of version 3 there without proof.
- The scores of the second choice (1,384 and 1,383) had not been kept. The six runs were made again and gave the same numbers, `results/choice3`.
