// Shows what the tool did in the open tab, and switches it off or on for this site.
const $ = (i) => document.getElementById(i), TITLE = { refused: 'Refused', pressed: 'Pressed, not confirmed', hidden: 'Hidden', alone: 'Left alone', looking: 'Still looking', nothing: 'No notice here', off: 'Switched off' };
const ms = (x) => (x < 0.05 ? 'under 0.1 ms' : x.toFixed(1) + ' ms');
let key = '', host = '';
function draw(r) {
  $('state').textContent = r ? TITLE[r.state] : 'Not on this page';
  const rows = !r ? [] : [r.label && ['Button', r.label], r.state === 'hidden' && ['The site', 'got no answer'], r.state === 'alone' && ['Reason', r.why], r.ms >= 0 && r.state !== 'looking' && ['Decided in', ms(r.ms)], r.ms >= 0 && r.setup >= 0 && r.state !== 'looking' && ['Ready in', ms(r.setup)]].filter(Boolean);
  $('facts').replaceChildren(...rows.map(([a, b]) => { const d = document.createElement('div'), t = document.createElement('dt'), v = document.createElement('dd'); t.textContent = a; v.textContent = b; d.append(t, v); return d; }));
  if (r && r.host) { host = r.host; $('site').hidden = false; $('host').textContent = 'Run on ' + host; }
}
(async () => {
  const asked = new URLSearchParams(location.search).get('tab'), id = asked ? +asked : (await chrome.tabs.query({ active: true, currentWindow: true }))[0]?.id;
  key = 't' + id; draw((await chrome.storage.session.get(key))[key]);
  $('on').checked = !((await chrome.storage.local.get('off')).off || {})[host];
  chrome.storage.onChanged.addListener((c) => { if (c[key]) draw(c[key].newValue); });
  $('on').onchange = async () => { const { off = {} } = await chrome.storage.local.get('off'); if ($('on').checked) delete off[host]; else off[host] = 1; await chrome.storage.local.set({ off }); };
})();
