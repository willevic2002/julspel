import test from 'node:test';
import assert from 'node:assert/strict';
import { isCorrect, zoomAt, roundTime, shiftAt, total, rank, parsePlayer, points, pickOptions, parseTvPlayer, ownImage, newRoom, validRoom, shuffle, inOrder } from './game.js';
const z = { name: 'Zlatan Ibrahimović', accept: ['Zlatan', 'Ibrahimović'] };
test('rättning', () => {
  for (const g of ['zlatan', 'Zlatan Ibrahimovic', 'ibrahimovich', ' ZLATAN ']) assert.ok(isCorrect(g, z), g);
  for (const g of ['', '  ', '?', 'Ronaldo', 'z']) assert.ok(!isCorrect(g, z), g);
});
test('tid och zoom', () => {
  assert.equal(zoomAt(0), 14); assert.equal(zoomAt(30), 1); assert.equal(zoomAt(99), 1);
  assert.equal(roundTime(true, 7.26), 7.3); assert.equal(roundTime(false, 7.26), 30);
  assert.equal(total([0.1, 0.2]), 0.3);
});
test('ranking', () => {
  const r = rank([{ name: 'Ej börjat', times: [] }, { name: 'B', times: [9, 9, 9] }, { name: 'C', times: [2, 3] }, { name: 'A', times: [] }]);
  assert.deepEqual(r.map(p => p.name), ['C', 'B', 'A', 'Ej börjat']);
});
test('skräpdata stoppas', () => {
  for (const s of ['x', 'null', '{}', '{"name":"A","times":[-5]}', '{"name":"A","times":[1,1,1]}'])
    assert.equal(parsePlayer('i', s, 2), null, s);
  assert.equal(parsePlayer('i', '{"name":" A ","times":[1]}', 2).name, 'A');
});
test('rumskod', () => assert.ok(validRoom(newRoom())));
test('alla kändisar: bild finns, svar godkänns och krockar inte', async () => {
  const { existsSync } = await import('node:fs');
  const { CELEBS, DEMO } = await import('./data.js');
  assert.equal(CELEBS.length, 18);
  const all = [...CELEBS, ...DEMO]; // demon får inte avslöja någon i spelet
  for (const c of all) {
    assert.ok(existsSync(new URL(c.file, import.meta.url)), c.file);
    assert.ok(c.author && c.license && c.source.startsWith('https://'), c.name);
    for (const s of [c.name, ...c.accept]) for (const o of all)
      assert.equal(isCorrect(s, o), o === c, `${s} / ${o.name}`);
  }
});
test('fokus hålls i mitten utan glipor', () => {
  for (const f of [9, 30, 50, 67]) {
    assert.equal(f + shiftAt(f, 14), 50);
    assert.ok(Math.abs(shiftAt(f, 1)) === 0);
    for (let z = 1; z <= 14; z += 0.1) {
      const left = f - f * z + shiftAt(f, z);
      assert.ok(left <= 1e-9 && left + 100 * z >= 100 - 1e-9, `${f} ${z}`);
    }
  }
});
test('tv: poäng', () => {
  assert.equal(points(true, 0), 1000); assert.equal(points(true, 15), 750);
  assert.equal(points(true, 30), 500); assert.equal(points(false, 1), 0);
});
test('tv: fyra olika alternativ med rätt svar, även sist i spelet', async () => {
  const { CELEBS, GROUPS } = await import('./data.js');
  CELEBS.forEach((c, i) => {
    assert.equal(GROUPS.filter(g => g.includes(c.name)).length, 1, c.name);
    const used = CELEBS.slice(0, i).map(o => o.name);
    const o = pickOptions(c.name, GROUPS, used);
    assert.equal(new Set(o).size, 4, c.name);
    assert.ok(o.includes(c.name) && !o.some(n => used.includes(n)));
  });
});
test('tv: skräpsvar stoppas', () => {
  assert.equal(parseTvPlayer('i', 'x'), null);
  assert.equal(parseTvPlayer('i', '{"name":" "}'), null);
  assert.equal(parseTvPlayer('i', '{"name":"A","q":"1","choice":7}').choice, null);
  assert.deepEqual(parseTvPlayer('i', '{"name":"A","q":"1","choice":0}'), { id: 'i', name: 'A', q: '1', choice: 0 });
});
test('egna demobilder: namnet kommer från filnamnet', () => {
  const m = ownImage('Faster Anna.jpg', 'data:');
  assert.equal(m.name, 'Faster Anna');
  for (const s of ["anna", "faster", 'Faster Anna']) assert.ok(isCorrect(s, m), s);
  assert.ok(!isCorrect('Farbror Olle', m));
});
test('slumpad ordning går att spara och läsa tillbaka', async () => {
  const { CELEBS, GROUPS } = await import('./data.js');
  const order = shuffle(CELEBS);
  assert.deepEqual(inOrder(CELEBS, JSON.parse(JSON.stringify(order.map(c => c.file)))), order);
  for (const bad of [undefined, 'x', [], [CELEBS[0].file], CELEBS.map(() => CELEBS[0].file), CELEBS.map(() => 'x')])
    assert.equal(inOrder(CELEBS, bad), CELEBS);
  // Fyra alternativ även om bilden råkar komma sist
  for (const c of CELEBS)
    assert.equal(pickOptions(c.name, GROUPS, CELEBS.filter(o => o !== c).map(o => o.name)).length, 4, c.name);
});
