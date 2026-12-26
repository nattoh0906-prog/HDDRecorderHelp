{
const app = document.getElementById('app');

// ---------- テレビ画面の絵 ----------
const rows = ['映画「夏の手紙」', '<em>まとめ</em>ドラマ「港町の人々」', '映画「星をさがして」', '旅番組スペシャル'];
const list = (tab, pick) => `<div class="s-top">録画一覧</div><div class="s-tabs">${['USB-HDD', 'すべて', '未視聴'].map((x, i) =>
  `<span class="${i === tab ? 'sel' : ''}">${x}</span>`).join('')}</div>` +
  rows.map((r, i) => `<p class="${i === pick ? 'cur' : ''}">${r}</p>`).join('');
const guide = (day, pick, mark) => `<div class="s-day ${mark ? 'mark' : ''}"><span>青 前の日</span><b>${day}</b><span>赤 次の日</span></div>
  <div class="s-grid">${['A局', 'B局', 'C局', 'D局'].map(c => `<i>${c}</i>`).join('')}${
  ['ニュース', 'クイズ', 'アニメ', '料理', 'ドラマ', '音楽', 'バラエティ', '旅'].map((p, i) =>
    `<span class="${i === pick ? 'cur' : ''}">${p}</span>`).join('')}</div>`;
const TV = {
  input: () => `<div class="s-in"><b>入力切換</b><p>テレビ</p><p class="cur">HDMI（レコーダー）</p><p>HDMI</p></div>`,
  on: () => `<div class="s-mid">レコーダーの画面</div>`,
  list: () => list(1, 0),
  pick: () => list(1, 1),
  guide: () => guide('12月20日（日）', -1),
  day: () => guide('12月19日（土）', -1, true),
  cell: () => guide('12月19日（土）', 4),
  menu: () => `<div class="s-in"><p>先頭から再生</p><p>番組消去</p><p>番組編集</p><p class="cur">チャプター一覧へ</p></div>`,
  chaps: () => `<div class="s-top">チャプター一覧</div><div class="s-ch">${[1, 2, 3, 4, 5, 6].map(n => `<span class="${n === 3 ? 'cur' : ''}">場面${n}</span>`).join('')}</div>`,
  play: () => `<div class="s-play"><svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#f4a259" d="M0 0h320v130H0z"/><circle cx="235" cy="62" r="26" fill="#ffe3a3"/><path fill="#8a4f7d" d="M0 92l70-46 60 40 50-28 80 40 60-22v54H0z"/><path fill="#3a2a4d" d="M0 112l90-22 90 20 140-16v36H0z"/></svg><div class="s-bar"><span>▶ 再生</span><i></i><span>0:12</span></div></div>`,
};
// 実際の画面の写真（screens/）。[説明, 幅, 高さ]
const PHOTOS = {
  usb1: ['録画一覧の画面。上に並んだ中から「USB-HDD」が選ばれている', 1400, 788, '実際のテレビ画面です。番組名はぼかしています。'],
  usb1no: ['録画一覧の画面の上の部分。「USB-HDD：登録番号 1」と出ている', 760, 150, '画面の上の部分です。例：1番のHDD'],
  home: ['ホーム画面。「初期設定／リモコン設定」が黄色い枠で囲まれている', 1200, 675],
  set1: ['初期設定／リモコン設定の画面。「HDD／ディスク／USB-HDD設定」が選ばれている', 1000, 810],
  set2: ['HDD／ディスク／USB-HDD設定の画面。「USB-HDD設定」が選ばれている', 1000, 740],
  set3: ['USB-HDD設定の画面。「USB-HDDの取り外し」が選ばれている', 1000, 900],
  eject: ['取り外しの確認画面。「実行」が選ばれている', 1100, 765],
  ready: ['「USB-HDDを安全に取り外す準備が出来ました」という画面', 1100, 690],
};
const photo = (k, [alt, w, h, cap = '実際のテレビ画面です。']) => `<figure class="tv"><img src="screens/${k}.jpg" alt="${alt}" width="${w}" height="${h}"><figcaption>${cap}</figcaption></figure>`;
const drawn = k => `<figure class="tv"><div class="glass g-${k}" role="img" aria-label="テレビ画面のイメージ">${TV[k]()}</div><figcaption>画面はイメージです。実際と少し違います。</figcaption></figure>`;
const tv = k => PHOTOS[k] ? photo(k, PHOTOS[k]) : drawn(k);

// ---------- リモコン（全体の位置 + 拡大） ----------
const ARROWS = ['up', 'down', 'left', 'right'];
const say = b => {
  const arrow = b.some(x => ARROWS.includes(x)), rest = b.filter(x => !ARROWS.includes(x)).map(x => NAMES[x].replace(/^(左の|右の)?(.+)/, '$1「$2」')).join('');
  return !arrow ? `${rest}${b.length > 1 ? 'のボタン' : 'を押す'}` : !rest ? '矢印を押す' : b[0] === 'reclist' ? `${rest}と矢印を押す` : `矢印で選んで${rest}を押す`;
};
const remote = b => `<div class="rc"><div class="whole">${remoteSvg(b)}<small>場所</small></div><div class="zoom">${remoteSvg(b, true)}<small>${say(b)}</small></div></div>`;

// ---------- USBハブの絵（差込口ごとにスイッチとランプ） ----------
const HDDS = ['1番', '2番', '3番'];
const HUB = {
  // [入っているスイッチ, 光らせるスイッチ, 説明, 例]
  off: [-1, [2], 'ついているスイッチを切る', '例：3番のHDDを使っていたとき'],
  none: [-1, [], '全部のスイッチが切れている', '全部「切」になっている'],
  on: [0, [0], '見たいHDDのスイッチを1つだけ入れる', '例：1番のHDDを見たいとき'],
};
const hub = mode => {
  const [on, marks, alt, note] = HUB[mode];
  return `<figure class="hub"><svg viewBox="0 0 380 216" role="img" aria-label="USBハブの絵。${alt}">
    <path d="M0 122h30" stroke="#1d1f21" stroke-width="12"/><rect x="22" y="56" width="354" height="154" rx="16" fill="#1d1f21"/>${[0, 1, 2, 3].map(i => {
      const x = 75 + i * 83, lit = marks.includes(i);
      return (HDDS[i] ? `<rect x="${x - 34}" y="4" width="68" height="36" rx="8" fill="#0b4f6c"/><text x="${x}" y="23" fill="#fff" font-size="19">${HDDS[i]}</text><path d="M${x} 40v45" stroke="#0b4f6c" stroke-width="7"/>`
        : `<text x="${x}" y="23" fill="#40545f" font-size="16">空き</text>`) +
        `<rect x="${x - 28}" y="68" width="56" height="7" rx="2" fill="#5a6170"/><rect x="${x - 26}" y="86" width="52" height="26" rx="3" fill="#c9ced2"/><rect x="${x - 21}" y="92" width="42" height="11" fill="#2463d1"/>` +
        `<rect x="${x - 28}" y="128" width="56" height="38" rx="4" fill="${lit ? '#ffd21f' : '#3b4045'}" stroke="#666" stroke-width="2"/>` +
        (lit ? `<rect class="halo" x="${x - 34}" y="122" width="68" height="50" rx="9"/>` : '') +
        `<text x="${x}" y="148" font-size="20" fill="${lit ? '#10222c' : '#fff'}">${i === on ? '入' : '切'}</text>` +
        `<text x="${x}" y="190" font-size="13" fill="#fff">左から${i + 1}</text>`;
    }).join('')}</svg><figcaption>黒いUSBハブの絵です。${note}</figcaption></figure>`;
};

// ---------- 画面 ----------
const back = (h, t) => `<a class="back" href="#${h}">◀ ${t}</a>`;
const thumb = {
  list: '<svg viewBox="0 0 64 48" aria-hidden="true"><rect class="a" width="64" height="42" rx="5"/><path class="b" d="M8 9h48v7H8z"/><path class="c" d="M8 20h34v5H8zM8 29h40v5H8z"/><path class="a" d="M20 44h24v4H20z"/></svg>',
  guide: '<svg viewBox="0 0 64 48" aria-hidden="true"><rect class="a" y="4" width="64" height="44" rx="5"/><path class="a" d="M14 0h6v8h-6zM44 0h6v8h-6z"/><path class="c" d="M7 16h14v12H7zM25 16h14v12H25zM43 16h14v12H43zM7 31h14v11H7zM43 31h14v11H43z"/><path class="b" d="M25 31h14v11H25z"/></svg>',
  play: '<svg viewBox="0 0 64 48" aria-hidden="true"><circle class="a" cx="32" cy="24" r="23"/><path class="b" d="M25 13l19 11-19 11z"/></svg>',
  hdd: '<svg viewBox="0 0 64 48" aria-hidden="true"><rect class="a" x="2" y="6" width="36" height="36" rx="5"/><path class="c" d="M8 13h24v4H8z"/><circle class="b" cx="30" cy="34" r="3.5"/><path class="l" d="M38 24h8v0h6"/><path class="a" d="M50 16h12v16H50z"/></svg>',
};
const card = (h, pic, t, d) => `<a class="card" href="#${h}">${thumb[pic]}<span><b>${t}</b><small>${d}</small></span></a>`;

function home() {
  return `<h1>何をしますか？</h1>
  <nav class="cards" aria-label="したいこと">
    ${Object.entries(GUIDES).filter(([, g]) => g.pic).map(([k, g]) => card(k + '-1', g.pic, g.title, g.short)).join('')}
    ${card('play', 'play', '早送り・巻戻し・一時停止', '番組を見ている途中の操作')}
    ${card('hdd', 'hdd', '外付けHDDを切り替える', '見たい番組が別のHDDにあるとき')}
  </nav>
  <a class="help" href="#help">困ったとき<small>映らない・リモコンが効かない など</small></a>
  <section class="find"><label for="q">言葉で調べる</label>
    <input id="q" type="search" placeholder="例：早送り、音、映らない" autocomplete="off"><div id="hits" aria-live="polite"></div></section>`;
}

function step(key, n) {
  const g = GUIDES[key], s = g.steps[n - 1], total = g.steps.length;
  return `<div class="stepview"><div class="head"><p class="where">${g.title}</p>
    <div class="dots" role="img" aria-label="全部で${total}つのうち${n}つめ">${g.steps.map((_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}<span>${n}／${total}</span></div>
    <h1>${s.t}</h1><p class="d">${s.d}</p>${s.skip ? `<p class="skip">${s.skip}</p>` : ''}${s.warn ? `<p class="warn small">${s.warn}</p>` : ''}</div>
    <div class="pics">${s.end ? tv(s.tv) + (s.b ? remote(s.b) : '') : (s.hub && s.tv ? tv(s.tv) : '') + (s.hub ? hub(s.hub) : '') + (s.b ? remote(s.b) : '') + (s.tv && !s.hub ? tv(s.tv) : '')}</div>
    ${s.end ? (g.note ? `<p class="warn">${g.note}</p>` : '') + `<div class="after">${g.after.map(([h, t]) => `<a class="row" href="#${h}">${t}</a>`).join('')}</div>` : ''}</div>
    <div class="nav">${n > 1 ? `<a class="btn sub" href="#${key}-${n - 1}">◀ 前へ</a>` : `<a class="btn sub" href="#${g.from || 'top'}">◀ 前へ</a>`}
    ${s.end ? '<a class="btn" href="#top">おわる</a>' : `<a class="btn" href="#${key}-${n + 1}">できた。次へ ▶</a>`}</div>`;
}

const play = () => back('top', '最初の画面') + `<h1>番組を見ている途中の操作</h1><p class="d">したいことを選ぶと、押すボタンが出ます。</p>
  <div class="rows">${PLAY.map(p => `<a class="row" href="#${p.id}">${p.t}</a>`).join('')}<a class="row" href="#chap-1">チャプターの一覧から見る</a></div>`;
const playOne = p => back('play', 'ほかの操作') + `<h1>${p.t}</h1><p class="d">${p.d}</p>${remote(p.b)}`;

const help = () => back('top', '最初の画面') + `<h1>どうしましたか？</h1>
  <div class="rows">${TROUBLE.map(t => `<a class="row" href="#${t.id}">${t.t}</a>`).join('')}</div>`;
const helpOne = t => back('help', 'ほかの困りごと') + `<h1>${t.t}</h1>${t.top ? `<p class="warn">${t.top}</p>` : ''}${t.toplink ? `<a class="row" href="#${t.toplink[0]}">${t.toplink[1]}</a>` : ''}<p class="d">${t.d || '上から順に試してください。'}</p>
  <ol class="fix">${t.s.map(x => `<li><span>${x}</span></li>`).join('')}</ol>${t.warn ? `<p class="warn">${t.warn}</p>` : ''}
  ${t.b ? remote(t.b) : ''}${t.link ? `<a class="row" href="#${t.link[0]}">${t.link[1]}</a>` : ''}`;

const hdd = () => back('top', '最初の画面') + `<h1>外付けHDDは、1台ずつしか使えません</h1>
  <p class="d">外付けHDDは3台あります。黒いUSBハブのスイッチで、どれか1台だけを使います。</p>
  ${hub('on')}
  <div class="warn"><p>必ず守ってください</p><ul>
    <li><span>先に、レコーダーの画面で「USB-HDDの取り外し」をする。</span></li>
    <li><span>スイッチを全部「切」にしてから、1つだけ「入」にする。</span></li>
    <li><span>2つ同時に「入」にしない。エラーになり、しばらく使えなくなります。</span></li></ul></div>
  <h2>今つながっているHDDの調べ方</h2>
  <p class="d">「録画一覧」を押し、左右のボタンで「USB-HDD」を選ぶと、上に番号が出ます。</p>
  ${tv('usb1no')}
  <a class="btn go" href="#hddsw-1">切り替えを始める ▶</a>
  <a class="row" href="#rec-3">いまつないでいるHDDの番組を見る</a>
  <a class="row" href="#recover">エラーが出た・動かなくなった</a>`;

// ---------- 調べる ----------
const INDEX = [
  ...Object.entries(GUIDES).map(([k, g]) => [k + '-1', g.title, g.words]),
  ...PLAY.map(p => [p.id, p.t, p.words + p.d]),
  ...TROUBLE.map(t => [t.id, t.t, t.words + t.s.join('')]),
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
  const m = h.match(/^(rec|week|chap|hddsw)-(\d+)$/);
  if (m && GUIDES[m[1]].steps[m[2] - 1]) return step(m[1], +m[2]);
  if (h === 'play') return play();
  if (h === 'help') return help();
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
let first = true;
function draw() {
  const h = location.hash.slice(1);
  app.innerHTML = view(h);
  app.querySelectorAll('h1,.card b,.card small,.d,.skip,.warn:not(:has(ul)),.warn li span,.fix li span').forEach(phrase);
  document.body.classList.toggle('stepping', /^(rec|week|chap|hddsw)-/.test(h));
  scrollTo(0, 0);
  if (!first) app.focus({ preventScroll: true });
  first = false;
}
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
draw();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
