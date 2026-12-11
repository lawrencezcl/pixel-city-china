/* ==========================================================================
   World Pack: Beijing — backdrop.js
   1280x720 High-Detail 3-Pass SceneComposer Panorama (Autumn Imperial Dusk)
   Great Wall & Watchtowers, Beihai White Dagoba, Jingshan Wanchun Pavilion,
   Forbidden City (Hall of Supreme Harmony, Corner Towers, Tiananmen Rostrum),
   Bird's Nest, Olympic Tower, Temple of Heaven, Guomao CBD (China World III,
   China Zun, CCTV Loop), Capital Airport T3, Shichahai & Golden Moat Bridges,
   Golden Ginkgo Chang'an Ave, Nanluoguxiang Hutong, Qianmen & Sanlitun/Gui St.
   Key Light: Warm golden autumn dusk sun from upper-left (240, 86).
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.SceneComposer) return;

  const OUTLINE = '#1a1310';

  // Default fallback palette for "Beijing Autumn Imperial Dusk"
  const DEFAULT_PAL = {
    outline: OUTLINE,

    // Royal-amber autumn dusk sky bands
    skyTop: '#3d3354',
    skyUpper: '#754860',
    skyMid: '#c46b54',
    skyLow: '#eba05e',
    skyHorizon: '#f7cf88',

    // Clouds lit from upper-left (240, 86)
    cloudShade: '#9e6268',
    cloudMid: '#e09c79',
    cloudBright: '#ffdba3',
    cloudRim: '#fff5dc',

    // Yanshan & Western Hills ridges
    farMountain: '#6d6b80',
    midMountain: '#5c6966',
    nearMountain: '#465748',
    hillLit: '#8c7a56',
    hillDark: '#35433f',
    greatWallStone: '#b8a790',
    greatWallLit: '#e3d3ba',
    greatWallShade: '#695c52',

    // Forbidden City & Imperial Heritage
    imperialGoldDark: '#a3681c',
    imperialGoldMid: '#d9982b',
    imperialGoldLit: '#f5c449',
    imperialGoldRim: '#ffe68a',
    vermilionDark: '#6b201c',
    vermilionMid: '#a83228',
    vermilionLit: '#cf4b3a',
    marbleDark: '#999088',
    marbleMid: '#cfc5b8',
    marbleLit: '#ebe2d5',
    marbleRim: '#fff8eb',
    templeBlueDark: '#1e3e66',
    templeBlueMid: '#2d5c94',
    templeBlueLit: '#4d88c7',
    hutongBrickDark: '#484b52',
    hutongBrickMid: '#686c73',
    hutongBrickLit: '#8c9096',

    // Golden Moat & Shichahai Lake
    riverDeep: '#2e4e5c',
    riverDark: '#3d6673',
    riverMid: '#4f7e87',
    riverLight: '#68969c',
    riverSparkle: '#ffe096',

    // South Bank Terrains & Districts
    promenadeTileA: '#c4b299',
    promenadeTileB: '#b3a087',
    promenadeTileC: '#d6c6ae',
    promenadeGrid: '#877661',
    asphalt: '#36363c',
    asphaltInner: '#43434a',
    laneGold: '#e0b858',
    hutongFlag: '#686b72',
    hutongFlagAlt: '#5c5f66',
    hutongFlagLit: '#82868f',
    hutongGrid: '#42454c',
    qianmenTileA: '#a38f7b',
    qianmenTileB: '#917f6d',
    qianmenTileC: '#b5a18b',
    qianmenGrid: '#6e5e4f',
    sanlitunTileA: '#555961',
    sanlitunTileB: '#494d54',
    sanlitunTileC: '#686d78',
    sanlitunGrid: '#383b42',
    guiTileA: '#705249',
    guiTileB: '#61453d',
    guiTileC: '#856258',
    guiGrid: '#47312b',

    // Autumn Foliage & Fixtures
    forestOutline: '#1c1813',
    trunk: '#593927',
    trunkLight: '#7a5038',
    pineDark: '#1d331c',
    pineMid: '#33522b',
    pineLight: '#5c7a3b',
    railing: '#ebe2d5',
    railingDark: '#7a7168',
    lampGlow: '#ffe08f'
  };

  // Golden Moat & Shichahai Lake polygon (notched cleanly around Tiananmen marble forecourt 418..518, y=298..314)
  const WATER_POLY = [
    [0, 298], [418, 298], [418, 314], [518, 314],
    [518, 298], [1280, 298], [1280, 396], [0, 396]
  ];

  // Harmonized Beijing autumn dusk skyline palettes (for ArchKit.drawDistantSkyline)
  const BJ_SKYLINE_PALETTES = [
    { shade: '#595066', lit: '#85778c', rim: '#ccb3bd' },
    { shade: '#6e5858', lit: '#a18079', rim: '#e0b89e' },
    { shade: '#4c5f6b', lit: '#778f9c', rim: '#b8ced4' },
    { shade: '#786655', lit: '#ad9479', rim: '#ebd1a8' },
    { shade: '#5c5961', lit: '#88838a', rim: '#cfc5bd' }
  ];

  // Layered twilight cumulus formations framed around sun (240, 86) & tall spires
  const DUSK_CLOUDS = [
    { x: 74,   y: 56,  s: 1.02 },
    { x: 382,  y: 50,  s: 0.96 },
    { x: 586,  y: 72,  s: 1.12 },
    { x: 892,  y: 48,  s: 0.92 },
    { x: 1126, y: 74,  s: 1.10 },
    { x: 1224, y: 116, s: 0.84 }
  ];

  // Chang'an Avenue pedestrian zebra crosswalk X centers
  const CHANGAN_CROSSWALK_XS = [202, 468, 680, 974];

  // 9-globe imperial Chang'an Hwadeng lamp X positions along y = 406 (synced to map-config flickerLights)
  const HWADENG_LAMP_XS = [76, 168, 280, 392, 544, 648, 780, 904, 1036, 1172];

  // District paving polygons (Pass 3)
  const PROMENADE_POLY = [
    [0, 402], [1280, 402], [1280, 442], [0, 442]
  ];
  const NANLUO_HUTONG_POLY = [
    [18, 474], [365, 474], [365, 708], [18, 708]
  ];
  const QIANMEN_AXIS_POLY = [
    [365, 474], [825, 474], [825, 708], [365, 708]
  ];
  const SANLITUN_POLY = [
    [825, 474], [1260, 474], [1260, 566], [825, 566]
  ];
  const GUI_STREET_POLY = [
    [825, 568], [1260, 568], [1260, 708], [825, 708]
  ];

  // Characters supported by ArchKit.MICRO_FONT (note: digits 0,1,3,5,6,7,8,9 are NOT in MICRO_FONT)
  const MICRO_SAFE_RE = /^[A-Z24\- ]+$/;

  // --------------------------------------------------------------------------
  // Integer Pixel Geometry Helpers (Strict 16-Bit Pixel Discipline)
  // --------------------------------------------------------------------------
  function getPal(cfg) {
    return (cfg && cfg.palette) ? cfg.palette : DEFAULT_PAL;
  }

  function palVal(p, key) {
    return (p && p[key]) ? p[key] : DEFAULT_PAL[key];
  }

  function outCol(p) {
    return (p && p.outline) ? p.outline : OUTLINE;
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

  function drawSignPlaque(ctx, pf, arch, text, cx, y, opts) {
    const o = opts || {};
    const str = String(text).toUpperCase();
    const forcePF = !!o.usePixelFont || !MICRO_SAFE_RE.test(str);
    const usePF = forcePF && pf && typeof pf.drawText === 'function';
    const textW = usePF
      ? pf.measureWidth(str, 1, 1)
      : (arch ? arch.measureMicroText(str) : str.length * 4);
    const padX = typeof o.padX === 'number' ? o.padX : 3;
    const w = Math.max(12, textW + padX * 2);
    const h = o.h || 9;
    const x = Math.round(cx - w * 0.5);
    const iy = Math.round(y);
    const frameCol = o.frame || OUTLINE;
    const bgCol = o.bg || '#1c1518';
    const trimCol = o.trim || '#e3b664';
    const textCol = o.textCol || '#fff8de';

    if (o.posts) {
      const postH = o.postH || 5;
      ctx.fillStyle = frameCol;
      ctx.fillRect(x + 2, iy + h, 2, postH);
      ctx.fillRect(x + w - 4, iy + h, 2, postH);
      ctx.fillStyle = '#8c7e70';
      ctx.fillRect(x + 2, iy + h, 1, Math.max(1, postH - 1));
      ctx.fillRect(x + w - 4, iy + h, 1, Math.max(1, postH - 1));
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
      pf.drawText(ctx, str, tx, ty, { scale: 1, gap: 1, color: textCol, outlineColor: null });
    } else if (arch && typeof arch.drawMicroText === 'function') {
      arch.drawMicroText(ctx, str, tx, ty, textCol);
    }
  }

  // ==========================================================================
  // PASS 1: Layout, Sky, Hills, Golden Moat, Marble Banks, Roads & RegionMasks
  // ==========================================================================
  function registerBeijingRegions(mask, cfg) {
    if (!mask) return;
    const hasPoly = typeof mask.addPoly === 'function';
    const hasRect = typeof mask.addRect === 'function';

    // Sync any cfg.regions not already registered by SceneComposer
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
      mask.addPoly('water', WATER_POLY);
      mask.addPoly('bridge', [[180, 296], [226, 296], [226, 400], [180, 400]]);
      mask.addPoly('bridge', [[418, 298], [518, 298], [518, 400], [418, 400]]);
      mask.addPoly('bridge', [[950, 296], [998, 296], [998, 400], [950, 400]]);
    }
    if (hasRect) {
      // Roads & tramway
      mask.addRect('road', 650, 258, 630, 14); // North CBD Avenue
      mask.addRect('road', 0, 443, 1280, 29);  // Chang'an Avenue + curbs
      mask.addRect('road', 368, 543, 452, 10); // Qianmen Dangdang Tram tracks

      // Open paved plazas & walkable districts (keep trees strictly off open walking lanes)
      mask.addRect('plaza', 0, 402, 1280, 36);   // Chang'an Promenade walking belt (y=438..443 curb belt open for ginkgo pits!)
      mask.addRect('plaza', 18, 474, 347, 234);  // Nanluoguxiang Hutong
      mask.addRect('plaza', 365, 474, 460, 234); // Qianmen Commercial Axis
      mask.addRect('plaza', 825, 474, 435, 234); // Sanlitun & Gui Street

      // Hero building & courtyard footprints
      mask.addRect('building', 290, 192, 360, 122); // Forbidden City & Tiananmen apron
      mask.addRect('building', 798, 186, 88, 108);  // Temple of Heaven
      mask.addRect('building', 694, 166, 84, 52);   // Bird's Nest Stadium
      mask.addRect('building', 916, 94, 54, 166);   // China World III
      mask.addRect('building', 986, 54, 62, 206);   // China Zun
      mask.addRect('building', 1070, 126, 88, 134); // CCTV Loop
      mask.addRect('building', 36, 480, 140, 44);   // Siheyuan courtyard wall
      mask.addRect('building', 216, 482, 78, 42);   // Peking Duck Shop
      mask.addRect('building', 112, 600, 58, 42);   // Hutong Tea Stall
      mask.addRect('building', 374, 474, 68, 48);   // Tongrentang Shopfront
      mask.addRect('building', 556, 474, 92, 48);   // Lao She Teahouse Shopfront
      mask.addRect('building', 656, 586, 68, 62);   // Peking Opera Pavilion
      mask.addRect('building', 886, 482, 74, 46);   // Sanlitun Glass Box
      mask.addRect('building', 1178, 490, 42, 40);  // 24H Mini Store
      mask.addRect('building', 850, 592, 116, 46);  // Gui Street Red-Timber Facade
      mask.addRect('building', 988, 598, 58, 44);   // Copper-Pot Hotpot Stall
      mask.addRect('building', 1118, 598, 54, 44);  // Zhajiangmian Stall
    }
  }

  function drawSkyAndAtmosphere(ctx, W, p, du, sky) {
    const skyTop = palVal(p, 'skyTop');
    const skyUpper = palVal(p, 'skyUpper');
    const skyMid = palVal(p, 'skyMid');
    const skyLow = palVal(p, 'skyLow');
    const skyHoriz = palVal(p, 'skyHorizon');

    // 5 stepped autumn royal-amber dusk bands extending behind mountain foothills down to y=218
    if (sky && typeof sky.drawSkyBands === 'function') {
      sky.drawSkyBands(ctx, W, [
        { y: 0,   h: 38, col: skyTop },
        { y: 38,  h: 36, col: skyUpper },
        { y: 74,  h: 38, col: skyMid },
        { y: 112, h: 42, col: skyLow },
        { y: 154, h: 64, col: skyHoriz }
      ], [
        { y: 31,  h: 12, col: skyUpper, threshold: 0.64 },
        { y: 67,  h: 12, col: skyMid,   threshold: 0.64 },
        { y: 105, h: 12, col: skyLow,   threshold: 0.64 },
        { y: 147, h: 12, col: skyHoriz, threshold: 0.64 }
      ]);
    } else {
      ctx.fillStyle = skyTop;   ctx.fillRect(0, 0, W, 38);
      ctx.fillStyle = skyUpper; ctx.fillRect(0, 38, W, 36);
      ctx.fillStyle = skyMid;   ctx.fillRect(0, 74, W, 38);
      ctx.fillStyle = skyLow;   ctx.fillRect(0, 112, W, 42);
      ctx.fillStyle = skyHoriz; ctx.fillRect(0, 154, W, 64);
    }

    // Crisp early twilight stars in upper sky (clear of sun glare around x=240, y=86)
    if (sky && typeof sky.drawStars === 'function') {
      sky.drawStars(ctx, 8, 6, 128, 38, 8, 31, ['#fff6e8', '#ffd9c2', '#f7e5c6']);
      sky.drawStars(ctx, 430, 8, 836, 62, 32, 67, ['#fff6e8', '#ffd9c2', '#f7e5c6', '#dfd8ff']);
    }

    // Warm autumn dusk solar halo & luminous disc anchored at Key Light (240, 86)
    if (sky && typeof sky.drawCelestialGlow === 'function') {
      sky.drawCelestialGlow(ctx, 240, 86, [
        { rx: 256, ry: 84, col: '#f7c582', alpha: 0.14 },
        { rx: 178, ry: 58, col: '#ffe09c', alpha: 0.18 },
        { rx: 108, ry: 36, col: '#fff0c2', alpha: 0.25 },
        { rx: 46,  ry: 20, col: '#fff7d6', alpha: 0.36 },
        { rx: 16,  ry: 15, col: '#fff8db', alpha: 0.86 },
        { rx: 11,  ry: 10, col: '#fffef2', alpha: 0.96 }
      ]);
    }

    // Layered dusk clouds + sunward left-edge rim highlights facing (240, 86)
    if (sky && typeof sky.drawClouds === 'function') {
      sky.drawClouds(ctx, DUSK_CLOUDS, {
        cloudShade: palVal(p, 'cloudShade'),
        cloudMid: palVal(p, 'cloudMid'),
        cloudBright: palVal(p, 'cloudBright')
      });
    }
    ctx.fillStyle = palVal(p, 'cloudRim');
    for (let i = 0; i < DUSK_CLOUDS.length; i++) {
      const c = DUSK_CLOUDS[i];
      const s = c.s;
      const rimDir = c.x > 240 ? -1 : 1;
      fillEllipseInt(
        ctx, du,
        Math.round(c.x + rimDir * 14 * s),
        Math.round(c.y - 5 * s),
        Math.max(4, Math.round(19 * s)),
        Math.max(2, Math.round(4 * s))
      );
    }

    // Soft golden autumn horizon mist behind northern hills
    ctx.fillStyle = skyHoriz;
    ctx.globalAlpha = 0.36;
    ctx.fillRect(0, 186, W, 24);
    ctx.globalAlpha = 1;
  }

  function drawYanshanAndWesternHills(ctx, W, p, du, terrain) {
    const farCol = palVal(p, 'farMountain');
    const midCol = palVal(p, 'midMountain');
    const nearCol = palVal(p, 'nearMountain');
    const hillLit = palVal(p, 'hillLit');
    const hillDark = palVal(p, 'hillDark');

    // Distant atmospheric Western Hills & eastern foothills across 1280px horizon (y=68..208)
    if (terrain && typeof terrain.drawMountainLayers === 'function') {
      terrain.drawMountainLayers(ctx, [
        { x0: 0,   x1: W,   baseY: 146, amp: 24, col: farCol, freq: 0.0068, bottomY: 214 },
        { x0: 520, x1: W,   baseY: 174, amp: 14, col: '#696975', freq: 0.0105, bottomY: 214 },
        { x0: 0,   x1: 620, baseY: 158, amp: 22, col: midCol, freq: 0.0094, bottomY: 214 }
      ]);
    }

    // Sculpted Yanshan Great Wall Massif (x=0..560, y=76..208) peaking behind watchtower (182, 108)
    fillPolyInt(ctx, du, [
      [0, 212], [0, 122], [38, 108], [76, 98], [126, 92], [182, 82],
      [238, 94], [296, 108], [356, 118], [418, 136], [486, 158], [556, 190], [556, 212]
    ], nearCol);

    // Sunlit left-facing Yanshan mountain slopes catching warm amber light from (240, 86)
    fillPolyInt(ctx, du, [
      [0, 156], [38, 108], [76, 98], [126, 92], [182, 82],
      [164, 122], [108, 138], [54, 162], [0, 184]
    ], hillLit);
    fillPolyInt(ctx, du, [
      [238, 94], [296, 108], [356, 118], [326, 148], [268, 138], [220, 120]
    ], '#706e54');

    // Shaded eastern leeward mountain cliffs & ravines
    fillPolyInt(ctx, du, [
      [182, 82], [238, 94], [220, 126], [192, 166], [156, 154], [166, 120]
    ], hillDark);
    fillPolyInt(ctx, du, [
      [356, 118], [418, 136], [486, 158], [550, 192], [442, 196], [372, 160]
    ], hillDark);

    // Soft golden autumn valley mist band separating mountain ridge from north-bank palace grounds
    ctx.fillStyle = '#e0b88f';
    ctx.globalAlpha = 0.16;
    ctx.fillRect(0, 178, W, 12);
    ctx.globalAlpha = 0.22;
    ctx.fillRect(0, 190, W, 12);
    ctx.globalAlpha = 1;

    // Central Jingshan Hill (景山, x=394..542, summit cx=468, y=148) behind Forbidden City
    fillPolyInt(ctx, du, [
      [394, 208], [418, 174], [446, 154], [468, 148], [492, 154], [520, 174], [542, 208]
    ], '#2c3d28');
    fillPolyInt(ctx, du, [
      [400, 208], [422, 176], [448, 156], [468, 150], [466, 208]
    ], '#4d6636');
    fillPolyInt(ctx, du, [
      [446, 154], [468, 148], [466, 170], [434, 178]
    ], '#7c8747'); // sunlit west Jingshan slope
    ctx.fillStyle = '#cfc5b8';
    ctx.fillRect(450, 153, 36, 3); // Wanchun summit stone plinth

    // Beihai Qionghua Island rocky jade hill (琼华岛, x=104..228, summit cx=164, y=182..292)
    fillPolyInt(ctx, du, [
      [104, 290], [116, 224], [146, 188], [164, 182], [184, 188], [212, 224], [228, 290]
    ], '#263b2b');
    fillPolyInt(ctx, du, [
      [110, 288], [122, 224], [148, 188], [164, 183], [164, 288]
    ], '#44633e');
    ctx.fillStyle = '#d6ccbe';
    ctx.fillRect(148, 184, 32, 3); // White Dagoba summit shelf
  }

  function drawNorthBankBase(ctx, W, p, du) {
    const out = outCol(p);
    const marbleLit = palVal(p, 'marbleLit');
    const marbleMid = palVal(p, 'marbleMid');
    const marbleDark = palVal(p, 'marbleDark');

    // Continuous North-Bank ground base (y=200..298)
    ctx.fillStyle = '#4e594c';
    ctx.fillRect(0, 200, W, 56);
    ctx.fillStyle = '#736c66';
    ctx.fillRect(0, 256, W, 42);

    // West Shichahai & Beihai Park green shoreline (x=0..294, y=208..298)
    ctx.fillStyle = '#2d472b';
    ctx.fillRect(0, 208, 296, 90);
    ctx.fillStyle = '#436034';
    ctx.fillRect(0, 218, 294, 76);
    // Warm grey-brick Houhai courtyard ground pad & Beihai waterside stone quay
    ctx.fillStyle = '#6c6f75';
    ctx.fillRect(10, 252, 98, 42);
    ctx.fillStyle = '#a89c8e';
    ctx.fillRect(110, 268, 180, 26);
    ctx.fillStyle = marbleMid;
    ctx.fillRect(114, 278, 174, 16);
    // Carved white marble steps descending Qionghua Island (cx=164, y=214..278)
    ctx.fillStyle = marbleLit;
    ctx.fillRect(156, 216, 16, 62);
    ctx.fillStyle = marbleDark;
    for (let sy = 220; sy < 276; sy += 4) ctx.fillRect(157, sy, 14, 1);

    // Central Forbidden City Imperial Precinct ground (x=290..650, y=230..298 — leaves Jingshan & mountain skyline open above y=230!)
    ctx.fillStyle = '#334d2c';
    ctx.fillRect(290, 212, 360, 22);
    ctx.fillStyle = '#8a7a69';
    ctx.fillRect(290, 232, 360, 66);
    ctx.fillStyle = '#b5a38e';
    ctx.fillRect(294, 240, 352, 56);
    ctx.fillStyle = '#cfc3b4';
    ctx.fillRect(398, 258, 140, 40);

    // Projecting Tiananmen White Marble Forecourt Quay (x=418..518, y=296..314)
    // Matches exact notch in WATER_POLY [[418,298],[418,314],[518,314],[518,298]]!
    ctx.fillStyle = out;
    ctx.fillRect(417, 294, 102, 21);
    ctx.fillStyle = marbleMid;
    ctx.fillRect(418, 295, 100, 18);
    ctx.fillStyle = marbleLit;
    ctx.fillRect(419, 295, 98, 13);
    ctx.fillStyle = marbleDark;
    ctx.fillRect(418, 309, 100, 4);
    ctx.fillStyle = palVal(p, 'marbleRim');
    ctx.fillRect(419, 295, 98, 2);

    // East Olympic Park & Temple of Heaven Imperial Cypress Courtyard (x=650..904, y=206..298)
    ctx.fillStyle = '#334d2c';
    ctx.fillRect(650, 224, 254, 74);
    ctx.fillStyle = '#476637';
    ctx.fillRect(652, 234, 250, 62);
    // Temple of Heaven ceremonial stone court (x=790..896, y=248..294)
    ctx.fillStyle = '#b5a798';
    ctx.fillRect(790, 248, 106, 46);

    // Guomao CBD & East Chang'an North Terrace (x=900..1280, y=218..298)
    ctx.fillStyle = '#5e5b63';
    ctx.fillRect(900, 218, 380, 44);
    ctx.fillStyle = '#8c8075';
    ctx.fillRect(900, 260, 380, 38);
    // Capital Airport eastern concrete apron (x=1170..1280, y=246..260)
    ctx.fillStyle = '#686e75';
    ctx.fillRect(1170, 246, 110, 14);
    // North CBD Avenue strip (y=260..272)
    ctx.fillStyle = out;
    ctx.fillRect(650, 259, 630, 13);
    ctx.fillStyle = palVal(p, 'asphalt');
    ctx.fillRect(650, 260, 630, 11);
    ctx.fillStyle = palVal(p, 'laneGold');
    for (let dx = 660; dx < 1272; dx += 18) {
      ctx.fillRect(dx, 265, 8, 1);
    }
    // North riverside promenade garden strip (y=273..295)
    ctx.fillStyle = '#4a6939';
    ctx.fillRect(650, 273, 630, 10);
    ctx.fillStyle = '#9e8f80';
    ctx.fillRect(650, 283, 630, 12);
    void du;
  }

  function drawGoldenMoatAndEmbankments(ctx, W, p, du, sky) {
    const out = outCol(p);
    const riverDeep = palVal(p, 'riverDeep');
    const riverDark = palVal(p, 'riverDark');
    const riverMid = palVal(p, 'riverMid');
    const riverLight = palVal(p, 'riverLight');
    const marbleRim = palVal(p, 'marbleRim');
    const marbleLit = palVal(p, 'marbleLit');
    const marbleMid = palVal(p, 'marbleMid');
    const marbleDark = palVal(p, 'marbleDark');

    // Golden Moat & Shichahai Lake clipped tightly to WATER_POLY
    const drawWater = function () {
      if (sky && typeof sky.drawWaterBody === 'function') {
        sky.drawWaterBody(ctx, [
          { x: 0, y: 298, w: W, h: 20, col: riverDeep },
          { x: 0, y: 318, w: W, h: 24, col: riverDark },
          { x: 0, y: 342, w: W, h: 26, col: riverMid },
          { x: 0, y: 368, w: W, h: 28, col: riverLight }
        ], {
          count: 420,
          x0: 0,
          width: W - 12,
          y0: 302,
          height: 92,
          sparkleMinX: 165,
          sparkleMaxX: 325,
          sparkleCol: palVal(p, 'riverSparkle'),
          darkCol: '#24404d',
          lightCol: '#8ebdc2',
          seedA: 17,
          seedB: 37
        });
      } else {
        ctx.fillStyle = riverDeep;  ctx.fillRect(0, 298, W, 20);
        ctx.fillStyle = riverDark;  ctx.fillRect(0, 318, W, 24);
        ctx.fillStyle = riverMid;   ctx.fillRect(0, 342, W, 26);
        ctx.fillStyle = riverLight; ctx.fillRect(0, 368, W, 28);
      }

      if (du && typeof du.drawDitherSeam === 'function') {
        du.drawDitherSeam(ctx, 0, 314, W, 8, riverDark, 0.64);
        du.drawDitherSeam(ctx, 0, 338, W, 8, riverMid, 0.64);
        du.drawDitherSeam(ctx, 0, 364, W, 8, riverLight, 0.64);
      }

      // Warm golden sunset path shimmer below sun x=240
      if (sky && typeof sky.drawWaterReflection === 'function') {
        sky.drawWaterReflection(ctx, 184, 300, 112, 94, '#ffd98c', 0.22, 240);
      }

      // Crisp shoreline ambient occlusion shadow
      ctx.fillStyle = '#1e3540';
      ctx.globalAlpha = 0.42;
      ctx.fillRect(0, 298, 418, 4);
      ctx.fillRect(418, 314, 100, 4);
      ctx.fillRect(518, 298, W - 518, 4);
      ctx.fillRect(0, 392, W, 4);
      ctx.globalAlpha = 1;
    };

    if (du && typeof du.clipPoly === 'function') {
      du.clipPoly(ctx, WATER_POLY, drawWater);
    } else {
      drawWater();
    }

    // Carved White Marble North Embankment (y=294..300) wrapping around Tiananmen quay
    const drawNorthMarbleWall = function (sx, sw) {
      if (sky && typeof sky.drawWaterfrontEmbankment === 'function') {
        sky.drawWaterfrontEmbankment(ctx, sx, 294, sw, [
          { h: 1, col: out },
          { h: 2, col: marbleRim, dashCol: marbleMid, dashStep: 18, dashW: 2, dashH: 1 },
          { h: 2, col: marbleLit, dashCol: marbleDark, dashStep: 14, dashW: 1, dashH: 2 },
          { h: 1, col: marbleDark }
        ]);
      } else {
        ctx.fillStyle = out;       ctx.fillRect(sx, 294, sw, 1);
        ctx.fillStyle = marbleRim; ctx.fillRect(sx, 295, sw, 2);
        ctx.fillStyle = marbleMid; ctx.fillRect(sx, 297, sw, 3);
      }
    };
    drawNorthMarbleWall(0, 419);
    drawNorthMarbleWall(518, W - 518);
    // Vertical marble wing walls framing Tiananmen forecourt notch (x=418 & x=516)
    ctx.fillStyle = out;
    ctx.fillRect(417, 298, 3, 17);
    ctx.fillRect(516, 298, 3, 17);
    ctx.fillStyle = marbleLit;
    ctx.fillRect(418, 298, 1, 16);
    ctx.fillStyle = marbleDark;
    ctx.fillRect(517, 298, 1, 16);
    // Front marble quay edge at y=310..315
    ctx.fillStyle = marbleRim;
    ctx.fillRect(418, 310, 100, 2);
    ctx.fillStyle = marbleDark;
    ctx.fillRect(418, 312, 100, 2);
    ctx.fillStyle = out;
    ctx.fillRect(418, 314, 100, 1);

    // Carved White Marble South Embankment (y=394..402)
    if (sky && typeof sky.drawWaterfrontEmbankment === 'function') {
      sky.drawWaterfrontEmbankment(ctx, 0, 394, W, [
        { h: 1, col: out },
        { h: 2, col: marbleDark, dashCol: '#59504a', dashStep: 16, dashW: 1, dashH: 2 },
        { h: 2, col: marbleMid,  dashCol: marbleDark, dashStep: 14, dashW: 2, dashH: 1 },
        { h: 2, col: marbleLit,  dashCol: marbleRim, dashStep: 20, dashW: 8, dashH: 1 },
        { h: 1, col: out }
      ]);
    } else {
      ctx.fillStyle = out;       ctx.fillRect(0, 394, W, 8);
      ctx.fillStyle = marbleDark; ctx.fillRect(0, 395, W, 3);
      ctx.fillStyle = marbleLit; ctx.fillRect(0, 398, W, 3);
    }
  }

  function drawSouthBankBase(ctx, W, H, p, du) {
    const out = outCol(p);
    const marbleLit = palVal(p, 'marbleLit');
    const marbleMid = palVal(p, 'marbleMid');
    const asphalt = palVal(p, 'asphalt');
    const asphaltInner = palVal(p, 'asphaltInner');

    // 1. Golden Ginkgo Chang'an Promenade (y=402..442)
    ctx.fillStyle = palVal(p, 'promenadeTileA');
    ctx.fillRect(0, 402, W, 40);
    ctx.fillStyle = marbleLit;
    ctx.fillRect(0, 402, W, 2);
    // South Chang'an avenue tree-pit ginkgo curb shoulder (y=436..442)
    ctx.fillStyle = '#998874';
    ctx.fillRect(0, 436, W, 6);
    ctx.fillStyle = '#5c6b3a';
    ctx.fillRect(0, 438, W, 4);
    // Clear stone walkways across curb shoulder at bridge landings & crosswalks
    const crossClear = [
      [178, 48], [416, 104], [666, 28], [950, 48]
    ];
    for (let i = 0; i < crossClear.length; i++) {
      ctx.fillStyle = palVal(p, 'promenadeTileA');
      ctx.fillRect(crossClear[i][0], 436, crossClear[i][1], 6);
    }

    // 2. Chang'an Avenue (y=446..468, curbs 442..446 and 468..474)
    ctx.fillStyle = out;
    ctx.fillRect(0, 442, W, 32);
    ctx.fillStyle = marbleMid;
    ctx.fillRect(0, 443, W, 2); // north granite curb
    ctx.fillStyle = asphalt;
    ctx.fillRect(0, 446, W, 22);
    ctx.fillStyle = asphaltInner;
    ctx.fillRect(0, 449, W, 16);

    // Double imperial gold median lines along y=456..458
    ctx.fillStyle = palVal(p, 'laneGold');
    ctx.fillRect(0, 456, W, 1);
    ctx.fillRect(0, 458, W, 1);
    // Crisp white lane dashes
    ctx.fillStyle = '#b5b0a6';
    for (let lx = 10; lx < W; lx += 24) {
      ctx.fillRect(lx, 451, 8, 1);
      ctx.fillRect(lx, 463, 8, 1);
    }

    // 4 Crisp White Zebra Crosswalks centered at x = 202, 468, 680, 974
    for (let c = 0; c < CHANGAN_CROSSWALK_XS.length; c++) {
      const cx = CHANGAN_CROSSWALK_XS[c];
      const cw = (cx === 468) ? 26 : 16;
      const hx = Math.floor(cw * 0.5);
      // Clear lane dashes around crosswalk & lay stone apron on curbs
      ctx.fillStyle = marbleMid;
      ctx.fillRect(cx - hx - 2, 442, cw + 4, 4);
      ctx.fillRect(cx - hx - 2, 468, cw + 4, 6);
      ctx.fillStyle = '#ebe2d1';
      for (let cy = 448; cy <= 465; cy += 4) {
        ctx.fillRect(cx - hx, cy, cw, 2);
      }
    }

    // South granite curb separating Chang'an Ave from the 3 south-bank districts (y=468..474)
    ctx.fillStyle = marbleMid;
    ctx.fillRect(0, 468, W, 4);
    ctx.fillStyle = marbleLit;
    ctx.fillRect(0, 468, W, 1);
    ctx.fillStyle = out;
    ctx.fillRect(0, 472, W, 2);

    // 3. Full-Coverage South-Bank District Base Terrains (y=474..720)
    // Outer autumn park frame (x=0..18, x=1260..1280, y=708..720)
    ctx.fillStyle = '#2d4726';
    ctx.fillRect(0, 474, W, H - 474);
    ctx.fillStyle = '#476632';
    ctx.fillRect(2, 476, W - 4, H - 478);

    // A. Nanluoguxiang Hutong (x=18..365, y=474..708)
    ctx.fillStyle = palVal(p, 'hutongFlagAlt');
    ctx.fillRect(18, 474, 347, 234);
    // Grey-brick Siheyuan compound terrace (36..176, 480..524)
    ctx.fillStyle = '#47494f';
    ctx.fillRect(36, 480, 140, 44);
    // Peking Duck heritage shopfront plinth (214..298, 482..524)
    ctx.fillStyle = '#7a685b';
    ctx.fillRect(214, 482, 84, 42);
    // Hutong Tea Stall court pad (110..170, 606..642)
    ctx.fillStyle = '#757880';
    ctx.fillRect(110, 606, 60, 36);

    // B. Qianmen Commercial Axis (x=365..825, y=474..708)
    ctx.fillStyle = palVal(p, 'qianmenTileB');
    ctx.fillRect(365, 474, 460, 234);
    // Central Imperial Axis marble stone carpet under Qianmen Paifang (454..542, y=474..708)
    ctx.fillStyle = marbleMid;
    ctx.fillRect(454, 474, 88, 234);
    ctx.fillStyle = marbleLit;
    ctx.fillRect(470, 474, 56, 234);
    // Recessed cobblestone tramway trackbed along y=543..553 (x=368..820)
    ctx.fillStyle = '#59534c';
    ctx.fillRect(368, 543, 452, 10);
    // Tongrentang (374..442, 474..522) & Lao She Tea (556..648, 474..522) shop plinths
    ctx.fillStyle = '#635347';
    ctx.fillRect(374, 474, 68, 48);
    ctx.fillRect(556, 474, 92, 48);
    // Peking Opera / Lao She Pavilion terrace (654..724, 608..646)
    ctx.fillStyle = '#823b32';
    ctx.fillRect(654, 608, 70, 38);

    // C. Sanlitun & Gui Street (x=825..1260, y=474..708)
    // Upper Sanlitun modern slate plaza (825..1260, y=474..566)
    ctx.fillStyle = palVal(p, 'sanlitunTileA');
    ctx.fillRect(825, 474, 435, 92);
    ctx.fillStyle = '#757a85';
    ctx.fillRect(884, 484, 78, 44);   // Sanlitun Glass Box podium
    ctx.fillRect(1176, 496, 46, 34); // 24H convenience apron
    // Dividing granite step between Sanlitun & Gui Street (y=566..568)
    ctx.fillStyle = out;
    ctx.fillRect(825, 566, 435, 2);
    ctx.fillStyle = marbleMid;
    ctx.fillRect(825, 565, 435, 1);
    // Lower Gui Street warm terracotta culinary yard (825..1260, y=568..708)
    ctx.fillStyle = palVal(p, 'guiTileA');
    ctx.fillRect(825, 568, 435, 140);
    // Gui Street red-timber facade plinth (850..966, 592..638) & stall pads
    ctx.fillStyle = '#593b34';
    ctx.fillRect(850, 592, 116, 46);
    ctx.fillRect(986, 604, 62, 38);
    ctx.fillRect(1116, 604, 58, 38);

    // Crisp 2px district seam dividers
    ctx.fillStyle = '#474340';
    ctx.fillRect(364, 474, 2, 234);
    ctx.fillRect(824, 474, 2, 234);
    void du;
  }

  // ==========================================================================
  // PASS 2: Landmarks, Skyline, Great Wall, Forbidden City, CBD, Bridges, Foliage
  // ==========================================================================
  function drawDistantSkylineBand(ctx, arch) {
    if (!arch || typeof arch.drawDistantSkyline !== 'function') return;

    // West Houhai/Xicheng low courtyard city rim behind Beihai flanks
    arch.drawDistantSkyline(ctx, {
      x0: 0, x1: 112, step: 10, baseY: 248,
      minH: 8, maxH: 20, seed: 107,
      palettes: BJ_SKYLINE_PALETTES,
      windowCol: '#fae09e', coolWinCol: '#95bdbf', windowProb: 0.42
    });
    arch.drawDistantSkyline(ctx, {
      x0: 222, x1: 292, step: 10, baseY: 248,
      minH: 8, maxH: 22, seed: 131,
      palettes: BJ_SKYLINE_PALETTES,
      windowCol: '#fae09e', coolWinCol: '#95bdbf', windowProb: 0.45
    });

    // East city ring & CBD backdrop skyline (baseY = 235)
    arch.drawDistantSkyline(ctx, {
      x0: 652, x1: 906, step: 10, baseY: 235,
      minH: 12, maxH: 36, seed: 241,
      palettes: BJ_SKYLINE_PALETTES,
      windowCol: '#fae09e', coolWinCol: '#95bdbf', windowProb: 0.50
    });
    arch.drawDistantSkyline(ctx, {
      x0: 906, x1: 1180, step: 9, baseY: 235,
      minH: 20, maxH: 64, seed: 353,
      palettes: BJ_SKYLINE_PALETTES,
      windowCol: '#fae09e', coolWinCol: '#95bdbf', windowProb: 0.62
    });
    arch.drawDistantSkyline(ctx, {
      x0: 1180, x1: 1280, step: 10, baseY: 235,
      minH: 10, maxH: 26, seed: 419,
      palettes: BJ_SKYLINE_PALETTES,
      windowCol: '#fae09e', coolWinCol: '#95bdbf', windowProb: 0.48
    });
  }

  function drawGreatWallAndWatchtowers(ctx, p, du) {
    const out = outCol(p);
    const stoneLit = palVal(p, 'greatWallLit');
    const stoneMid = palVal(p, 'greatWallStone');
    const stoneShade = palVal(p, 'greatWallShade');

    // Winding Great Wall mountain ridge spline (x=30..520, y=82..178)
    // Watchtower #2 sits squarely at (182, 108) for effects.js animated beacon fire!
    const wallPts = [
      [30, 148], [72, 128], [126, 118], [182, 114],
      [256, 122], [342, 134], [422, 152], [520, 174]
    ];

    // Wall masonry segments + sunlit top walkway + crenelated battlements
    for (let i = 0; i < wallPts.length - 1; i++) {
      const ax = wallPts[i][0];
      const ay = wallPts[i][1];
      const bx = wallPts[i + 1][0];
      const by = wallPts[i + 1][1];
      const wallH = 11;

      fillPolyInt(ctx, du, [
        [ax, ay - 2], [bx, by - 2], [bx, by + wallH + 1], [ax, ay + wallH + 1]
      ], out);
      fillPolyInt(ctx, du, [
        [ax, ay], [bx, by], [bx, by + wallH - 1], [ax, ay + wallH - 1]
      ], i < 3 ? stoneMid : stoneShade);
      // Sunlit upper parapet rim facing (240, 86)
      drawLineInt(ctx, ax, ay, bx, by, 2, stoneLit, du);

      // Stepped stone crenel merlons & masonry joints along wall span
      const dist = Math.hypot(bx - ax, by - ay);
      const steps = Math.max(4, Math.floor(dist / 8));
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const mx = Math.round(ax + (bx - ax) * t);
        const my = Math.round(ay + (by - ay) * t);
        ctx.fillStyle = out;
        ctx.fillRect(mx - 2, my - 4, 5, 3);
        ctx.fillStyle = stoneLit;
        ctx.fillRect(mx - 1, my - 3, 3, 2);
        if ((s & 1) === 0) {
          ctx.fillStyle = stoneShade;
          ctx.fillRect(mx, my + 3, 1, 5);
        }
      }
    }

    // 3 Square Stone Beacon Watchtowers (敌台) along Great Wall
    const towers = [
      { cx: 72,  baseY: 132, w: 18, h: 20, isBeacon: false },
      { cx: 182, baseY: 120, w: 22, h: 22, isBeacon: true }, // Beacon platform top near (182, 108)!
      { cx: 342, baseY: 140, w: 18, h: 20, isBeacon: false }
    ];
    for (let i = 0; i < towers.length; i++) {
      const tw = towers[i];
      const x = tw.cx - Math.floor(tw.w * 0.5);
      const topY = tw.baseY - tw.h;

      // Tower batter masonry base
      ctx.fillStyle = out;
      ctx.fillRect(x - 1, topY - 1, tw.w + 2, tw.h + 2);
      ctx.fillStyle = stoneLit;
      ctx.fillRect(x, topY, Math.floor(tw.w * 0.45), tw.h);
      ctx.fillStyle = stoneMid;
      ctx.fillRect(x + Math.floor(tw.w * 0.45), topY, Math.ceil(tw.w * 0.35), tw.h);
      ctx.fillStyle = stoneShade;
      ctx.fillRect(x + Math.floor(tw.w * 0.8), topY, Math.ceil(tw.w * 0.2), tw.h);

      // Stone horizontal ashlar courses
      ctx.fillStyle = stoneShade;
      for (let cy = topY + 6; cy < tw.baseY - 2; cy += 5) {
        ctx.fillRect(x + 1, cy, tw.w - 2, 1);
      }

      // Upper watchtower parapet deck & crenels (beacon watchtower platform sits at y=108!)
      const deckY = tw.isBeacon ? 108 : (topY + 4);
      ctx.fillStyle = out;
      ctx.fillRect(x - 2, deckY - 4, tw.w + 4, 5);
      ctx.fillStyle = stoneLit;
      ctx.fillRect(x - 1, deckY - 3, tw.w + 2, 3);
      for (let cx = x - 1; cx < x + tw.w; cx += 4) {
        ctx.fillStyle = out;
        ctx.fillRect(cx, deckY - 6, 3, 2);
        ctx.fillStyle = stoneLit;
        ctx.fillRect(cx + 1, deckY - 5, 2, 1);
      }

      // Arched watchtower windows & warm lantern/beacon glow
      for (let wx = tw.cx - 5; wx <= tw.cx + 3; wx += 4) {
        ctx.fillStyle = '#241a15';
        ctx.fillRect(wx, deckY + 4, 2, 4);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(wx, deckY + 5, 2, 2);
      }

      // Stone beacon brazier hearth on Watchtower #2 at (182, 108)
      if (tw.isBeacon) {
        ctx.fillStyle = out;
        ctx.fillRect(tw.cx - 4, 106, 8, 4);
        ctx.fillStyle = '#52463d';
        ctx.fillRect(tw.cx - 3, 107, 6, 2);
        ctx.fillStyle = '#ff8a3d';
        ctx.fillRect(tw.cx - 2, 106, 4, 2);
        ctx.fillStyle = '#ffe588';
        ctx.fillRect(tw.cx - 1, 105, 2, 2);
      }
    }
  }

  function drawJingshanAndBeihai(ctx, p, du) {
    const out = outCol(p);
    const goldDark = palVal(p, 'imperialGoldDark');
    const goldMid = palVal(p, 'imperialGoldMid');
    const goldLit = palVal(p, 'imperialGoldLit');
    const goldRim = palVal(p, 'imperialGoldRim');
    const redMid = palVal(p, 'vermilionMid');
    const redDark = palVal(p, 'vermilionDark');
    const marbleLit = palVal(p, 'marbleLit');
    const marbleMid = palVal(p, 'marbleMid');

    // 1. Re-stroke foreground Jingshan Summit Crown cleanly over Great Wall eastern tail (cx=468, y=148)
    fillPolyInt(ctx, du, [
      [414, 198], [434, 166], [452, 152], [468, 148], [486, 152], [504, 168], [524, 198]
    ], '#2c3d28');
    fillPolyInt(ctx, du, [
      [418, 196], [436, 168], [454, 154], [468, 150], [468, 196]
    ], '#56703c');
    ctx.fillStyle = out;
    ctx.fillRect(450, 151, 36, 5);
    ctx.fillStyle = marbleLit;
    ctx.fillRect(451, 152, 20, 3);
    ctx.fillStyle = marbleMid;
    ctx.fillRect(471, 152, 14, 3);

    // Jingshan Wanchun Golden Pavilion (万春亭, cx=468, y=148)
    {
      const cx = 468;
      const baseY = 152;
      // Vermilion pavilion columns
      ctx.fillStyle = out;
      ctx.fillRect(cx - 12, baseY - 12, 24, 12);
      ctx.fillStyle = redMid;
      ctx.fillRect(cx - 11, baseY - 11, 12, 10);
      ctx.fillStyle = redDark;
      ctx.fillRect(cx + 1, baseY - 11, 10, 10);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(cx - 5, baseY - 9, 10, 7);

      // Triple-eaved octagonal golden-glazed roofs
      const tiers = [
        { y: baseY - 11, hw: 18, h: 6 },
        { y: baseY - 18, hw: 14, h: 6 },
        { y: baseY - 25, hw: 10, h: 7 }
      ];
      for (let t = 0; t < tiers.length; t++) {
        const tr = tiers[t];
        fillPolyInt(ctx, du, [[cx - tr.hw - 1, tr.y], [cx, tr.y - tr.h - 1], [cx + tr.hw + 1, tr.y]], out);
        fillPolyInt(ctx, du, [[cx - tr.hw, tr.y], [cx, tr.y - tr.h], [cx, tr.y]], goldLit);
        fillPolyInt(ctx, du, [[cx, tr.y], [cx, tr.y - tr.h], [cx + tr.hw, tr.y]], goldDark);
        drawLineInt(ctx, cx - tr.hw, tr.y, cx, tr.y - tr.h, 1, goldRim, du);
      }
      // Gilded lotus spire finial
      ctx.fillStyle = goldRim;
      ctx.fillRect(cx - 1, baseY - 36, 2, 5);
    }

    // 2. Beihai White Dagoba (北海白塔, cx=164, y=182) on Qionghua Island
    {
      const cx = 164;
      const baseY = 186;

      // Yong'an Temple crimson lower pavilion hall on island flank (y=194..216)
      ctx.fillStyle = out;
      ctx.fillRect(cx - 24, 194, 48, 22);
      ctx.fillStyle = redMid;
      ctx.fillRect(cx - 23, 198, 24, 17);
      ctx.fillStyle = redDark;
      ctx.fillRect(cx + 1, 198, 22, 17);
      ctx.fillStyle = goldMid;
      ctx.fillRect(cx - 25, 194, 50, 4);
      ctx.fillStyle = goldRim;
      ctx.fillRect(cx - 24, 194, 24, 1);

      // Stepped White Marble Sumeru Pedestal (y=176..186)
      ctx.fillStyle = out;
      ctx.fillRect(cx - 14, baseY - 10, 28, 11);
      ctx.fillStyle = marbleLit;
      ctx.fillRect(cx - 13, baseY - 9, 14, 9);
      ctx.fillStyle = marbleMid;
      ctx.fillRect(cx + 1, baseY - 9, 12, 9);

      // Iconic White Tibetan Stupa Bell ("Inverted Alms Bowl", cy=166..176)
      fillEllipseInt(ctx, du, cx, 171, 11, 8, out);
      fillEllipseInt(ctx, du, cx, 171, 10, 7, marbleMid);
      fillEllipseInt(ctx, du, cx - 2, 170, 7, 6, marbleLit);
      ctx.fillStyle = '#fffaf0';
      ctx.fillRect(cx - 6, 167, 4, 4);

      // 13-ring conical spire ("Thirteen Heavens") + gilded copper canopy (y=142..163)
      fillPolyInt(ctx, du, [[cx - 5, 164], [cx, 146], [cx + 5, 164]], out);
      fillPolyInt(ctx, du, [[cx - 4, 163], [cx, 148], [cx, 163]], marbleLit);
      fillPolyInt(ctx, du, [[cx, 163], [cx, 148], [cx + 4, 163]], marbleMid);
      ctx.fillStyle = '#a69e94';
      for (let ry = 152; ry <= 161; ry += 3) {
        ctx.fillRect(cx - 3, ry, 6, 1);
      }
      // Gilded lotus crown & sun-moon finial
      ctx.fillStyle = goldMid;
      ctx.fillRect(cx - 4, 146, 8, 2);
      ctx.fillStyle = goldRim;
      ctx.fillRect(cx - 1, 139, 2, 7);
    }

    // 3. Shichahai / Houhai Grey-Brick Courtyard Pavilions & Beihai Waterside Gallery (y=248..294)
    {
      // Houhai courtyard rooftops on west bank (x=14..102)
      const houses = [
        { x: 16, w: 28, h: 24, y: 288 },
        { x: 46, w: 30, h: 26, y: 288 },
        { x: 78, w: 26, h: 22, y: 288 }
      ];
      for (let i = 0; i < houses.length; i++) {
        const hs = houses[i];
        const ty = hs.y - hs.h;
        ctx.fillStyle = out;
        ctx.fillRect(hs.x - 1, ty, hs.w + 2, hs.h);
        ctx.fillStyle = palVal(p, 'hutongBrickLit');
        ctx.fillRect(hs.x, ty + 6, Math.floor(hs.w * 0.55), hs.h - 6);
        ctx.fillStyle = palVal(p, 'hutongBrickDark');
        ctx.fillRect(hs.x + Math.floor(hs.w * 0.55), ty + 6, Math.ceil(hs.w * 0.45), hs.h - 6);
        // Upturned grey-slate gable roof
        fillPolyInt(ctx, du, [[hs.x - 2, ty + 7], [hs.x + 5, ty - 2], [hs.x + hs.w - 5, ty - 2], [hs.x + hs.w + 2, ty + 7]], out);
        fillPolyInt(ctx, du, [[hs.x - 1, ty + 6], [hs.x + 5, ty - 1], [hs.x + hs.w - 5, ty - 1], [hs.x + hs.w + 1, ty + 6]], '#3e424a');
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(hs.x + 5, ty + 11, 4, 4);
        ctx.fillRect(hs.x + hs.w - 11, ty + 11, 4, 4);
      }

      // Beihai lakeside Five-Dragon Pavilion gallery (x=226..286, y=268..292)
      ctx.fillStyle = out;
      ctx.fillRect(228, 274, 56, 18);
      ctx.fillStyle = redMid;
      ctx.fillRect(229, 275, 30, 16);
      ctx.fillStyle = redDark;
      ctx.fillRect(259, 275, 24, 16);
      ctx.fillStyle = '#fae09e';
      for (let px = 233; px < 278; px += 9) ctx.fillRect(px, 278, 5, 7);
      fillPolyInt(ctx, du, [[224, 275], [236, 265], [276, 265], [288, 275]], out);
      fillPolyInt(ctx, du, [[226, 274], [237, 266], [256, 266], [256, 274]], goldLit);
      fillPolyInt(ctx, du, [[256, 274], [256, 266], [275, 266], [286, 274]], goldDark);
    }
  }

  function drawForbiddenCityAndTiananmen(ctx, p, du) {
    const out = outCol(p);
    const goldDark = palVal(p, 'imperialGoldDark');
    const goldMid = palVal(p, 'imperialGoldMid');
    const goldLit = palVal(p, 'imperialGoldLit');
    const goldRim = palVal(p, 'imperialGoldRim');
    const redDark = palVal(p, 'vermilionDark');
    const redMid = palVal(p, 'vermilionMid');
    const redLit = palVal(p, 'vermilionLit');
    const marbleLit = palVal(p, 'marbleLit');
    const marbleMid = palVal(p, 'marbleMid');
    const marbleDark = palVal(p, 'marbleDark');
    const marbleRim = palVal(p, 'marbleRim');

    // Helper: Imperial Double-Hipped Palace Roof (heavy golden-glazed tile ridge + upturned eaves)
    const drawImperialRoof = function (cx, yBottom, w, h, hasUpperTier) {
      const halfW = Math.floor(w * 0.5);
      // Lower eaves roof
      fillPolyInt(ctx, du, [
        [cx - halfW - 3, yBottom], [cx - halfW + 10, yBottom - h],
        [cx + halfW - 10, yBottom - h], [cx + halfW + 3, yBottom]
      ], out);
      fillPolyInt(ctx, du, [
        [cx - halfW - 1, yBottom - 1], [cx - halfW + 11, yBottom - h + 1],
        [cx, yBottom - h + 1], [cx, yBottom - 1]
      ], goldLit);
      fillPolyInt(ctx, du, [
        [cx, yBottom - 1], [cx, yBottom - h + 1],
        [cx + halfW - 11, yBottom - h + 1], [cx + halfW + 1, yBottom - 1]
      ], goldDark);
      drawLineInt(ctx, cx - halfW - 1, yBottom - 1, cx - halfW + 11, yBottom - h + 1, 1, goldRim, du);
      ctx.fillStyle = goldRim;
      ctx.fillRect(cx - halfW + 11, yBottom - h, halfW - 11, 2);

      // Vertical glazed tile flutes
      for (let tx = cx - halfW + 6; tx < cx + halfW - 5; tx += 5) {
        ctx.fillStyle = tx < cx ? goldMid : '#7d4d12';
        ctx.fillRect(tx, yBottom - h + 3, 1, h - 4);
      }

      if (hasUpperTier) {
        const uw = Math.floor(w * 0.72);
        const uHalf = Math.floor(uw * 0.5);
        const uBot = yBottom - h + 1;
        const uh = Math.max(8, Math.floor(h * 0.85));

        // Clerestory wall with green-gold brackets
        ctx.fillStyle = out;
        ctx.fillRect(cx - uHalf + 5, uBot - 6, uw - 10, 6);
        ctx.fillStyle = '#245242';
        ctx.fillRect(cx - uHalf + 6, uBot - 5, uw - 12, 4);
        ctx.fillStyle = goldRim;
        for (let bx = cx - uHalf + 8; bx < cx + uHalf - 8; bx += 6) ctx.fillRect(bx, uBot - 4, 2, 2);

        // Upper imperial roof
        const uTop = uBot - 6;
        fillPolyInt(ctx, du, [
          [cx - uHalf - 2, uTop], [cx - uHalf + 9, uTop - uh],
          [cx + uHalf - 9, uTop - uh], [cx + uHalf + 2, uTop]
        ], out);
        fillPolyInt(ctx, du, [
          [cx - uHalf, uTop - 1], [cx - uHalf + 10, uTop - uh + 1],
          [cx, uTop - uh + 1], [cx, uTop - 1]
        ], goldLit);
        fillPolyInt(ctx, du, [
          [cx, uTop - 1], [cx, uTop - uh + 1],
          [cx + uHalf - 10, uTop - uh + 1], [cx + uHalf, uTop - 1]
        ], goldDark);
        drawLineInt(ctx, cx - uHalf, uTop - 1, cx - uHalf + 10, uTop - uh + 1, 1, goldRim, du);
        ctx.fillStyle = goldRim;
        ctx.fillRect(cx - uHalf + 10, uTop - uh, uw - 20, 2);
        // Gilded Chiwen dragon ridge finials
        ctx.fillStyle = goldRim;
        ctx.fillRect(cx - uHalf + 9, uTop - uh - 3, 3, 3);
        ctx.fillRect(cx + uHalf - 12, uTop - uh - 3, 3, 3);
      }
    };

    // 1. Hall of Supreme Harmony (太和殿, cx=468, y=204)
    {
      const cx = 468;
      // 3-Tier Carved White Marble Xumi Terrace (y=214..238)
      const tiers = [
        { hw: 66, y: 229, h: 7 },
        { hw: 58, y: 222, h: 7 },
        { hw: 50, y: 215, h: 7 }
      ];
      for (let t = 0; t < tiers.length; t++) {
        const tr = tiers[t];
        ctx.fillStyle = out;
        ctx.fillRect(cx - tr.hw - 1, tr.y - 1, tr.hw * 2 + 2, tr.h + 2);
        ctx.fillStyle = marbleLit;
        ctx.fillRect(cx - tr.hw, tr.y, tr.hw, tr.h);
        ctx.fillStyle = marbleMid;
        ctx.fillRect(cx, tr.y, tr.hw, tr.h);
        ctx.fillStyle = marbleRim;
        ctx.fillRect(cx - tr.hw, tr.y, tr.hw * 2, 1);
      }
      // Central imperial marble stairway carpet
      ctx.fillStyle = marbleRim;
      ctx.fillRect(cx - 10, 216, 20, 20);
      ctx.fillStyle = marbleMid;
      for (let sy = 218; sy < 236; sy += 3) ctx.fillRect(cx - 9, sy, 18, 1);

      // Vermilion Imperial Hall body (y=202..216)
      ctx.fillStyle = out;
      ctx.fillRect(cx - 46, 202, 92, 14);
      ctx.fillStyle = redLit;
      ctx.fillRect(cx - 45, 203, 45, 12);
      ctx.fillStyle = redDark;
      ctx.fillRect(cx, 203, 45, 12);
      // Warm interior & golden dragon throne glow
      ctx.fillStyle = '#fae09e';
      for (let px = cx - 36; px <= cx + 32; px += 8) ctx.fillRect(px, 206, 4, 8);
      ctx.fillStyle = '#245242';
      ctx.fillRect(cx - 45, 203, 90, 2); // Dancheong architrave frieze

      // Grand Double-Hipped Golden Glazed Roof centered at y=204
      drawImperialRoof(cx, 204, 102, 11, true);
    }

    // 2. Flanking Inner Palace Pavilion Wings (Hall of Martial Valor & Hall of Literary Glory + side gates)
    const outerWings = [322, 614];
    for (let i = 0; i < outerWings.length; i++) {
      const wx = outerWings[i];
      ctx.fillStyle = out;
      ctx.fillRect(wx - 22, 232, 44, 18);
      ctx.fillStyle = redMid;
      ctx.fillRect(wx - 21, 233, 22, 16);
      ctx.fillStyle = redDark;
      ctx.fillRect(wx + 1, 233, 20, 16);
      ctx.fillStyle = '#fae09e';
      for (let px = wx - 16; px <= wx + 12; px += 7) ctx.fillRect(px, 236, 4, 7);
      drawImperialRoof(wx, 234, 48, 9, false);
    }
    const wings = [372, 564];
    for (let i = 0; i < wings.length; i++) {
      const wx = wings[i];
      ctx.fillStyle = out;
      ctx.fillRect(wx - 28, 240, 56, 18);
      ctx.fillStyle = redMid;
      ctx.fillRect(wx - 27, 241, 28, 16);
      ctx.fillStyle = redDark;
      ctx.fillRect(wx + 1, 241, 26, 16);
      drawImperialRoof(wx, 242, 60, 10, false);
    }

    // 3. Forbidden City Vermilion Palace Walls (x=296..640, y=256..296)
    ctx.fillStyle = out;
    ctx.fillRect(296, 256, 344, 41);
    ctx.fillStyle = redMid;
    ctx.fillRect(297, 259, 171, 34);
    ctx.fillStyle = redDark;
    ctx.fillRect(468, 259, 171, 34);
    // Sunlit left wall rim & golden glazed coping ridge
    ctx.fillStyle = redLit;
    ctx.fillRect(297, 259, 3, 34);
    ctx.fillStyle = goldMid;
    ctx.fillRect(296, 255, 344, 4);
    ctx.fillStyle = goldRim;
    ctx.fillRect(296, 255, 172, 2);
    // White marble foundation plinth along palace wall base
    ctx.fillStyle = marbleLit;
    ctx.fillRect(296, 292, 172, 4);
    ctx.fillStyle = marbleMid;
    ctx.fillRect(468, 292, 172, 4);

    // 4. NW & NE Corner Towers (角楼, x=298, y=256 & x=638, y=256)
    const cornerXs = [298, 638];
    for (let i = 0; i < cornerXs.length; i++) {
      const kx = cornerXs[i];
      // Projecting white marble corner bastion
      ctx.fillStyle = out;
      ctx.fillRect(kx - 16, 270, 32, 27);
      ctx.fillStyle = marbleLit;
      ctx.fillRect(kx - 15, 271, 15, 25);
      ctx.fillStyle = marbleDark;
      ctx.fillRect(kx, 271, 15, 25);
      ctx.fillStyle = marbleRim;
      ctx.fillRect(kx - 15, 271, 30, 2);

      // Vermilion bastion parapet & corner watchtower pavilion (y=234..271)
      ctx.fillStyle = out;
      ctx.fillRect(kx - 14, 258, 28, 13);
      ctx.fillStyle = redLit;
      ctx.fillRect(kx - 13, 259, 13, 11);
      ctx.fillStyle = redDark;
      ctx.fillRect(kx, 259, 13, 11);

      // Intricate cross-gable golden corner tower roof (y=234..258)
      ctx.fillStyle = out;
      ctx.fillRect(kx - 10, 248, 20, 10);
      ctx.fillStyle = redMid;
      ctx.fillRect(kx - 9, 249, 18, 8);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(kx - 4, 250, 8, 5);
      drawImperialRoof(kx, 250, 28, 8, true);
    }

    // 5. Tiananmen Rostrum (天安门, cx=468, y=262)
    {
      const cx = 468;
      // Wide battered crimson rostrum terrace wall (x=410..526, y=266..296)
      ctx.fillStyle = out;
      ctx.fillRect(cx - 58, 265, 116, 32);
      ctx.fillStyle = redLit;
      ctx.fillRect(cx - 57, 266, 57, 28);
      ctx.fillStyle = redMid;
      ctx.fillRect(cx, 266, 57, 28);
      // White marble rostrum balustrade parapet at top of terrace
      ctx.fillStyle = marbleRim;
      ctx.fillRect(cx - 57, 265, 114, 3);
      ctx.fillStyle = marbleMid;
      for (let bx = cx - 55; bx < cx + 55; bx += 5) ctx.fillRect(bx, 265, 2, 3);

      // 5 Arched Ceremonial Gate Portals along Tiananmen base
      const gates = [cx - 38, cx - 20, cx, cx + 20, cx + 38];
      for (let g = 0; g < gates.length; g++) {
        const gx = gates[g];
        const gw = g === 2 ? 12 : 8;
        const gh = g === 2 ? 17 : 13;
        const gy = 296 - gh;
        ctx.fillStyle = out;
        ctx.fillRect(gx - Math.floor(gw * 0.5), gy, gw, gh);
        ctx.fillStyle = '#2b1412';
        ctx.fillRect(gx - Math.floor(gw * 0.5) + 1, gy + 1, gw - 2, gh - 2);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(gx - Math.floor(gw * 0.5) + 2, gy + 3, gw - 4, gh - 4);
      }

      // Warm central portrait medallion frame above central arch
      ctx.fillStyle = out;
      ctx.fillRect(cx - 6, 269, 12, 10);
      ctx.fillStyle = goldRim;
      ctx.fillRect(cx - 5, 270, 10, 8);
      ctx.fillStyle = '#bd4e3a';
      ctx.fillRect(cx - 4, 271, 8, 6);

      // Vermilion upper rostrum colonnade hall (x=422..514, y=252..265)
      ctx.fillStyle = out;
      ctx.fillRect(cx - 46, 252, 92, 13);
      ctx.fillStyle = redMid;
      ctx.fillRect(cx - 45, 253, 45, 11);
      ctx.fillStyle = redDark;
      ctx.fillRect(cx, 253, 45, 11);
      ctx.fillStyle = '#fae09e';
      for (let px = cx - 38; px <= cx + 34; px += 8) ctx.fillRect(px, 255, 5, 7);

      // Grand Tiananmen Double-Eaved Golden Roof (centered near y=262)
      drawImperialRoof(cx, 254, 106, 10, true);

      // Twin Carved White Marble Huabiao Columns (华表) flanking Tiananmen (x=402, x=534)
      const huabiaoXs = [402, 534];
      for (let i = 0; i < huabiaoXs.length; i++) {
        const hx = huabiaoXs[i];
        ctx.fillStyle = out;
        ctx.fillRect(hx - 4, 286, 8, 10);
        ctx.fillRect(hx - 2, 262, 4, 25);
        ctx.fillRect(hx - 5, 266, 10, 3); // cloud wing crossbar
        ctx.fillStyle = marbleLit;
        ctx.fillRect(hx - 3, 287, 6, 8);
        ctx.fillRect(hx - 1, 263, 2, 24);
        ctx.fillRect(hx - 4, 267, 8, 1);
        ctx.fillStyle = goldRim;
        ctx.fillRect(hx - 1, 260, 2, 2);
      }
    }
  }

  function drawOlympicAndTempleOfHeaven(ctx, p, du) {
    const out = outCol(p);
    const blueDark = palVal(p, 'templeBlueDark');
    const blueMid = palVal(p, 'templeBlueMid');
    const blueLit = palVal(p, 'templeBlueLit');
    const redDark = palVal(p, 'vermilionDark');
    const redMid = palVal(p, 'vermilionMid');
    const goldRim = palVal(p, 'imperialGoldRim');
    const marbleLit = palVal(p, 'marbleLit');
    const marbleMid = palVal(p, 'marbleMid');
    const marbleRim = palVal(p, 'marbleRim');

    // 1. Bird's Nest Stadium (鸟巢, cx=736, cy=200) — grounded on sloped green/slate Olympic Park embankment!
    {
      const cx = 736;
      const cy = 200;
      const rx = 38;
      const ry = 17;

      // Grounded green Olympic Green landscaped berm & curved stone esplanade (y=214..259)
      fillPolyInt(ctx, du, [
        [670, 259], [684, 224], [704, 214], [774, 214], [818, 228], [834, 259]
      ], '#2f4a2a');
      fillPolyInt(ctx, du, [
        [676, 259], [690, 226], [708, 218], [768, 218], [810, 232], [824, 259]
      ], '#4b6b3a');
      // Battered stone stadium apron directly grounding Bird's Nest down to avenue edge (y=214..242)
      fillPolyInt(ctx, du, [
        [cx - rx - 6, 234], [cx - rx - 1, 212], [cx + rx + 1, 212], [cx + rx + 6, 234]
      ], out);
      fillPolyInt(ctx, du, [
        [cx - rx - 4, 233], [cx - rx, 213], [cx, 213], [cx, 233]
      ], '#b5aa9d');
      fillPolyInt(ctx, du, [
        [cx, 233], [cx, 213], [cx + rx, 213], [cx + rx + 4, 233]
      ], '#787169');
      ctx.fillStyle = marbleRim;
      ctx.fillRect(cx - rx, 213, rx * 2, 2);
      // Central Olympic plaza staircase stepping down to park promenade
      ctx.fillStyle = '#5c544d';
      ctx.fillRect(cx - 12, 225, 24, 9);
      ctx.fillStyle = marbleLit;
      ctx.fillRect(cx - 10, 226, 20, 2);
      ctx.fillRect(cx - 10, 230, 20, 2);

      // Outer elliptical steel bowl silhouette
      fillEllipseInt(ctx, du, cx, cy, rx, ry, out);
      fillEllipseInt(ctx, du, cx, cy, rx - 2, ry - 2, '#474c54');
      fillEllipseInt(ctx, du, cx - 4, cy - 1, rx - 6, ry - 4, '#6e7682');

      // Dark sunken bowl core + glowing warm crimson/gold stadium interior rim
      fillEllipseInt(ctx, du, cx, cy - 3, rx - 11, ry - 8, '#211c24');
      fillEllipseInt(ctx, du, cx, cy - 3, rx - 15, ry - 10, '#c94c38');
      fillEllipseInt(ctx, du, cx, cy - 4, rx - 19, ry - 12, '#fae09e');

      // Interlocking criss-cross structural steel lattice ribs ("Bird's Nest" pattern)
      for (let k = -3; k <= 3; k++) {
        const ax = cx + k * 9;
        drawLineInt(ctx, ax - 8, cy - 12, ax + 10, cy + 12, 1, '#c4ccd4', du);
        drawLineInt(ctx, ax + 8, cy - 12, ax - 10, cy + 12, 1, '#8b959e', du);
      }
      // Sunlit left rim highlight facing (240, 86)
      drawLineInt(ctx, cx - rx + 3, cy - 2, cx - 14, cy - ry + 2, 1, '#fff3db', du);
    }

    // 2. Beijing Olympic Tower (奥林匹克塔, cx=804, topY=132, grounded at baseY=244)
    {
      const cx = 804;
      const baseY = 240;
      // Grounded circular stone pedestal podium
      ctx.fillStyle = out;
      ctx.fillRect(cx - 10, baseY - 6, 20, 9);
      ctx.fillStyle = marbleLit;
      ctx.fillRect(cx - 9, baseY - 5, 10, 7);
      ctx.fillStyle = marbleMid;
      ctx.fillRect(cx + 1, baseY - 5, 8, 7);

      // Bundled steel columns shaft
      ctx.fillStyle = out;
      ctx.fillRect(cx - 5, 146, 10, baseY - 150);
      ctx.fillStyle = '#d4dce0';
      ctx.fillRect(cx - 4, 146, 3, baseY - 150);
      ctx.fillStyle = '#7b8994';
      ctx.fillRect(cx - 1, 146, 5, baseY - 150);
      // 5 Staggered Circular Observation Pods ("Tree of Life" crown around y=132..148)
      const pods = [
        { ox: -7, oy: 142, rx: 5, ry: 3 },
        { ox:  7, oy: 144, rx: 5, ry: 3 },
        { ox: -5, oy: 134, rx: 6, ry: 3 },
        { ox:  6, oy: 137, rx: 5, ry: 3 },
        { ox:  0, oy: 129, rx: 7, ry: 4 }
      ];
      for (let i = 0; i < pods.length; i++) {
        const pd = pods[i];
        fillEllipseInt(ctx, du, cx + pd.ox, pd.oy, pd.rx + 1, pd.ry + 1, out);
        fillEllipseInt(ctx, du, cx + pd.ox, pd.oy, pd.rx, pd.ry, '#90b4bd');
        ctx.fillStyle = '#ffe59c';
        ctx.fillRect(cx + pd.ox - pd.rx + 2, pd.oy, pd.rx * 2 - 4, 2);
        ctx.fillStyle = '#fff9e6';
        ctx.fillRect(cx + pd.ox - pd.rx + 2, pd.oy - 1, Math.max(2, pd.rx - 1), 1);
      }
      // Crown beacon needle
      ctx.fillStyle = '#e04f3e';
      ctx.fillRect(cx, 121, 1, 6);
    }

    // 3. Temple of Heaven (天坛祈年殿, cx=842, y=212)
    {
      const cx = 842;
      const altarBase = 282;

      // Vermilion imperial park wall framing Temple of Heaven courtyard
      ctx.fillStyle = out;
      ctx.fillRect(790, 272, 104, 20);
      ctx.fillStyle = redMid;
      ctx.fillRect(791, 274, 51, 17);
      ctx.fillStyle = redDark;
      ctx.fillRect(842, 274, 51, 17);
      ctx.fillStyle = '#4d88c7';
      ctx.fillRect(790, 271, 104, 3); // blue glazed wall coping

      // 3-Tier Circular White Marble Altar of Prayer Pedestal (祈谷坛, y=252..282)
      const altarTiers = [
        { hw: 44, y: 272, h: 10 },
        { hw: 37, y: 262, h: 10 },
        { hw: 30, y: 252, h: 10 }
      ];
      for (let t = 0; t < altarTiers.length; t++) {
        const at = altarTiers[t];
        ctx.fillStyle = out;
        ctx.fillRect(cx - at.hw - 1, at.y - 1, at.hw * 2 + 2, at.h + 2);
        ctx.fillStyle = marbleLit;
        ctx.fillRect(cx - at.hw, at.y, at.hw, at.h);
        ctx.fillStyle = marbleMid;
        ctx.fillRect(cx, at.y, at.hw, at.h);
        ctx.fillStyle = marbleRim;
        ctx.fillRect(cx - at.hw, at.y, at.hw * 2, 2);
        // Baluster rhythm dots
        ctx.fillStyle = '#857d75';
        for (let bx = cx - at.hw + 3; bx < cx + at.hw - 2; bx += 5) {
          ctx.fillRect(bx, at.y + 3, 1, 3);
        }
      }
      // Central white marble Danbi bridge stairway
      ctx.fillStyle = marbleRim;
      ctx.fillRect(cx - 7, 254, 14, 27);
      ctx.fillStyle = marbleMid;
      for (let sy = 257; sy < 280; sy += 3) ctx.fillRect(cx - 6, sy, 12, 1);

      // Circular Crimson Lacquered Hall Colonnade (y=236..252)
      ctx.fillStyle = out;
      ctx.fillRect(cx - 24, 236, 48, 16);
      ctx.fillStyle = redMid;
      ctx.fillRect(cx - 23, 237, 23, 14);
      ctx.fillStyle = redDark;
      ctx.fillRect(cx, 237, 23, 14);
      ctx.fillStyle = '#fae09e';
      for (let wx = cx - 18; wx <= cx + 14; wx += 8) ctx.fillRect(wx, 240, 4, 8);
      ctx.fillStyle = '#245242';
      ctx.fillRect(cx - 23, 237, 46, 2);

      // Triple Cobalt-Blue Conical Glazed Roofs (centered near y=212)
      const blueRoofs = [
        { yBot: 237, hw: 34, h: 12 }, // bottom tier
        { yBot: 222, hw: 26, h: 12 }, // middle tier (centered around y=212!)
        { yBot: 207, hw: 18, h: 18 }  // top conical tier
      ];
      for (let r = 0; r < blueRoofs.length; r++) {
        const br = blueRoofs[r];
        fillPolyInt(ctx, du, [
          [cx - br.hw - 2, br.yBot], [cx, br.yBot - br.h - 1], [cx + br.hw + 2, br.yBot]
        ], out);
        fillPolyInt(ctx, du, [
          [cx - br.hw, br.yBot - 1], [cx, br.yBot - br.h], [cx, br.yBot - 1]
        ], blueLit);
        fillPolyInt(ctx, du, [
          [cx, br.yBot - 1], [cx, br.yBot - br.h], [cx + br.hw, br.yBot - 1]
        ], blueDark);
        // Midtone flute ribs & golden rim along conical slope
        for (let tx = cx - br.hw + 4; tx < cx + br.hw - 3; tx += 4) {
          ctx.fillStyle = tx < cx ? blueMid : '#162d4a';
          ctx.fillRect(tx, br.yBot - Math.floor(br.h * 0.45), 1, Math.floor(br.h * 0.42));
        }
        drawLineInt(ctx, cx - br.hw, br.yBot - 1, cx, br.yBot - br.h, 1, '#85bceb', du);
        ctx.fillStyle = goldRim;
        ctx.fillRect(cx - br.hw, br.yBot - 1, br.hw * 2, 1);
      }
      // Gilded Golden Pearl Finial atop Hall of Prayer for Good Harvests
      ctx.fillStyle = out;
      ctx.fillRect(cx - 2, 181, 4, 8);
      ctx.fillStyle = goldRim;
      ctx.fillRect(cx - 1, 182, 2, 7);
    }
  }

  function drawGuomaoCBDAndAirport(ctx, p, du) {
    const out = outCol(p);

    // 1. China World III (国贸三期, 918..966, topY=96, baseY=256)
    {
      const x0 = 918;
      const w = 48;
      const topY = 96;
      const baseY = 256;
      const h = baseY - topY;

      // Tapered stepped silhouette (slightly narrower upper crown)
      fillPolyInt(ctx, du, [
        [x0 - 1, baseY], [x0 + 4, topY], [x0 + w - 4, topY], [x0 + w + 1, baseY]
      ], out);
      fillPolyInt(ctx, du, [
        [x0, baseY - 1], [x0 + 5, topY + 1], [x0 + 20, topY + 1], [x0 + 18, baseY - 1]
      ], '#7eb0bd'); // sunlit left glass
      fillPolyInt(ctx, du, [
        [x0 + 18, baseY - 1], [x0 + 20, topY + 1], [x0 + w - 5, topY + 1], [x0 + w, baseY - 1]
      ], '#334d5c'); // shaded right glass

      // Crisp left sunlit rim & diagonal glass floor bands
      drawLineInt(ctx, x0 + 5, topY + 1, x0, baseY - 1, 1, '#ffe6b8', du);
      for (let fy = topY + 5; fy < baseY - 4; fy += 6) {
        const u = (fy - topY) / h;
        const lx = Math.round(x0 + 5 - u * 4);
        const rx = Math.round(x0 + w - 5 + u * 4);
        ctx.fillStyle = '#22333d';
        ctx.fillRect(lx, fy + 3, rx - lx, 1);
        ctx.fillStyle = (fy % 18 === 0) ? '#fae09e' : '#9ed4d6';
        ctx.fillRect(lx + 2, fy, Math.max(4, rx - lx - 6), 2);
      }
      // Vertical steel structural fins
      ctx.fillStyle = '#2a3d47';
      for (let fx = x0 + 12; fx <= x0 + w - 12; fx += 8) {
        ctx.fillRect(fx, topY + 3, 1, h - 5);
      }
      // Rooftop crown parapet & helipad beacon
      ctx.fillStyle = '#ebe2d5';
      ctx.fillRect(x0 + 6, topY + 1, w - 12, 2);
      ctx.fillStyle = '#e04f3e';
      ctx.fillRect(942, topY - 3, 2, 4);
    }

    // 2. China Zun / CITIC Tower (中国尊, cx=1017, 988..1046, topY=56, baseY=256)
    // Iconic ritual-vessel concave waist profile (wide base 58px -> narrow waist 34px -> flared crown 46px)
    {
      const cx = 1017;
      const topY = 56;
      const baseY = 256;
      const h = baseY - topY; // 200

      for (let dy = 0; dy <= h; dy++) {
        const u = dy / h; // 0 top -> 1 base
        // Concave parabolic waist centered around u=0.45 (y ~ 146)
        const dWaist = u - 0.45;
        const flare = (u > 0.45) ? (dWaist * dWaist * 40) : (dWaist * dWaist * 28);
        const hw = Math.round(17 + flare);
        const y = topY + dy;

        ctx.fillStyle = out;
        ctx.fillRect(cx - hw - 1, y, hw * 2 + 2, 1);
        ctx.fillStyle = '#9cd1d6'; // sunlit left glass facet
        ctx.fillRect(cx - hw, y, Math.floor(hw * 0.55), 1);
        ctx.fillStyle = '#538294'; // mid teal-blue facet
        ctx.fillRect(cx - hw + Math.floor(hw * 0.55), y, Math.floor(hw * 0.70), 1);
        ctx.fillStyle = '#2c4654'; // shaded right glass facet
        ctx.fillRect(cx + Math.floor(hw * 0.25), y, Math.ceil(hw * 0.75), 1);
        // Sunlit upper-left golden edge rim
        ctx.fillStyle = '#ffebc2';
        ctx.fillRect(cx - hw, y, 1, 1);

        // Horizontal sky-lobby bands & warm interior windows
        if (dy > 4 && dy % 7 === 0) {
          ctx.fillStyle = '#1f303b';
          ctx.fillRect(cx - hw, y, hw * 2, 1);
        } else if (dy > 8 && dy % 14 === 3) {
          ctx.fillStyle = '#fae09e';
          ctx.fillRect(cx - hw + 3, y, Math.max(4, hw * 2 - 8), 2);
        }
      }

      // Crisp diagonal diamond diagrid mesh across China Zun facade
      ctx.fillStyle = '#233642';
      for (let startY = topY + 10; startY < baseY - 14; startY += 22) {
        for (let step = 0; step < 22; step += 2) {
          const y = startY + step;
          if (y >= baseY - 1) break;
          const u = (y - topY) / h;
          const dWaist = u - 0.45;
          const flare = (u > 0.45) ? (dWaist * dWaist * 40) : (dWaist * dWaist * 28);
          const hw = Math.round(17 + flare);
          const ox = Math.round((step / 22) * (hw * 1.6) - hw * 0.8);
          ctx.fillRect(cx + ox, y, 1, 2);
          ctx.fillRect(cx - ox, y, 1, 2);
        }
      }

      // Iconic glowing golden lantern crown rim at topY=56..66
      ctx.fillStyle = '#ffe599';
      ctx.fillRect(cx - 21, topY + 1, 42, 4);
      ctx.fillStyle = '#fff9de';
      ctx.fillRect(cx - 19, topY + 2, 38, 1);
    }

    // 3. CCTV Headquarters Loop (中央电视台总部, cx=1114, 1072..1156, topY=128, baseY=258)
    // Iconic cantilevered angular 3D loop with open sky cutout inside the ring!
    {
      const outPolys = [
        // Left leaning tower leg
        [[1072, 258], [1082, 152], [1104, 152], [1096, 258]],
        // Right leaning tower leg
        [[1128, 258], [1124, 160], [1148, 160], [1156, 258]],
        // Upper cantilevered angular bridge joining top of both legs (y=128..164)
        [[1076, 156], [1082, 128], [1156, 128], [1150, 164]]
      ];
      for (let i = 0; i < outPolys.length; i++) {
        fillPolyInt(ctx, du, outPolys[i], out);
      }

      // Left leg sunlit & shaded facets
      fillPolyInt(ctx, du, [[1074, 257], [1083, 153], [1094, 153], [1086, 257]], '#7faab8');
      fillPolyInt(ctx, du, [[1086, 257], [1094, 153], [1102, 153], [1094, 257]], '#3b5663');
      // Right leg sunlit & shaded facets
      fillPolyInt(ctx, du, [[1130, 257], [1126, 161], [1138, 161], [1144, 257]], '#6c98a6');
      fillPolyInt(ctx, du, [[1138, 257], [1138, 161], [1146, 161], [1154, 257]], '#2e444f');
      // Upper cantilevered overhang roof & soffit
      fillPolyInt(ctx, du, [[1078, 154], [1083, 130], [1154, 130], [1148, 156]], '#8bb7c4');
      fillPolyInt(ctx, du, [[1078, 154], [1148, 154], [1148, 162], [1082, 162]], '#2c414d');
      drawLineInt(ctx, 1083, 130, 1078, 154, 1, '#fff3db', du);
      drawLineInt(ctx, 1083, 130, 1154, 130, 1, '#ffe5b0', du);

      // Iconic CCTV triangular structural diagrid truss lines + lit golden window glints
      for (let fy = 134; fy < 252; fy += 8) {
        if (fy < 154) {
          ctx.fillStyle = (fy % 16 === 0) ? '#fae09e' : '#314954';
          ctx.fillRect(1084, fy, 62, 2);
        } else {
          ctx.fillStyle = (fy % 16 === 0) ? '#fae09e' : '#2a3e47';
          ctx.fillRect(1080, fy, 16, 2);
          ctx.fillRect(1131, fy, 17, 2);
        }
      }
      // Diagonal structural steel bracing lines across CCTV cantilevers
      drawLineInt(ctx, 1086, 132, 1114, 154, 1, '#263942', du);
      drawLineInt(ctx, 1114, 154, 1148, 132, 1, '#263942', du);
      drawLineInt(ctx, 1082, 164, 1094, 246, 1, '#263942', du);
      drawLineInt(ctx, 1144, 164, 1134, 246, 1, '#263942', du);
    }

    // 4. Beijing Capital International Airport T3 Dragon Roof & ATC Tower (x=1174..1276, baseY=258)
    {
      const tx = 1174;
      const tw = 74;
      const baseY = 258;

      // Sweeping golden-red dragon-wing terminal roof + glass concourse
      ctx.fillStyle = out;
      ctx.fillRect(tx, baseY - 16, tw, 16);
      fillPolyInt(ctx, du, [
        [tx - 2, baseY - 15], [tx + 14, baseY - 24], [tx + tw - 12, baseY - 24],
        [tx + tw + 2, baseY - 15], [tx + tw - 2, baseY - 12], [tx + 2, baseY - 12]
      ], out);
      fillPolyInt(ctx, du, [
        [tx, baseY - 15], [tx + 14, baseY - 22], [tx + tw - 12, baseY - 22],
        [tx + tw, baseY - 15], [tx + tw - 2, baseY - 13], [tx + 2, baseY - 13]
      ], '#c94c38');
      drawLineInt(ctx, tx + 14, baseY - 22, tx + tw - 12, baseY - 22, 2, '#f5c449', du);
      ctx.fillStyle = '#47727d';
      ctx.fillRect(tx + 2, baseY - 12, tw - 4, 10);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(tx + 5, baseY - 8, tw - 10, 5);

      // Sleek Airport Control Tower (cx=1262, topY=188)
      const acx = 1262;
      ctx.fillStyle = out;
      ctx.fillRect(acx - 4, 198, 8, baseY - 198);
      ctx.fillStyle = '#ded5c5';
      ctx.fillRect(acx - 3, 199, 4, baseY - 199);
      ctx.fillStyle = '#998f82';
      ctx.fillRect(acx + 1, 199, 2, baseY - 199);
      fillPolyInt(ctx, du, [[acx - 7, 199], [acx - 10, 190], [acx + 10, 190], [acx + 7, 199]], out);
      ctx.fillStyle = '#7ec0c4';
      ctx.fillRect(acx - 7, 192, 14, 5);
      ctx.fillStyle = '#e04f3e';
      ctx.fillRect(acx, 183, 1, 7);
    }
  }

  function drawThreeBeijingBridges(ctx, p, du) {
    const out = outCol(p);
    const marbleRim = palVal(p, 'marbleRim');
    const marbleLit = palVal(p, 'marbleLit');
    const marbleMid = palVal(p, 'marbleMid');
    const marbleDark = palVal(p, 'marbleDark');

    // Helper: Draw carved white marble vertical bridge crossing Golden Moat / Shichahai
    const drawVerticalStoneBridge = function (x0, x1, yTop, yBot, hasRailPosts, isImperial) {
      const w = x1 - x0;
      const cx = x0 + Math.floor(w * 0.5);
      const yMid = Math.floor((yTop + yBot) * 0.5);

      // Water arch dark reflection beneath bridge span
      ctx.fillStyle = '#1e3540';
      ctx.globalAlpha = 0.36;
      ctx.fillRect(x0 - 2, yTop + 4, w + 8, yBot - yTop - 8);
      ctx.globalAlpha = 1;

      // Stone bridge deck & side arch masonry elevation
      ctx.fillStyle = out;
      ctx.fillRect(x0 - 2, yTop, w + 4, yBot - yTop);
      ctx.fillStyle = isImperial ? marbleLit : marbleMid;
      ctx.fillRect(x0, yTop + 1, w, yBot - yTop - 2);
      // Sunlit left balustrade parapet & shaded right stone face
      ctx.fillStyle = marbleRim;
      ctx.fillRect(x0, yTop + 1, 3, yBot - yTop - 2);
      ctx.fillStyle = marbleDark;
      ctx.fillRect(x1 - 3, yTop + 1, 3, yBot - yTop - 2);

      // Subtle curved bridge deck stepping stones & arch crown shadow
      for (let sy = yTop + 6; sy < yBot - 4; sy += 6) {
        const distC = Math.abs(sy - yMid) / Math.max(1, (yBot - yTop) * 0.5);
        ctx.fillStyle = distC < 0.35 ? marbleRim : '#b8ac9e';
        ctx.fillRect(x0 + 4, sy, w - 8, 1);
      }

      // Carved stone/marble lotus balustrade posts along both bridge sides
      if (hasRailPosts) {
        for (let py = yTop + 4; py < yBot - 2; py += 10) {
          ctx.fillStyle = out;
          ctx.fillRect(x0 - 1, py - 2, 4, 4);
          ctx.fillRect(x1 - 3, py - 2, 4, 4);
          ctx.fillStyle = marbleRim;
          ctx.fillRect(x0, py - 1, 2, 2);
          ctx.fillStyle = marbleMid;
          ctx.fillRect(x1 - 2, py - 1, 2, 2);
        }
      }

      // Humpback arch shadow cutout visible on east side of bridge deck
      fillEllipseInt(ctx, du, x1 + 1, yMid, 4, 11, '#24404d');
      ctx.fillStyle = marbleDark;
      ctx.fillRect(x1 - 1, yMid - 10, 2, 20);
    };

    // 1. Yinding Stone Bridge (银锭桥, x=182..224, y=296..398)
    drawVerticalStoneBridge(186, 220, 296, 398, true, false);
    // Warm traditional bridge lanterns flanking Yinding Bridge
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(184, 344, 3, 4);
    ctx.fillRect(219, 344, 3, 4);

    // 2. Five Parallel Jinshui White Marble Bridges (金水桥, x=420..516, y=312..398)
    const jinshuiSpans = [
      [420, 434, false],
      [438, 452, false],
      [456, 480, true],  // Central wide Imperial Dragon Bridge
      [484, 498, false],
      [502, 516, false]
    ];
    for (let i = 0; i < jinshuiSpans.length; i++) {
      const sp = jinshuiSpans[i];
      drawVerticalStoneBridge(sp[0], sp[1], 312, 398, true, sp[2]);
    }
    // Red imperial carpet accent strip down central Jinshui Bridge
    ctx.fillStyle = '#9c362c';
    ctx.fillRect(465, 314, 6, 82);
    ctx.fillStyle = '#e0b858';
    ctx.fillRect(467, 314, 2, 82);

    // 3. Tonghui Arch Bridge (通惠桥, x=952..996, y=296..398)
    drawVerticalStoneBridge(954, 994, 296, 398, true, false);
    // Modern arched steel-and-amber lamp masts flanking Tonghui Bridge
    for (let py = 314; py <= 380; py += 22) {
      ctx.fillStyle = out;
      ctx.fillRect(952, py - 4, 3, 5);
      ctx.fillRect(993, py - 4, 3, 5);
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(953, py - 4, 2, 2);
      ctx.fillRect(993, py - 4, 2, 2);
    }
  }

  function drawSouthBankArchitecture(ctx, p, du) {
    const out = outCol(p);
    const brickDark = palVal(p, 'hutongBrickDark');
    const brickMid = palVal(p, 'hutongBrickMid');
    const brickLit = palVal(p, 'hutongBrickLit');
    const redDark = palVal(p, 'vermilionDark');
    const redMid = palVal(p, 'vermilionMid');
    const redLit = palVal(p, 'vermilionLit');
    const goldMid = palVal(p, 'imperialGoldMid');
    const goldLit = palVal(p, 'imperialGoldLit');
    const goldRim = palVal(p, 'imperialGoldRim');
    const marbleLit = palVal(p, 'marbleLit');
    const marbleMid = palVal(p, 'marbleMid');

    // 1. Nanluoguxiang Grey-Brick Siheyuan Courtyard Wall (36..176, y=480..522)
    // Leaves central gateway recess clean at x=84..128 behind foregroundProp `siheyuanGate`!
    {
      const sx = 36;
      const sw = 140;
      const topY = 482;
      const baseY = 522;

      // Ground ambient shadow
      ctx.fillStyle = out;
      ctx.globalAlpha = 0.25;
      ctx.fillRect(sx + 1, baseY - 1, sw + 1, 4);
      ctx.globalAlpha = 1;

      // Left & right grey-brick Siheyuan courtyard wing walls + central recessed courtyard wall
      ctx.fillStyle = out;
      ctx.fillRect(sx - 1, topY, sw + 2, baseY - topY);
      ctx.fillStyle = brickMid;
      ctx.fillRect(sx, topY + 6, 48, baseY - topY - 7);   // west wing wall
      ctx.fillRect(sx + 92, topY + 6, 48, baseY - topY - 7); // east wing wall
      ctx.fillStyle = brickDark;
      ctx.fillRect(sx + 48, topY + 8, 44, baseY - topY - 9); // recessed gate courtyard behind siheyuanGate
      // Sunlit upper-left grey-brick highlight & stone plinth base
      ctx.fillStyle = brickLit;
      ctx.fillRect(sx, topY + 6, 20, baseY - topY - 11);
      ctx.fillStyle = '#9e978d';
      ctx.fillRect(sx, baseY - 6, sw, 5);
      // Brick courses & carved courtyard lattice window slits
      ctx.fillStyle = brickDark;
      for (let by = topY + 10; by < baseY - 8; by += 4) {
        ctx.fillRect(sx + 2, by, 44, 1);
        ctx.fillRect(sx + 94, by, 44, 1);
      }
      ctx.fillStyle = '#241c18';
      ctx.fillRect(sx + 12, topY + 14, 12, 10);
      ctx.fillRect(sx + 114, topY + 14, 12, 10);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(sx + 14, topY + 16, 8, 6);
      ctx.fillRect(sx + 116, topY + 16, 8, 6);

      // Traditional grey-slate barrel-tile courtyard roof coping along wing walls
      fillPolyInt(ctx, du, [[sx - 2, topY + 8], [sx + 4, topY], [sx + 48, topY], [sx + 50, topY + 8]], out);
      fillPolyInt(ctx, du, [[sx - 1, topY + 7], [sx + 5, topY + 1], [sx + 47, topY + 1], [sx + 49, topY + 7]], '#3a3e47');
      fillPolyInt(ctx, du, [[sx + 90, topY + 8], [sx + 92, topY], [sx + sw - 4, topY], [sx + sw + 2, topY + 8]], out);
      fillPolyInt(ctx, du, [[sx + 91, topY + 7], [sx + 93, topY + 1], [sx + sw - 5, topY + 1], [sx + sw + 1, topY + 7]], '#3a3e47');
      ctx.fillStyle = '#7b808c';
      ctx.fillRect(sx + 5, topY + 1, 42, 2);
      ctx.fillRect(sx + 93, topY + 1, 42, 2);
    }

    // 2. Grounded Courtyard Plinths strictly inside the remaining 9 collider footprints
    // Peking Duck Shop plinth (216, 486, 78, 36) — keeps (278, 486) chimney clear!
    ctx.fillStyle = out;
    ctx.fillRect(215, 514, 80, 9);
    ctx.fillStyle = marbleMid;
    ctx.fillRect(216, 515, 78, 7);
    ctx.fillStyle = marbleLit;
    ctx.fillRect(216, 515, 78, 2);

    // Hutong Tea Stall stone pad (112, 610, 56, 30)
    ctx.fillStyle = out;
    ctx.fillRect(111, 610, 58, 31);
    ctx.fillStyle = '#757880';
    ctx.fillRect(112, 611, 56, 29);
    ctx.fillStyle = '#9aa0a8';
    ctx.fillRect(112, 611, 56, 2);

    // Peking Opera Pavilion raised red-lacquer terrace (658, 614, 64, 32)
    ctx.fillStyle = out;
    ctx.fillRect(656, 614, 68, 33);
    ctx.fillStyle = redMid;
    ctx.fillRect(657, 615, 66, 25);
    ctx.fillStyle = marbleLit;
    ctx.fillRect(657, 640, 66, 6);

    // Sanlitun Glass Box plinth (886, 490, 74, 36) & 24H pad (1178, 500, 42, 28)
    ctx.fillStyle = out;
    ctx.fillRect(885, 518, 76, 9);
    ctx.fillStyle = '#7c828c';
    ctx.fillRect(886, 519, 74, 7);
    ctx.fillStyle = out;
    ctx.fillRect(1177, 522, 44, 7);
    ctx.fillStyle = '#8b9099';
    ctx.fillRect(1178, 523, 42, 5);

    // Gui Street Hotpot (988, 610, 58, 30) & Zhajiang (1118, 610, 54, 30) timber plinths
    ctx.fillStyle = out;
    ctx.fillRect(987, 634, 60, 7);
    ctx.fillRect(1117, 634, 56, 7);
    ctx.fillStyle = '#7d563c';
    ctx.fillRect(988, 635, 58, 5);
    ctx.fillRect(1118, 635, 54, 5);

    // 3. Qianmen Historical Shopfront #1: TONGRENTANG (同仁堂, x=374..442, y=474..522)
    {
      const x = 374;
      const w = 68;
      const baseY = 521;
      const wallY = 491;

      ctx.fillStyle = out;
      ctx.fillRect(x - 1, wallY, w + 2, baseY - wallY + 1);
      ctx.fillStyle = brickLit;
      ctx.fillRect(x, wallY + 1, 44, baseY - wallY - 5);
      ctx.fillStyle = brickDark;
      ctx.fillRect(x + 44, wallY + 1, w - 44, baseY - wallY - 5);
      // Crimson-lacquered apothecary portico pillars & glowing medicine hall doors
      ctx.fillStyle = '#241512';
      ctx.fillRect(x + 6, wallY + 7, w - 12, 18);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(x + 8, wallY + 9, w - 16, 15);
      ctx.fillStyle = '#8c4c28';
      ctx.fillRect(x + 12, wallY + 10, 12, 12); // apothecary herb cabinet silhouette
      ctx.fillStyle = redMid;
      for (let px = x + 4; px <= x + w - 6; px += 14) {
        ctx.fillRect(px, wallY + 5, 2, 21);
      }
      // Stone steps
      ctx.fillStyle = marbleLit;
      ctx.fillRect(x + 2, baseY - 4, w - 4, 4);
      // Upturned green-gold glazed heritage pharmacy roof (y=476..492)
      fillPolyInt(ctx, du, [[x - 3, wallY + 2], [x + 8, 476], [x + w - 8, 476], [x + w + 3, wallY + 2]], out);
      fillPolyInt(ctx, du, [[x - 1, wallY + 1], [x + 9, 477], [x + 34, 477], [x + 34, wallY + 1]], '#356b58');
      fillPolyInt(ctx, du, [[x + 34, wallY + 1], [x + 34, 477], [x + w - 9, 477], [x + w + 1, wallY + 1]], '#1f4237');
      ctx.fillStyle = goldRim;
      ctx.fillRect(x + 9, 476, w - 18, 2);
    }

    // 4. Qianmen Historical Shopfront #2: LAOSHE TEA (老舍茶馆, x=556..648, y=474..522)
    {
      const x = 556;
      const w = 92;
      const baseY = 521;
      const wallY = 489;

      ctx.fillStyle = out;
      ctx.fillRect(x - 1, wallY, w + 2, baseY - wallY + 1);
      ctx.fillStyle = redLit;
      ctx.fillRect(x, wallY + 1, 56, baseY - wallY - 5);
      ctx.fillStyle = redDark;
      ctx.fillRect(x + 56, wallY + 1, w - 56, baseY - wallY - 5);

      // 2F Wooden carved balcony railing & warm glowing teahouse paper windows
      ctx.fillStyle = '#fae09e';
      for (let wx = x + 6; wx <= x + w - 14; wx += 11) {
        ctx.fillRect(wx, wallY + 4, 7, 7);
        ctx.fillRect(wx, wallY + 15, 7, 10);
      }
      ctx.fillStyle = '#5c2e1c';
      ctx.fillRect(x + 2, wallY + 12, w - 4, 3);
      ctx.fillStyle = goldRim;
      for (let rx = x + 4; rx < x + w - 4; rx += 5) ctx.fillRect(rx, wallY + 12, 2, 2);
      // Granite entrance terrace
      ctx.fillStyle = marbleLit;
      ctx.fillRect(x + 2, baseY - 4, w - 4, 4);

      // Sweeping dark-slate & gold imperial eaves roof (y=474..490)
      fillPolyInt(ctx, du, [[x - 3, wallY + 2], [x + 10, 474], [x + w - 10, 474], [x + w + 3, wallY + 2]], out);
      fillPolyInt(ctx, du, [[x - 1, wallY + 1], [x + 11, 475], [x + 46, 475], [x + 46, wallY + 1]], '#354959');
      fillPolyInt(ctx, du, [[x + 46, wallY + 1], [x + 46, 475], [x + w - 11, 475], [x + w + 1, wallY + 1]], '#1f2c36');
      ctx.fillStyle = goldMid;
      ctx.fillRect(x + 11, 474, w - 22, 2);
    }

    // 5. Gui Street Red-Timber Culinary Courtyard Facade (簋街, x=850..966, y=592..638)
    {
      const x = 850;
      const w = 116;
      const baseY = 637;
      const wallY = 606;

      ctx.fillStyle = out;
      ctx.fillRect(x - 1, wallY, w + 2, baseY - wallY + 1);
      ctx.fillStyle = redMid;
      ctx.fillRect(x, wallY + 1, 74, baseY - wallY - 5);
      ctx.fillStyle = redDark;
      ctx.fillRect(x + 74, wallY + 1, w - 74, baseY - wallY - 5);

      // Warm glowing restaurant windows & intricate Chinese wooden lattice fretwork
      ctx.fillStyle = '#241410';
      ctx.fillRect(x + 6, wallY + 5, w - 12, 21);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(x + 8, wallY + 7, w - 16, 17);
      // Warm interior diner silhouettes & pendant lights
      ctx.fillStyle = '#fff8de';
      for (let lx = x + 14; lx < x + w - 14; lx += 18) {
        ctx.fillRect(lx, wallY + 8, 3, 2);
      }
      ctx.fillStyle = '#8c3b28';
      for (let dx = x + 12; dx < x + w - 16; dx += 18) {
        ctx.fillRect(dx, wallY + 16, 7, 7);
      }
      // Carved red-timber columns, lattice mullion bars & horizontal transom
      ctx.fillStyle = '#472219';
      ctx.fillRect(x + 8, wallY + 13, w - 16, 1);
      for (let mx = x + 13; mx < x + w - 10; mx += 9) {
        ctx.fillRect(mx, wallY + 7, 1, 17);
      }
      ctx.fillStyle = redLit;
      for (let px = x + 4; px <= x + w - 6; px += 18) {
        ctx.fillRect(px, wallY + 3, 3, 25);
      }
      // Stone step base
      ctx.fillStyle = marbleMid;
      ctx.fillRect(x + 1, baseY - 4, w - 2, 4);

      // Dark grey-tile sweeping roof with upturned golden ridge ends (y=592..608)
      fillPolyInt(ctx, du, [[x - 3, wallY + 2], [x + 10, 592], [x + w - 10, 592], [x + w + 3, wallY + 2]], out);
      fillPolyInt(ctx, du, [[x - 1, wallY + 1], [x + 11, 593], [x + 58, 593], [x + 58, wallY + 1]], '#424752');
      fillPolyInt(ctx, du, [[x + 58, wallY + 1], [x + 58, 593], [x + w - 11, 593], [x + w + 1, wallY + 1]], '#2a2d36');
      ctx.fillStyle = goldLit;
      ctx.fillRect(x + 11, 592, w - 22, 2);
    }
  }

  // Reusable Chang'an Golden Ginkgo & Maple Promenade Boulevard helper (invoked in Pass 2 & Pass 3!)
  function drawChanganGinkgoBoulevard(ctx, mask, p, foliage) {
    if (!ctx || !foliage) return;
    const out = outCol(p);
    const curbBlockedTags = ['water', 'road', 'building', 'bridge'];
    const changanGinkgos = [
      { x: 34,   y: 438, r: 8, kind: 'ginkgo' },
      { x: 96,   y: 438, r: 9, kind: 'ginkgo' },
      { x: 148,  y: 438, r: 8, kind: 'maple' },
      { x: 252,  y: 438, r: 9, kind: 'ginkgo' },
      { x: 306,  y: 438, r: 8, kind: 'ginkgo' },
      { x: 360,  y: 438, r: 9, kind: 'maple' },
      { x: 404,  y: 438, r: 8, kind: 'ginkgo' },
      { x: 530,  y: 438, r: 8, kind: 'ginkgo' },
      { x: 598,  y: 438, r: 9, kind: 'maple' },
      { x: 636,  y: 438, r: 8, kind: 'ginkgo' },
      { x: 722,  y: 438, r: 9, kind: 'ginkgo' },
      { x: 774,  y: 438, r: 8, kind: 'maple' },
      { x: 832,  y: 438, r: 9, kind: 'ginkgo' },
      { x: 886,  y: 438, r: 8, kind: 'ginkgo' },
      { x: 932,  y: 438, r: 8, kind: 'maple' },
      { x: 1014, y: 438, r: 9, kind: 'ginkgo' },
      { x: 1076, y: 438, r: 8, kind: 'ginkgo' },
      { x: 1136, y: 438, r: 9, kind: 'maple' },
      { x: 1204, y: 438, r: 8, kind: 'ginkgo' },
      { x: 1248, y: 438, r: 9, kind: 'ginkgo' }
    ];
    for (let i = 0; i < changanGinkgos.length; i++) {
      const gt = changanGinkgos[i];
      if (mask && mask.isBlocked(gt.x, gt.y, curbBlockedTags)) continue;
      // Recessed granite curb planter pit
      ctx.fillStyle = out;
      ctx.fillRect(gt.x - 5, gt.y + 1, 10, 4);
      ctx.fillStyle = '#5c4b3b';
      ctx.fillRect(gt.x - 4, gt.y + 2, 8, 2);
      const seed = 900 + i * 19;
      if (gt.kind === 'maple' && foliage.drawMapleTree) {
        foliage.drawMapleTree(ctx, gt.x, gt.y - 2, gt.r, seed, p, 'mapleRed');
      } else if (foliage.drawGinkgoTree) {
        foliage.drawGinkgoTree(ctx, gt.x, gt.y - 2, gt.r, seed, p, 'ginkgoYellow');
      }
    }
  }

  function drawBeijingAutumnFoliage(ctx, mask, cfg, k) {
    const p = getPal(cfg);
    const mu = k.MathUtils;
    const foliage = k.FoliageKit;
    if (!foliage) return;

    const blockedTags = ['water', 'road', 'plaza', 'building', 'bridge'];
    const trees = [];

    function pushTree(cx, cy, r, kind, variant, skipMask) {
      const ix = Math.round(cx);
      const iy = Math.round(cy);
      if (!skipMask && mask && mask.isBlocked(ix, iy, blockedTags)) return;
      trees.push({ x: ix, y: iy, r: r, kind: kind, variant: variant });
    }

    // 1. Yanshan & Western Hills autumn forest (carefully clearing Great Wall watchtowers & Jingshan Pavilion!)
    const hillBands = [
      { rx: 6,   ry: 148, rw: 50,  rh: 46, count: 8 },
      { rx: 90,  ry: 132, rw: 76,  rh: 56, count: 10 },
      { rx: 204, ry: 126, rw: 120, rh: 62, count: 16 },
      { rx: 358, ry: 144, rw: 66,  rh: 52, count: 8 },
      { rx: 504, ry: 162, rw: 60,  rh: 38, count: 7 }
    ];
    const hillKinds = ['ginkgo', 'maple', 'pine', 'conifer', 'ginkgo', 'maple'];
    for (let z = 0; z < hillBands.length; z++) {
      const hb = hillBands[z];
      for (let i = 0; i < hb.count; i++) {
        const tx = Math.round(hb.rx + mu.hash2D(i * 5 + z * 23, hb.rx) * hb.rw);
        const ty = Math.round(hb.ry + mu.hash2D(i * 11 + z * 19, hb.ry) * hb.rh);
        if (tx > 58 && tx < 90 && ty < 142) continue;
        if (tx > 164 && tx < 204 && ty < 134) continue;
        if (tx > 324 && tx < 360 && ty < 150) continue;
        if (tx > 438 && tx < 498 && ty < 172) continue;
        const rad = 7 + Math.floor(mu.hash2D(i * 7 + z, tx) * 4);
        const kind = hillKinds[(i + z) % hillKinds.length];
        pushTree(tx, ty, rad, kind, kind === 'maple' ? 'mapleRed' : 'ginkgoYellow', false);
      }
    }

    // 2. Beihai Qionghua Island, Houhai Lake Shores, Forbidden City Garden & Jingshan Slopes
    const northParkTrees = [
      // Houhai shores & courtyard gardens (clear of Yinding Bridge 182..224 & courtyard houses)
      { x: 10,  y: 266, r: 8, kind: 'ginkgo' },
      { x: 34,  y: 256, r: 7, kind: 'maple' },
      { x: 84,  y: 252, r: 7, kind: 'ginkgo' },
      { x: 114, y: 260, r: 8, kind: 'pine' },
      { x: 124, y: 232, r: 8, kind: 'maple' },
      { x: 138, y: 214, r: 7, kind: 'pine' },
      { x: 192, y: 214, r: 7, kind: 'pine' },
      { x: 204, y: 236, r: 8, kind: 'ginkgo' },
      { x: 226, y: 262, r: 8, kind: 'maple' },
      { x: 274, y: 234, r: 9, kind: 'ginkgo' },
      { x: 288, y: 254, r: 8, kind: 'pine' },
      // Forbidden City rear imperial garden pines/ginkgos flanking Hall of Supreme Harmony
      { x: 304, y: 222, r: 8, kind: 'pine', skip: true },
      { x: 356, y: 218, r: 8, kind: 'ginkgo', skip: true },
      { x: 388, y: 218, r: 7, kind: 'maple', skip: true },
      { x: 548, y: 218, r: 7, kind: 'maple', skip: true },
      { x: 582, y: 218, r: 8, kind: 'ginkgo', skip: true },
      { x: 632, y: 222, r: 8, kind: 'pine', skip: true },
      // Jingshan slopes flanking Wanchun Pavilion (468, 148)
      { x: 406, y: 192, r: 8, kind: 'pine' },
      { x: 424, y: 178, r: 8, kind: 'maple' },
      { x: 438, y: 164, r: 7, kind: 'ginkgo' },
      { x: 498, y: 164, r: 7, kind: 'ginkgo' },
      { x: 512, y: 178, r: 8, kind: 'maple' },
      { x: 530, y: 192, r: 8, kind: 'pine' },
      // Olympic Park & Temple of Heaven imperial cypress & ginkgo park (clear of Altar 798..886)
      { x: 662, y: 244, r: 8, kind: 'ginkgo' },
      { x: 682, y: 234, r: 7, kind: 'pine', skip: true },
      { x: 782, y: 232, r: 7, kind: 'maple', skip: true },
      { x: 774, y: 274, r: 8, kind: 'cypress' },
      { x: 786, y: 256, r: 8, kind: 'pine' },
      { x: 794, y: 286, r: 7, kind: 'ginkgo' },
      { x: 892, y: 262, r: 8, kind: 'pine' },
      { x: 902, y: 284, r: 8, kind: 'cypress' }
    ];
    for (let i = 0; i < northParkTrees.length; i++) {
      const nt = northParkTrees[i];
      pushTree(nt.x, nt.y, nt.r, nt.kind, nt.kind === 'maple' ? 'mapleRed' : 'ginkgoYellow', !!nt.skip);
    }

    // 3. Siheyuan Interior Courtyard Trees (behind wall 36..176, y=482..486) & Outer Park Framing Borders
    const courtyardAndBorder = [
      // Inside Siheyuan courtyard collider (36..176)
      { x: 58,   y: 484, r: 8, kind: 'ginkgo', skip: true },
      { x: 152,  y: 484, r: 8, kind: 'maple',  skip: true },
      // West border (x=0..16, outside Nanluoguxiang walkableZone 18..365)
      { x: 9,    y: 498, r: 9,  kind: 'ginkgo' },
      { x: 10,   y: 560, r: 10, kind: 'maple' },
      { x: 9,    y: 626, r: 9,  kind: 'pine' },
      { x: 10,   y: 688, r: 10, kind: 'ginkgo' },
      // East border (x=1262..1278, outside Sanlitun/Gui St walkableZone 825..1260)
      { x: 1270, y: 500, r: 9,  kind: 'maple' },
      { x: 1270, y: 564, r: 10, kind: 'ginkgo' },
      { x: 1269, y: 630, r: 9,  kind: 'pine' },
      { x: 1270, y: 690, r: 10, kind: 'maple' }
    ];
    for (let i = 0; i < courtyardAndBorder.length; i++) {
      const ct = courtyardAndBorder[i];
      pushTree(ct.x, ct.y, ct.r, ct.kind, ct.kind === 'maple' ? 'mapleRed' : 'ginkgoYellow', !!ct.skip);
    }

    // Painter's Y-sort and dispatch across diverse species
    trees.sort(function (a, b) { return a.y - b.y; });
    for (let i = 0; i < trees.length; i++) {
      const tr = trees[i];
      const seed = 500 + i * 17;
      if (tr.kind === 'ginkgo' && foliage.drawGinkgoTree) {
        foliage.drawGinkgoTree(ctx, tr.x, tr.y, tr.r, seed, p, 'ginkgoYellow');
      } else if (tr.kind === 'maple' && foliage.drawMapleTree) {
        foliage.drawMapleTree(ctx, tr.x, tr.y, tr.r, seed, p, 'mapleRed');
      } else if (tr.kind === 'pine' && foliage.drawPine) {
        foliage.drawPine(ctx, tr.x, tr.y, tr.r, seed, p);
      } else if (tr.kind === 'cypress' && foliage.drawCypress) {
        foliage.drawCypress(ctx, tr.x, tr.y, tr.r, seed, p, 'green');
      } else if (tr.kind === 'conifer' && foliage.drawConifer) {
        foliage.drawConifer(ctx, tr.x, tr.y, tr.r, seed, p);
      } else if (foliage.drawBroadleaf) {
        foliage.drawBroadleaf(ctx, tr.x, tr.y, tr.r, seed, p, tr.variant || 'autumn');
      }
    }

    // Render Chang'an Golden Ginkgo Boulevard in Pass 2 too (and re-render after Pass 3 paving!)
    drawChanganGinkgoBoulevard(ctx, mask, p, foliage);

    // Bottom autumn foliage shrubs along y=711..718 (filtered via RegionMask)
    if (typeof foliage.scatterCluster === 'function') {
      const vergeOpts = {
        densityScale: 0.9,
        minRadius: 6,
        maxRadius: 9,
        speciesMix: ['autumn', 'olive', 'pine'],
        palette: p,
        blockedTags: blockedTags
      };
      foliage.scatterCluster(ctx, 20,  711, 330, 7, 9,  vergeOpts, mask);
      foliage.scatterCluster(ctx, 380, 711, 430, 7, 11, vergeOpts, mask);
      foliage.scatterCluster(ctx, 840, 711, 410, 7, 10, vergeOpts, mask);
    }
  }

  // ==========================================================================
  // PASS 3: Balustrades, 9-Globe Hwadeng Lamps, Paving, Tracks, Signs & Reflections
  // ==========================================================================
  function drawWaterReflections(ctx, sky) {
    if (!sky || typeof sky.drawWaterReflection !== 'function') return;

    // Beihai White Dagoba & Qionghua Island reflection
    sky.drawWaterReflection(ctx, 144, 300, 38, 42, '#f5ebd6', 0.22, 164);

    // Forbidden City Corner Towers & Tiananmen Rostrum reflections (flanking Jinshui Bridges)
    sky.drawWaterReflection(ctx, 286, 300, 26, 34, '#e39b4e', 0.20, 298);
    sky.drawWaterReflection(ctx, 394, 300, 24, 32, '#d95843', 0.18, 412);
    sky.drawWaterReflection(ctx, 518, 300, 24, 32, '#d95843', 0.18, 524);
    sky.drawWaterReflection(ctx, 626, 300, 26, 34, '#e39b4e', 0.20, 638);

    // Temple of Heaven cobalt-blue dome reflection
    sky.drawWaterReflection(ctx, 822, 300, 40, 44, '#5e9be0', 0.22, 842);

    // Guomao CBD reflections: China World III, China Zun & CCTV Loop
    sky.drawWaterReflection(ctx, 926, 300, 28, 54, '#8cc2cc', 0.22, 942);
    sky.drawWaterReflection(ctx, 1002, 300, 30, 76, '#ffe09c', 0.26, 1017);
    sky.drawWaterReflection(ctx, 1094, 300, 40, 56, '#94cad4', 0.22, 1114);
  }

  function drawDistrictPavingAndTracks(ctx, p, terrain) {
    const out = outCol(p);

    // 1. Golden Ginkgo Chang'an Promenade Stone Flagstones (y=402..442)
    terrain.drawPavedPlaza(ctx, PROMENADE_POLY, {
      baseCol: palVal(p, 'promenadeTileA'),
      tileB: palVal(p, 'promenadeTileB'),
      tileC: palVal(p, 'promenadeTileC'),
      stepX: 22,
      stepY: 12,
      style: 'orthogonal',
      gridCol: palVal(p, 'promenadeGrid')
    });
    // Restore green curb tree-pit belt along y=436..442 (excluding bridge/crosswalk passages)
    ctx.fillStyle = '#998874';
    ctx.fillRect(0, 436, 1280, 6);
    ctx.fillStyle = '#5c6b3a';
    ctx.fillRect(0, 438, 1280, 4);
    const bridgeClear = [[178, 48], [416, 104], [666, 28], [950, 48]];
    for (let i = 0; i < bridgeClear.length; i++) {
      ctx.fillStyle = palVal(p, 'promenadeTileA');
      ctx.fillRect(bridgeClear[i][0], 436, bridgeClear[i][1], 6);
    }

    // 2. Nanluoguxiang Hutong Grey-Brick Flagstones (18..365, y=474..708) — excludes Siheyuan, Duck & Tea pads!
    ctx.save();
    ctx.beginPath();
    ctx.rect(18, 474, 347, 234);
    ctx.rect(35, 480, 142, 43);  // Siheyuan courtyard wall
    ctx.rect(215, 514, 80, 9);   // Peking Duck plinth
    ctx.rect(111, 610, 58, 31);  // Hutong Tea pad
    ctx.clip('evenodd');
    terrain.drawPavedPlaza(ctx, NANLUO_HUTONG_POLY, {
      baseCol: palVal(p, 'hutongFlag'),
      tileB: palVal(p, 'hutongFlagAlt'),
      tileC: palVal(p, 'hutongFlagLit'),
      stepX: 16,
      stepY: 10,
      style: 'cobble',
      cobbleW: 12,
      cobbleH: 7,
      gridCol: palVal(p, 'hutongGrid'),
      onClipped: function (g) {
        // Textured staggered Beijing slate-stone alley flagstones (replaces flat grey bar 178..212)
        const laneX = 178;
        const laneW = 34;
        g.fillStyle = '#6e727a';
        g.fillRect(laneX, 474, laneW, 234);
        for (let row = 0; row < 24; row++) {
          const sy = 474 + row * 10;
          const off = (row & 1) === 0 ? 0 : 5;
          for (let sx = laneX + 1; sx < laneX + laneW - 2; sx += 11) {
            const tileW = Math.min(10, laneX + laneW - 1 - sx);
            g.fillStyle = ((row + sx) & 1) === 0 ? '#7e838c' : '#737882';
            g.fillRect(sx, sy, tileW, 9);
            g.fillStyle = '#9297a1';
            g.fillRect(sx, sy, tileW, 1);
            g.fillStyle = '#4f535c';
            g.fillRect(sx + tileW - 1, sy, 1, 9);
          }
          g.fillStyle = '#4f535c';
          g.fillRect(laneX, sy + 9, laneW, 1);
          void off;
        }
        // Granite curb rails & cast-iron Hutong storm drain grates
        g.fillStyle = '#474a52';
        g.fillRect(178, 474, 1, 234);
        g.fillRect(211, 474, 1, 234);
        for (let dy = 496; dy < 690; dy += 44) {
          g.fillStyle = '#383b42';
          g.fillRect(181, dy, 5, 5);
          g.fillRect(204, dy + 16, 5, 5);
          g.fillStyle = '#8b9099';
          g.fillRect(182, dy + 1, 1, 3);
          g.fillRect(184, dy + 1, 1, 3);
        }
        // Subtle carved stone courtyard threshold blocks (上马石) flanking Siheyuan gate
        g.fillStyle = '#cfc5b8';
        g.fillRect(74, 523, 6, 4);
        g.fillRect(132, 523, 6, 4);
      }
    });
    ctx.restore();

    // 3. Qianmen Commercial Axis Imperial Paving & Dangdang Tram Tracks (365..825, y=474..708)
    // Excludes Tongrentang (374..442), Lao She Tea (556..648), and Peking Opera terrace (656..724)
    ctx.save();
    ctx.beginPath();
    ctx.rect(365, 474, 460, 234);
    ctx.rect(373, 474, 70, 48);  // Tongrentang
    ctx.rect(555, 474, 94, 48);  // Lao She Tea
    ctx.rect(656, 614, 68, 33);  // Peking Opera terrace
    ctx.clip('evenodd');
    terrain.drawPavedPlaza(ctx, QIANMEN_AXIS_POLY, {
      baseCol: palVal(p, 'qianmenTileA'),
      tileB: palVal(p, 'qianmenTileB'),
      tileC: palVal(p, 'qianmenTileC'),
      stepX: 20,
      stepY: 14,
      style: 'isometric',
      gridCol: palVal(p, 'qianmenGrid'),
      gridStep: 18,
      onClipped: function (g) {
        // Central white marble Imperial Axis Carpet from Crosswalk 468 down through Paifang
        g.fillStyle = '#cfc5b8';
        g.fillRect(458, 474, 80, 234);
        g.fillStyle = '#ebe2d5';
        g.fillRect(470, 474, 56, 234);
        g.fillStyle = '#9c8a76';
        for (let gy = 478; gy < 708; gy += 16) {
          g.fillRect(470, gy, 56, 1);
        }
        // Subtle red-gold imperial border stripes along axis carpet
        g.fillStyle = '#a83228';
        g.fillRect(468, 474, 2, 234);
        g.fillRect(526, 474, 2, 234);
        // Carved imperial stone compass medallion south of tramway
        g.strokeStyle = '#9c8a76';
        g.lineWidth = 2;
        g.beginPath();
        g.ellipse(498, 592, 20, 10, 0, 0, Math.PI * 2);
        g.stroke();
        g.strokeStyle = '#d9b566';
        g.lineWidth = 1;
        g.beginPath();
        g.ellipse(498, 592, 13, 6, 0, 0, Math.PI * 2);
        g.stroke();
      }
    });
    ctx.restore();

    // Qianmen Dangdang Tram steel tracks along y=548 (x=376..816)
    ctx.fillStyle = '#524b45';
    ctx.fillRect(374, 543, 444, 10);
    // Wooden/granite tramway rail sleepers
    ctx.fillStyle = '#3d352e';
    for (let sx = 378; sx < 814; sx += 8) {
      ctx.fillRect(sx, 544, 3, 8);
    }
    // Dual polished steel rail lines (y=545 & y=550)
    ctx.fillStyle = out;
    ctx.fillRect(376, 545, 440, 2);
    ctx.fillRect(376, 550, 440, 2);
    ctx.fillStyle = '#c9d2d6';
    ctx.fillRect(376, 545, 440, 1);
    ctx.fillRect(376, 550, 440, 1);
    // Tram end bumper stops at x=375 & x=815
    ctx.fillStyle = '#bd4e3a';
    ctx.fillRect(374, 544, 3, 8);
    ctx.fillRect(815, 544, 3, 8);

    // 4. Sanlitun Modern Paving & Gui Street Culinary Yard (825..1260, y=474..708)
    ctx.save();
    ctx.beginPath();
    ctx.rect(825, 474, 435, 92);
    ctx.rect(885, 518, 76, 9);
    ctx.rect(1177, 522, 44, 7);
    ctx.clip('evenodd');
    terrain.drawPavedPlaza(ctx, SANLITUN_POLY, {
      baseCol: palVal(p, 'sanlitunTileA'),
      tileB: palVal(p, 'sanlitunTileB'),
      tileC: palVal(p, 'sanlitunTileC'),
      stepX: 24,
      stepY: 16,
      style: 'orthogonal',
      gridCol: palVal(p, 'sanlitunGrid'),
      onClipped: function (g) {
        // Subtle Taikoo Li granite terrace framing border around central fountain court (990..1046, 496..530)
        g.fillStyle = '#686e78';
        g.fillRect(988, 496, 60, 34);
        g.fillStyle = '#383b42';
        g.fillRect(989, 497, 58, 32);
        g.fillStyle = '#5a5f69';
        g.fillRect(991, 499, 54, 28);
      }
    });
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.rect(825, 568, 435, 140);
    ctx.rect(849, 592, 118, 46); // Gui Street Red-Timber Facade
    ctx.rect(987, 634, 60, 7);   // Hotpot plinth
    ctx.rect(1117, 634, 56, 7);  // Zhajiang plinth
    ctx.clip('evenodd');
    terrain.drawPavedPlaza(ctx, GUI_STREET_POLY, {
      baseCol: palVal(p, 'guiTileA'),
      tileB: palVal(p, 'guiTileB'),
      tileC: palVal(p, 'guiTileC'),
      stepX: 16,
      stepY: 10,
      style: 'cobble',
      cobbleW: 14,
      cobbleH: 8,
      gridCol: palVal(p, 'guiGrid'),
      onClipped: function (g) {
        // Textured patterned terracotta-and-granite Gui Street promenade flagstones (replaces flat brown slab!)
        const ay = 646;
        const ah = 30;
        g.fillStyle = '#73554b';
        g.fillRect(825, ay, 435, ah);
        for (let r = 0; r < 3; r++) {
          const ry = ay + r * 10;
          const stag = (r & 1) === 0 ? 0 : 10;
          for (let rx = 826 + stag; rx < 1258; rx += 20) {
            const bw = Math.min(18, 1258 - rx);
            g.fillStyle = ((r + (rx >> 4)) & 1) === 0 ? '#8c695d' : '#7d5c52';
            g.fillRect(rx, ry + 1, bw, 8);
            g.fillStyle = '#a37e72';
            g.fillRect(rx, ry + 1, bw, 1);
            g.fillStyle = '#593e36';
            g.fillRect(rx + bw, ry, 1, 10);
          }
          g.fillStyle = '#593e36';
          g.fillRect(825, ry + 9, 435, 1);
        }
        // Granite promenade curbs framing central walkway
        g.fillStyle = '#b39e8c';
        g.fillRect(825, ay, 435, 1);
        g.fillRect(825, ay + ah - 1, 435, 1);
      }
    });
    ctx.restore();
  }

  function drawMarbleBalustradeAndHwadengLamps(ctx, p) {
    const out = outCol(p);
    const marbleRim = palVal(p, 'marbleRim');
    const marbleLit = palVal(p, 'marbleLit');
    const marbleMid = palVal(p, 'marbleMid');
    const marbleDark = palVal(p, 'marbleDark');
    const glow = palVal(p, 'lampGlow');

    // 1. Carved White Marble River Balustrade along y=400 (breaking cleanly at the 3 bridge landings)
    const railSegs = [
      [0, 180], [226, 418], [518, 950], [998, 1280]
    ];
    for (let s = 0; s < railSegs.length; s++) {
      const x0 = railSegs[s][0];
      const x1 = railSegs[s][1];
      const w = x1 - x0;

      // Marble rail coping bar at y=396..401
      ctx.fillStyle = out;
      ctx.fillRect(x0, 396, w, 6);
      ctx.fillStyle = marbleRim;
      ctx.fillRect(x0, 397, w, 1);
      ctx.fillStyle = marbleLit;
      ctx.fillRect(x0, 398, w, 2);
      ctx.fillStyle = marbleDark;
      ctx.fillRect(x0, 400, w, 1);

      // Carved balusters & lotus-capped marble pillars every 16px
      for (let bx = x0 + 4; bx < x1 - 4; bx += 16) {
        ctx.fillStyle = out;
        ctx.fillRect(bx - 1, 393, 4, 9);
        ctx.fillStyle = marbleRim;
        ctx.fillRect(bx, 394, 2, 7);
        ctx.fillStyle = marbleMid;
        ctx.fillRect(bx + 1, 396, 1, 5);
        // Intermediate open baluster rail slots
        if (bx + 8 < x1 - 4) {
          ctx.fillStyle = '#5c544d';
          ctx.fillRect(bx + 5, 398, 5, 2);
        }
      }
    }

    // 2. Signature 9-Globe Chang'an Hwadeng Palace Lamps (华灯) along y=406
    for (let i = 0; i < HWADENG_LAMP_XS.length; i++) {
      const ix = HWADENG_LAMP_XS[i];
      const iy = 406;

      // Ground contact shadow
      ctx.fillStyle = out;
      ctx.globalAlpha = 0.24;
      ctx.fillRect(ix - 3, iy + 2, 8, 3);
      ctx.globalAlpha = 1;

      // Ornate lotus plinth & fluted cream-gold column (iy-22..iy+2)
      ctx.fillStyle = out;
      ctx.fillRect(ix - 3, iy - 3, 7, 6);
      ctx.fillRect(ix - 1, iy - 22, 4, 20);
      ctx.fillStyle = '#cfc2ad';
      ctx.fillRect(ix - 2, iy - 2, 5, 4);
      ctx.fillStyle = '#ebe0cc';
      ctx.fillRect(ix, iy - 21, 2, 19);
      ctx.fillStyle = '#e3b664';
      ctx.fillRect(ix - 1, iy - 12, 4, 2); // bronze collar ring

      // Two tiers of scrolled lotus lamp arms (4 lower globes + 4 upper globes + 1 top crown globe = 9 globes!)
      ctx.fillStyle = out;
      ctx.fillRect(ix - 7, iy - 18, 15, 2); // lower arm span
      ctx.fillRect(ix - 5, iy - 23, 11, 2); // upper arm span
      ctx.fillStyle = '#e3b664';
      ctx.fillRect(ix - 6, iy - 18, 13, 1);
      ctx.fillRect(ix - 4, iy - 23, 9, 1);

      // 9 glowing warm imperial lotus globes
      const globes = [
        [ix - 7, iy - 20], [ix - 4, iy - 20], [ix + 3, iy - 20], [ix + 6, iy - 20], // 4 lower
        [ix - 5, iy - 25], [ix - 2, iy - 25], [ix + 1, iy - 25], [ix + 4, iy - 25], // 4 upper
        [ix, iy - 28] // 1 crown apex globe
      ];
      for (let g = 0; g < globes.length; g++) {
        const gx = globes[g][0];
        const gy = globes[g][1];
        ctx.fillStyle = out;
        ctx.fillRect(gx - 1, gy - 1, 3, 3);
        ctx.fillStyle = glow;
        ctx.fillRect(gx, gy, 2, 2);
        ctx.fillStyle = '#fffbe8';
        ctx.fillRect(gx, gy, 1, 1);
      }
    }
  }

  // Helper: Compact 16-bit Courtyard Tree Planter (ginkgo / pomegranate / bamboo)
  function drawStonePlanterTree(ctx, cx, cy, kind, p, foliage) {
    const out = outCol(p);
    ctx.fillStyle = out;
    ctx.fillRect(cx - 8, cy - 3, 16, 6);
    ctx.fillStyle = '#8a8278';
    ctx.fillRect(cx - 7, cy - 2, 14, 4);
    ctx.fillStyle = '#cfc4b4';
    ctx.fillRect(cx - 7, cy - 2, 14, 1);
    ctx.fillStyle = '#47362b';
    ctx.fillRect(cx - 5, cy - 1, 10, 2);
    if (kind === 'ginkgo' && foliage && foliage.drawGinkgoTree) {
      foliage.drawGinkgoTree(ctx, cx, cy - 1, 7, cx * 7 + cy, p, 'ginkgoYellow');
    } else if (kind === 'maple' && foliage && foliage.drawMapleTree) {
      foliage.drawMapleTree(ctx, cx, cy - 1, 7, cx * 7 + cy, p, 'mapleRed');
    } else {
      // Flowering pomegranate / bamboo shrub
      ctx.fillStyle = out;
      ctx.fillRect(cx - 5, cy - 9, 10, 8);
      ctx.fillStyle = '#2c4f28';
      ctx.fillRect(cx - 4, cy - 8, 8, 6);
      ctx.fillStyle = '#5c8a3e';
      ctx.fillRect(cx - 3, cy - 8, 5, 4);
      ctx.fillStyle = '#e6523e';
      ctx.fillRect(cx - 2, cy - 7, 2, 2);
      ctx.fillRect(cx + 1, cy - 6, 2, 2);
    }
  }

  // Helper: Outdoor Table with Red Stools & Striped Patio Umbrella
  function drawOutdoorUmbrellaTable(ctx, cx, cy, umbA, umbB, out, isModern) {
    ctx.fillStyle = out;
    ctx.globalAlpha = 0.26;
    ctx.fillRect(cx - 10, cy + 4, 20, 4);
    ctx.globalAlpha = 1;

    // Stools / chairs flanking table
    const stoolXs = [cx - 14, cx + 10];
    for (let s = 0; s < stoolXs.length; s++) {
      ctx.fillStyle = out;
      ctx.fillRect(stoolXs[s], cy - 1, 4, 5);
      ctx.fillStyle = isModern ? '#454e59' : '#d9382e';
      ctx.fillRect(stoolXs[s] + 1, cy, 2, 2);
      ctx.fillStyle = isModern ? '#8b95a3' : '#f57869';
      ctx.fillRect(stoolXs[s] + 1, cy, 2, 1);
    }

    // Table pedestal & tabletop
    ctx.fillStyle = out;
    ctx.fillRect(cx - 1, cy, 2, 6);
    ctx.fillRect(cx - 9, cy - 3, 18, 5);
    ctx.fillStyle = isModern ? '#cfd6de' : '#c9d2d6';
    ctx.fillRect(cx - 8, cy - 2, 16, 3);
    ctx.fillStyle = '#f2f6f7';
    ctx.fillRect(cx - 7, cy - 2, 14, 1);
    ctx.fillStyle = isModern ? '#4e8a8d' : '#d9483b';
    ctx.fillRect(cx - 4, cy - 2, 3, 2);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(cx + 2, cy - 2, 2, 2);

    // Striped patio umbrella canopy
    ctx.fillStyle = out;
    ctx.fillRect(cx - 1, cy - 13, 2, 11);
    ctx.fillRect(cx - 11, cy - 14, 22, 6);
    ctx.fillRect(cx - 7, cy - 16, 14, 3);
    for (let ux = -10; ux <= 6; ux += 4) {
      ctx.fillStyle = (((ux + 10) >> 2) & 1) === 0 ? umbA : umbB;
      ctx.fillRect(cx + ux, cy - 13, 4, 4);
    }
    ctx.fillStyle = umbA;
    ctx.fillRect(cx - 6, cy - 15, 12, 2);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(cx - 4, cy - 15, 5, 1);
  }

  function drawDistrictMicroHubs(ctx, p, du, foliage) {
    const out = outCol(p);

    // --- 1. Nanluoguxiang Hutong Micro-Stories (clear of all NPCs & paths!) ---
    // A. Vintage Beijing Hutong Rickshaw (黄包车) & Pomegranate Planter at (244, 594)
    {
      const rx = 236;
      const ry = 594;
      ctx.fillStyle = out;
      ctx.globalAlpha = 0.26;
      ctx.fillRect(rx - 2, ry + 5, 22, 3);
      ctx.globalAlpha = 1;
      // Pull shafts & crimson wooden carriage body
      ctx.fillStyle = out;
      ctx.fillRect(rx - 5, ry + 1, 7, 2);
      ctx.fillRect(rx + 2, ry - 7, 14, 10);
      ctx.fillStyle = '#9e261e';
      ctx.fillRect(rx + 3, ry - 6, 12, 7);
      ctx.fillStyle = '#e8b84b';
      ctx.fillRect(rx + 4, ry - 5, 10, 1);
      // Folded canopy hood & spoked wheel
      ctx.fillStyle = '#2c2f36';
      ctx.fillRect(rx + 10, ry - 10, 6, 6);
      fillDiscInt(ctx, du, rx + 7, ry + 3, 4, out);
      fillDiscInt(ctx, du, rx + 7, ry + 3, 3, '#c99e63');
      fillDiscInt(ctx, du, rx + 7, ry + 3, 1, '#1a1310');
      drawStonePlanterTree(ctx, 272, 595, 'pomegranate', p, foliage);
    }

    // B. Candied Hawthorn (冰糖葫芦) Vendor Cart at (232, 692) & Stone Chess Table + Ginkgo Planter at (318, 692)
    {
      const cx = 224;
      const cy = 692;
      ctx.fillStyle = out;
      ctx.fillRect(cx, cy - 8, 18, 10);
      ctx.fillStyle = '#7a4a2c';
      ctx.fillRect(cx + 1, cy - 7, 16, 7);
      ctx.fillStyle = '#1a1310';
      ctx.fillRect(cx + 4, cy - 16, 2, 9); // Tanghulu straw pole
      ctx.fillStyle = '#e63c2e';
      ctx.fillRect(cx + 2, cy - 17, 6, 4); // crimson glazed hawthorn skewers
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(cx + 3, cy - 16, 2, 1);
      fillDiscInt(ctx, du, cx + 14, cy + 2, 3, out);
      fillDiscInt(ctx, du, cx + 14, cy + 2, 2, '#c99e63');

      // Stone Go/Chess Table & Stools + Courtyard Planter at (306..338, 692)
      ctx.fillStyle = out;
      ctx.fillRect(306, 690, 12, 6);
      ctx.fillRect(301, 692, 4, 4);
      ctx.fillRect(319, 692, 4, 4);
      ctx.fillStyle = '#cfc5b8';
      ctx.fillRect(307, 691, 10, 3);
      ctx.fillStyle = '#1a1310';
      ctx.fillRect(310, 691, 4, 2);
      ctx.fillStyle = '#a89f92';
      ctx.fillRect(302, 693, 2, 2);
      ctx.fillRect(320, 693, 2, 2);
      drawStonePlanterTree(ctx, 332, 694, 'ginkgo', p, foliage);
    }

    // C. Tea Lane Carved Stone Tea Table (72, 654) & Birdcage / Courtyard Planter (62, 694)
    {
      const tx = 72;
      const ty = 654;
      ctx.fillStyle = out;
      ctx.fillRect(tx - 7, ty - 2, 14, 6);
      ctx.fillRect(tx - 12, ty, 4, 4);
      ctx.fillRect(tx + 8, ty, 4, 4);
      ctx.fillStyle = '#d6ccbe';
      ctx.fillRect(tx - 6, ty - 1, 12, 3);
      ctx.fillStyle = '#5c3b28';
      ctx.fillRect(tx - 2, ty - 2, 4, 2); // teapot
      ctx.fillStyle = '#a89f92';
      ctx.fillRect(tx - 11, ty + 1, 2, 2);
      ctx.fillRect(tx + 9, ty + 1, 2, 2);
      drawStonePlanterTree(ctx, 64, 694, 'maple', p, foliage);
    }

    // --- 2. Qianmen East Curb Heritage Planters (756..796, y=476..485, clear of NPCs & QIANMEN plaque!) ---
    drawStonePlanterTree(ctx, 756, 481, 'ginkgo', p, foliage);
    drawStonePlanterTree(ctx, 786, 481, 'pomegranate', p, foliage);

    // --- 3. Sanlitun Taikoo Li Reflective Fountain, Sculpture & Cafe Terrace (970..1168, y=476..540) ---
    // A. Taikoo Li Octagonal Reflection Pool & Modern Steel Sculpture at (1018, 514) (clear of shopper2 y=492 & busker 1036,534)
    {
      const fx = 1018;
      const fy = 513;
      fillEllipseInt(ctx, du, fx, fy, 20, 10, out);
      fillEllipseInt(ctx, du, fx, fy, 19, 9, '#b8b2a8');
      fillEllipseInt(ctx, du, fx, fy, 16, 7, '#2d5c6b');
      fillEllipseInt(ctx, du, fx - 2, fy - 1, 12, 5, '#549ca8');
      ctx.fillStyle = '#a8eef2';
      ctx.fillRect(fx - 8, fy - 2, 14, 1);
      ctx.fillRect(fx - 4, fy + 2, 10, 1);
      // Brushed-steel modernist ribbon sculpture & fountain spray
      ctx.fillStyle = out;
      ctx.fillRect(fx - 4, fy - 11, 8, 11);
      ctx.fillStyle = '#d4dce0';
      ctx.fillRect(fx - 3, fy - 10, 2, 9);
      ctx.fillRect(fx + 1, fy - 8, 2, 7);
      ctx.fillStyle = '#fff5d6';
      ctx.fillRect(fx - 3, fy - 10, 6, 2);
    }

    // B. Sleek Raised Taikoo Li Stone Ginkgo Planter Pods at (976, 524) & (1148, 482)
    drawStonePlanterTree(ctx, 976, 524, 'ginkgo', p, foliage);
    drawStonePlanterTree(ctx, 1148, 482, 'maple', p, foliage);

    // C. Sanlitun Outdoor Cafe Parasol Tables at (1134, 518) & (1158, 518)
    drawOutdoorUmbrellaTable(ctx, 1134, 518, '#3d8487', '#f5ebd6', out, true);
    drawOutdoorUmbrellaTable(ctx, 1158, 520, '#d94f3d', '#f5ebd6', out, true);

    // --- 4. Gui Street Outdoor Night-Market Tables, Stools, Beer Crates & Planters ---
    // Clear of npc_gui_stroll1 (932, 688), npc_gui_alley_walk (1076), and npc_gui_stroll2 (1222, 684)
    drawOutdoorUmbrellaTable(ctx, 868, 692, '#d9483b', '#f5e4c3', out, false);
    drawOutdoorUmbrellaTable(ctx, 902, 692, '#e0a33b', '#f5e4c3', out, false);
    drawStonePlanterTree(ctx, 956, 694, 'pomegranate', p, foliage);
    drawOutdoorUmbrellaTable(ctx, 1108, 692, '#3d8487', '#f5e4c3', out, false);
    drawOutdoorUmbrellaTable(ctx, 1168, 692, '#d9483b', '#f5e4c3', out, false);

    // Spice Barrel Rack (1054, 622) & Stacked Yanjing Beer Crates (1096, 622) strictly clear of x=1076!
    ctx.fillStyle = out;
    ctx.fillRect(1049, 616, 12, 16);
    ctx.fillStyle = '#7a4a2c';
    ctx.fillRect(1050, 617, 10, 14);
    ctx.fillStyle = '#d9382e';
    ctx.fillRect(1051, 619, 3, 4);
    ctx.fillRect(1056, 619, 3, 4);

    ctx.fillStyle = out;
    ctx.fillRect(1089, 616, 18, 16);
    ctx.fillStyle = '#387542';
    ctx.fillRect(1090, 617, 16, 7);
    ctx.fillRect(1090, 625, 16, 6);
    ctx.fillStyle = '#87cc82';
    ctx.fillRect(1092, 618, 2, 2);
    ctx.fillRect(1097, 618, 2, 2);
    ctx.fillRect(1102, 618, 2, 2);
  }

  function drawGuiStreetLanternCanopiesAndProps(ctx, p, mask, terrain, arch, k) {
    const out = outCol(p);
    const glow = palVal(p, 'lampGlow');
    const mu = k.MathUtils;

    // 1. Gui Street Draped Red Lantern Support Wire & Pillars (y=593..594, supporting effects.js lanterns at y=595)
    const archPosts = [846, 970, 1082, 1190, 1244];
    for (let i = 0; i < archPosts.length; i++) {
      const px = archPosts[i];
      ctx.fillStyle = out;
      ctx.fillRect(px, 590, 3, 44);
      ctx.fillStyle = '#8c2822';
      ctx.fillRect(px + 1, 591, 1, 42);
    }
    ctx.fillStyle = out;
    ctx.fillRect(846, 593, 399, 1);

    // 2. Vintage streetlamps across Nanluoguxiang, Qianmen & Sanlitun (clear of tram rails y=543..553 & centers)
    const vintageLamps = [
      [24, 536], [344, 536], [344, 676], [24, 676], // Nanluoguxiang corners
      [374, 562], [574, 562], [778, 562], [768, 676], // Qianmen promenade (south of tram tracks!) & square
      [848, 536], [1052, 536], [1238, 536], [1238, 676] // Sanlitun & Gui Street
    ];
    for (let i = 0; i < vintageLamps.length; i++) {
      arch.drawStreetlampPost(ctx, vintageLamps[i][0], vintageLamps[i][1], {
        style: 'vintage', outline: out, lampGlow: glow
      });
    }

    // 3. Traditional Stone Lanterns flanking Siheyuan, Qianmen & Peking Opera
    const stoneLanterns = [
      [34, 526], [178, 526],
      [444, 518], [552, 518],
      [648, 642], [730, 642]
    ];
    for (let i = 0; i < stoneLanterns.length; i++) {
      arch.drawStreetlampPost(ctx, stoneLanterns[i][0], stoneLanterns[i][1], {
        style: 'stoneLantern', outline: out, lampGlow: glow,
        stoneDark: '#6e6862', stoneLight: '#d1c7ba'
      });
    }

    // 4. Isometric Slatted Benches (tucked cleanly between Hwadeng lamps & clear of streetlamps)
    const benches = [
      [110, 408], [322, 408], [586, 408], [826, 408], [1096, 408],
      [26, 616], [258, 682], [588, 680], [848, 540]
    ];
    for (let i = 0; i < benches.length; i++) {
      arch.drawBench(ctx, benches[i][0], benches[i][1], out);
    }

    // 5. TerrainKit.scatterGroundDetails strictly masked via RegionMask
    if (terrain && typeof terrain.scatterGroundDetails === 'function') {
      terrain.scatterGroundDetails(ctx, { x: 4, y: 474, w: 1272, h: 242 }, 120, {
        outline: out,
        boulderDark: '#736b63',
        boulderLight: '#a69c90',
        mossCol: '#5b783c',
        grassLight: '#859c4a',
        grassDark: '#364d26',
        boulderEvery: 12,
        blockedTags: ['water', 'road', 'plaza', 'building', 'bridge'],
        seed: 409
      }, mask);
    }

    // 6. Clipped Scatter of Fallen Golden Ginkgo Petals & Crimson Maple Leaves
    const petalCols = ['#ffd25c', '#f2aa38', '#e67e28', '#ffe38a'];
    for (let i = 0; i < 180; i++) {
      const gx = 10 + Math.floor(mu.hash2D(i * 13 + 7, 811) * 1260);
      const gy = 404 + Math.floor(mu.hash2D(i * 19 + 3, 907) * 308);
      if (mask && mask.isBlocked(gx, gy, ['water', 'road', 'building', 'bridge'])) continue;
      // Scatter petals along Chang'an Promenade curb edge (y=404..441) and district border margins
      const inGinkgoBelt = gy >= 404 && gy <= 442;
      const inDistrictMargin = gy >= 476 && (gy <= 496 || gy >= 686 || gx <= 34 || gx >= 1244);
      if (!inGinkgoBelt && !inDistrictMargin) continue;
      ctx.fillStyle = petalCols[i & 3];
      ctx.fillRect(gx, gy, (i & 1) === 0 ? 2 : 1, 1);
    }
  }

  function drawBeijingSignage(ctx, p, kits) {
    const pf = (kits && kits.PixelFont) || PixelCity.PixelFont || null;
    const arch = (kits && kits.ArchKit) || PixelCity.ArchKit || null;
    const out = outCol(p);

    // 1. Imperial Axis & Northern Monuments (10 signs)
    drawSignPlaque(ctx, pf, arch, 'BEIJING', 468, 300, {
      frame: out, bg: '#2b1214', trim: '#ffd86b', textCol: '#fff8de', usePixelFont: true, padX: 3, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'GREAT WALL', 182, 123, {
      frame: out, bg: '#1e1b18', trim: '#dfd0b8', textCol: '#fff8de', padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'BEIHAI', 164, 286, {
      frame: out, bg: '#162629', trim: '#7ec8cf', textCol: '#fff8de', padX: 2, posts: true, postH: 4
    });
    drawSignPlaque(ctx, pf, arch, 'JINGSHAN', 468, 158, {
      frame: out, bg: '#261812', trim: '#f5c449', textCol: '#ffe8a8', padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'TIANANMEN', 468, 250, {
      frame: out, bg: '#2e1212', trim: '#f5c449', textCol: '#ffe68a', padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'BIRDS NEST', 736, 224, {
      frame: out, bg: '#1a2026', trim: '#c4ccd4', textCol: '#fff8de', padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'OLYMPIC', 804, 206, {
      frame: out, bg: '#18242b', trim: '#78d4cf', textCol: '#fff8de', padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'TEMPLE HEAVEN', 842, 279, {
      frame: out, bg: '#162238', trim: '#4d88c7', textCol: '#fff8de', padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'CHINA ZUN', 1017, 246, {
      frame: out, bg: '#16222b', trim: '#ffe08f', textCol: '#fff8de', padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'CCTV', 1114, 248, {
      frame: out, bg: '#1a2028', trim: '#8cc4c8', textCol: '#fff8de', padX: 3, bottomTrim: true
    });

    // 2. Promenade & Nanluoguxiang Hutong (4 signs)
    drawSignPlaque(ctx, pf, arch, 'SHICHAHAI', 248, 403, {
      frame: out, bg: '#162629', trim: '#7ec8cf', textCol: '#fff8de', padX: 2, posts: true, postH: 4
    });
    drawSignPlaque(ctx, pf, arch, 'HUTONG', 156, 474, {
      frame: out, bg: '#202226', trim: '#cfc5b8', textCol: '#fff8de', usePixelFont: true, padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'PEKING DUCK', 255, 471, {
      frame: out, bg: '#2b1214', trim: '#e07a5f', textCol: '#ffe68a', padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'HUTONG TEA', 140, 591, {
      frame: out, bg: '#1c241d', trim: '#8da352', textCol: '#fff8de', padX: 2, bottomTrim: true
    });

    // 3. Qianmen Commercial Axis (5 signs)
    drawSignPlaque(ctx, pf, arch, 'QIANMEN', 716, 471, {
      frame: out, bg: '#2b1214', trim: '#f5c449', textCol: '#ffe68a', usePixelFont: true, padX: 2, bottomTrim: true, posts: true, postH: 3
    });
    drawSignPlaque(ctx, pf, arch, 'TRAM', 416, 535, {
      frame: out, bg: '#1c2226', trim: '#d9483b', textCol: '#fff8de', padX: 2, posts: true, postH: 5
    });
    drawSignPlaque(ctx, pf, arch, 'TONGRENTANG', 408, 474, {
      frame: out, bg: '#182b24', trim: '#f5c449', textCol: '#ffe8a8', padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'LAOSHE TEA', 602, 474, {
      frame: out, bg: '#2b1214', trim: '#f5c449', textCol: '#fff8de', padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'PEKING OPERA', 690, 577, {
      frame: out, bg: '#2e1214', trim: '#ff7b61', textCol: '#ffe8a8', padX: 2, bottomTrim: true
    });

    // 4. Sanlitun & Gui Street (5 signs — total 24 signs!)
    drawSignPlaque(ctx, pf, arch, 'SANLITUN', 923, 472, {
      frame: out, bg: '#18222b', trim: '#7ec8cf', textCol: '#e8fbfc', usePixelFont: true, padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, '24H', 1199, 480, {
      frame: out, bg: '#142621', trim: '#6ad18c', textCol: '#fff8de', usePixelFont: true, padX: 3, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'GUI STREET', 908, 581, {
      frame: out, bg: '#2b1214', trim: '#f5c449', textCol: '#ffe68a', usePixelFont: true, padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'HOTPOT', 1017, 581, {
      frame: out, bg: '#2e1412', trim: '#e07a5f', textCol: '#ffe8a8', usePixelFont: true, padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'ZHAJIANG', 1145, 581, {
      frame: out, bg: '#241a12', trim: '#e8bd46', textCol: '#fff8de', padX: 2, bottomTrim: true
    });
  }

  // ==========================================================================
  // 3-Pass SceneComposer Registration for 'beijing'
  // ==========================================================================
  PixelCity.SceneComposer.defineBackdrop('beijing', function (composer, cfg, kits) {
    // ------------------------------------------------------------------------
    // PASS 1: Layout, Autumn Dusk Sky, Mountains, Golden Moat, Roads & Masks
    // ------------------------------------------------------------------------
    composer.pass(1, 'layout-and-masks', function (ctx, mask, config, k) {
      const W = (config && config.width) || 1280;
      const H = (config && config.height) || 720;
      const p = getPal(config);
      const du = (k && k.DrawUtils) || PixelCity.DrawUtils;
      const sky = (k && k.SkyWaterKit) || PixelCity.SkyWaterKit;
      const terrain = (k && k.TerrainKit) || PixelCity.TerrainKit;

      registerBeijingRegions(mask, config);
      drawSkyAndAtmosphere(ctx, W, p, du, sky);
      drawYanshanAndWesternHills(ctx, W, p, du, terrain);
      drawNorthBankBase(ctx, W, p, du);
      drawGoldenMoatAndEmbankments(ctx, W, p, du, sky);
      drawSouthBankBase(ctx, W, H, p, du);
    });

    // ------------------------------------------------------------------------
    // PASS 2: Great Wall, Forbidden City, Temple of Heaven, CBD, Bridges, Foliage
    // ------------------------------------------------------------------------
    composer.pass(2, 'structures-and-foliage', function (ctx, mask, config, k) {
      const p = getPal(config);
      const du = (k && k.DrawUtils) || PixelCity.DrawUtils;
      const arch = (k && k.ArchKit) || PixelCity.ArchKit;

      drawDistantSkylineBand(ctx, arch);
      drawGreatWallAndWatchtowers(ctx, p, du);
      drawJingshanAndBeihai(ctx, p, du);
      drawOlympicAndTempleOfHeaven(ctx, p, du);
      drawGuomaoCBDAndAirport(ctx, p, du);
      drawForbiddenCityAndTiananmen(ctx, p, du);
      drawThreeBeijingBridges(ctx, p, du);
      drawSouthBankArchitecture(ctx, p, du);
      drawBeijingAutumnFoliage(ctx, mask, config, k || kits);
    });

    // ------------------------------------------------------------------------
    // PASS 3: Balustrades, 9-Globe Hwadeng Lamps, Paving, Tracks, Signs & Water
    // ------------------------------------------------------------------------
    composer.pass(3, 'micro-details-and-fixtures', function (ctx, mask, config, k) {
      const p = getPal(config);
      const du = (k && k.DrawUtils) || PixelCity.DrawUtils;
      const sky = (k && k.SkyWaterKit) || PixelCity.SkyWaterKit;
      const terrain = (k && k.TerrainKit) || PixelCity.TerrainKit;
      const arch = (k && k.ArchKit) || PixelCity.ArchKit;
      const foliage = (k && k.FoliageKit) || PixelCity.FoliageKit;

      drawWaterReflections(ctx, sky);
      drawDistrictPavingAndTracks(ctx, p, terrain);
      drawMarbleBalustradeAndHwadengLamps(ctx, p);
      drawChanganGinkgoBoulevard(ctx, mask, p, foliage);
      drawDistrictMicroHubs(ctx, p, du, foliage);
      drawGuiStreetLanternCanopiesAndProps(ctx, p, mask, terrain, arch, k || kits);
      drawBeijingSignage(ctx, p, k || kits);

      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = 1;
    });
  });
})(window);
