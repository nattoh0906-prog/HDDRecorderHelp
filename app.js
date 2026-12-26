{
const app = document.getElementById('app');

// ---------- テレビ画面の絵 ----------
const rows = ['映画「夏の手紙」', '<em>まとめ</em>ドラマ「港町の人々」', '映画「星をさがして」', '旅番組スペシャル'];
const list = (tab, pick) => `<div class="s-top">録画一覧</div><div class="s-tabs">${(tab === 3 ? ['すべて', 'ドラマ', '映画', '名前'] : ['USB-HDD', 'おまかせ', 'すべて']).map((x, i) =>
  `<span class="${i === tab ? 'sel' : ''}">${x}</span>`).join('')}</div>` +
  rows.map((r, i) => `<p class="${i === pick ? 'cur' : ''}">${r}</p>`).join('');
const TV = {
  list: () => list(2, 0),
  pick: () => list(want ? 0 : 2, 1),
  pickkid: () => list(3, 1),
  play: () => `<div class="s-play"><svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#f4a259" d="M0 0h320v130H0z"/><circle cx="235" cy="62" r="26" fill="#ffe3a3"/><path fill="#8a4f7d" d="M0 92l70-46 60 40 50-28 80 40 60-22v54H0z"/><path fill="#3a2a4d" d="M0 112l90-22 90 20 140-16v36H0z"/></svg><div class="s-bar"><span>▶︎ 再生</span><i></i><span>0:12</span></div></div>`,
};
// 実際の画面の写真（screens/）。[説明, 幅, 高さ]
// 録画一覧の上に並ぶタブの絵。from から to まで、1つずつ動く矢印を付ける
const tabs = (names, from, to, note) => {
  const w = 372 / names.length, mid = i => 4 + w * (i + .5), n = Math.abs(to - from), dir = Math.sign(to - from), h = n ? 134 : 98;
  return `<figure class="tv"><svg class="tabs" viewBox="0 0 380 ${h}" role="img" aria-label="${n ? `「${names[from]}」から${dir < 0 ? '左' : '右'}へ${n}つ動かすと「${names[to]}」` : `「${names[to]}」が選ばれている`}">
    <rect width="380" height="${h}" rx="8" fill="#d3d8e4"/><text x="12" y="21" class="l">録画一覧</text>${names.map((t, i) =>
      `<rect x="${mid(i) - w / 2 + 2}" y="38" width="${w - 4}" height="44" rx="6" fill="${i === to ? '#ffd21f' : '#fff'}" ${i === to ? 'stroke="#10222c" stroke-width="3"' : ''}/><text x="${mid(i)}" y="61" font-size="${names.length > 4 ? 13 : 16}">${t}</text>`).join('')}${
    Array.from({ length: n }, (_, k) => {
      const a = mid(from + dir * k) + dir * 6, z = mid(from + dir * (k + 1)) - dir * 6;
      return `<path class="a" d="M${a} 88Q${(a + z) / 2} 112 ${z - dir * 4} 95"/><path d="M${z} 86l${-dir * 14} 5 ${dir * 10} 9z" fill="#b3261e"/><text x="${(a + z) / 2}" y="120" fill="#b3261e">${k + 1}回</text>`;
    }).join('')}</svg><figcaption>${note}</figcaption></figure>`;
};
const LEFT = ['家じゅう', 'USB-HDD', 'おまかせ', 'すべて'];
// ホーム画面で「新着番組」から「初期設定／リモコン設定」まで動く道すじ
const homemap = () => `<figure class="tv"><svg class="tabs" viewBox="0 0 380 214" role="img" aria-label="「新着番組」から上へ1回、左へ2回動くと「初期設定／リモコン設定」">
  <rect width="380" height="214" rx="8" fill="#d3d8e4"/>${[['初期設定／', 'リモコン設定'], ['番組', 'ニュース'], ['スマホで', '楽しむ'], ['チャンネル', '録画設定'], ['音楽を', '聴く'], ['新着番組']].map((t, i) => {
    const x = 8 + i % 3 * 124, y = i < 3 ? 14 : 118, goal = i === 0, from = i === 5;
    return `<rect x="${x}" y="${y}" width="116" height="82" rx="6" fill="${goal ? '#ffd21f' : '#fff'}" ${goal || from ? 'stroke="#10222c" stroke-width="3"' : ''} ${from ? 'stroke-dasharray="7 5"' : ''}/>${t.map((l, j) => `<text x="${x + 58}" y="${y + (t.length > 1 ? 17 + j * 18 : 60)}" font-size="${goal ? 15 : 14}">${l}</text>`).join('')}`;
  }).join('')}<path class="a" d="M314 146V84M298 72H206M174 72H82"/><path d="M304 88l10-16 10 16zM208 62l-16 10 16 10zM84 62L68 72l16 10z" fill="#b3261e"/>
  <text x="341" y="107" fill="#b3261e">① 上</text><text x="252" y="107" fill="#b3261e">② 左</text><text x="128" y="107" fill="#b3261e">③ 左</text></svg>
  <figcaption>点線の「新着番組」から、黄色い所へ動きます。</figcaption></figure>`;
const TABS = {
  homeset: () => homemap() + tv('home'),
  taball: () => tabs(LEFT, 3, 3, '「すべて」＝レコーダーの中'),
  tabusb: () => tabs(LEFT, 3, 1, '黄色い所まで動けば大丈夫です。') + tv('usb1'),
  tabno: () => tabs(LEFT, 3, 1, '黄色い所まで動けば大丈夫です。') + tv('usbno'),
  tabkid: () => tabs(['すべて', '最新録画', 'ドラマ', '映画', '名前'], 0, 4, '名前のタブに、録画が入っています。'),
};
const PHOTOS = {
  input: ['テレビの入力切換の一覧。上から2番目の「Panasonic BD」が黄色く選ばれている', 720, 476],
  usb1: ['録画一覧の画面。上に並んだ中から「USB-HDD」が選ばれている', 1400, 788, '実際のテレビ画面です。番組名はぼかしています。'],
  ...Object.fromEntries([1, 2, 3].map(n => [`usb${n}no`, [`録画一覧の画面の上の部分。「USB-HDD：登録番号 ${n}」と出ている`, 760, 150, `画面の上の部分です。${n}番のHDDのとき`]])),
  movies: ['録画一覧に「映画」という名前のまとめが出ている', 760, 300, '「映画」の場所は、毎回変わります。'],
  ch: ['チャンネル録画一覧の画面。放送局ごとに、時間の順で番組が並んでいる', 1400, 805],
  chday: ['左の日付と、下の「青 前日」が赤い枠で囲まれている', 800, 392, '左の日付が、前の日に変わります。'],
  chcell: ['番組表の一部。選んでいる番組がオレンジ色になっている', 750, 312, 'オレンジ色が、今選んでいる番組です。'],
  pmenu: ['「再生メニュー」の画面。番組のまわりに、上は通常録画、右はシーン一覧、下は似たものおすすめ、左はすべて、と字が出ている', 1280, 720, '字は実際の画面です。番組は絵です。'],
  toscene: ['「再生メニュー」の画面の右側。縦に書かれた「シーン一覧」が赤い枠で囲まれている', 420, 300, '画面の右はしを大きくしたところです。'],
  scenes: ['シーン一覧。時刻と場面の名前が縦に並び、1つが黄色い枠で囲まれている', 516, 600, '実際の画面の右側です。番組名はぼかしています。'],
  home2: ['「ホーム」を押した直後の画面。「新着番組」が黄色い枠で囲まれている', 1200, 675],
  home: ['ホーム画面。「初期設定／リモコン設定」が黄色い枠で囲まれている', 1200, 675],
  set1: ['初期設定／リモコン設定の画面。「HDD／ディスク／USB-HDD設定」が選ばれている', 1000, 810],
  set2: ['HDD／ディスク／USB-HDD設定の画面。「USB-HDD設定」が選ばれている', 1000, 740],
  set3: ['USB-HDD設定の画面。「USB-HDDの取り外し」が選ばれている', 1000, 900],
  eject: ['取り外しの確認画面。「実行」が選ばれている', 1100, 765, '3番のときの画面です。'],
  ejectno: ['取り外しの確認画面。「登録番号は 3 です」の数字が赤い枠で囲まれている', 1100, 765, '例です。番号は毎回変わります。'],
  ready: ['「USB-HDDを安全に取り外す準備が出来ました」という画面', 1100, 690],
};
const photo = (k, [alt, w, h, cap = '実際のテレビ画面です。']) => `<figure class="tv p-${k}"><img src="screens/${k}.webp" decoding="sync" alt="${alt}" width="${w}" height="${h}"><figcaption>${cap}</figcaption></figure>`;
const drawn = k => `<figure class="tv"><div class="glass g-${k}" role="img" aria-label="テレビ画面のイメージ">${TV[k]()}</div><figcaption>画面はイメージです。実際と少し違います。</figcaption></figure>`;
const tv = k => TABS[k] ? TABS[k]() : k === 'usbask' ? photo('usb1no', [...PHOTOS.usb1no.slice(0, 3), '例です。番号は毎回変わります。']) : k === 'usbno' ? tv(`usb${want || 1}no`) : PHOTOS[k] ? photo(k, PHOTOS[k]) : drawn(k);

// ---------- リモコン（全体の位置 + 拡大） ----------
const ARROWS = ['up', 'down', 'left', 'right'];
const say = b => {
  const arrow = b.some(x => ARROWS.includes(x)), rest = b.filter(x => !ARROWS.includes(x)).map(x => NAMES[x].replace(/^(左の|右の)?(.+)/, '$1「$2」')).join('');
  return !arrow ? `${rest}${b.length > 1 ? 'のボタン' : 'を押す'}` : !rest ? '矢印を押す' : b[0] === 'reclist' ? `${rest}と矢印を押す` : `矢印で選んで${rest}を押す`;
};
const remote = (b, cap) => `<div class="rc"><div class="whole">${remoteSvg(b)}<small>場所</small></div><div class="zoom">${remoteSvg(b, true)}<small>${cap || say(b)}</small></div></div>`;

// ---------- USBハブの絵（差込口ごとにスイッチとランプ） ----------
// 見たいHDDの番号（1〜3）。選んでいないときは 0
let want = 0;
const setWant = n => { want = n; try { sessionStorage.setItem('want', n); } catch { /* 保存できない環境でも使える */ } };
try { want = +sessionStorage.getItem('want') || 0; } catch { /* 同上 */ }
// いまつながっていて、これから切るHDDの番号。画面を見て選んでもらう
let at = ''; // 手順の途中なら、その場所
let was = 0;
const setWas = n => { was = n; try { sessionStorage.setItem('was', n); } catch { /* 同上 */ } };
try { was = +sessionStorage.getItem('was') || 0; } catch { /* 同上 */ }
// 「録画さがし」で選んだ番組の場所。#memo-番号-ページ-順番(-まとめの中のページ-順番)-t題名 で受け取り、1日だけ覚える
let memo = null;
const keep = m => { memo = m; try { m ? localStorage.setItem('memo', JSON.stringify(m)) : localStorage.removeItem('memo'); } catch { /* 同上 */ } };
try { memo = JSON.parse(localStorage.getItem('memo')); } catch { /* 同上 */ }
const fresh = () => { if (memo && !(Date.now() - memo.at < 864e5)) keep(null); return memo; };
const receive = h => {
  const m = h.match(/^memo-([123])-(\d{1,3})-(\d{1,2})(?:-(\d{1,3})-(\d{1,2}))?(?:-t((?:[0-9a-f]{4}){1,14}))?$/);
  if (m) keep({ h: +m[1], p: +m[2], n: +m[3], fp: +m[4] || 0, fn: +m[5] || 0, t: (m[6] || '').replace(/.{4}/g, x => String.fromCharCode(parseInt(x, 16))), at: Date.now() });
  return !!m;
};
const esc = t => t.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const HDDS = ['1番', '2番', '3番'];
const HUB = {
  // [入っているスイッチ, 光らせるスイッチ, 説明, 例]
};
const hub = mode => {
  const n = want || 1;
  const [on, marks, alt, note] = mode === 'on' ? [n - 1, [n - 1], `左から${n}番目のスイッチだけを入れる`, `${want ? '' : '例：'}${n}番のHDDを見たいとき`] : mode === 'off' ? [-1, [(was || 3) - 1], `左から${was || 3}番目のスイッチを切る`, `${was ? '' : '例：'}${was || 3}番のスイッチを切ります`] : HUB[mode];
  return `<figure class="hub"><svg viewBox="0 0 380 216" role="img" aria-label="USBハブの絵。${alt}">
    <path d="M0 122h30" stroke="#1d1f21" stroke-width="12"/><rect x="22" y="56" width="354" height="154" rx="16" fill="#1d1f21"/>${[0, 1, 2, 3].map(i => {
      const x = 75 + i * 83, lit = marks.includes(i);
      return (HDDS[i] ? `<rect x="${x - 34}" y="4" width="68" height="36" rx="8" fill="#0b4f6c"/><text x="${x}" y="23" fill="#fff" font-size="19">${HDDS[i]}</text><path d="M${x} 40v45" stroke="#0b4f6c" stroke-width="7"/>`
        : `<text x="${x}" y="23" fill="#40545f" font-size="16">空き</text>`) +
        `<rect x="${x - 28}" y="68" width="56" height="7" rx="2" fill="#5a6170"/><rect x="${x - 26}" y="86" width="52" height="26" rx="3" fill="#c9ced2"/><rect x="${x - 21}" y="92" width="42" height="11" fill="#2463d1"/>` +
        `<rect x="${x - 28}" y="128" width="56" height="38" rx="4" fill="${lit ? '#ffd21f' : '#3b4045'}" stroke="#666" stroke-width="2"/>` +
        (lit ? `<rect class="halo" x="${x - 34}" y="122" width="68" height="50" rx="9"/>` : '') +
        `<text x="${x}" y="148" font-size="${mode === 'off' && lit ? 17 : 20}" fill="${lit ? '#10222c' : '#fff'}">${i === on ? '入' : mode === 'off' && lit ? '入→切' : '切'}</text>` +
        `<text x="${x}" y="190" font-size="13" fill="#fff">左から${i + 1}</text>`;
    }).join('')}</svg><figcaption>黒いUSBハブの絵です。${note}</figcaption></figure>`;
};

// ---------- 画面 ----------
const back = (h, t) => `<a class="back" href="#${h}">◀︎ ${t}</a>`;
const thumb = {
  find: '<svg viewBox="3 5 88 66" aria-hidden="true"><path stroke="#0b4f6c" stroke-width="10" stroke-linecap="round" d="M58 48l17 16"/><circle cx="43" cy="32" r="23" fill="#ffd21f" stroke="#0b4f6c" stroke-width="8"/><path fill="#0b4f6c" d="M31 23h24v5H31zM31 31h24v5H31zM31 39h15v5H31z"/></svg>',
  list: '<svg viewBox="0 0 64 48" aria-hidden="true"><rect class="a" width="64" height="42" rx="5"/><path class="b" d="M8 9h48v7H8z"/><path class="c" d="M8 20h34v5H8zM8 29h40v5H8z"/><path class="a" d="M20 44h24v4H20z"/></svg>',
  guide: '<svg viewBox="0 0 64 48" aria-hidden="true"><rect class="a" y="4" width="64" height="44" rx="5"/><path class="a" d="M14 0h6v8h-6zM44 0h6v8h-6z"/><path class="c" d="M7 16h14v12H7zM25 16h14v12H25zM43 16h14v12H43zM7 31h14v11H7zM43 31h14v11H43z"/><path class="b" d="M25 31h14v11H25z"/></svg>',
  play: '<svg viewBox="0 0 64 48" aria-hidden="true"><circle class="a" cx="32" cy="24" r="23"/><path class="b" d="M25 13l19 11-19 11z"/></svg>',
};
const card = (h, pic, t, d) => `<a class="card" href="#${h}">${thumb[pic]}<span><b>${t}</b><small>${d}</small></span></a>`;

function home() {
  return `${memo ? `<section class="keepbox"><h2>📌 覚えている番組</h2>${place()}
    <a class="btn go" href="#memo">覚えた番組を見る ▶︎</a><a class="btn go sub" href="#forget">✕ 覚えた番組を消す</a></section>` : ''}<h1>何をしますか？</h1>
  <nav class="cards" aria-label="したいこと">
    ${card('where', 'find', '番組名で選んで見る', '名前を入れる・一覧から選ぶ')}
    ${card('find', 'list', '種類で選んで見る', '映画・ドラマ・バラエティなど')}
    ${card('week-1', 'guide', GUIDES.week.title, GUIDES.week.short)}
    ${card('play', 'play', '早送り・一時停止', '見ている途中の操作')}
  </nav>
  <a class="help" href="#help">困ったとき<small>映らない・リモコンが効かない など</small></a>
  <a class="row" href="#hdd">外付けHDDの切り替えだけをする</a>
  <section class="find"><label for="q">言葉で調べる</label>
    <input id="q" type="search" placeholder="例：早送り、音、映らない" autocomplete="off"><div id="hits" aria-live="polite"></div></section>`;
}

function step(key, n) {
  const g = GUIDES[key], total = g.steps.length;
  if (key === 'hddsw' && n === 1) setWas(0);
  at = /^(hddsw|look|after)$/.test(key) && (n > 1 || key !== 'hddsw') && !g.steps[n - 1].end ? `${key}-${n}` : '';
  let s = g.steps[n - 1];
  // 番組を選ぶ手順で、覚えた場所を出す
  const ext = s.tv === 'pick' && key !== 'rec', here = ext && memo && want === memo.h;
  if (here) s = { ...s, b: ['skipb', 'skipf', 'up', 'down', 'ok'], cap: '「スキップ」でページ、上下で番組', d: '「スキップ」でページを動かし、上下で番組を選びます。' };
  const title = s.hub === 'on' && want ? `${want}番のスイッチを、1つだけ入れる` : s.hub === 'off' && was ? `この画面が出たら、${was}番のスイッチを切る` : s.t;
  // 切り替えの最後は「番組を見る」へ。ドラマをさがしている途中なら、そのHDDの中をさがす画面へ
  const last = key === 'hddsw' && n === total, found = key === 'after' && n === 2 && seekDrama;
  const [href, label] = last ? ['after-1', seekDrama ? '🎭 ドラマを選ぶ' : '📺 番組を見る'] : found ? [`drama-${want}`, '🎭 ドラマを選ぶ'] : [`${key}-${n + 1}`, 'できた。次へ'];
  return `<div class="stepview"><div class="head"><p class="where">${g.head || g.title}</p>
    <div class="dots" role="img" aria-label="全部で${total}つのうち${n}つめ">${g.steps.map((_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}<span>${n}／${total}</span></div>
    <h1>${title}</h1>${was && (s.tv === 'eject' || s.hub === 'off') ? `<p class="was">切るのは <b>${was}</b> 番</p>` : ''}${s.d ? `<p class="d">${s.d}</p>` : ''}${s.skip ? `<p class="skip">${s.skip}</p>` : ''}${s.warn ? `<p class="warn small">${s.warn}</p>` : ''}</div>
    ${here ? place() : s.tv === 'pick' ? seek : ''}<div class="pics">${s.end ? tv(s.tv) + (s.b ? remote(s.b, s.cap) : '') : (s.hub && s.tv ? tv(s.tv) : '') + (s.hub ? hub(s.hub) : '') + (s.b?.length ? remote(s.b, s.cap) : '') + (s.tv && !s.hub ? tv(s.tv) : '')}</div>
    ${want === 3 && !seekDrama && !here && ext ? '<a class="row" href="#movies">映画のさがし方</a>' : ''}
    ${s.end ? (g.note ? `<p class="warn">${g.note}</p>` : '') + `<div class="after">${g.after.map(([h, t]) => `<a class="row" href="#${h}">${t}</a>`).join('')}</div>` : ''}</div>
    <div class="nav${s.ask ? ' ask' : ''}">${n > 1 ? `<a class="btn sub" href="#${key}-${n - 1}">◀︎ 前へ</a>` : `<a class="btn sub" href="#${key === 'look' && seekDrama ? 'drama' : key === 'look' && want ? `usb-${want}` : g.from || 'top'}">◀︎ 前へ</a>`}
    ${s.ask ? [1, 2, 3].map(i => `<a class="btn" data-was="${i}" href="#${s.ask === 'look' ? seekDrama ? `drama-${i}` : (i === want || !want ? `${key}-${n + 1}` : 'hddsw-1') : i === want ? 'already' : `${key}-${n + 1}`}" aria-label="${i}番">${i}</a>`).join('')
      : s.end ? '<a class="btn" href="#top">おわる</a>' : `<a class="btn${last || found ? ' lit' : ''}" href="#${href}">${label} ▶︎</a>`}</div>`;
}

// よく使う操作は、リモコンのボタンと同じ並びの絵で選ぶ。[行き先, ボタンの字, 記号, したいこと]
const KEYS = [
  ['rew', '早戻し', 'M23 3v14l-10-7zM12 3v14L2 10z', '巻き戻す'], ['ff', '早送り', 'M3 3v14l10-7zM14 3v14l10-7z', '早送りする'],
  ['back10', '10秒戻し', '', '少し戻る'], ['skip30', '30秒送り', '', 'CMを飛ばす'],
  ['pause', '一時停止', 'M6 3h5v14H6zM15 3h5v14h-5z', '少し止める'], ['resume', '再生', 'M7 2v16l14-8z', 'ふつうに見る'],
  ['stop', '停止', 'M6 3h14v14H6z', 'やめる'], ['scene-1', '再生メニュー', '', '好きな場面へ'],
];
const play = () => `<h1>見ている途中の操作</h1>
  <div class="keys">${KEYS.map(([h, k, g, t]) => `<a href="#${h}"><i>${g ? `<svg viewBox="0 0 26 20" aria-hidden="true"><path d="${g}"/></svg>` : ''}${k}</i><b>${t}</b></a>`).join('')}</div>
  <h2>そのほか</h2>
  <div class="rows">${PLAY.filter(p => !p.hide && !KEYS.some(([h]) => h === p.id)).map(p => `<a class="row" href="#${p.id}">${p.t}</a>`).join('')}</div>`;
const playOne = p => back('play', 'ほかの操作') + `<h1>${p.t}</h1><p class="d">${p.d}</p>${remote(p.b)}`;

const goon = () => at ? `<a class="btn go" href="#${at}">${at.startsWith('hddsw') ? '切り替え' : '手順'}の続きに戻る ▶︎</a>` : '';
const help = () => `<h1>どうしましたか？</h1>${goon()}
  <div class="rows">${TROUBLE.map(t => `<a class="row" href="#${t.id}">${t.t}</a>`).join('')}</div>`;
const helpOne = t => back('help', 'ほかの困りごと') + `<h1>${t.t}</h1>${t.top ? `<p class="warn">${t.top}</p>` : ''}${t.toplink ? `<a class="row" href="#${t.toplink[0]}">${t.toplink[1]}</a>` : ''}<p class="d">${t.d || '上から順に試してください。'}</p>
  <ol class="fix">${t.s.map(x => `<li><span>${x}</span></li>`).join('')}</ol>${t.warn ? `<p class="warn">${t.warn}</p>` : ''}
  ${t.b ? remote(t.b) : ''}${t.tv ? tv(t.tv) : ''}${t.link ? `<a class="row" href="#${t.link[0]}">${t.link[1]}</a>` : ''}${goon()}`;

// 3台のHDDの絵。n を渡すとその1台を目立たせ、渡さなければ押して選べる
const disks = n => `<div class="disks">${[1, 2, 3].map(i => {
  const p = PLACES[i], inner = `<i>${i}</i><em aria-hidden="true">${p.icon}</em><b>${p.name}</b>`;
  return n ? `<div class="${[n].flat().includes(i) ? 'on' : 'off'}">${inner}</div>` : `<a href="#usb-${i}">${inner}</a>`;
}).join('')}</div>`;

// 番組がどのHDDにあるかは、別アプリ「録画さがし」で調べる
const FINDER = 'https://claude.ai/artifact/Y1V8hE1YuqAeHKi7ejNEDy';
const byName = `<a class="btn go" href="#where">🔍 番組名で選んで見る ▶︎</a>`;
const where = () => back('find', '選び直す') + `<h1>番組名で選んで見る</h1>
  <ol class="flow"><li><b>名前</b>を入れるか<b>一覧</b>を開く</li><li>見たい<b>番組</b>を選ぶ</li><li>案内どおり<b>リモコン</b>を押す</li></ol>
  <a class="btn go" href="${FINDER}" target="_blank" rel="noopener">番組を選ぶ画面へ ↗︎</a>
  <h2>番組が出たら、黄色いボタンを押す</h2>
  <a class="hit sample" href="${FINDER}" target="_blank" rel="noopener" aria-label="次の画面の見本。番組の下にある黄色い「この番組を見る」ボタンを押す。押すと、番組を選ぶ画面が開く"><small>次の画面の見本</small><b>番組の名前</b><p><i>USB-HDD 3</i>${spot(2, 4)}</p><p class="open">この番組を見る ▶︎</p><strong>👆 ここをタップ</strong></a>
  <a class="row" href="#find">出てこないときは、種類で選ぶ</a>
  <h2>HDDの番号がわかっているとき</h2>${disks()}`;

const spot = (p, n) => `<span><em>${p}</em>ページ目</span><span>上から<em>${n}</em>番目</span>`;
const page = n => `<svg width="60" height="100" viewBox="0 0 60 100" aria-hidden="true">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect x="2" y="${i * 11 - 9}" width="56" height="8" rx="2" fill="${i === n ? '#ffd21f' : '#4a5c9e'}"/>`).join('')}</svg>`;
const place = () => `<div class="hit spot"><div><b>${esc(memo.t) || '選んだ番組'}</b><p><i>${memo.h}番のHDD</i></p><p>${spot(memo.p, memo.n)}</p>${memo.fn ? `<p>「まとめ」を開いた中の</p><p>${spot(memo.fp, memo.fn)}</p>` : ''}</div>${page(memo.fn || memo.n)}</div>`;
const memoPage = () => back('where', '別の番組を選ぶ') + `<h1>📌 この番組を覚えました</h1>${place()}
  <a class="btn go" href="#look-1">覚えた番組を見る手順へ ▶︎</a>
  <p class="cap">この場所は、番組を選ぶときにもう一度出ます。録画が増えると、場所が少しずれることがあります。</p>
  <a class="row" href="#forget">✕ 覚えた番組を消す</a>`;
const forget = () => `<h1>覚えた番組を、消しますか？</h1>${place()}
  <p class="d">アプリが覚えた場所だけを消します。<b>録画は消えません。</b></p>
  <a class="btn go" href="#forgotten">消す</a><a class="btn go sub" href="#memo">消さない</a>`;

const seek = '<a class="row seek" href="#where">🔍 見つからない？ 番組名で選ぶ</a>';

const find = () => `<h1>何を見ますか？</h1>
  ${byName}
  <div class="tiles">${[['usb-3', '🎬', '映画', '3番'], ['drama', '🎭', 'ドラマ', '2番か3番'], ['usb-1', '😆', 'バラエティ', '1番'], ['rec-1', '🆕', '録画したばかり', 'レコーダーの中'], ['kid-1', '👦', '子どもの番組', 'レコーダーの中'], ['week-1', '📅', '最近2週間の民放', '日テレ・朝日・TBS・フジ']]
    .map(([h, e, t, d]) => `<a href="#${h}"><em aria-hidden="true">${e}</em><b>${t}</b><small>${d}</small></a>`).join('')}</div>`;

// ドラマは2番か3番。どちらかは見る人にわからないので、今つながっているほうから探す
let seekDrama = false;
const drama = () => back('find', '選び直す') + `<h1>ドラマは、2番か3番にあります</h1>${disks([2, 3])}
  ${byName}
  <h2>テレビの画面を見ながら選ぶとき</h2>
  <a class="btn go sub" href="#look-1">今つながっているHDDの中を見る ▶︎</a>`;
const dramaIn = n => n === 1
  ? `<h1>今は、1番のバラエティです</h1>${disks(1)}<p class="d">ドラマのHDDに切り替えます。まず3番、なければ2番を見ます。</p>
  <a class="btn go" href="#go-3">3番に切り替える ▶︎</a>`
  : `<h1>今は${n}番です。この中からさがします</h1>${disks(n)}${remote(['skipb', 'skipf', 'up', 'down'], '「スキップ」でページ、上下で番組')}
  <a class="btn go" href="#look-4">見つけた。番組を見る ▶︎</a>
  <a class="btn go sub" href="#go-${5 - n}">なかった。${5 - n}番に切り替える ▶︎</a>
  ${seek}`;

const usb = n => {
  const p = PLACES[n];
  return back('find', '選び直す') + `<h1>${p.t}</h1>${disks(n)}
  <a class="btn go" href="#look-1">テレビで見る手順へ ▶︎</a>
  ${p.more ? `<a class="row" href="#${p.more[0]}">${p.more[1]}</a>` : ''}
  ${p.movies ? `<a class="row" href="#movies">映画のさがし方</a>` : ''}`;
};
const folder = (t, d) => `<div><svg viewBox="0 0 150 104" role="img" aria-label="「${t}」のまとめ"><path d="M4 14q0-8 8-8h42l12 14h72q8 0 8 8v64q0 8-8 8H12q-8 0-8-8z" fill="#ffd21f" stroke="#a87f00" stroke-width="3"/><text x="75" y="64" text-anchor="middle" font-size="${t.length > 4 ? 15 : 30}" font-weight="700" fill="#10222c">${t}</text></svg><b>${d}</b></div>`;
const movies = () => back('usb-3', '3番のHDD') + `<h1>映画のさがし方</h1>
  <div class="folders">${folder('ハリー・ポッター', 'シリーズもの')}${folder('映画', 'それ以外は全部ここ')}</div>
  ${tv('movies')}
  <h2>見つからないときはページを動かす</h2>
  ${remote(['skipb', 'skipf'])}
  ${goon() || '<a class="btn go" href="#look-1">テレビで見る手順へ ▶︎</a>'}`;

// HDDの切り替えを途中でやめるとき。どこまで進んだかで、やめ方が変わる
const quit = n => {
  const go = GUIDES.hddsw.steps.findIndex(s => s.hub) + 1, ask = GUIDES.hddsw.steps.findIndex(s => s.ask) + 1;
  const resume = c => `<a class="btn go ${c}" href="#hddsw-${n}">切り替えを続ける ▶︎</a>`, top = c => `<a class="btn go ${c}" href="#top">最初の画面へ</a>`;
  if (n === GUIDES.hddsw.steps.length) return `<h1>${want ? want + '番の' : ''}スイッチは、入れましたか？</h1>
    <a class="btn go" href="#top">入れた。最初の画面へ</a><a class="btn go sub" href="#hddsw-${n}">まだ。手順に戻る ▶︎</a>`;
  if (n >= go) return `<h1>今やめると、外付けHDDが使えません</h1><p class="warn">あと少しです。最後まで進めてください。</p>
    ${resume('')}${top('sub')}`;
  return `<h1>テレビの画面を元に戻します</h1>${n >= ask
    ? `<p class="d">「キャンセル」を選んで、「決定」を押します。そのあと「戻る」を何回か押します。</p>${remote(['right', 'ok', 'back'])}<p class="warn">もう「実行」で決定したときは、やめずに続けてください。</p>`
    : `<p class="d">番組の画面に戻るまで、「戻る」を何回か押します。</p>${remote(['back'])}`}
    ${top('')}${resume('sub')}`;
};
const already = () => back(`hddsw-${GUIDES.hddsw.steps.findIndex(s => s.ask) + 1}`, '番号を選び直す') + `<h1>もう${want}番がつながっています</h1>${disks(want || 1)}
  <p class="d">切り替えなくて大丈夫です。「キャンセル」を選んで「決定」を押します。</p>${remote(['right', 'ok'])}
  <a class="btn go" href="#after-1">番組を見る ▶︎</a>`;

const hdd = () => `<h1>どのHDDに切り替えますか？</h1>
  ${disks()}
  <h2>切り替えの順番</h2>
  <ol class="flow"><li>画面で<b>取り外し</b></li><li>今のHDDを<b>「切」</b></li><li>次のHDDを<b>「入」</b></li></ol>
  ${hub('on')}
  <p class="warn">2つ同時に「入」にしないでください。しばらく使えなくなります。</p>
  <a class="row" href="#recover">エラーが出た・動かなくなった</a>`;

// ---------- 調べる ----------
const INDEX = [
  ...Object.entries(GUIDES).filter(([, g]) => !g.hide).map(([k, g]) => [g.start || k + '-1', g.title, g.words]),
  ...Object.entries(PLACES).map(([n, p]) => ['usb-' + n, p.t, p.words]),
  ...PLAY.map(p => [p.id, p.t, p.words + p.d]),
  ...TROUBLE.map(t => [t.id, t.t, t.words + t.s.join('')]),
  ['where', '番組名で選んで見る', '場所 さがす 題名 タイトル 検索 どこ 何番 録画さがし'],
  ['drama', 'ドラマは、2番か3番にあります', 'ドラマ 連続'],
  ['movies', '映画のさがし方', '映画 シリーズ フォルダ まとめ 3番'],
  ['hdd', '外付けHDDのしくみ', '外付け USB ハードディスク つなぎ替え'],
];
const norm = s => s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96));
function search(q) {
  const w = norm(q).split(/\s+/).filter(Boolean), box = document.getElementById('hits');
  if (!w.length) { box.innerHTML = ''; return; }
  const score = ([, t, d]) => w.every(x => norm(t + d).includes(x)) ? (w.some(x => norm(t).includes(x)) ? 2 : 1) : 0;
  const hit = INDEX.map(x => [score(x), x]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).slice(0, 5);
  box.innerHTML = hit.length ? hit.map(([, x]) => `<a class="row" href="#${x[0]}">${x[1]}</a>`).join('')
    : '<p>見つかりませんでした。短い言葉で試すか、「困ったとき」を見てください。</p>';
}

// ---------- 切り替え ----------
function view(h) {
  if (h === 'memo' && memo) { setWant(memo.h); seekDrama = false; at = ''; return memoPage(); }
  if (h === 'forget' && memo) return forget();
  const m = h.match(/^(rec|week|scene|hddsw|look|kid|after)-(\d+)$/);
  if (m && GUIDES[m[1]].steps[m[2] - 1]) return step(m[1], +m[2]);
  if (h === 'play') return play();
  if (h === 'help') return help();
  const u = h.match(/^usb-([123])$/);
  if (u) { setWant(+u[1]); seekDrama = false; at = ''; return usb(want); }
  const dr = h.match(/^drama-([123])$/);
  if (dr) { setWant(+dr[1]); seekDrama = true; return dramaIn(want); }
  if (!/^(rec|hddsw|look|kid|after)-/.test(h) && h !== 'recover' && h !== 'movies' && h !== 'already' && !h.startsWith('quit-') && !(at && (h === 'help' || TROUBLE.some(t => t.id === h)))) { setWant(0); at = ''; seekDrama = h === 'drama'; }
  const x = h.match(/^quit-(\d+)$/);
  if (x && GUIDES.hddsw.steps[x[1] - 1]) return quit(+x[1]);
  if (h === 'movies') return movies();
  if (h === 'already' && want) return already();
  if (h === 'drama') return drama();
  if (h === 'where') return where();
  if (h === 'find') return find();
  if (h === 'hdd') return hdd();
  const p = PLAY.find(x => x.id === h), t = TROUBLE.find(x => x.id === h);
  return p ? playOne(p) : t ? helpOne(t) : home();
}
// 言葉の途中で改行しない（iPhone の Safari には自動の機能がないため、区切りを入れる）
const words = window.Intl?.Segmenter && new Intl.Segmenter('ja', { granularity: 'word' });
function phrase(el) {
  if (!words) return;
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), texts = [];
  while (walk.nextNode()) texts.push(walk.currentNode);
  for (const node of texts) {
    const out = document.createDocumentFragment();
    let prev = '';
    for (const { segment: w } of words.segment(node.data)) {
      const stick = /^[ぁ-んー、。」）？・／]+$/.test(w) && !/[、。」）]$/.test(prev) || /^[、。」）？・／]/.test(w) || /[「（]$/.test(prev) || (/^[0-9０-９A-Z-]+$/i.test(prev));
      if (prev && !stick) out.append(document.createElement('wbr'));
      out.append(w);
      prev = w;
    }
    node.replaceWith(out);
  }
  el.classList.add('phrase');
}
const strip = document.getElementById('memo');
const tabbar = document.getElementById('tabs');
const MENU = [
  ['top', '最初', 'M12 3 2 12h3v9h5v-6h4v6h5v-9h3z'],
  ['find', '見る', 'M3 4h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM10 7v8l6-4zM8 20h8v2H8z'],
  ['play', '操作', 'M2 5l8 7-8 7zM12 5h3.5v14H12zM18 5h3.5v14H18z'],
  ['help', '困った', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM10.8 6h2.6v8h-2.6zM10.8 15.6h2.6v2.6h-2.6z'],
];
const foot = document.getElementById('foot');
// ページの下のほうが画面の外にはみ出して表示されたら、その分だけ下のメニューを持ち上げる
if (window.parent !== window) {
  let cut = 0;
  const lift = () => {
    // iPhone のホーム画面から開いた直後は、表示枠が画面と同じ高さのまま、時計の帯の分だけ下にずれることがある。
    // 枠の高さ（画面の高さ − 上の約40の操作欄）で見分ける。ふつうのときは、さらに帯の分だけ低い
    const { width: w, height: h } = screen, gap = h - innerHeight;
    const clock = h <= 736 ? 20 : [852, 932].includes(h) ? 59 : [874, 912, 956].includes(h) ? 62 : 47;
    const slid = /iPhone/.test(navigator.userAgent) && h > w && innerWidth <= w && gap >= 28 && gap <= 52 ? clock : 0;
    document.documentElement.style.setProperty('--lift', `${Math.max(cut, slid)}px`);
  };
  addEventListener('resize', lift);
  lift();
  if (window.IntersectionObserver) new IntersectionObserver(es => {
    const { boundingClientRect: a, intersectionRect: b } = es.at(-1), over = b.height ? Math.round(a.bottom - b.bottom) : 0;
    cut = over > 3 && over < 160 ? over : 0;
    lift();
  }, { threshold: Array.from({ length: 201 }, (_, i) => i / 200) }).observe(document.body);
}
let first = true;
function draw() {
  const h = location.hash.slice(1);
  const go = h.match(/^go-([23])$/);
  if (go) { setWant(+go[1]); location.replace('#hddsw-1'); return; }
  if (receive(h)) { location.replace('#memo'); return; }
  if (h === 'forgotten') { keep(null); location.replace('#top'); return; }
  fresh();
  app.innerHTML = view(h);
  foot.replaceChildren(...app.querySelectorAll('.nav'));
  // 下のタブ。HDDの切り替え中は、いきなり離れず案内をはさむ
  const step = h.match(/^hddsw-(\d+)$/), busy = step && +step[1] > 1;
  const now = app.querySelector('.cards') ? 'top' : h === 'play' || /^scene-/.test(h) || PLAY.some(p => p.id === h) ? 'play' : h === 'help' || TROUBLE.some(t => t.id === h) ? 'help' : 'find';
  tabbar.innerHTML = MENU.map(([k, t, d]) => `<a href="#${busy && k !== 'help' ? `quit-${step[1]}` : k}"${k === now ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg>${t}</a>`).join('');
  // 覚えた番組の場所は、いつも上に出しておく（HDDの切り替え中は、押しても離れない）
  strip.hidden = !memo || !!app.querySelector('.spot');
  if (!strip.hidden) {
    const text = `<b>${esc(memo.t) || '選んだ番組'}</b><span>${memo.h}番・${memo.p}ページ目・上から${memo.n}番目${memo.fn ? `（まとめの中 ${memo.fp}ページ目・上から${memo.fn}番目）` : ''}</span>`;
    strip.innerHTML = busy ? `<div>📌<p>${text}</p></div>` : `<a href="#memo">📌<p>${text}</p></a><a class="x" href="#forget" aria-label="覚えた番組を消す">✕<small>消す</small></a>`;
  }
  app.querySelectorAll('h1,h2,.tiles b,.disks b,.flow b,.card b,.card small,.d,.skip,.warn:not(:has(ul)),.warn li span,.fix li span').forEach(phrase);
  document.body.classList.toggle('stepping', /^(rec|week|scene|hddsw|look|after)-/.test(h));
  document.getElementById('scroll').scrollTop = 0;
  if (!first) app.focus({ preventScroll: true });
  first = false;
}
document.addEventListener('click', e => { const n = e.target.closest('[data-was]'); if (n) setWas(+n.dataset.was); });
addEventListener('hashchange', draw);
app.addEventListener('input', e => { if (e.target.id === 'q') search(e.target.value); });

const size = document.getElementById('size');
const setBig = on => {
  document.documentElement.classList.toggle('big', on);
  size.setAttribute('aria-pressed', on);
  size.textContent = on ? '文字をふつうに' : '文字を大きく';
};
try { setBig(localStorage.getItem('big') === '1'); } catch { /* 保存できない環境でも使える */ }
size.addEventListener('click', () => {
  const on = !document.documentElement.classList.contains('big');
  setBig(on);
  try { localStorage.setItem('big', on ? '1' : '0'); } catch { /* 同上 */ }
});
// リンクから開いたときは、いつも最初の画面から始める。番組の場所を受け取るリンクと、HDDの切り替えの途中だけは、そのまま開く
let opened = '1';
try { opened = sessionStorage.getItem('opened'); sessionStorage.setItem('opened', '1'); } catch { /* 保存できない環境でも使える */ }
if (!opened && location.hash && !/^#(memo|hddsw-)/.test(location.hash)) location.replace('#top');
draw();
// 写真は、使う前に1枚ずつ読み込んでおく（リモコンの写真は index.html で最初に読み込む）
const kept = [];
const warm = names => { if (!names.length) return; const i = new Image(); kept.push(i); i.onload = i.onerror = () => warm(names.slice(1)); i.src = names[0]; };
const warmAll = () => warm(['remote.webp', ...Object.keys(PHOTOS).map(k => `screens/${k}.webp`)]);
if (document.readyState === 'complete') warmAll(); else addEventListener('load', warmAll);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
