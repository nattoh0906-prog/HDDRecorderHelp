// リモコンの絵（DMR-2X200 付属リモコンの配置）。位置を直すときは、ここの数字を変えます。
const REMOTE_SIZE = [300, 1250];
const DIAL = [149, 921]; // 丸い十字ボタンの中心
// [名前, 表示, 中心x, 中心y, 幅, 高さ, 色, ボタンの上に書く文字]  幅=高さなら丸
const BUTTONS = [
  ['power', '', 54, 81, 48, 48, 'green', '電源'],
  ['tvmode', '', 117, 81, 46, 20, 'white', 'テレビ操作'], ['disp', '', 181, 81, 46, 20, '', '画面表示'], ['open', '⏏', 245, 81, 46, 22, '', '開/閉'],
  ['tvpower', 'テレビ電源', 54, 139, 56, 28, 'light'], ['data', 'd', 245, 141, 46, 22, '', 'データ'],
  ['ch', '∧\n\nチャンネル\n\n∨', 117, 170, 50, 88], ['vol', '＋\n\n音量\n\n－', 181, 170, 46, 88],
  ['input', '', 54, 200, 46, 30, '', 'テレビ入力切換'], ['mute', '', 245, 200, 46, 30, '', '消音'],
  ['td', '地上', 54, 259, 44, 26, 'light'], ['bs', 'BS', 117, 259, 44, 26, 'light'], ['cs', 'CS', 181, 259, 44, 26, 'light'], ['nf', 'NETFLIX', 245, 259, 50, 26, 'white'],
  ...Array.from({ length: 12 }, (_, i) =>
    ['n' + (i + 1), String(i + 1), 63 + (i % 3) * 86, 308 + Math.floor(i / 3) * 53, 68, 38]),
  ['rew', '◀◀\n早戻し', 60, 542, 62, 46, 'light'], ['play', '▶ 再生\n1.3倍速', 149, 542, 88, 46, 'light'], ['ff', '▶▶\n早送り', 238, 542, 62, 46, 'light'],
  ['skipb', '▎◀◀\nスキップ', 60, 603, 60, 38, 'light'], ['pause', '❚❚ 一時停止', 149, 603, 88, 34, 'light'], ['skipf', '▶▶▎\nスキップ', 238, 603, 60, 38, 'light'],
  ['back10', '10秒戻し', 60, 668, 62, 38, 'light', 'はじめから(長押し)'], ['stop', '■ 停止', 149, 664, 88, 40, 'light'], ['next30', '30秒送り', 238, 668, 62, 38, 'light'],
  ['chset', 'チャンネル\n録画設定', 60, 733, 68, 40], ['reclist', '録画一覧', 149, 733, 72, 40], ['home', 'ホーム', 238, 733, 68, 40],
  ['onetouch', '', 46, 796, 38, 38, 'red', 'ワンタッチ予約録画'], ['pmenu', '', 252, 796, 38, 38, '', '再生メニュー'],
  ['up', '▲', 149, 872, 52, 40, 'dial'], ['left', '◀', 100, 921, 40, 52, 'dial'], ['right', '▶', 198, 921, 40, 52, 'dial'], ['down', '▼', 149, 970, 52, 40, 'dial'],
  ['ok', '決定', 149, 921, 54, 54],
  ['sub', 'S', 49, 1030, 40, 40, '', 'サブメニュー'], ['back', '↩', 249, 1030, 40, 40, '', '戻る'],
  ['blue', '', 54, 1092, 48, 22, 'blue', '青'], ['red', '', 117, 1092, 48, 22, 'red', '赤'], ['green', '', 181, 1092, 48, 22, 'green', '緑'], ['yellow', '', 245, 1092, 48, 22, 'yellow', '黄'],
  ['net', 'ネット', 54, 1142, 46, 20], ['erase', '消去', 117, 1142, 46, 20], ['voice', '音声', 181, 1142, 46, 20], ['cc', '字幕', 245, 1142, 46, 20],
  ['resv', '', 54, 1194, 46, 20, '', '予約確認'], ['drive', '', 117, 1194, 46, 20, '', 'HDD/BD'], ['find', '検索', 181, 1194, 46, 20, 'white'], ['mode', 'M', 245, 1194, 46, 20, '', '録画モード'],
];
// 丸いボタンを囲む、弓なりのボタン [名前, 表示, 始まりの角度, 終わりの角度]
const ARCS = [['chlist', 'チャンネル録画一覧', 178, 240], ['new', '新着番組', 244, 296, 'light'], ['guide', '番組表', 300, 362]];
const NAMES = { rew: '早戻し', play: '再生', ff: '早送り', skipb: 'スキップ（戻る側）', skipf: 'スキップ（進む側）', pause: '一時停止', stop: '停止',
  up: '上', down: '下', left: '左', right: '右', back: '戻る', sub: 'サブメニュー', ch: 'チャンネル', vol: '音量', chset: 'チャンネル録画設定' };
const nameOf = id => NAMES[id] || (ARCS.find(a => a[0] === id) || [])[1] || (b => b[7] || b[1])(BUTTONS.find(b => b[0] === id));

const polar = (r, a) => [DIAL[0] + r * Math.cos(a * Math.PI / 180), DIAL[1] + r * Math.sin(a * Math.PI / 180)].map(n => n.toFixed(1)).join(' ');
let svgCount = 0;
function remoteSvg(on, crop) {
  const [W, H] = REMOTE_SIZE, uid = 'r' + svgCount++;
  const boxes = [...BUTTONS.filter(b => on.includes(b[0])).map(([, , x, y, w, h, , cap]) => [x - w / 2, y - h / 2 - (cap ? 18 : 0), x + w / 2, y + h / 2]),
    ...(on.includes('chlist') ? [[26, 805, 95, 925]] : [])];
  let box = `0 0 ${W} ${H}`;
  if (crop && boxes.length) {
    const e = i => boxes.map(b => b[i]);
    const x0 = Math.min(...e(0)), y0 = Math.min(...e(1)), x1 = Math.max(...e(2)), y1 = Math.max(...e(3));
    let w = Math.max(200, x1 - x0 + 36), h = Math.max(w * 1.05, y1 - y0 + 36);
    w = Math.min(W, w);
    box = [Math.max(0, Math.min(W - w, (x0 + x1 - w) / 2)), Math.max(0, Math.min(H - h, (y0 + y1 - h) / 2)), w, h].join(' ');
  }
  const keys = BUTTONS.map(([id, text, x, y, w, h, c, cap]) => {
    const lines = text ? text.split('\n') : [], lit = on.includes(id), rx = w === h ? w / 2 : 7;
    const size = /^n\d/.test(id) ? 21 : id === 'reclist' || id === 'home' || id === 'ok' ? 16 : id === 'stop' ? 17 : id === 'pause' ? 13 : c === 'dial' ? 17 : lines[0]?.length > 4 && lines.length === 1 ? 10.5 : 12.5;
    const t = lines.map((s, i) => `<text x="${x}" y="${y + (i - (lines.length - 1) / 2) * 16}" font-size="${s === 'チャンネル' ? 10 : s === '1.3倍速' ? 11 : size}">${s}</text>`).join('');
    const label = cap ? `<text class="cap-t" x="${id === 'onetouch' ? 62 : id === 'back10' ? 64 : x}" y="${y - h / 2 - (lit ? 15 : 9)}" font-size="${cap.length > 5 ? 10 : 13}">${cap}</text>` : '';
    return `<g class="key ${c || ''} ${lit ? 'lit' : ''}">` +
      (lit ? `<rect class="halo" x="${x - w / 2 - 5}" y="${y - h / 2 - 5}" width="${w + 10}" height="${h + 10}" rx="${rx + 5}"/>` : '') +
      `<rect class="cap" x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${rx}"/>${t}${label}</g>`;
  }).join('');
  const arcs = ARCS.map(([id, text, a, b, c]) => {
    const lit = on.includes(id), d = `M${polar(121, a)}A121 121 0 0 1 ${polar(121, b)}L${polar(95, b)}A95 95 0 0 0 ${polar(95, a)}Z`;
    return `<g class="key ${c || ''} ${lit ? 'lit' : ''}">${lit ? `<path class="halo arc" d="${d}"/>` : ''}<path class="cap" d="${d}"/>` +
      `<path id="${uid}${id}" fill="none" d="M${polar(104, a)}A104 104 0 0 1 ${polar(104, b)}"/>` +
      `<text class="on-arc" font-size="${id === 'chlist' ? 12 : 15}"><textPath href="#${uid}${id}" startOffset="50%">${text}</textPath></text></g>`;
  }).join('');
  return `<svg class="remote" viewBox="${box}" role="img" aria-label="リモコンの絵。押すボタン：${on.map(nameOf).join('、')}">` +
    `<rect class="body" x="2" y="2" width="${W - 4}" height="${H - 4}" rx="30"/>${arcs}<circle class="dial-bg" cx="${DIAL[0]}" cy="${DIAL[1]}" r="82"/>${keys}</svg>`;
}
