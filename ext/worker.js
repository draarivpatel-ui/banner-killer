// The postman between the frames of a page and its top page, which allows one act per page view and keeps the record (src/ext.js).
// The record of every open tab is kept in memory for the small window, until the tab or the browser is closed. Nothing is written to disk and nothing is sent.
let line = Promise.resolve();
chrome.runtime.onMessage.addListener((m, from, reply) => {
  if (from.id !== chrome.runtime.id || !from.tab) return;
  const tab = from.tab.id, main = from.frameId === 0, top = (x) => chrome.tabs.sendMessage(tab, x, { frameId: 0 });
  if (m.ask) { top({ take: 1 }).then(reply, () => reply(null)); return true; }
  if (m.save && main) line = line.then(() => chrome.storage.session.set({ ['t' + tab]: m.save })).catch(() => {});
  if (m.up && !main) top({ up: m.up, frame: from.documentId }).catch(() => {});
  if (m.hands && !main) top({ hands: 1 }).catch(() => {});
  if (m.still && !main) top({ still: 1 }).catch(() => {});
  if (m.all && main) chrome.tabs.sendMessage(tab, { all: 1 }).catch(() => {});
  if (m.alive && main) { chrome.tabs.sendMessage(tab, { alive: 1 }, { documentId: m.alive }).then(() => reply(true), () => reply(false)); return true; }
});
chrome.tabs.onRemoved.addListener((id) => chrome.storage.session.remove('t' + id));
