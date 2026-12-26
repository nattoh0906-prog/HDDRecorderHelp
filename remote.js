// リモコンの写真（remote.jpg、N2QAYB001182）と、その上で光らせるボタンの位置。
// 写真を幅300・高さ1430の目盛りで見たときの [中心x, 中心y, 幅, 高さ]
const REMOTE_SIZE = [300, 1430];
const BUTTONS = {
  power: [55, 87, 50, 56], tvpower: [55, 146, 50, 40], input: [54, 199, 50, 28], vol: [181, 166, 50, 92], mute: [245, 202, 50, 28],
  rew: [59, 542, 62, 60], play: [149, 542, 88, 60], ff: [239, 543, 62, 60],
  skipb: [59, 611, 62, 42], pause: [149, 611, 88, 42], skipf: [239, 612, 62, 42],
  back10: [59, 673, 62, 44], stop: [149, 673, 88, 44], next30: [239, 674, 62, 44],
  reclist: [150, 732, 70, 42], home: [235, 732, 70, 42],
  up: [149, 876, 48, 36], left: [98, 931, 40, 50], ok: [149, 926, 50, 50], right: [201, 931, 40, 50], down: [149, 978, 48, 36],
  sub: [49, 1027, 42, 42], back: [248, 1026, 42, 42],
  blue: [54, 1089, 50, 28], red: [118, 1089, 50, 28], green: [182, 1089, 50, 28], yellow: [245, 1089, 50, 28],
  chlist: [57, 882, 60, 100],
};
const ROUND = ['power', 'ok', 'sub', 'back'];
const NAMES = {
  power: '電源', tvpower: 'テレビ電源', input: 'テレビ入力切換', vol: '音量', mute: '消音', rew: '早戻し', play: '再生', ff: '早送り',
  skipb: '左のスキップ', pause: '一時停止', skipf: '右のスキップ', back10: '10秒戻し', stop: '停止', next30: '30秒送り', reclist: '録画一覧', home: 'ホーム',
  up: '上', down: '下', left: '左', right: '右', ok: '決定', sub: 'サブメニュー', back: '戻る', blue: '青', red: '赤', green: '緑', yellow: '黄', chlist: 'チャンネル録画一覧',
};
// 「チャンネル録画一覧」は弓なりのボタンなので、形を別に描く
const polar = (r, a) => [149 + r * Math.cos(a * Math.PI / 180), 926 + r * Math.sin(a * Math.PI / 180)].map(n => n.toFixed(1)).join(' ');
const CHLIST = `M${polar(123, 177)}A123 123 0 0 1 ${polar(123, 235)}L${polar(95, 235)}A95 95 0 0 0 ${polar(95, 177)}Z`;

let svgCount = 0;
function remoteSvg(on, crop) {
  const [W, H] = REMOTE_SIZE, id = 'r' + svgCount++;
  let box = `0 0 ${W} ${H}`;
  if (crop) {
    const e = f => on.map(k => f(...BUTTONS[k]));
    const x0 = Math.min(...e((x, y, w) => x - w / 2)), x1 = Math.max(...e((x, y, w) => x + w / 2));
    const y0 = Math.min(...e((x, y, w, h) => y - h / 2)), y1 = Math.max(...e((x, y, w, h) => y + h / 2));
    const w = Math.min(W, Math.max(210, x1 - x0 + 36)), h = Math.max(w * 1.05, y1 - y0 + 50);
    box = [Math.max(0, Math.min(W - w, (x0 + x1 - w) / 2)), Math.max(0, Math.min(H - h, (y0 + y1 - h) / 2)), w, h].join(' ');
  }
  const shape = (k, attr) => {
    if (k === 'chlist') return `<path ${attr} d="${CHLIST}"/>`;
    const [x, y, w, h] = BUTTONS[k];
    return `<rect ${attr} x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${ROUND.includes(k) ? w / 2 : 8}"/>`;
  };
  return `<svg class="remote" viewBox="${box}" role="img" aria-label="リモコンの写真。押すボタン：${on.map(k => NAMES[k]).join('、')}">` +
    `<clipPath id="${id}c"><path d="M9 45Q9 38 16 35Q80 12 149 11Q220 12 283 35Q291 38 291 45L292 1373Q292 1382 284 1386Q220 1418 145 1419Q75 1418 16 1388Q9 1384 9 1375Z"/></clipPath>` +
    `<mask id="${id}m"><path fill="#fff" d="M0 0h${W}v${H}H0z"/>${on.map(k => shape(k, 'fill="#000"')).join('')}</mask>` +
    `<g clip-path="url(#${id}c)"><image href="remote.jpg" width="${W}" height="${H}" preserveAspectRatio="none"/><path class="dim" mask="url(#${id}m)" d="M0 0h${W}v${H}H0z"/></g>` +
    `${on.map(k => shape(k, 'class="halo"')).join('')}</svg>`;
}
