// Gemensam logik för index.html (hemskärm) och spela.html (mobil).
// Kräver att vendor/mqtt.min.js är laddad före (global `mqtt`).
export const MAX_TIME = 30;
export const START_ZOOM = 14;

const BROKER = 'wss://broker.hivemq.com:8884/mqtt';
// ponytail: öppen gratis-broker utan inloggning; byt till egen backend om fusk eller driftstopp blir ett problem.
const topic = (room, id) => `julspel-gissa-kandisen-7q2x/${room}/${id}`;

export const newRoom = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(6)), b => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[b % 31]).join('');
export const validRoom = room => /^[A-Z2-9]{6}$/.test(room);

// Zoom vid t sekunder: START_ZOOM -> 1. Exponentiellt, så att utzoomningen känns jämn.
export const zoomAt = t => START_ZOOM ** (1 - Math.min(Math.max(t, 0), MAX_TIME) / MAX_TIME);

// Förskjutning (i % av bilden) som håller fokuspunkten f mitt i kulan, utan att bildens kant syns.
export const shiftAt = (f, zoom) =>
  Math.min(f * (zoom - 1), Math.max(-(100 - f) * (zoom - 1), 50 - f));

export const roundTime = (correct, t) =>
  correct ? Math.min(MAX_TIME, Math.round(t * 10) / 10) : MAX_TIME;
export const total = times => Math.round(times.reduce((a, b) => a + b, 0) * 10) / 10;
export const formatTime = s => s.toFixed(1).replace('.', ',') + ' s';

const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++)
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
    row = next;
  }
  return row[b.length];
}

// celeb.accept = alla godkända svar. Små stavfel godkänns: 1 per 5 tecken.
export function isCorrect(guess, celeb) {
  const g = normalize(guess);
  return g !== '' && [celeb.name, ...celeb.accept].map(normalize)
    .some(a => distance(g, a) <= Math.floor(a.length / 5));
}

// Data från brokern kan komma från vem som helst: släpp bara igenom rimliga värden.
export function parsePlayer(id, text, rounds) {
  try {
    const p = JSON.parse(text);
    if (typeof p.name !== 'string' || !p.name.trim() || !Array.isArray(p.times)) return null;
    if (p.times.length > rounds || !p.times.every(t => typeof t === 'number' && t >= 0 && t <= MAX_TIME)) return null;
    return { id, name: p.name.trim().slice(0, 20), times: p.times };
  } catch { return null; }
}

// Lägst snittid per bild först, så att listan är rättvis fast alla är på olika bilder.
// När alla är klara är det samma ordning som lägst totaltid. De som inte har börjat hamnar sist.
const average = p => p.times.length ? total(p.times) / p.times.length : Infinity;
export const rank = players => [...players].sort((a, b) => {
  const [x, y] = [average(a), average(b)];
  return (x === y ? 0 : x - y) || b.times.length - a.times.length || a.name.localeCompare(b.name, 'sv');
});

// Mobilen: publish({name, times}) skickar hela resultatet. onStatus(true/false) = uppkopplad.
// Skickas om vid återanslutning, så tappat wifi är ofarligt.
export function connectPlayer(room, id, onStatus) {
  let last = null;
  const client = mqtt.connect(BROKER);
  const send = () => last && client.connected && client.publish(topic(room, id), last, { retain: true, qos: 1 });
  client.on('connect', () => { onStatus(true); send(); });
  client.on('close', () => onStatus(false));
  return { publish(player) { last = JSON.stringify(player); send(); } };
}

// Hemskärmen: onPlayer({id, name, times}) för varje spelare, även de som spelat innan sidan öppnades.
export function watchRoom(room, rounds, onPlayer, onStatus) {
  const client = mqtt.connect(BROKER);
  client.on('connect', () => { onStatus(true); client.subscribe(topic(room, '+'), { qos: 1 }); });
  client.on('close', () => onStatus(false));
  client.on('message', (t, msg) => {
    const p = parsePlayer(t.split('/').pop(), msg.toString(), rounds);
    if (p) onPlayer(p);
  });
  return () => client.end();
}

// ---------- Tv-läget ----------

// Som Kahoot: rätt ger 1000 poäng direkt och 500 vid 30 sekunder, fel ger 0.
export const points = (correct, t) =>
  correct ? Math.round(1000 * (1 - Math.min(t, MAX_TIME) / MAX_TIME / 2)) : 0;

export const shuffle = list => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Bilderna i sparad ordning (lista med filnamn). Saknas den eller stämmer inte: vanlig ordning.
export function inOrder(images, files) {
  const list = Array.isArray(files) ? [...new Set(files)].map(f => images.find(c => c.file === f)) : [];
  return list.length === images.length && list.every(Boolean) ? list : images;
}

// Fyra namn i slumpad ordning. used = redan avslöjade svar, de går annars att räkna bort.
export function pickOptions(name, groups, used) {
  const others = groups.find(g => g.includes(name)).filter(n => n !== name && !used.includes(n));
  return shuffle([name, ...shuffle(others).slice(0, 3)]);
}

export function parseTvPlayer(id, text) {
  try {
    const p = JSON.parse(text);
    if (typeof p.name !== 'string' || !p.name.trim()) return null;
    const answered = Number.isInteger(p.choice) && p.choice >= 0 && p.choice <= 3 && typeof p.q === 'string';
    return { id, name: p.name.trim().slice(0, 20), q: answered ? p.q : null, choice: answered ? p.choice : null };
  } catch { return null; }
}

// Gemensamt för tv och mobil: prenumerera, och skicka om senaste läget efter ett avbrott.
function tvLink(sendTo, listenTo, onMessage, onStatus) {
  let last = null;
  const client = mqtt.connect(BROKER, { keepalive: 15, reconnectPeriod: 1000 });
  const send = () => last && client.connected && client.publish(sendTo, last, { retain: true, qos: 1 });
  client.on('connect', () => { onStatus(true); client.subscribe(listenTo, { qos: 1 }); send(); });
  client.on('close', () => onStatus(false));
  client.on('message', (t, msg) => onMessage(t.split('/').pop(), msg.toString()));
  return {
    publish(data) { last = JSON.stringify(data); send(); },
    reconnect: () => client.reconnect(),
    end: () => client.end(),
  };
}
export const hostTv = (room, onPlayer, onStatus) =>
  tvLink(topic(`tv-${room}`, 'state'), topic(`tv-${room}-p`, '+'), (id, text) => {
    const p = parseTvPlayer(id, text);
    if (p) onPlayer(p);
  }, onStatus);
export const joinTv = (room, id, onState, onStatus) =>
  tvLink(topic(`tv-${room}-p`, id), topic(`tv-${room}`, 'state'), (_, text) => {
    let state;
    try { state = JSON.parse(text); } catch { return; }
    if (state && typeof state.phase === 'string') onState(state);
  }, onStatus);

// Håll skärmen tänd. Saknas stödet gör det inget.
export function keepAwake() {
  const ask = () => { if (!document.hidden) navigator.wakeLock?.request('screen').catch(() => {}); };
  ask();
  document.addEventListener('visibilitychange', ask);
}

// ---------- Egna demobilder ----------
// Sparas bara i den här webbläsaren. De laddas aldrig upp.
const OWN_KEY = 'julspel:egna';

export function ownImages() {
  try {
    const list = JSON.parse(localStorage.getItem(OWN_KEY));
    return Array.isArray(list) && list.length ? list : null;
  } catch { return null; }
}

// "Faster Anna.jpg" godkänner "Faster Anna", "Faster" och "Anna".
export function ownImage(filename, file) {
  const name = filename.replace(/\.[^.]+$/, '').replace(/[_\s]+/g, ' ').trim().slice(0, 40) || 'Okänd';
  return { file, name, accept: name.split(' ').filter(word => word.length > 2), x: 50, y: 50 };
}

async function shrink(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1000 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.85);
}

// Knapp som lägger till upp till tre egna bilder, eller tar bort dem.
export function ownImagesButton() {
  const button = document.createElement('button');
  const input = document.createElement('input');
  button.type = 'button';
  button.className = 'tyst';
  input.type = 'file';
  input.accept = 'image/*';
  input.multiple = true;
  const label = () => { button.textContent = ownImages() ? `Egna demobilder (${ownImages().length})` : 'Egna demobilder'; };
  button.onclick = () => {
    if (!ownImages()) return input.click();
    if (confirm('Ta bort de egna demobilderna från den här webbläsaren?')) { localStorage.removeItem(OWN_KEY); label(); }
  };
  input.onchange = async () => {
    try {
      const files = [...input.files].slice(0, 3);
      if (!files.length) return;
      const list = await Promise.all(files.map(async f => ownImage(f.name, await shrink(f))));
      localStorage.setItem(OWN_KEY, JSON.stringify(list));
    } catch { alert('Bilderna kunde inte läsas. Prova med jpg eller png.'); }
    input.value = '';
    label();
  };
  label();
  return button;
}
