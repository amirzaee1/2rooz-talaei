'use strict';
const $ = (id) => document.getElementById(id);
const fa = (n) => n.toLocaleString('fa-IR');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (tag, props, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children); // strings become text nodes, never HTML
  return node;
};

// ---------- what this phone remembers ----------
const KEY = 'sarbalayi';
let me = { first: '', last: '', step: 'name', stuck: -1, helped: [] };
try { me = { ...me, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* private mode or first visit */ }
const keep = (change) => {
  Object.assign(me, change);
  try { localStorage.setItem(KEY, JSON.stringify(me)); } catch { /* the page still works, it only forgets */ }
};

let state = { count: 0, last: [], top: [], talk: [], talkCount: 0, waiting: [], liked: [], chips: [], board: { from: '', to: '', left: 0 }, sources: [], stuck: [], tips: [], sourceNames: [], stuckList: [], goal: 5000, badges: [], films: [], prize: { day: '', open: false }, me: null };
// on GitHub Pages the small answers come from our server; anywhere else from the same address
const API = location.hostname === '2rooz-talaei.hooshmand-agent.net' ? 'https://2rooz-api.hooshmand-agent.net' : '';
async function call(path, body, wait = 20000) {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), wait);
  try {
    // plain text from the other address: no extra permission request before every call
    const res = await fetch(API + '/api/' + path, body
      ? { method: 'POST', headers: { 'Content-Type': API ? 'text/plain' : 'application/json' }, body: JSON.stringify(body), credentials: 'include', signal: abort.signal }
      : { cache: 'no-store', credentials: 'include', signal: abort.signal });
    const out = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(out.error || 'نشد. یه بار دیگه بزن.'), { ours: true, status: res.status });
    return out;
  } finally { clearTimeout(timer); }
}
// for requests that may safely be repeated: a lost one is sent again
async function sure(path, body, wait, times) {
  for (let i = 1; ; i++) {
    try { return await call(path, body, wait); } catch (e) { if (e.ours || i === times) throw e; }
  }
}
const why = (e) => (e.ours ? e.message : 'ارتباط قطع شد. یه بار دیگه بزن.');

// ---------- moving from step to step ----------
let step = '';
history.scrollRestoration = 'manual'; // every page goes back to its own place, see show()
const mark = () => history.replaceState({ ...history.state, y: scrollY }, ''); // where this page was left
let stop = () => {}; // stops the drawing of the step before
const complain = (text) => { for (const p of $(step).querySelectorAll('.error')) p.textContent = text; };

function backdrop(name) {
  document.body.dataset.photo = name || '';
  document.body.dataset.tone = name === 'hands' || ['stuck', 'wall', 'film', 'card', 'tell', 'bill', 'prize'].includes(step) ? 'dark' : 'light';
  const [a, b] = $('bg').children;
  const next = a.classList.contains('on') ? b : a;
  if (!name) { a.className = b.className = ''; return; }
  if ((next === a ? b : a).classList.contains(name)) return;
  next.className = name + ' on';
  (next === a ? b : a).classList.remove('on');
}

function show(id, remember = true, y = 0) {
  if (step === id) return;
  if (remember && step) mark();
  stop();
  stop = () => {};
  document.querySelector('.confetti')?.remove();
  for (const v of document.querySelectorAll('.film video')) v.pause();
  $('gift').hidden = $('badges').hidden = true;
  for (const s of document.querySelectorAll('main > section')) s.hidden = s.id !== id;
  const n = history.state?.n || 0;
  if (remember) history[step ? 'pushState' : 'replaceState']({ step: id, n: step ? n + 1 : n }, '');
  step = id;
  document.body.dataset.step = id;
  backdrop($(id).dataset.bg);
  for (const n of document.querySelectorAll('.me')) n.textContent = me.first;
  complain('');
  enter[id]?.();
  const [prev, next] = PAGER[id] ?? [];
  $('pager').hidden = !PAGER[id];
  document.body.classList.toggle('paged', !!PAGER[id]);
  $('prevPage').hidden = !prev;
  $('nextPage').hidden = !next;
  scrollTo(0, y);
  $('trip').style.setProperty('--p', TRIP[id] ?? 0);
  $('trip').toggleAttribute('hidden', !(id in TRIP));
  const title = $(id).querySelector('h1');
  if (title) { byWord(title); title.focus({ preventScroll: true }); } // the push scene has no title
}
const TRIP = { name: 0.03, ask: 0.5, stuck: 0.57, help: 0.63, wait: 0.68, photo: 0.76, done: 1, from: 1, passed: 1, card: 1 }; // how far up the thin road
// the page before and the page after. Back always goes where this member really came from;
// the first name here is only for somebody who opened the site on this very page
const PAGER = {
  film: ['name', 'wall'], wall: ['film', 'tell'], tell: ['wall', 'bill'], bill: ['tell', 'ask'], ask: ['bill', 'photo'], photo: ['ask'],
  done: ['photo', 'card'], card: ['back', 'hill'], hill: ['film'], push: ['film', 'ask'], prize: ['back', 'ask'],
  stuck: ['ask'], help: ['stuck', 'wait'], wait: ['help', 'ask'], from: ['hill'], passed: ['from', 'hill'],
};
const turn = (to) => {
  if (to === 'back') to = me.last ? 'film' : 'name';
  if (to === 'photo') return toPhoto();
  if (to === 'card' && !myCode) return show('hill'); // no picture for the group before the points are approved
  show(to === 'ask' && !me.last ? 'name' : to);
};
// every word of a title rises on its own
function byWord(title) {
  const walk = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
  const texts = [];
  while (walk.nextNode()) if (walk.currentNode.data.trim() && !walk.currentNode.parentNode.classList.contains('w')) texts.push(walk.currentNode);
  for (const t of texts) t.replaceWith(...t.data.split(/( +)/).filter(Boolean).map((x) => (x.trim() ? el('span', { className: 'w', textContent: x }) : x)));
  title.querySelectorAll('.w').forEach((w, i) => w.style.setProperty('--i', i));
}
// a light line and a bold end
const headline = (id, light, bold) => $(id).replaceChildren(light, ' ', el('b', { textContent: bold }));
onpopstate = (e) => { if (e.state?.step) show(e.state.step, false, e.state.y); };
document.addEventListener('click', (e) => {
  const go = e.target.closest('[data-go]');
  if (go) show(go.dataset.go === 'ask' && !me.last ? 'name' : go.dataset.go);
  if (go && 'board' in go.dataset) $('board').scrollIntoView();
  wake(); // a phone allows sound only after a touch
});

const enter = {
  push: startPush,
  ask() {
    $('askTitle').replaceChildren(me.step === 'wait' ? 'برگشتی،' : 'حالا نوبت خودته،', el('br'), el('b', { textContent: me.first }));
  },
  stuck() {
    options($('stuckList'), state.stuckList.map((s) => s.q), (i) => {
      keep({ stuck: i });
      call('stuck', { i }).catch(() => {}); // only a statistic
      show('help');
    });
  },
  help() {
    const i = state.stuckList[me.stuck] ? me.stuck : 0;
    const others = state.stuck[i] || 0;
    $('helpTitle').textContent = state.stuckList[i]?.q ?? '';
    $('helpCount').hidden = others < 2;
    $('helpCount').textContent = `تنها نیستی؛ ${fa(others)} نفر دیگه هم همین‌جا گیر کردن.`;
    $('helpTips').replaceChildren(...tipCards(i));
    const shares = sourceBars();
    $('helpSources').hidden = !shares.length;
    $('helpSources').replaceChildren(el('b', { textContent: 'بقیه امتیازشون رو از کجا جور کردن؟' }), ...shares);
  },
  wait() { keep({ step: 'wait' }); },
  photo: resetPhoto,
  from() {
    options($('fromList'), state.sourceNames, (i) => {
      call('from', { i }).then(refresh).catch(() => {}); // only a statistic
      show('passed');
    });
  },
  passed() {
    $('tipForm').hidden = true;
    $('passedList').hidden = false;
    $('passedTitle').textContent = 'کدوم از این‌ها جلوت بود؟';
    $('tip').value = '';
    options($('passedList'), [...state.stuckList.map((s) => s.q), 'هیچ‌کدوم، راحت بود'], (i) => {
      if (!state.stuckList[i]) return show('hill');
      keep({ stuck: i });
      $('tipFor').textContent = `«${state.stuckList[i].q}»`;
      $('passedTitle').textContent = 'یه جمله به نفر بعدی بگو';
      $('passedList').hidden = true;
      $('tipForm').hidden = false;
    });
  },
  hill: startHill,
  wall() { $('wallNote').textContent = ''; paintTalk(); },
  tell() { $('talkNote').textContent = ''; paintTalk(); },
  card: startCard,
  prize() {
    placeGift('prize');
    $('prizeText').textContent = myCode ? 'این جلسه‌ی ویژه‌ی آموزشی مال توئه.' : 'برای کسایی که بج ۱ رو باز می‌کنن، یه جلسه‌ی ویژه‌ی آموزشی در نظر گرفته شده.';
    $('prizeHow').hidden = !!myCode;
    $('prizeDay').textContent = state.prize.open ? 'همین‌جا کدت رو بزن و جلسه رو دانلود کن.' : `${state.prize.day} با همون کد، جلسه رو همین‌جا دانلود می‌کنی.`;
    $('prizeGo').hidden = !!myCode;
    $('prizeForm').hidden = !!myCode && !state.prize.open;
    $('prizeCode').value = state.prize.open ? threes(myCode) : '';
    $('prizeAnswer').textContent = '';
    $('prizeGet').hidden = true;
  },
};

const options = (box, names, pick) => box.replaceChildren(...names.map((text, i) => el('button', { type: 'button', textContent: text, onclick: () => pick(i) })));

// ---------- names ----------
const LETTERS = /^[\p{L}\p{M}\u200c -]+$/u;
const tidy = (v) => v.replace(/\s+/g, ' ').trim();
// the same rule as the server: «سید علی» is one first name
const parts = (value) => {
  const words = tidy(value).split(' ');
  const n = /^سیده?$/.test(words[0]) && words.length > 2 ? 2 : 1;
  return { first: words.slice(0, n).join(' '), last: words.slice(n).join(' ') };
};
const myName = () => tidy(`${me.first} ${me.last}`);
const toPhoto = () => show(me.first && me.last ? 'photo' : 'name');
$('name').querySelector('form').onsubmit = (e) => {
  e.preventDefault();
  const name = parts($('first').value);
  if (name.first.length < 2) return complain('اسمت رو بنویس تا بشناسمت.');
  if (!name.last) return complain('فامیلت رو هم بنویس.');
  if (!LETTERS.test(name.first + name.last)) return complain('فقط با حروف بنویس.');
  keep(name);
  document.activeElement?.blur();
  show(state.me ? 'photo' : 'film');
};
$('first').value = myName();
$('yes').onclick = toPhoto;
$('prevPage').onclick = () => (history.state?.n ? history.back() : turn(PAGER[step]?.[0]));
$('nextPage').onclick = () => turn(PAGER[step]?.[1]);

// ---------- drawing ----------
// calls view(seconds since the last picture) about 30 times a second while the canvas can be seen
function draw(canvas, view) {
  let on = true;
  let last = 0;
  let seen = true;
  let sharp = Math.min(devicePixelRatio || 1, 1.5);
  let slow = 0;
  const watch = new IntersectionObserver(([x]) => { seen = x.isIntersecting; });
  watch.observe(canvas);
  const tick = (now) => {
    if (!on) return;
    requestAnimationFrame(tick);
    if (!seen || document.hidden || now - last < 30) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    const w = Math.round(canvas.clientWidth * sharp);
    const h = Math.round(canvas.clientHeight * sharp);
    if (!w || !h) return;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const began = performance.now();
    Hill.scene(canvas, { t: now / 1000, ...view(dt) });
    slow = performance.now() - began > 24 ? slow + 1 : 0;
    if (slow > 4 && sharp > 0.75) { sharp -= 0.25; slow = 0; } // an old phone gets a softer picture instead of a jerky one
  };
  requestAnimationFrame(tick);
  return () => { on = false; watch.disconnect(); };
}

// Alone the car stops at a third of the hill and rolls back; every pair of hands makes it lighter.
let holding = false;
function startPush() {
  let d = 0.02;
  let v = 0;
  let hands = 1;
  let crew = 1;
  let walked = 0;
  let effort = 0;
  let tried = 0;
  let line = '';
  let there = false;
  holding = false;
  const say = (text) => { if (text !== line) $('pushSay').textContent = line = text; };
  say('انگشتت رو بذار روی دکمه و نگه دار');
  $('hold').hidden = false;
  $('pushNext').hidden = true;
  stop = draw($('road'), (dt) => {
    const alone = hands < 1.95;
    if (holding) tried += dt;
    let want = 0;
    if (d >= 1) want = d < 1.5 ? 0.2 : 0;
    else if (holding) want = alone ? 0.15 * Math.max(0, 1 - d / 0.34) : 0.05 + 0.03 * hands;
    else if (alone) want = -0.09;
    v += (want - v) * Math.min(1, dt * 5);
    const before = d;
    d = Math.min(1.5, Math.max(0.02, d + v * dt));
    walked += (d - before) * Hill.LENGTH;
    effort += ((holding && d < 1 ? 1 : 0.1) - effort) * Math.min(1, dt * 8);
    if (crew > hands) hands = Math.min(crew, hands + dt * 0.9);
    if (d < 1) {
      if (crew === 1 && (d > 0.26 || tried > 3.4)) { say('تنها سخته، نه؟'); if (tried > 4.2) { crew = 2; buzz(25); } }
      else if (crew > 1 && alone) say('یکی داره می‌آد کمکت…');
      else if (crew === 2 && !alone) { say('حالا ول هم کنی، یکی نگهش داشته'); if (d > 0.48) { crew = 4; buzz(25); } }
      else if (crew === 4 && d > 0.55) { say('هر چی بیشتر می‌شیم، سبک‌تر می‌شه'); if (d > 0.72) { crew = 6; buzz(25); } }
      else if (d > 0.82) say('یه کم دیگه مونده…');
    } else if (d < 1.2) {
      if (!there) { there = true; cheer(0.55); buzz([40, 60, 120]); confetti(90); }
      say('رسیدیم بالا!');
      $('hold').hidden = true;
    } else {
      say('از این‌جا به بعدش سرازیریه');
      $('pushNext').hidden = false;
    }
    $('hold').style.setProperty('--d', Math.min(1, d).toFixed(3));
    return { d, hands, effort, walked, wide: 0, h: 5.9 + 2.2 * Math.min(1, d) };
  });
}
const hold = (on) => (e) => {
  if (e.type.startsWith('key')) {
    if (e.key !== ' ' && e.key !== 'Enter') return;
    e.preventDefault();
  }
  holding = on;
  $('hold').classList.toggle('down', on);
};
$('hold').onpointerdown = (e) => { $('hold').setPointerCapture(e.pointerId); hold(true)(e); };
$('hold').onpointerup = $('hold').onpointercancel = $('hold').onkeyup = $('hold').onblur = hold(false);
$('hold').onkeydown = hold(true);
$('hold').oncontextmenu = (e) => e.preventDefault(); // a long press must not open the phone's menu

// ---------- the picture ----------
// Shrinks in the browser: width and pixel count are limited, not the long side, so the digits of a tall screenshot stay readable.
async function prepare(file) {
  const src = URL.createObjectURL(file);
  try {
    // not img.decode(): in some browsers it never finishes for a large picture
    const img = await new Promise((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = src;
    });
    const k = Math.min(1, 1400 / img.naturalWidth, Math.sqrt(4.4e6 / (img.naturalWidth * img.naturalHeight)));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.naturalWidth * k);
    canvas.height = Math.round(img.naturalHeight * k);
    const g = canvas.getContext('2d');
    g.fillStyle = '#fff';
    g.fillRect(0, 0, canvas.width, canvas.height);
    g.drawImage(img, 0, 0, canvas.width, canvas.height);
    let url;
    let quality = 0.85;
    do {
      url = canvas.toDataURL('image/jpeg', quality);
      quality -= 0.15;
    } while (url.length > 300000 && quality > 0.35);
    let original = ''; // helps spot the same file sent twice; only available over HTTPS or localhost
    if (crypto.subtle) {
      const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
      original = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
    }
    return { url, original, parcel: '' };
  } finally {
    URL.revokeObjectURL(src);
  }
}

const TITLE = $('photoTitle').innerHTML; // our own words
let picture = null;
function resetPhoto() {
  $('sureName').textContent = myName();
  $('photoTitle').innerHTML = TITLE;
  $('how').hidden = $('pickLabel').hidden = $('privacy').hidden = false;
  $('scan').hidden = true;
  $('file').value = '';
}
$('file').onchange = async () => {
  const file = $('file').files[0];
  if (!file) return;
  complain('');
  try {
    picture = await prepare(file);
  } catch {
    resetPhoto();
    return complain('این عکس باز نشد. یه اسکرین‌شات معمولی بفرست.');
  }
  if (step !== 'photo') return;
  $('preview').src = picture.url;
  $('photoTitle').textContent = 'دارم عکست رو می‌فرستم…';
  $('how').hidden = $('pickLabel').hidden = $('privacy').hidden = true;
  $('scan').hidden = false;
  scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
  const [out] = await Promise.all([send().catch((e) => e), new Promise((r) => setTimeout(r, calm ? 0 : 1600))]); // long enough to see what is happening
  if (step !== 'photo') return;
  if (out instanceof Error) { resetPhoto(); return complain(why(out)); }
  answer(out);
};
// The picture goes in small pieces, a few at a time: behind a VPN a large one never arrives.
const PIECE = 9000;
async function send(extra) {
  const pic = picture;
  if (!pic.parcel) {
    const data = pic.url.split(',')[1];
    const id = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
    const n = Math.ceil(data.length / PIECE);
    let next = 0;
    let arrived = 0;
    const carry = async () => {
      while (next < n) {
        const i = next++;
        await sure('part', { id, i, n, data: data.slice(i * PIECE, (i + 1) * PIECE) }, 7000, 6);
        arrived++;
        if (step === 'photo') $('photoTitle').textContent = `دارم عکست رو می‌فرستم… ${fa(Math.round(arrived / n * 100))}٪`;
      }
    };
    await Promise.all(Array.from({ length: 5 }, carry));
    pic.parcel = id;
  }
  if (step === 'photo') $('photoTitle').textContent = 'دارم عددت رو می‌خونم…';
  return sure('submit', { name: myName(), parcel: pic.parcel, original: pic.original, ...extra }, 40000, 3)
    .catch((e) => { pic.parcel = ''; throw e; }); // the server may have dropped the pieces: send them again next time
}

// ---------- the answer ----------
const REFUSED = {
  name: [['اسمت با نفیس', 'یکی نبود.'], '', 'اسم و فامیلت رو دقیقاً همون‌جوری بنویس که توی نفیس ثبت شده؛ بعد همون عکس رو دوباره بفرست.'],
  code: [['کد HPH رو', 'توی نفیس پیدا نکردم.'], '', 'عکس تازه و کامل از «نمودار شماتیک» خودت بفرست.'],
  points: [['امتیازت توی نفیس', 'هنوز به ۵٬۰۰۰ نرسیده.'], '', 'اگه تازه خرید کردی، یه کم دیگه عکس تازه بفرست.'],
  other: [['عکست باید', 'دستی نگاه بشه.'], '', 'یه نفر نگاهش می‌کنه و خبرش همین‌جا می‌آد.'],
};
// the robot needs a minute or two: ask now and then while this member waits here
function watch(left = 40) {
  setTimeout(async () => {
    if (step !== 'done' || !left) return;
    await refresh();
    const m = state.me;
    if (step !== 'done' || !m) return;
    if (m.checking) return watch(left - 1);
    if (m.state === 'pending') return;
    step = '';
    answer({ state: m.state, why: m.why, points: m.points, place: m.place, code: m.code });
  }, 3000);
}
function answer(out) {
  show('done');
  const { state: kind, points, left, place } = out;
  myCode = out.code || '';
  if (kind === 'approved') state.me = { ...state.me, first: me.first, points, state: kind, place, code: myCode };
  const main = (text, go) => { $('doneMain').textContent = text; $('doneMain').onclick = go; };
  const second = (text, go) => { $('doneSecond').hidden = !text; $('doneSecond').textContent = text || ''; $('doneSecond').onclick = go; };
  const say = (title, big, text) => { headline('doneTitle', ...title); byWord($('doneTitle')); $('doneBig').textContent = big; $('doneText').textContent = text; };
  $('typeForm').hidden = true;
  $('typeForm').dataset.kind = kind === 'nocode' ? 'hph' : 'typed';
  Object.assign($('typed'), kind === 'nocode' ? { inputMode: 'text', maxLength: 24, dir: 'ltr', placeholder: 'HPH…', ariaLabel: 'کد HPH' } : { inputMode: 'numeric', maxLength: 12, dir: '', placeholder: 'امتیاز شخصی، مثلاً ۵۰۰۰', ariaLabel: 'امتیاز شخصی' });
  const won = kind === 'approved' ? badgeOf(points) : 0;
  $('doneBadge').hidden = !won;
  if (won) Object.assign($('doneBadge'), { src: `/badge-${won}.webp`, alt: `لوگوی بج ${fa(won)}` });
  $('points').hidden = !points || kind === 'review';
  $('points').classList.toggle('long', points > 99999);
  if (!['approved', 'pending'].includes(kind)) $('trip').style.setProperty('--p', 0.86);
  $('bar').hidden = kind !== 'short';
  second('');
  backdrop(['approved', 'pending'].includes(kind) ? 'top' : 'hands');
  if (points) countUp($('points'), points);
  if (kind === 'approved') {
    say([`${me.first} جان،`, 'مبارکه!'], `بج ${fa(won)} مال توئه!`, `نفر ${fa(place)} هستی که ماشین رو هل داد. اسمت رسید دست هسته‌ی لیدرشیپ.`);
    placeGift('done');
    placeBadges('done', points);
    main('عکس آماده برای گروه', () => show('card'));
    confetti();
    cheer(0.8);
    buzz([60, 80, 60, 80, 220]);
    keep({ step: 'hill' });
  } else if (kind === 'pending' && out.checking) {
    say(['رسید', `${me.first} جان!`], 'دارم با نفیس چک می‌کنم…', 'چند لحظه صبر کن. می‌تونی صبر کنی یا بری و بعداً برگردی.');
    main('ادامه', () => show('hill'));
    keep({ step: 'hill' });
    watch();
  } else if (kind === 'review') {
    say(...REFUSED[out.why] ?? REFUSED.other);
    main(out.why === 'name' ? 'اسمم رو درست می‌کنم' : 'یه عکس دیگه', () => show(out.why === 'name' ? 'name' : 'photo'));
    keep({ step: 'wait' });
  } else if (kind === 'nocode') {
    say(['کد HPH توی عکست', 'معلوم نیست.'], '', 'از کل صفحه‌ی «نمودار شماتیک» عکس بگیر؛ کد HPH و هر چهار تا عدد باید کامل معلوم باشن.');
    main('یه عکس دیگه', () => show('photo'));
    second('کد HPH رو خودم می‌نویسم', () => { $('typeForm').hidden = false; $('doneSecond').hidden = true; $('typed').focus(); });
  } else if (kind === 'pending') {
    say(['رسید', `${me.first} جان!`], 'یه نفر عکست رو نگاه می‌کنه.', 'تأیید که بشه، اسمت می‌ره توی لیست. لازم نیست دوباره بفرستی.');
    main('ادامه', () => show('hill'));
    keep({ step: 'hill' });
  } else if (kind === 'short') {
    say(['چیزی نمونده،', me.first], `فقط ${fa(left)} تا مونده!`, 'امتیاز شخصیت که رسید به ۵٬۰۰۰، یه عکس تازه بفرست.');
    $('bar').firstElementChild.style.transform = `scaleX(${points / state.goal})`;
    main('کمکم کن پُرش کنم', () => { keep({ stuck: Math.max(0, state.stuckList.findIndex((s) => s.q.includes('مونده'))) }); show('help'); });
    second('عکس تازه دارم', () => show('photo'));
    keep({ step: 'wait' });
  } else {
    say(['عددت رو', 'نتونستم بخونم.'], '', 'مطمئن شو صفحه‌ی «نمودار شماتیک» باشه و هر چهار تا عدد زیرش کامل معلوم باشن.');
    main('یه عکس دیگه', () => show('photo'));
    second('خودم عدد رو می‌نویسم', () => { $('typeForm').hidden = false; $('doneSecond').hidden = true; $('typed').focus(); });
  }
  refresh();
}
$('typeForm').onsubmit = async (e) => {
  e.preventDefault();
  const button = $('typeForm').querySelector('button');
  button.disabled = true;
  complain('');
  try {
    const out = await send({ [$('typeForm').dataset.kind]: $('typed').value });
    step = ''; // the same step again, with another answer
    answer(out);
  } catch (err) { complain(why(err)); } finally { button.disabled = false; }
};

function countUp(node, to) {
  if (calm) { node.textContent = fa(to); return; }
  const began = performance.now();
  const tick = (now) => {
    const p = Math.min(1, Math.max(0, (now - began) / 1100));
    node.textContent = fa(Math.round(to * (1 - (1 - p) ** 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  tick(began);
}

// paper falling from the top, once
function confetti(amount = 170) {
  if (calm) return;
  const canvas = el('canvas', { className: 'confetti', ariaHidden: 'true' });
  const w = (canvas.width = innerWidth);
  const h = (canvas.height = innerHeight);
  document.body.append(canvas);
  const g = canvas.getContext('2d');
  const colors = ['#b4e3ce', '#548576', '#f2f6f7', '#1c4a4f', '#7fb8c4'];
  const bits = Array.from({ length: amount }, (_, i) => ({
    x: Math.random() * w, y: -20 - Math.random() * h * 0.6, size: 7 + Math.random() * 9,
    fall: 150 + Math.random() * 170, turn: 2 + Math.random() * 5, phase: Math.random() * 6.3, color: colors[i % colors.length],
  }));
  const began = performance.now();
  const tick = (now) => {
    const t = (now - began) / 1000;
    g.clearRect(0, 0, w, h);
    g.globalAlpha = Math.max(0, Math.min(1, 6 - t));
    for (const b of bits) {
      g.save();
      g.translate(b.x + Math.sin(t * 2 + b.phase) * 18, b.y + b.fall * t);
      g.rotate(t * b.turn + b.phase);
      g.fillStyle = b.color;
      g.fillRect(-b.size / 2, -b.size * 0.3 * Math.cos(t * b.turn), b.size, b.size * 0.6 * Math.cos(t * b.turn));
      g.restore();
    }
    if (t < 6) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  setTimeout(() => canvas.remove(), 6500);
}

// ---------- what others say ----------
function tipCards(i) {
  const s = state.stuckList[i];
  if (!s) return [];
  const ours = el('div', { className: 'card' }, el('small', { textContent: 'از خودمون' }), el('p', { textContent: s.ours }));
  return [ours, ...(state.tips[i] || []).map((t) => {
    const thanks = el('button', { type: 'button', className: 'thanks' });
    const paint = () => {
      const done = me.helped.includes(t.id);
      thanks.disabled = done;
      thanks.textContent = (done ? 'ممنون که گفتی' : 'به دردم خورد') + (t.useful ? `، ${fa(t.useful)}` : '');
    };
    thanks.onclick = async () => {
      keep({ helped: [...me.helped, t.id] });
      t.useful++;
      paint();
      call('useful', { id: t.id }).catch(() => {}); // only a vote
    };
    paint();
    return el('div', { className: 'card' }, el('small', { textContent: t.name }), el('p', { textContent: t.text }), thanks);
  })];
}
function sourceBars() {
  const total = state.sources.reduce((a, b) => a + b, 0);
  if (total < 3) return []; // one or two answers say nothing yet
  return state.sourceNames.map((name, i) => [name, state.sources[i] / total]).sort((a, b) => b[1] - a[1]).map(([name, part]) => {
    const fill = el('i', {});
    fill.style.transform = `scaleX(${part})`;
    return el('div', { className: 'source' }, el('span', { textContent: name }), el('b', { textContent: `${fa(Math.round(part * 100))}٪` }), el('div', { className: 'bar' }, fill));
  });
}
$('tipForm').onsubmit = async (e) => {
  e.preventDefault();
  const button = $('tipForm').querySelector('button');
  button.disabled = true;
  complain('');
  try {
    await call('comment', { stuck: me.stuck, text: $('tip').value });
    show('hill');
  } catch (err) { complain(why(err)); } finally { button.disabled = false; }
};

// ---------- the hill of everybody ----------
function startHill() {
  let d = 0.12;
  let walked = 0;
  let bright = 0; // the light also grows in front of the eyes, from night to where everybody has brought it
  nudge = 0;
  paintHill();
  stop = draw($('view'), (dt) => {
    const goal = 0.22 + 0.62 * (1 - Math.exp(-state.count / 500)); // levels off, so the picture never gives away a target
    const move = (goal - d) * Math.min(1, dt * 0.9);
    d += move;
    walked += move * Hill.LENGTH;
    bright += (light(state.count) - bright) * Math.min(1, dt * 0.8);
    nudge = Math.max(0, nudge - dt * 0.6); // somebody has just arrived: one strong push
    return { d: d + 0.02 * Math.sin(Math.PI * nudge), walked, hands: Math.max(1, Math.min(6, state.count)), effort: 0.6 + 0.4 * Math.sin(Math.PI * nudge), wide: 1,
      h: 5 + 3.2 * bright, dawn: Math.max(0, (bright - 0.42) / 0.58), flag: myCode ? me.first : '' };
  });
}
// Night at first. Every member brings a little light; at 250 the sun comes out.
const LIGHTS = [0, 10, 50, 100, 250, 500, 1000, 2000, 4000];
function light(n) {
  const i = LIGHTS.filter((x) => n >= x).length - 1;
  return i === LIGHTS.length - 1 ? 1 : (i + (n - LIGHTS[i]) / (LIGHTS[i + 1] - LIGHTS[i])) / (LIGHTS.length - 1);
}
let nudge = 0;

// ---------- the badges ----------
const badgeOf = (points) => state.badges.filter((min) => points >= min).length;
const logo = (n) => el('img', { src: `/badge-${n}.webp`, alt: `بج ${fa(n)}`, title: `بج ${fa(n)}`, width: 40, height: 40, loading: 'lazy' });
function placeBadges(id, points) {
  const have = badgeOf(points);
  const next = state.badges[have];
  const slot = $(id).querySelector('.badgeSlot');
  if ($('badges').parentNode !== slot) slot.append($('badges'));
  $('badges').hidden = !state.badges.length;
  $('badgesText').textContent = !have ? 'هر چی امتیاز ماهت بیشتر باشه، بجت بالاتره.' : next ? `فقط ${fa(next - points)} امتیاز دیگه تا بج ${fa(have + 1)}.` : 'رسیدی به بالاترین بج!';
  $('ladder').replaceChildren(...state.badges.map((min, i) => el('li', { className: !have ? '' : i < have ? 'got' : 'off' }, logo(i + 1), el('b', { textContent: `بج ${fa(i + 1)}` }), el('small', { textContent: fa(min) }))));
}
// the table by points: a medal for the first three, then one colour to 10, one to 20, one for the rest
const TIERS = [[3, 'سه نفر اول'], [10, 'تا نفر دهم'], [20, 'تا نفر بیستم'], [Infinity, 'توی مسیر بالا']];
function paintBoard() {
  const list = state.top;
  const mine = state.me?.state === 'approved' ? list.findIndex((n) => n.name === state.me.name) : -1;
  const rows = [];
  let tier = -1;
  list.forEach((n, i) => {
    const t = TIERS.findIndex(([end]) => i < end);
    if (t !== tier) rows.push(el('li', { className: `tier t${tier = t}`, textContent: TIERS[t][1] }));
    rows.push(el('li', { className: `t${t} r${i + 1}${i === mine ? ' me' : ''}` },
      el('b', { className: 'rank', textContent: fa(i + 1) }),
      el('span', { textContent: n.name }),
      logo(n.badge)));
  });
  $('topNames').replaceChildren(...(rows.length ? rows : [el('li', { className: 'none', textContent: 'جای اولین اسم خالیه.' })]));
  $('boardMe').hidden = mine < 0;
  if (mine >= 0) $('boardMe').textContent = mine ? `تو الان نفر ${fa(mine + 1)} جدولی. هر وقت ارتقا دادی، دکمه‌ی پایین رو بزن.` : 'تو الان نفر اول جدولی!';
}
function paintHill() {
  const mine = state.me;
  const n = state.count;
  const refused = mine?.state === 'rejected' || (mine?.state === 'review' && !!mine.why);
  document.body.dataset.tone = light(n) < 0.5 ? 'dark' : 'light';
  const next = LIGHTS.find((x) => x > n);
  $('dawn').textContent = !next ? 'هوا روشن شد. کار همه‌مونه!' : `با ${fa(next - n)} نفر دیگه، ${next === 250 ? 'خورشید درمی‌آد.' : 'هوا یه درجه روشن‌تر می‌شه.'}`;
  $('mine').hidden = !myCode;
  $('tipNext').hidden = !myCode || mine.from != null;
  placeGift('hill');
  placeBadges('hill', mine?.state === 'approved' ? mine.points : 0);
  $('hillTitle').replaceChildren(...(n ? [el('b', { className: 'huge', textContent: fa(n) }), el('span', { textContent: 'نفر تا حالا هل دادن' })] : ['ماشین منتظر اولین نفره']));
  $('hillText').textContent = mine?.why && mine.state === 'review' ? `${REFUSED[mine.why][0].join(' ')} ${REFUSED[mine.why][2]}` : refused ? `${mine.first}، عکست تأیید نشد. یه عکس تازه از «نمودار شماتیک» بفرست.` : mine
    ? `تو نفر ${fa(mine.place)} هستی، ${mine.first}. ${mine.state === 'approved' ? 'با هل تو یه ذره رفتیم بالاتر.' : 'تأیید که بشه، اسمت می‌آد این‌جا.'}`
    : 'این ماشین مال همه‌ست. با هر نفر که پنج هزار تاش رو می‌زنه، یه ذره می‌ره بالاتر.';
  $('last8').hidden = !state.last.length;
  $('last8').textContent = `تازه رسیده‌ها: ${state.last.slice(0, 4).join('، ')}`;
  const rename = refused && mine.why === 'name';
  $('hillMain').textContent = rename ? 'اسمم رو درست می‌کنم' : refused ? 'عکس تازه می‌فرستم' : mine ? 'نفر بعدی رو خودت صدا کن' : me.first ? 'منم می‌خوام هل بدم' : 'منم هستم';
  $('hillMain').onclick = rename ? () => show('name') : refused ? toPhoto : mine ? share : () => show(me.first ? 'ask' : 'name');
  const bars = sourceBars();
  $('sourcesBlock').hidden = !bars.length;
  $('sources').replaceChildren(...bars);
  const open = new Set([...$('tips').querySelectorAll('details[open]')].map((x) => x.dataset.i));
  $('tips').replaceChildren(...state.stuckList.map((s, i) => {
    const box = el('details', { open: open.has(String(i)) }, el('summary', { textContent: s.q }), ...tipCards(i));
    box.dataset.i = i;
    return box;
  }));
  paintBoard();
  $('boardLeft').textContent = state.board.left ? `تا آخر ${state.board.to} وقت هست؛ ${timeLeft()} مونده.` : 'جدول بسته شد. این‌ها نفرات برترن.';
  $('more').hidden = mine?.state !== 'approved' || !state.board.left;
  $('notMe').hidden = !mine;
  $('notMe').textContent = mine ? `${mine.first} نیستی؟ از اول شروع کن` : '';
}
function timeLeft() {
  const hours = Math.floor(state.board.left / 3600000);
  const parts = [[Math.floor(hours / 24), 'روز'], [hours % 24, 'ساعت']].filter(([n]) => n).map(([n, unit]) => `${fa(n)} ${unit}`);
  return parts.join(' و ') || 'کمتر از یک ساعت';
}
// more points since the picture: the server asks for the new number itself
$('more').onclick = async () => {
  const button = $('more');
  const say = (text) => { $('climbNote').textContent = text; };
  const before = state.me;
  button.disabled = true;
  say('دارم امتیاز تازه‌ت رو نگاه می‌کنم…');
  try {
    await call('climb', {});
    for (let i = 0; i < 40; i++) {
      await new Promise((r) => setTimeout(r, 3000));
      await refresh();
      if (!state.me?.checking) break;
    }
    const now = state.me;
    if (!now || now.checking) say('جواب دیر رسید. چند دقیقه‌ی دیگه یه سر به جدول بزن.');
    else if (now.points <= before.points) say('امتیازت هنوز همون قبلیه. خریدت که توی نفیس نشست، دوباره بزن.');
    else {
      const [was, is] = [badgeOf(before.points), badgeOf(now.points)];
      say(`${is > was ? `مبارکه! بج ${fa(is)} شدی. ` : 'آفرین! امتیازت بیشتر شد. '}${now.rank < before.rank ? `از نفر ${fa(before.rank)} اومدی نفر ${fa(now.rank)}.` : `الان نفر ${fa(now.rank)} جدولی.`}`);
      confetti();
    }
  } catch (e) {
    if (e.status === 409) return toPhoto();
    say(why(e));
  } finally { button.disabled = false; }
};
$('notMe').onclick = () => {
  keep({ first: '', last: '', step: 'name', stuck: -1 });
  $('first').value = $('talkWho').value = '';
  show('name');
};

// ---------- comments ----------
let allTalk = false;
const STARTS = ['من اول به … گفتم', 'از خونه‌ی خودم شروع کردم و …', 'سخت‌ترین جاش … بود، ولی …'];
function paintTalk() {
  const known = !!(me.first && me.last);
  $('talkWhoBox').hidden = known;
  $('talkAs').hidden = !known;
  if (!known && !$('talkWho').value) $('talkWho').value = me.first;
  $('talkAs').textContent = `به اسم «${myName()}» روی سایت می‌آد.`;
  if (!$('chips').children.length) $('chips').append(...state.chips.map((text, i) => el('button', { type: 'button', textContent: text, onclick: () => talk({ chip: i }) })));
  if (!$('starts').children.length) $('starts').append(...STARTS.map((text) => el('button', { type: 'button', textContent: text, onclick: () => {
    const box = $('talkText');
    box.value = text;
    box.focus();
    box.setSelectionRange(text.indexOf('…'), text.indexOf('…') + 1); // the next letter goes into the gap
  } })));
  const waiting = (to) => state.waiting.filter((c) => c.to === to).map((c) => line(c, 'wait'));
  const line = (c, kind = '') => el('li', { className: kind }, el('small', {}, el('b', { textContent: c.name }), ...(kind ? [el('i', { textContent: 'منتظر تأیید' })] : c.badge ? [logo(c.badge), el('i', { textContent: `بج ${fa(c.badge)}` })] : [])), el('p', { textContent: c.text }), ...(kind ? [] : [acts(c)]));
  const thread = (c) => {
    const li = line(c);
    const under = [...c.replies.map((r) => line(r)), ...waiting(c.id)];
    if (under.length) li.append(el('ul', {}, ...under));
    return li;
  };
  $('wall').querySelector('.low').insertBefore($('replyForm'), $('talkMore')); // out of the list before it is drawn again
  $('talkList').replaceChildren(
    ...waiting(undefined),
    ...state.talk.slice(0, allTalk ? 50 : 5).map(thread));
  placeReply();
  $('talkMore').hidden = allTalk || state.talk.length <= 5;
  $('wallEmpty').hidden = !!(state.waiting.length + state.talk.length);
}
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3 4.6 13a4.9 4.9 0 0 1 7-6.9l.4.5.4-.5a4.9 4.9 0 0 1 7 6.9z"/></svg>';
function acts(c) {
  const like = el('button', { type: 'button', innerHTML: HEART });
  const count = like.appendChild(el('span'));
  const paint = () => {
    const on = state.liked.includes(c.id);
    like.setAttribute('aria-pressed', on);
    like.setAttribute('aria-label', `پسندیدن نوشته‌ی ${c.name}`);
    count.textContent = c.likes ? fa(c.likes) : '';
  };
  const flip = (on) => {
    state.liked = on ? [...state.liked, c.id] : state.liked.filter((id) => id !== c.id);
    c.likes += on ? 1 : -1;
    paint();
  };
  like.onclick = async () => {
    const on = !state.liked.includes(c.id);
    like.disabled = true;
    flip(on);
    try { await call('useful', { id: c.id, off: !on }); } catch { flip(!on); } finally { like.disabled = false; }
  };
  paint();
  const box = el('div', { className: 'acts' }, like, el('button', { type: 'button', textContent: 'جواب', onclick: () => {
    replyTo = replyTo === c.id ? '' : c.id;
    $('replyNote').textContent = '';
    placeReply();
    if (replyTo) $(me.last ? 'replyText' : 'replyWho').focus();
  } }));
  box.dataset.id = c.id;
  return box;
}
let replyTo = ''; // the sentence that is being answered
function placeReply() {
  const box = replyTo && $('talkList').querySelector(`[data-id="${replyTo}"]`);
  $('replyForm').hidden = !box;
  $('replyWho').hidden = !!(me.first && me.last);
  if (box) box.after($('replyForm'));
}
$('replyForm').onsubmit = async (e) => {
  e.preventDefault();
  const button = $('replyForm').querySelector('button');
  if (!(me.first && me.last)) {
    const name = parts($('replyWho').value);
    if (!name.last) { $('replyNote').textContent = 'اسم و فامیل هر دو رو بنویس.'; return $('replyWho').focus(); }
    keep(name);
    $('first').value = myName();
  }
  button.disabled = true;
  try {
    await call('talk', { name: myName(), text: $('replyText').value, to: replyTo });
    $('replyText').value = replyTo = '';
    button.blur();
    await refresh();
    paintTalk();
    $('wallNote').textContent = 'جوابت رسید. بعد از یه نگاه، بقیه هم می‌بیننش.';
  } catch (err) { $('replyNote').textContent = why(err); } finally { button.disabled = false; }
};
async function talk(what) {
  if (!(me.first && me.last)) {
    const name = parts($('talkWho').value);
    if (!name.last) { $('talkNote').textContent = 'اسم و فامیل هر دو رو بنویس.'; return $('talkWho').focus(); }
    keep(name);
    $('first').value = myName();
  }
  const buttons = $('talkMine').querySelectorAll('button');
  for (const b of buttons) b.disabled = true;
  try {
    await call('talk', { name: myName(), ...what });
    if (what.text) $('talkText').value = '';
    await refresh();
    show('wall'); // the new line stands first in the list
    $('wallNote').textContent = what.text ? 'رسید. بعد از یه نگاه، بقیه هم می‌بیننش.' : 'نوشته شد.';
  } catch (e) { $('talkNote').textContent = why(e); } finally { for (const b of buttons) b.disabled = false; }
}
$('talkForm').onsubmit = (e) => { 
  e.preventDefault();
  if ($('talkText').value.includes('…')) { $('talkNote').textContent = 'جای … رو با حرف خودت پر کن.'; return $('talkText').focus(); }
  talk({ text: $('talkText').value });
};
$('talkMore').onclick = () => { allTalk = true; paintTalk(); };

// the same public link for everybody
const INVITE = '🚗 منتظر کسی نباش!\n👇 روی این لینک کلیک کن و تو هم وارد «چالش سربالایی» شو:';
async function share() {
  const url = location.origin + '/';
  const tell = (text) => { for (const p of document.querySelectorAll('.shared')) p.textContent = text; };
  if (navigator.share) {
    try {
      await navigator.share({ title: 'چالش سربالایی', text: INVITE, url });
      return;
    } catch (e) {
      if (e.name === 'AbortError') return; // the member closed the share sheet
    }
  }
  try {
    await navigator.clipboard.writeText(`${INVITE}\n${url}`);
    tell('پیام و لینک کپی شد. بفرست براش.');
  } catch {
    tell(url);
  }
}
document.querySelector('.share').onclick = share;

// ---------- who has just arrived ----------
let known = null; // the last names this page has seen
let quiet;
async function live() {
  let now;
  try { now = await call('live', undefined, 7000); } catch { return; }
  const seen = now.last.findIndex((n) => known?.includes(n));
  const fresh = known ? now.last.slice(0, seen < 0 ? undefined : seen).filter((n) => n !== myName()) : [];
  known = now.last;
  if (fresh.length) {
    nudge = 1;
    $('news').textContent = fresh.length === 1 ? `${fresh[0]} همین الان رسید بالا!` : `${fresh[0]} و ${fa(fresh.length - 1)} نفر دیگه همین الان رسیدن بالا!`;
    $('news').classList.add('on');
    clearTimeout(quiet);
    quiet = setTimeout(() => $('news').classList.remove('on'), 5000);
  }
  if (now.count !== state.count || fresh.length) refresh();
}

// ---------- sound and touch ----------
let audio;
let joy;
function wake() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  audio ??= new Audio();
  audio.resume();
  joy ??= fetch('/joy.mp3').then((r) => r.arrayBuffer()).then((b) => new Promise((ok, no) => { audio.decodeAudioData(b, ok, no); })).catch(() => null);
}
// the engine starts and everybody cheers
async function cheer(volume) {
  if (!audio) return;
  audio.resume();
  const buffer = await joy;
  if (!buffer) return;
  const source = audio.createBufferSource();
  const gain = audio.createGain();
  source.buffer = buffer;
  gain.gain.value = volume;
  source.connect(gain).connect(audio.destination);
  source.start();
}
const buzz = (pattern) => { if (!calm) navigator.vibrate?.(pattern); }; // iPhones have no vibration for web pages

// ---------- the two films ----------
enter.film = () => { paintFilms(); beforeAfter(); };
function paintFilms() {
  const list = state.films; // the server's order is the order of watching
  const key = JSON.stringify(list);
  if ($('films').dataset.key !== key) {
    $('films').dataset.key = key;
    $('films').replaceChildren(...list.map((f, i) => {
      const box = f.ready ? tile(f) : el('div', { className: 'film soon' }, el('b', { textContent: f.title }), el('small', { textContent: 'به‌زودی همین‌جا' }));
      box.append(el('span', { className: 'num', textContent: fa(i + 1) }));
      return box;
    }));
  }
  if (!calm) for (const v of $('films').querySelectorAll('.film:not(.big) video')) if (v.paused) v.play().catch(() => {});
}
// a silent moving look; a tap makes it large and plays the whole film with sound
function tile(f) {
  const v = el('video', { muted: true, loop: true, playsInline: true, preload: 'none', poster: `/films/${f.id}.webp`, src: `/films/${f.id}-look.mp4` });
  const button = el('button', { type: 'button', ariaLabel: `پخش کلیپ ${f.title}` }, el('i', {}), el('b', { textContent: f.title }));
  const box = el('div', { className: 'film' }, v, button);
  button.onclick = () => {
    for (const other of $('films').querySelectorAll('video')) if (other !== v) other.pause();
    box.classList.add('big');
    button.hidden = true;
    v.muted = v.loop = false;
    v.controls = true;
    v.onloadedmetadata = () => { box.style.aspectRatio = `${v.videoWidth} / ${v.videoHeight}`; box.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); }; // one film is square, the other stands
    v.src = `/films/${f.id}.mp4`;
    v.play().catch(() => {});
  };
  return box;
}

// ---------- before and after ----------
function beforeAfter() {
  const box = $('ba');
  let held = false;
  let full = false;
  let on = true;
  const put = (x) => {
    x = Math.max(0, Math.min(1, x));
    box.style.setProperty('--x', x.toFixed(4));
    $('baRange').value = Math.round(x * 100);
    if (held && x > 0.92 && !full) { full = true; buzz(30); confetti(70); }
  };
  const follow = (e) => { const r = box.getBoundingClientRect(); put((e.clientX - r.left) / r.width); };
  box.onpointerdown = (e) => { held = true; box.setPointerCapture(e.pointerId); follow(e); };
  box.onpointermove = (e) => { if (box.hasPointerCapture(e.pointerId)) follow(e); };
  $('baRange').oninput = () => { held = true; put($('baRange').value / 100); };
  stop = () => { on = false; };
  if (calm) return put(0.5);
  // shows once by itself what the line does
  const began = performance.now();
  const ease = (p) => { p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); };
  const tick = (now) => {
    if (!on || held) return;
    const t = (now - began) / 1000;
    put(0.74 * ease((t - 0.7) / 1.5) - 0.24 * ease((t - 2.3) / 0.9));
    if (t < 3.3) requestAnimationFrame(tick);
  };
  put(0);
  requestAnimationFrame(tick);
}

// ---------- the prize ----------
let myCode = '';
const threes = (code) => code.replace(/(...)(?=.)/g, '$1 ').replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
function paintLine() {
  $('line1').textContent = $('line2').textContent = !myCode ? 'همراه با جایزه‌ی ویژه‌ی آموزشی، برای حداقل بج ۱' : state.prize.open ? 'جایزه‌ت آماده‌ست؛ کدت رو بزن و دانلودش کن' : `کد جایزه‌ت رو نگه دار؛ ${state.prize.day} بازش می‌کنی`;
}
function placeGift(id) {
  $('gift').hidden = !myCode;
  if (!myCode) return;
  const slot = $(id).querySelector('.giftSlot');
  if ($('gift').parentNode !== slot) slot.append($('gift'));
  $('giftCode').textContent = threes(myCode);
  $('giftText').textContent = state.prize.open ? 'جلسه‌ی آموزشی ویژه‌ت آماده‌ست.' : `این کد رو نگه دار. ${state.prize.day} همین‌جا بزنش و جلسه‌ی آموزشی ویژه‌ت رو دانلود کن.`;
  $('giftCopy').textContent = state.prize.open && id !== 'prize' ? 'باز کردن جایزه' : 'کپی کد';
  $('giftCopy').onclick = state.prize.open && id !== 'prize' ? () => show('prize') : async () => { $('giftCopy').textContent = await copy(myCode) ? 'کپی شد' : 'یادداشتش کن'; };
}
$('prizeForm').onsubmit = async (e) => {
  e.preventDefault();
  complain('');
  $('prizeAnswer').textContent = '';
  $('prizeGet').hidden = true;
  try {
    const out = await call('prize', { code: $('prizeCode').value });
    $('prizeAnswer').textContent = out.state === 'open' ? `بفرما ${out.first} جان، این هم جایزه‌ت.`
      : `کدت درسته، ${out.first} جان. ${out.state === 'early' ? `جایزه‌ت ${state.prize.day} باز می‌شه؛ کدت رو نگه دار.` : 'جلسه داره آماده می‌شه؛ یه کم دیگه دوباره بزن.'}`;
    if (out.url) { $('prizeGet').href = API + out.url; $('prizeGet').hidden = false; confetti(90); }
  } catch (err) { complain(why(err)); }
};
$('prizeGo').onclick = () => show(me.first && me.last ? 'film' : 'name');

for (const a of document.querySelectorAll('#bill a')) a.addEventListener('click', () => { mark(); try { sessionStorage.setItem('came', '1'); } catch { /* it opens anyway */ } });

// ---------- the picture for the group: made on this phone, sent nowhere by us ----------
const photoOf = (src) => new Promise((resolve, reject) => { const i = new Image(); i.onload = () => resolve(i); i.onerror = reject; i.src = src; });
let own = null; // { img, x, y, z }: the member's own picture inside the circle
let withOwn = false;
let written = false; // the member has changed the caption
let ready = null; // the finished file (a promise); made in advance, because a phone opens its share sheet only right after a touch
let drawn = 0;
const CIRCLE = { x: 868, y: 226, r: 120 };
// kind: 'plain' (the logo of the badge), 'own' (the member's picture) or 'empty' (where the picture would go)
function paintCard(canvas, kind, back, badge) {
  const g = canvas.getContext('2d');
  const W = 1080;
  const H = 1080; // square, for the groups
  g.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
  g.imageSmoothingQuality = 'high';
  g.drawImage(back, 0, -424, W, back.naturalHeight * W / back.naturalWidth);
  const ground = g.createLinearGradient(0, 820, 0, H);
  ground.addColorStop(0, 'rgba(16,31,39,0)'); ground.addColorStop(0.5, 'rgba(16,31,39,.85)'); ground.addColorStop(1, '#101f27');
  g.fillStyle = ground;
  g.fillRect(0, 820, W, H - 820);
  const sky = g.createLinearGradient(0, 0, 0, 130); // quiet behind the first line
  sky.addColorStop(0, 'rgba(231,240,236,.95)'); sky.addColorStop(0.65, 'rgba(231,240,236,.9)'); sky.addColorStop(1, 'rgba(231,240,236,0)');
  g.fillStyle = sky;
  g.fillRect(0, 0, W, 130);
  g.direction = 'rtl';
  g.textBaseline = 'alphabetic';
  const say = (text, x, y, weight, size, color, align = 'center', max = 940) => {
    g.textAlign = align; g.fillStyle = color;
    do g.font = `${weight} ${size}px Vazir, Tahoma, sans-serif`; while (g.measureText(text).width > max && (size -= 2) > 20);
    g.fillText(text, x, y);
  };
  say('چالش سربالایی', W - 56, 66, 700, 32, '#101f27', 'right');
  say('تا بالای تپه با همیم', 56, 66, 400, 30, '#101f27', 'left');
  const { x, y, r } = CIRCLE;
  const level = fa(badgeOf(state.me?.points || state.goal) || 1);
  if (kind === 'plain') {
    g.save(); g.shadowColor = 'rgba(16,31,39,.35)'; g.shadowBlur = 40 * canvas.width / W; g.shadowOffsetY = 12 * canvas.width / W;
    g.drawImage(badge, x - 134, y - 134, 268, 268);
    g.restore();
  } else {
    g.save();
    g.beginPath(); g.arc(x, y, r + 10, 0, 7); g.fillStyle = '#f2f6f7'; g.shadowColor = 'rgba(16,31,39,.35)'; g.shadowBlur = 40 * canvas.width / W; g.shadowOffsetY = 12 * canvas.width / W; g.fill();
    g.restore();
    g.save();
    g.beginPath(); g.arc(x, y, r, 0, 7); g.clip();
    if (kind === 'own') {
      const s = Math.max((2 * r) / own.img.naturalWidth, (2 * r) / own.img.naturalHeight) * own.z;
      const [w, h] = [own.img.naturalWidth * s, own.img.naturalHeight * s];
      own.x = Math.max(r - w / 2, Math.min(w / 2 - r, own.x)); // never an empty edge
      own.y = Math.max(r - h / 2, Math.min(h / 2 - r, own.y));
      g.drawImage(own.img, x - w / 2 + own.x, y - h / 2 + own.y, w, h);
    } else { // a drawn head and shoulders
      g.fillStyle = '#548576'; g.fillRect(x - r, y - r, 2 * r, 2 * r);
      g.fillStyle = '#d5ece1'; g.beginPath(); g.arc(x, y - 28, 45, 0, 7); g.fill(); g.beginPath(); g.ellipse(x, y + 115, 88, 84, 0, 0, 7); g.fill();
    }
    g.restore();
    g.drawImage(badge, x - 162, y + 26, 116, 116);
  }
  say(`بج ${level}`, 690, 200, 700, 44, '#2f5f52', 'right', 620);
  say(myName(), 690, 278, 700, 64, '#101f27', 'right', 630);
  say('من انجام دادم؛', W - 56, 1022, 300, 58, '#f2f6f7', 'right', 420);
  say('تو هم انجامش بده!', 56, 1022, 700, 66, '#b4e3ce', 'left', 560);
}
async function drawCard() {
  const turn = ++drawn;
  const [back, badge] = await Promise.all([photoOf('/top.webp'), photoOf(`/badge-${badgeOf(state.me?.points || state.goal) || 1}.webp`), ...['300 60px Vazir', '700 60px Vazir', '400 60px Vazir'].map((f) => document.fonts.load(f, 'من').catch(() => {}))]);
  if (turn !== drawn) return;
  const main = $('cardView');
  paintCard(main, withOwn ? 'own' : 'plain', back, badge);
  paintCard($('lookOwn').firstElementChild, own ? 'own' : 'empty', back, badge); // how it looks with a picture
  paintCard($('lookPlain').firstElementChild, 'plain', back, badge); // and without one
  $('lookOwn').setAttribute('aria-pressed', withOwn);
  $('lookPlain').setAttribute('aria-pressed', !withOwn);
  $('ownText').textContent = !own ? 'انتخاب عکس' : withOwn ? 'عوض کردن' : 'آماده‌ست';
  $('zoomBox').hidden = !withOwn;
  main.classList.toggle('move', withOwn);
  $('ownNote').textContent = withOwn ? 'با انگشت روی عکست بکش تا جاش درست بشه.' : 'عکست فقط توی همین گوشی روی کارت می‌شینه و جایی فرستاده نمی‌شه.';
  ready = new Promise((done) => main.toBlob((blob) => done(blob && new File([blob], 'man-anjam-dadam.jpg', { type: 'image/jpeg' })), 'image/jpeg', 0.92));
}
function startCard() {
  if (!written) $('caption').value = `🎉🏆 من توی «چالش سربالایی» بج ${fa(badgeOf(state.me?.points || state.goal) || 1)} رو زدم!\n\n🚗 حالا نوبت توئه!\n👇 روی این لینک کلیک کن و تو هم وارد چالش شو:\n${location.origin}\n\n✍️ اسمت رو بنویس\n🎬 کلیپ‌ها رو ببین\n💪 شروع کن\n\n🎁 هر کی بج ۱ رو بزنه، یه جلسه‌ی آموزشی ویژه هم جایزه می‌گیره.\n\n⛰️🤝 منتظر کسی نباش؛ تا بالای تپه با همیم!`;
  $('caption').style.height = 'auto';
  $('caption').style.height = $('caption').scrollHeight + 4 + 'px';
  $('cardNote').textContent = '';
  drawCard().catch(() => { $('cardNote').textContent = 'عکس ساخته نشد. صفحه رو یه بار تازه کن.'; });
}
$('caption').oninput = () => { written = true; };
$('lookOwn').onclick = () => { if (own && !withOwn) { withOwn = true; drawCard(); } else $('own').click(); };
$('lookPlain').onclick = () => { withOwn = false; drawCard(); };
$('own').onchange = async () => {
  const file = $('own').files[0];
  $('own').value = '';
  if (!file) return;
  try { own = { img: await photoOf(URL.createObjectURL(file)), x: 0, y: 0, z: 1 }; } catch { $('ownNote').textContent = 'این عکس باز نشد. یه عکس دیگه انتخاب کن.'; return; }
  // most faces are above the middle of a standing picture
  const { naturalWidth: w, naturalHeight: h } = own.img;
  if (h > w) own.y = CIRCLE.r * (h / w - 1) * 0.4;
  $('zoom').value = 100;
  withOwn = true;
  drawCard();
};
$('zoom').oninput = () => { own.z = $('zoom').value / 100; drawCard(); };
let from = null;
$('cardView').onpointerdown = (e) => { if (withOwn) { from = [e.clientX, e.clientY]; $('cardView').setPointerCapture(e.pointerId); } };
$('cardView').onpointermove = (e) => {
  if (!from || !withOwn) return;
  const k = 1080 / $('cardView').clientWidth;
  own.x += (e.clientX - from[0]) * k;
  own.y += (e.clientY - from[1]) * k;
  from = [e.clientX, e.clientY];
  drawCard();
};
$('cardView').onpointerup = $('cardView').onpointercancel = () => { from = null; };
async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
}
// One button for every phone. An iPhone lets a page into Photos only through its own sheet («Save Image»);
// an Android phone puts a downloaded picture in its gallery. A browser inside another app may refuse both:
// then the picture is shown large, to be held and saved.
const IPHONE = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const INSIDE_APP = /; wv\)|Telegram|Instagram|FBAN|FBAV/.test(navigator.userAgent);
async function holdPicture() {
  const file = await ready;
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    $('holdPic').src = reader.result; // not a blob address: some phones cannot save those
    $('holdText').textContent = IPHONE ? 'انگشتت رو روی عکس نگه دار، بعد «Save to Photos» رو بزن.' : 'انگشتت رو روی عکس نگه دار، بعد «ذخیره‌ی تصویر» رو بزن. اگه نشد، از همین عکس اسکرین‌شات بگیر.';
    if (!$('saveBox').open) $('saveBox').showModal();
  };
  reader.readAsDataURL(file);
}
function download(file) {
  const url = URL.createObjectURL(file);
  el('a', { href: url, download: file.name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
$('holdClose').onclick = () => $('saveBox').close();
$('saveBox').onclick = (e) => { if (e.target === $('saveBox')) $('saveBox').close(); };
$('cardSave').onclick = async () => {
  const file = await ready;
  if (!file) return;
  $('cardNote').textContent = '';
  if (IPHONE) {
    if (!navigator.canShare?.({ files: [file] })) return holdPicture();
    $('cardNote').textContent = 'توی صفحه‌ای که باز شد «Save Image» رو بزن.';
    // the picture alone: with words beside it the sheet may leave «Save Image» out
    try { await navigator.share({ files: [file] }); $('cardNote').textContent = 'اگه «Save Image» رو زدی، عکس توی Photos گوشیته.'; } catch (e) { if (e.name === 'AbortError') $('cardNote').textContent = ''; else holdPicture(); }
    return;
  }
  if (INSIDE_APP) return holdPicture();
  download(file);
  $('cardNote').textContent = 'ذخیره شد! توی گالری گوشیت، پوشه‌ی Download.';
};
$('capCopy').onclick = async () => {
  if (await copy($('caption').value)) { $('capCopy').textContent = 'کپی شد'; return; }
  $('caption').select(); // no clipboard without HTTPS: leave it selected
};
$('cardSend').onclick = async () => {
  const file = await ready;
  if (!file) return;
  const text = $('caption').value;
  copy(text); // many messengers take only the picture, so the words also wait on the clipboard
  if (navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file], text }); $('cardNote').textContent = 'اگه کپشن کنار عکس نیومد، توی گروه بچسبونش؛ کپی شده.'; return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  $('cardSave').click();
};
$('cardNext').onclick = () => show('hill');

// ---------- the pages stay in their place: only up and down, no zoom ----------
// Safari on the iPhone ignores user-scalable=no, so two fingers and sideways drags are stopped here too
for (const t of ['gesturestart', 'gesturechange']) document.addEventListener(t, (e) => e.preventDefault(), { passive: false });
let touch = null;
document.addEventListener('touchstart', (e) => { touch = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
document.addEventListener('touchmove', (e) => {
  if (!e.cancelable) return;
  if (e.touches.length > 1) return e.preventDefault();
  if (!touch || e.target.closest?.('input, textarea')) return; // the zoom slider and moving inside a text
  const [x, y] = [Math.abs(e.touches[0].clientX - touch[0]), Math.abs(e.touches[0].clientY - touch[1])];
  if (x > 8 && x > y) e.preventDefault();
}, { passive: false });

// ---------- start ----------
// the table beyond the first part, down to the last person
let boardTurn = 0;
async function restOfBoard({ top, topCount }) {
  const turn = ++boardTurn;
  const all = [...top];
  if (all.length >= topCount) return;
  try {
    while (all.length < topCount) {
      const part = (await sure(`top?from=${all.length}`, undefined, 8000, 4)).top;
      if (!part.length || turn !== boardTurn) break;
      all.push(...part);
    }
  } catch {}
  if (turn !== boardTurn) return;
  state.top = all;
  if (step === 'hill') paintBoard();
}
async function refresh() {
  try {
    const fresh = await sure('state', undefined, 8000, 4);
    state = { ...state, ...fresh, top: [...fresh.top, ...(state.top || []).slice(fresh.top.length, fresh.topCount)] }; // the old rest stays until the new one is here
    restOfBoard(fresh);
  } catch { return; } // the page still works without the lists
  myCode = state.me?.code || '';
  known ??= state.last;
  paintLine();
  $('countLine').textContent = state.count ? `تا حالا ${fa(state.count)} نفر هل دادن` : '';
  const [[a, month], [b, last]] = [state.board.from.split(' '), state.board.to.split(' ')];
  for (const n of document.querySelectorAll('.days')) n.textContent = month === last ? `${a} تا ${b} ${last}` : `${state.board.from} تا ${state.board.to}`;
  if (step === 'hill') paintHill();
  for (const n of document.querySelectorAll('.talkN')) n.textContent = state.talkCount ? `${fa(state.talkCount)} نوشته` : '';
  if (step === 'wall' && !$('replyForm').contains(document.activeElement)) paintTalk(); // not under the fingers of somebody who is writing
  if (step === 'film') paintFilms();
}
setInterval(() => { if (!document.hidden && ['hill', 'film', 'name', 'wall', 'help'].includes(step)) refresh(); }, 40000);
setInterval(() => { if (!document.hidden && !['push', 'photo', 'done'].includes(step)) live(); }, 8000);

paintLine();
(async () => {
  // reloaded, or back from the invoice: the same page at the same place
  let { step: at, y } = history.state || {};
  if (at === 'done') at = 'hill'; // that answer is gone, the hill has the rest
  if (!$(at)?.matches('main > section') || (!me.first && !['name', 'wall', 'tell', 'hill', 'prize'].includes(at))) at = '';
  if (['film', 'wall', 'tell', 'bill', 'ask', 'push', 'photo'].includes(at)) { show(at, false, y); await refresh(); return scrollTo(0, y || 0); }
  show('name', !at);
  await refresh();
  // a slow answer must not pull back somebody who has already typed or moved on
  if (step !== 'name' || (document.activeElement === $('first') && $('first').value)) return;
  if (state.me && !me.first) keep({ first: state.me.first });
  if (at) return show(at === 'card' && !myCode ? 'hill' : at, false, y);
  const to = state.me && me.first ? 'hill' : me.first && me.step === 'wait' ? 'ask' : 'name';
  if (to === 'name') return;
  history.replaceState({ step: to, n: 0 }, '');
  show(to, false);
})();
