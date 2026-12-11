/* ==========================================================================
   World Pack: Chongqing — backdrop.js
   1280x720 High-Detail 3-Pass SceneComposer Panorama (Mountain-City Dusk)
   Two-River Confluence (Jialing Emerald + Yangtze Ochre-Teal), Liziba
   Monorail-Through-Building, Chongqing Grand Theatre, Yuzhong WFC,
   11-Tier Hongyadong Diaojiaolou, Qiansimen Cable-Stayed Bridge, Raffles
   City Chaotianmen (8 Curved Sail Towers + Crystal Skybridge), Nanshan
   Golden Pagoda, Yangtze River Cableway, Ciqikou Stepped Town, Jiefangbei
   Liberation Monument, Shibati & Nine-Grid Spicy Chili Hotpot Street.
   Key Light: Upper-left dusk sun at (220, 86). Outline: #171110.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.SceneComposer) return;

  const DEFAULT_OUTLINE = '#171110';

  const DEFAULT_PAL = {
    outline: '#171110',

    // Misty Mountain-City Dusk Sky
    skyTop: '#2b1f33',
    skyUpper: '#4d2b3e',
    skyMid: '#873b3e',
    skyLow: '#c76346',
    skyHorizon: '#edb06b',
    cloudShade: '#7c4654',
    cloudMid: '#cc7d68',
    cloudBright: '#f7c58a',

    // Two-River Confluence
    jialingDeep: '#1e4c49',
    jialingDark: '#26615b',
    jialingMid: '#32786f',
    jialingLight: '#429184',
    yangtzeDeep: '#52593e',
    yangtzeDark: '#656a46',
    yangtzeMid: '#7a7a50',
    yangtzeLight: '#8f8759',
    riverSparkle: '#ffe094',

    // Ground, Stone, Roads & Plazas
    graniteCoping: '#d6c1a7',
    graniteLight: '#bfa88e',
    graniteMid: '#96806c',
    graniteDark: '#665448',
    asphalt: '#342e33',
    asphaltInner: '#413a40',
    roadMarking: '#e8d29e',
    plazaTileA: '#baa38b',
    plazaTileB: '#a68e78',
    plazaTileC: '#ccb79f',
    plazaGrid: '#786250',
    plazaAccent: '#8c6e58',
    railing: '#dfd0ba',
    railingDark: '#4d3d35',

    // Foliage & Camellia / Ginkgo
    forestOutline: '#152116',
    forestDeep: '#1b331e',
    trunk: '#523426',
    trunkLight: '#78503c',
    coniferShade: '#192e1b',
    coniferMidA: '#2a4a28',
    coniferMidB: '#385c30',
    coniferLight: '#5a803e',
    pineDark: '#192e1b',
    lampGlow: '#ffe08f'
  };

  // Exact shared Two-River Confluence polygon (north edge dips around Chaotianmen Spit)
  const WATER_POLY = [
    [0, 292], [920, 292], [945, 304], [1205, 304],
    [1225, 292], [1280, 292], [1280, 408], [0, 408]
  ];

  // Chaotianmen Peninsula Spit ship-prow platform
  const CHAOTIANMEN_SPIT_POLY = [
    [920, 274], [1225, 274], [1225, 292], [1205, 304], [945, 304], [920, 292]
  ];

  // South-bank districts for Pass 3 clipped paving
  const CIQIKOU_UPPER_POLY = [
    [18, 476], [410, 476], [410, 578], [18, 578]
  ];
  const CIQIKOU_LOWER_POLY = [
    [18, 584], [410, 584], [410, 708], [18, 708]
  ];
  const JIEFANGBEI_UPPER_POLY = [
    [410, 476], [830, 476], [830, 594], [410, 594]
  ];
  const BAYI_LOWER_POLY = [
    [410, 594], [830, 594], [830, 708], [410, 708]
  ];
  const SHIBATI_UPPER_POLY = [
    [830, 476], [1260, 476], [1260, 594], [830, 594]
  ];
  const HOTPOT_LOWER_POLY = [
    [830, 594], [1260, 594], [1260, 708], [830, 708]
  ];

  // Twilight clouds framed around WFC, Qiansimen, Raffles City & skywriting lane
  const DUSK_CLOUDS = [
    { x: 92,   y: 88,  s: 1.05 },
    { x: 372,  y: 72,  s: 0.92 },
    { x: 632,  y: 96,  s: 1.08 },
    { x: 886,  y: 66,  s: 0.94 },
    { x: 1188, y: 84,  s: 0.96 }
  ];

  // Atmospheric dusk palettes for Yuzhong mountain-city skyline
  const CQ_SKYLINE_PALETTES = [
    { shade: '#61565e', lit: '#94838a', rim: '#cfa89c' }, // dusk slate-mauve
    { shade: '#735852', lit: '#b08b7b', rim: '#ebbf9b' }, // warm sandstone terracotta
    { shade: '#4c626b', lit: '#7da1ab', rim: '#bdd6d4' }, // misty river-teal glass
    { shade: '#6e5c52', lit: '#ab9480', rim: '#e3c8a6' }, // mountain concrete beige
    { shade: '#5e4b52', lit: '#96777d', rim: '#d9b0aa' }  // plum-brick dusk
  ];

  // 4x4 Bayer ordered dither threshold matrix (0..15) for crisp Two-River Confluence seam
  const BAYER4 = [
    [0,  8,  2,  10],
    [12, 4,  14, 6],
    [3,  11, 1,  9],
    [15, 7,  13, 5]
  ];

  // Exact Nanbin Ave crosswalks from Spatial Contract
  const AVENUE_CROSSWALK_XS = [210, 480, 656, 920];

  // Nanbin Riverfront lamps (synced to map-config.js flickerLights, clear of Cableway 266..326 & Qiansimen 844..870)
  const RIVERFRONT_LAMP_XS = [64, 168, 252, 368, 470, 566, 680, 790, 900, 1010, 1120, 1224];

  // Fixture boxes for Pass 3 scatter guards
  const FIXTURE_GUARD_BOXES = [
    [264, 396, 62, 46],   // Yangtze Cableway south station
    [36,  476, 126, 48],  // Ciqikou gables & gate
    [208, 478, 86, 58],   // Chuan Opera teahouse
    [116, 600, 60, 46],   // Xiaomian noodle stall
    [594, 432, 48, 76],   // Liberation Monument
    [502, 478, 48, 40],   // Jiefangbei kiosk
    [574, 596, 72, 52],   // Bayi Snack pavilion
    [890, 478, 88, 60],   // Hotpot pavilion
    [1178, 486, 46, 44],  // Mini 24H store
    [1022, 598, 62, 48],  // Grilled Fish stall
    [884, 646, 354, 54]   // Nine-grid hotpot courtyard
  ];

  // --------------------------------------------------------------------------
  // Integer Pixel Geometry & Text Helpers
  // --------------------------------------------------------------------------
  function getPal(cfg) {
    return (cfg && cfg.palette) ? cfg.palette : DEFAULT_PAL;
  }

  function outCol(p) {
    return (p && p.outline) ? p.outline : DEFAULT_OUTLINE;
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
    if (du && typeof du.fillPixelEllipse === 'function') {
      du.fillPixelEllipse(ctx, Math.round(cx), Math.round(cy), Math.round(rx), Math.round(ry));
    } else {
      const irx = Math.round(rx);
      const iry = Math.round(ry);
      const icx = Math.round(cx);
      const icy = Math.round(cy);
      for (let dy = -iry; dy <= iry; dy += 2) {
        const ratio = dy / Math.max(1, iry);
        const span = Math.floor(irx * Math.sqrt(Math.max(0, 1 - ratio * ratio)));
        if (span > 0) ctx.fillRect(icx - span, icy + dy, span * 2, 2);
      }
    }
  }

  function fillDiscInt(ctx, du, cx, cy, r, col) {
    if (col) ctx.fillStyle = col;
    if (du && typeof du.fillPixelDisc1px === 'function') {
      du.fillPixelDisc1px(ctx, Math.round(cx), Math.round(cy), Math.round(r));
    } else if (du && typeof du.fillPixelDisc === 'function') {
      du.fillPixelDisc(ctx, Math.round(cx), Math.round(cy), Math.round(r));
    } else {
      const ir = Math.round(r);
      const icx = Math.round(cx);
      const icy = Math.round(cy);
      for (let dy = -ir; dy <= ir; dy++) {
        const span = Math.floor(Math.sqrt(Math.max(0, ir * ir - dy * dy)));
        if (span > 0) ctx.fillRect(icx - span, icy + dy, span * 2, 1);
      }
    }
  }

  function drawSignPlaque(ctx, pf, arch, text, cx, y, opts) {
    const o = opts || {};
    // Force PixelFont whenever digits beyond 2/4 appear (e.g. '8D CITY', '9-GRID')
    const hasExtraDigit = /[01356789]/.test(text);
    const usePF = (o.usePixelFont !== false && pf && typeof pf.drawText === 'function') && (o.usePixelFont || hasExtraDigit || !arch);
    const textW = usePF
      ? pf.measureWidth(text, 1, 1)
      : (arch ? arch.measureMicroText(text) : text.length * 4);
    const padX = typeof o.padX === 'number' ? o.padX : 3;
    const w = Math.max(12, textW + padX * 2);
    const h = o.h || 9;
    const x = Math.round(cx - w * 0.5);
    const iy = Math.round(y);
    const frameCol = o.frame || DEFAULT_OUTLINE;
    const bgCol = o.bg || '#1c1414';
    const trimCol = o.trim || '#f0a838';
    const textCol = o.textCol || '#fff6d8';

    if (o.posts) {
      ctx.fillStyle = frameCol;
      ctx.fillRect(x + 2, iy + h, 2, o.postH || 5);
      ctx.fillRect(x + w - 4, iy + h, 2, o.postH || 5);
      ctx.fillStyle = '#8a7a6c';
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

  // --------------------------------------------------------------------------
  // Chongqing Botanical Helpers: Mountain Banyan (Huangjue) & Camellia
  // --------------------------------------------------------------------------
  function drawChongqingBanyan(ctx, cx, cy, r, seed, pal) {
    const ix = Math.round(cx);
    const iy = Math.round(cy);
    const rad = Math.max(7, Math.round(r || 12));
    const fOut = (pal && pal.forestOutline) || DEFAULT_PAL.forestOutline;
    const bOut = outCol(pal);

    // Contact shadow
    ctx.fillStyle = '#120d0c';
    ctx.globalAlpha = 0.28;
    ctx.fillRect(ix - Math.floor(rad * 1.05), iy + Math.floor(rad * 0.4), Math.floor(rad * 2.1), 4);
    ctx.globalAlpha = 1;

    // Gnarled buttressed trunk (left-lit from key light 220,86)
    const trunkH = Math.max(5, Math.floor(rad * 0.6));
    ctx.fillStyle = bOut;
    ctx.fillRect(ix - 4, iy - 1, 8, trunkH + 3);
    ctx.fillRect(ix - 7, iy - 3, 5, 4);
    ctx.fillRect(ix + 2, iy - 3, 5, 4);
    ctx.fillStyle = '#6b4736';
    ctx.fillRect(ix - 3, iy, 3, trunkH + 1);
    ctx.fillStyle = '#3b261d';
    ctx.fillRect(ix, iy, 3, trunkH + 1);

    // Hanging aerial roots
    const rootSpan = Math.max(5, Math.floor(rad * 0.85));
    const rootCount = rad >= 11 ? 4 : 2;
    for (let k = 0; k < rootCount; k++) {
      const frac = rootCount === 1 ? 0 : (k / (rootCount - 1)) * 2 - 1;
      const rx = ix + Math.round(frac * rootSpan);
      if (Math.abs(rx - ix) < 4) continue;
      const rLen = 4 + (Math.abs(seed + k * 7) % 4);
      ctx.fillStyle = '#473026';
      ctx.fillRect(rx, iy - 2, 1, rLen);
    }

    // Wide stepped banyan canopy (upper-left lit toward (220, 86))
    const cw = Math.floor(rad * 2.05);
    const ch = Math.floor(rad * 0.92);
    const lx = ix - Math.floor(cw * 0.5);
    const ty = iy - ch - 1;

    const lobes = [
      [lx + 4, ty, Math.max(6, cw - 8), Math.max(4, Math.floor(ch * 0.45))],
      [lx, ty + Math.floor(ch * 0.22), cw, Math.max(5, Math.floor(ch * 0.52))],
      [lx + 2, ty + Math.floor(ch * 0.54), Math.max(6, cw - 4), Math.max(4, Math.floor(ch * 0.42))]
    ];

    ctx.fillStyle = fOut;
    for (let i = 0; i < lobes.length; i++) {
      ctx.fillRect(lobes[i][0] - 1, lobes[i][1] - 1, lobes[i][2] + 2, lobes[i][3] + 2);
    }
    ctx.fillStyle = '#1b341e';
    for (let i = 0; i < lobes.length; i++) {
      ctx.fillRect(lobes[i][0], lobes[i][1], lobes[i][2], lobes[i][3]);
    }
    ctx.fillStyle = '#2d542d';
    ctx.fillRect(lx + 1, ty + 1, Math.max(4, cw - 5), Math.max(3, Math.floor(ch * 0.7)));
    ctx.fillRect(lx + 1, ty + Math.floor(ch * 0.24), Math.max(4, cw - 4), Math.max(3, Math.floor(ch * 0.42)));

    ctx.fillStyle = '#4c7a3b';
    ctx.fillRect(lx + 2, ty + 1, Math.max(4, Math.floor(cw * 0.52)), Math.max(2, Math.floor(ch * 0.4)));
    ctx.fillRect(lx + 1, ty + Math.floor(ch * 0.25), Math.max(3, Math.floor(cw * 0.42)), Math.max(2, Math.floor(ch * 0.28)));

    ctx.fillStyle = '#7ea64e';
    ctx.fillRect(lx + 3, ty + 1, Math.max(3, Math.floor(cw * 0.3)), 2);
  }

  function drawCamelliaTree(ctx, cx, cy, r, seed, pal) {
    const ix = Math.round(cx);
    const iy = Math.round(cy);
    const rad = Math.max(6, Math.round(r || 9));
    const fOut = (pal && pal.forestOutline) || DEFAULT_PAL.forestOutline;
    const bOut = outCol(pal);

    ctx.fillStyle = '#120d0c';
    ctx.globalAlpha = 0.24;
    ctx.fillRect(ix - Math.floor(rad * 0.7), iy + 3, Math.floor(rad * 1.4), 3);
    ctx.globalAlpha = 1;

    // Compact dark trunk
    ctx.fillStyle = bOut;
    ctx.fillRect(ix - 2, iy, 4, 6);
    ctx.fillStyle = '#5c3c2c';
    ctx.fillRect(ix - 1, iy, 2, 5);

    // Glossy deep-green camellia foliage cushions
    const w = Math.floor(rad * 1.7);
    const h = Math.floor(rad * 1.15);
    const lx = ix - Math.floor(w * 0.5);
    const ty = iy - h + 1;

    ctx.fillStyle = fOut;
    ctx.fillRect(lx - 1, ty + 1, w + 2, h - 1);
    ctx.fillRect(lx + 2, ty - 1, Math.max(4, w - 4), h + 1);
    ctx.fillStyle = '#1b3821';
    ctx.fillRect(lx, ty + 2, w, h - 2);
    ctx.fillStyle = '#2e5932';
    ctx.fillRect(lx + 1, ty, Math.max(4, w - 3), Math.max(4, h - 3));
    ctx.fillStyle = '#4f8545';
    ctx.fillRect(lx + 2, ty, Math.max(3, Math.floor(w * 0.52)), Math.max(2, Math.floor(h * 0.45)));

    // Vivid crimson-rose Chongqing Camellia blossoms + golden stamens
    const blooms = [
      [lx + 2, ty + 2],
      [ix - 1, ty + 1],
      [lx + w - 5, ty + 3],
      [lx + 3, ty + Math.floor(h * 0.55)],
      [ix + 2, ty + Math.floor(h * 0.48)]
    ];
    for (let i = 0; i < blooms.length; i++) {
      const bx = blooms[i][0] + ((seed + i) % 2);
      const by = blooms[i][1];
      if (bx < lx || bx > lx + w - 3) continue;
      ctx.fillStyle = '#c92e3b';
      ctx.fillRect(bx, by, 3, 2);
      ctx.fillStyle = '#ff6675';
      ctx.fillRect(bx, by, 2, 1);
      ctx.fillStyle = '#ffe285';
      ctx.fillRect(bx + 1, by + 1, 1, 1);
    }
  }

  function drawMixedChongqingTree(ctx, tr, idx, foliage, p) {
    const seed = 500 + idx * 19;
    if (tr.kind === 'banyan') {
      drawChongqingBanyan(ctx, tr.x, tr.y, tr.r, seed, p);
    } else if (tr.kind === 'camellia') {
      drawCamelliaTree(ctx, tr.x, tr.y, tr.r, seed, p);
    } else if (tr.kind === 'ginkgo' && foliage && foliage.drawGinkgoTree) {
      foliage.drawGinkgoTree(ctx, tr.x, tr.y, tr.r, seed, p, 'ginkgoYellow');
    } else if (tr.kind === 'pine' && foliage && foliage.drawPine) {
      foliage.drawPine(ctx, tr.x, tr.y, tr.r, seed, p);
    } else if (tr.kind === 'conifer' && foliage && foliage.drawConifer) {
      foliage.drawConifer(ctx, tr.x, tr.y, tr.r, seed, p);
    } else if (tr.kind === 'maple' && foliage && foliage.drawMapleTree) {
      foliage.drawMapleTree(ctx, tr.x, tr.y, tr.r, seed, p, tr.variant || 'autumn');
    } else if (foliage && foliage.drawBroadleaf) {
      foliage.drawBroadleaf(ctx, tr.x, tr.y, tr.r, seed, p, tr.variant || 'green');
    }
  }

  // ==========================================================================
  // PASS 1: LAYOUT, SKY, MOUNTAINS, TWO-RIVER CONFLUENCE, TERRACES & MASKS
  // ==========================================================================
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

    // Explicit Chongqing exclusion masks so foliage/details never leak onto water, roads, bridges, or plazas
    if (hasPoly) {
      mask.addPoly('water', WATER_POLY);
      mask.addPoly('spit', CHAOTIANMEN_SPIT_POLY);
      mask.addPoly('bridge', [[802, 286], [824, 286], [868, 412], [844, 412]]);
    }
    if (hasRect) {
      mask.addRect('road', 0, 274, 924, 18);     // Yuzhong Binjiang Rd
      mask.addRect('road', 0, 448, 1280, 26);    // Nanbin Avenue + curbs
      mask.addRect('plaza', 0, 408, 1280, 40);   // Nanbin Riverfront Promenade
      mask.addRect('plaza', 18, 476, 392, 232);  // Ciqikou Stepped Town
      mask.addRect('plaza', 410, 476, 420, 232); // Jiefangbei Plaza & Bayi Street
      mask.addRect('plaza', 830, 476, 430, 232); // Shibati & Nine-Grid Hotpot Street

      // Major architectural footprints
      mask.addRect('building', 114, 148, 52, 130);  // Liziba tower
      mask.addRect('building', 328, 210, 110, 68);  // Grand Theatre
      mask.addRect('building', 472, 66,  54, 192);  // Yuzhong WFC
      mask.addRect('building', 548, 172, 220, 120); // Hongyadong
      mask.addRect('building', 948, 82,  220, 204); // Raffles City
      mask.addRect('building', 596, 432, 44, 74);   // Liberation Monument
      mask.addRect('building', 266, 396, 58, 44);   // Cableway south terminal
      mask.addRect('building', 36,  476, 124, 46);  // Ciqikou gables
      mask.addRect('building', 214, 482, 76, 52);   // Chuan Opera teahouse
      mask.addRect('building', 892, 480, 84, 56);   // Hotpot pavilion
    }
  }

  function drawSkyAndMountains(ctx, W, p, du, sky, terrain) {
    const skyZenith = '#3a2338';
    const skyTop = p.skyTop || '#5e3d52';
    const skyUpper = p.skyUpper || '#9e5356';
    const skyMid = p.skyMid || '#d47c5e';
    const skyLow = p.skyLow || '#f2b882';

    // 1. Stepped Mountain-City Dusk Sky + Bayer Dither Seams (y = 0..226)
    if (sky && typeof sky.drawSkyBands === 'function') {
      sky.drawSkyBands(ctx, W, [
        { y: 0,   h: 36, col: skyZenith },
        { y: 36,  h: 38, col: skyTop },
        { y: 74,  h: 40, col: skyUpper },
        { y: 114, h: 42, col: skyMid },
        { y: 156, h: 70, col: skyLow }
      ], [
        { y: 30,  h: 12, col: skyTop,   threshold: 0.64 },
        { y: 68,  h: 12, col: skyUpper, threshold: 0.64 },
        { y: 108, h: 12, col: skyMid,   threshold: 0.64 },
        { y: 150, h: 12, col: skyLow,   threshold: 0.64 }
      ]);
    } else {
      ctx.fillStyle = skyZenith; ctx.fillRect(0, 0, W, 36);
      ctx.fillStyle = skyTop;    ctx.fillRect(0, 36, W, 38);
      ctx.fillStyle = skyUpper;  ctx.fillRect(0, 74, W, 40);
      ctx.fillStyle = skyMid;    ctx.fillRect(0, 114, W, 42);
      ctx.fillStyle = skyLow;    ctx.fillRect(0, 156, W, 70);
    }

    // 2. Twilight Stars across upper sky (avoiding bright sunset glare near 220, 86)
    if (sky && typeof sky.drawStars === 'function') {
      sky.drawStars(ctx, 18, 8, 140, 52, 9, 19, ['#fff5e0', '#ffd4b8', '#e6d8ec']);
      sky.drawStars(ctx, 310, 6, 940, 56, 28, 53, ['#fff5e0', '#ffd4b8', '#f5e0c4', '#d8d4ec']);
    }

    // 3. Solar Glow & Setting Sun Disc at Key Light (220, 86)
    if (sky && typeof sky.drawCelestialGlow === 'function') {
      sky.drawCelestialGlow(ctx, 220, 86, [
        { rx: 250, ry: 82, col: '#f2a866', alpha: 0.14 },
        { rx: 170, ry: 56, col: '#ffc97d', alpha: 0.19 },
        { rx: 100, ry: 34, col: '#ffe29e', alpha: 0.26 },
        { rx: 44,  ry: 19, col: '#fff2c4', alpha: 0.36 },
        { rx: 16,  ry: 15, col: '#fff7d4', alpha: 0.86 },
        { rx: 11,  ry: 10, col: '#fffef0', alpha: 0.96 }
      ]);
    }

    // 4. Layered Twilight Clouds + Key-Light Rims toward (220, 86)
    if (sky && typeof sky.drawClouds === 'function') {
      sky.drawClouds(ctx, DUSK_CLOUDS, {
        cloudShade: p.cloudShade || DEFAULT_PAL.cloudShade,
        cloudMid: p.cloudMid || DEFAULT_PAL.cloudMid,
        cloudBright: p.cloudBright || DEFAULT_PAL.cloudBright
      });
    }
    ctx.fillStyle = '#fff3d6';
    for (let i = 0; i < DUSK_CLOUDS.length; i++) {
      const c = DUSK_CLOUDS[i];
      const rimDir = c.x > 220 ? -1 : 1;
      fillEllipseInt(ctx, du, c.x + rimDir * 12 * c.s, c.y - 5 * c.s, Math.max(4, Math.round(16 * c.s)), Math.max(2, Math.round(4 * c.s)), '#fff3d6');
    }

    // 5. Multi-Layered Yuzhong, Gele & Nanshan Mountain Cliffs (x = 0..1280, y = 68..294)
    if (terrain && typeof terrain.drawMountainLayers === 'function') {
      terrain.drawMountainLayers(ctx, [
        { x0: 0,   x1: W,   baseY: 162, amp: 24, col: '#5a434f', freq: 0.0068, bottomY: 294 },
        { x0: 0,   x1: W,   baseY: 178, amp: 18, col: '#423842', freq: 0.0105, bottomY: 294 },
        { x0: 0,   x1: 420, baseY: 186, amp: 16, col: '#313c37', freq: 0.0125, bottomY: 294 }
      ]);
    }

    // Misty "Fog City" valley haze ribbons separating mountain ridges
    ctx.fillStyle = '#e09e75';
    ctx.globalAlpha = 0.16;
    ctx.fillRect(0, 168, W, 12);
    ctx.globalAlpha = 0.22;
    ctx.fillRect(0, 184, W, 14);
    ctx.globalAlpha = 1;

    // Western Gele / Eling Forested Cliff Massif behind Liziba (x = 0..320, y = 104..232)
    fillPolyInt(ctx, du, [
      [0, 234], [0, 128], [32, 118], [76, 134], [122, 116],
      [174, 138], [228, 152], [286, 174], [328, 212], [328, 234]
    ], '#293d33');
    // Sunlit upper slopes facing (220, 86)
    fillPolyInt(ctx, du, [
      [122, 116], [174, 138], [228, 152], [278, 174], [240, 198], [164, 180], [110, 150]
    ], '#3d5e49');
    fillPolyInt(ctx, du, [
      [32, 118], [76, 134], [64, 162], [20, 152]
    ], '#385744');

    // Eastern Nanshan Mountain Peak rising cleanly for Nanshan Golden Pagoda (x = 1190, y = 156)
    fillPolyInt(ctx, du, [
      [1086, 286], [1114, 194], [1144, 166], [1174, 154],
      [1206, 154], [1238, 140], [1280, 128], [1280, 286]
    ], '#24382f');
    // Sunlit left-facing Nanshan ridge slopes catching (220, 86) sunset glow
    fillPolyInt(ctx, du, [
      [1114, 194], [1144, 166], [1174, 154], [1192, 156], [1176, 198], [1132, 232]
    ], '#3c5e4a');
    fillPolyInt(ctx, du, [
      [1144, 166], [1174, 154], [1186, 156], [1160, 178]
    ], '#557d5d');
    // Stepped stone mountain retaining terrace anchoring Nanshan Pagoda into the ridge (y = 155..182)
    ctx.fillStyle = outCol(p);
    ctx.fillRect(1165, 155, 50, 12);
    ctx.fillRect(1160, 166, 60, 14);
    ctx.fillStyle = '#756458';
    ctx.fillRect(1166, 156, 48, 10);
    ctx.fillRect(1161, 167, 58, 11);
    ctx.fillStyle = '#b5a28c';
    ctx.fillRect(1166, 156, 28, 8);
    ctx.fillRect(1161, 167, 32, 8);
    ctx.fillStyle = '#dec9ad';
    ctx.fillRect(1166, 156, 48, 2);
    ctx.fillRect(1161, 167, 58, 1);
    // Natural rocky foothills & moss softening base of stone bastion into hillside
    ctx.fillStyle = '#334d38';
    ctx.fillRect(1158, 176, 64, 5);
    ctx.fillStyle = '#4a6b42';
    ctx.fillRect(1162, 178, 16, 4);
    ctx.fillRect(1202, 178, 16, 4);

    // Distant Nan'an / Yangtze atmospheric horizon mist & water sheen behind Raffles City (x = 916..1136)
    ctx.fillStyle = '#33484a';
    ctx.fillRect(916, 226, 220, 62);
    ctx.fillStyle = '#405756';
    ctx.fillRect(916, 248, 220, 38);
    // Soft riverfront cliff mist band at y = 204..234
    ctx.fillStyle = '#d99878';
    ctx.globalAlpha = 0.14;
    ctx.fillRect(0, 204, W, 14);
    ctx.globalAlpha = 0.16;
    ctx.fillRect(916, 226, 220, 18);
    ctx.globalAlpha = 1;
  }

  function drawTwoRiverConfluence(ctx, W, p, du, sky) {
    const jDeep = p.jialingDeep || '#24524a';
    const jDark = p.jialingDark || '#2c6258';
    const jMid = p.jialingMid || '#347366';
    const jLight = p.jialingLight || '#4c9482';

    // Warm ochre-teal Yangtze contrast bands meeting emerald Jialing at Chaotianmen Spit
    const yDeep = '#4a573d';
    const yDark = '#5c6946';
    const yMid = '#6f7951';
    const yLight = '#878c5d';

    const jCols = [jDeep, jDark, jMid, jLight];
    const yCols = [yDeep, yDark, yMid, yLight];
    const bandY0 = [292, 316, 344, 376];
    const bandHs = [24, 28, 32, 32];

    const renderConfluence = function () {
      // 1. Emerald Jialing River (west x = 0..950) & Warm Ochre-Teal Yangtze River (east x = 950..1280)
      for (let b = 0; b < 4; b++) {
        ctx.fillStyle = jCols[b];
        ctx.fillRect(0, bandY0[b], 956, bandHs[b]);
        ctx.fillStyle = yCols[b];
        ctx.fillRect(950, bandY0[b], W - 950, bandHs[b]);
      }

      // 2. Bayer horizontal water depth dithering across each river
      if (du && typeof du.drawDitherSeam === 'function') {
        du.drawDitherSeam(ctx, 0, 311, 956, 8, jDark, 0.64);
        du.drawDitherSeam(ctx, 0, 339, 956, 8, jMid, 0.64);
        du.drawDitherSeam(ctx, 0, 371, 956, 8, jLight, 0.64);

        du.drawDitherSeam(ctx, 948, 311, W - 948, 8, yDark, 0.64);
        du.drawDitherSeam(ctx, 948, 339, W - 948, 8, yMid, 0.64);
        du.drawDitherSeam(ctx, 948, 371, W - 948, 8, yLight, 0.64);
      }

      // 3. Iconic Two-River Confluence Diagonal Bayer Dither Seam (Chaotianmen Spit -> South Bank)
      //    Seam centerline sweeps diagonally from (945, 304) to (1016, 408)
      const seamHalfW = 34;
      for (let y = 292; y < 408; y += 2) {
        let bandIdx = 0;
        if (y >= 376) bandIdx = 3;
        else if (y >= 344) bandIdx = 2;
        else if (y >= 316) bandIdx = 1;

        const u = Math.max(0, (y - 304) / 104);
        const seamCenterX = 945 + u * 70 + Math.round(Math.sin(y * 0.14) * 5);
        const startX = Math.max(880, Math.floor(seamCenterX - seamHalfW));
        const endX = Math.min(W, Math.ceil(seamCenterX + seamHalfW));
        const bayerRow = BAYER4[(y >> 1) & 3];

        for (let x = startX; x < endX; x += 2) {
          const t = (x - (seamCenterX - seamHalfW)) / (seamHalfW * 2);
          const thresh = (bayerRow[(x >> 1) & 3] + 0.5) / 16;
          ctx.fillStyle = (t >= thresh) ? yCols[bandIdx] : jCols[bandIdx];
          ctx.fillRect(x, y, 2, 2);
        }
      }

      // 4. River ripples tuned per river (emerald jade ripples vs warm ochre-gold Yangtze ripples)
      const mu = PixelCity.MathUtils;
      for (let i = 0; i < 460; i++) {
        const rx = Math.floor(mu.hash2D(i, 17) * (W - 14));
        const ry = Math.floor(296 + mu.hash2D(i, 31) * 108);
        const rw = 4 + (i % 14);
        const u = Math.max(0, (ry - 304) / 104);
        const seamX = 945 + u * 70;
        const isYangtze = rx > seamX;

        if (rx > 154 && rx < 286 && (i & 1) === 0) {
          ctx.fillStyle = p.riverSparkle || DEFAULT_PAL.riverSparkle;
        } else if (i % 5 === 0) {
          ctx.fillStyle = isYangtze ? '#444b34' : '#173b39';
        } else {
          ctx.fillStyle = isYangtze ? '#b5aa78' : '#71bfb3';
        }
        ctx.fillRect(rx, ry, rw, 1);
      }

      // 5. Sunset solar shimmer path from (220, 86) across the western Jialing River
      if (sky && typeof sky.drawWaterReflection === 'function') {
        sky.drawWaterReflection(ctx, 166, 294, 112, 108, '#ffd485', 0.24, 220);
      }

      // 6. Crisp waterline AO shadows along north embankment, Chaotianmen Spit & south flood-wall
      ctx.fillStyle = '#152e2d';
      ctx.globalAlpha = 0.44;
      ctx.fillRect(0, 292, 922, 4);
      ctx.fillRect(942, 304, 266, 4);
      ctx.fillRect(1224, 292, 56, 4);
      ctx.fillRect(0, 404, W, 4);
      ctx.globalAlpha = 1;
    };

    if (du && typeof du.clipPoly === 'function') {
      du.clipPoly(ctx, WATER_POLY, renderConfluence);
    } else {
      renderConfluence();
    }
  }

  function drawPeninsulaAndBanks(ctx, W, H, p, du, sky) {
    const out = outCol(p);
    const coping = p.graniteCoping || DEFAULT_PAL.graniteCoping;
    const graniteLight = p.graniteLight || DEFAULT_PAL.graniteLight;
    const graniteMid = p.graniteMid || DEFAULT_PAL.graniteMid;
    const graniteDark = p.graniteDark || DEFAULT_PAL.graniteDark;
    const asphalt = p.asphalt || DEFAULT_PAL.asphalt;
    const asphaltInner = p.asphaltInner || DEFAULT_PAL.asphaltInner;

    // 1. Yuzhong Steep Urban Cliff Base & Retaining Wall Foundation (x = 0..922, y = 216..292)
    ctx.fillStyle = '#3d3336';
    ctx.fillRect(0, 216, 924, 58);
    ctx.fillStyle = '#524443';
    ctx.fillRect(0, 246, 924, 28);

    // Steep sandstone cliff retaining wall ("Baokan") below skyline (y = 266..292)
    ctx.fillStyle = out;
    ctx.fillRect(0, 268, 924, 24);
    ctx.fillStyle = '#594b45';
    ctx.fillRect(0, 270, 924, 20);
    // Recessed arched cliff retaining bays & mossy stone courses
    for (let ax = 12; ax < 912; ax += 26) {
      ctx.fillStyle = '#3d312d';
      ctx.fillRect(ax, 273, 18, 13);
      ctx.fillStyle = '#857061';
      ctx.fillRect(ax - 3, 271, 24, 2);
      ctx.fillStyle = '#405e36';
      ctx.fillRect(ax + 4, 270, 8, 2);
    }

    // Yuzhong Binjiang Roadway (y = 276..290)
    ctx.fillStyle = out;
    ctx.fillRect(0, 276, 924, 12);
    ctx.fillStyle = asphalt;
    ctx.fillRect(0, 277, 924, 9);
    ctx.fillStyle = asphaltInner;
    ctx.fillRect(0, 279, 924, 5);
    ctx.fillStyle = '#d9be82';
    for (let dx = 10; dx < 914; dx += 18) {
      ctx.fillRect(dx, 281, 8, 1);
    }

    // North-bank Granite Flood-Wall Embankments (x = 0..920 & x = 1225..1280, y = 286..294)
    const drawNorthFloodWall = function (sx, sw) {
      if (sky && typeof sky.drawWaterfrontEmbankment === 'function') {
        sky.drawWaterfrontEmbankment(ctx, sx, 286, sw, [
          { h: 1, col: out },
          { h: 2, col: coping, dashCol: '#f2e0c4', dashStep: 18, dashW: 8, dashH: 1 },
          { h: 3, col: graniteMid, dashCol: graniteDark, dashStep: 14, dashW: 1, dashH: 3 },
          { h: 2, col: '#403632' },
          { h: 1, col: out }
        ]);
      } else {
        ctx.fillStyle = coping;     ctx.fillRect(sx, 287, sw, 2);
        ctx.fillStyle = graniteMid; ctx.fillRect(sx, 289, sw, 4);
      }
    };
    drawNorthFloodWall(0, 920);
    // Far-east riverfront cliff retaining arches & road strip east of Chaotianmen (x = 1224..1280, y = 268..288)
    ctx.fillStyle = out;
    ctx.fillRect(1224, 268, 56, 20);
    ctx.fillStyle = '#594b45';
    ctx.fillRect(1224, 270, 56, 17);
    for (let ax = 1228; ax < 1276; ax += 22) {
      ctx.fillStyle = '#3d312d';
      ctx.fillRect(ax, 273, 16, 13);
      ctx.fillStyle = '#857061';
      ctx.fillRect(ax - 2, 271, 20, 2);
      ctx.fillStyle = '#405e36';
      ctx.fillRect(ax + 3, 270, 8, 2);
    }
    ctx.fillStyle = out;
    ctx.fillRect(1224, 276, 56, 11);
    ctx.fillStyle = asphalt;
    ctx.fillRect(1224, 277, 56, 9);
    ctx.fillStyle = asphaltInner;
    ctx.fillRect(1224, 279, 56, 5);
    ctx.fillStyle = '#d9be82';
    for (let dx = 1230; dx < 1276; dx += 18) {
      ctx.fillRect(dx, 281, 8, 1);
    }
    drawNorthFloodWall(1225, W - 1225);

    // 2. Chaotianmen Peninsula Spit (x = 920..1225, y = 274..304)
    fillPolyInt(ctx, du, CHAOTIANMEN_SPIT_POLY, out);
    fillPolyInt(ctx, du, [
      [922, 275], [1223, 275], [1223, 291], [1204, 302], [946, 302], [922, 291]
    ], graniteDark);
    fillPolyInt(ctx, du, [
      [924, 275], [1221, 275], [1221, 287], [1202, 297], [948, 297], [924, 287]
    ], graniteLight);
    // Sunlit left/upper peninsula coping facing (220, 86)
    drawLineInt(ctx, 924, 275, 948, 297, 2, '#f0dec4', du);
    drawLineInt(ctx, 948, 297, 1202, 297, 1, '#e0ccb0', du);
    // Chaotianmen terraced stone prow & emerald plaza greenery
    fillPolyInt(ctx, du, [
      [938, 282], [1208, 282], [1192, 294], [954, 294]
    ], '#2d5234');
    fillPolyInt(ctx, du, [
      [964, 284], [1182, 284], [1174, 292], [972, 292]
    ], '#b8a38b');
    // Ceremonial Chaotianmen riverfront prow steps descending to confluence point
    ctx.fillStyle = '#857060';
    ctx.fillRect(962, 297, 226, 4);
    ctx.fillStyle = '#d4c0a4';
    for (let sx = 968; sx < 1182; sx += 18) {
      ctx.fillRect(sx, 298, 12, 1);
      ctx.fillRect(sx + 2, 300, 10, 1);
    }

    // 3. South-Bank Nanbin Granite Flood-Wall & Riverfront Promenade (y = 404..448)
    if (sky && typeof sky.drawWaterfrontEmbankment === 'function') {
      sky.drawWaterfrontEmbankment(ctx, 0, 404, W, [
        { h: 1, col: out },
        { h: 2, col: '#edd9bc' },
        { h: 3, col: coping,     dashCol: '#9e8874', dashStep: 18, dashW: 2,  dashH: 2 },
        { h: 3, col: graniteMid, dashCol: graniteDark, dashStep: 16, dashW: 1,  dashH: 3 },
        { h: 1, col: out }
      ]);
    } else {
      ctx.fillStyle = out;    ctx.fillRect(0, 404, W, 10);
      ctx.fillStyle = coping; ctx.fillRect(0, 405, W, 5);
    }

    // Wide Nanbin Riverfront Promenade (y = 412..447)
    ctx.fillStyle = '#9c8674';
    ctx.fillRect(0, 413, W, 35);
    ctx.fillStyle = '#b59e88';
    ctx.fillRect(0, 414, W, 31);
    ctx.fillStyle = '#cbb69e';
    ctx.fillRect(0, 414, W, 2);
    // Subtle sandstone promenade slab seams & warm edge accent
    ctx.fillStyle = '#8c7664';
    for (let px = 16; px < W; px += 24) {
      ctx.fillRect(px, 414, 1, 31);
    }
    ctx.fillRect(0, 429, W, 1);
    // Yangtze River Cableway south terminal boarding apron (x = 262..326, y = 412..446)
    ctx.fillStyle = '#85705e';
    ctx.fillRect(262, 412, 64, 34);
    ctx.fillStyle = '#cbb69e';
    ctx.fillRect(264, 414, 60, 30);

    // 4. Nanbin Avenue Roadway (y = 450..470) + Curbs (447..450 & 470..476)
    ctx.fillStyle = out;
    ctx.fillRect(0, 447, W, 29);
    ctx.fillStyle = graniteLight;
    ctx.fillRect(0, 448, W, 2); // north sidewalk curb
    ctx.fillStyle = asphalt;
    ctx.fillRect(0, 450, W, 20);
    ctx.fillStyle = asphaltInner;
    ctx.fillRect(0, 453, W, 14);

    // Exact Crosswalks at x = 210, 480, 656, 920
    ctx.fillStyle = '#cfc0aa';
    for (let c = 0; c < AVENUE_CROSSWALK_XS.length; c++) {
      const cx = AVENUE_CROSSWALK_XS[c];
      for (let cy = 453; cy <= 467; cy += 4) {
        ctx.fillRect(cx - 6, cy, 12, 2);
      }
      // Subtle curb ramp pads linking promenade & south plazas
      ctx.fillStyle = '#e0cfb6';
      ctx.fillRect(cx - 7, 447, 14, 3);
      ctx.fillRect(cx - 7, 470, 14, 5);
      ctx.fillStyle = '#cfc0aa';
    }

    // Continuous south avenue curb (y = 470..476)
    ctx.fillStyle = coping;
    ctx.fillRect(0, 470, W, 3);
    ctx.fillStyle = graniteMid;
    ctx.fillRect(0, 473, W, 2);
    ctx.fillStyle = out;
    ctx.fillRect(0, 475, W, 1);

    // 5. Full-Coverage South-Bank District Base Terraces (y = 476..720, zero unpainted gaps)
    ctx.fillStyle = '#5c4e48';
    ctx.fillRect(0, 476, W, H - 476);

    // District A: Ciqikou Stepped Town (18..410, 476..708)
    ctx.fillStyle = '#635c59';
    ctx.fillRect(18, 476, 392, 102); // upper grey-slate alley base
    ctx.fillStyle = '#47413f';
    ctx.fillRect(18, 576, 392, 8);   // stepped stone retaining terrace drop
    ctx.fillStyle = '#75665c';
    ctx.fillRect(18, 584, 392, 124); // lower market courtyard base

    // District B: Jiefangbei Plaza & Bayi Delicious Street (410..830, 476..708)
    ctx.fillStyle = '#9c8673';
    ctx.fillRect(410, 476, 420, 118); // Liberation Monument upper plaza
    ctx.fillStyle = '#736056';
    ctx.fillRect(410, 594, 420, 114); // Bayi Delicious Street lower concourse

    // District C: Shibati & Nine-Grid Hotpot Street (830..1260, 476..708)
    ctx.fillStyle = '#6b5b53';
    ctx.fillRect(830, 476, 430, 118); // Shibati upper stone terrace
    ctx.fillStyle = '#594844';
    ctx.fillRect(830, 594, 430, 114); // Nine-Grid hotpot stone yard

    // Outer lush mountain-city greenery borders (x = 0..18, x = 1260..1280, y = 708..720)
    ctx.fillStyle = '#203821';
    ctx.fillRect(0, 476, 18, H - 476);
    ctx.fillRect(1260, 476, 20, H - 476);
    ctx.fillRect(0, 708, W, 12);
    ctx.fillStyle = '#31542c';
    ctx.fillRect(2, 478, 14, H - 482);
    ctx.fillRect(1262, 478, 16, H - 482);
    ctx.fillRect(18, 709, W - 36, 9);
  }

  // ==========================================================================
  // PASS 2: CHONGQING HERO LANDMARKS, BRIDGES, CABLEWAY & REGIONMASK FOLIAGE
  // ==========================================================================
  function drawYuzhongSkylineAndCliffs(ctx, p, du, arch) {
    const out = outCol(p);

    // 1. Dense Layered Mountain-City Skyline Clinging to Yuzhong Cliffside (baseY = 272)
    if (arch && typeof arch.drawDistantSkyline === 'function') {
      // Back mountain-crest highrise tier (baseY = 248)
      arch.drawDistantSkyline(ctx, {
        x0: 12, x1: 112, step: 9, baseY: 248,
        minH: 22, maxH: 52, seed: 103,
        palettes: CQ_SKYLINE_PALETTES,
        windowCol: '#fae09e', coolWinCol: '#8ec4c8', windowProb: 0.62
      });
      arch.drawDistantSkyline(ctx, {
        x0: 170, x1: 326, step: 8, baseY: 250,
        minH: 26, maxH: 64, seed: 209,
        palettes: CQ_SKYLINE_PALETTES,
        windowCol: '#fae09e', coolWinCol: '#8ec4c8', windowProb: 0.65
      });
      arch.drawDistantSkyline(ctx, {
        x0: 440, x1: 472, step: 8, baseY: 254,
        minH: 30, maxH: 58, seed: 311,
        palettes: CQ_SKYLINE_PALETTES,
        windowCol: '#fae09e', coolWinCol: '#8ec4c8', windowProb: 0.64
      });
      arch.drawDistantSkyline(ctx, {
        x0: 528, x1: 556, step: 8, baseY: 250,
        minH: 28, maxH: 54, seed: 401,
        palettes: CQ_SKYLINE_PALETTES,
        windowCol: '#fae09e', coolWinCol: '#8ec4c8', windowProb: 0.64
      });
      arch.drawDistantSkyline(ctx, {
        x0: 770, x1: 916, step: 8, baseY: 254,
        minH: 28, maxH: 68, seed: 509,
        palettes: CQ_SKYLINE_PALETTES,
        windowCol: '#fae09e', coolWinCol: '#8ec4c8', windowProb: 0.66
      });

      // Front cliffside Yuzhong waterfront tier (baseY = 272)
      arch.drawDistantSkyline(ctx, {
        x0: 4, x1: 110, step: 10, baseY: 272,
        minH: 20, maxH: 46, seed: 613,
        palettes: CQ_SKYLINE_PALETTES,
        windowCol: '#ffe296', coolWinCol: '#8ec4c8', windowProb: 0.68
      });
      arch.drawDistantSkyline(ctx, {
        x0: 172, x1: 324, step: 9, baseY: 272,
        minH: 20, maxH: 48, seed: 719,
        palettes: CQ_SKYLINE_PALETTES,
        windowCol: '#ffe296', coolWinCol: '#8ec4c8', windowProb: 0.68
      });
      arch.drawDistantSkyline(ctx, {
        x0: 440, x1: 548, step: 9, baseY: 272,
        minH: 18, maxH: 44, seed: 823,
        palettes: CQ_SKYLINE_PALETTES,
        windowCol: '#ffe296', coolWinCol: '#8ec4c8', windowProb: 0.68
      });
      arch.drawDistantSkyline(ctx, {
        x0: 768, x1: 916, step: 9, baseY: 272,
        minH: 22, maxH: 46, seed: 911,
        palettes: CQ_SKYLINE_PALETTES,
        windowCol: '#ffe296', coolWinCol: '#8ec4c8', windowProb: 0.68
      });
      // Atmospheric distant Nan'an riverbank skyline behind Raffles City & extending to x=1278
      arch.drawDistantSkyline(ctx, {
        x0: 924, x1: 1278, step: 11, baseY: 270,
        minH: 10, maxH: 26, seed: 977,
        palettes: CQ_SKYLINE_PALETTES,
        windowCol: '#ffe296', coolWinCol: '#8ec4c8', windowProb: 0.46
      });
    }

    // Signature Yuzhong mid-ground commercial glass towers flanking WFC & Hongyadong
    const midTowers = [
      { x: 244, w: 30, topY: 164, baseY: 275, left: '#a6bac2', right: '#4f6b78', rim: '#fff2cf' },
      { x: 282, w: 28, topY: 182, baseY: 275, left: '#d4b394', right: '#785a4f', rim: '#ffebbf' },
      { x: 440, w: 28, topY: 158, baseY: 275, left: '#9cc2c7', right: '#44636e', rim: '#fff2cf' },
      { x: 778, w: 32, topY: 162, baseY: 275, left: '#c4ab97', right: '#6b5852', rim: '#ffebbf' },
      { x: 850, w: 36, topY: 146, baseY: 275, left: '#92b6bf', right: '#425b66', rim: '#fff2cf' },
      { x: 888, w: 28, topY: 176, baseY: 275, left: '#cfa88e', right: '#75564c', rim: '#ffebbf' }
    ];
    for (let i = 0; i < midTowers.length; i++) {
      const t = midTowers[i];
      const th = t.baseY - t.topY;
      ctx.fillStyle = out;
      ctx.fillRect(t.x - 1, t.topY - 1, t.w + 2, th + 2);
      ctx.fillStyle = t.left;
      ctx.fillRect(t.x, t.topY, Math.floor(t.w * 0.62), th);
      ctx.fillStyle = t.right;
      ctx.fillRect(t.x + Math.floor(t.w * 0.62), t.topY, Math.ceil(t.w * 0.38), th);
      ctx.fillStyle = t.rim;
      ctx.fillRect(t.x, t.topY, 1, th);
      ctx.fillRect(t.x, t.topY, t.w, 2);
      for (let fy = t.topY + 6; fy < t.baseY - 6; fy += 6) {
        ctx.fillStyle = ((fy + i) % 12 === 0) ? '#ffe294' : '#7eaeb5';
        ctx.fillRect(t.x + 3, fy, t.w - 6, 2);
      }
    }

    // 8D Mountain-City Cliffside Overpass Walkways & Staircases clinging along Yuzhong cliff
    ctx.fillStyle = out;
    ctx.fillRect(18, 258, 94, 4);
    ctx.fillRect(172, 254, 150, 4);
    ctx.fillStyle = '#c4ae94';
    ctx.fillRect(18, 259, 94, 2);
    ctx.fillRect(172, 255, 150, 2);
  }

  function drawLizibaMonorailTower(ctx, p, du) {
    // Liziba Monorail-Through-Building Tower (x = 114..166, y = 148..278)
    // Viaduct beam (x = 16..268, y = 226); open tunnel portal (x = 114..166, y = 214..234)
    const out = outCol(p);
    const tx = 114;
    const tw = 52;
    const topY = 148;
    const baseY = 278;
    const portalTop = 214;
    const portalBot = 234;

    // 1. Concrete Elevated Viaduct Support Piers (x = 16..268, clear of tower 114..166)
    const pierXs = [28, 58, 88, 190, 224, 256];
    for (let i = 0; i < pierXs.length; i++) {
      const px = pierXs[i];
      ctx.fillStyle = out;
      ctx.fillRect(px - 3, 231, 6, 46);
      ctx.fillRect(px - 6, 230, 12, 4); // T-cap beam cradle
      ctx.fillStyle = '#b5a694';
      ctx.fillRect(px - 2, 232, 3, 44);
      ctx.fillStyle = '#73685f';
      ctx.fillRect(px + 1, 232, 1, 44);
      ctx.fillStyle = '#d9cab6';
      ctx.fillRect(px - 5, 231, 10, 2);
    }

    // 2. Elevated Straddle-Beam Monorail Viaduct Track (x = 16..268, y = 226)
    ctx.fillStyle = out;
    ctx.fillRect(15, 225, 254, 8);
    ctx.fillStyle = '#7d7269';
    ctx.fillRect(16, 229, 252, 3); // underside girder shadow
    ctx.fillStyle = '#d1c3b0';
    ctx.fillRect(16, 226, 252, 3); // concrete guideway beam
    ctx.fillStyle = '#f2e4ce';
    ctx.fillRect(16, 226, 252, 1); // sunlit upper track rail
    // Safety handrail posts along viaduct flanks
    ctx.fillStyle = '#524943';
    for (let rx = 20; rx < 264; rx += 10) {
      if (rx >= tx && rx <= tx + tw) continue;
      ctx.fillRect(rx, 224, 1, 2);
    }

    // 3. Residential Tower Lower Floors 1-5 & Cliffside Stilts (y = 234..278)
    ctx.fillStyle = out;
    ctx.fillRect(tx - 1, portalBot, tw + 2, baseY - portalBot + 1);
    // Shaded stilt undercroft at cliff base (y = 264..278)
    ctx.fillStyle = '#29201f';
    ctx.fillRect(tx, 264, tw, 14);
    for (let sx = tx + 3; sx <= tx + tw - 6; sx += 11) {
      ctx.fillStyle = '#9c8b7a';
      ctx.fillRect(sx, 264, 4, 14);
      ctx.fillStyle = '#63564c';
      ctx.fillRect(sx + 2, 264, 2, 14);
    }
    // Residential floors 1-5 (y = 234..264)
    ctx.fillStyle = '#cfc0ab';
    ctx.fillRect(tx, portalBot, 38, 30);
    ctx.fillStyle = '#857468';
    ctx.fillRect(tx + 38, portalBot, tw - 38, 30);
    ctx.fillStyle = '#f0e2cc';
    ctx.fillRect(tx, portalBot, 1, 30);
    for (let fy = portalBot + 4; fy < 262; fy += 7) {
      ctx.fillStyle = '#736257';
      ctx.fillRect(tx, fy + 4, 38, 1);
      for (let wx = tx + 4; wx <= tx + 31; wx += 9) {
        ctx.fillStyle = '#241c1a';
        ctx.fillRect(wx, fy, 6, 4);
        ctx.fillStyle = ((wx + fy) % 5 === 0) ? '#84b8bd' : '#fae09e';
        ctx.fillRect(wx + 1, fy + 1, 4, 2);
      }
    }

    // 4. Open Monorail Tunnel Portal Cut Through Floors 6-8 (x = 114..166, y = 214..234)
    //    Dark recessed cavern interior + ceiling amber station lights + straddle track inside;
    //    effects.js renders lizibaMonorailCar at y=220 and overdraws front corner columns!
    ctx.fillStyle = out;
    ctx.fillRect(tx - 1, portalTop - 2, tw + 2, portalBot - portalTop + 3);
    ctx.fillStyle = '#1c1516';
    ctx.fillRect(tx + 3, portalTop, tw - 6, portalBot - portalTop);
    ctx.fillStyle = '#2e2426';
    ctx.fillRect(tx + 6, portalTop + 2, tw - 12, portalBot - portalTop - 5);
    // Warm orange-amber station platform lights inside tunnel ceiling
    ctx.fillStyle = '#ffb84d';
    for (let lx = tx + 8; lx < tx + tw - 8; lx += 8) {
      ctx.fillRect(lx, portalTop + 2, 4, 2);
    }
    // Continuation of concrete monorail track beam inside dark tunnel
    ctx.fillStyle = '#7d7269';
    ctx.fillRect(tx + 3, 226, tw - 6, 5);
    ctx.fillStyle = '#b5a694';
    ctx.fillRect(tx + 3, 226, tw - 6, 2);

    // Outer left & right reinforced concrete tunnel framing columns
    ctx.fillStyle = '#d9cab6';
    ctx.fillRect(tx, portalTop - 1, 6, portalBot - portalTop + 2);
    ctx.fillStyle = '#78695e';
    ctx.fillRect(tx + tw - 6, portalTop - 1, 6, portalBot - portalTop + 2);
    // Heavy portal arch lintel beam (y = 211..215)
    ctx.fillStyle = out;
    ctx.fillRect(tx - 1, 210, tw + 2, 5);
    ctx.fillStyle = '#e0d1bc';
    ctx.fillRect(tx, 211, 38, 3);
    ctx.fillStyle = '#8f7e72';
    ctx.fillRect(tx + 38, 211, tw - 38, 3);

    // 5. Residential Tower Upper Floors 9-19 (y = 148..211)
    ctx.fillStyle = out;
    ctx.fillRect(tx - 1, topY - 1, tw + 2, 211 - topY + 1);
    ctx.fillStyle = '#dbd0bc';
    ctx.fillRect(tx, topY + 3, 38, 208 - topY);
    ctx.fillStyle = '#8a7a6e';
    ctx.fillRect(tx + 38, topY + 3, tw - 38, 208 - topY);
    ctx.fillStyle = '#fff0d4';
    ctx.fillRect(tx, topY + 3, 1, 208 - topY); // sunlit left edge

    // Stepped roof parapet & rooftop water tanks
    ctx.fillStyle = '#474f57';
    ctx.fillRect(tx, topY, tw, 4);
    ctx.fillStyle = '#f2e4ce';
    ctx.fillRect(tx, topY, 38, 1);
    ctx.fillStyle = out;
    ctx.fillRect(tx + 6, topY - 5, 12, 5);
    ctx.fillRect(tx + 24, topY - 4, 10, 4);
    ctx.fillStyle = '#9aa8ab';
    ctx.fillRect(tx + 7, topY - 4, 10, 4);
    ctx.fillStyle = '#cfc4b2';
    ctx.fillRect(tx + 25, topY - 3, 8, 3);

    // Stacked residential apartment windows, balconies & warm interior glow (floors 9-19)
    for (let fy = topY + 6; fy < 206; fy += 7) {
      ctx.fillStyle = '#756459';
      ctx.fillRect(tx + 1, fy + 4, 36, 1);
      for (let wx = tx + 4; wx <= tx + 30; wx += 9) {
        ctx.fillStyle = '#241c1a';
        ctx.fillRect(wx, fy, 6, 4);
        const roll = (wx * 3 + fy * 7) % 11;
        ctx.fillStyle = roll < 7 ? '#fae09e' : (roll < 9 ? '#88b8bd' : '#4a3d3b');
        ctx.fillRect(wx + 1, fy + 1, 4, 2);
      }
      // Subtle balcony slots on shaded 3/4 flank
      if (fy % 14 === 0) {
        ctx.fillStyle = '#524642';
        ctx.fillRect(tx + 41, fy, 7, 3);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(tx + 42, fy + 1, 3, 2);
      }
    }
  }

  function drawGrandTheatreAndWFC(ctx, p, du) {
    const out = outCol(p);

    // 1. Chongqing Grand Theatre (328..438, y = 210..278) — Emerald Crystalline Sails
    {
      const gx = 328;
      const gw = 110;
      const baseY = 276;

      // Dark granite riverfront plaza podium (y = 266..278)
      ctx.fillStyle = out;
      ctx.fillRect(gx, 265, gw, 13);
      ctx.fillStyle = '#544b4c';
      ctx.fillRect(gx + 1, 266, gw - 2, 11);
      ctx.fillStyle = '#b5a28c';
      ctx.fillRect(gx + 2, 266, gw - 4, 2);
      // Glowing grand foyer entry beneath sails
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(gx + 28, 268, 48, 6);
      ctx.fillStyle = '#fff7de';
      ctx.fillRect(gx + 36, 269, 32, 2);

      // Left Emerald Crystalline Sail (x = 330..374, topY = 224)
      fillPolyInt(ctx, du, [
        [330, 268], [336, 240], [358, 222], [374, 236], [376, 268]
      ], out);
      fillPolyInt(ctx, du, [
        [332, 267], [337, 241], [358, 224], [364, 248], [356, 267]
      ], '#4aa89d'); // sunlit emerald facet facing (220, 86)
      fillPolyInt(ctx, du, [
        [358, 224], [373, 237], [375, 267], [356, 267], [364, 248]
      ], '#245c58'); // shaded side facet
      drawLineInt(ctx, 337, 241, 358, 224, 1, '#9cf0df', du);

      // Center Monumental Emerald Sail (x = 362..412, topY = 210)
      fillPolyInt(ctx, du, [
        [362, 268], [368, 230], [386, 210], [408, 226], [414, 268]
      ], out);
      fillPolyInt(ctx, du, [
        [364, 267], [370, 231], [386, 212], [392, 244], [382, 267]
      ], '#5ec7b8'); // bright crystalline emerald-jade
      fillPolyInt(ctx, du, [
        [386, 212], [406, 227], [412, 267], [382, 267], [392, 244]
      ], '#2b6e68');
      drawLineInt(ctx, 370, 231, 386, 212, 2, '#b8faf0', du);
      drawLineInt(ctx, 370, 231, 392, 244, 1, '#1d4542', du);
      // Warm interior theatre atrium lights glowing through lower facets
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(374, 250, 12, 12);
      ctx.fillRect(390, 254, 10, 8);
      ctx.fillStyle = '#2d615c';
      ctx.fillRect(379, 250, 2, 12);

      // Right Emerald Crystalline Wing (x = 402..438, topY = 230)
      fillPolyInt(ctx, du, [
        [402, 268], [410, 234], [428, 228], [438, 244], [436, 268]
      ], out);
      fillPolyInt(ctx, du, [
        [404, 267], [411, 235], [427, 230], [425, 267]
      ], '#4aa89d');
      fillPolyInt(ctx, du, [
        [427, 230], [436, 245], [435, 267], [425, 267]
      ], '#22524f');
      drawLineInt(ctx, 411, 235, 427, 230, 1, '#9cf0df', du);
    }

    // 2. Yuzhong WFC Supertall (x = 472..526, topY = 66, baseY = 258)
    {
      const cx = 499;
      const baseY = 258;
      const tiers = [
        { x: 472, w: 54, y0: 162, y1: baseY },
        { x: 478, w: 42, y0: 112, y1: 162 },
        { x: 486, w: 26, y0: 82,  y1: 112 }
      ];

      for (let t = 0; t < tiers.length; t++) {
        const tr = tiers[t];
        const th = tr.y1 - tr.y0;
        const litW = Math.floor(tr.w * 0.6);

        ctx.fillStyle = out;
        ctx.fillRect(tr.x - 1, tr.y0 - 1, tr.w + 2, th + 2);
        // Sunlit left glass curtain wall facing (220, 86) + shaded right glass face
        ctx.fillStyle = '#7eb8bf';
        ctx.fillRect(tr.x, tr.y0, litW, th);
        ctx.fillStyle = '#395763';
        ctx.fillRect(tr.x + litW, tr.y0, tr.w - litW, th);
        // Crisp sunset golden rim along left edge & top setback cornice
        ctx.fillStyle = '#ffebbd';
        ctx.fillRect(tr.x, tr.y0, 2, th);
        ctx.fillRect(tr.x, tr.y0, tr.w, 2);

        // Horizontal spandrel mullions & glowing amber office bands
        for (let fy = tr.y0 + 5; fy < tr.y1 - 4; fy += 6) {
          ctx.fillStyle = '#253942';
          ctx.fillRect(tr.x + 1, fy + 3, tr.w - 2, 1);
          ctx.fillStyle = (fy % 12 === 0) ? '#ffe296' : '#a8dfe0';
          ctx.fillRect(tr.x + 3, fy, tr.w - 6, 2);
        }

        // Vertical structural steel mullions
        ctx.fillStyle = '#2c424c';
        for (let mx = tr.x + 7; mx < tr.x + tr.w - 4; mx += 8) {
          ctx.fillRect(mx, tr.y0 + 2, 1, th - 2);
        }
      }

      // Grounded Yuzhong WFC retail podium connecting shaft cleanly down to Binjiang Rd (y = 258..276)
      ctx.fillStyle = out;
      ctx.fillRect(469, 258, 60, 18);
      ctx.fillStyle = '#5c7c85';
      ctx.fillRect(470, 259, 36, 16);
      ctx.fillStyle = '#334852';
      ctx.fillRect(506, 259, 22, 16);
      ctx.fillStyle = '#e0cfb8';
      ctx.fillRect(470, 259, 58, 2);
      ctx.fillStyle = '#fae09e';
      for (let wx = 474; wx < 524; wx += 9) {
        ctx.fillRect(wx, 264, 6, 8);
      }

      // Tapered crystalline spire crown rising to topY = 66
      ctx.fillStyle = out;
      ctx.fillRect(cx - 4, 72, 8, 11);
      ctx.fillRect(cx - 2, 66, 4, 9);
      ctx.fillStyle = '#d4eaeb';
      ctx.fillRect(cx - 3, 73, 6, 9);
      ctx.fillStyle = '#fff5cf';
      ctx.fillRect(cx - 1, 66, 2, 14);
    }
  }

  function drawHongyadongPalace(ctx, p, du) {
    // Iconic 11-tier cliffside stilted golden Diaojiaolou palace (x = 548..768, y = 172..292)
    const out = outCol(p);
    const x0 = 548;
    const x1 = 768;
    const w = x1 - x0; // 220

    // 1. Dark Yuzhong Cliff Face & Stone Cave Foundation (x = 548..768, y = 240..292)
    ctx.fillStyle = out;
    ctx.fillRect(x0 - 1, 240, w + 2, 53);
    ctx.fillStyle = '#291f1d';
    ctx.fillRect(x0, 241, w, 51);
    // Faceted rock ledges & warm waterfall / street-level illuminated arcade caves
    for (let cx = x0 + 6; cx < x1 - 16; cx += 22) {
      ctx.fillStyle = '#3d2e29';
      ctx.fillRect(cx, 246, 16, 42);
      ctx.fillStyle = '#5c463d';
      ctx.fillRect(cx, 246, 6, 36);
      // Warm cave archway glow behind stilts
      if (((cx - x0) / 22) % 2 === 0) {
        ctx.fillStyle = '#ffbc4a';
        ctx.fillRect(cx + 3, 272, 10, 14);
        ctx.fillStyle = '#fff2bd';
        ctx.fillRect(cx + 5, 275, 6, 7);
      }
    }

    // Towering dark timber & stone stilt piers ("Diaojiaozhu") descending to y = 292
    for (let px = x0 + 2; px <= x1 - 6; px += 10) {
      ctx.fillStyle = out;
      ctx.fillRect(px, 250, 4, 42);
      ctx.fillStyle = '#633524';
      ctx.fillRect(px + 1, 251, 2, 40);
      ctx.fillStyle = '#9e5c39';
      ctx.fillRect(px + 1, 251, 1, 38);
      // Diagonal cross-bracing struts between stilts
      if (px + 10 < x1 - 4) {
        ctx.fillStyle = '#4a2419';
        ctx.fillRect(px + 3, 266, 7, 2);
        ctx.fillRect(px + 3, 278, 7, 2);
      }
    }

    // 2. Helper to draw a single stacked Diaojiaolou golden timber tier
    function drawDiaojiaolouTier(tx, tw, ty, th, hasWingTips) {
      // Dark timber frame outline & golden warm-lit gallery interior
      ctx.fillStyle = out;
      ctx.fillRect(tx - 1, ty, tw + 2, th);
      ctx.fillStyle = '#5c2119';
      ctx.fillRect(tx, ty + 2, tw, th - 2);

      // Continuous glowing golden balcony windows & timber mullions
      const winH = Math.max(2, th - 5);
      ctx.fillStyle = '#ffbe47';
      ctx.fillRect(tx + 2, ty + 3, tw - 4, winH);
      ctx.fillStyle = '#fff0b3';
      ctx.fillRect(tx + 4, ty + 4, tw - 8, Math.max(1, winH - 2));

      // Carved crimson-mahogany pillars along gallery
      ctx.fillStyle = '#471812';
      for (let px = tx + 5; px < tx + tw - 4; px += 7) {
        ctx.fillRect(px, ty + 2, 2, th - 2);
      }

      // Sweeping upturned Bayu grey-blue tiled roof eaves + blazing golden LED eave strip
      const roofY = ty;
      ctx.fillStyle = out;
      ctx.fillRect(tx - 3, roofY - 2, tw + 6, 4);
      ctx.fillStyle = '#2d3b42';
      ctx.fillRect(tx - 2, roofY - 1, tw + 4, 2);
      ctx.fillStyle = '#ffcf5c';
      ctx.fillRect(tx - 2, roofY + 1, tw + 4, 1); // signature golden illuminated eave line!

      // Upturned traditional Bayu corner eave horns
      if (hasWingTips) {
        ctx.fillStyle = out;
        ctx.fillRect(tx - 5, roofY - 4, 3, 3);
        ctx.fillRect(tx + tw + 2, roofY - 4, 3, 3);
        ctx.fillStyle = '#ffe07d';
        ctx.fillRect(tx - 4, roofY - 3, 2, 2);
        ctx.fillRect(tx + tw + 2, roofY - 3, 2, 2);
      }

      // Tiny red festival lanterns dangling under balcony eaves
      ctx.fillStyle = '#e63c2e';
      for (let lx = tx + 8; lx < tx + tw - 8; lx += 14) {
        ctx.fillRect(lx, ty + 2, 2, 2);
      }
    }

    // 3. Build 11 Iconic Cascading Stilted Tiers across 3 Cliff Wings (y = 172..266)
    //    Tier 1..11 step upward from waterfront (y=260) to cliff summit (y=172)
    // Left Wing (8 tiers, x = 550..626)
    for (let t = 0; t < 8; t++) {
      const ty = 256 - t * 8;
      const inset = Math.floor(t * 2.5);
      drawDiaojiaolouTier(550 + inset, 74 - inset, ty, 8, t >= 5);
    }

    // Right Wing (9 tiers, x = 692..766)
    for (let t = 0; t < 9; t++) {
      const ty = 256 - t * 8;
      const inset = Math.floor(t * 2.2);
      drawDiaojiaolouTier(694, 72 - inset, ty, 8, t >= 5);
    }

    // Grand Central 11-Tier Palace Core (x = 612..704, rising up to y = 172!)
    for (let t = 0; t < 11; t++) {
      const ty = 258 - t * 8; // t=10 -> ty = 178, roof at 172..176!
      const shrink = t > 6 ? (t - 6) * 5 : 0;
      const cx = 614 + shrink;
      const cw = 88 - shrink * 2;
      drawDiaojiaolouTier(cx, cw, ty, 8, t >= 3);
    }

    // Crowning Gilded Pagoda Gable Atop Central 11th Tier (y = 166..176)
    fillPolyInt(ctx, du, [[628, 178], [658, 166], [688, 178]], out);
    fillPolyInt(ctx, du, [[632, 177], [658, 168], [658, 177]], '#486066');
    fillPolyInt(ctx, du, [[658, 177], [658, 168], [684, 177]], '#29383d');
    drawLineInt(ctx, 631, 177, 658, 168, 1, '#ffe07d', du);
    drawLineInt(ctx, 658, 168, 685, 177, 1, '#f2b84b', du);
    ctx.fillStyle = '#fff5cc';
    ctx.fillRect(657, 164, 2, 4);

    // Waterfront promenade railing & glowing stone base deck along Hongyadong y = 286..292
    ctx.fillStyle = '#47362e';
    ctx.fillRect(x0, 286, w, 6);
    ctx.fillStyle = '#f0ca7d';
    ctx.fillRect(x0 + 4, 287, w - 8, 2);
  }

  function drawRafflesCityAndNanshan(ctx, p, du) {
    const out = outCol(p);

    // 1. Nanshan Golden Pagoda / Laojundong Pavilion (x = 1190, baseY = 156)
    {
      const cx = 1190;
      const baseY = 156;
      // Stepped stone terrace plinth & central mountain stairway descending into bastion
      ctx.fillStyle = out;
      ctx.fillRect(cx - 18, baseY - 2, 36, 7);
      ctx.fillRect(cx - 10, baseY + 4, 20, 14);
      ctx.fillStyle = '#c4ae94';
      ctx.fillRect(cx - 17, baseY - 1, 22, 5);
      ctx.fillStyle = '#857466';
      ctx.fillRect(cx + 5, baseY - 1, 12, 5);
      ctx.fillStyle = '#ede0cc';
      ctx.fillRect(cx - 17, baseY - 1, 34, 1);
      // Central stone mountain stairs descending from pagoda podium
      for (let sy = 0; sy < 4; sy++) {
        ctx.fillStyle = (sy & 1) === 0 ? '#dfd0b8' : '#8c7a66';
        ctx.fillRect(cx - 8, baseY + 5 + sy * 3, 16, 3);
      }

      // 5 octagonal crimson-and-gold pagoda tiers (y = 116..155)
      for (let t = 0; t < 5; t++) {
        const w = 24 - t * 3;
        const half = Math.floor(w * 0.5);
        const ty = baseY - (t + 1) * 7 - 1;
        ctx.fillStyle = out;
        ctx.fillRect(cx - half - 1, ty, w + 2, 8);
        ctx.fillStyle = '#a83328';
        ctx.fillRect(cx - half, ty + 2, Math.floor(w * 0.55), 5);
        ctx.fillStyle = '#6e201a';
        ctx.fillRect(cx - half + Math.floor(w * 0.55), ty + 2, Math.ceil(w * 0.45), 5);
        ctx.fillStyle = '#ffe082';
        ctx.fillRect(cx - 2, ty + 3, 4, 3); // warm lantern core
        // Golden upturned roof eaves
        ctx.fillStyle = out;
        ctx.fillRect(cx - half - 3, ty, w + 6, 3);
        ctx.fillStyle = '#f2b844';
        ctx.fillRect(cx - half - 2, ty + 1, w + 4, 2);
        ctx.fillStyle = '#fff2b2';
        ctx.fillRect(cx - half - 2, ty + 1, Math.floor((w + 4) * 0.6), 1);
      }
      // Golden spire finial
      ctx.fillStyle = '#ffe27d';
      ctx.fillRect(cx - 1, 110, 2, 7);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(cx, 110, 1, 3);
    }

    // 2. Raffles City Chaotianmen (x = 948..1168, topY = 82, skybridge y = 104..120, baseY = 286)
    //    8 Curved White Sail Towers + Horizontal "Crystal" Skybridge atop Chaotianmen Spit!
    {
      const baseY = 286;

      // Helper to render one curved white-ribbed nautical sail skyscraper
      const drawSailTower = function (bx, bw, topY, curveDx, isRear) {
        const h = baseY - topY;
        const leftLit = isRear ? '#c9d8de' : '#f2ede4';
        const midGlass = isRear ? '#5d8494' : '#73a4b3';
        const rightShade = isRear ? '#38525e' : '#466775';
        const rimCol = isRear ? '#e6f0f0' : '#fff7e2';

        for (let dy = 0; dy <= h; dy++) {
          const u = 1 - dy / h; // 0 at base -> 1 at top
          const bow = Math.round(Math.pow(u, 1.45) * curveDx);
          const taper = Math.round(u * 4);
          const curW = Math.max(6, bw - taper);
          const sx = Math.round(bx + bow);
          const y = topY + dy;

          ctx.fillStyle = out;
          ctx.fillRect(sx - 1, y, curW + 2, 1);

          // Left curved white sail spine (sunlit from key light 220, 86)
          const spineW = Math.max(2, Math.floor(curW * 0.25));
          ctx.fillStyle = leftLit;
          ctx.fillRect(sx, y, spineW, 1);
          ctx.fillStyle = rimCol;
          ctx.fillRect(sx, y, 1, 1);

          // Mid & shaded right glass facade
          const glassW = Math.max(2, curW - spineW);
          const midW = Math.floor(glassW * 0.55);
          ctx.fillStyle = midGlass;
          ctx.fillRect(sx + spineW, y, midW, 1);
          ctx.fillStyle = rightShade;
          ctx.fillRect(sx + spineW + midW, y, glassW - midW, 1);

          // Horizontal spandrels & glowing golden office window ribbons
          if (dy > 4 && dy % 6 === 0) {
            ctx.fillStyle = '#253942';
            ctx.fillRect(sx + spineW, y, glassW, 1);
          } else if (dy > 6 && dy % 12 === 3 && glassW >= 6) {
            ctx.fillStyle = '#fae09e';
            ctx.fillRect(sx + spineW + 1, y, Math.max(2, glassW - 3), 2);
          }
        }
        // Top sail bevel cap
        const topX = Math.round(bx + curveDx);
        ctx.fillStyle = rimCol;
        ctx.fillRect(topX, topY, Math.max(5, bw - 4), 2);
      };

      // 4 Rear Soaring Curved Sail Towers aligned to map-config beacons (964,86), (1024,82), (1088,82), (1150,88)
      drawSailTower(970,  16, 86, -12, true); // Tower 1 (beacon 964, 86)
      drawSailTower(1024, 20, 82,  -8, true); // Tower 2 (beacon 1024, 82)
      drawSailTower(1072, 20, 82,   8, true); // Tower 3 (beacon 1088, 82)
      drawSailTower(1132, 16, 88,  12, true); // Tower 4 (beacon 1150, 88)

      // 4 Front Curved Sail Towers supporting the Crystal Skybridge (y = 104..120)
      drawSailTower(988,  18, 105, -10, false); // Tower 5 (facade cx=985)
      drawSailTower(1034, 17, 104,  -3, false); // Tower 6
      drawSailTower(1068, 17, 104,   3, false); // Tower 7
      drawSailTower(1116, 18, 105,  10, false); // Tower 8 (facade cx=1130)

      // Horizontal "Crystal" Skybridge (横向摩天大楼 / 水晶连廊, x = 958..1156, y = 104..120)
      {
        const sbX = 956;
        const sbW = 202;
        const sbY = 104;
        const sbH = 16;

        // Gentle upward bow across the 4 front sail crowns
        for (let dx = 0; dx < sbW; dx += 2) {
          const t = dx / sbW;
          const archLift = Math.round(Math.sin(t * Math.PI) * 3);
          const cy = sbY - archLift;

          ctx.fillStyle = out;
          ctx.fillRect(sbX + dx, cy - 1, 2, sbH + 2);
          // Steel underside belly
          ctx.fillStyle = '#384e59';
          ctx.fillRect(sbX + dx, cy + sbH - 3, 2, 3);
          // Luminous glazed skybridge interior (botanical conservatory + golden skywalk)
          ctx.fillStyle = '#7ad1d9';
          ctx.fillRect(sbX + dx, cy + 2, 2, 4);
          ctx.fillStyle = '#fae09e';
          ctx.fillRect(sbX + dx, cy + 6, 2, 7);
          // Sunlit glass roof crown
          ctx.fillStyle = '#fff5db';
          ctx.fillRect(sbX + dx, cy, 2, 2);
        }

        // Crisp steel diagrid lattice mullions along Crystal Skybridge
        ctx.fillStyle = '#24353d';
        for (let mx = sbX + 6; mx < sbX + sbW - 4; mx += 8) {
          const t = (mx - sbX) / sbW;
          const archLift = Math.round(Math.sin(t * Math.PI) * 3);
          ctx.fillRect(mx, sbY - archLift + 1, 2, sbH - 2);
          ctx.fillStyle = '#fff8de';
          ctx.fillRect(mx + 3, sbY - archLift + 8, 3, 2); // bright conservatory lamps
          ctx.fillStyle = '#24353d';
        }
      }

      // Chaotianmen Retail Podium Base (x = 946..1170, y = 260..286)
      ctx.fillStyle = out;
      ctx.fillRect(945, 259, 226, 28);
      ctx.fillStyle = '#8f847c';
      ctx.fillRect(946, 260, 224, 26);
      ctx.fillStyle = '#dcd0c0';
      ctx.fillRect(946, 260, 224, 3);
      ctx.fillStyle = '#24363d';
      ctx.fillRect(952, 266, 212, 16);
      ctx.fillStyle = '#fae09e';
      for (let wx = 956; wx < 1158; wx += 14) {
        ctx.fillRect(wx, 268, 10, 11);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(wx + 2, 269, 6, 3);
        ctx.fillStyle = '#fae09e';
      }
    }
  }

  function drawBridgesAndCableway(ctx, p, du, sky) {
    const out = outCol(p);

    // 1. Qiansimen Cable-Stayed Bridge (千厮门大桥)
    //    Pylon top (834, 138), deck (812, 286) -> (856, 412)
    {
      const x1 = 812, y1 = 286;
      const x2 = 856, y2 = 412;
      const pylonX = 834;
      const pylonTopY = 138;
      const pylonPierY = 348;

      // Water reflection of shuttle pylon & crimson-amber lighting
      if (sky && typeof sky.drawWaterReflection === 'function') {
        sky.drawWaterReflection(ctx, pylonX - 14, 356, 28, 46, '#f5c470', 0.24, 834);
      }

      // Cool river shadow left of bridge deck
      drawLineInt(ctx, x1 - 5, y1 + 4, x2 - 6, y2 - 2, 16, '#183d3b', du);

      // River piers & Pile-Cap Pedestal at (834, 348)
      const pierTs = [0.24, 0.78];
      for (let i = 0; i < pierTs.length; i++) {
        const px = Math.round(x1 + (x2 - x1) * pierTs[i]);
        const py = Math.round(y1 + (y2 - y1) * pierTs[i]);
        ctx.fillStyle = out;
        ctx.fillRect(px - 6, py + 2, 12, 11);
        ctx.fillStyle = '#b5a694';
        ctx.fillRect(px - 5, py + 3, 10, 9);
      }

      // Main Shuttle Pylon River Pile-Cap Pier
      ctx.fillStyle = '#15302f';
      ctx.fillRect(pylonX - 18, pylonPierY + 8, 36, 4);
      ctx.fillStyle = out;
      ctx.fillRect(pylonX - 17, pylonPierY - 2, 34, 11);
      ctx.fillStyle = '#b5a694';
      ctx.fillRect(pylonX - 16, pylonPierY - 1, 16, 9);
      ctx.fillStyle = '#736559';
      ctx.fillRect(pylonX, pylonPierY - 1, 16, 9);
      ctx.fillStyle = '#f2e4ce';
      ctx.fillRect(pylonX - 16, pylonPierY - 1, 32, 2);

      // Bridge Asphalt Deck & Dual Road Curbs (812, 286) -> (856, 412)
      drawLineInt(ctx, x1, y1, x2, y2, 16, out, du);
      drawLineInt(ctx, x1, y1, x2, y2, 12, '#3d373b', du);
      drawLineInt(ctx, x1 - 6, y1, x2 - 6, y2, 2, '#f0dec4', du); // sunlit left curb
      drawLineInt(ctx, x1 + 6, y1, x2 + 6, y2, 2, '#948272', du); // shaded right curb
      if (du && typeof du.drawDashedPath === 'function') {
        du.drawDashedPath(ctx, [[x1, y1], [x2, y2]], '#e6c278', 1, 5, 4);
      }

      // Single-plane harp/fan cable stays from upper shuttle tower (y = 154..224) to deck
      const anchorYs = [154, 168, 184, 200, 218];
      ctx.globalAlpha = 0.72;
      for (let i = 0; i < anchorYs.length; i++) {
        const sy = anchorYs[i];
        const tN = 0.08 + i * 0.08;
        const tS = 0.92 - i * 0.08;
        drawLineInt(ctx, pylonX, sy, x1 + (x2 - x1) * tN, y1 + (y2 - y1) * tN, 1, '#f0dfbe', du);
        drawLineInt(ctx, pylonX, sy, x1 + (x2 - x1) * tS, y1 + (y2 - y1) * tS, 1, '#f0dfbe', du);
      }
      ctx.globalAlpha = 1;

      // Iconic Shuttle-Shaped ("Suoxing") Concrete Pylon peaking at (834, 138)
      const steps = 16;
      for (let side = -1; side <= 1; side += 2) {
        let prevX = pylonX + side * 12;
        let prevY = pylonPierY;
        for (let s = 1; s <= steps; s++) {
          const u = s / steps;
          const y = Math.round(pylonPierY - (pylonPierY - pylonTopY) * u);
          const swell = Math.round(Math.sin(Math.pow(u, 0.72) * Math.PI) * 10 + (1 - u) * 11);
          const x = pylonX + side * swell;
          drawLineInt(ctx, prevX, prevY, x, y, 4, out, du);
          drawLineInt(ctx, prevX, prevY, x, y, 2, side < 0 ? '#f2e6d4' : '#96877a', du);
          prevX = x;
          prevY = y;
        }
      }
      // Pylon crossbeams, warm amber accent strips & crown spire (834, 138)
      ctx.fillStyle = '#e0b363';
      ctx.fillRect(pylonX - 11, 286, 22, 3);
      ctx.fillRect(pylonX - 13, 224, 26, 2);
      ctx.fillStyle = out;
      ctx.fillRect(pylonX - 3, pylonTopY - 2, 6, 8);
      ctx.fillStyle = '#ffe294';
      ctx.fillRect(pylonX - 2, pylonTopY - 1, 4, 6);
    }

    // 2. Yangtze River Cableway (长江索道): North Station (348, 268) <-> South Station (288, 424)
    {
      // North Cableway departure pavilion at (348, 268) framed in front of Grand Theatre edge
      const nx = 348;
      const ny = 268;
      ctx.fillStyle = out;
      ctx.fillRect(nx - 12, ny - 10, 24, 20);
      ctx.fillStyle = '#6e5e54';
      ctx.fillRect(nx - 11, ny - 9, 22, 18);
      ctx.fillStyle = '#b8a58e';
      ctx.fillRect(nx - 11, ny - 9, 12, 18);
      ctx.fillStyle = '#d9483b';
      ctx.fillRect(nx - 12, ny - 12, 24, 4);
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(nx - 7, ny - 5, 14, 7);
      // Cable sheave pulley wheel housing at exact anchor (348, 268)
      ctx.fillStyle = '#171110';
      ctx.fillRect(nx - 4, ny - 2, 8, 5);
      ctx.fillStyle = '#d9b252';
      ctx.fillRect(nx - 2, ny - 1, 4, 3);

      // Twin steel haulage & suspension cables stretching cleanly to (288, 424)
      ctx.globalAlpha = 0.72;
      drawLineInt(ctx, 346, 268, 286, 424, 1, '#261d1b', du);
      drawLineInt(ctx, 350, 268, 290, 424, 1, '#261d1b', du);
      ctx.globalAlpha = 0.65;
      drawLineInt(ctx, 345, 267, 285, 423, 1, '#b5c2c4', du);
      drawLineInt(ctx, 349, 267, 289, 423, 1, '#b5c2c4', du);
      ctx.globalAlpha = 1;
    }
  }

  function drawSouthBankLandmarks(ctx, p, du) {
    const out = outCol(p);

    // 1. Ciqikou Stilted Gables (36..160, y = 476..522) framing ciqikouGate (68, 480)
    {
      const drawCiqikouWing = function (wx, ww, topY, baseY) {
        const h = baseY - topY;
        ctx.fillStyle = out;
        ctx.fillRect(wx - 1, topY - 1, ww + 2, h + 2);
        // Stone foundation base & dark timber upper walls
        ctx.fillStyle = '#6e645e';
        ctx.fillRect(wx, baseY - 11, ww, 11);
        ctx.fillStyle = '#8c7d72';
        ctx.fillRect(wx, baseY - 11, Math.floor(ww * 0.55), 11);
        ctx.fillStyle = '#5c3124';
        ctx.fillRect(wx, topY + 6, Math.floor(ww * 0.55), h - 17);
        ctx.fillStyle = '#3d2018';
        ctx.fillRect(wx + Math.floor(ww * 0.55), topY + 6, Math.ceil(ww * 0.45), h - 17);

        // Glowing warm paper lattice windows
        for (let gx = wx + 4; gx < wx + ww - 6; gx += 10) {
          ctx.fillStyle = '#241816';
          ctx.fillRect(gx, topY + 12, 6, 10);
          ctx.fillStyle = '#fae09e';
          ctx.fillRect(gx + 1, topY + 13, 4, 8);
          ctx.fillStyle = '#5c3124';
          ctx.fillRect(gx + 3, topY + 13, 1, 8);
          ctx.fillRect(gx + 1, topY + 17, 4, 1);
        }

        // Upturned Bayu grey-blue tiled pitched roof & white gable eaves
        fillPolyInt(ctx, du, [
          [wx - 3, topY + 8], [wx + 5, topY - 4], [wx + ww - 5, topY - 4], [wx + ww + 3, topY + 8]
        ], out);
        fillPolyInt(ctx, du, [
          [wx - 1, topY + 7], [wx + 6, topY - 3], [wx + Math.floor(ww * 0.5), topY - 3], [wx + Math.floor(ww * 0.5), topY + 7]
        ], '#3c4d54');
        fillPolyInt(ctx, du, [
          [wx + Math.floor(ww * 0.5), topY + 7], [wx + Math.floor(ww * 0.5), topY - 3], [wx + ww - 6, topY - 3], [wx + ww + 1, topY + 7]
        ], '#263338');
        ctx.fillStyle = '#d4c3aa';
        ctx.fillRect(wx + 6, topY - 3, ww - 12, 1);
        // Hanging red lantern dots
        ctx.fillStyle = '#e03e2d';
        ctx.fillRect(wx + 4, topY + 8, 3, 4);
        ctx.fillRect(wx + ww - 7, topY + 8, 3, 4);
      };

      // Left & right Ciqikou wings flanking ciqikouGate (68..128, 480..526)
      drawCiqikouWing(36, 32, 480, 522);
      drawCiqikouWing(128, 34, 478, 522);
      // Courtyard masonry screen wall directly behind ciqikouGate
      ctx.fillStyle = out;
      ctx.fillRect(72, 484, 52, 38);
      ctx.fillStyle = '#5c5450';
      ctx.fillRect(73, 486, 50, 34);
      ctx.fillStyle = '#334045';
      ctx.fillRect(72, 483, 52, 4);
    }

    // Chuan Opera stone courtyard foundation under chuanOperaTeahouse (214..290, 482..534)
    ctx.fillStyle = out;
    ctx.fillRect(212, 492, 80, 40);
    ctx.fillStyle = '#6b5e58';
    ctx.fillRect(214, 494, 76, 36);
    ctx.fillStyle = '#9c8b7e';
    ctx.fillRect(214, 494, 76, 3);

    // 2. People's Liberation Monument Ground Shadow & Octagonal Plinth Pad (596..640, y = 478..506)
    //    (Vertical monument tower & spire moved to foregroundProps in sprites.js for vehicle occlusion!)
    {
      const cx = 618;
      const baseY = 504;

      ctx.fillStyle = out;
      ctx.globalAlpha = 0.28;
      fillEllipseInt(ctx, du, cx + 2, baseY, 22, 6, out);
      ctx.globalAlpha = 1;

      // Ground-level octagonal stone plinth pad matching jiefangbei_monument_col (596, 478, 44, 28)
      ctx.fillStyle = out;
      ctx.fillRect(596, 479, 44, 27);
      ctx.fillStyle = '#9e8b77';
      ctx.fillRect(597, 480, 42, 25);
      ctx.fillStyle = '#d4c3aa';
      ctx.fillRect(598, 480, 24, 24);
      ctx.fillStyle = '#ede0cc';
      ctx.fillRect(598, 480, 40, 2);
    }
  }

  function drawChongqingMountainFoliage(ctx, mask, cfg, kits) {
    const p = getPal(cfg);
    const mu = (kits && kits.MathUtils) || PixelCity.MathUtils;
    const foliage = (kits && kits.FoliageKit) || PixelCity.FoliageKit;
    const blockedTags = ['water', 'road', 'plaza', 'building', 'bridge', 'spit'];
    const trees = [];

    function tryPushTree(cx, cy, r, kind, variant) {
      const ix = Math.round(cx);
      const iy = Math.round(cy);
      if (mask && typeof mask.isBlocked === 'function' && mask.isBlocked(ix, iy, blockedTags)) {
        return;
      }
      trees.push({ x: ix, y: iy, r: r, kind: kind, variant: variant || 'green' });
    }

    // 1. Gele & Eling Mountain Cliff Forest (drawn BEHIND skyline & Liziba 114..166)
    const westHillPockets = [
      { rx: 8,   ry: 132, rw: 98,  rh: 72, count: 15 },
      { rx: 172, ry: 152, rw: 120, rh: 54, count: 12 }
    ];
    const hillKinds = ['banyan', 'pine', 'conifer', 'ginkgo', 'camellia', 'broadleaf'];
    for (let z = 0; z < westHillPockets.length; z++) {
      const hz = westHillPockets[z];
      for (let i = 0; i < hz.count; i++) {
        const tx = Math.round(hz.rx + mu.hash2D(i * 7 + z * 29, hz.rx) * hz.rw);
        const ty = Math.round(hz.ry + mu.hash2D(i * 11 + z * 19, hz.ry) * hz.rh);
        if (tx > 106 && tx < 174) continue;
        if (tx > 186 && tx < 254 && ty > 184 && ty < 214) continue; // keep CHONGQING sign clear
        const rad = 7 + Math.floor(mu.hash2D(i * 13 + z, tx) * 4);
        const kind = hillKinds[(i + z) % hillKinds.length];
        tryPushTree(tx, ty, rad, kind, (i % 3 === 0) ? 'olive' : 'green');
      }
    }

    // 2. Nanshan Mountain Peak Forest framing Nanshan Golden Pagoda (x = 1106..1274, y = 142..246)
    const eastHillPockets = [
      { rx: 1106, ry: 172, rw: 62, rh: 58, count: 10 },
      { rx: 1216, ry: 142, rw: 58, rh: 96, count: 14 }
    ];
    for (let z = 0; z < eastHillPockets.length; z++) {
      const hz = eastHillPockets[z];
      for (let i = 0; i < hz.count; i++) {
        const tx = Math.round(hz.rx + mu.hash2D(i * 5 + z * 37, hz.rx) * hz.rw);
        const ty = Math.round(hz.ry + mu.hash2D(i * 9 + z * 23, hz.ry) * hz.rh);
        if (tx > 1162 && tx < 1218 && ty < 176) continue;
        const rad = 7 + Math.floor(mu.hash2D(i * 17 + z, tx) * 4);
        const kind = hillKinds[(i + z + 2) % hillKinds.length];
        tryPushTree(tx, ty, rad, kind, 'green');
      }
    }
    // Immediate shoulder pines, ginkgos & camellias anchoring Nanshan Pagoda bastion
    const nanshanShoulders = [
      { x: 1154, y: 166, r: 8, kind: 'pine' },
      { x: 1224, y: 160, r: 8, kind: 'pine' },
      { x: 1158, y: 186, r: 8, kind: 'ginkgo' },
      { x: 1222, y: 182, r: 7, kind: 'camellia' },
      { x: 1244, y: 238, r: 7, kind: 'banyan' }
    ];
    for (let i = 0; i < nanshanShoulders.length; i++) {
      const ns = nanshanShoulders[i];
      tryPushTree(ns.x, ns.y, ns.r, ns.kind, 'green');
    }

    trees.sort(function (a, b) { return a.y - b.y; });
    for (let i = 0; i < trees.length; i++) {
      drawMixedChongqingTree(ctx, trees[i], i, foliage, p);
    }
  }

  function drawChongqingForegroundFoliage(ctx, mask, cfg, kits) {
    const p = getPal(cfg);
    const foliage = (kits && kits.FoliageKit) || PixelCity.FoliageKit;
    const blockedTags = ['water', 'road', 'plaza', 'building', 'bridge', 'spit'];
    const trees = [];

    function tryPushTree(cx, cy, r, kind, variant) {
      const ix = Math.round(cx);
      const iy = Math.round(cy);
      if (mask && typeof mask.isBlocked === 'function' && mask.isBlocked(ix, iy, blockedTags)) {
        return;
      }
      trees.push({ x: ix, y: iy, r: r, kind: kind, variant: variant || 'green' });
    }

    // 3. Yuzhong Steep Cliffside Hanging Banyans & Golden Ginkgos (along retaining arches y = 266..274)
    const cliffBanyans = [
      { x: 16,   y: 268, r: 7, kind: 'banyan' },
      { x: 74,   y: 268, r: 7, kind: 'ginkgo' },
      { x: 186,  y: 268, r: 7, kind: 'camellia' },
      { x: 310,  y: 268, r: 7, kind: 'banyan' },
      { x: 452,  y: 268, r: 7, kind: 'ginkgo' },
      { x: 536,  y: 268, r: 6, kind: 'camellia' },
      { x: 786,  y: 268, r: 7, kind: 'banyan' },
      { x: 902,  y: 268, r: 7, kind: 'ginkgo' },
      { x: 1244, y: 268, r: 7, kind: 'banyan' }
    ];
    for (let i = 0; i < cliffBanyans.length; i++) {
      const cb = cliffBanyans[i];
      tryPushTree(cb.x, cb.y, cb.r, cb.kind, 'green');
    }

    // 4. Chaotianmen Spit Flanking Waterfront Camellias & Ginkgos (strictly outside Raffles City 948..1168)
    const spitTrees = [
      { x: 934,  y: 288, r: 6, kind: 'camellia' },
      { x: 1188, y: 288, r: 6, kind: 'ginkgo' },
      { x: 1206, y: 286, r: 6, kind: 'banyan' }
    ];
    for (let i = 0; i < spitTrees.length; i++) {
      trees.push({ x: spitTrees[i].x, y: spitTrees[i].y, r: spitTrees[i].r, kind: spitTrees[i].kind, variant: 'green' });
    }

    // 5. Outer South-Bank Garden Borders (x = 0..17, x = 1262..1280, strictly outside plazas/roads/water!)
    const borderTrees = [
      { x: 9,    y: 496, r: 8, kind: 'banyan' },
      { x: 10,   y: 544, r: 8, kind: 'camellia' },
      { x: 9,    y: 598, r: 8, kind: 'ginkgo' },
      { x: 10,   y: 654, r: 8, kind: 'camellia' },
      { x: 9,    y: 702, r: 8, kind: 'banyan' },
      { x: 1270, y: 496, r: 8, kind: 'ginkgo' },
      { x: 1270, y: 548, r: 8, kind: 'camellia' },
      { x: 1269, y: 604, r: 8, kind: 'banyan' },
      { x: 1270, y: 658, r: 8, kind: 'ginkgo' },
      { x: 1270, y: 704, r: 8, kind: 'camellia' }
    ];
    for (let i = 0; i < borderTrees.length; i++) {
      const bt = borderTrees[i];
      tryPushTree(bt.x, bt.y, bt.r, bt.kind, 'green');
    }

    // Back-to-front Y-sort & draw
    trees.sort(function (a, b) { return a.y - b.y; });
    for (let i = 0; i < trees.length; i++) {
      drawMixedChongqingTree(ctx, trees[i], i + 80, foliage, p);
    }

    // Masked bottom verge foliage shrubs along y = 711..718
    if (foliage && typeof foliage.scatterCluster === 'function') {
      foliage.scatterCluster(ctx, 24, 711, 1230, 8, 22, {
        densityScale: 0.9,
        minRadius: 5,
        maxRadius: 8,
        speciesMix: ['green', 'olive'],
        palette: p,
        blockedTags: blockedTags
      }, mask);
    }
  }

  // ==========================================================================
  // PASS 3: TWO-RIVER REFLECTIONS, PAVING, HOTPOT COURT, FIXTURES & 20+ SIGNS
  // ==========================================================================
  function drawTwoRiverReflections(ctx, sky) {
    if (!sky || typeof sky.drawWaterReflection !== 'function') return;

    // Jialing River reflections (emerald side x = 0..950)
    sky.drawWaterReflection(ctx, 118, 294, 44, 34, '#fae09e', 0.20, 140); // Liziba tower
    sky.drawWaterReflection(ctx, 342, 294, 84, 24, '#7be0cf', 0.22, 386); // Chongqing Grand Theatre emerald
    sky.drawWaterReflection(ctx, 476, 294, 46, 52, '#a8e3e6', 0.22, 499); // Yuzhong WFC
    // Iconic Hongyadong blazing golden 11-tier reflection on Jialing River!
    sky.drawWaterReflection(ctx, 554, 294, 208, 54, '#ffca5c', 0.34, 658);
    sky.drawWaterReflection(ctx, 594, 296, 128, 36, '#fff2b0', 0.24, 660);
    sky.drawWaterReflection(ctx, 622, 295, 72,  24, '#ff7340', 0.18, 661); // crimson lantern tint

    // Yangtze River reflections (warm ochre-teal side x = 950..1280)
    // Raffles City Chaotianmen 8 curved sails & Crystal Skybridge reflection south of spit (y >= 306)
    sky.drawWaterReflection(ctx, 962, 306, 194, 58, '#f5e2ba', 0.28, 1058);
    sky.drawWaterReflection(ctx, 988, 308, 140, 40, '#8ad9e0', 0.18, 1060);
    // Nanshan Golden Pagoda reflection
    sky.drawWaterReflection(ctx, 1176, 306, 28, 34, '#ffd264', 0.20, 1190);
  }

  function drawNanbinBalustradeAndAvenue(ctx, p, terrain) {
    const out = outCol(p);
    const railOpts = {
      outline: out,
      curbCol: '#d9c5ab',
      railCol: '#e8d9c4',
      postCol: '#736052',
      postStep: 10,
      height: 8,
      withOrnaments: false
    };

    // Carved Nanbin stone balustrade at y = 409, leaving clean openings for Cableway (262..326) & Qiansimen (842..870)
    if (terrain && typeof terrain.drawRailing === 'function') {
      terrain.drawRailing(ctx, 4,   409, 260, 409, railOpts);
      terrain.drawRailing(ctx, 326, 409, 842, 409, railOpts);
      terrain.drawRailing(ctx, 870, 409, 1276, 409, railOpts);
    }

    // Crisp golden-amber Nanbin Avenue lane dashes along y = 460 (skipping crosswalks 210, 480, 656, 920)
    ctx.fillStyle = p.roadMarking || DEFAULT_PAL.roadMarking;
    for (let dx = 10; dx < 1268; dx += 18) {
      let skipCross = false;
      for (let c = 0; c < AVENUE_CROSSWALK_XS.length; c++) {
        if (dx >= AVENUE_CROSSWALK_XS[c] - 10 && dx <= AVENUE_CROSSWALK_XS[c] + 10) {
          skipCross = true;
          break;
        }
      }
      if (skipCross) continue;
      ctx.fillRect(dx, 460, 8, 1);
    }
  }

  function drawRedPlasticStool(ctx, x, y, outline) {
    ctx.fillStyle = outline;
    ctx.fillRect(x, y, 6, 6);
    ctx.fillStyle = '#99221d';
    ctx.fillRect(x + 1, y + 2, 4, 3);
    ctx.fillStyle = outline;
    ctx.fillRect(x + 2, y + 3, 2, 2);
    ctx.fillStyle = '#e03e32';
    ctx.fillRect(x + 1, y, 4, 2);
    ctx.fillStyle = '#ff7866';
    ctx.fillRect(x + 1, y, 3, 1);
  }

  function drawSouthDistrictPavingAndHotpotStreet(ctx, p, du, terrain, arch) {
    const out = outCol(p);

    // 1. Ciqikou Stepped Town Cobbles & Stone Stairs (18..410, 476..708)
    if (terrain && typeof terrain.drawPavedPlaza === 'function') {
      terrain.drawPavedPlaza(ctx, CIQIKOU_UPPER_POLY, {
        baseCol: '#69605d',
        tileB: '#5c5351',
        tileC: '#786e6a',
        style: 'cobble',
        gridCol: '#453e3d',
        cobbleW: 11,
        cobbleH: 7
      });
      terrain.drawPavedPlaza(ctx, CIQIKOU_LOWER_POLY, {
        baseCol: '#7a6c62',
        tileB: '#6e6056',
        tileC: '#8c7d70',
        style: 'cobble',
        gridCol: '#4d433d',
        cobbleW: 12,
        cobbleH: 8
      });
    }

    // Stepped stone retaining terrace divider between upper & lower Ciqikou (y = 576..585)
    ctx.fillStyle = out;
    ctx.fillRect(18, 575, 392, 11);
    ctx.fillStyle = '#b5a28c';
    ctx.fillRect(18, 576, 392, 2);
    ctx.fillStyle = '#736459';
    ctx.fillRect(18, 578, 392, 7);
    ctx.fillStyle = '#524740';
    for (let sx = 24; sx < 404; sx += 16) {
      ctx.fillRect(sx, 578, 1, 7);
    }

    // Two wide Ciqikou stone parapet staircases connecting upper & lower alleys cleanly
    if (terrain && typeof terrain.drawParapetStairs === 'function') {
      terrain.drawParapetStairs(ctx, 84,  570, 84,  596, 34, 6, p);
      terrain.drawParapetStairs(ctx, 336, 570, 336, 596, 36, 6, p);
    }

    // Re-draw Ciqikou gables & Chuan Opera terrace cleanly if upper cobbles touched base edges
    drawSouthBankLandmarks(ctx, p, du);

    // 2. Jiefangbei Clock Plaza Geometric Pavers & Bayi Delicious Street (410..830, 476..708)
    if (terrain && typeof terrain.drawPavedPlaza === 'function') {
      terrain.drawPavedPlaza(ctx, JIEFANGBEI_UPPER_POLY, {
        baseCol: p.plazaTileA || DEFAULT_PAL.plazaTileA,
        tileB: p.plazaTileB || DEFAULT_PAL.plazaTileB,
        tileC: p.plazaTileC || DEFAULT_PAL.plazaTileC,
        stepX: 22,
        stepY: 14,
        style: 'isometric',
        gridCol: p.plazaGrid || DEFAULT_PAL.plazaGrid,
        gridStep: 20,
        onClipped: function (g) {
          // Geometric Clock Plaza radial medallion centered around Liberation Monument (618, 524)
          const mcx = 618;
          const mcy = 524;
          g.strokeStyle = '#665243';
          g.lineWidth = 3;
          g.beginPath();
          g.ellipse(mcx, mcy, 88, 42, 0, 0, Math.PI * 2);
          g.stroke();

          g.strokeStyle = '#eddac0';
          g.lineWidth = 2;
          g.beginPath();
          g.ellipse(mcx, mcy, 86, 40, 0, 0, Math.PI * 2);
          g.stroke();

          g.strokeStyle = '#8a705b';
          g.lineWidth = 2;
          g.beginPath();
          g.ellipse(mcx, mcy, 60, 28, 0, 0, Math.PI * 2);
          g.stroke();

          g.strokeStyle = '#f5e6ce';
          g.lineWidth = 1;
          g.beginPath();
          g.ellipse(mcx, mcy, 58, 27, 0, 0, Math.PI * 2);
          g.stroke();

          // Clock-face 12-hour radial stone rays
          g.strokeStyle = '#856c58';
          g.globalAlpha = 0.58;
          for (let h = 0; h < 12; h++) {
            const ang = (h * Math.PI) / 6;
            g.beginPath();
            g.moveTo(Math.round(mcx + Math.cos(ang) * 38), Math.round(mcy + Math.sin(ang) * 17));
            g.lineTo(Math.round(mcx + Math.cos(ang) * 84), Math.round(mcy + Math.sin(ang) * 39));
            g.stroke();
          }
          g.globalAlpha = 1;
        }
      });

      // Bayi Delicious Street food plaza pavers (410..830, 594..708)
      terrain.drawPavedPlaza(ctx, BAYI_LOWER_POLY, {
        baseCol: '#78665d',
        tileB: '#6b5a52',
        tileC: '#8a766b',
        stepX: 20,
        stepY: 12,
        style: 'orthogonal',
        gridCol: '#54463f'
      });
    }
    // Redraw Liberation Monument on top of Jiefangbei clock paving so pedestal stays crisp!
    drawSouthBankLandmarks(ctx, p, du);

    // 3. Shibati & Nine-Grid Spicy Chili Hotpot Street (830..1260, 476..708)
    if (terrain && typeof terrain.drawPavedPlaza === 'function') {
      terrain.drawPavedPlaza(ctx, SHIBATI_UPPER_POLY, {
        baseCol: '#706057',
        tileB: '#63534b',
        tileC: '#827066',
        style: 'cobble',
        gridCol: '#4a3e38',
        cobbleW: 14,
        cobbleH: 8
      });
      terrain.drawPavedPlaza(ctx, HOTPOT_LOWER_POLY, {
        baseCol: '#5e4c47',
        tileB: '#52413d',
        tileC: '#6e5a54',
        stepX: 24,
        stepY: 14,
        style: 'orthogonal',
        gridCol: '#423330'
      });
    }

    // Clean architectural stone border curbs separating south-bank districts
    ctx.fillStyle = '#4a3f3a';
    ctx.fillRect(409, 476, 3, 232);
    ctx.fillRect(829, 476, 3, 232);
    ctx.fillRect(410, 593, 850, 2);
    ctx.fillStyle = '#b5a28c';
    ctx.fillRect(410, 476, 1, 232);
    ctx.fillRect(830, 476, 1, 232);
    ctx.fillRect(410, 593, 850, 1);

    // Shibati stepped terrace stone accent risers on west flank (x = 834..878, y = 486..586)
    ctx.fillStyle = '#473c37';
    for (let sy = 490; sy <= 580; sy += 18) {
      ctx.fillRect(834, sy, 42, 4);
      ctx.fillStyle = '#b5a18a';
      ctx.fillRect(834, sy, 42, 1);
      ctx.fillStyle = '#473c37';
    }

    // 4. Shibati Nine-Grid Spicy Chili Hotpot Courtyard (x = 886..1234, y = 646..705)
    {
      // Subtle courtyard flagstone dining pad under hotpot tables (y = 681..706)
      ctx.fillStyle = '#473835';
      ctx.fillRect(884, 681, 354, 25);
      ctx.fillStyle = '#69534d';
      ctx.fillRect(886, 683, 350, 21);

      // Timber lantern poles framing the outdoor hotpot dining courtyard
      const poleXs = [886, 1002, 1118, 1234];
      for (let i = 0; i < poleXs.length; i++) {
        const px = poleXs[i];
        ctx.fillStyle = out;
        ctx.fillRect(px, 646, 3, 56);
        ctx.fillStyle = '#734229';
        ctx.fillRect(px + 1, 647, 1, 54);
      }

      // Draped Hanging Red Chongqing Festival Lantern Garlands (y = 646..656)
      ctx.fillStyle = out;
      ctx.fillRect(886, 646, 350, 1);
      for (let lx = 896; lx <= 1224; lx += 16) {
        const spanMod = (lx - 886) % 116;
        const sag = Math.round(Math.sin((spanMod / 116) * Math.PI) * 5);
        const ly = 647 + sag;
        ctx.fillStyle = out;
        ctx.fillRect(lx - 1, ly, 7, 7);
        ctx.fillStyle = '#d92d26';
        ctx.fillRect(lx, ly + 1, 5, 5);
        ctx.fillStyle = '#ff8538';
        ctx.fillRect(lx + 1, ly + 2, 3, 3);
        ctx.fillStyle = '#ffe68a';
        ctx.fillRect(lx + 2, ly + 3, 1, 1);
        ctx.fillRect(lx + 2, ly + 6, 1, 2); // gold tassel
      }

      // 4 Iconic Nine-Grid (九宫格) Spicy Chili Hotpot Tables + Red Plastic Stools
      // Aligned to effects.js steam & amber spills (918, 998, 1106, 1190) at y = 689 (clear of y<=682 NPC stroll)
      const hotpotTables = [918, 998, 1106, 1190];
      for (let t = 0; t < hotpotTables.length; t++) {
        const tcx = hotpotTables[t];
        const tcy = 689;

        // Cast ground shadow
        ctx.fillStyle = out;
        ctx.globalAlpha = 0.30;
        ctx.fillRect(tcx - 13, tcy + 5, 26, 4);
        ctx.globalAlpha = 1;

        // Red plastic stools flanking each hotpot table
        drawRedPlasticStool(ctx, tcx - 19, tcy - 1, out);
        drawRedPlasticStool(ctx, tcx + 13, tcy - 1, out);
        drawRedPlasticStool(ctx, tcx - 3, tcy + 5, out);

        // Dark timber square Chongqing hotpot table
        ctx.fillStyle = out;
        ctx.fillRect(tcx - 12, tcy - 5, 24, 11);
        ctx.fillStyle = '#5c3422';
        ctx.fillRect(tcx - 11, tcy - 4, 22, 9);
        ctx.fillStyle = '#8c5337';
        ctx.fillRect(tcx - 10, tcy - 4, 20, 7);

        // Signature Brass Square 9-Grid (3x3) Spicy Chili Hotpot Pot in table center!
        ctx.fillStyle = out;
        ctx.fillRect(tcx - 6, tcy - 4, 12, 8);
        ctx.fillStyle = '#d9a448'; // brass pot rim
        ctx.fillRect(tcx - 5, tcy - 3, 10, 6);
        ctx.fillStyle = '#d93226'; // sizzling crimson Sichuan chili-oil broth
        ctx.fillRect(tcx - 4, tcy - 2, 8, 4);
        // 3x3 stainless divider grid lines inside hotpot!
        ctx.fillStyle = '#f2d9a2';
        ctx.fillRect(tcx - 1, tcy - 2, 1, 4);
        ctx.fillRect(tcx + 1, tcy - 2, 1, 4);
        ctx.fillRect(tcx - 4, tcy, 8, 1);
        // Bubbling peppercorn highlights
        ctx.fillStyle = '#ffe082';
        ctx.fillRect(tcx - 3, tcy - 2, 1, 1);
        ctx.fillRect(tcx + 2, tcy + 1, 1, 1);

        // Side dipping sesame-oil bowls & green Chongqing beer bottle
        ctx.fillStyle = '#f5ebd8';
        ctx.fillRect(tcx - 9, tcy - 2, 2, 2);
        ctx.fillRect(tcx + 7, tcy - 2, 2, 2);
        ctx.fillStyle = '#387542';
        ctx.fillRect(tcx + 8, tcy - 5, 2, 3);
      }

      // Beer crates tucked beside hotpot courtyard edge
      ctx.fillStyle = out;
      ctx.fillRect(1214, 688, 14, 12);
      ctx.fillStyle = '#387542';
      ctx.fillRect(1215, 689, 12, 5);
      ctx.fillRect(1215, 695, 12, 4);
    }
  }

  function drawDualGlobeRiverLamp(ctx, x, y, outline, glow) {
    const ix = Math.round(x);
    const iy = Math.round(y);

    // Subtle ground cast shadow on balustrade edge
    ctx.fillStyle = outline;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(ix - 2, iy, 9, 3);
    ctx.globalAlpha = 1;

    // Ornate cast-iron column rising UP from balustrade base (iy-22..iy) so promenade walkway remains 100% clear!
    ctx.fillStyle = outline;
    ctx.fillRect(ix - 3, iy - 4, 7, 5);
    ctx.fillRect(ix - 1, iy - 22, 4, 20);
    ctx.fillStyle = '#3b454a';
    ctx.fillRect(ix - 2, iy - 3, 5, 3);
    ctx.fillRect(ix, iy - 21, 2, 19);
    ctx.fillStyle = '#7c8c91';
    ctx.fillRect(ix, iy - 20, 1, 17);

    // Twin-arm crossbar & top finial
    ctx.fillStyle = outline;
    ctx.fillRect(ix - 6, iy - 22, 14, 3);
    ctx.fillRect(ix, iy - 25, 2, 4);
    ctx.fillStyle = '#607075';
    ctx.fillRect(ix - 5, iy - 21, 12, 1);

    // Dual glowing warm amber globes
    const globes = [-5, 5];
    for (let g = 0; g < globes.length; g++) {
      const gx = ix + globes[g];
      ctx.fillStyle = outline;
      ctx.fillRect(gx - 2, iy - 27, 5, 6);
      ctx.fillStyle = glow;
      ctx.fillRect(gx - 1, iy - 26, 3, 4);
      ctx.fillStyle = '#fffbe6';
      ctx.fillRect(gx, iy - 25, 1, 2);
    }
  }

  function isClearOfFixtures(gx, gy) {
    if (gy < 476 || gy > 708) return false;
    if (gx < 18 || gx > 1260) return false;
    for (let i = 0; i < FIXTURE_GUARD_BOXES.length; i++) {
      const b = FIXTURE_GUARD_BOXES[i];
      if (gx >= b[0] && gx <= b[0] + b[2] && gy >= b[1] && gy <= b[1] + b[3]) {
        return false;
      }
    }
    return true;
  }

  function drawFixturesAndMaskedDetails(ctx, mask, cfg, p, terrain, arch) {
    const out = outCol(p);
    const glow = p.lampGlow || DEFAULT_PAL.lampGlow;

    // 1. Nanbin Riverfront Warm Dual-Globe Streetlamps (base at y = 413, synced to flickerLights!)
    for (let i = 0; i < RIVERFRONT_LAMP_XS.length; i++) {
      drawDualGlobeRiverLamp(ctx, RIVERFRONT_LAMP_XS[i], 413, out, glow);
    }

    if (arch && typeof arch.drawStreetlampPost === 'function') {
      // 2. District Plaza Streetlamps & Ciqikou Stone Lanterns (bases strictly clear of NPC paths!)
      const plazaLamps = [
        [414, 456], [562, 454], [680, 454], [816, 454],
        [436, 682], [546, 682], [696, 682], [804, 682],
        [838, 454], [1030, 474], [1142, 474], [1246, 474]
      ];
      for (let i = 0; i < plazaLamps.length; i++) {
        arch.drawStreetlampPost(ctx, plazaLamps[i][0], plazaLamps[i][1], {
          style: 'vintage', outline: out, lampGlow: glow
        });
      }

      const stoneLanterns = [
        [34, 534], [164, 534], [206, 526], [302, 516],
        [28, 700], [210, 700], [392, 700]
      ];
      for (let i = 0; i < stoneLanterns.length; i++) {
        arch.drawStreetlampPost(ctx, stoneLanterns[i][0], stoneLanterns[i][1], {
          style: 'stoneLantern', outline: out, lampGlow: glow,
          stoneDark: '#6e645e', stoneLight: '#c4b8aa'
        });
      }

      // 3. Isometric Slatted Wooden Benches (clear of crosswalks, spawn, colliders & NPC stroll lanes)
      const benches = [
        [104, 412], [412, 412], [738, 412], [1168, 412],
        [368, 482], [250, 695],
        [446, 512], [722, 480], [430, 694], [736, 694],
        [1056, 482], [848, 694]
      ];
      for (let i = 0; i < benches.length; i++) {
        arch.drawBench(ctx, benches[i][0], benches[i][1], out);
      }
    }

    // 4. Masked Ground Details (Strictly blocked on water/road/plaza/building via RegionMask)
    if (terrain && typeof terrain.scatterGroundDetails === 'function') {
      terrain.scatterGroundDetails(ctx, { x: 4, y: 476, w: 1272, h: 242 }, 120, {
        outline: out,
        boulderDark: '#6b6058',
        boulderLight: '#9c8c7c',
        mossCol: '#4d733d',
        grassLight: '#6e964b',
        grassDark: '#2c4723',
        boulderEvery: 12,
        blockedTags: ['water', 'road', 'plaza', 'building', 'bridge', 'spit'],
        guardFn: isClearOfFixtures,
        seed: 419
      }, mask);
    }

    // 5. Masked Scatter of Golden Ginkgo Leaves & Crimson Camellia Petals on outer borders
    const mu = PixelCity.MathUtils;
    for (let i = 0; i < 140; i++) {
      const gx = 4 + Math.floor(mu.hash2D(i * 13 + 7, 601) * 1272);
      const gy = 478 + Math.floor(mu.hash2D(i * 19 + 3, 709) * 238);
      if (mask && mask.isBlocked(gx, gy, ['water', 'road', 'plaza', 'building', 'bridge', 'spit'])) continue;
      ctx.fillStyle = (i % 3 === 0) ? '#e6424f' : '#f2c249';
      ctx.fillRect(gx, gy, (i & 1) === 0 ? 2 : 1, 1);
    }
  }

  function drawChongqingSigns(ctx, p, kits) {
    const pf = (kits && kits.PixelFont) || PixelCity.PixelFont || null;
    const arch = (kits && kits.ArchKit) || PixelCity.ArchKit || null;
    const out = outCol(p);

    // 1. Mountain-City Skyline & Confluence Landmarks (10 signs)
    drawSignPlaque(ctx, pf, arch, 'LIZIBA', 140, 138, {
      frame: out, bg: '#1c1518', trim: '#52c47c', textCol: '#fff8de', bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'CRT 2', 88, 240, {
      frame: out, bg: '#152920', trim: '#52c47c', textCol: '#e8ffef', padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'CHONGQING', 220, 198, {
      frame: out, bg: '#261414', trim: '#f59e0b', textCol: '#fff6d8', usePixelFont: true, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'GRAND THEATRE', 386, 196, {
      frame: out, bg: '#142626', trim: '#6ad1c2', textCol: '#e8fcf8', padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'WFC', 499, 70, {
      frame: out, bg: '#16222b', trim: '#9ce0e6', textCol: '#fff8de', padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'HONGYADONG', 658, 272, {
      frame: out, bg: '#2b1212', trim: '#f5b838', textCol: '#ffe68c', usePixelFont: true, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'QIANSI', 796, 274, {
      frame: out, bg: '#241717', trim: '#e07a5f', textCol: '#fff4d6', padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'CRYSTAL', 1058, 122, {
      frame: out, bg: '#14242b', trim: '#8ce4eb', textCol: '#ffffff', padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'RAFFLES', 1058, 258, {
      frame: out, bg: '#18222b', trim: '#f0b84f', textCol: '#fff6d8', usePixelFont: true, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'NANSHAN', 1190, 169, {
      frame: out, bg: '#261814', trim: '#f2b844', textCol: '#ffe89c', padX: 2
    });

    // 2. Nanbin Promenade & Cableway Signs (2 signs)
    drawSignPlaque(ctx, pf, arch, 'CABLEWAY', 224, 412, {
      frame: out, bg: '#261414', trim: '#e85d3f', textCol: '#fff8de', padX: 2, posts: true, postH: 4
    });
    drawSignPlaque(ctx, pf, arch, 'NANBIN RD', 516, 412, {
      frame: out, bg: '#1b1d24', trim: '#f59e0b', textCol: '#fff4d6', padX: 2, posts: true, postH: 4
    });

    // 3. Ciqikou Stepped Town Signs (3 signs; ciqikouGate prop carries 'CIQIKOU' on its Pailou)
    drawSignPlaque(ctx, pf, arch, 'PORCELAIN', 184, 482, {
      frame: out, bg: '#261514', trim: '#e07a5f', textCol: '#ffe694', usePixelFont: true, bottomTrim: true, posts: true, postH: 7
    });
    drawSignPlaque(ctx, pf, arch, 'CHUAN OPERA', 252, 471, {
      frame: out, bg: '#2b1214', trim: '#f2c249', textCol: '#ffe680', usePixelFont: true, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'XIAOMIAN', 198, 616, {
      frame: out, bg: '#241812', trim: '#f59e0b', textCol: '#fff4d6', usePixelFont: true, bottomTrim: true, posts: true, postH: 6
    });

    // 4. Jiefangbei Plaza & Bayi Delicious Street Signs (3 signs)
    drawSignPlaque(ctx, pf, arch, '8D CITY', 462, 482, {
      frame: out, bg: '#161b26', trim: '#6be0d8', textCol: '#fff8de', usePixelFont: true, bottomTrim: true, posts: true, postH: 6
    });
    drawSignPlaque(ctx, pf, arch, 'JIEFANGBEI', 680, 476, {
      frame: out, bg: '#261414', trim: '#f59e0b', textCol: '#ffe89c', usePixelFont: true, bottomTrim: true, posts: true, postH: 4
    });
    drawSignPlaque(ctx, pf, arch, 'BAYI SNACK', 610, 586, {
      frame: out, bg: '#291512', trim: '#e85d3f', textCol: '#fff4d6', usePixelFont: true, bottomTrim: true, posts: true, postH: 4
    });

    // 5. Shibati & Nine-Grid Spicy Chili Hotpot Street Signs (5 signs)
    drawSignPlaque(ctx, pf, arch, 'SHIBATI', 860, 480, {
      frame: out, bg: '#241814', trim: '#deaa64', textCol: '#fff4d6', usePixelFont: true, bottomTrim: true, posts: true, postH: 6
    });
    drawSignPlaque(ctx, pf, arch, 'HOTPOT', 1006, 482, {
      frame: out, bg: '#2e1010', trim: '#ff5238', textCol: '#ffe680', usePixelFont: true, bottomTrim: true, posts: true, postH: 6
    });
    drawSignPlaque(ctx, pf, arch, 'NIGHT MKT', 1201, 476, {
      frame: out, bg: '#142622', trim: '#6ad18c', textCol: '#fff8de', padX: 2
    });
    drawSignPlaque(ctx, pf, arch, '9-GRID', 944, 637, {
      frame: out, bg: '#2b1212', trim: '#ff6347', textCol: '#ffe894', usePixelFont: true, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'GRILL FISH', 1110, 594, {
      frame: out, bg: '#241812', trim: '#f59e0b', textCol: '#fff4d6', usePixelFont: true, bottomTrim: true, posts: true, postH: 6
    });
  }

  // ==========================================================================
  // Register 3-Pass SceneComposer Backdrop for 'chongqing'
  // ==========================================================================
  PixelCity.SceneComposer.defineBackdrop('chongqing', function (composer, cfg, kits) {
    // ------------------------------------------------------------------------
    // PASS 1: Layout, Sky, Mountains, Two-River Confluence, Terraces & Masks
    // ------------------------------------------------------------------------
    composer.pass(1, 'layout-and-masks', function (ctx, mask, config, k) {
      const W = (config && config.width) || 1280;
      const H = (config && config.height) || 720;
      const p = getPal(config);
      const du = (k && k.DrawUtils) || PixelCity.DrawUtils;
      const sky = (k && k.SkyWaterKit) || PixelCity.SkyWaterKit;
      const terrain = (k && k.TerrainKit) || PixelCity.TerrainKit;

      registerRegions(mask, config);
      drawSkyAndMountains(ctx, W, p, du, sky, terrain);
      drawTwoRiverConfluence(ctx, W, p, du, sky);
      drawPeninsulaAndBanks(ctx, W, H, p, du, sky);
    });

    // ------------------------------------------------------------------------
    // PASS 2: Landmarks, Bridges, Cableway, South Terraces & Foliage
    // ------------------------------------------------------------------------
    composer.pass(2, 'structures-and-foliage', function (ctx, mask, config, k) {
      const p = getPal(config);
      const du = (k && k.DrawUtils) || PixelCity.DrawUtils;
      const sky = (k && k.SkyWaterKit) || PixelCity.SkyWaterKit;
      const arch = (k && k.ArchKit) || PixelCity.ArchKit;

      drawChongqingMountainFoliage(ctx, mask, config || {}, k || {});
      drawYuzhongSkylineAndCliffs(ctx, p, du, arch);
      drawLizibaMonorailTower(ctx, p, du);
      drawGrandTheatreAndWFC(ctx, p, du);
      drawHongyadongPalace(ctx, p, du);
      drawRafflesCityAndNanshan(ctx, p, du);
      drawBridgesAndCableway(ctx, p, du, sky);
      drawSouthBankLandmarks(ctx, p, du);
      drawChongqingForegroundFoliage(ctx, mask, config || {}, k || {});
    });

    // ------------------------------------------------------------------------
    // PASS 3: River Reflections, Paving, Hotpot Court, Fixtures & 23 Signs
    // ------------------------------------------------------------------------
    composer.pass(3, 'micro-details-and-fixtures', function (ctx, mask, config, k) {
      const p = getPal(config);
      const du = (k && k.DrawUtils) || PixelCity.DrawUtils;
      const sky = (k && k.SkyWaterKit) || PixelCity.SkyWaterKit;
      const terrain = (k && k.TerrainKit) || PixelCity.TerrainKit;
      const arch = (k && k.ArchKit) || PixelCity.ArchKit;

      drawTwoRiverReflections(ctx, sky);
      drawNanbinBalustradeAndAvenue(ctx, p, terrain);
      drawSouthDistrictPavingAndHotpotStreet(ctx, p, du, terrain, arch);
      drawFixturesAndMaskedDetails(ctx, mask, config || {}, p, terrain, arch);
      drawChongqingSigns(ctx, p, k || {});

      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = 1;
    });
  });
})(window);
