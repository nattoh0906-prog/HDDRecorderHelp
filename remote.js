// リモコンの写真（remote.jpg、N2QAYB001182）と、その上で光らせるボタンの位置。
// 写真を幅300・高さ1420の目盛りで見たときの [中心x, 中心y, 幅, 高さ]
const REMOTE_SIZE = [300, 1420];
const BUTTONS = {
  power: [55, 85, 52, 56], tvpower: [55, 143, 52, 38], input: [54, 203, 52, 34], vol: [182, 171, 54, 98], mute: [245, 204, 54, 36],
  rew: [60, 540, 66, 56], play: [150, 541, 92, 58], ff: [238, 543, 66, 58],
  skipb: [60, 607, 66, 40], pause: [150, 609, 92, 40], skipf: [238, 610, 66, 40],
  back10: [60, 668, 66, 44], stop: [150, 669, 92, 44], next30: [238, 670, 66, 44],
  reclist: [150, 731, 76, 44], home: [235, 733, 74, 44], pmenu: [249, 797, 46, 46],
  up: [150, 870, 48, 36], left: [99, 930, 38, 50], ok: [150, 923, 54, 54], right: [202, 930, 38, 50], down: [150, 977, 48, 36],
  sub: [48, 1026, 44, 44], back: [246, 1026, 44, 44],
  blue: [52, 1086, 52, 30], red: [117, 1086, 52, 30], green: [182, 1086, 52, 30], yellow: [246, 1086, 52, 30],
  chlist: [60, 876, 62, 100],
};
const ROUND = ['pmenu', 'power', 'ok', 'sub', 'back'];
const NAMES = {
  power: '電源', tvpower: 'テレビ電源', input: 'テレビ入力切換', vol: '音量', mute: '消音', rew: '早戻し', play: '再生', ff: '早送り',
  skipb: '左のスキップ', pause: '一時停止', skipf: '右のスキップ', back10: '10秒戻し', stop: '停止', next30: '30秒送り', reclist: '録画一覧', home: 'ホーム', pmenu: '再生メニュー',
  up: '上', down: '下', left: '左', right: '右', ok: '決定', sub: 'サブメニュー', back: '戻る', blue: '青', red: '赤', green: '緑', yellow: '黄', chlist: 'チャンネル録画一覧',
};
// 「チャンネル録画一覧」は弓なりのボタンなので、形を別に描く
const polar = (r, a) => [150 + r * Math.cos(a * Math.PI / 180), 923 + r * Math.sin(a * Math.PI / 180)].map(n => n.toFixed(1)).join(' ');
const CHLIST = `M${polar(121, 178)}A121 121 0 0 1 ${polar(121, 236)}L${polar(96, 236)}A96 96 0 0 0 ${polar(96, 178)}Z`;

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
    `<clipPath id="${id}c"><path d="M10 45Q10 35 16 32Q80 12 150 12Q220 12 282 34Q289 37 289 45L290 1362Q290 1371 283 1375Q220 1406 148 1407Q75 1407 14 1377Q8 1373 8 1364Z"/></clipPath>` +
    `<mask id="${id}m"><path fill="#fff" d="M0 0h${W}v${H}H0z"/>${on.map(k => shape(k, 'fill="#000"')).join('')}</mask>` +
    `<g clip-path="url(#${id}c)"><image href="remote.jpg" width="${W}" height="${H}" preserveAspectRatio="none"/><path class="dim" mask="url(#${id}m)" d="M0 0h${W}v${H}H0z"/></g>` +
    `${on.map(k => shape(k, 'class="halo"')).join('')}</svg>`;
}
