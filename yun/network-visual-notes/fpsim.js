/* 기말 프로젝트 내부 시뮬레이터 — yuuundj/network-final 앱의 실제 로직(app/*.py)을 그대로 옮겨, 고장·이벤트가 앱 안에서 어떻게 처리되는지 보여 준다 */
'use strict';
(function () {
const R = {   // app/rules.py
  STALE_DEFAULT: 30000, STALE: { vent: 90000, door: null }, TICK: 500,
  RANGES: { temperature: [-40, 85], humidity: [0, 100], co2: [0, 10000], count: [0, 1000], capacity: [0, 1000], power: [0, 20000], energy: [0, Infinity] },
  OVERHEAT: 30, CO2: 2500, OVERLOAD: 600, FALL: 2.5, DOOR_LONG: 120000, MERGE: 60000,
  ALERT: { env: 'overheat', co2: 'co2_high', power: 'overload', occupancy: 'over_capacity', door: 'door_open_long', imu: 'fall' },
  DEADLINE: 12000, RESEND: 5000, GRACE: 500, IDEM_TTL: 600000, IMU_SSE_GAP: 1000,
};
const PREFIX = 'inu/s346e';
const DEVS = [
  { id: 'env-01', type: 'env', room: 'r301', every: 5000, qos: 0, ic: '🌡' },
  { id: 'co2-01', type: 'co2', room: 'r301', every: 10000, qos: 0, ic: '🫁' },
  { id: 'power-01', type: 'power', room: 'r302', every: 2000, qos: 0, ic: '⚡' },
  { id: 'occupancy-01', type: 'occupancy', room: 'r302', every: 10000, qos: 0, ic: '👥' },
  { id: 'door-01', type: 'door', room: 'r301', every: 0, qos: 1, ic: '🚪' },
  { id: 'imu-01', type: 'imu', room: 'r303', every: 1000, qos: 0, ic: '📳' },
  { id: 'vent-01', type: 'vent', room: 'r303', every: 30000, qos: 1, ic: '🌀' },
];
const FAULTS = {
  drop: ['연결 끊김', 'DISCONNECT 없이 소켓을 끊는다 → 브로커가 LWT(offline) 발행', 40],
  silent: ['조용한 멈춤', '연결은 살아 있고 데이터만 멈춘다 → LWT 없음', 60],
  dup: ['중복 발행', '같은 메시지(같은 seq)를 두 번씩', 30],
  burst: ['폭주 ×10', '발행 주기 10배 빠르게', 20],
  malformed: ['깨진 메시지', '잘린 JSON · data 누락 · 범위 밖 · 문자열 값', 30],
  skew: ['시계 어긋남', 'ts 를 +3600초 어긋나게', 30],
  stuck: ['값 고착', '같은 값을 계속 (seq 는 증가)', 30],
  'topic-typo': ['토픽 오타', '토픽의 방 이름을 대문자로', 30],
  clash: ['client_id 충돌', '같은 client_id 로 다른 클라이언트가 접속해 서로 밀어냄', 30],
  spike: ['이상치', '경보 조건을 넘는 값 (문은 열린 채 유지)', 45],
  'no-ack': ['ack 없음', '[vent] 명령은 적용하지만 ack 를 안 보냄', 60],
  'slow-ack': ['늦은 ack', '[vent] ack 를 8초 늦게', 60],
};
const STAGES = [
  ['sim', 'sensor-sim', '기기가 발행'], ['broker', 'Mosquitto', '계정 + ACL 확인 후 전달'], ['on_message', 'on_message', 'paho 스레드 → call_soon_threadsafe → 큐'],
  ['parse', 'parse_topic', 'prefix/방/종류/기기[/꼬리]'], ['validate', 'validate_reading', '계약 4절 검사'], ['insert', 'insert_reading', '(device_id, seq) 기본 키'],
  ['touch', 'registry.touch', 'last_seen · 상태 재계산'], ['alerts', 'alerts.evaluate', '구간 시작/끝 판정'], ['sse', 'hub.publish', 'SSE 로 브라우저에'],
];
const fmtS = ms => (ms / 1000).toFixed(ms < 10000 ? 1 : 0) + 's';
const clk = t => { const s = Math.floor(t / 1000); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0') + '.' + Math.floor((t % 1000) / 100); };

function mountProjSim(host) {
  let S;
  const box = document.createElement('div'); box.className = 'ps'; host.appendChild(box);
  const rnd = rngFrom(20261206);
  const gauss = () => { let u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

  function reset() {
    S = { t: 0, speed: 3, play: true, sel: 'env-01', role: 'manager', key: 'k-1', keyN: 1, scen: null,
      log: [], trace: [], sse: [], pulse: {}, cnt: Object.fromEntries(STAGES.map(s => [s[0], [0, 0]])),
      dev: DEVS.map(d => ({ ...d, seq: 0, link: true, faults: {}, next: 300 + Math.floor(rnd() * 1500), last: null, state: d.type === 'door' ? 'closed' : d.type === 'vent' ? 'off' : null, seen: [], acks: [], clashAt: 0 })),
      app: {
        reg: {}, db: {}, ep: {}, door: {}, alerts: [], aN: 0, pend: {}, idem: {}, vent: {}, hist: [], imuSse: {}, stats: { received: 0, stored: 0, invalid: 0, duplicate: 0, ignored: 0, restarts: 0 },
      } };
    S.dev.forEach(d => { S.app.reg[d.id] = null; });
    S.dev.forEach(d => broker(d, { kind: 'status', topic: `${PREFIX}/${d.room}/${d.type}/${d.id}/status`, body: 'online', retain: true }));
  }
  const now = () => S.t;
  const D = id => S.dev.find(d => d.id === id);
  const active = (d, m) => d.faults[m] && d.faults[m].until > now();
  function log(fn, msg, cls) { S.log.unshift({ t: now(), fn, msg, cls: cls ? 'l-' + cls : '' }); if (S.log.length > 80) S.log.pop(); }
  function pulse(stage, bad) { S.cnt[stage][bad ? 1 : 0]++; S.pulse[stage] = { at: performance.now(), bad }; }

  /* ---------- sensor-sim (기기 쪽) ---------- */
  function sample(d) {
    const sp = active(d, 'spike');
    switch (d.type) {
      case 'env': { const t = +(24 + gauss() * 0.6).toFixed(2); return { temperature: sp ? +(Math.max(t + 10, 32) + rnd() * 2).toFixed(2) : t, humidity: +(45 + gauss() * 2).toFixed(1) }; }
      case 'co2': { const c = Math.round(820 + gauss() * 80); return { co2: sp ? Math.min(c + 2500, 9900) : c }; }
      case 'power': { const p = +(210 + gauss() * 25).toFixed(1); return { power: sp ? Math.max(p * 3, 900) : p, energy: +(1200 + now() / 3000).toFixed(1) }; }
      case 'occupancy': { const cap = 30, c = Math.max(0, Math.round(18 + gauss() * 3)); return { count: sp ? Math.min(Math.floor(cap * 1.6) + 1, 1000) : c, capacity: cap }; }
      case 'imu': { const n = 10, s = []; for (let i = 0; i < n; i++) s.push([+(gauss() * 0.05).toFixed(3), +(gauss() * 0.05).toFixed(3), +(1 + gauss() * 0.03).toFixed(3), +(gauss() * 2).toFixed(1), +(gauss() * 2).toFixed(1), +(gauss() * 2).toFixed(1)]);
        if (sp) s[4] = [1.9, 1.4, 2.2, 310, -120, 80]; return { hz: 50, fields: ['ax', 'ay', 'az', 'gx', 'gy', 'gz'], samples: s }; }
      case 'door': if (sp) { d.state = 'open'; return { state: 'open' }; } d.state = d.state === 'open' ? 'closed' : 'open'; return { state: d.state };
      case 'vent': return { state: d.state, power: d.state === 'on' ? +(85 * (1 + gauss() * 0.02)).toFixed(1) : 0.8, last_cmd: d.lastCmd || null };
    }
  }
  function breakMsg(d, msg) {   // device.py _break — 반드시 4절 검증에 걸린다
    const c = Math.floor(rnd() * 4);
    if (c === 0) return { raw: JSON.stringify(msg).slice(0, -7), why: '잘린 JSON' };
    const m = JSON.parse(JSON.stringify(msg));
    if (c === 1) { delete m.data; return { raw: JSON.stringify(m), why: 'data 필드 없음' }; }
    if (c === 2) { m.data = d.type === 'imu' ? { hz: 50, samples: [] } : d.type === 'door' ? { state: 'ajar' } : d.type === 'vent' ? { ...m.data, state: 'maybe', power: 99999 } : Object.fromEntries(Object.entries(m.data).map(([k, v]) => [k, typeof v === 'number' ? 99999 : v])); return { raw: JSON.stringify(m), why: '범위 · 허용값 밖' }; }
    m.data = Object.fromEntries(Object.keys(m.data).map(k => [k, 'N/A'])); return { raw: JSON.stringify(m), why: '숫자 자리에 문자열' };
  }
  function publishData(d) {
    if (active(d, 'silent')) return;
    let data = sample(d);
    if (active(d, 'stuck') && d.last) data = d.last;
    d.last = data; d.seq++;
    const msg = { device_id: d.id, type: d.type, room: d.room, seq: d.seq, ts: Math.round(now() + (active(d, 'skew') ? 3600000 : 0) + 1796500000000), data };
    let raw = JSON.stringify(msg), why = null;
    if (active(d, 'malformed')) ({ raw, why } = breakMsg(d, msg));
    const room = active(d, 'topic-typo') ? d.room.toUpperCase() : d.room;
    const m = { kind: 'data', topic: `${PREFIX}/${room}/${d.type}/${d.id}`, raw, why, seq: d.seq, dev: d.id };
    broker(d, m);
    if (active(d, 'dup')) broker(d, { ...m, dupCopy: true });
  }
  function devTick(d) {
    for (const [m, f] of Object.entries(d.faults)) if (f.until <= now()) { delete d.faults[m]; log('simctl', `${d.id} ${m} 해제`, 'mute'); if (m === 'drop') connect(d); }
    if (active(d, 'drop') && d.link) { d.link = false; log('sim', `${d.id} 소켓을 갑자기 끊음 (DISCONNECT 없음)`, 'bad'); setTimeout0(() => lwt(d), 800); }
    if (active(d, 'clash') && now() - d.clashAt > 3500) {   // 같은 client_id 가 번갈아 접속 → 밀려난 쪽의 LWT, 다시 접속하면 online
      d.clashAt = now(); d.clashFlip = !d.clashFlip;
      if (d.clashFlip) { log('broker', `${d.id} 같은 client_id 새 접속 → 기존 연결을 끊고 LWT 발행`, 'bad'); lwt(d); } else { log('broker', `${d.id} 원래 기기가 다시 접속 → status online`, ''); statusOnline(d); }
    }
    if (d.type === 'vent' && d.link) ventCommands(d);
    if (now() >= d.next) {
      if (d.link) publishData(d);
      let gap = d.type === 'door' ? (d.state === 'open' && !active(d, 'spike') ? 6000 + rnd() * 6000 : 25000 + rnd() * 25000) : d.every;
      if (active(d, 'burst')) gap /= 10;
      d.next = now() + gap;
    }
  }
  function lwt(d) { if (d.link && !active(d, 'clash')) return; broker(d, { kind: 'status', topic: `${PREFIX}/${d.room}/${d.type}/${d.id}/status`, body: 'offline', retain: true, lwt: true }); }
  function statusOnline(d) { broker(d, { kind: 'status', topic: `${PREFIX}/${d.room}/${d.type}/${d.id}/status`, body: 'online', retain: true }); }
  function connect(d) { d.link = true; log('sim', `${d.id} 다시 접속 → status online (retain)`, 'ok'); statusOnline(d); }
  const later = [];
  function setTimeout0(fn, ms) { later.push({ at: now() + ms, fn }); }
  function ventCommands(d) {
    while (d.inbox && d.inbox.length && d.inbox[0].at <= now()) {
      const c = d.inbox.shift();
      if (active(d, 'silent')) { log('sim', `${d.id} silent 중 — 명령 무시`, 'bad'); continue; }
      const dup = d.seen.includes(c.cmd_id);
      if (!dup) { d.seen.push(c.cmd_id); d.lastCmd = c.cmd_id; if (c.action !== d.state) { d.state = c.action; d.next = now(); log('sim', `${d.id} 상태 ${c.action} 로 바뀜 → 데이터로 즉시 보고`, 'ok'); } }
      else log('sim', `${d.id} 같은 cmd_id 재수신 → 상태는 그대로, duplicate=true ack`, '');
      if (active(d, 'no-ack')) { log('sim', `${d.id} no-ack 고장 — ack 를 보내지 않음`, 'bad'); continue; }
      const delay = active(d, 'slow-ack') ? 8000 : 50;
      setTimeout0(() => { if (d.link) broker(d, { kind: 'ack', topic: `${PREFIX}/${d.room}/vent/${d.id}/ack`, body: { cmd_id: c.cmd_id, result: 'ok', state: d.state, duplicate: dup } }); }, delay);
    }
  }

  /* ---------- 브로커 ---------- */
  function broker(d, m) {
    if (m.kind === 'data') pulse('sim', false);
    if (m.kind === 'data') pulse('broker', false);
    // bridge 계정 구독: prefix/+/+/+ · prefix/+/+/+/status · prefix/+/vent/+/ack → 앱의 on_message
    deliver(m, now());
  }

  /* ---------- 앱 (app/*.py) ---------- */
  function deliver(m, rec) {
    pulse('on_message', false);
    const tr = { t: rec, dev: m.dev || (m.topic.split('/')[4]), kind: m.kind, steps: [], topic: m.topic };
    // ingest.dispatch → topics.parse_topic
    const parts = m.topic.slice(PREFIX.length + 1).split('/');
    if (!m.topic.startsWith(PREFIX + '/')) { S.app.stats.ignored++; return; }
    const kind = parts.length === 3 ? 'data' : parts[3];
    const [room, type, did] = parts;
    tr.steps.push(['parse', true, `room=${room} · type=${type} · device=${did} · kind=${kind}`]); pulse('parse', false);
    if (kind === 'status') {
      const prev = S.app.reg[did] && S.app.reg[did].link;
      setLink(did, type, room, m.body, rec);
      tr.steps.push(['touch', true, `registry.set_link → link=${m.body}${m.lwt ? ' (LWT)' : ''}`]);
      if (prev !== m.body) log('ingest.handle_status', `${did} ${m.body}${m.lwt ? ' — 브로커가 대신 보낸 LWT' : ''}`, m.body === 'offline' ? 'bad' : 'ok');
      pushTrace(tr); return;
    }
    if (kind === 'ack') {
      tr.steps.push(['touch', true, `commands.handle_ack cmd_id=${m.body.cmd_id}`]);
      handleAck(did, m.body); pushTrace(tr); return;
    }
    // handle_reading
    S.app.stats.received++;
    const rg = S.app.reg[did]; if (rg) rg.last_activity = rec;        // registry.activity — 깨진 메시지여도 '살아 있음'
    let msg = null, why = m.why;
    try { msg = JSON.parse(m.raw); } catch (e) { why = why || 'JSON 아님'; }
    if (msg && !why) why = validate(type, msg);
    if (why) {
      S.app.stats.invalid++; tr.steps.push(['validate', false, `None — ${why}`]); pulse('validate', true);
      log('validate_reading', `${did} seq ${m.seq} 버림: ${why}${rg ? ' (activity 는 기록 → stale 오판 방지)' : ''}`, 'bad');
      dbc(did).invalid++; pushTrace(tr); return;
    }
    tr.steps.push(['validate', true, `통과 · seq=${msg.seq} ts=${msg.ts}`]); pulse('validate', false);
    const out = insertReading(did, msg, rec);
    if (out === 'dup') {
      S.app.stats.duplicate++; dbc(did).dup++; tr.steps.push(['insert', false, `dup — (${did}, ${msg.seq}) 이미 있음 → 경보 · SSE 건너뜀`]); pulse('insert', true);
      log('db.insert_reading', `${did} seq ${msg.seq} 중복 → INSERT OR IGNORE 0행`, 'warn'); pushTrace(tr); return;
    }
    if (out === 'restart') { S.app.stats.restarts++; log('db._restarted', `${did} seq ${msg.seq} 가 뒤로 갔는데 ts 는 앞으로 → 기기 재시작, 이전 기록을 archive 로`, 'warn'); }
    S.app.stats.stored++; tr.steps.push(['insert', true, out === 'restart' ? 'restart → 보관 후 저장' : 'new — 저장']); pulse('insert', false);
    const r = msg.room || room;
    if (room !== r) tr.steps.push(['touch', true, `토픽 방 ${room} ≠ payload room ${r} → payload 쪽 사용`]);
    touch(did, type, r, rec); tr.steps.push(['touch', true, `last_seen=${clk(rec)} · status=${S.app.reg[did].status}`]); pulse('touch', false);
    if (type === 'vent') noteVent(did, msg.data.state, rec);
    const ev = evaluate(did, type, r, msg.data, rec); tr.steps.push(['alerts', true, ev ? ev[1] : '조건 아님 / 해당 없음']); pulse('alerts', false);
    if (type === 'imu' && rec - (S.app.imuSse[did] || -1e9) < R.IMU_SSE_GAP) { tr.steps.push(['sse', false, 'imu — 1초에 한 번만 보냄 (줄여도 됨)']); pushTrace(tr); return; }
    if (type === 'imu') S.app.imuSse[did] = rec;
    sse('reading', `${did} seq ${msg.seq} ${short(type, msg.data)}`); tr.steps.push(['sse', true, 'event: reading']); pulse('sse', false);
    pushTrace(tr);
  }
  function pushTrace(tr) { S.trace.unshift(tr); if (S.trace.length > 120) S.trace.pop(); }
  const short = (type, d) => type === 'env' ? `${d.temperature}°C` : type === 'co2' ? `${d.co2}ppm` : type === 'power' ? `${d.power}W` : type === 'occupancy' ? `${d.count}/${d.capacity}명` : type === 'door' ? d.state : type === 'vent' ? d.state : type === 'imu' ? `${Math.max(...d.samples.map(r => Math.hypot(r[0], r[1], r[2]))).toFixed(2)}g` : '';
  function validate(kind, m) {   // validate.py
    if (typeof m !== 'object' || !m || !['device_id', 'seq', 'ts', 'data'].every(k => k in m)) return `필수 필드 없음 (${['device_id', 'seq', 'ts', 'data'].filter(k => !(m && k in m)).join(', ')})`;
    const d = m.data; if (typeof d !== 'object' || !d) return 'data 가 객체 아님';
    const num = v => typeof v === 'number' && isFinite(v);
    if (kind === 'door') return ['open', 'closed'].includes(d.state) ? null : `door state "${d.state}" 허용값 아님`;
    if (kind === 'vent' && !['on', 'off'].includes(d.state)) return `vent state "${d.state}" 허용값 아님`;
    if (kind === 'imu') { if (!Array.isArray(d.samples) || !d.samples.length) return 'imu samples 0개'; return null; }
    if (kind !== 'vent' && !Object.keys(d).length) return 'data 비어 있음';
    for (const [k, v] of Object.entries(d)) if (R.RANGES[k]) { if (!num(v)) return `${k} = "${v}" 숫자 아님`; if (v < R.RANGES[k][0] || v > R.RANGES[k][1]) return `${k} = ${v} 범위 밖`; }
    return null;
  }
  const dbc = did => S.app.db[did] || (S.app.db[did] = { rows: new Map(), dup: 0, invalid: 0, restart: 0, last: null, archived: 0 });
  function insertReading(did, msg, rec) {   // db.py insert_reading + _restarted
    const b = dbc(did); let out = 'new';
    if (b.last && msg.seq <= b.last[0]) {
      const old = b.rows.get(msg.seq);
      const restarted = old ? !(old.ts === msg.ts && old.data === JSON.stringify(msg.data)) : msg.ts > b.last[1];
      if (restarted) { b.archived += b.rows.size; b.rows.clear(); b.restart++; out = 'restart'; }
    }
    if (b.rows.has(msg.seq)) return 'dup';
    b.rows.set(msg.seq, { ts: msg.ts, rec, data: JSON.stringify(msg.data) });
    if (!b.last || msg.seq > b.last[0] || out === 'restart') b.last = [msg.seq, msg.ts];
    return out;
  }
  function regNew(did, type, room) { return { type, room, link: null, link_at: null, last_seen: null, last_activity: null, status: 'online', boot: now() }; }
  function register(did, type, room) { let g = S.app.reg[did]; if (!g) { g = S.app.reg[did] = regNew(did, type, room); log('registry.register', `${did} 처음 봄 → 기기 목록에 추가`, ''); } else if (room && g.room !== room) g.room = room; return g; }
  function touch(did, type, room, t) { const g = register(did, type, room); g.last_seen = t; g.last_activity = t; refresh(did, g, t); }
  function setLink(did, type, room, v, t) { const g = register(did, type, room); g.link = v; g.link_at = t; refresh(did, g, t); }
  function computeStatus(g, t) {   // devices.py compute_status
    if (g.link === 'offline') return 'offline';
    const lim = g.type in R.STALE ? R.STALE[g.type] : R.STALE_DEFAULT; if (lim == null) return 'online';
    const ref = Math.max(g.last_activity || 0, g.link === 'online' ? g.link_at : 0, g.boot);
    return t - ref > lim ? 'stale' : 'online';
  }
  function refresh(did, g, t) { const st = computeStatus(g, t); if (st !== g.status) { g.status = st; log('registry._refresh', `${did} 상태 → ${st}`, st === 'online' ? 'ok' : 'bad'); sse('status', `${did} → ${st}`); } }
  function episode(did, type) { const k = did + '|' + type; return S.app.ep[k] || (S.app.ep[k] = { did, type, active: false, last_end: null, start: null }); }
  function openEp(did, type, room, start, message) {   // alerts.py _open_episode
    const ep = episode(did, type); ep.active = true;
    if (ep.last_end != null && start - ep.last_end <= R.MERGE) { log('alerts._open_episode', `${did} ${type} — 끝난 지 ${fmtS(start - ep.last_end)} (60초 안) → 같은 구간, 경보 안 냄`, 'warn'); return ['merge', `같은 구간으로 이어 봄 (직전 끝 ${fmtS(start - ep.last_end)} 전)`]; }
    ep.start = start; const a = { id: 'a-' + (++S.app.aN), type, did, room, started_at: start, created_at: now(), message };
    S.app.alerts.unshift(a); log('db.insert_alert', `${a.id} ${type} ${did} — ${message}`, 'alert'); sse('alert', `${a.id} ${type} ${did}`); return ['new', `새 구간 → 경보 ${a.id}`];
  }
  function closeEp(did, type, t) { const ep = episode(did, type); if (ep.active) { ep.active = false; ep.last_end = t; log('alerts._close_episode', `${did} ${type} 구간 끝 (60초 병합 창 시작)`, ''); return true; } return false; }
  function cond(kind, d) {
    if (kind === 'env') return d.temperature >= R.OVERHEAT; if (kind === 'co2') return d.co2 >= R.CO2; if (kind === 'power') return d.power >= R.OVERLOAD;
    if (kind === 'occupancy') return d.count > d.capacity; if (kind === 'imu') return Math.max(...d.samples.map(r => Math.hypot(r[0], r[1], r[2]))) >= R.FALL; return false;
  }
  const describe = (k, d) => k === 'env' ? `온도 ${d.temperature}°C` : k === 'co2' ? `CO2 ${d.co2}ppm` : k === 'power' ? `전력 ${d.power}W` : k === 'occupancy' ? `재실 ${d.count}/${d.capacity}명` : k === 'imu' ? `충격 ${Math.max(...d.samples.map(r => Math.hypot(r[0], r[1], r[2]))).toFixed(2)}g` : '';
  function evaluate(did, kind, room, data, t) {   // alerts.py evaluate
    const type = R.ALERT[kind]; if (!type) return null;
    if (kind === 'door') {
      if (data.state === 'open') { if (!S.app.door[did]) { S.app.door[did] = { since: t, room, fired: false }; return ['open', 'door open → 120초 타이머 시작']; } return ['open', '이미 열림 — 첫 open 시각 유지']; }
      const o = S.app.door[did]; delete S.app.door[did];
      if (o && o.fired) { closeEp(did, 'door_open_long', t); return ['end', 'closed → 구간 끝']; }
      return o ? ['ok', `closed — ${fmtS(t - o.since)} 만에 닫혀 경보 없음`] : null;
    }
    if (cond(kind, data)) { if (!episode(did, type).active) return openEp(did, type, room, t, describe(kind, data)); return ['cont', '구간 진행 중 — 경보 또 안 냄']; }
    return closeEp(did, type, t) ? ['end', '조건 아님 → 구간 끝'] : null;
  }
  function checkDoors(t) {
    for (const [did, o] of Object.entries(S.app.door)) if (!o.fired && t - o.since >= R.DOOR_LONG) { o.fired = true; openEp(did, 'door_open_long', o.room, o.since + R.DOOR_LONG, `문 열림 ${Math.floor((t - o.since) / 1000)}초 지속`); }
  }
  function sse(ev, txt) { S.sse.unshift({ t: now(), ev, txt }); if (S.sse.length > 40) S.sse.pop(); }

  /* ---------- 제어 (commands.py) ---------- */
  function postCommand(action) {
    const A = S.app, key = S.key.trim();
    log('POST /devices/vent-01/commands', `${S.role} · action=${action}${key ? ' · Idempotency-Key ' + key : ''}`, '');
    if (S.role !== 'manager') { log('auth.require_manager', 'role = viewer → 403 (MQTT 로는 아무것도 안 나감)', 'bad'); A.hist.unshift({ t: now(), code: 403, txt: '403 manager role required' }); return; }
    for (const k of Object.keys(A.idem)) if (A.idem[k].exp < now()) delete A.idem[k];
    if (key && A.idem[key]) { const r = A.idem[key].rec; log('commands.send_command', `같은 키 ${key} → 재발행 없이 처음 결과(${r.cmd_id}) 그대로`, 'warn'); A.hist.unshift({ t: now(), code: 200, txt: r.done ? `200 ${r.cmd_id} ${r.result} (캐시)` : `${r.cmd_id} 진행 중인 결과를 함께 기다림` , cached: true }); return; }
    const rec = { cmd_id: 'c-' + Math.random().toString(16).slice(2, 8), action, sent: now(), resent: false, ackAt: null, stateAt: null, done: false, result: null, state: null };
    A.pend[rec.cmd_id] = rec; if (key) A.idem[key] = { exp: now() + R.IDEM_TTL, rec };
    pubCmd(rec, false);
  }
  function pubCmd(rec, again) {
    const d = D('vent-01');
    log('bridge.publish_command', `${again ? '[재발행] ' : ''}${PREFIX}/${d.room}/vent/vent-01/cmd {cmd_id:${rec.cmd_id}, action:${rec.action}} QoS 1`, again ? 'warn' : '');
    if (d.link) { (d.inbox || (d.inbox = [])).push({ cmd_id: rec.cmd_id, action: rec.action, at: now() + 30 }); }
    else log('broker', 'vent-01 연결이 없음 → clean session 이라 명령이 보관되지 않고 사라짐', 'bad');
  }
  function handleAck(did, ack) {
    const rec = S.app.pend[ack.cmd_id];
    if (!rec || rec.done) { log('commands.handle_ack', `짝 없는 ack ${ack.cmd_id} (늦었거나 이미 끝남) → 무시`, 'mute'); return; }
    rec.ackAt = now(); rec.ack = ack; log('commands.handle_ack', `ack ${ack.cmd_id} result=${ack.result} state=${ack.state}${ack.duplicate ? ' (duplicate)' : ''}`, 'ok');
  }
  function noteVent(did, state, t) {
    S.app.vent[did] = state;
    for (const rec of Object.values(S.app.pend)) if (!rec.done && t > rec.sent && state === rec.action && rec.stateAt == null) { rec.stateAt = t; log('commands.note_vent_state', `${rec.cmd_id}: 데이터 state=${state} 확인 → ack 를 0.5초 더 기다림`, ''); }
  }
  function cmdTick() {
    for (const rec of Object.values(S.app.pend)) {
      if (rec.done) continue; const el = now() - rec.sent;
      const finish = (result, state, why) => { rec.done = true; rec.result = result; rec.state = state; rec.el = el; delete S.app.pend[rec.cmd_id]; S.app.hist.unshift({ t: now(), code: 200, txt: `200 ${rec.cmd_id} ${result} state=${state} (${fmtS(el)})`, rec }); log('commands.wait_result', `${rec.cmd_id} → ${result} (${fmtS(el)}) — ${why}`, result === 'failed' ? 'bad' : 'ok'); };
      if (rec.ackAt != null) { finish(rec.ack.result === 'ok' ? 'acked' : 'failed', rec.ack.state, 'ack 도착'); continue; }
      if (rec.stateAt != null && now() - rec.stateAt >= R.GRACE) { finish('state_confirmed', rec.action, 'ack 없이 데이터 state 로 확인'); continue; }
      if (el >= R.DEADLINE) { finish('failed', S.app.vent['vent-01'] || null, '12초까지 ack 도 state 도 없음'); continue; }
      if (!rec.resent && el >= R.RESEND) { rec.resent = true; pubCmd(rec, true); }
    }
  }

  /* ---------- 시나리오 ---------- */
  const SCEN = {
    silent: ['silent → stale', [[0, 'co2-01', 'silent', 70]], 'co2-01 은 연결은 살아 있고 데이터만 멈춘다. LWT 가 없으니 offline 이 아니라, 마지막 데이터 후 30초가 지나 stale_watcher(0.5초 주기)가 stale 로 바꾼다. 기기 카드의 막대가 30초를 넘는 순간을 보자.'],
    drop: ['drop → offline → online', [[0, 'power-01', 'drop', 25]], '소켓이 갑자기 끊기면 브로커가 기기 대신 LWT(…/status = offline)를 보낸다 → handle_status → set_link → offline. 해제되면 기기가 다시 접속하며 status online 을 보내고 복귀한다.'],
    dup: ['dup → 중복 제거', [[0, 'env-01', 'dup', 25]], '같은 seq 가 두 번 온다. 두 번째는 insert_reading 의 INSERT OR IGNORE 가 0행 → "dup" → 경보 · SSE 도 건너뛴다. 파이프라인에서 insert_reading 이 빨간 칸으로 깜빡인다.'],
    malformed: ['malformed → 검증에서 버림', [[0, 'all', 'malformed', 25]], '모든 기기가 깨진 메시지를 섞어 보낸다. validate_reading 이 None 을 돌려 저장 · 경보 · SSE 에 들어가지 않는다. 대신 registry.activity 가 "무언가 왔다" 는 기록은 남겨, 깨진 메시지만 오는 동안 stale 로 오판하지 않는다.'],
    spike: ['spike → 경보 1건', [[0, 'env-01', 'spike', 25], [0, 'imu-01', 'spike', 6]], '조건을 만족하는 메시지가 와서 구간이 시작되면 경보 1건. 구간이 이어지는 동안은 경보를 또 내지 않는다. 끝난 뒤 60초 안에 다시 넘으면(merge 시나리오) 같은 구간이다.'],
    merge: ['spike 두 번 → 60초 병합', [[0, 'power-01', 'spike', 12], [40000, 'power-01', 'spike', 12], [130000, 'power-01', 'spike', 10]], '12초 이상치 → 28초 쉼 → 다시 12초: 끝난 지 60초 안이라 같은 구간(경보 없음). 그다음은 끝난 지 60초가 넘어 새 구간 → 경보 1건 더.'],
    door: ['문 열림 120초', [[0, 'door-01', 'spike', 150]], 'door 는 메시지가 아니라 시간으로 판정한다. open 이 오면 타이머 시작 → closed 없이 120초가 지나면 door_watcher 가 경보 (구간 시작 = open + 120초). 속도를 ×10 으로 올려 보자.'],
    noack: ['ack 없음 → state_confirmed', [[0, 'vent-01', 'no-ack', 40], [500, 'CMD', 'on']], '환기장치는 명령을 적용하지만 ack 를 안 보낸다. 상태가 바뀌어 데이터(state=on)를 바로 보내므로 note_vent_state 가 확인 → 0.5초 ack 유예 후 state_confirmed.'],
    slowack: ['ack 8초 늦음', [[0, 'vent-01', 'slow-ack', 40], [500, 'CMD', 'off']], 'ack 는 8초 뒤에 온다. 그 전에 데이터 state 가 먼저 와서 state_confirmed 로 바로 응답하고, 늦은 ack 는 짝이 없어 무시된다 (cmd_id 는 1개, 상태 변화도 1번).'],
    ventdown: ['vent 끊김 중 명령 → failed', [[0, 'vent-01', 'drop', 30], [1500, 'CMD', 'on']], '연결이 끊긴 기기에 보낸 명령은 사라진다. 5초에 같은 cmd_id 로 한 번 더 보내도 소용없고, 12초에 failed 로 응답한다 (15초 안).'],
    idem: ['같은 Idempotency-Key 두 번', [[0, 'CMD', 'on'], [1500, 'CMD', 'on']], '같은 키로 다시 요청하면 send_command 가 처음 결과를 그대로 돌려준다. bridge.publish_command 로그가 한 번만 찍히는지 보자.'],
    restart: ['시뮬레이터 재시작', [[25000, 'RESTART', '']], '25초 뒤 모든 기기의 seq 가 1부터 다시 시작한다. (device_id, seq) 가 이전 기록과 겹치지만 ts 는 더 늦으므로 _restarted 가 "재시작" 으로 보고 이전 기록을 보관함으로 옮긴 뒤 새 데이터를 계속 저장한다.'],
  };
  function runScen(k) {
    const sc = SCEN[k]; if (!sc) return; S.scen = { k, start: now(), steps: sc[1].map(s => ({ at: now() + s[0], s, done: false })) };
    log('scenario', `▶ ${sc[0]}`, 'alert');
  }
  function scenTick() {
    if (!S.scen) return;
    for (const st of S.scen.steps) if (!st.done && now() >= st.at) {
      st.done = true; const [, target, mode, p] = st.s;
      if (target === 'CMD') { if (S.scen.k === 'idem') S.key = 'k-same'; else S.key = 'k-' + (++S.keyN); S.role = 'manager'; postCommand(mode); }
      else if (target === 'RESTART') { S.dev.forEach(d => { d.seq = 0; d.next = now() + 300 + rnd() * 2000; }); log('docker compose restart sim', '모든 기기 seq 를 0 에서 다시', 'warn'); }
      else inject(target, mode, p);
    }
  }
  function inject(target, mode, secs) {
    const list = target === 'all' ? S.dev : [D(target)];
    for (const d of list) { if (FAULTS[mode][1].startsWith('[vent]') && d.type !== 'vent') continue; d.faults[mode] = { until: now() + (secs || FAULTS[mode][2]) * 1000 }; if (mode === 'clash') d.clashAt = 0; }
    log('simctl fault', `${target} ${mode} -d ${secs || FAULTS[mode][2]}`, 'warn');
  }

  /* ---------- 루프 ---------- */
  let lastReal = performance.now(), lastDraw = 0, lastTick = 0;
  function frame(tReal) {
    if (!box.isConnected) return;
    const dt = Math.min(250, tReal - lastReal); lastReal = tReal;
    const vis = box.getBoundingClientRect(); const onScreen = vis.bottom > 0 && vis.top < innerHeight;
    if (S.play && onScreen && !document.hidden) advance(dt * S.speed);
    if (tReal - lastDraw > 120) { lastDraw = tReal; if (onScreen) draw(); }
    requestAnimationFrame(frame);
  }
  function advance(ms) {
    const end = S.t + ms;
    while (S.t < end) {
      const step = Math.min(100, end - S.t); S.t += step;
      for (let i = later.length - 1; i >= 0; i--) if (later[i].at <= S.t) { const f = later.splice(i, 1)[0]; f.fn(); }
      scenTick(); S.dev.forEach(devTick); cmdTick();
      if (S.t - lastTick >= R.TICK) { lastTick = S.t; for (const [did, g] of Object.entries(S.app.reg)) if (g) refresh(did, g, S.t); checkDoors(S.t); }
    }
  }

  /* ---------- 그리기 ---------- */
  function badge(st) { return `<span class="ps-st ${st}">${st}</span>`; }
  function draw() {
    const A = S.app, sel = S.sel;
    const head = `<div class="ps-ctl"><button class="btn sm pri" data-play>${S.play ? '❚❚ 멈춤' : '▶ 재생'}</button>${[1, 3, 10, 30].map(v => `<button class="btn sm ${S.speed === v ? 'pri' : ''}" data-spd="${v}">×${v}</button>`).join('')}<span class="ps-clock mono">t = ${clk(S.t)}</span>
<select data-scen><option value="">시나리오 고르기…</option>${Object.entries(SCEN).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join('')}</select><button class="btn sm" data-reset>처음부터</button></div>`
      + (S.scen ? `<div class="ps-scen"><b>${SCEN[S.scen.k][0]}</b> — ${SCEN[S.scen.k][2]}</div>` : '');
    const cards = S.dev.map(d => {
      const g = A.reg[d.id] || {}, lim = d.type in R.STALE ? R.STALE[d.type] : R.STALE_DEFAULT;
      const ref = Math.max(g.last_activity || 0, g.link === 'online' ? g.link_at || 0 : 0, g.boot || 0), since = S.t - ref;
      const fs = Object.entries(d.faults).filter(([, f]) => f.until > S.t);
      const lastData = (() => { const b = A.db[d.id]; if (!b || !b.rows.size) return '—'; const r = [...b.rows.values()].pop(); return short(d.type, JSON.parse(r.data)); })();
      return `<div class="ps-card ${sel === d.id ? 'sel' : ''}" data-sel="${d.id}"><div class="ps-ch"><b>${d.ic} ${d.id}</b>${badge(g.status || 'online')}</div>
<div class="ps-val mono">${lastData}</div><div class="ps-sub">${d.room} · ${d.link ? '연결됨' : '<b class="bad">소켓 끊김</b>'}${d.type === 'vent' ? ` · 실제 ${d.state}` : ''}</div>
${lim ? `<div class="ps-bar" title="마지막 데이터(또는 activity) 후 경과 / stale 기준"><i style="width:${Math.min(100, since / lim * 100)}%" class="${since > lim ? 'over' : ''}"></i><span>${fmtS(since)} / ${lim / 1000}s</span></div>` : '<div class="ps-bar none"><span>door 는 stale 판정 안 함</span></div>'}
<div class="ps-fs">${fs.map(([m, f]) => `<span>${m} ${Math.ceil((f.until - S.t) / 1000)}s</span>`).join('')}</div></div>`;
    }).join('');
    const dsel = D(sel);
    const inj = `<div class="ps-inj"><span>📍 <b>${sel}</b> 에 고장 넣기</span>${Object.entries(FAULTS).filter(([m]) => !(['no-ack', 'slow-ack'].includes(m) && dsel.type !== 'vent')).map(([m, f]) => `<button class="btn sm" data-f="${m}" title="${esc(f[1])}">${m}</button>`).join('')}<button class="btn sm" data-clear>해제</button><button class="btn sm" data-all="malformed" title="모든 기기">all malformed</button></div>`;
    const now2 = performance.now();
    const pipe = `<div class="ps-pipe">${STAGES.map(([k, n, s], i) => { const p = S.pulse[k], on = p && now2 - p.at < 350; return `<div class="ps-stg ${on ? (p.bad ? 'flashbad' : 'flash') : ''}"><b>${n}</b><small>${s}</small><span class="mono">${S.cnt[k][0]}${S.cnt[k][1] ? ` <em>✗${S.cnt[k][1]}</em>` : ''}</span></div>${i < STAGES.length - 1 ? '<i class="ps-arr">→</i>' : ''}`; }).join('')}</div>`;
    const tr = S.trace.filter(x => x.dev === sel).slice(0, 4);
    const trace = `<div class="ps-tr"><div class="ps-h">🔎 ${sel} 의 최근 메시지가 지나간 길</div>${tr.map(x => `<div class="ps-tri"><span class="mono cm">${clk(x.t)} ${x.kind}</span>${x.steps.map(([st, ok, txt]) => `<span class="ps-step ${ok ? '' : 'no'}"><b>${STAGES.find(s => s[0] === st)[1]}</b> ${esc(txt)}</span>`).join('<i>›</i>')}</div>`).join('') || '<p class="cm">아직 메시지가 없다.</p>'}</div>`;
    const regT = `<div class="ps-pan"><div class="ps-h">registry (devices.py)</div><table class="ps-t"><tr><th>기기</th><th>link</th><th>last_seen</th><th>activity</th><th>status</th></tr>${S.dev.map(d => { const g = A.reg[d.id] || {}; return `<tr class="${d.id === sel ? 'sel' : ''}"><td>${d.id}</td><td>${g.link || '—'}</td><td>${g.last_seen != null ? fmtS(S.t - g.last_seen) + ' 전' : 'null'}</td><td>${g.last_activity != null ? fmtS(S.t - g.last_activity) + ' 전' : '—'}</td><td>${badge(g.status || 'online')}</td></tr>`; }).join('')}</table></div>`;
    const dbT = `<div class="ps-pan"><div class="ps-h">SQLite readings (db.py)</div><table class="ps-t"><tr><th>기기</th><th>저장</th><th>중복</th><th>버림</th><th>마지막 seq</th><th>재시작</th></tr>${S.dev.map(d => { const b = A.db[d.id] || { rows: new Map(), dup: 0, invalid: 0, restart: 0, last: null }; return `<tr class="${d.id === sel ? 'sel' : ''}"><td>${d.id}</td><td>${b.rows.size}</td><td>${b.dup || ''}</td><td>${b.invalid || ''}</td><td>${b.last ? b.last[0] : '—'}</td><td>${b.restart ? b.restart + '회' : ''}</td></tr>`; }).join('')}</table><p class="ps-stat mono">received ${A.stats.received} · stored ${A.stats.stored} · invalid ${A.stats.invalid} · duplicate ${A.stats.duplicate} · restarts ${A.stats.restarts}</p></div>`;
    const eps = Object.values(A.ep).filter(e => e.active || (e.last_end != null && S.t - e.last_end < R.MERGE + 15000));
    const doors = Object.entries(A.door);
    const alT = `<div class="ps-pan"><div class="ps-h">경보 엔진 (alerts.py)</div>${eps.map(e => `<div class="ps-ep"><b>${e.did}</b> ${e.type} ${e.active ? '<span class="ps-st stale">구간 진행 중</span>' : `<span class="ps-st online">끝남</span><div class="ps-bar mini"><i style="width:${Math.min(100, (S.t - e.last_end) / R.MERGE * 100)}%" class="${S.t - e.last_end > R.MERGE ? 'over' : ''}"></i><span>병합 창 ${fmtS(Math.max(0, R.MERGE - (S.t - e.last_end)))} 남음</span></div>`}</div>`).join('')}
${doors.map(([did, o]) => `<div class="ps-ep"><b>${did}</b> 열림 타이머 <div class="ps-bar mini"><i style="width:${Math.min(100, (S.t - o.since) / R.DOOR_LONG * 100)}%" class="${o.fired ? 'over' : ''}"></i><span>${fmtS(S.t - o.since)} / 120s${o.fired ? ' — 경보 냄' : ''}</span></div></div>`).join('')}
${eps.length || doors.length ? '' : '<p class="cm" style="margin:0">진행 중인 구간 없음</p>'}
<div class="ps-h" style="margin-top:8px">/alerts (${A.alerts.length})</div>${A.alerts.slice(0, 5).map(a => `<div class="ps-al"><b class="mono">${a.id}</b> ${a.type} · ${a.did} · <span class="cm">시작 ${clk(a.started_at)}</span><br><span class="cm">${esc(a.message)}</span></div>`).join('') || '<p class="cm" style="margin:0">아직 없음</p>'}</div>`;
    const pend = Object.values(A.pend);
    const cmdT = `<div class="ps-pan"><div class="ps-h">환기장치 제어 (commands.py)</div><div class="ps-cmd"><div class="abseg">${['viewer', 'manager'].map(r => `<button class="btn sm ${S.role === r ? 'pri' : ''}" data-role="${r}">${r}</button>`).join('')}</div>
<label>Idempotency-Key <input class="ps-key mono" data-key value="${esc(S.key)}"></label><button class="btn sm" data-newkey>새 키</button><button class="btn sm pri" data-cmd="on">on</button><button class="btn sm pri" data-cmd="off">off</button></div>
${pend.map(r => { const el = S.t - r.sent; return `<div class="ps-tl"><span class="mono">${r.cmd_id} ${r.action}</span><div class="ps-tlb"><i style="width:${Math.min(100, el / 15000 * 100)}%"></i><u style="left:${5 / 15 * 100}%">5s 재발행</u><u style="left:${12 / 15 * 100}%">12s 마감</u><u style="left:99%">15s</u></div><span class="cm">${fmtS(el)} · ack ${r.ackAt != null ? '✓' : '…'} · state ${r.stateAt != null ? '✓' : '…'}${r.resent ? ' · 재발행함' : ''}</span></div>`; }).join('')}
${A.hist.slice(0, 4).map(h => `<div class="ps-res ${h.code === 403 ? 'bad' : h.txt.includes('failed') ? 'bad' : 'ok'}">${esc(h.txt)}</div>`).join('') || '<p class="cm" style="margin:4px 0 0">manager 로 on/off 를 눌러 보자. viewer 로 누르면 403.</p>'}</div>`;
    const sseT = `<div class="ps-pan"><div class="ps-h">SSE /events (sse.py)</div><div class="ps-sse mono">${S.sse.slice(0, 9).map(e => `<div class="ev-${e.ev}"><span class="cm">${clk(e.t)}</span> event: <b>${e.ev}</b> ${esc(e.txt)}</div>`).join('')}</div></div>`;
    const logT = `<div class="ps-pan wide"><div class="ps-h">함수 호출 기록 — 앱 안에서 일어난 일</div><div class="ps-log">${S.log.slice(0, 16).map(l => `<div class="${l.cls}"><span class="mono cm">${clk(l.t)}</span> <b class="mono">${esc(l.fn)}</b> ${esc(l.msg)}</div>`).join('')}</div></div>`;
    const focus = document.activeElement && box.contains(document.activeElement) && document.activeElement.matches('input') ? document.activeElement : null;
    const keyCaret = focus ? focus.selectionStart : null;
    box.innerHTML = head + `<div class="ps-cards">${cards}</div>` + inj + pipe + trace + `<div class="ps-grid">${regT}${dbT}${alT}${cmdT}${sseT}${logT}</div>`;
    if (focus) { const k = box.querySelector('[data-key]'); if (k) { k.focus(); try { k.setSelectionRange(keyCaret, keyCaret); } catch (e) { /* ignore */ } } }
  }
  box.addEventListener('click', e => {
    const b = e.target.closest('button, .ps-card'); if (!b) return;
    if (b.dataset.play != null) S.play = !S.play;
    else if (b.dataset.spd) S.speed = +b.dataset.spd;
    else if (b.dataset.reset != null) { later.length = 0; reset(); }
    else if (b.dataset.sel) S.sel = b.dataset.sel;
    else if (b.dataset.f) inject(S.sel, b.dataset.f);
    else if (b.dataset.all) inject('all', b.dataset.all);
    else if (b.dataset.clear != null) { const d = D(S.sel); for (const m of Object.keys(d.faults)) d.faults[m].until = S.t; }
    else if (b.dataset.role) S.role = b.dataset.role;
    else if (b.dataset.newkey != null) S.key = 'k-' + (++S.keyN);
    else if (b.dataset.cmd) postCommand(b.dataset.cmd);
    draw();
  });
  box.addEventListener('change', e => { if (e.target.matches('[data-scen]') && e.target.value) { const k = e.target.value; later.length = 0; reset(); S.sel = SCEN[k][1].find(s => D(s[1])) ? SCEN[k][1].find(s => D(s[1]))[1] : 'vent-01'; runScen(k); draw(); } });
  box.addEventListener('input', e => { if (e.target.matches('[data-key]')) S.key = e.target.value; });
  reset(); draw(); requestAnimationFrame(frame);
}
window.mountProjSim = mountProjSim;
})();
