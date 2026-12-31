// Only in the extension. Starts the tool unless this site is switched off. The top page keeps the count of acts and the record of what happened;
// frames ask it and report to it through the worker. A record belongs to this one document: a new page starts with an empty one.
// What is kept: a word for the outcome, the label that was pressed, the time. It stays inside the extension.
(() => {
  const main = window === top, up = location.ancestorOrigins, host = (() => { try { return main ? location.hostname : new URL(up[up.length - 1]).hostname; } catch { return ''; } })();
  const send = (m) => { try { return chrome.runtime.sendMessage(m).catch(() => null); } catch { return Promise.resolve(null); } }; // null: the extension was reloaded meanwhile
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const WHY = [[/^3 the person/, 'You were faster'], [/^3 the frame/, 'The notice is not in sight'], [/^1/, 'One act per page'], [/pay or sign/, 'Pay or sign in'], [/price|condition/, 'The no has a condition'], [/question|something else/, 'It asks for more'], [/^4/, 'Not safe to hide'], [/^3/, 'It kept changing'], [/^2/, 'Not a plain button'], [/too long/, 'Too long to read']];
  let halt = null;

  // The record, only in the top page.
  const RANK = { nothing: 1, looking: 2, alone: 3, hidden: 4, pressed: 5, refused: 6, off: 7 };
  let rec = null, still = 0;
  const show = (m, force) => { if (!force && rec && RANK[m.state] < RANK[rec.state] && !(m.state === 'nothing' && rec.state === 'looking')) return; rec = { ...rec, ...m, host }; send({ save: rec }); };
  // Refused is said only when no frame of the page shows a cookie notice any more. Every frame that does answers within half a second.
  const clean = async () => { still = 0; send({ all: 1 }); await wait(500); return !still && !BKRun.notice(); };
  async function told(m, frame) {
    if (m.state === 'refused') return void (show({ ...m, state: (await clean()) ? 'refused' : 'pressed' }));
    show(m, m.back && rec && rec.state === 'hidden');
    if (m.state !== 'pressed' || !frame || m.ms !== undefined) return;
    await wait(3000); // a notice in its own frame often goes away together with that frame, then nobody in there is left to say so
    if (rec.state === 'pressed' && !(await send({ alive: frame })) && await clean()) show({ state: 'refused' });
  }
  const tell = (m) => (main ? told(m) : send({ up: m }));

  chrome.runtime.onMessage.addListener((m, from, reply) => {
    if (from.id !== chrome.runtime.id || from.tab) return;
    if (m.alive) return reply(true);
    if (m.all) { if (!main && BKRun.notice()) send({ still: 1 }); return; }
    if (!main) return;
    if (m.take) reply(halt ? BKRun.take() : false);
    if (m.still) still++;
    if (m.hands) BKRun.stop(); // the person is busy in one of the frames
    if (m.up) told(m.up, m.frame);
  });

  const ask = main ? undefined : () => Promise.race([send({ ask: 1 }), wait(3000).then(() => null)]); // no answer within three seconds means no
  const go = () => {
    if (main) show({ state: 'looking', label: undefined, why: undefined, ms: undefined, setup: undefined }, true);
    halt = BKRun.start((r) => {
      const p = r.log.filter((x) => x[0] === 'refuse').pop(), label = p && p[1], ms = r.ms, setup = r.setup;
      if (!main && /^3 the person/.test(r.why || '')) send({ hands: 1 });
      if (/^(refused|pressed|hidden)$/.test(r.result)) tell({ state: r.result, label, ms, setup });
      else if (r.result === 'alone') tell({ state: 'alone', why: (WHY.find(([x]) => x.test(r.why)) || [0, 'The button is not clear'])[1], ms, setup, back: r.why === '4 it changed after it was hidden' });
      else if (main && r.why !== 'off') tell({ state: 'nothing', ms, setup });
    }, (label) => tell({ state: 'pressed', label }), ask);
  };
  const stop = () => { if (halt) halt(); halt = null; };
  chrome.storage.local.get('off').then(({ off = {} }) => { if (!off[host]) go(); else if (main) show({ state: 'off' }, true); });
  chrome.storage.onChanged.addListener((c) => {
    const on = c.off && !(c.off.newValue || {})[host]; if (!c.off || on === !(c.off.oldValue || {})[host]) return;
    stop(); if (on) go(); else if (main) show({ state: 'off', label: undefined, why: undefined, ms: undefined, setup: undefined }, true);
  });
})();
