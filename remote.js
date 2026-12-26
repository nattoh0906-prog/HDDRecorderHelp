// リモコンの写真（remote.webp、N2QAYB001182）と、その上で光らせるボタンの位置。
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

// 写真が届くまでの間に見せる、ごく小さなぼやけた写真
const TINY = 'data:image/webp;base64,UklGRrgDAABXRUJQVlA4IKwDAADQEQCdASoeAI4APu1mqU6ppaOiLjgMATAdiWUAy4l/CVVkzWfe1F1oFYGJ1vCaOtE8Af30KskTlfic8n+Z6DA26DvnRR1l/d5yb9ANU7/A66Ye59fNuqA+OKQrndz18h1g22t1uNlHZ/yzpwiGxFueoZBuGmtd4yDF4RicNtl7iq0XfJPPtIWu+l4iJlL+cJ1JbSW5+fUAAP7r0/UQMlKuGstpPXIWB4OvDSotMhHK5dufUCLgwcV/knNhsaD1UqXSw2my3NxuyjbcP21ghspSItdd6vrLhvM1ntPhr2tpLSFsRn+Iwa4qo4QiA2z/eLiB32ZtrDHKQMLdR2ePnd/jUuA6xg2RVJHoTrSJ5PozbiuQS4FAsnW/L+MzOnlGwalDKAYFNix0OlH1POxPNrosQlSc8IXL6pUoeaPx5N+1H4X6G2rg1XeglmhADIYb8T1e17En9wAxy2feaMBu9AIa9gtiYHd7KHc/5D99Cyqi+KpvaPETF4GxtJiTL9epBkw7eN2u3+x/O4uhDDapp7bXpc1/N5wlXaXThrNlZjnJXDAC5+/pMFiv25wsgPGwZr6KOlOpSRl2Ar1PrVvBGoCd5Sora3PlYGguxK2zhMYA5SoKL/vt1GQjGXFCrwkVwIz7DYSo/syHX2a2hswVkNBozQw5/IlbmV9cskgPd32f0OH+hHbN0YcXGZrWdE71EYY2GYvO870zEZbqgM426hV90UqENV02LcPq6xqIx2CWGyOhBA3g7ItIX6HZNDcE4H37ZM/H0wiY+/KybfXYMDbYypouWsvZ4/zjZis7LY6k7l1GNykxk3cdpnoAtIi7tP9CgPjAK9NCyRZkHQBasE4SgY7D4Z0r0S7FKpUOQgqtFU0YlwKAmDLHoh8mIScGqXPkDVeN6Qv3g6/FZIDLyOcT0Sqq+50ewj37X45CRWrYLph5UqnOrL5XszhyRpxCtCxZhlE7/rFfVlJRypheAXt0QsTf4CI/6HfSuEWHp32K959Ex+vtq1IPYlCrjq6/tszj3/iVWht7Z676d4XNcBY68ADUmkkAUQoKf9ETWmaSA5ZBGZ86h+HMfuFwXLLU1c/9gd+TPs1h8E+PXgzJl3XN4FnF1P8qbAKzVe2HfMY6cgmLSYX/EG6LmeOQjdnGu2W7DcLE5ObCO5GNomgI4jK5azumfIz8+lNq4zMGqs93YfTECmBTvmEOz2/pbTJIcvcVl/Cd5mURx8q2VcqbMlnFBbxAJUJusYlBmMAA';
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
    `<g clip-path="url(#${id}c)"><image href="${TINY}" width="${W}" height="${H}" preserveAspectRatio="none"/><image href="remote.webp" width="${W}" height="${H}" preserveAspectRatio="none"/><path class="dim" mask="url(#${id}m)" d="M0 0h${W}v${H}H0z"/></g>` +
    `${on.map(k => shape(k, 'class="halo"')).join('')}</svg>`;
}
