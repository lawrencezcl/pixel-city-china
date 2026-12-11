/* ==========================================================================
   World Pack: Shanghai — backdrop.js
   1280x720 High-Detail 3-Pass SceneComposer Panorama (Twilight Rose-Gold)
   Broadway Mansions, Waibaidu Bridge, Suzhou Creek, Huangpu River,
   Lujiazui Skyline (Oriental Pearl, Aurora, Jin Mao, SWFC, Shanghai Tower),
   Nanpu Spiral Bridge, The Bund Heritage Row, Nanjing Rd, Xintiandi Shikumen,
   Yu Garden Lotus Pond & Nine-Turn Zigzag Bridge, and Xiaolongbao Plaza.
   Key Light: Warm twilight sun/moon glow from upper-left (260, 88).
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.SceneComposer) return;

  const DEFAULT_PAL = {
    outline: '#161218',

    // Twilight plum-indigo to rose-gold sky bands
    skyTop: '#291e38',
    skyUpper: '#4a2f52',
    skyMid: '#8c4a64',
    skyWarm: '#c9726c',
    skyLow: '#f0ac7d',

    // Twilight clouds
    cloudShade: '#6d4766',
    cloudMid: '#c98082',
    cloudBright: '#f7c59e',
    cloudRim: '#ffeed4',

    // Huangpu River & Suzhou Creek
    riverCreek: '#1a2c40',
    riverDeep: '#1e3347',
    riverDark: '#28465c',
    riverMid: '#365c73',
    riverLight: '#4b768c',
    riverSparkle: '#ffd89c',

    // Granite, stone plazas & roads
    graniteCoping: '#d4c4b2',
    graniteLight: '#bfb0a0',
    graniteMid: '#918378',
    graniteDark: '#635852',
    asphalt: '#36333d',
    asphaltInner: '#423e4a',

    bundTileA: '#b8a898',
    bundTileB: '#a69688',
    bundTileC: '#c9baaa',
    bundGrid: '#7a6d64',

    nanjingTileA: '#635c66',
    nanjingTileB: '#544e57',
    nanjingTileC: '#736b75',
    nanjingGrid: '#3d3840',

    shikumenTileA: '#756760',
    shikumenTileB: '#665953',
    shikumenTileC: '#85766e',
    shikumenGrid: '#4a403c',

    yuTileA: '#a6998a',
    yuTileB: '#948779',
    yuTileC: '#b8ab9c',
    yuGrid: '#6e6359',

    railing: '#dfd2c0',
    railingDark: '#473e42',
    lampGlow: '#ffe08f',

    // Autumn Wutong plane tree & park greens
    turfDark: '#2f4a2e',
    turfMid: '#41633b',
    turfLight: '#587d48',
    wutongDark: '#78511e',
    wutongMid: '#c48c2d',
    wutongLight: '#ebb849',
    wutongRim: '#ffe48a',
    trunk: '#593b2a',
    trunkLight: '#7d5940'
  };

  // Multi-tone twilight atmospheric palettes for distant city skyline
  const SH_SKYLINE_PALETTES = [
    { shade: '#4c3e59', lit: '#786382', rim: '#c49aa6' }, // twilight plum-slate
    { shade: '#5c4657', lit: '#947078', rim: '#ebb09c' }, // warm dusk rose-stone
    { shade: '#3e5163', lit: '#637e91', rim: '#a8c2cf' }, // cool river indigo-steel
    { shade: '#66525e', lit: '#a18488', rim: '#f0c4a3' }, // muted champagne mauve
    { shade: '#485261', lit: '#758291', rim: '#cbd4de' }  // silver harbor glass
  ];

  // Twilight clouds framed around (260, 88) & Lujiazui skyline spires
  const TWILIGHT_CLOUDS = [
    { x: 78,   y: 112, s: 0.96 },
    { x: 334,  y: 62,  s: 0.84 },
    { x: 844,  y: 58,  s: 0.94 },
    { x: 1148, y: 92,  s: 1.06 }
  ];

  // Clipped Huangpu River + Suzhou Creek inlet polygon
  const WATER_CLIP_POLY = [
    [0, 260], [248, 260], [248, 288], [1280, 288], [1280, 408], [0, 408]
  ];

  // South-bank district plaza polygons for Pass 3 paving
  const BUND_PROMENADE_POLY = [
    [0, 412], [1280, 412], [1280, 448], [0, 448]
  ];
  const BUND_HERITAGE_POLY = [
    [18, 476], [34, 476], [34, 520], [346, 520],
    [346, 476], [420, 476], [420, 586], [18, 586]
  ];
  const NANJING_PLAZA_POLY = [
    [420, 476], [830, 476], [830, 594], [420, 594]
  ];
  const XINTIANDI_POLY = [
    [18, 588], [460, 588], [460, 708], [18, 708]
  ];
  const YU_NORTH_STRIP_POLY = [
    [830, 476], [1260, 476], [1260, 494], [830, 494]
  ];
  const YU_WEST_STRIP_POLY = [
    [830, 494], [874, 494], [874, 566], [830, 566]
  ];
  const YU_EAST_STRIP_POLY = [
    [1050, 494], [1260, 494], [1260, 566], [1050, 566]
  ];
  const YU_SOUTH_WING_POLY = [
    [830, 566], [1260, 566], [1260, 594], [830, 594]
  ];
  const XIAOLONGBAO_PLAZA_POLY = [
    [460, 594], [1260, 594], [1260, 708], [460, 708]
  ];

  // Crosswalks on Zhongshan E. 1st Rd (y = 450..470)
  const CROSSWALK_XS = [210, 480, 640, 920];

  // Bund riverfront Art Deco lamp coordinates along y = 413 (synced 1:1 with flickerLights)
  const BUND_LAMP_XS = [76, 176, 276, 420, 540, 680, 820, 980, 1140];

  function getPal(cfg) {
    return (cfg && cfg.palette) ? cfg.palette : DEFAULT_PAL;
  }

  function outCol(p) {
    return (p && p.outline) || DEFAULT_PAL.outline;
  }

  function ri(v) {
    return Math.round(v);
  }

  function fillPolyInt(ctx, du, pts, fillCol, strokeCol) {
    if (!pts || pts.length < 3) return;
    const snapped = new Array(pts.length);
    for (let i = 0; i < pts.length; i++) {
      snapped[i] = [Math.round(pts[i][0]), Math.round(pts[i][1])];
    }
    if (fillCol) {
      ctx.fillStyle = fillCol;
      if (du && typeof du.fillPoly === 'function') {
        du.fillPoly(ctx, snapped);
      } else {
        ctx.beginPath();
        ctx.moveTo(snapped[0][0], snapped[0][1]);
        for (let i = 1; i < snapped.length; i++) ctx.lineTo(snapped[i][0], snapped[i][1]);
        ctx.closePath();
        ctx.fill();
      }
    }
    if (strokeCol) {
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(snapped[0][0], snapped[0][1]);
      for (let i = 1; i < snapped.length; i++) ctx.lineTo(snapped[i][0], snapped[i][1]);
      ctx.closePath();
      ctx.stroke();
    }
  }

  function drawLineInt(ctx, x1, y1, x2, y2, w, col, du) {
    const ax = Math.round(x1);
    const ay = Math.round(y1);
    const bx = Math.round(x2);
    const by = Math.round(y2);
    if (du && typeof du.drawLineThick === 'function') {
      du.drawLineThick(ctx, ax, ay, bx, by, w || 1, col);
      return;
    }
    ctx.strokeStyle = col;
    ctx.lineWidth = w || 1;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.stroke();
  }

  function fillEllipseInt(ctx, du, cx, cy, rx, ry, col) {
    if (col) ctx.fillStyle = col;
    const icx = Math.round(cx);
    const icy = Math.round(cy);
    const irx = Math.round(rx);
    const iry = Math.round(ry);
    if (du && typeof du.fillPixelEllipse === 'function') {
      du.fillPixelEllipse(ctx, icx, icy, irx, iry);
      return;
    }
    for (let dy = -iry; dy <= iry; dy += 2) {
      const ratio = dy / Math.max(1, iry);
      const span = Math.floor(irx * Math.sqrt(Math.max(0, 1 - ratio * ratio)));
      if (span > 0) ctx.fillRect(icx - span, icy + dy, span * 2, 2);
    }
  }

  function fillDiscInt(ctx, du, cx, cy, r, col) {
    if (col) ctx.fillStyle = col;
    const icx = Math.round(cx);
    const icy = Math.round(cy);
    const ir = Math.round(r);
    if (du && typeof du.fillPixelDisc1px === 'function') {
      du.fillPixelDisc1px(ctx, icx, icy, ir);
      return;
    }
    for (let dy = -ir; dy <= ir; dy++) {
      const span = Math.floor(Math.sqrt(Math.max(0, ir * ir - dy * dy)));
      if (span > 0) ctx.fillRect(icx - span, icy + dy, span * 2, 1);
    }
  }

  // ==========================================================================
  // PASS 1 HELPERS: Sky, Atmosphere, Suzhou Creek, Huangpu River & South Ground
  // ==========================================================================

  function drawSkyAndAtmosphere(ctx, W, p, du, sky) {
    const skyTop = p.skyTop || DEFAULT_PAL.skyTop;
    const skyUpper = p.skyUpper || DEFAULT_PAL.skyUpper;
    const skyMid = p.skyMid || DEFAULT_PAL.skyMid;
    const skyWarm = p.skyLow || DEFAULT_PAL.skyWarm;
    const skyLow = p.skyHorizon || DEFAULT_PAL.skyLow;

    // 5 stepped twilight plum-indigo -> rose-gold sky bands + Bayer dither seams
    if (sky && typeof sky.drawSkyBands === 'function') {
      sky.drawSkyBands(ctx, W, [
        { y: 0,   h: 44, col: skyTop },
        { y: 44,  h: 46, col: skyUpper },
        { y: 90,  h: 48, col: skyMid },
        { y: 138, h: 46, col: skyWarm },
        { y: 184, h: 94, col: skyLow }
      ], [
        { y: 38,  h: 12, col: skyUpper, threshold: 0.64 },
        { y: 84,  h: 12, col: skyMid,   threshold: 0.64 },
        { y: 132, h: 12, col: skyWarm,  threshold: 0.64 },
        { y: 178, h: 12, col: skyLow,   threshold: 0.64 }
      ]);
    } else {
      ctx.fillStyle = skyTop;   ctx.fillRect(0, 0, W, 44);
      ctx.fillStyle = skyUpper; ctx.fillRect(0, 44, W, 46);
      ctx.fillStyle = skyMid;   ctx.fillRect(0, 90, W, 48);
      ctx.fillStyle = skyWarm;  ctx.fillRect(0, 138, W, 46);
      ctx.fillStyle = skyLow;   ctx.fillRect(0, 184, W, 94);
    }

    // Upper-sky early twilight stars kept clear of the (260, 88) solar halo
    if (sky && typeof sky.drawStars === 'function') {
      sky.drawStars(ctx, 14, 8, 172, 66, 12, 23, ['#fff6e8', '#d8d4ff', '#ffd9c2']);
      sky.drawStars(ctx, 368, 6, 896, 64, 34, 67, ['#fff6e8', '#d8d4ff', '#ffd9c2', '#f7e5c6']);
    }

    // Warm rose-gold twilight key-light sun/moon glow at (260, 88)
    if (sky && typeof sky.drawCelestialGlow === 'function') {
      sky.drawCelestialGlow(ctx, 260, 88, [
        { rx: 224, ry: 74, col: '#e8967d', alpha: 0.14 },
        { rx: 156, ry: 52, col: '#f7b988', alpha: 0.18 },
        { rx: 94,  ry: 32, col: '#ffd99e', alpha: 0.25 },
        { rx: 42,  ry: 18, col: '#ffefc4', alpha: 0.36 },
        { rx: 15,  ry: 14, col: '#fff6d6', alpha: 0.86 },
        { rx: 10,  ry: 10, col: '#fffef2', alpha: 0.96 }
      ]);
    }

    // Layered twilight clouds with upper-left sunlit rim facing (260, 88)
    if (sky && typeof sky.drawClouds === 'function') {
      sky.drawClouds(ctx, TWILIGHT_CLOUDS, {
        cloudShade: p.cloudShade || DEFAULT_PAL.cloudShade,
        cloudMid: p.cloudMid || DEFAULT_PAL.cloudMid,
        cloudBright: p.cloudBright || DEFAULT_PAL.cloudBright
      });
    }
    ctx.fillStyle = p.cloudRim || DEFAULT_PAL.cloudRim;
    for (let i = 0; i < TWILIGHT_CLOUDS.length; i++) {
      const c = TWILIGHT_CLOUDS[i];
      const s = c.s;
      const rimDir = c.x > 260 ? -1 : 1;
      fillEllipseInt(
        ctx, du,
        Math.round(c.x + rimDir * 14 * s),
        Math.round(c.y - 6 * s),
        Math.max(4, Math.round(18 * s)),
        Math.max(2, Math.round(4 * s)),
        null
      );
    }

    // Horizon warm apricot atmospheric mist behind Pudong & North Bund
    ctx.fillStyle = '#f5c798';
    ctx.globalAlpha = 0.28;
    ctx.fillRect(0, 198, W, 24);
    ctx.globalAlpha = 0.38;
    ctx.fillRect(0, 222, W, 26);
    ctx.globalAlpha = 1;
  }

  function drawNorthBankAndHorizonBase(ctx, W, p, du, terrain) {
    const out = outCol(p);

    // Subtle distant metropolitan haze silhouettes across the horizon (y = 212..274)
    if (terrain && typeof terrain.drawMountainLayers === 'function') {
      terrain.drawMountainLayers(ctx, [
        { x0: 0, x1: W, baseY: 236, amp: 8, col: '#825c6d', freq: 0.0085, bottomY: 276 },
        { x0: 0, x1: W, baseY: 248, amp: 6, col: '#634d63', freq: 0.0130, bottomY: 276 }
      ]);
    }

    // North-Bund / Hongkou ground terrace north of Suzhou Creek (x = 0..248, y = 242..260)
    ctx.fillStyle = '#4f4254';
    ctx.fillRect(0, 242, 248, 16);
    ctx.fillStyle = '#756368';
    ctx.fillRect(0, 252, 248, 6);

    // Pudong Lujiazui & Binjiang ground terrace (x = 248..1280, y = 248..288)
    ctx.fillStyle = '#473e54';
    ctx.fillRect(248, 248, W - 248, 24);
    // Pudong Binjiang riverside parkland turf strip (y = 270..281)
    ctx.fillStyle = p.turfDark || DEFAULT_PAL.turfDark;
    ctx.fillRect(248, 270, W - 248, 11);
    ctx.fillStyle = p.turfMid || DEFAULT_PAL.turfMid;
    ctx.fillRect(252, 272, W - 254, 7);
    // Binjiang riverside avenue & promenade (y = 281..288)
    ctx.fillStyle = out;
    ctx.fillRect(248, 280, W - 248, 8);
    ctx.fillStyle = '#5c5563';
    ctx.fillRect(248, 281, W - 248, 5);
    ctx.fillStyle = '#b5a496';
    ctx.fillRect(248, 285, W - 248, 3);
  }

  function drawHuangpuAndEmbankments(ctx, W, p, du, sky) {
    const out = outCol(p);
    const riverCreek = p.riverCreek || DEFAULT_PAL.riverCreek;
    const riverDeep = p.riverDeep || DEFAULT_PAL.riverDeep;
    const riverDark = p.riverDark || DEFAULT_PAL.riverDark;
    const riverMid = p.riverMid || DEFAULT_PAL.riverMid;
    const riverLight = p.riverLight || DEFAULT_PAL.riverLight;
    const coping = p.graniteCoping || DEFAULT_PAL.graniteCoping;
    const graniteMid = p.graniteMid || DEFAULT_PAL.graniteMid;
    const graniteDark = p.graniteDark || DEFAULT_PAL.graniteDark;

    const drawWaterClipped = function () {
      if (sky && typeof sky.drawWaterBody === 'function') {
        sky.drawWaterBody(ctx, [
          { x: 0, y: 260, w: 248, h: 28, col: riverCreek },
          { x: 0, y: 288, w: W,   h: 24, col: riverDeep },
          { x: 0, y: 312, w: W,   h: 28, col: riverDark },
          { x: 0, y: 340, w: W,   h: 34, col: riverMid },
          { x: 0, y: 374, w: W,   h: 34, col: riverLight }
        ], {
          count: 440,
          x0: 0,
          width: W - 12,
          y0: 290,
          height: 112,
          sparkleMinX: 165,
          sparkleMaxX: 375,
          sparkleCol: p.riverSparkle || DEFAULT_PAL.riverSparkle,
          darkCol: '#17293b',
          lightCol: '#7ca6b8',
          seedA: 19,
          seedB: 37
        });
      } else {
        ctx.fillStyle = riverCreek; ctx.fillRect(0, 260, 248, 28);
        ctx.fillStyle = riverDeep;  ctx.fillRect(0, 288, W, 24);
        ctx.fillStyle = riverDark;  ctx.fillRect(0, 312, W, 28);
        ctx.fillStyle = riverMid;   ctx.fillRect(0, 340, W, 34);
        ctx.fillStyle = riverLight; ctx.fillRect(0, 374, W, 34);
      }

      if (du && typeof du.drawDitherSeam === 'function') {
        du.drawDitherSeam(ctx, 0, 284, 248, 6, riverDeep, 0.65);
        du.drawDitherSeam(ctx, 0, 307, W, 8, riverDark, 0.65);
        du.drawDitherSeam(ctx, 0, 335, W, 8, riverMid, 0.65);
        du.drawDitherSeam(ctx, 0, 369, W, 8, riverLight, 0.65);
      }

      // Warm twilight sun/moon shimmer beneath (260, 88)
      if (sky && typeof sky.drawWaterReflection === 'function') {
        sky.drawWaterReflection(ctx, 200, 290, 120, 114, '#f5b889', 0.22, 260);
      }

      // Subtle shoreline water AO shadows
      ctx.fillStyle = '#142333';
      ctx.globalAlpha = 0.44;
      ctx.fillRect(0, 260, 248, 4);
      ctx.fillRect(248, 288, W - 248, 5);
      ctx.fillRect(0, 404, W, 4);
      ctx.globalAlpha = 1;
    };

    if (du && typeof du.clipPoly === 'function') {
      du.clipPoly(ctx, WATER_CLIP_POLY, drawWaterClipped);
    } else {
      drawWaterClipped();
    }

    // North-Bank Granite River Walls (Suzhou Creek wall + Pudong Huangpu wall)
    const drawWall = function (sx, sy, sw) {
      if (sky && typeof sky.drawWaterfrontEmbankment === 'function') {
        sky.drawWaterfrontEmbankment(ctx, sx, sy, sw, [
          { h: 1, col: out },
          { h: 2, col: coping, dashCol: '#efe0cc', dashStep: 20, dashW: 8, dashH: 1 },
          { h: 3, col: graniteMid, dashCol: graniteDark, dashStep: 14, dashW: 1, dashH: 3 },
          { h: 1, col: out }
        ]);
      } else {
        ctx.fillStyle = coping;     ctx.fillRect(sx, sy + 1, sw, 2);
        ctx.fillStyle = graniteMid; ctx.fillRect(sx, sy + 3, sw, 3);
      }
    };
    drawWall(0, 255, 248);
    drawWall(246, 284, W - 246);
    // Vertical stone corner pier where Suzhou Creek meets the Huangpu River (x=245, y=256..291)
    ctx.fillStyle = out;
    ctx.fillRect(243, 255, 6, 36);
    ctx.fillStyle = coping;
    ctx.fillRect(244, 256, 4, 34);

    // South-Bank Bund Granite Flood Seawall & Promenade Lip (y = 404..412)
    if (sky && typeof sky.drawWaterfrontEmbankment === 'function') {
      sky.drawWaterfrontEmbankment(ctx, 0, 404, W, [
        { h: 1, col: out },
        { h: 2, col: '#ebdac4' },
        { h: 3, col: coping, dashCol: '#918378', dashStep: 18, dashW: 2, dashH: 2 },
        { h: 2, col: graniteMid, dashCol: graniteDark, dashStep: 16, dashW: 1, dashH: 2 },
        { h: 1, col: out }
      ]);
    } else {
      ctx.fillStyle = out;        ctx.fillRect(0, 404, W, 9);
      ctx.fillStyle = coping;     ctx.fillRect(0, 405, W, 5);
      ctx.fillStyle = graniteMid; ctx.fillRect(0, 410, W, 2);
    }

    // Projecting Granite Bund Signal Tower Pier Deck (x = 316..364, y = 398..414)
    ctx.fillStyle = out;
    ctx.fillRect(315, 398, 50, 16);
    ctx.fillStyle = graniteMid;
    ctx.fillRect(316, 399, 48, 14);
    ctx.fillStyle = coping;
    ctx.fillRect(316, 399, 48, 4);
    ctx.fillStyle = '#f5e8d6';
    ctx.fillRect(316, 399, 48, 1);
  }

  function drawYuGardenKoiPond(ctx, p, du) {
    const out = outCol(p);
    // Exact pond collider box: (874, 494, 176, 72) -> x=874..1050, y=494..566
    const x = 874;
    const y = 494;
    const w = 176;
    const h = 72;

    // Carved limestone outer pond coping
    ctx.fillStyle = out;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#9e9286';
    ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
    ctx.fillStyle = '#d6c8b6';
    ctx.fillRect(x + 1, y + 1, w - 2, 3);
    ctx.fillRect(x + 1, y + 1, 3, h - 2);

    // Recessed jade-teal pond water interior
    const px = x + 4;
    const py = y + 4;
    const pw = w - 8;
    const ph = h - 8;
    ctx.fillStyle = out;
    ctx.fillRect(px - 1, py - 1, pw + 2, ph + 2);
    ctx.fillStyle = '#204552';
    ctx.fillRect(px, py, pw, 16);
    ctx.fillStyle = '#2b5966';
    ctx.fillRect(px, py + 16, pw, 20);
    ctx.fillStyle = '#39707d';
    ctx.fillRect(px, py + 36, pw, ph - 36);

    // Subtle dither seams & sunlit water glints
    if (du && typeof du.drawDitherSeam === 'function') {
      du.drawDitherSeam(ctx, px, py + 13, pw, 6, '#2b5966', 0.65);
      du.drawDitherSeam(ctx, px, py + 33, pw, 6, '#39707d', 0.65);
    }
    ctx.fillStyle = '#75b5bd';
    ctx.fillRect(px + 10, py + 18, 12, 1);
    ctx.fillRect(px + 124, py + 24, 14, 1);
    ctx.fillRect(px + 34, py + 48, 16, 1);
    ctx.fillRect(px + 108, py + 54, 12, 1);

    // Central granite octagonal island plinth supporting Huxinting Pavilion (x=930..992, y=506..544)
    fillEllipseInt(ctx, du, 961, 526, 30, 16, out);
    fillEllipseInt(ctx, du, 961, 524, 28, 14, '#8a7e73');
    fillEllipseInt(ctx, du, 960, 523, 25, 12, '#c4b6a4');

    // Emerald lotus lily pads & blooming pink lotus flowers
    const lilyPads = [
      [888, 550, 7, 4], [902, 554, 6, 3], [918, 548, 5, 3],
      [998, 550, 7, 4], [1016, 552, 6, 3], [1034, 546, 5, 3],
      [892, 514, 6, 3], [1028, 514, 6, 3]
    ];
    for (let i = 0; i < lilyPads.length; i++) {
      const lp = lilyPads[i];
      fillEllipseInt(ctx, du, lp[0], lp[1], lp[2], lp[3], '#224726');
      fillEllipseInt(ctx, du, lp[0], lp[1] - 1, Math.max(2, lp[2] - 1), Math.max(1, lp[3] - 1), '#568f4a');
      ctx.fillStyle = '#8cc468';
      ctx.fillRect(lp[0] - 2, lp[1] - 2, 3, 1);
      if ((i & 1) === 0) {
        ctx.fillStyle = '#f28da8';
        ctx.fillRect(lp[0] - 1, lp[1] - 3, 3, 2);
        ctx.fillStyle = '#ffd4e2';
        ctx.fillRect(lp[0], lp[1] - 3, 1, 1);
      }
    }

    // Tiny golden & crimson koi fish swimming in clear water pockets
    const koiPts = [
      [906, 534, '#ff7b3b'], [913, 538, '#ffd466'],
      [1012, 526, '#ff6842'], [1024, 534, '#fff2e0'],
      [942, 552, '#ff8f42'], [976, 554, '#ff5938']
    ];
    for (let i = 0; i < koiPts.length; i++) {
      const kp = koiPts[i];
      ctx.fillStyle = kp[2];
      ctx.fillRect(kp[0], kp[1], 4, 2);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(kp[0] + 1, kp[1], 1, 1);
    }
  }

  function drawSouthBankBaseTerrain(ctx, W, H, p, du) {
    const out = outCol(p);
    const asphalt = p.asphalt || DEFAULT_PAL.asphalt;
    const asphaltInner = p.asphaltInner || DEFAULT_PAL.asphaltInner;
    const coping = p.graniteCoping || DEFAULT_PAL.graniteCoping;
    const graniteMid = p.graniteMid || DEFAULT_PAL.graniteMid;
    const turfDark = p.turfDark || DEFAULT_PAL.turfDark;
    const turfMid = p.turfMid || DEFAULT_PAL.turfMid;

    // 1. Bund Riverfront Promenade (y = 412..448)
    ctx.fillStyle = '#99897c';
    ctx.fillRect(0, 412, W, 36);
    ctx.fillStyle = p.bundTileA || DEFAULT_PAL.bundTileA;
    ctx.fillRect(0, 413, W, 34);
    ctx.fillStyle = '#cbbba9';
    ctx.fillRect(0, 413, W, 2);

    // 2. Zhongshan E. 1st Rd (y = 450..470) with curbs & 4 crosswalks
    ctx.fillStyle = out;
    ctx.fillRect(0, 448, W, 28);
    ctx.fillStyle = coping;
    ctx.fillRect(0, 448, W, 2);
    ctx.fillStyle = asphalt;
    ctx.fillRect(0, 450, W, 20);
    ctx.fillStyle = asphaltInner;
    ctx.fillRect(0, 453, W, 14);

    // Pedestrian crosswalk curb-cut stone aprons at x = 210, 480, 640, 920
    ctx.fillStyle = '#bfb0a0';
    for (let i = 0; i < CROSSWALK_XS.length; i++) {
      const cx = CROSSWALK_XS[i];
      ctx.fillRect(cx - 10, 448, 20, 3);
      ctx.fillRect(cx - 10, 470, 20, 6);
    }

    // Continuous south granite sidewalk curb (y = 470..476)
    ctx.fillStyle = coping;
    ctx.fillRect(0, 470, W, 3);
    ctx.fillStyle = graniteMid;
    ctx.fillRect(0, 473, W, 2);
    ctx.fillStyle = out;
    ctx.fillRect(0, 475, W, 1);

    // 3. Full-coverage South-Bank District Base (y = 476..720, zero voids)
    ctx.fillStyle = '#5c504b';
    ctx.fillRect(0, 476, W, H - 476);

    // Outer West, East & South autumn Wutong park borders (x=0..18, x=1260..1280, y=708..720)
    ctx.fillStyle = turfDark;
    ctx.fillRect(0, 476, 18, H - 476);
    ctx.fillRect(1260, 476, 20, H - 476);
    ctx.fillRect(0, 708, W, 12);
    ctx.fillStyle = turfMid;
    ctx.fillRect(2, 478, 14, H - 482);
    ctx.fillRect(1262, 478, 16, H - 482);

    // Bund Heritage Sidewalk (x = 18..420, y = 476..586)
    ctx.fillStyle = p.bundTileA || DEFAULT_PAL.bundTileA;
    ctx.fillRect(18, 476, 402, 110);
    // Stone plinth pads under Peace Hotel, HSBC, and Customs House
    ctx.fillStyle = '#8a7c70';
    ctx.fillRect(32, 480, 96, 42);
    ctx.fillRect(136, 480, 114, 42);
    ctx.fillRect(258, 480, 90, 42);

    // Nanjing Rd Plaza (x = 420..830, y = 476..594)
    ctx.fillStyle = p.nanjingTileA || DEFAULT_PAL.nanjingTileA;
    ctx.fillRect(420, 476, 410, 118);
    // Flat stone bases under Sightseeing Kiosk & Nanjing Tram Stop
    ctx.fillStyle = '#756d78';
    ctx.fillRect(544, 480, 52, 34);
    ctx.fillRect(712, 480, 56, 34);

    // Xintiandi Shikumen (x = 18..460, y = 588..708)
    ctx.fillStyle = p.shikumenTileA || DEFAULT_PAL.shikumenTileA;
    ctx.fillRect(18, 588, 442, 120);
    ctx.fillStyle = '#8c7d74';
    ctx.fillRect(68, 598, 52, 40);
    ctx.fillRect(218, 600, 94, 40);

    // Yu Garden & Xiaolongbao Plaza (x = 460..1260, y = 476..708)
    ctx.fillStyle = p.yuTileA || DEFAULT_PAL.yuTileA;
    ctx.fillRect(830, 476, 430, 118);
    ctx.fillRect(460, 594, 800, 114);
    // Flat sandstone pads under Xiaolongbao, Shengjian & 24H
    ctx.fillStyle = '#b8a998';
    ctx.fillRect(592, 606, 74, 42);
    ctx.fillRect(1090, 604, 62, 38);
    ctx.fillRect(1180, 506, 50, 34);

    // Yu Garden Koi & Lotus Pond (874, 494, 176, 72)
    drawYuGardenKoiPond(ctx, p, du);
  }

  function registerRegions(mask, cfg) {
    if (!mask) return;
    const hasPoly = typeof mask.addPoly === 'function';
    const hasRect = typeof mask.addRect === 'function';

    const existing = typeof mask.getRegions === 'function' ? mask.getRegions() : null;
    if ((!existing || existing.length === 0) && cfg && Array.isArray(cfg.regions)) {
      for (let i = 0; i < cfg.regions.length; i++) {
        const reg = cfg.regions[i];
        if (!reg || !reg.tag) continue;
        if (hasPoly && Array.isArray(reg.polygon)) {
          mask.addPoly(reg.tag, reg.polygon);
        } else if (hasRect && Array.isArray(reg.rect) && reg.rect.length >= 4) {
          mask.addRect(reg.tag, reg.rect[0], reg.rect[1], reg.rect[2], reg.rect[3]);
        } else if (
          hasRect &&
          typeof reg.x === 'number' && typeof reg.y === 'number' &&
          typeof reg.w === 'number' && typeof reg.h === 'number'
        ) {
          mask.addRect(reg.tag, reg.x, reg.y, reg.w, reg.h);
        }
      }
    }

    if (hasPoly) {
      mask.addPoly('water', [[0, 288], [1280, 288], [1280, 408], [0, 408]]);
    }
    if (hasRect) {
      // Suzhou Creek inlet
      mask.addRect('water', 0, 258, 248, 30);
      // Yu Garden pond
      mask.addRect('pond', 874, 494, 176, 72);
      // Roads
      mask.addRect('road', 0, 449, 1280, 26);
      mask.addRect('road', 248, 280, 1032, 8);
      // Plazas & open walkable districts (guarantees 0 trees on open plazas)
      mask.addRect('plaza', 0, 412, 1280, 36);
      mask.addRect('plaza', 18, 476, 402, 108);
      mask.addRect('plaza', 420, 476, 410, 118);
      mask.addRect('plaza', 18, 588, 442, 120);
      mask.addRect('plaza', 460, 476, 800, 232);
      // Key landmarks & foreground buildings
      mask.addRect('building', 18, 185, 207, 107);
      mask.addRect('building', 404, 190, 68, 92);
      mask.addRect('building', 500, 194, 44, 86);
      mask.addRect('building', 556, 110, 48, 166);
      mask.addRect('building', 626, 76, 52, 200);
      mask.addRect('building', 702, 44, 66, 234);
      mask.addRect('building', 965, 250, 280, 40);
      mask.addRect('building', 318, 388, 44, 48);
      mask.addRect('building', 34, 450, 92, 70);
      mask.addRect('building', 138, 458, 110, 62);
      mask.addRect('building', 260, 440, 86, 80);
      mask.addRect('building', 548, 476, 44, 36);
      mask.addRect('building', 716, 476, 48, 36);
      mask.addRect('building', 72, 594, 44, 42);
      mask.addRect('building', 222, 596, 88, 42);
      mask.addRect('building', 930, 476, 64, 66);
      mask.addRect('building', 596, 594, 66, 52);
      mask.addRect('building', 1094, 598, 54, 42);
      mask.addRect('building', 1184, 498, 42, 40);
    }
  }

  // ==========================================================================
  // PASS 2 HELPERS: Skyline, Waibaidu, Lujiazui, Nanpu, Bund Row & Foliage
  // ==========================================================================

  function drawDistantSkylineBand(ctx, arch) {
    if (!arch || typeof arch.drawDistantSkyline !== 'function') return;

    // West North-Bund rim (tucked behind Broadway Mansions & Suzhou Creek)
    arch.drawDistantSkyline(ctx, {
      x0: 0, x1: 236, step: 9, baseY: 256,
      minH: 10, maxH: 34, seed: 113,
      palettes: SH_SKYLINE_PALETTES,
      windowCol: '#fae09e', coolWinCol: '#8cc4cf', windowProb: 0.50
    });

    // North-Bund to Lujiazui mid-rise skyline across x = 236..412
    arch.drawDistantSkyline(ctx, {
      x0: 236, x1: 412, step: 9, baseY: 274,
      minH: 18, maxH: 54, seed: 229,
      palettes: SH_SKYLINE_PALETTES,
      windowCol: '#fae09e', coolWinCol: '#8cc4cf', windowProb: 0.56
    });

    // Lujiazui dense backdrop framing Oriental Pearl -> Shanghai Tower (kept below hero peaks)
    arch.drawDistantSkyline(ctx, {
      x0: 412, x1: 790, step: 9, baseY: 274,
      minH: 28, maxH: 88, seed: 347,
      palettes: SH_SKYLINE_PALETTES,
      windowCol: '#fae09e', coolWinCol: '#8cc4cf', windowProb: 0.64
    });

    // East Pudong financial horizon (x = 790..1280)
    arch.drawDistantSkyline(ctx, {
      x0: 790, x1: 1280, step: 9, baseY: 274,
      minH: 20, maxH: 66, seed: 461,
      palettes: SH_SKYLINE_PALETTES,
      windowCol: '#fae09e', coolWinCol: '#8cc4cf', windowProb: 0.58
    });
  }

  function drawBroadwayAndWaibaidu(ctx, p, du) {
    const out = outCol(p);

    // 1. Broadway Mansions (上海大厦, x = 22..118, y = 185..258)
    // Iconic stepped Art Deco terracotta-brick ziggurat landmark lit from (260, 88)
    {
      const baseY = 258;
      // Lower wide terraced Art Deco wings (x = 22..118, y = 216..258)
      ctx.fillStyle = out;
      ctx.fillRect(21, 215, 98, baseY - 214);
      ctx.fillStyle = '#cf7461'; // sunlit left brick facing (260, 88)
      ctx.fillRect(22, 216, 30, baseY - 216);
      ctx.fillStyle = '#a35147'; // mid warm terracotta
      ctx.fillRect(52, 216, 44, baseY - 216);
      ctx.fillStyle = '#693238'; // shaded right flank
      ctx.fillRect(96, 216, 22, baseY - 216);
      ctx.fillStyle = '#ffcfb0';
      ctx.fillRect(22, 216, 2, baseY - 216); // left key-light rim

      // Upper stepped ziggurat central tower (x = 40..100, y = 196..218)
      ctx.fillStyle = out;
      ctx.fillRect(39, 195, 62, 22);
      ctx.fillStyle = '#d47c68';
      ctx.fillRect(40, 196, 22, 21);
      ctx.fillStyle = '#a6544a';
      ctx.fillRect(62, 196, 26, 21);
      ctx.fillStyle = '#693238';
      ctx.fillRect(88, 196, 12, 21);
      ctx.fillStyle = '#f2dec9';
      ctx.fillRect(40, 196, 60, 2);

      // Summit Art Deco crown tower & spire (x = 54..86, y = 185..196)
      ctx.fillStyle = out;
      ctx.fillRect(53, 185, 34, 11);
      ctx.fillStyle = '#deb294';
      ctx.fillRect(54, 186, 14, 9);
      ctx.fillStyle = '#8f4742';
      ctx.fillRect(68, 186, 18, 9);
      ctx.fillStyle = '#e8c468';
      ctx.fillRect(69, 181, 2, 5);

      // Warm hotel window grid & vertical Art Deco pilasters
      for (let fy = 200; fy < baseY - 6; fy += 6) {
        const x0 = fy < 216 ? 44 : 26;
        const x1 = fy < 216 ? 96 : 114;
        for (let wx = x0; wx < x1 - 4; wx += 7) {
          ctx.fillStyle = '#241a21';
          ctx.fillRect(wx, fy, 4, 4);
          ctx.fillStyle = ((wx + fy) % 5 === 0) ? '#9ec8cf' : '#fae09e';
          ctx.fillRect(wx + 1, fy + 1, 2, 2);
        }
      }
      ctx.fillStyle = '#f2dec9';
      ctx.fillRect(48, 198, 2, baseY - 200);
      ctx.fillRect(90, 198, 2, baseY - 200);
    }

    // 2. North-Bund Brick Customs Warehouses along Suzhou Creek (x = 122..224, y = 224..258)
    {
      const blocks = [
        { x: 124, w: 42, h: 32, lit: '#b56857', shade: '#6e3b3a' },
        { x: 169, w: 54, h: 28, lit: '#c2997a', shade: '#785a4d' }
      ];
      for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i];
        const ty = 258 - b.h;
        ctx.fillStyle = out;
        ctx.fillRect(b.x - 1, ty - 1, b.w + 2, b.h + 2);
        ctx.fillStyle = b.lit;
        ctx.fillRect(b.x, ty + 3, Math.floor(b.w * 0.68), b.h - 3);
        ctx.fillStyle = b.shade;
        ctx.fillRect(b.x + Math.floor(b.w * 0.68), ty + 3, Math.ceil(b.w * 0.32), b.h - 3);
        ctx.fillStyle = '#38464d';
        ctx.fillRect(b.x, ty, b.w, 3);
        ctx.fillStyle = '#fae09e';
        for (let wy = ty + 7; wy < 252; wy += 7) {
          for (let wx = b.x + 4; wx < b.x + b.w - 5; wx += 8) {
            ctx.fillRect(wx, wy, 3, 3);
          }
        }
      }
    }

    // 3. Waibaidu Steel Truss Bridge (外白渡桥, x = 104..224, y = 252..290)
    // Iconic twin-span curved camelback Warren steel truss spanning Suzhou Creek
    {
      const x0 = 104;
      const x1 = 224;
      const midX = 164;
      const deckY = 274;

      // Central granite river pier seated in Suzhou Creek
      ctx.fillStyle = out;
      ctx.fillRect(midX - 6, deckY, 12, 16);
      ctx.fillStyle = '#cfbfa8';
      ctx.fillRect(midX - 5, deckY + 1, 5, 14);
      ctx.fillStyle = '#75685e';
      ctx.fillRect(midX, deckY + 1, 5, 14);

      // Left & right granite bridge abutments
      ctx.fillStyle = out;
      ctx.fillRect(x0 - 4, deckY - 2, 10, 14);
      ctx.fillRect(x1 - 6, deckY - 2, 10, 14);
      ctx.fillStyle = '#bfa892';
      ctx.fillRect(x0 - 3, deckY - 1, 8, 12);
      ctx.fillRect(x1 - 5, deckY - 1, 8, 12);

      // Bridge roadway deck & warm amber lamps
      ctx.fillStyle = out;
      ctx.fillRect(x0, deckY - 2, x1 - x0, 8);
      ctx.fillStyle = '#47434d';
      ctx.fillRect(x0 + 1, deckY - 1, x1 - x0 - 2, 5);
      ctx.fillStyle = '#d9ccb8';
      ctx.fillRect(x0 + 1, deckY - 1, x1 - x0 - 2, 1);

      // Two curved camelback Warren steel truss spans (106..162 and 166..222)
      const spans = [[106, 162], [166, 222]];
      for (let s = 0; s < spans.length; s++) {
        const sx0 = spans[s][0];
        const sx1 = spans[s][1];
        const sw = sx1 - sx0;
        const panels = 5;
        let prevX = sx0;
        let prevTopY = deckY - 4;

        for (let pIdx = 0; pIdx <= panels; pIdx++) {
          const u = pIdx / panels;
          const px = Math.round(sx0 + sw * u);
          const archH = Math.round(6 + Math.sin(u * Math.PI) * 14);
          const topY = deckY - 1 - archH;

          // Vertical truss strut
          drawLineInt(ctx, px, deckY - 1, px, topY, 2, out, du);
          drawLineInt(ctx, px, deckY - 1, px, topY, 1, '#9eb0ba', du);

          if (pIdx > 0) {
            // Curved upper steel chord (dark outline + bright sunlit steel rim)
            drawLineInt(ctx, prevX, prevTopY, px, topY, 3, out, du);
            drawLineInt(ctx, prevX, prevTopY, px, topY, 1, '#e0ecf0', du);
            // Diagonal Warren cross-bracing
            drawLineInt(ctx, prevX, prevTopY, px, deckY - 2, 1, '#758794', du);
            drawLineInt(ctx, prevX, deckY - 2, px, topY, 1, '#a8bbc4', du);
          }
          prevX = px;
          prevTopY = topY;
        }
      }

      // Warm golden bridge deck lamps
      ctx.fillStyle = '#ffe08f';
      for (let lx = 114; lx <= 214; lx += 20) {
        ctx.fillRect(lx, deckY - 4, 2, 2);
      }
    }
  }

  function drawLujiazuiSkyline(ctx, p, du) {
    const out = outCol(p);

    // 1. North-Bund / Lujiazui Supporting Towers (x = 244..402 & x = 474..498 & x = 776..956)
    {
      // North-Bund Magnolia / Raffles Glass Towers (x = 246..396, baseY = 276)
      const nbTowers = [
        { x: 248, w: 34, topY: 198, lit: '#7aa5b5', shade: '#3c5669', rim: '#f5d4b3' },
        { x: 288, w: 28, topY: 214, lit: '#9e8894', shade: '#524452', rim: '#ffdfc2' },
        { x: 322, w: 36, topY: 186, lit: '#6ca0ad', shade: '#334e5e', rim: '#ffe0b8' },
        { x: 364, w: 32, topY: 222, lit: '#8c9da8', shade: '#485461', rim: '#f2d9c2' }
      ];
      for (let i = 0; i < nbTowers.length; i++) {
        const t = nbTowers[i];
        const th = 276 - t.topY;
        ctx.fillStyle = out;
        ctx.fillRect(t.x - 1, t.topY - 1, t.w + 2, th + 2);
        ctx.fillStyle = t.lit;
        ctx.fillRect(t.x, t.topY, Math.floor(t.w * 0.58), th);
        ctx.fillStyle = t.shade;
        ctx.fillRect(t.x + Math.floor(t.w * 0.58), t.topY, Math.ceil(t.w * 0.42), th);
        ctx.fillStyle = t.rim;
        ctx.fillRect(t.x, t.topY, 1, th);
        ctx.fillRect(t.x, t.topY, t.w, 1);
        for (let fy = t.topY + 5; fy < 268; fy += 6) {
          ctx.fillStyle = (fy + i * 3) % 12 === 0 ? '#fae09e' : '#96ccd4';
          ctx.fillRect(t.x + 3, fy, t.w - 6, 2);
        }
      }

      // Bank of China Pudong Tower between Pearl & Aurora (x = 474..496, topY = 204, baseY = 278)
      ctx.fillStyle = out;
      ctx.fillRect(473, 203, 24, 76);
      ctx.fillStyle = '#8faec2';
      ctx.fillRect(474, 204, 13, 74);
      ctx.fillStyle = '#475c6e';
      ctx.fillRect(487, 204, 9, 74);
      ctx.fillStyle = '#ffdcb8';
      ctx.fillRect(474, 204, 1, 74);
      for (let fy = 210; fy < 272; fy += 6) {
        ctx.fillStyle = fy % 12 === 0 ? '#fae09e' : '#a8dce0';
        ctx.fillRect(477, fy, 16, 2);
      }

      // Supporting Lujiazui East Towers (x = 776..958, baseY = 276)
      const eastTowers = [
        { x: 778, w: 30, topY: 168, lit: '#72a1b3', shade: '#385263', rim: '#ffdfc0' },
        { x: 812, w: 28, topY: 184, lit: '#85a8b5', shade: '#405869', rim: '#f5d4b8' },
        { x: 846, w: 34, topY: 204, lit: '#9e848d', shade: '#52424d', rim: '#ffd6b0' },
        { x: 886, w: 32, topY: 218, lit: '#6c96a6', shade: '#364d59', rim: '#ebd1b8' },
        { x: 924, w: 32, topY: 228, lit: '#8c7d87', shade: '#4d424d', rim: '#f0cca8' }
      ];
      for (let i = 0; i < eastTowers.length; i++) {
        const t = eastTowers[i];
        const th = 276 - t.topY;
        ctx.fillStyle = out;
        ctx.fillRect(t.x - 1, t.topY - 1, t.w + 2, th + 2);
        ctx.fillStyle = t.lit;
        ctx.fillRect(t.x, t.topY, Math.floor(t.w * 0.56), th);
        ctx.fillStyle = t.shade;
        ctx.fillRect(t.x + Math.floor(t.w * 0.56), t.topY, Math.ceil(t.w * 0.44), th);
        ctx.fillStyle = t.rim;
        ctx.fillRect(t.x, t.topY, 1, th);
        ctx.fillRect(t.x, t.topY, t.w, 1);
        for (let fy = t.topY + 5; fy < 268; fy += 6) {
          ctx.fillStyle = (fy + i) % 12 === 0 ? '#fae09e' : '#96ccd4';
          ctx.fillRect(t.x + 3, fy, t.w - 6, 2);
        }
      }
    }

    // 2. ORIENTAL PEARL TOWER (东方明珠)
    // cx = 438, baseY = 278, spheres y = 202 / 122 / 82, spireY = 28
    {
      const cx = 438;
      const baseY = 278;

      // Grounded circular riverside base podium (x = 404..472, y = 266..282)
      fillEllipseInt(ctx, du, cx, baseY - 2, 34, 8, out);
      fillEllipseInt(ctx, du, cx, baseY - 3, 32, 7, '#a89999');
      fillEllipseInt(ctx, du, cx - 3, baseY - 4, 24, 5, '#dfd0c4');
      ctx.fillStyle = '#fae09e';
      for (let gx = cx - 22; gx <= cx + 18; gx += 7) {
        ctx.fillRect(gx, baseY - 4, 4, 3);
      }

      // Iconic diagonal concrete tripod legs straddling from baseY (410, 466) up to lower sphere y=202
      drawLineInt(ctx, 410, baseY - 3, cx - 10, 206, 7, out, du);
      drawLineInt(ctx, 410, baseY - 3, cx - 10, 206, 4, '#cfc2ba', du);
      drawLineInt(ctx, 409, baseY - 4, cx - 11, 206, 1, '#fff0dc', du);

      drawLineInt(ctx, 466, baseY - 3, cx + 10, 206, 7, out, du);
      drawLineInt(ctx, 466, baseY - 3, cx + 10, 206, 4, '#7d737d', du);

      // Diagonal upper V-struts linking lower sphere (y=194) to middle sphere (y=126)
      drawLineInt(ctx, cx - 12, 194, cx - 8, 126, 3, out, du);
      drawLineInt(ctx, cx - 12, 194, cx - 8, 126, 1, '#cfc2ba', du);
      drawLineInt(ctx, cx + 12, 194, cx + 8, 126, 3, out, du);
      drawLineInt(ctx, cx + 12, 194, cx + 8, 126, 1, '#7d737d', du);

      // Triple central vertical concrete core shafts (y = 82..276)
      ctx.fillStyle = out;
      ctx.fillRect(cx - 7, 82, 14, baseY - 84);
      ctx.fillStyle = '#dfd0c4';
      ctx.fillRect(cx - 6, 82, 4, baseY - 84);
      ctx.fillStyle = '#a89a9e';
      ctx.fillRect(cx - 2, 82, 4, baseY - 84);
      ctx.fillStyle = '#695f6b';
      ctx.fillRect(cx + 2, 82, 4, baseY - 84);
      // Horizontal concrete spacer collars along shaft
      ctx.fillStyle = '#3d3642';
      for (let ry = 98; ry < 270; ry += 14) {
        ctx.fillRect(cx - 7, ry, 14, 2);
      }

      // Helper for crimson-magenta Oriental Pearl spheres lit from upper-left (260, 88)
      const drawPearlSphere = function (sy, rx, ry, hasEqBand) {
        fillEllipseInt(ctx, du, cx, sy, rx + 1, ry + 1, out);
        fillEllipseInt(ctx, du, cx, sy, rx, ry, '#7a1f45');
        fillEllipseInt(ctx, du, cx - 1, sy - 1, Math.max(2, rx - 2), Math.max(2, ry - 2), '#b83264');
        fillEllipseInt(ctx, du, cx - Math.round(rx * 0.2), sy - Math.round(ry * 0.2), Math.max(2, Math.round(rx * 0.65)), Math.max(2, Math.round(ry * 0.65)), '#e8568c');
        fillEllipseInt(ctx, du, cx - Math.round(rx * 0.35), sy - Math.round(ry * 0.35), Math.max(2, Math.round(rx * 0.34)), Math.max(1, Math.round(ry * 0.32)), '#ff9ec2');
        if (hasEqBand && rx >= 10) {
          ctx.fillStyle = '#241a29';
          ctx.fillRect(cx - rx + 1, sy - 1, rx * 2 - 2, 3);
          ctx.fillStyle = '#ffe08f';
          for (let wx = cx - rx + 3; wx <= cx + rx - 4; wx += 4) {
            ctx.fillRect(wx, sy, 2, 1);
          }
        }
      };

      drawPearlSphere(202, 17, 15, true);  // Lower main pearl sphere
      drawPearlSphere(122, 12, 11, true);  // Middle sphere
      drawPearlSphere(82,  6,  6,  false); // Upper space capsule

      // Needle broadcast spire rising from y=76 up to spireY=28
      ctx.fillStyle = out;
      ctx.fillRect(cx - 2, 28, 4, 49);
      for (let sy = 28; sy < 76; sy++) {
        const stripe = Math.floor((sy - 28) / 6) & 1;
        ctx.fillStyle = stripe === 0 ? '#e04f47' : '#f5ece0';
        ctx.fillRect(cx - 1, sy, 2, 1);
      }
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(cx - 1, 27, 2, 2);
    }

    // 3. AURORA GOLD TOWER (震旦大厦, x = 500..542, y = 196..278)
    {
      const x = 500;
      const w = 42;
      const topY = 196;
      const baseY = 278;

      ctx.fillStyle = out;
      ctx.fillRect(x - 1, topY + 12, w + 2, baseY - topY - 11);
      // Stepped golden-champagne rooftop crown (y = 196..210)
      ctx.fillRect(x + 5, topY - 1, w - 10, 14);
      ctx.fillStyle = '#f2c864';
      ctx.fillRect(x + 6, topY, 16, 12);
      ctx.fillStyle = '#b58435';
      ctx.fillRect(x + 22, topY, 14, 12);
      ctx.fillStyle = '#fff0b8';
      ctx.fillRect(x + 6, topY, 18, 2);

      // Golden-bronze main facade
      ctx.fillStyle = '#e0af52';
      ctx.fillRect(x, topY + 13, 18, baseY - topY - 13);
      ctx.fillStyle = '#9c6e2c';
      ctx.fillRect(x + 18, topY + 13, w - 18, baseY - topY - 13);
      ctx.fillStyle = '#ffe596';
      ctx.fillRect(x, topY + 13, 2, baseY - topY - 13);

      // Recessed dark high-contrast LED facade bay (x = 504..538, y = 212..256) for effects.js Aurora golden ticker!
      ctx.fillStyle = '#1b1624';
      ctx.fillRect(x + 4, 212, w - 8, 44);
      ctx.fillStyle = '#473620';
      for (let ly = 216; ly < 254; ly += 4) {
        ctx.fillRect(x + 5, ly, w - 10, 1);
      }
      ctx.fillStyle = '#e0af52';
      ctx.fillRect(x + 4, 260, w - 8, 3);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(x + 6, 266, w - 12, 6);
    }

    // 4. JIN MAO TOWER (金茂大厦, x = 556..604, topY = 92, baseY = 274)
    {
      const cx = 580;
      const baseY = 274;
      const tiers = [
        { hw: 24, y0: 226, y1: baseY },
        { hw: 20, y0: 192, y1: 226 },
        { hw: 17, y0: 164, y1: 192 },
        { hw: 14, y0: 142, y1: 164 },
        { hw: 11, y0: 124, y1: 142 },
        { hw: 7,  y0: 112, y1: 124 }
      ];

      // Needle spire (y = 92..113)
      ctx.fillStyle = out;
      ctx.fillRect(cx - 2, 92, 4, 22);
      ctx.fillStyle = '#ffd97d';
      ctx.fillRect(cx - 1, 92, 2, 21);

      for (let t = 0; t < tiers.length; t++) {
        const tr = tiers[t];
        const th = tr.y1 - tr.y0;
        const x0 = cx - tr.hw;
        const tw = tr.hw * 2;
        ctx.fillStyle = out;
        ctx.fillRect(x0 - 1, tr.y0 - 1, tw + 2, th + 2);
        // Sunlit silver-champagne left facet, mid steel center, cool indigo-slate right facet
        ctx.fillStyle = '#c4cfd6';
        ctx.fillRect(x0, tr.y0, Math.floor(tw * 0.45), th);
        ctx.fillStyle = '#7e93a3';
        ctx.fillRect(x0 + Math.floor(tw * 0.45), tr.y0, Math.ceil(tw * 0.25), th);
        ctx.fillStyle = '#475969';
        ctx.fillRect(x0 + Math.floor(tw * 0.70), tr.y0, Math.ceil(tw * 0.30), th);
        ctx.fillStyle = '#ffe7be';
        ctx.fillRect(x0, tr.y0, 1, th);
        ctx.fillRect(x0, tr.y0, tw, 1);

        // Stepped pagoda glowing golden setback bands & vertical ribs
        for (let fy = tr.y0 + 3; fy < tr.y1 - 2; fy += 5) {
          ctx.fillStyle = (t >= 4 || fy % 10 === 0) ? '#fae09e' : '#9ed4db';
          ctx.fillRect(x0 + 2, fy, tw - 4, 2);
        }
        ctx.fillStyle = '#33424f';
        ctx.fillRect(cx - 2, tr.y0, 4, th);
        ctx.fillStyle = '#e8c468';
        ctx.fillRect(cx - 1, tr.y0, 1, th);
      }
    }

    // 5. SWFC "BOTTLE-OPENER" (上海环球金融中心, x = 626..678, topY = 76, baseY = 274)
    // Crisp trapezoidal sky cutout portal (y = 84..108) showing actual twilight sky!
    {
      const cx = 652;
      const topY = 76;
      const baseY = 274;
      const holeTop = 84;
      const holeBot = 108;

      for (let y = topY; y <= baseY; y++) {
        const u = (y - topY) / (baseY - topY); // 0 at top -> 1 at base
        const halfW = Math.round(13 + 13 * Math.pow(u, 0.85));
        const xL = cx - halfW;
        const xR = cx + halfW;

        if (y >= holeTop && y <= holeBot) {
          // Trapezoid portal cutout: widest at top (hw~10), narrower at bottom (hw~7)
          const hu = (y - holeTop) / (holeBot - holeTop);
          const legW = 5;
          const holeHalf = Math.max(4, halfW - legW);
          // Left pillar leg
          ctx.fillStyle = out;
          ctx.fillRect(xL - 1, y, legW + 2, 1);
          ctx.fillStyle = '#a8c7d1';
          ctx.fillRect(xL, y, legW, 1);
          ctx.fillStyle = '#ffe4bd';
          ctx.fillRect(xL, y, 1, 1);
          // Right pillar leg
          ctx.fillStyle = out;
          ctx.fillRect(cx + holeHalf - 1, y, legW + 2, 1);
          ctx.fillStyle = '#476173';
          ctx.fillRect(cx + holeHalf, y, legW, 1);
          // Glowing inner trapezoid skybridge bezel lines
          if (y === holeTop || y === holeBot) {
            ctx.fillStyle = out;
            ctx.fillRect(xL, y, halfW * 2, 1);
          }
          continue;
        }

        ctx.fillStyle = out;
        ctx.fillRect(xL - 1, y, halfW * 2 + 2, 1);
        // Chisel diagonal lighting split shifting cleanly across the shaft
        const splitX = cx + Math.round((u - 0.35) * 14);
        const litW = Math.max(4, Math.min(halfW * 2, splitX - xL));
        ctx.fillStyle = '#7ba8ba';
        ctx.fillRect(xL, y, litW, 1);
        ctx.fillStyle = '#3d5869';
        ctx.fillRect(xL + litW, y, Math.max(0, xR - (xL + litW)), 1);
        // Sunlit left rim facing (260, 88)
        ctx.fillStyle = '#ffe7be';
        ctx.fillRect(xL, y, 1, 1);

        // Skybridge top bar highlight & floor bands
        if (y < holeTop) {
          ctx.fillStyle = '#ffe08f';
          ctx.fillRect(xL + 2, y, halfW * 2 - 4, 1);
        } else if (y > holeBot + 4 && y % 7 === 0) {
          ctx.fillStyle = y % 14 === 0 ? '#fae09e' : '#96ccd4';
          ctx.fillRect(xL + 3, y, halfW * 2 - 6, 2);
        }
      }
      // Diagonal chisel structural facet crease line
      drawLineInt(ctx, cx - 10, 112, cx + 18, baseY - 4, 1, '#c4e0e6', du);
      drawLineInt(ctx, cx + 10, 112, cx - 16, baseY - 4, 1, '#2d404d', du);
    }

    // 6. SHANGHAI TOWER (上海中心大厦, x = 702..768, topY = 44, baseY = 276)
    // Monumental twisting spiral double-skin glass silhouette
    {
      const cx = 735;
      const topY = 44;
      const baseY = 276;
      const h = baseY - topY; // 232

      for (let y = topY; y <= baseY; y++) {
        const u = (y - topY) / h; // 0 at peak -> 1 at base
        // Graceful tapered curve widening toward base + slanted asymmetric spiral crown at y=44..62
        const baseHalf = Math.round(10 + 22 * Math.pow(u, 0.72));
        let xL = cx - baseHalf;
        let xR = cx + baseHalf;
        if (y < topY + 18) {
          // Asymmetric slanted spiral crown notch
          const cu = (y - topY) / 18;
          xL = cx - Math.round(2 + cu * 11);
          xR = cx + Math.round(3 + cu * 11);
        }

        const span = Math.max(4, xR - xL);
        // Spiral twist ridge sweeping diagonally as tower ascends
        const spiralPhase = Math.sin(u * 4.4 - 0.9);
        const ridgeX = Math.round(cx + spiralPhase * baseHalf * 0.52);

        ctx.fillStyle = out;
        ctx.fillRect(xL - 1, y, span + 2, 1);

        // Sunlit left twilight glass -> spiral ridge -> shaded right twilight glass
        const leftSpan = Math.max(2, Math.min(span, ridgeX - xL));
        ctx.fillStyle = '#7bb0bd';
        ctx.fillRect(xL, y, leftSpan, 1);
        ctx.fillStyle = '#385669';
        ctx.fillRect(xL + leftSpan, y, Math.max(0, span - leftSpan), 1);

        // Bright sunlit left glass rim facing (260, 88)
        ctx.fillStyle = '#ffdfb8';
        ctx.fillRect(xL, y, 1, 1);
        ctx.fillStyle = '#a8dde3';
        ctx.fillRect(xL + 1, y, Math.min(3, leftSpan - 1), 1);

        // Crisp helical spiral notch highlight & shadow line
        if (ridgeX > xL + 2 && ridgeX < xR - 2) {
          ctx.fillStyle = '#1f2e3b';
          ctx.fillRect(ridgeX, y, 2, 1);
          ctx.fillStyle = '#dcf5f5';
          ctx.fillRect(ridgeX - 1, y, 1, 1);
        }

        // Stacked sky-lobby horizontal LED rings every 24px
        if (y > topY + 18 && (y - topY) % 24 < 3) {
          ctx.fillStyle = '#fae09e';
          ctx.fillRect(xL + 3, y, Math.max(2, span - 6), 1);
        }
      }
      // Crown spire tip
      ctx.fillStyle = '#ffe5ad';
      ctx.fillRect(cx - 1, topY - 2, 2, 3);
    }
  }

  function drawNanpuBridge(ctx, p, du) {
    const out = outCol(p);
    // x = 965..1245, pylonTopY = 146, deck y = 260..288
    const pylonX = 1056;
    const pylonTopY = 146;
    const pylonBaseY = 288;
    const deckX0 = 965;
    const deckY0 = 280;
    const deckX1 = 1172;
    const deckY1 = 264;

    // 1. Concrete river/embankment piers under main span
    const pierTs = [0.16, 0.48, 0.82];
    for (let i = 0; i < pierTs.length; i++) {
      const px = Math.round(deckX0 + (deckX1 - deckX0) * pierTs[i]);
      const py = Math.round(deckY0 + (deckY1 - deckY0) * pierTs[i]);
      ctx.fillStyle = out;
      ctx.fillRect(px - 4, py + 2, 8, 288 - py);
      ctx.fillStyle = '#cfc4b6';
      ctx.fillRect(px - 3, py + 3, 3, 286 - py);
      ctx.fillStyle = '#7d7378';
      ctx.fillRect(px, py + 3, 3, 286 - py);
    }

    // 2. Iconic Nanpu 3-Tier Circular Spiral Viaduct Ramp (cx=1194, cy=274, x=1146..1242, y=260..288)
    {
      const scx = 1194;
      const scy = 274;
      // Vertical concrete support columns under spiral loops
      const colXs = [1152, 1170, 1194, 1218, 1236];
      for (let i = 0; i < colXs.length; i++) {
        const cx = colXs[i];
        ctx.fillStyle = out;
        ctx.fillRect(cx - 2, 266, 5, 22);
        ctx.fillStyle = '#cfc4b6';
        ctx.fillRect(cx - 1, 267, 2, 20);
        ctx.fillStyle = '#7d7378';
        ctx.fillRect(cx + 1, 267, 1, 20);
      }

      // Outer spiral loop ribbon (rx=46, ry=13)
      ctx.strokeStyle = out;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.ellipse(scx, scy, 46, 12, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#47424d';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(scx, scy, 46, 12, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#dfd2be';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(scx, scy - 2, 46, 12, 0, Math.PI * 0.9, Math.PI * 2.1);
      ctx.stroke();

      // Inner spiral ramp tier (rx=27, ry=7)
      ctx.strokeStyle = out;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.ellipse(scx, scy - 4, 27, 7, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#544e5c';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(scx, scy - 4, 27, 7, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Golden warm streetlamp dots curving around spiral ramp
      ctx.fillStyle = '#ffe08f';
      for (let a = 0; a < 10; a++) {
        const ang = (a / 10) * Math.PI * 2;
        const lx = Math.round(scx + Math.cos(ang) * 46);
        const ly = Math.round(scy + Math.sin(ang) * 12) - 3;
        ctx.fillRect(lx, ly, 2, 2);
      }
    }

    // 3. Elevated Cable-Stayed Main Bridge Deck (965,280 -> 1154,266)
    drawLineInt(ctx, deckX0, deckY0, deckX1, deckY1, 10, out, du);
    drawLineInt(ctx, deckX0, deckY0, deckX1, deckY1, 7, '#423e4a', du);
    drawLineInt(ctx, deckX0, deckY0 - 3, deckX1, deckY1 - 3, 2, '#e8dcc8', du);
    if (du && typeof du.drawDashedPath === 'function') {
      du.drawDashedPath(ctx, [[deckX0 + 4, deckY0], [deckX1 - 4, deckY1]], '#f0ce78', 1, 5, 4);
    }

    // 4. Symmetrical Diagonal Stay-Cable Fans from Pylon (y=158..208) to Main Deck
    ctx.globalAlpha = 0.78;
    const anchorYs = [158, 172, 188, 204];
    for (let i = 0; i < anchorYs.length; i++) {
      const sy = anchorYs[i];
      const tLeft = 0.04 + i * 0.10;
      const tRight = 0.96 - i * 0.10;
      drawLineInt(ctx, pylonX - 5, sy, deckX0 + (deckX1 - deckX0) * tLeft, deckY0 + (deckY1 - deckY0) * tLeft - 2, 1, '#f2e6d0', du);
      drawLineInt(ctx, pylonX + 5, sy, deckX0 + (deckX1 - deckX0) * tRight, deckY0 + (deckY1 - deckY0) * tRight - 2, 1, '#f2e6d0', du);
    }
    ctx.globalAlpha = 1;

    // 5. White Twin-Column H-Frame Concrete Pylon (cx=1056, pylonTopY=146, baseY=288)
    // Left & right legs flaring subtly into H-frame
    drawLineInt(ctx, pylonX - 11, pylonBaseY, pylonX - 5, pylonTopY, 6, out, du);
    drawLineInt(ctx, pylonX - 11, pylonBaseY, pylonX - 5, pylonTopY, 4, '#eee4d6', du);
    drawLineInt(ctx, pylonX - 12, pylonBaseY, pylonX - 6, pylonTopY, 1, '#fff8eb', du);

    drawLineInt(ctx, pylonX + 11, pylonBaseY, pylonX + 5, pylonTopY, 6, out, du);
    drawLineInt(ctx, pylonX + 11, pylonBaseY, pylonX + 5, pylonTopY, 4, '#aba4ad', du);

    // Pylon horizontal crossbeams
    ctx.fillStyle = out;
    ctx.fillRect(pylonX - 8, 162, 16, 5);
    ctx.fillRect(pylonX - 10, 212, 20, 5);
    ctx.fillStyle = '#eee4d6';
    ctx.fillRect(pylonX - 7, 163, 14, 3);
    ctx.fillRect(pylonX - 9, 213, 18, 3);

    // Apex aviation tip markers
    ctx.fillStyle = '#e04f47';
    ctx.fillRect(pylonX - 6, pylonTopY - 2, 2, 2);
    ctx.fillRect(pylonX + 4, pylonTopY - 2, 2, 2);
  }

  function drawBundHeritageRow(ctx, p) {
    const out = outCol(p);

    // Bund Heritage Row (Peace Hotel 34..126, HSBC 138..248, Customs House 260..346)
    // Buildings themselves are Y-sorted foregroundProps in sprites.js (yBase: 520) so they
    // properly occlude Zhongshan E. 1st Rd buses (y=458, 464). Backdrop renders their
    // grounded granite foundation plinths & subtle dusk shadows cleanly at y=480..521.
    const plinths = [
      { x: 34,  w: 92,  stepX: 56, stepW: 48 },
      { x: 138, w: 110, stepX: 169, stepW: 48 },
      { x: 260, w: 86,  stepX: 283, stepW: 40 }
    ];
    for (let i = 0; i < plinths.length; i++) {
      const pl = plinths[i];
      ctx.fillStyle = out;
      ctx.globalAlpha = 0.28;
      ctx.fillRect(pl.x, 518, pl.w + 3, 5);
      ctx.globalAlpha = 1;

      ctx.fillStyle = out;
      ctx.fillRect(pl.x - 1, 479, pl.w + 2, 42);
      ctx.fillStyle = '#9c8d7e';
      ctx.fillRect(pl.x, 480, pl.w, 40);
      ctx.fillStyle = '#cfc0ad';
      ctx.fillRect(pl.x, 480, pl.w, 3);
      ctx.fillStyle = '#75685d';
      ctx.fillRect(pl.x, 516, pl.w, 4);
      ctx.fillStyle = '#dfd0be';
      ctx.fillRect(pl.stepX, 517, pl.stepW, 4);
    }
  }

  function drawYuGardenClassicalWing(ctx, p, du) {
    const out = outCol(p);

    // Ming-dynasty Jiangnan pavilion wings framing the north corners of the lotus pond
    // Strictly inside yu_pond_col (874, 494, 176, 72), leaving y=482 north walkway and huxintingPavilion (930..992) open!
    const wings = [
      { x: 876, w: 48, topY: 496, baseY: 516 },
      { x: 1000, w: 48, topY: 496, baseY: 516 }
    ];
    for (let i = 0; i < wings.length; i++) {
      const wg = wings[i];
      const cx = wg.x + Math.floor(wg.w * 0.5);
      // Whitewashed Jiangnan plaster wall & grey brick base
      ctx.fillStyle = out;
      ctx.fillRect(wg.x - 1, wg.topY, wg.w + 2, wg.baseY - wg.topY + 1);
      ctx.fillStyle = '#f2eadc';
      ctx.fillRect(wg.x, wg.topY + 2, Math.floor(wg.w * 0.65), wg.baseY - wg.topY - 2);
      ctx.fillStyle = '#c4baa8';
      ctx.fillRect(wg.x + Math.floor(wg.w * 0.65), wg.topY + 2, Math.ceil(wg.w * 0.35), wg.baseY - wg.topY - 2);

      // Crimson Ming lattice window & warm glowing interior
      ctx.fillStyle = '#6e221e';
      ctx.fillRect(cx - 9, wg.topY + 8, 18, 9);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(cx - 7, wg.topY + 9, 14, 7);
      ctx.fillStyle = '#7a2822';
      ctx.fillRect(cx - 1, wg.topY + 9, 2, 7);
      ctx.fillRect(cx - 7, wg.topY + 12, 14, 1);

      // Upturned dark-slate Jiangnan tiled eaves roof
      fillPolyInt(ctx, du, [
        [wg.x - 3, wg.topY + 5], [wg.x + 6, wg.topY - 4],
        [wg.x + wg.w - 6, wg.topY - 4], [wg.x + wg.w + 3, wg.topY + 5]
      ], out);
      fillPolyInt(ctx, du, [
        [wg.x - 2, wg.topY + 4], [wg.x + 7, wg.topY - 3],
        [cx, wg.topY - 3], [cx, wg.topY + 4]
      ], '#4a5261');
      fillPolyInt(ctx, du, [
        [cx, wg.topY + 4], [cx, wg.topY - 3],
        [wg.x + wg.w - 7, wg.topY - 3], [wg.x + wg.w + 2, wg.topY + 4]
      ], '#2b303b');
      // Dragon ridge coping highlight
      ctx.fillStyle = '#cfc2b0';
      ctx.fillRect(wg.x + 7, wg.topY - 4, wg.w - 14, 1);
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(wg.x - 2, wg.topY + 3, 2, 2);
      ctx.fillRect(wg.x + wg.w, wg.topY + 3, 2, 2);
    }

    // Taihu ornamental limestone rockeries perched in the NW & NE pond corners
    const rocks = [
      { x: 878, y: 516, w: 20, h: 16 },
      { x: 1026, y: 516, w: 20, h: 16 }
    ];
    for (let i = 0; i < rocks.length; i++) {
      const rk = rocks[i];
      fillPolyInt(ctx, du, [
        [rk.x, rk.y + rk.h], [rk.x + 3, rk.y + 4], [rk.x + 10, rk.y],
        [rk.x + rk.w - 3, rk.y + 5], [rk.x + rk.w, rk.y + rk.h]
      ], out);
      fillPolyInt(ctx, du, [
        [rk.x + 2, rk.y + rk.h - 1], [rk.x + 4, rk.y + 5],
        [rk.x + 10, rk.y + 2], [rk.x + 11, rk.y + rk.h - 1]
      ], '#b5ada8');
      fillPolyInt(ctx, du, [
        [rk.x + 11, rk.y + rk.h - 1], [rk.x + 10, rk.y + 2],
        [rk.x + rk.w - 4, rk.y + 6], [rk.x + rk.w - 2, rk.y + rk.h - 1]
      ], '#6b6469');
    }
  }

  // Signature Shanghai Golden-Autumn Wutong Plane Tree (法国梧桐)
  function drawWutongPlaneTree(ctx, cx, cy, r, seed, p) {
    const ix = Math.round(cx);
    const iy = Math.round(cy);
    const rad = Math.max(6, Math.round(r || 11));
    const out = outCol(p);

    // Ground cast shadow
    ctx.fillStyle = out;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(ix - Math.floor(rad * 0.8), iy + Math.floor(rad * 0.42), Math.floor(rad * 1.6), 3);
    ctx.globalAlpha = 1;

    // Pale mottled sycamore / plane-tree bark trunk with forked limbs
    const trunkH = Math.max(5, Math.floor(rad * 0.65));
    ctx.fillStyle = out;
    ctx.fillRect(ix - 2, iy - 1, 5, trunkH + 3);
    ctx.fillRect(ix - 5, iy - 4, 4, 4);
    ctx.fillRect(ix + 1, iy - 4, 4, 4);
    ctx.fillStyle = '#cfc2ad'; // sunlit left mottled plane-tree bark
    ctx.fillRect(ix - 1, iy, 2, trunkH + 1);
    ctx.fillStyle = '#857766';
    ctx.fillRect(ix + 1, iy, 1, trunkH + 1);
    ctx.fillRect(ix - 4, iy - 3, 2, 3);
    ctx.fillRect(ix + 2, iy - 3, 2, 3);

    // Layered multi-lobe golden-amber Wutong autumn foliage shelves (key light top-left!)
    const lobes = [
      { ox: -Math.floor(rad * 0.35), oy: -2,                      w: Math.floor(rad * 1.15), h: 6 },
      { ox:  Math.floor(rad * 0.32), oy: -Math.floor(rad * 0.32), w: Math.floor(rad * 1.15), h: 6 },
      { ox: -Math.floor(rad * 0.06), oy: -Math.floor(rad * 0.68), w: Math.floor(rad * 1.05), h: 5 }
    ];
    const outlineCol = '#3b2410';
    const darkCol = p.wutongDark || DEFAULT_PAL.wutongDark;
    const midCol = ((seed & 1) === 0) ? (p.wutongMid || DEFAULT_PAL.wutongMid) : '#b87428';
    const lightCol = p.wutongLight || DEFAULT_PAL.wutongLight;
    const rimCol = p.wutongRim || DEFAULT_PAL.wutongRim;

    for (let i = 0; i < lobes.length; i++) {
      const lb = lobes[i];
      const sx = ix + lb.ox - Math.floor(lb.w * 0.5);
      const sy = iy + lb.oy - Math.floor(lb.h * 0.5);
      ctx.fillStyle = outlineCol;
      ctx.fillRect(sx - 1, sy, lb.w + 2, lb.h + 1);
      ctx.fillRect(sx + 2, sy - 1, Math.max(2, lb.w - 4), lb.h + 2);
      ctx.fillStyle = darkCol;
      ctx.fillRect(sx, sy + 2, lb.w, lb.h - 1);
      ctx.fillStyle = midCol;
      ctx.fillRect(sx + 1, sy, Math.max(2, lb.w - 2), lb.h - 2);
      ctx.fillStyle = lightCol;
      ctx.fillRect(sx + 1, sy, Math.max(3, Math.floor(lb.w * 0.58)), 2);
      ctx.fillStyle = rimCol;
      ctx.fillRect(sx + 2, sy, Math.max(2, Math.floor(lb.w * 0.32)), 1);
    }
  }

  function drawShanghaiFoliage(ctx, mask, cfg, kits) {
    const p = getPal(cfg);
    const foliage = kits.FoliageKit || PixelCity.FoliageKit;
    const blockedTags = ['water', 'pond', 'road', 'plaza', 'building'];
    const trees = [];

    function tryAddTree(cx, cy, r, kind, variant, skipMask) {
      const ix = Math.round(cx);
      const iy = Math.round(cy);
      if (!skipMask && mask && typeof mask.isBlocked === 'function' && mask.isBlocked(ix, iy, blockedTags)) {
        return;
      }
      trees.push({ x: ix, y: iy, r: r, kind: kind, variant: variant || 'autumn' });
    }

    // 1. North-Bank Pudong Binjiang Park & Suzhou Creek Trees (y = 250..278)
    const northTrees = [
      { x: 14,  y: 252, r: 7, kind: 'wutong' },
      { x: 256, y: 274, r: 7, kind: 'wutong' },
      { x: 284, y: 276, r: 6, kind: 'pine' },
      { x: 326, y: 274, r: 7, kind: 'wutong' },
      { x: 368, y: 276, r: 7, kind: 'broadleaf', variant: 'ginkgoYellow' },
      { x: 400, y: 276, r: 6, kind: 'pine' },
      { x: 484, y: 276, r: 7, kind: 'wutong' },
      { x: 774, y: 275, r: 7, kind: 'wutong' },
      { x: 808, y: 276, r: 6, kind: 'conifer' },
      { x: 842, y: 275, r: 7, kind: 'wutong' },
      { x: 882, y: 276, r: 6, kind: 'broadleaf', variant: 'mapleRed' },
      { x: 924, y: 275, r: 7, kind: 'wutong' },
      { x: 954, y: 276, r: 6, kind: 'pine' }
    ];
    for (let i = 0; i < northTrees.length; i++) {
      const nt = northTrees[i];
      tryAddTree(nt.x, nt.y, nt.r, nt.kind, nt.variant, false);
    }

    // 2. Narrow Bund Masonry Pocket Accents & Yu Garden Pond Rockeries
    // Note: rockery trees sit inside Yu Pond collider rockeries (886, 524) & (1038, 524)
    tryAddTree(132, 512, 7, 'wutong', 'autumn', true);
    tryAddTree(254, 512, 7, 'wutong', 'autumn', true);
    tryAddTree(886, 524, 7, 'maple', 'mapleRed', true);
    tryAddTree(1038, 524, 7, 'pine', 'green', true);

    // 3. Outer West, East & South Autumn Wutong Park Borders (0 trees on water, roads, or open plazas!)
    const borderTrees = [
      { x: 8,    y: 492, r: 9,  kind: 'wutong' },
      { x: 9,    y: 542, r: 10, kind: 'maple', variant: 'mapleRed' },
      { x: 8,    y: 598, r: 10, kind: 'wutong' },
      { x: 9,    y: 654, r: 10, kind: 'ginkgo', variant: 'ginkgoYellow' },
      { x: 10,   y: 702, r: 9,  kind: 'pine' },
      { x: 1270, y: 494, r: 9,  kind: 'wutong' },
      { x: 1271, y: 552, r: 10, kind: 'pine' },
      { x: 1270, y: 612, r: 10, kind: 'wutong' },
      { x: 1271, y: 672, r: 10, kind: 'maple', variant: 'mapleRed' },
      { x: 1269, y: 712, r: 8,  kind: 'broadleaf', variant: 'olive' }
    ];
    for (let i = 0; i < borderTrees.length; i++) {
      const bt = borderTrees[i];
      tryAddTree(bt.x, bt.y, bt.r, bt.kind, bt.variant, false);
    }

    // Y-sort painter's order back-to-front
    trees.sort(function (a, b) { return a.y - b.y; });

    for (let i = 0; i < trees.length; i++) {
      const tr = trees[i];
      const seed = 400 + i * 19;
      if (tr.kind === 'wutong') {
        drawWutongPlaneTree(ctx, tr.x, tr.y, tr.r, seed, p);
      } else if (tr.kind === 'pine' && foliage && foliage.drawPine) {
        foliage.drawPine(ctx, tr.x, tr.y, tr.r, seed, p);
      } else if (tr.kind === 'conifer' && foliage && foliage.drawConifer) {
        foliage.drawConifer(ctx, tr.x, tr.y, tr.r, seed, p);
      } else if (tr.kind === 'maple' && foliage && foliage.drawMapleTree) {
        foliage.drawMapleTree(ctx, tr.x, tr.y, tr.r, seed, p, tr.variant || 'mapleRed');
      } else if (tr.kind === 'ginkgo' && foliage && foliage.drawGinkgoTree) {
        foliage.drawGinkgoTree(ctx, tr.x, tr.y, tr.r, seed, p, tr.variant || 'ginkgoYellow');
      } else if (foliage && foliage.drawBroadleaf) {
        foliage.drawBroadleaf(ctx, tr.x, tr.y, tr.r, seed, p, tr.variant || 'autumn');
      }
    }

    // Bottom edge golden Wutong & evergreen shrubs strictly outside plazas/roads/water
    if (foliage && typeof foliage.scatterCluster === 'function') {
      foliage.scatterCluster(ctx, 20, 709, 1240, 10, 26, {
        densityScale: 1.0,
        minRadius: 5,
        maxRadius: 8,
        speciesMix: ['autumn', 'olive', 'green', 'autumn'],
        palette: p,
        blockedTags: blockedTags
      }, mask);
    }
  }

  // ==========================================================================
  // PASS 3 HELPERS: Reflections, Paving, Zigzag Bridge, Lamps, Scatter & Signs
  // ==========================================================================

  function drawHuangpuReflections(ctx, sky) {
    if (!sky || typeof sky.drawWaterReflection !== 'function') return;

    // Broadway Mansions warm terracotta reflection in Suzhou Creek mouth
    sky.drawWaterReflection(ctx, 28, 264, 78, 22, '#e6987a', 0.22, 68);
    // Waibaidu Steel Truss silver shimmer
    sky.drawWaterReflection(ctx, 114, 280, 102, 16, '#cfdce3', 0.18, 164);
    // North Bund glass towers
    sky.drawWaterReflection(ctx, 254, 292, 134, 26, '#8ac2cf', 0.18, 310);

    // Oriental Pearl Tower crimson-magenta & golden sphere reflections (cx = 438)
    sky.drawWaterReflection(ctx, 418, 292, 40, 88, '#e8568c', 0.28, 438);
    sky.drawWaterReflection(ctx, 428, 296, 20, 56, '#ffd480', 0.20, 441);

    // Aurora Gold Tower rich amber ticker shimmer (cx = 521)
    sky.drawWaterReflection(ctx, 502, 292, 38, 64, '#f5c258', 0.30, 521);
    sky.drawWaterReflection(ctx, 510, 294, 22, 42, '#fff0b3', 0.18, 523);

    // Jin Mao Tower silver-gold spire reflection (cx = 580)
    sky.drawWaterReflection(ctx, 560, 292, 40, 86, '#b8d0d9', 0.24, 580);
    sky.drawWaterReflection(ctx, 570, 296, 20, 58, '#fae09e', 0.18, 582);

    // SWFC cyan-silver reflection (cx = 652)
    sky.drawWaterReflection(ctx, 632, 292, 40, 90, '#7ab8cc', 0.24, 652);
    sky.drawWaterReflection(ctx, 642, 296, 20, 62, '#ffe09e', 0.16, 654);

    // Shanghai Tower monumental twisting cyan-gold reflection (cx = 735)
    sky.drawWaterReflection(ctx, 710, 292, 50, 106, '#76c2cf', 0.28, 735);
    sky.drawWaterReflection(ctx, 722, 296, 26, 82, '#fae09e', 0.20, 738);

    // East Lujiazui towers
    sky.drawWaterReflection(ctx, 782, 292, 160, 42, '#96bcc7', 0.18, 860);

    // Nanpu Cable-Stayed Bridge pylon & spiral ramp golden-white reflections
    sky.drawWaterReflection(ctx, 1038, 292, 36, 76, '#f0e2c8', 0.24, 1056);
    sky.drawWaterReflection(ctx, 1146, 292, 96, 46, '#ffd98a', 0.22, 1194);
  }

  function drawNanjingNeonPortalArch(ctx, x0, x1, yTop, accentA, accentB, out) {
    const mid = Math.round((x0 + x1) * 0.5);
    // Slender curb-mounted vertical Art Deco neon pylons (yTop..yTop+12, clear of walking plaza!)
    ctx.fillStyle = out;
    ctx.fillRect(x0, yTop, 5, 13);
    ctx.fillRect(x1 - 5, yTop, 5, 13);
    ctx.fillStyle = '#363242';
    ctx.fillRect(x0 + 1, yTop + 1, 3, 11);
    ctx.fillRect(x1 - 4, yTop + 1, 3, 11);
    ctx.fillStyle = accentA;
    ctx.fillRect(x0 + 2, yTop + 2, 1, 8);
    ctx.fillRect(x1 - 3, yTop + 2, 1, 8);

    // Overhead Art Deco neon gantry beam above curb (yTop..yTop+6)
    ctx.fillStyle = out;
    ctx.fillRect(x0, yTop - 4, x1 - x0, 6);
    ctx.fillStyle = '#241d2e';
    ctx.fillRect(x0 + 1, yTop - 3, x1 - x0 - 2, 4);
    ctx.fillStyle = accentA;
    ctx.fillRect(x0 + 2, yTop - 3, x1 - x0 - 4, 1);
    ctx.fillStyle = accentB;
    ctx.fillRect(x0 + 4, yTop - 1, x1 - x0 - 8, 1);
    ctx.fillStyle = '#fff6d8';
    ctx.fillRect(mid - 10, yTop - 2, 20, 2);
  }

  function drawSouthBankPavingAndTram(ctx, p, terrain) {
    const out = outCol(p);

    // 1. Bund Riverfront Promenade (y = 412..448)
    terrain.drawPavedPlaza(ctx, BUND_PROMENADE_POLY, {
      baseCol: p.bundTileA || DEFAULT_PAL.bundTileA,
      tileB: p.bundTileB || DEFAULT_PAL.bundTileB,
      tileC: p.bundTileC || DEFAULT_PAL.bundTileC,
      stepX: 22,
      stepY: 12,
      style: 'isometric',
      gridCol: p.bundGrid || DEFAULT_PAL.bundGrid,
      gridStep: 20,
      onClipped: function (g) {
        // Art Deco inlaid stone mosaic trim along riverside walk (y = 415..419)
        g.fillStyle = '#635852';
        g.fillRect(0, 415, 1280, 4);
        g.fillStyle = '#e0d2be';
        for (let mx = 4; mx < 1276; mx += 12) {
          g.fillRect(mx, 416, 6, 2);
        }
        // Bund Signal Tower viewing pier stone apron (x=316..364)
        g.fillStyle = '#c9baaa';
        g.fillRect(316, 412, 48, 36);
        g.fillStyle = '#85776b';
        g.fillRect(316, 412, 1, 36);
        g.fillRect(363, 412, 1, 36);
      }
    });

    // 2. Bund Heritage Sidewalk (x = 18..420, y = 476..586)
    terrain.drawPavedPlaza(ctx, BUND_HERITAGE_POLY, {
      baseCol: p.bundTileA || DEFAULT_PAL.bundTileA,
      tileB: p.bundTileB || DEFAULT_PAL.bundTileB,
      tileC: p.bundTileC || DEFAULT_PAL.bundTileC,
      stepX: 20,
      stepY: 14,
      style: 'orthogonal',
      gridCol: p.bundGrid || DEFAULT_PAL.bundGrid,
      onClipped: function (g) {
        // Grand stone entrance step carpets in front of Peace Hotel, HSBC & Customs House
        const carpets = [[56, 48], [169, 48], [283, 40]];
        for (let i = 0; i < carpets.length; i++) {
          const cx = carpets[i][0];
          const cw = carpets[i][1];
          g.fillStyle = '#d9cbb8';
          g.fillRect(cx, 520, cw, 16);
          g.fillStyle = '#85766a';
          g.fillRect(cx, 522, cw, 1);
          g.fillRect(cx, 527, cw, 1);
          g.fillRect(cx, 534, cw, 2);
        }
      }
    });

    // 3. Nanjing Rd Plaza (x = 420..830, y = 476..594) + Ding-Ding Tram Rails (x=436..816, y=524..528)
    terrain.drawPavedPlaza(ctx, NANJING_PLAZA_POLY, {
      baseCol: p.nanjingTileA || DEFAULT_PAL.nanjingTileA,
      tileB: p.nanjingTileB || DEFAULT_PAL.nanjingTileB,
      tileC: p.nanjingTileC || DEFAULT_PAL.nanjingTileC,
      stepX: 20,
      stepY: 14,
      style: 'orthogonal',
      gridCol: p.nanjingGrid || DEFAULT_PAL.nanjingGrid,
      onClipped: function (g) {
        // Textured champagne-slate granite flagstone tramway runner (x=432..818, y=514..558)
        const MathUtils = PixelCity.MathUtils;
        for (let ty = 514; ty < 558; ty += 11) {
          const rowIdx = Math.floor((ty - 514) / 11);
          const xOff = (rowIdx & 1) === 0 ? 0 : 8;
          const th = Math.min(11, 558 - ty);
          for (let tx = 432 - xOff; tx < 818; tx += 16) {
            const rx = Math.max(432, tx);
            const rw = Math.min(818 - rx, tx + 16 - rx);
            if (rw <= 0) continue;
            const h = MathUtils.hash2D(rx * 3, ty * 7);
            g.fillStyle = h > 0.65 ? '#857a85' : (h > 0.30 ? '#786e78' : '#6c626d');
            g.fillRect(rx, ty, rw, th);
            g.fillStyle = '#524954';
            g.fillRect(rx, ty, 1, th);
          }
          g.fillStyle = '#524954';
          g.fillRect(432, ty, 386, 1);
        }
        // Inlaid decorative Art Deco border curb along tram promenade
        g.fillStyle = '#a89b9d';
        g.fillRect(432, 514, 386, 2);
        g.fillRect(432, 556, 386, 2);
        g.fillStyle = '#524954';
        for (let bx = 438; bx < 816; bx += 14) {
          g.fillRect(bx, 514, 4, 2);
          g.fillRect(bx, 556, 4, 2);
        }
      }
    });

    // Recessed Ding-Ding Heritage Tramway Stone Bed & Twin Steel Rails (wheels at y = 528!)
    ctx.fillStyle = '#47414d';
    ctx.fillRect(436, 521, 380, 10);
    // Embedded stone sleepers
    ctx.fillStyle = '#5c5461';
    for (let sx = 440; sx < 814; sx += 10) {
      ctx.fillRect(sx, 522, 4, 8);
    }
    // Twin steel rails at y = 524 and y = 528
    ctx.fillStyle = out;
    ctx.fillRect(436, 525, 380, 1);
    ctx.fillRect(436, 529, 380, 1);
    ctx.fillStyle = '#b8c4cc';
    ctx.fillRect(436, 524, 380, 1);
    ctx.fillRect(436, 528, 380, 1);
    ctx.fillStyle = '#eef5f7';
    for (let rx = 438; rx < 812; rx += 8) {
      ctx.fillRect(rx, 524, 4, 1);
      ctx.fillRect(rx + 3, 528, 4, 1);
    }

    // Open Overhead Nanjing Rd Art Deco Neon Portal Arches along north plaza border (y = 474..486)
    drawNanjingNeonPortalArch(ctx, 434, 530, 474, '#ff5c93', '#ffe08f', out);
    drawNanjingNeonPortalArch(ctx, 608, 700, 474, '#5ce6d8', '#ff80ab', out);

    // 4. Xintiandi Shikumen (x = 18..460, y = 588..708)
    terrain.drawPavedPlaza(ctx, XINTIANDI_POLY, {
      baseCol: p.shikumenTileA || DEFAULT_PAL.shikumenTileA,
      tileB: p.shikumenTileB || DEFAULT_PAL.shikumenTileB,
      tileC: p.shikumenTileC || DEFAULT_PAL.shikumenTileC,
      style: 'cobble',
      cobbleW: 10,
      cobbleH: 6,
      gridCol: p.shikumenGrid || DEFAULT_PAL.shikumenGrid,
      onClipped: function (g) {
        // Subtle Shikumen heritage courtyard stone inlay medallion centered at (160, 668)
        g.strokeStyle = '#9e8c7e';
        g.lineWidth = 2;
        g.beginPath();
        g.ellipse(160, 668, 32, 16, 0, 0, Math.PI * 2);
        g.stroke();
        g.strokeStyle = '#c4b1a0';
        g.lineWidth = 1;
        g.beginPath();
        g.ellipse(160, 668, 20, 10, 0, 0, Math.PI * 2);
        g.stroke();

        // Warm bistro stone terrace patio strip south of Wutong Cafe (222..310, 638..656)
        g.fillStyle = '#8c786c';
        g.fillRect(222, 638, 88, 16);
        g.fillStyle = '#b39e8c';
        g.fillRect(222, 638, 88, 1);
        g.fillRect(222, 653, 88, 1);
      }
    });

    // 5. Yu Garden & Xiaolongbao Plaza (cleanly excluding Yu Pond 874..1050, 494..566)
    const yuTileOpts = {
      baseCol: p.yuTileA || DEFAULT_PAL.yuTileA,
      tileB: p.yuTileB || DEFAULT_PAL.yuTileB,
      tileC: p.yuTileC || DEFAULT_PAL.yuTileC,
      stepX: 20,
      stepY: 14,
      style: 'orthogonal',
      gridCol: p.yuGrid || DEFAULT_PAL.yuGrid
    };
    terrain.drawPavedPlaza(ctx, YU_NORTH_STRIP_POLY, yuTileOpts);
    terrain.drawPavedPlaza(ctx, YU_WEST_STRIP_POLY, yuTileOpts);
    terrain.drawPavedPlaza(ctx, YU_EAST_STRIP_POLY, yuTileOpts);
    terrain.drawPavedPlaza(ctx, YU_SOUTH_WING_POLY, yuTileOpts);
    terrain.drawPavedPlaza(ctx, XIAOLONGBAO_PLAZA_POLY, {
      baseCol: p.yuTileA || DEFAULT_PAL.yuTileA,
      tileB: p.yuTileB || DEFAULT_PAL.yuTileB,
      tileC: p.yuTileC || DEFAULT_PAL.yuTileC,
      stepX: 20,
      stepY: 14,
      style: 'orthogonal',
      gridCol: p.yuGrid || DEFAULT_PAL.yuGrid,
      onClipped: function (g) {
        // Textured Jiangnan sandstone flagstone runner across Yuyuan Bazaar (520..1220, y = 648..684)
        const MathUtils = PixelCity.MathUtils;
        for (let ty = 648; ty < 684; ty += 9) {
          const rowIdx = Math.floor((ty - 648) / 9);
          const xOff = (rowIdx & 1) === 0 ? 0 : 8;
          const th = Math.min(9, 684 - ty);
          for (let tx = 520 - xOff; tx < 1220; tx += 16) {
            const rx = Math.max(520, tx);
            const rw = Math.min(1220 - rx, tx + 16 - rx);
            if (rw <= 0) continue;
            const h = MathUtils.hash2D(rx * 5, ty * 11);
            g.fillStyle = h > 0.65 ? '#9c8978' : (h > 0.30 ? '#8f7d6e' : '#827163');
            g.fillRect(rx, ty, rw, th);
            g.fillStyle = '#635347';
            g.fillRect(rx, ty, 1, th);
          }
          g.fillStyle = '#635347';
          g.fillRect(520, ty, 700, 1);
        }
        // Decorative inlaid mosaic border curbs flanking the Yuyuan Bazaar walk
        g.fillStyle = '#bfb09c';
        g.fillRect(520, 648, 700, 2);
        g.fillRect(520, 682, 700, 2);
        g.fillStyle = '#635347';
        for (let bx = 528; bx < 1216; bx += 16) {
          g.fillRect(bx, 648, 5, 2);
          g.fillRect(bx, 682, 5, 2);
        }
      }
    });

    // Outer Jiangnan stone framing border around Yu Pond (866..1058, 486..574, clear of water)
    ctx.strokeStyle = '#6e6056';
    ctx.lineWidth = 2;
    ctx.strokeRect(866, 486, 192, 88);
    ctx.strokeStyle = '#d4c4b2';
    ctx.lineWidth = 1;
    ctx.strokeRect(868, 488, 188, 84);
  }

  function drawNineTurnZigzagBridge(ctx, p, du) {
    const out = outCol(p);

    // Nine-Turn Zigzag Bridge (九曲桥) across Yu Garden Lotus Pond (874..1050, 494..566)
    // West approach (878,540)->(894,522)->(910,546)->(926,528)->(936,538)
    // East exit (986,538)->(1002,524)->(1018,550)->(1034,530)->(1046,546)
    // Completely clear of Huxinting Pavilion (x=930..992, y=476..542)
    const spans = [
      [[878, 540], [894, 522], [910, 546], [926, 528], [936, 538]],
      [[986, 538], [1002, 524], [1018, 550], [1034, 530], [1046, 546]]
    ];

    for (let s = 0; s < spans.length; s++) {
      const pts = spans[s];

      // Cool water shadow & timber pilings beneath each vertex
      for (let i = 0; i < pts.length; i++) {
        const vx = pts[i][0];
        const vy = pts[i][1];
        ctx.fillStyle = '#18333d';
        ctx.fillRect(vx - 2, vy + 3, 4, 7);
        ctx.fillStyle = '#5c3622';
        ctx.fillRect(vx - 1, vy + 3, 2, 5);
      }

      // Main teak wooden zigzag deck (dark outline + warm teak planking)
      for (let i = 0; i < pts.length - 1; i++) {
        drawLineInt(ctx, pts[i][0], pts[i][1] + 1, pts[i + 1][0], pts[i + 1][1] + 1, 9, out, du);
        drawLineInt(ctx, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], 7, '#a8693e', du);
        drawLineInt(ctx, pts[i][0], pts[i][1] - 1, pts[i + 1][0], pts[i + 1][1] - 1, 2, '#cf8f5e', du);
      }

      // Crisp crimson Ming lacquered zigzag railings + golden corner post finials
      for (let i = 0; i < pts.length - 1; i++) {
        drawLineInt(ctx, pts[i][0], pts[i][1] - 4, pts[i + 1][0], pts[i + 1][1] - 4, 3, out, du);
        drawLineInt(ctx, pts[i][0], pts[i][1] - 4, pts[i + 1][0], pts[i + 1][1] - 4, 1, '#c9463c', du);
      }
      for (let i = 0; i < pts.length; i++) {
        const vx = pts[i][0];
        const vy = pts[i][1];
        ctx.fillStyle = out;
        ctx.fillRect(vx - 1, vy - 6, 3, 5);
        ctx.fillStyle = '#d95246';
        ctx.fillRect(vx, vy - 5, 1, 3);
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(vx, vy - 6, 1, 1);
      }
    }
  }

  // Raised stone tree planter + Golden Wutong Plane Tree or Autumn Maple
  function drawRaisedWutongPlanter(ctx, cx, cy, r, seed, p, kind, foliage) {
    const out = outCol(p);
    const ix = Math.round(cx);
    const iy = Math.round(cy);

    // Cast ground shadow
    ctx.fillStyle = out;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(ix - 8, iy + 3, 17, 4);
    ctx.globalAlpha = 1;

    // Carved grey-stone raised square planter box (16x10 around (cx, cy))
    ctx.fillStyle = out;
    ctx.fillRect(ix - 8, iy - 4, 16, 10);
    ctx.fillStyle = '#9c8f84';
    ctx.fillRect(ix - 7, iy - 3, 14, 8);
    ctx.fillStyle = '#d6c8b6';
    ctx.fillRect(ix - 7, iy - 3, 14, 2); // sunlit top stone rim
    ctx.fillStyle = '#635852';
    ctx.fillRect(ix - 7, iy + 3, 14, 2); // shaded front face
    // Dark soil bed + scattered golden autumn leaves
    ctx.fillStyle = '#38271e';
    ctx.fillRect(ix - 5, iy - 1, 10, 4);
    ctx.fillStyle = '#ebb849';
    ctx.fillRect(ix - 4, iy + 1, 2, 1);
    ctx.fillRect(ix + 2, iy, 2, 1);

    if (kind === 'maple' && foliage && typeof foliage.drawMapleTree === 'function') {
      foliage.drawMapleTree(ctx, ix, iy - 2, r, seed, p, 'mapleRed');
    } else {
      drawWutongPlaneTree(ctx, ix, iy - 2, r, seed, p);
    }
  }

  // Striped outdoor parasol bistro table + stools
  function drawParasolBistroTable(ctx, cx, cy, umbA, umbB, out) {
    const ix = Math.round(cx);
    const iy = Math.round(cy);

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(ix - 10, iy + 4, 20, 4);
    ctx.globalAlpha = 1;

    // Two wooden stools flanking table
    ctx.fillStyle = out;
    ctx.fillRect(ix - 11, iy - 1, 5, 6);
    ctx.fillRect(ix + 6, iy - 1, 5, 6);
    ctx.fillStyle = '#a86b43';
    ctx.fillRect(ix - 10, iy, 3, 2);
    ctx.fillRect(ix + 7, iy, 3, 2);

    // Pedestal table with porcelain teapot & cups
    ctx.fillStyle = out;
    ctx.fillRect(ix - 1, iy, 2, 6);
    ctx.fillRect(ix - 7, iy - 3, 14, 5);
    ctx.fillStyle = '#cfc4b6';
    ctx.fillRect(ix - 6, iy - 2, 12, 3);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(ix - 4, iy - 2, 2, 2);
    ctx.fillRect(ix + 2, iy - 2, 2, 2);

    // Striped canopy parasol rising above table
    ctx.fillStyle = out;
    ctx.fillRect(ix - 1, iy - 12, 2, 11);
    ctx.fillRect(ix - 10, iy - 14, 20, 5);
    ctx.fillRect(ix - 7, iy - 16, 14, 3);
    for (let ux = -9; ux <= 6; ux += 4) {
      ctx.fillStyle = (((ux + 9) >> 2) & 1) === 0 ? umbA : umbB;
      ctx.fillRect(ix + ux, iy - 13, 4, 3);
    }
    ctx.fillStyle = umbA;
    ctx.fillRect(ix - 6, iy - 15, 12, 2);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(ix - 4, iy - 15, 5, 1);
  }

  function drawPlazasStallsTablesAndPlanters(ctx, p, arch, kits) {
    const out = outCol(p);
    const foliage = (kits && kits.FoliageKit) || PixelCity.FoliageKit;

    // 1. Xintiandi Wutong Boulevard Golden Plane-Tree Planters (x=18..460, y=588..708)
    const xintiandiPlanters = [
      { x: 36,  y: 608, r: 8, kind: 'wutong' },
      { x: 204, y: 606, r: 9, kind: 'wutong' },
      { x: 324, y: 602, r: 8, kind: 'wutong' },
      { x: 380, y: 604, r: 9, kind: 'maple' },
      { x: 180, y: 690, r: 8, kind: 'wutong' },
      { x: 368, y: 690, r: 8, kind: 'wutong' }
    ];
    for (let i = 0; i < xintiandiPlanters.length; i++) {
      const xp = xintiandiPlanters[i];
      drawRaisedWutongPlanter(ctx, xp.x, xp.y, xp.r, 510 + i * 17, p, xp.kind, foliage);
    }

    // 2. East Yu Garden Plaza Planter Accents & Bench ([1075..1170, 480..565])
    drawRaisedWutongPlanter(ctx, 1094, 488, 8, 611, p, 'wutong', foliage);
    arch.drawBench(ctx, 1154, 484, out);
    drawRaisedWutongPlanter(ctx, 1092, 556, 8, 629, p, 'maple', foliage);

    // 3. Yuyuan Bazaar Street Stalls (SILK, TEA, LANTERN, CANDY) & Planters ([740..1026, 598..624])
    drawRaisedWutongPlanter(ctx, 746, 600, 8, 647, p, 'wutong', foliage);

    // Stall 1: Jiangnan Silk Shop (816, 598)
    arch.drawStreetStall(ctx, 816, 598, {
      w: 36, h: 24, outline: out,
      awningCol: '#a83452', stripeCol: '#fff0d6',
      counterGlow: '#fae09e', counterBase: '#634330'
    });
    ctx.fillStyle = '#ff85b3'; ctx.fillRect(820, 613, 5, 3);
    ctx.fillStyle = '#7ef5eb'; ctx.fillRect(827, 613, 5, 3);
    ctx.fillStyle = '#ffe294'; ctx.fillRect(834, 613, 5, 3);

    // Stall 2: Classic Tea House Stall (862, 598)
    arch.drawStreetStall(ctx, 862, 598, {
      w: 36, h: 24, outline: out,
      awningCol: '#2e6e5e', stripeCol: '#f5ebd6',
      counterGlow: '#fae09e', counterBase: '#5c3f2e'
    });
    ctx.fillStyle = '#8c3f2c'; ctx.fillRect(867, 613, 4, 3);
    ctx.fillStyle = '#c49652'; ctx.fillRect(874, 613, 4, 3);
    ctx.fillStyle = '#4f8572'; ctx.fillRect(881, 613, 4, 3);

    // Stall 3: Paper Lantern Artisan (910, 598)
    arch.drawStreetStall(ctx, 910, 598, {
      w: 36, h: 24, outline: out,
      awningCol: '#c97b2c', stripeCol: '#fff0cc',
      counterGlow: '#ffe294', counterBase: '#6e4730'
    });
    for (let lx = 915; lx <= 939; lx += 8) {
      ctx.fillStyle = '#d9382e'; ctx.fillRect(lx, 609, 4, 4);
      ctx.fillStyle = '#ffe08f'; ctx.fillRect(lx + 1, 610, 2, 2);
    }

    // Stall 4: Pear-Syrup Candy & Sweet Stall (958, 598)
    arch.drawStreetStall(ctx, 958, 598, {
      w: 36, h: 24, outline: out,
      awningCol: '#c44e42', stripeCol: '#fff0cc',
      counterGlow: '#fae09e', counterBase: '#664332'
    });
    ctx.fillStyle = '#f2c85c'; ctx.fillRect(963, 613, 4, 3);
    ctx.fillStyle = '#f28da8'; ctx.fillRect(970, 613, 4, 3);
    ctx.fillStyle = '#9ce6d4'; ctx.fillRect(977, 613, 4, 3);

    drawRaisedWutongPlanter(ctx, 1018, 612, 8, 673, p, 'maple', foliage);

    // 4. Yuyuan Bazaar Parasol Bistro Tables (y = 668..686, clear of NPCs!)
    const bazaarTables = [
      { cx: 714, cy: 678, umbA: '#a83452', umbB: '#f5ebd6' },
      { cx: 780, cy: 680, umbA: '#2e6e5e', umbB: '#f5ebd6' },
      { cx: 978, cy: 678, umbA: '#c97b2c', umbB: '#fff0d6' },
      { cx: 1002, cy: 670, umbA: '#3d7b8a', umbB: '#f5ebd6' }
    ];
    for (let i = 0; i < bazaarTables.length; i++) {
      const tb = bazaarTables[i];
      drawParasolBistroTable(ctx, tb.cx, tb.cy, tb.umbA, tb.umbB, out);
    }
  }

  function drawBundArtDecoLamp(ctx, x, y, out, glow) {
    const ix = Math.round(x);
    const iy = Math.round(y);

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(ix - 2, iy, 9, 3);
    ctx.globalAlpha = 1;

    // Ornate fluted cast-iron base & column
    ctx.fillStyle = out;
    ctx.fillRect(ix - 3, iy - 4, 7, 5);
    ctx.fillRect(ix - 1, iy - 22, 4, 20);
    ctx.fillStyle = '#333b42';
    ctx.fillRect(ix - 2, iy - 3, 5, 3);
    ctx.fillRect(ix, iy - 21, 2, 19);
    ctx.fillStyle = '#73828a';
    ctx.fillRect(ix, iy - 20, 1, 17);

    // Art Deco twin scrolled arm crossbar & top finial
    ctx.fillStyle = out;
    ctx.fillRect(ix - 6, iy - 22, 14, 3);
    ctx.fillRect(ix, iy - 25, 2, 4);
    ctx.fillStyle = '#607075';
    ctx.fillRect(ix - 5, iy - 21, 12, 1);

    // Twin warm glowing amber globes
    const globes = [-5, 5];
    for (let g = 0; g < globes.length; g++) {
      const gx = ix + globes[g];
      ctx.fillStyle = out;
      ctx.fillRect(gx - 2, iy - 27, 5, 6);
      ctx.fillStyle = glow;
      ctx.fillRect(gx - 1, iy - 26, 3, 4);
      ctx.fillStyle = '#fffbe6';
      ctx.fillRect(gx, iy - 25, 1, 2);
    }
  }

  function drawPromenadeFixturesAndScatter(ctx, mask, cfg, p, terrain, arch) {
    const out = outCol(p);
    const glow = p.lampGlow || DEFAULT_PAL.lampGlow;

    // 1. Bund Riverfront Railing along y = 409 (leaving pier opening 320..360 for bundSignalTower)
    const railOpts = {
      outline: out,
      curbCol: p.graniteCoping || DEFAULT_PAL.graniteCoping,
      railCol: p.railing || DEFAULT_PAL.railing,
      postCol: p.railingDark || DEFAULT_PAL.railingDark,
      postStep: 10,
      height: 8
    };
    terrain.drawRailing(ctx, 4, 409, 318, 409, railOpts);
    terrain.drawRailing(ctx, 362, 409, 1276, 409, railOpts);

    // Stone portal pillars flanking the Bund Signal Tower pier gap (318 & 362)
    const pierPosts = [318, 362];
    for (let i = 0; i < pierPosts.length; i++) {
      const px = pierPosts[i];
      ctx.fillStyle = out;
      ctx.fillRect(px - 3, 398, 7, 13);
      ctx.fillStyle = '#b8a898';
      ctx.fillRect(px - 2, 399, 5, 11);
      ctx.fillStyle = '#f2e6d4';
      ctx.fillRect(px - 2, 399, 5, 2);
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(px - 1, 401, 3, 2);
    }

    // 2. Vintage Art Deco Bund Riverfront Streetlamps along y = 413
    for (let i = 0; i < BUND_LAMP_XS.length; i++) {
      drawBundArtDecoLamp(ctx, BUND_LAMP_XS[i], 413, out, glow);
    }

    // 3. Zhongshan E. 1st Rd dashed centerline (y = 460) & 4 white zebra crosswalks (210, 480, 640, 920)
    ctx.fillStyle = '#ede2d0';
    for (let i = 0; i < CROSSWALK_XS.length; i++) {
      const cx = CROSSWALK_XS[i];
      for (let cy = 452; cy <= 467; cy += 4) {
        ctx.fillRect(cx - 7, cy, 14, 2);
      }
    }
    ctx.fillStyle = '#e8cf8e';
    for (let dx = 6; dx < 1272; dx += 16) {
      let skip = false;
      for (let c = 0; c < CROSSWALK_XS.length; c++) {
        if (dx >= CROSSWALK_XS[c] - 11 && dx <= CROSSWALK_XS[c] + 11) {
          skip = true;
          break;
        }
      }
      if (!skip) ctx.fillRect(dx, 460, 8, 1);
    }

    // 4. District Vintage Streetlamps, Yu Garden Stone Lanterns & Benches (verified clear of NPCs/colliders/spawn)
    const vintageLamps = [
      // Bund Heritage south curb
      [54, 560], [160, 560], [278, 560], [406, 560],
      // Nanjing Rd north & south curbs
      [430, 454], [598, 454], [708, 454], [818, 454],
      [628, 566], [786, 566],
      // Xintiandi Shikumen south border
      [30, 680], [168, 680], [344, 680], [430, 680],
      // Xiaolongbao & Shengjian south border
      [508, 680], [744, 680], [924, 680], [1058, 680], [1232, 680]
    ];
    for (let i = 0; i < vintageLamps.length; i++) {
      arch.drawStreetlampPost(ctx, vintageLamps[i][0], vintageLamps[i][1], {
        style: 'vintage', outline: out, lampGlow: glow
      });
    }

    // 4 traditional stone lanterns seated on the 4 corners of Yu Garden Pond coping
    const stoneLanterns = [
      [878, 504], [1046, 504], [878, 558], [1046, 558]
    ];
    for (let i = 0; i < stoneLanterns.length; i++) {
      arch.drawStreetlampPost(ctx, stoneLanterns[i][0], stoneLanterns[i][1], {
        style: 'stoneLantern', outline: out, lampGlow: glow,
        stoneDark: '#6e6561', stoneLight: '#d4c6b4'
      });
    }

    // Slatted wooden benches strictly clear of spawn, colliders, landmarks & NPC routes
    const benches = [
      [384, 412], [744, 412], [1224, 412],
      [24, 434], [696, 434], [936, 434],
      [192, 574],
      [116, 692], [244, 692], [386, 692],
      [716, 692], [848, 692], [1224, 692]
    ];
    for (let i = 0; i < benches.length; i++) {
      arch.drawBench(ctx, benches[i][0], benches[i][1], out);
    }

    // 5. Masked Ground Details & Golden Autumn Wutong Leaf Scatter (strictly outside water, roads, plazas)
    if (terrain && typeof terrain.scatterGroundDetails === 'function') {
      terrain.scatterGroundDetails(ctx, { x: 2, y: 476, w: 1276, h: 242 }, 150, {
        outline: out,
        boulderDark: '#6e655e',
        boulderLight: '#9e9286',
        mossCol: '#587d48',
        grassLight: '#73a354',
        grassDark: '#2f4a2e',
        boulderEvery: 16,
        blockedTags: ['water', 'pond', 'road', 'plaza', 'building'],
        seed: 213
      }, mask);
    }

    const MathUtils = PixelCity.MathUtils;
    const wutongCols = ['#ebb849', '#c48c2d', '#ffe48a', '#b55635'];
    for (let i = 0; i < 120; i++) {
      const gx = 4 + Math.floor(MathUtils.hash2D(i * 7 + 3, 619) * 1272);
      const gy = 478 + Math.floor(MathUtils.hash2D(i * 11 + 5, 733) * 240);
      if (mask && mask.isBlocked(gx, gy, ['water', 'pond', 'road', 'plaza', 'building'])) continue;
      ctx.fillStyle = wutongCols[i & 3];
      ctx.fillRect(gx, gy, (i & 1) === 0 ? 2 : 1, 1);
    }
  }

  // ==========================================================================
  // PASS 3 SIGNAGE: 23 Crisp Readable Uppercase Signs (PixelFont & MicroText)
  // ==========================================================================
  function drawSignPlaque(ctx, pf, arch, text, cx, y, opts) {
    const o = opts || {};
    const usePF = !!o.usePixelFont && pf && typeof pf.drawText === 'function';
    const textW = usePF
      ? pf.measureWidth(text, 1, 1)
      : (arch ? arch.measureMicroText(text) : text.length * 4);
    const padX = typeof o.padX === 'number' ? o.padX : 3;
    const w = Math.max(12, textW + padX * 2);
    const h = o.h || 9;
    const x = Math.round(cx - w * 0.5);
    const iy = Math.round(y);
    const frameCol = o.frame || '#161218';
    const bgCol = o.bg || '#191421';
    const trimCol = o.trim || '#e3b664';
    const textCol = o.textCol || '#fff8de';

    if (o.posts) {
      ctx.fillStyle = frameCol;
      ctx.fillRect(x + 2, iy + h, 2, o.postH || 5);
      ctx.fillRect(x + w - 4, iy + h, 2, o.postH || 5);
      ctx.fillStyle = '#7d7470';
      ctx.fillRect(x + 2, iy + h, 1, Math.max(1, (o.postH || 5) - 1));
      ctx.fillRect(x + w - 4, iy + h, 1, Math.max(1, (o.postH || 5) - 1));
    }

    ctx.fillStyle = frameCol;
    ctx.fillRect(x, iy, w, h);
    ctx.fillStyle = bgCol;
    ctx.fillRect(x + 1, iy + 1, w - 2, h - 2);
    ctx.fillStyle = trimCol;
    ctx.fillRect(x + 1, iy + 1, w - 2, 1);
    if (o.bottomTrim) {
      ctx.fillRect(x + 1, iy + h - 2, w - 2, 1);
    }

    const tx = x + Math.floor((w - textW) * 0.5);
    const ty = iy + Math.floor((h - 5) * 0.5);
    if (usePF) {
      pf.drawText(ctx, text, tx, ty, { scale: 1, gap: 1, color: textCol, outlineColor: null });
    } else if (arch && typeof arch.drawMicroText === 'function') {
      arch.drawMicroText(ctx, text, tx, ty, textCol);
    }
  }

  function drawShanghaiSignage(ctx, p, kits) {
    const pf = (kits && kits.PixelFont) || PixelCity.PixelFont || null;
    const arch = (kits && kits.ArchKit) || PixelCity.ArchKit || null;
    const out = outCol(p);

    // --- 1. North-Bank, Suzhou Creek & Lujiazui Signs (8) ---
    drawSignPlaque(ctx, pf, arch, 'BROADWAY', 70, 206, {
      frame: out, bg: '#24171c', trim: '#e07a5f', textCol: '#fff4de', padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'WAIBAIDU', 164, 246, {
      frame: out, bg: '#18222b', trim: '#a8c4cf', textCol: '#fff8de', padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'AURORA', 521, 198, {
      frame: out, bg: '#211914', trim: '#f2c85c', textCol: '#ffe680', padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'JIN MAO', 580, 192, {
      frame: out, bg: '#162029', trim: '#e8c468', textCol: '#fff8de', padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'SWFC', 652, 128, {
      frame: out, bg: '#16242e', trim: '#78d4e0', textCol: '#e8fcff', padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'SHANGHAI', 735, 196, {
      frame: out, bg: '#141e29', trim: '#7ef5eb', textCol: '#fff8de', usePixelFont: true, padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'LUJIAZUI', 438, 258, {
      frame: out, bg: '#261424', trim: '#ff70a6', textCol: '#fff4de', padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'NANPU', 1056, 244, {
      frame: out, bg: '#1a2029', trim: '#f2c85c', textCol: '#fff8de', padX: 2
    });

    // --- 2. Bund Waterfront Sign (1; Peace Hotel, HSBC & Customs signs live on foregroundProps!) ---
    drawSignPlaque(ctx, pf, arch, 'BUND', 268, 401, {
      frame: out, bg: '#1c1824', trim: '#e8c468', textCol: '#fff8de', usePixelFont: true, padX: 3, bottomTrim: true
    });

    // --- 3. Nanjing Road, Xintiandi, Yu Garden & Yuyuan Bazaar Signs (13) ---
    drawSignPlaque(ctx, pf, arch, 'NANJING RD', 482, 472, {
      frame: out, bg: '#261224', trim: '#ff5c93', textCol: '#ffe680', usePixelFont: true, padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'WING ON', 654, 472, {
      frame: out, bg: '#142426', trim: '#5ce6d8', textCol: '#fff8de', usePixelFont: true, padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'XINTIANDI', 42, 583, {
      frame: out, bg: '#24181a', trim: '#e08a5f', textCol: '#fff4de', padX: 2, posts: true, postH: 4
    });
    drawSignPlaque(ctx, pf, arch, 'SHIKUMEN', 178, 584, {
      frame: out, bg: '#21181a', trim: '#d96452', textCol: '#fff8de', usePixelFont: true, padX: 2, posts: true, postH: 4, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'WUTONG', 356, 584, {
      frame: out, bg: '#241c14', trim: '#ebb849', textCol: '#fff4d6', usePixelFont: true, padX: 2, posts: true, postH: 4, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'YU GARDEN', 900, 492, {
      frame: out, bg: '#291416', trim: '#d94c3e', textCol: '#ffe680', padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'HUXINTING', 1024, 492, {
      frame: out, bg: '#162420', trim: '#e8c468', textCol: '#fff8de', padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'XIAOLONGBAO', 629, 583, {
      frame: out, bg: '#291712', trim: '#f2b84f', textCol: '#fff8de', usePixelFont: true, padX: 2, posts: true, postH: 10, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'SILK', 834, 588, {
      frame: out, bg: '#26131c', trim: '#ff85b3', textCol: '#fff8de', padX: 2, posts: true, postH: 3
    });
    drawSignPlaque(ctx, pf, arch, 'TEA', 880, 588, {
      frame: out, bg: '#142620', trim: '#6ad18c', textCol: '#fff8de', padX: 2, posts: true, postH: 3
    });
    drawSignPlaque(ctx, pf, arch, 'LANTERN', 928, 588, {
      frame: out, bg: '#291910', trim: '#f2b84f', textCol: '#ffe680', padX: 2, posts: true, postH: 3
    });
    drawSignPlaque(ctx, pf, arch, 'CANDY', 976, 588, {
      frame: out, bg: '#291416', trim: '#e07a5f', textCol: '#fff4de', padX: 2, posts: true, postH: 3
    });
    drawSignPlaque(ctx, pf, arch, 'SHENGJIAN', 1121, 586, {
      frame: out, bg: '#261812', trim: '#e07a5f', textCol: '#ffe694', usePixelFont: true, padX: 2, posts: true, postH: 11, bottomTrim: true
    });
  }

  // ==========================================================================
  // Register Full 3-Pass SceneComposer Backdrop for 'shanghai'
  // ==========================================================================
  PixelCity.SceneComposer.defineBackdrop('shanghai', function (composer, cfg, kits) {
    composer.pass(1, 'layout-and-masks', function (ctx, mask, config, k) {
      const activeCfg = config || cfg || {};
      const p = getPal(activeCfg);
      const du = (k && k.DrawUtils) || PixelCity.DrawUtils;
      const sky = (k && k.SkyWaterKit) || PixelCity.SkyWaterKit;
      const terrain = (k && k.TerrainKit) || PixelCity.TerrainKit;
      const W = activeCfg.width || 1280;
      const H = activeCfg.height || 720;

      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = 1;

      drawSkyAndAtmosphere(ctx, W, p, du, sky);
      drawNorthBankAndHorizonBase(ctx, W, p, du, terrain);
      drawHuangpuAndEmbankments(ctx, W, p, du, sky);
      drawSouthBankBaseTerrain(ctx, W, H, p, du);
      registerRegions(mask, activeCfg);
    });

    composer.pass(2, 'structures-and-foliage', function (ctx, mask, config, k) {
      const activeCfg = config || cfg || {};
      const p = getPal(activeCfg);
      const du = (k && k.DrawUtils) || PixelCity.DrawUtils;
      const arch = (k && k.ArchKit) || PixelCity.ArchKit;

      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = 1;

      drawDistantSkylineBand(ctx, arch);
      drawBroadwayAndWaibaidu(ctx, p, du);
      drawLujiazuiSkyline(ctx, p, du);
      drawNanpuBridge(ctx, p, du);
      drawBundHeritageRow(ctx, p);
      drawYuGardenClassicalWing(ctx, p, du);
      drawShanghaiFoliage(ctx, mask, activeCfg, k || kits || {});
    });

    composer.pass(3, 'micro-details-and-fixtures', function (ctx, mask, config, k) {
      const activeCfg = config || cfg || {};
      const p = getPal(activeCfg);
      const du = (k && k.DrawUtils) || PixelCity.DrawUtils;
      const sky = (k && k.SkyWaterKit) || PixelCity.SkyWaterKit;
      const terrain = (k && k.TerrainKit) || PixelCity.TerrainKit;
      const arch = (k && k.ArchKit) || PixelCity.ArchKit;

      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = 1;

      drawHuangpuReflections(ctx, sky);
      drawSouthBankPavingAndTram(ctx, p, terrain);
      drawNineTurnZigzagBridge(ctx, p, du);
      drawPlazasStallsTablesAndPlanters(ctx, p, arch, k || kits || {});
      drawPromenadeFixturesAndScatter(ctx, mask, activeCfg, p, terrain, arch);
      drawShanghaiSignage(ctx, p, k || kits || {});
    });
  });
})(window);
