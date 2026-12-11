/* ==========================================================================
   World Pack: Shenzhen — backdrop.js
   1280x720 High-Detail 3-Pass SceneComposer Panorama (Cyber-Coastal Dusk)
   Key Light: Upper-Right Sunset (960, 88) | Outline: #12161f
   - Pass 1: Coastal Dusk Sky, Lianhuashan & Nanshan Hills, Shenzhen Bay,
             Mangrove Boardwalk, Cycling/Bougainvillea Strip, Binhai Blvd &
             District Terrains + RegionMask Registration
   - Pass 2: Distant Tech Skyline, Bay Glory Ferris Wheel, Spring Cocoon,
             Spring Bamboo, DJI Sky City, Civic Center ("Roc Wings"), Ping An
             Finance Center, KK100, Shun Hing Square, Tencent Binhai,
             Shenzhen Bay Bridge, Nantou Ancient Gate & Coastal Flora
   - Pass 3: Shenzhen Bay Reflections, Boardwalk Railing & LED Lamps, Cycling
             Lane Markings, District Plazas & Cyber-Grid Paving, Fixtures &
             22 Crisp Pixel-Art City Signs
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.SceneComposer) return;

  const DEFAULT_PAL = {
    outline: '#12161f',

    // Coastal dusk sky bands (synced with map-config.js palette)
    skyTop: '#24224a',
    skyUpper: '#5c3c6e',
    skyMid: '#944f72',
    skyCoral: '#b85c6b',
    skyLow: '#f2a47e',
    skyHorizon: '#f7c48f',

    // Sunset clouds
    cloudShade: '#7a5275',
    cloudMid: '#eba89a',
    cloudBright: '#ffe8cc',
    cloudRim: '#fff5e0',

    // Coastal hills & ridges (Lianhuashan & Nanshan)
    farMountain: '#4e5d7a',
    midMountain: '#3d636e',
    nearMountain: '#2d5c5a',
    hillDeep: '#1b3830',
    hillDark: '#264d3e',
    hillMid: '#376b51',
    hillLight: '#588f64',

    // Shenzhen Bay dusk waters
    riverDeep: '#1d455e',
    riverDark: '#265973',
    riverMid: '#36758c',
    riverLight: '#4e96a8',
    riverSparkle: '#ffe0a3',

    // Coastal seawall, boardwalk, cycling strip & Binhai Blvd
    copingLight: '#cbd5e1',
    copingMid: '#828fa1',
    copingDark: '#5b687a',
    boardwalkLight: '#b38962',
    boardwalkMid: '#8f6948',
    boardwalkDark: '#5e422c',
    turfDark: '#2f5c3e',
    turfMid: '#3a6e4a',
    turfLight: '#457a52',
    cycleDark: '#6e3138',
    cycleMid: '#96444b',
    cycleLight: '#b85a60',
    roadAsphalt: '#282d38',
    asphaltInner: '#363c4d',

    // South-bank districts & flora
    nantouStone: '#736966',
    nantouStoneDark: '#59504e',
    nantouStoneLight: '#8c807c',
    plazaTileA: '#9ea8b8',
    plazaTileB: '#8893a3',
    plazaTileC: '#b0bac9',
    plazaGrid: '#616d7d',
    hqbDark: '#202636',
    hqbMid: '#293042',
    hqbLight: '#343e54',
    seaTileA: '#94887c',
    seaTileB: '#807469',
    seaTileC: '#a89c8f',
    dongmenYard: '#5c5257',
    dongmenAisle: '#73666a',

    // Neon, LED & coastal accents
    neonCyan: '#38bdf8',
    cyberCyanBright: '#9be7ff',
    neonPink: '#f43f8e',
    bougainvilleaDeep: '#871b4c',
    bougainvillea: '#e84393',
    bougainvilleaBright: '#ff7eb8',
    bougainvilleaRim: '#ffc2df',
    lampGlow: '#ffe294',
    railing: '#d6e2eb',
    railingDark: '#364152'
  };

  // Dusk coastal clouds framed clear of Drone Show (360..450, 62..120),
  // wordFireworks (545, 52), and Ping An spire crown (648..708, 40..100)
  const COASTAL_CLOUDS = [
    { x: 102,  y: 78,  s: 0.96 },
    { x: 244,  y: 94,  s: 0.82 },
    { x: 760,  y: 112, s: 0.84 },
    { x: 1138, y: 106, s: 0.92 },
    { x: 1222, y: 66,  s: 0.94 }
  ];

  // Multi-tone dusk tech skyline palettes
  const SHENZHEN_SKYLINE_PALETTES = [
    { shade: '#3c4c69', lit: '#5c7599', rim: '#93b2d4' }, // twilight sapphire glass
    { shade: '#325363', lit: '#4e7d8f', rim: '#87bec9' }, // cyber coastal teal
    { shade: '#4e4766', lit: '#74698f', rim: '#ab9cc4' }, // dusk violet slate
    { shade: '#5c4e5c', lit: '#8a7280', rim: '#cca9ad' }  // sunset mauve steel
  ];

  const WATER_POLY = [
    [0, 288], [1280, 288], [1280, 406], [0, 406]
  ];

  const CROSSWALK_XS = [220, 480, 648, 960];

  // Synced with map-config.js flickerLights boardwalk LED positions
  const BOARDWALK_LAMP_XS = [96, 240, 380, 520, 676, 830, 1010, 1170];

  // District paving polygons (Pass 3)
  const NANTOU_PLAZA_POLY = [
    [18, 474], [440, 474], [440, 708], [18, 708]
  ];

  const TALENT_PARK_POLY = [
    [440, 474], [815, 474], [815, 594], [440, 594]
  ];

  const HUAQIANGBEI_POLY = [
    [440, 598], [815, 598], [815, 708], [440, 708]
  ];

  const SEAWORLD_PLAZA_POLY = [
    [815, 474], [1260, 474], [1260, 596], [815, 596]
  ];

  const DONGMEN_YARD_POLY = [
    [815, 596], [1260, 596], [1260, 708], [815, 708]
  ];

  // Prop & landmark footprint boxes to keep scatterGroundDetails clear
  const FIXTURE_GUARD_BOXES = [
    [56, 468, 140, 56],   // Nantou Gate
    [244, 480, 82, 46],   // Nantou Maker Cafe
    [114, 598, 66, 48],   // Oyster Grill Stall
    [540, 474, 56, 42],   // Drone Tech Kiosk
    [712, 474, 54, 42],   // Tea Lab Kiosk
    [488, 588, 96, 58],   // Huaqiang Arcade
    [680, 592, 84, 54],   // Robotics Showroom
    [892, 480, 86, 48],   // Sea World Bar
    [1176, 486, 50, 44],  // 24H Store
    [818, 600, 128, 38],  // Dongmen West Snack Tables & Planter
    [824, 684, 46, 22],   // Dongmen SW Planter & Crates
    [984, 598, 66, 48],   // Coconut Chicken Stall
    [1114, 598, 64, 48]   // Seafood BBQ Stall
  ];

  function getPal(cfg) {
    return (cfg && cfg.palette) ? cfg.palette : DEFAULT_PAL;
  }

  function outCol(p) {
    return p.outline || DEFAULT_PAL.outline;
  }

  function ri(v) {
    return Math.round(v);
  }

  function fillIntPoly(ctx, du, pts, fillCol, strokeCol) {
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

  function isClearOfFixtures(gx, gy) {
    if (gy < 427) return false;
    if (gy >= 433 && gy <= 442) return false; // cycling track asphalt
    if (gy >= 448 && gy <= 474) return false; // Binhai Blvd & curbs
    for (let c = 0; c < CROSSWALK_XS.length; c++) {
      if (gy >= 426 && gy <= 476 && Math.abs(gx - CROSSWALK_XS[c]) <= 14) return false;
    }
    for (let i = 0; i < FIXTURE_GUARD_BOXES.length; i++) {
      const b = FIXTURE_GUARD_BOXES[i];
      if (gx >= b[0] && gx <= b[0] + b[2] && gy >= b[1] && gy <= b[1] + b[3]) {
        return false;
      }
    }
    return true;
  }

  // ==========================================================================
  // PASS 1 HELPERS: Sky, Coastal Hills, Shenzhen Bay, Boardwalk & Districts
  // ==========================================================================

  function drawSkyAndAtmosphere(ctx, W, p, du, sky) {
    const skyTop = p.skyTop || DEFAULT_PAL.skyTop;
    const skyUpper = p.skyUpper || DEFAULT_PAL.skyUpper;
    const skyMid = p.skyMid || DEFAULT_PAL.skyMid;
    const skyCoral = p.skyCoral || DEFAULT_PAL.skyCoral;
    const skyLow = p.skyLow || DEFAULT_PAL.skyLow;
    const skyHorizon = p.skyHorizon || DEFAULT_PAL.skyHorizon;

    if (sky && typeof sky.drawSkyBands === 'function') {
      sky.drawSkyBands(ctx, W, [
        { y: 0,   h: 42, col: skyTop },
        { y: 42,  h: 44, col: skyUpper },
        { y: 86,  h: 46, col: skyMid },
        { y: 132, h: 40, col: skyCoral },
        { y: 172, h: 24, col: skyLow },
        { y: 196, h: 32, col: skyHorizon }
      ], [
        { y: 36,  h: 12, col: skyUpper,   threshold: 0.62 },
        { y: 80,  h: 12, col: skyMid,     threshold: 0.62 },
        { y: 126, h: 12, col: skyCoral,   threshold: 0.62 },
        { y: 166, h: 12, col: skyLow,     threshold: 0.62 },
        { y: 190, h: 12, col: skyHorizon, threshold: 0.62 }
      ]);
    } else {
      ctx.fillStyle = skyTop;     ctx.fillRect(0, 0, W, 42);
      ctx.fillStyle = skyUpper;   ctx.fillRect(0, 42, W, 44);
      ctx.fillStyle = skyMid;     ctx.fillRect(0, 86, W, 46);
      ctx.fillStyle = skyCoral;   ctx.fillRect(0, 132, W, 40);
      ctx.fillStyle = skyLow;     ctx.fillRect(0, 172, W, 24);
      ctx.fillStyle = skyHorizon; ctx.fillRect(0, 196, W, 32);
    }

    // Crisp twilight stars in upper cyan-indigo sky (clear of sun glare at 960, 88)
    if (sky && typeof sky.drawStars === 'function') {
      sky.drawStars(ctx, 18, 6, 760, 74, 28, 53, ['#ffffff', '#cceeff', '#ffe8cc', '#ffd4e5']);
      sky.drawStars(ctx, 1118, 8, 148, 54, 7, 89, ['#ffffff', '#cceeff', '#ffe8cc']);
    }

    // Coastal sunset solar halo & warm sun disc at Key Light (960, 88)
    if (sky && typeof sky.drawCelestialGlow === 'function') {
      sky.drawCelestialGlow(ctx, 960, 88, [
        { rx: 240, ry: 78, col: '#f2b885', alpha: 0.07 },
        { rx: 168, ry: 56, col: '#ffd996', alpha: 0.10 },
        { rx: 102, ry: 36, col: '#ffebb8', alpha: 0.18 },
        { rx: 46,  ry: 20, col: '#fff5d1', alpha: 0.32 },
        { rx: 16,  ry: 15, col: '#ffefa8', alpha: 0.86 },
        { rx: 11,  ry: 10, col: '#fffdf0', alpha: 0.96 }
      ]);
    }

    // Layered dusk coastal cumulus clouds (clear of drone-show sky window 360..450, 62..120)
    if (sky && typeof sky.drawClouds === 'function') {
      sky.drawClouds(ctx, COASTAL_CLOUDS, {
        cloudShade: p.cloudShade || DEFAULT_PAL.cloudShade,
        cloudMid: p.cloudMid || DEFAULT_PAL.cloudMid,
        cloudBright: p.cloudBright || DEFAULT_PAL.cloudBright
      });
    }

    // Sunward coral-gold cloud rims facing (960, 88)
    if (du && typeof du.fillPixelEllipse === 'function') {
      ctx.fillStyle = p.cloudRim || DEFAULT_PAL.cloudRim;
      for (let i = 0; i < COASTAL_CLOUDS.length; i++) {
        const c = COASTAL_CLOUDS[i];
        const s = c.s;
        const rimDir = c.x < 960 ? 1 : -1;
        fillEllipseInt(ctx, du, c.x + rimDir * 13 * s, c.y - 6 * s, Math.max(4, 18 * s), Math.max(2, 5 * s));
      }
    }

    // Soft coastal horizon glow behind distant hills
    ctx.fillStyle = skyHorizon;
    ctx.globalAlpha = 0.42;
    ctx.fillRect(0, 204, W, 24);
    ctx.globalAlpha = 1;
  }

  function drawCoastalHillsAndRidges(ctx, W, p, du, terrain) {
    const farCol = p.farMountain || DEFAULT_PAL.farMountain;
    const midCol = p.midMountain || DEFAULT_PAL.midMountain;
    const hillDeep = p.hillDeep || DEFAULT_PAL.hillDeep;
    const hillDark = p.hillDark || DEFAULT_PAL.hillDark;
    const hillMid = p.hillMid || DEFAULT_PAL.hillMid;
    const hillLight = p.hillLight || DEFAULT_PAL.hillLight;

    // Distant Pearl River Estuary / HK horizon ridges across full canvas down to y=276
    if (terrain && typeof terrain.drawMountainLayers === 'function') {
      terrain.drawMountainLayers(ctx, [
        { x0: 0,   x1: W,   baseY: 196, amp: 18, col: farCol, freq: 0.0078, bottomY: 276 },
        { x0: 0,   x1: 310, baseY: 204, amp: 14, col: midCol, freq: 0.0110, bottomY: 276 },
        { x0: 840, x1: W,   baseY: 206, amp: 14, col: midCol, freq: 0.0102, bottomY: 276 }
      ]);
    }

    // Subtle misty coastal haze at mountain foot
    ctx.fillStyle = '#c49691';
    ctx.globalAlpha = 0.16;
    ctx.fillRect(0, 198, W, 14);
    ctx.globalAlpha = 1;

    // 1. Western Bay Ridge (Nanshan / Dananshan headland behind Bay Glory & Spring Cocoon, x=0..226, y=148..224)
    fillIntPoly(ctx, du, [
      [0, 272], [0, 152], [36, 146], [72, 154], [114, 168], [162, 184], [224, 214], [224, 272]
    ], hillDark);
    fillIntPoly(ctx, du, [
      [36, 146], [72, 154], [114, 168], [162, 184], [218, 214], [128, 220], [74, 192]
    ], hillMid);
    fillIntPoly(ctx, du, [
      [68, 154], [114, 168], [156, 184], [112, 182]
    ], hillLight);

    // 2. Lianhuashan & Nanshan Lush Coastal Hills (x=420..640, y=132..214, behind Civic Center!)
    fillIntPoly(ctx, du, [
      [414, 272], [420, 194], [456, 166], [492, 144], [534, 132], [574, 142],
      [608, 164], [644, 196], [644, 272]
    ], hillDark);
    // Sunlit east-facing slopes catching golden sunset from (960, 88)
    fillIntPoly(ctx, du, [
      [534, 132], [574, 142], [608, 164], [642, 196], [642, 232], [516, 228], [520, 168]
    ], hillMid);
    fillIntPoly(ctx, du, [
      [534, 132], [574, 142], [604, 164], [562, 168], [538, 150]
    ], hillLight);
    fillIntPoly(ctx, du, [
      [420, 194], [462, 180], [504, 166], [530, 186], [512, 224], [414, 224]
    ], hillDeep);

    // Lianhuashan Summit Monument Terrace & warm lantern beacon at (534, 132)
    ctx.fillStyle = outCol(p);
    ctx.fillRect(524, 130, 22, 6);
    ctx.fillStyle = '#9aa6b5';
    ctx.fillRect(525, 131, 20, 4);
    ctx.fillStyle = '#e8eff7';
    ctx.fillRect(525, 131, 20, 1);
    ctx.fillStyle = outCol(p);
    ctx.fillRect(533, 123, 4, 8);
    ctx.fillStyle = '#d4dde8';
    ctx.fillRect(534, 124, 2, 6);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(534, 123, 2, 2);

    // 3. Eastern Wutongshan / Dameisha Foothills (x=1090..1280, y=142..224)
    fillIntPoly(ctx, du, [
      [1086, 272], [1096, 204], [1138, 174], [1186, 152], [1234, 142], [1280, 148], [1280, 272]
    ], hillDark);
    fillIntPoly(ctx, du, [
      [1186, 152], [1234, 142], [1280, 148], [1280, 220], [1156, 216]
    ], hillMid);
    fillIntPoly(ctx, du, [
      [1186, 152], [1234, 142], [1258, 150], [1216, 168]
    ], hillLight);
  }

  function drawNorthBankAndShenzhenBay(ctx, W, p, du, sky) {
    const outline = outCol(p);
    const bayDeep = p.riverDeep || p.bayDeep || DEFAULT_PAL.riverDeep;
    const bayDark = p.riverDark || p.bayDark || DEFAULT_PAL.riverDark;
    const bayMid = p.riverMid || p.bayMid || DEFAULT_PAL.riverMid;
    const bayLight = p.riverLight || p.bayLight || DEFAULT_PAL.riverLight;
    const copingLight = p.copingLight || DEFAULT_PAL.copingLight;
    const copingMid = p.copingMid || DEFAULT_PAL.copingMid;
    const copingDark = p.copingDark || DEFAULT_PAL.copingDark;

    // 1. North-Bank CBD Urban Ground & Houhai Coastal Park Terrace (y = 216..288)
    ctx.fillStyle = '#333f52';
    ctx.fillRect(0, 216, W, 54);
    ctx.fillStyle = '#404e63';
    ctx.fillRect(0, 256, W, 18);
    // Coastal waterfront green park ribbon on north shore (y = 266..278)
    ctx.fillStyle = '#244738';
    ctx.fillRect(0, 266, W, 12);
    ctx.fillStyle = '#34634c';
    ctx.fillRect(0, 268, W, 7);
    // North-bank coastal greenway / road strip (y = 276..284)
    ctx.fillStyle = outline;
    ctx.fillRect(0, 276, W, 9);
    ctx.fillStyle = '#28303f';
    ctx.fillRect(0, 277, W, 7);
    ctx.fillStyle = '#d4be8a';
    for (let dx = 10; dx < W; dx += 18) {
      ctx.fillRect(dx, 280, 8, 1);
    }

    // 2. Shenzhen Bay Water Body (y = 288..406) clipped tightly to WATER_POLY
    const drawBay = function () {
      if (sky && typeof sky.drawWaterBody === 'function') {
        sky.drawWaterBody(ctx, [
          { x: 0, y: 288, w: W, h: 24, col: bayDeep },
          { x: 0, y: 312, w: W, h: 28, col: bayDark },
          { x: 0, y: 340, w: W, h: 32, col: bayMid },
          { x: 0, y: 372, w: W, h: 34, col: bayLight }
        ], {
          count: 460,
          x0: 0,
          width: W - 10,
          y0: 292,
          height: 110,
          sparkleMinX: 830,
          sparkleMaxX: 1090,
          sparkleCol: p.riverSparkle || p.baySparkle || DEFAULT_PAL.riverSparkle,
          darkCol: '#162c3d',
          lightCol: '#69a6b5',
          seedA: 19,
          seedB: 37
        });
      } else {
        ctx.fillStyle = bayDeep;  ctx.fillRect(0, 288, W, 24);
        ctx.fillStyle = bayDark;  ctx.fillRect(0, 312, W, 28);
        ctx.fillStyle = bayMid;   ctx.fillRect(0, 340, W, 32);
        ctx.fillStyle = bayLight; ctx.fillRect(0, 372, W, 34);
      }

      if (du && typeof du.drawDitherSeam === 'function') {
        du.drawDitherSeam(ctx, 0, 307, W, 10, bayDark, 0.62);
        du.drawDitherSeam(ctx, 0, 335, W, 10, bayMid, 0.62);
        du.drawDitherSeam(ctx, 0, 367, W, 10, bayLight, 0.62);
      }

      // Golden sunset reflection corridor below Key Light (960, 88)
      if (sky && typeof sky.drawWaterReflection === 'function') {
        sky.drawWaterReflection(ctx, 888, 290, 144, 114, '#ffd480', 0.22, 96);
        sky.drawWaterReflection(ctx, 918, 292, 84, 96, '#fff0b8', 0.14, 104);
      }

      // Ambient water shadow hugging north & south coastal seawalls
      ctx.fillStyle = '#142636';
      ctx.globalAlpha = 0.44;
      ctx.fillRect(0, 288, W, 5);
      ctx.fillRect(0, 402, W, 4);
      ctx.globalAlpha = 1;
    };

    if (du && typeof du.clipPoly === 'function') {
      du.clipPoly(ctx, WATER_POLY, drawBay);
    } else {
      drawBay();
    }

    // 3. North-Bank Mangrove Coastal Seawall (y = 283..290)
    if (sky && typeof sky.drawWaterfrontEmbankment === 'function') {
      sky.drawWaterfrontEmbankment(ctx, 0, 283, W, [
        { h: 1, col: outline },
        { h: 2, col: copingLight, dashCol: '#ebf2fa', dashStep: 20, dashW: 8, dashH: 1 },
        { h: 3, col: copingMid,   dashCol: copingDark, dashStep: 14, dashW: 1, dashH: 3 },
        { h: 1, col: outline }
      ]);
    } else {
      ctx.fillStyle = outline;     ctx.fillRect(0, 283, W, 7);
      ctx.fillStyle = copingLight; ctx.fillRect(0, 284, W, 2);
      ctx.fillStyle = copingMid;   ctx.fillRect(0, 286, W, 3);
    }

    // 4. South-Bank Mangrove Coastal Seawall Coping & Revetment (y = 405..411)
    if (sky && typeof sky.drawWaterfrontEmbankment === 'function') {
      sky.drawWaterfrontEmbankment(ctx, 0, 404, W, [
        { h: 1, col: outline },
        { h: 2, col: '#e3ecf5' },
        { h: 2, col: copingMid,  dashCol: copingDark, dashStep: 18, dashW: 2, dashH: 2 },
        { h: 2, col: copingDark, dashCol: '#384152',  dashStep: 16, dashW: 1, dashH: 2 },
        { h: 1, col: outline }
      ]);
    } else {
      ctx.fillStyle = outline;     ctx.fillRect(0, 404, W, 8);
      ctx.fillStyle = copingLight; ctx.fillRect(0, 405, W, 2);
      ctx.fillStyle = copingMid;   ctx.fillRect(0, 407, W, 4);
    }
  }

  function drawSouthBankTerrain(ctx, W, H, p) {
    const outline = outCol(p);
    const turfDark = p.grassDark || p.turfDark || DEFAULT_PAL.turfDark;
    const turfMid = p.turfMid || DEFAULT_PAL.turfMid;
    const turfLight = p.grassLight || p.turfLight || DEFAULT_PAL.turfLight;
    const asphalt = p.roadAsphalt || p.asphalt || DEFAULT_PAL.roadAsphalt;
    const asphaltInner = p.asphaltInner || DEFAULT_PAL.asphaltInner;
    const copingLight = p.copingLight || DEFAULT_PAL.copingLight;
    const copingMid = p.copingMid || DEFAULT_PAL.copingMid;

    // 1. Mangrove Coastal Boardwalk Base (y = 411..426)
    ctx.fillStyle = p.boardwalkDark || DEFAULT_PAL.boardwalkDark;
    ctx.fillRect(0, 411, W, 16);
    ctx.fillStyle = p.boardwalkMid || DEFAULT_PAL.boardwalkMid;
    ctx.fillRect(0, 412, W, 13);
    ctx.fillStyle = p.boardwalkLight || DEFAULT_PAL.boardwalkLight;
    ctx.fillRect(0, 412, W, 2);
    // Subtle granite south boardwalk edge curb (y = 425..427)
    ctx.fillStyle = copingMid;
    ctx.fillRect(0, 425, W, 2);
    ctx.fillStyle = outline;
    ctx.fillRect(0, 426, W, 1);

    // 2. Green Cycling & Bougainvillea Strip (y = 427..447)
    ctx.fillStyle = turfDark;
    ctx.fillRect(0, 427, W, 21);
    ctx.fillStyle = turfMid;
    ctx.fillRect(0, 428, W, 18);
    ctx.fillStyle = turfLight;
    for (let gx = 8; gx < W; gx += 34) {
      ctx.fillRect(gx, 429, 18, 3);
      ctx.fillRect(gx + 10, 443, 16, 2);
    }

    // Coastal Red-Terracotta Cycling Track inside green strip (y = 433..441)
    ctx.fillStyle = outline;
    ctx.fillRect(0, 432, W, 10);
    ctx.fillStyle = p.cycleDark || DEFAULT_PAL.cycleDark;
    ctx.fillRect(0, 433, W, 8);
    ctx.fillStyle = p.cycleMid || DEFAULT_PAL.cycleMid;
    ctx.fillRect(0, 434, W, 6);
    ctx.fillStyle = p.cycleLight || DEFAULT_PAL.cycleLight;
    ctx.fillRect(0, 434, W, 1);

    // Paved Granite Pedestrian Crosswalk Connectors across green strip & cycling track (x = 220, 480, 648, 960)
    for (let i = 0; i < CROSSWALK_XS.length; i++) {
      const cx = CROSSWALK_XS[i];
      ctx.fillStyle = outline;
      ctx.fillRect(cx - 12, 426, 24, 22);
      ctx.fillStyle = copingMid;
      ctx.fillRect(cx - 11, 426, 22, 22);
      ctx.fillStyle = copingLight;
      ctx.fillRect(cx - 9, 427, 18, 20);
    }

    // 3. Binhai Boulevard (y = 448..474; asphalt y = 450..470)
    ctx.fillStyle = outline;
    ctx.fillRect(0, 447, W, 28);
    ctx.fillStyle = copingMid;
    ctx.fillRect(0, 448, W, 2); // north sidewalk curb
    ctx.fillStyle = copingLight;
    ctx.fillRect(0, 448, W, 1);
    ctx.fillStyle = asphalt;
    ctx.fillRect(0, 450, W, 20);
    ctx.fillStyle = asphaltInner;
    ctx.fillRect(0, 453, W, 14);

    // Continuous South Granite Curb separating Binhai Blvd from South Districts (y = 470..474)
    ctx.fillStyle = copingLight;
    ctx.fillRect(0, 470, W, 2);
    ctx.fillStyle = copingMid;
    ctx.fillRect(0, 472, W, 2);
    ctx.fillStyle = outline;
    ctx.fillRect(0, 474, W, 1);

    // 4. Full-Coverage South-Bank District Base Terrains (y = 474..720, zero voids!)
    ctx.fillStyle = '#383d4a';
    ctx.fillRect(0, 474, W, H - 474);

    // District 1: Nantou Ancient Town (18..440, 474..708)
    ctx.fillStyle = p.nantouStoneDark || DEFAULT_PAL.nantouStoneDark;
    ctx.fillRect(18, 474, 422, 234);
    ctx.fillStyle = p.nantouStone || DEFAULT_PAL.nantouStone;
    ctx.fillRect(20, 476, 418, 230);

    // District 2A: Talent Park Plaza (440..815, 474..596)
    ctx.fillStyle = p.plazaTileB || DEFAULT_PAL.plazaTileB;
    ctx.fillRect(440, 474, 375, 122);
    ctx.fillStyle = p.plazaTileA || DEFAULT_PAL.plazaTileA;
    ctx.fillRect(442, 476, 371, 118);

    // District 2B: Huaqiangbei Electronics Market (440..815, 596..708)
    ctx.fillStyle = p.hqbDark || DEFAULT_PAL.hqbDark;
    ctx.fillRect(440, 596, 375, 112);
    ctx.fillStyle = p.hqbMid || DEFAULT_PAL.hqbMid;
    ctx.fillRect(442, 598, 371, 108);

    // District 3A: Sea World Plaza (815..1260, 474..596)
    ctx.fillStyle = p.seaTileB || DEFAULT_PAL.seaTileB;
    ctx.fillRect(815, 474, 445, 122);
    ctx.fillStyle = p.seaTileA || DEFAULT_PAL.seaTileA;
    ctx.fillRect(817, 476, 441, 118);

    // District 3B: Dongmen Food Market (815..1260, 596..708)
    ctx.fillStyle = p.dongmenYard || DEFAULT_PAL.dongmenYard;
    ctx.fillRect(815, 596, 445, 112);

    // Outer West, East & South lush coastal garden verges (x=0..18, x=1260..1280, y=708..720)
    ctx.fillStyle = turfDark;
    ctx.fillRect(0, 474, 18, H - 474);
    ctx.fillRect(1260, 474, 20, H - 474);
    ctx.fillRect(0, 708, W, H - 708);
    ctx.fillStyle = turfMid;
    ctx.fillRect(2, 476, 14, H - 480);
    ctx.fillRect(1262, 476, 16, H - 480);
    ctx.fillRect(14, 710, W - 28, 8);
  }

  function registerShenzhenRegions(mask, cfg) {
    if (!mask) return;
    const hasPoly = typeof mask.addPoly === 'function';
    const hasRect = typeof mask.addRect === 'function';

    // Sync cfg.regions if not already registered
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
      // Shenzhen Bay Cable-Stayed Bridge corridor
      mask.addPoly('bridge', [[924, 282], [952, 282], [996, 412], [966, 412]]);
      mask.addPoly('road', [[924, 282], [952, 282], [996, 412], [966, 412]]);
    }

    if (hasRect) {
      mask.addRect('road', 0, 275, 1280, 12);       // North-bank coastal road
      mask.addRect('boardwalk', 0, 410, 1280, 17); // Mangrove boardwalk
      mask.addRect('cycling', 0, 432, 1280, 11);   // Red cycling track asphalt
      mask.addRect('road', 0, 432, 1280, 11);
      mask.addRect('road', 0, 448, 1280, 27);      // Binhai Blvd & curbs

      // Crosswalk corridors at 220, 480, 648, 960
      for (let i = 0; i < CROSSWALK_XS.length; i++) {
        mask.addRect('road', CROSSWALK_XS[i] - 14, 426, 28, 48);
      }

      // South-bank walkable district plazas
      mask.addRect('plaza', 18, 474, 422, 234);   // Nantou Ancient Town
      mask.addRect('plaza', 440, 474, 375, 122);  // Talent Park
      mask.addRect('plaza', 440, 596, 375, 112);  // Huaqiangbei
      mask.addRect('plaza', 815, 474, 445, 234);  // Sea World & Dongmen

      // Building & prop exclusion boxes
      for (let i = 0; i < FIXTURE_GUARD_BOXES.length; i++) {
        const b = FIXTURE_GUARD_BOXES[i];
        mask.addRect('building', b[0], b[1], b[2], b[3]);
      }
    }
  }

  // ==========================================================================
  // PASS 2 HELPERS: Skyline, Shenzhen Landmarks, Bridges & Coastal Flora
  // ==========================================================================

  function drawTechSkylineBackdrop(ctx, arch) {
    if (!arch || typeof arch.drawDistantSkyline !== 'function') return;

    // West Qianhai edge (kept low around Bay Glory Ferris Wheel x=18..134 so wheel silhouette pops!)
    arch.drawDistantSkyline(ctx, {
      x0: 0, x1: 22, step: 8, baseY: 272,
      minH: 14, maxH: 34, seed: 103,
      palettes: SHENZHEN_SKYLINE_PALETTES,
      windowCol: '#ffe08f', coolWinCol: '#7ef5eb', windowProb: 0.56
    });
    arch.drawDistantSkyline(ctx, {
      x0: 24, x1: 132, step: 9, baseY: 272,
      minH: 10, maxH: 22, seed: 127,
      palettes: SHENZHEN_SKYLINE_PALETTES,
      windowCol: '#ffe08f', coolWinCol: '#7ef5eb', windowProb: 0.48
    });
    arch.drawDistantSkyline(ctx, {
      x0: 132, x1: 214, step: 9, baseY: 272,
      minH: 12, maxH: 26, seed: 181,
      palettes: SHENZHEN_SKYLINE_PALETTES,
      windowCol: '#ffe08f', coolWinCol: '#7ef5eb', windowProb: 0.50
    });

    // Houhai / High-Tech Park framing Spring Cocoon, Spring Bamboo & DJI Sky City
    arch.drawDistantSkyline(ctx, {
      x0: 214, x1: 468, step: 9, baseY: 272,
      minH: 22, maxH: 66, seed: 241,
      palettes: SHENZHEN_SKYLINE_PALETTES,
      windowCol: '#ffe08f', coolWinCol: '#7ef5eb', windowProb: 0.62
    });

    // Futian CBD framing Civic Center & Ping An Finance Center
    arch.drawDistantSkyline(ctx, {
      x0: 468, x1: 820, step: 8, baseY: 272,
      minH: 28, maxH: 94, seed: 353,
      palettes: SHENZHEN_SKYLINE_PALETTES,
      windowCol: '#ffe08f', coolWinCol: '#7ef5eb', windowProb: 0.66
    });

    // Luohu / Caiwuwei framing KK100 & Shun Hing Square
    arch.drawDistantSkyline(ctx, {
      x0: 856, x1: 1020, step: 8, baseY: 272,
      minH: 24, maxH: 76, seed: 467,
      palettes: SHENZHEN_SKYLINE_PALETTES,
      windowCol: '#ffe08f', coolWinCol: '#7ef5eb', windowProb: 0.62
    });

    // Nanshan / Shekou framing Tencent Binhai
    arch.drawDistantSkyline(ctx, {
      x0: 1094, x1: 1280, step: 9, baseY: 272,
      minH: 16, maxH: 54, seed: 577,
      palettes: SHENZHEN_SKYLINE_PALETTES,
      windowCol: '#ffe08f', coolWinCol: '#7ef5eb', windowProb: 0.54
    });
  }

  function drawBayGloryFerrisWheel(ctx, p, du) {
    // Center (76, 204), radius 52 — outer A-frame, concentric steel rings & 24 spokes
    // (Rotating pods & neon rim animated in effects.js!)
    const cx = 76;
    const cy = 204;
    const rOuter = 52;
    const rInner = 45;
    const out = outCol(p);

    // Waterfront pier podium at base (40..112, y=256..276)
    ctx.fillStyle = out;
    ctx.fillRect(38, 256, 76, 21);
    ctx.fillStyle = '#475569';
    ctx.fillRect(39, 257, 42, 19);
    ctx.fillStyle = '#73859c';
    ctx.fillRect(81, 257, 32, 19);
    ctx.fillStyle = '#d4e1ed';
    ctx.fillRect(39, 257, 74, 2);
    // Warm observation plaza lights
    ctx.fillStyle = '#ffe08f';
    for (let lx = 44; lx <= 106; lx += 8) {
      ctx.fillRect(lx, 263, 4, 3);
    }

    // 24 radial tension spokes from axle hub to inner truss ring
    const spokes = 24;
    for (let i = 0; i < spokes; i++) {
      const ang = (i / spokes) * Math.PI * 2;
      const sx = Math.round(cx + Math.cos(ang) * rInner);
      const sy = Math.round(cy + Math.sin(ang) * rInner);
      drawLineInt(ctx, cx, cy, sx, sy, 1, (i & 1) === 0 ? '#9ab0c7' : '#657a91', du);
    }

    // Outer & inner concentric structural steel truss rims
    ctx.strokeStyle = out;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#cbd8e6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#4d5f75';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
    ctx.stroke();

    // Diagonal truss cross-struts between inner and outer wheel rims
    for (let i = 0; i < 24; i++) {
      const a0 = (i / 24) * Math.PI * 2;
      const a1 = ((i + 0.5) / 24) * Math.PI * 2;
      drawLineInt(
        ctx,
        cx + Math.cos(a0) * rInner, cy + Math.sin(a0) * rInner,
        cx + Math.cos(a1) * rOuter, cy + Math.sin(a1) * rOuter,
        1, '#7c92ab', du
      );
    }

    // Twin massive diagonal A-frame support legs anchoring axle (76, 204) to pier (46, 274) & (106, 274)
    drawLineInt(ctx, cx - 2, cy + 2, 46, 274, 5, out, du);
    drawLineInt(ctx, cx - 2, cy + 2, 46, 274, 3, '#6d7f96', du);
    drawLineInt(ctx, cx - 1, cy + 2, 47, 274, 1, '#c4d4e6', du);

    drawLineInt(ctx, cx + 2, cy + 2, 106, 274, 5, out, du);
    drawLineInt(ctx, cx + 2, cy + 2, 106, 274, 3, '#94a7bd', du);
    drawLineInt(ctx, cx + 3, cy + 2, 107, 274, 1, '#f0f6fc', du);

    // Horizontal A-frame structural tie-beam
    drawLineInt(ctx, 56, 248, 96, 248, 3, out, du);
    drawLineInt(ctx, 57, 248, 95, 248, 1, '#b8cadb', du);

    // Central axle hub & glowing cyber-cyan medallion
    ctx.fillStyle = out;
    fillEllipseInt(ctx, du, cx, cy, 7, 7, out);
    fillEllipseInt(ctx, du, cx, cy, 5, 5, '#475c73');
    fillEllipseInt(ctx, du, cx, cy, 3, 3, '#38bdf8');
    ctx.fillStyle = '#e0f7ff';
    ctx.fillRect(cx - 1, cy - 1, 2, 2);
  }

  function drawSpringCocoonStadium(ctx, p, du) {
    // 132..234, y=232..280 — Woven silver-steel diagrid "Silkworm Cocoon" shell
    const x0 = 132;
    const x1 = 234;
    const cx = 183;
    const baseY = 280;
    const out = outCol(p);

    // Broad stepped waterfront stadium podium (y=266..280)
    ctx.fillStyle = out;
    ctx.fillRect(x0 - 1, 265, x1 - x0 + 2, 16);
    ctx.fillStyle = '#475466';
    ctx.fillRect(x0, 266, 52, 14);
    ctx.fillStyle = '#6c7c91';
    ctx.fillRect(x0 + 52, 266, 50, 14);
    ctx.fillStyle = '#b8c5d6';
    ctx.fillRect(x0, 266, x1 - x0, 2);

    // Glowing stadium concourse colonnade windows under eaves
    ctx.fillStyle = '#1b2736';
    ctx.fillRect(x0 + 6, 260, x1 - x0 - 12, 7);
    for (let wx = x0 + 9; wx < x1 - 10; wx += 7) {
      ctx.fillStyle = (wx % 14 === 0) ? '#67e8f9' : '#ffe08f';
      ctx.fillRect(wx, 261, 4, 5);
    }

    // Smooth curved biomorphic cocoon roof shell (y=232..262)
    const domePts = [
      [x0, 262], [x0 + 8, 248], [x0 + 22, 238], [x0 + 40, 233],
      [cx, 232], [x1 - 40, 233], [x1 - 22, 238], [x1 - 8, 248], [x1, 262]
    ];
    fillIntPoly(ctx, du, [
      [x0 - 2, 263], [x0 + 7, 247], [x0 + 21, 237], [x0 + 40, 232],
      [cx, 231], [x1 - 40, 232], [x1 - 21, 237], [x1 - 7, 247], [x1 + 2, 263]
    ], out);
    fillIntPoly(ctx, du, domePts, '#7d90a6');

    // Sunlit upper-right shell volume facing Key Light (960, 88)
    fillIntPoly(ctx, du, [
      [x0 + 20, 260], [x0 + 30, 242], [cx, 232], [x1 - 40, 233],
      [x1 - 22, 238], [x1 - 8, 248], [x1, 262]
    ], '#b8c7d9');
    fillIntPoly(ctx, du, [
      [cx - 8, 233], [x1 - 40, 233], [x1 - 22, 238], [x1 - 10, 248], [x1 - 24, 250], [cx, 244]
    ], '#e8f0f7');

    // Iconic woven steel diagrid mesh lines clipped across shell
    if (du && typeof du.clipPoly === 'function') {
      du.clipPoly(ctx, domePts, function (g) {
        for (let dx = x0 - 24; dx <= x1 + 24; dx += 10) {
          drawLineInt(g, dx, 264, dx + 26, 230, 1, '#3b4a5e', du);
          drawLineInt(g, dx + 26, 264, dx, 230, 1, '#556780', du);
        }
        // Horizontal ring seam + sunlit top crest
        drawLineInt(g, x0 + 6, 250, x1 - 6, 250, 1, '#dde7f2', du);
      });
    }

    // Glowing roof oculus ring & sunset crest rim
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(cx - 18, 236, 36, 2);
    ctx.fillStyle = '#fff3d6';
    ctx.fillRect(cx - 10, 232, 34, 1);
  }

  function drawSpringBamboo(ctx, p, du) {
    // China Resources Tower "Spring Bamboo" (春笋): x=248..302 (cx=275), topY=74, baseY=276
    const cx = 275;
    const topY = 74;
    const baseY = 276;
    const out = outCol(p);

    function halfWidthAt(y) {
      if (y <= topY) return 1;
      if (y < 180) {
        const u = (y - topY) / (180 - topY); // 0 at apex -> 1 at shoulder
        return Math.max(1, Math.round(1 + Math.pow(u, 0.62) * 22));
      }
      const v = (y - 180) / (baseY - 180);
      return Math.round(23 + v * 4); // 23..27 -> full base width 54px (248..302)
    }

    // 1. Crisp outer dark silhouette
    ctx.fillStyle = out;
    for (let y = topY - 1; y <= baseY; y++) {
      const hw = halfWidthAt(y);
      ctx.fillRect(cx - hw - 1, y, hw * 2 + 2, 1);
    }

    // 2. Multi-tone shaded glass & cyber steel volume (lit on right from Key Light 960, 88)
    for (let y = topY; y < baseY; y++) {
      const hw = halfWidthAt(y);
      const leftW = Math.max(1, Math.floor(hw * 0.72));
      const midW = Math.max(1, Math.floor(hw * 0.68));
      const rightW = Math.max(1, hw * 2 - leftW - midW);

      ctx.fillStyle = '#253952'; // deep shaded left edge
      ctx.fillRect(cx - hw, y, leftW, 1);
      ctx.fillStyle = '#406687'; // mid glass body
      ctx.fillRect(cx - hw + leftW, y, midW, 1);
      ctx.fillStyle = '#79aec7'; // sunlit right face
      ctx.fillRect(cx - hw + leftW + midW, y, rightW, 1);

      // Warm coral-gold sunset rim along sun-facing right curve
      if (hw >= 3) {
        ctx.fillStyle = '#ffd6ab';
        ctx.fillRect(cx + hw - 1, y, 1, 1);
      }
    }

    // 3. Illuminated sky-lobby floor bands & glowing office dashes
    for (let fy = 96; fy < baseY - 10; fy += 8) {
      const hw = halfWidthAt(fy);
      if (hw < 4) continue;
      ctx.fillStyle = (fy % 32 === 0) ? '#38bdf8' : '#1b2c40';
      ctx.fillRect(cx - hw + 2, fy, hw * 2 - 4, 1);
      if (hw >= 8) {
        ctx.fillStyle = (fy % 24 === 0) ? '#ffe08f' : '#9eeeff';
        ctx.fillRect(cx - hw + 4, fy + 3, Math.max(2, hw - 4), 2);
      }
    }

    // 4. Signature crisscrossing steel diagrid exoskeleton along bullet shaft
    const stepY = 16;
    for (let y0 = 92; y0 < baseY - 16; y0 += stepY) {
      const y1 = y0 + stepY;
      const hw0 = halfWidthAt(y0);
      const hw1 = halfWidthAt(y1);
      // Center-left and center-right diamond braces
      drawLineInt(ctx, cx - hw0 + 2, y0, cx, y1, 1, '#82a7c4', du);
      drawLineInt(ctx, cx + hw0 - 2, y0, cx, y1, 1, '#dcebf7', du);
      drawLineInt(ctx, cx, y0, cx - hw1 + 2, y1, 1, '#587896', du);
      drawLineInt(ctx, cx, y0, cx + hw1 - 2, y1, 1, '#c9dfed', du);
    }

    // 5. Luminous conical tip spire (y=74..94) & waterfront podium (y=262..276)
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(cx - 1, topY, 2, 10);
    ctx.fillStyle = '#fff5d4';
    ctx.fillRect(cx, topY, 1, 5);

    ctx.fillStyle = out;
    ctx.fillRect(245, 264, 60, 13);
    ctx.fillStyle = '#33465e';
    ctx.fillRect(246, 265, 32, 11);
    ctx.fillStyle = '#5c7896';
    ctx.fillRect(278, 265, 26, 11);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(250, 269, 48, 3);
  }

  function drawDjiSkyCity(ctx, p, du) {
    // DJI Sky City (大疆天空之城): x=334..408, topY=128, baseY=276
    // Twin asymmetric cantilevered glass blocks + suspended steel skybridge
    const out = outCol(p);
    const baseY = 276;

    function drawCantileverBox(x, y, w, h, litRight) {
      ctx.fillStyle = out;
      ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
      ctx.fillStyle = '#20364f';
      ctx.fillRect(x, y, w, h);
      // Glass curtain panels
      const shadeW = Math.floor(w * 0.42);
      ctx.fillStyle = '#2c4c6b';
      ctx.fillRect(x + 1, y + 1, shadeW, h - 2);
      ctx.fillStyle = '#538db0';
      ctx.fillRect(x + 1 + shadeW, y + 1, w - 2 - shadeW, h - 2);
      if (litRight) {
        ctx.fillStyle = '#ffd9b0';
        ctx.fillRect(x + w - 1, y + 1, 1, h - 2);
      }
      // Horizontal floor plates & glowing interior tech lab strips
      for (let fy = y + 4; fy < y + h - 3; fy += 6) {
        ctx.fillStyle = '#182638';
        ctx.fillRect(x + 1, fy + 3, w - 2, 1);
        ctx.fillStyle = (fy % 12 === 0) ? '#7ef5eb' : '#ffe08f';
        ctx.fillRect(x + 3, fy, w - 6, 2);
      }
      // Steel diagonal bracing truss across cantilevered block
      drawLineInt(ctx, x + 2, y + 2, x + w - 2, y + h - 2, 1, '#9abbd4', du);
      drawLineInt(ctx, x + w - 2, y + 2, x + 2, y + h - 2, 1, '#6889a6', du);
      // Top white steel cornice
      ctx.fillStyle = '#e1ecf7';
      ctx.fillRect(x, y, w, 1);
    }

    // West Tower structural steel core spine (x=344..356, topY=136..baseY)
    ctx.fillStyle = out;
    ctx.fillRect(343, 136, 14, baseY - 136);
    ctx.fillStyle = '#47576e';
    ctx.fillRect(344, 137, 7, baseY - 137);
    ctx.fillStyle = '#8fa4bd';
    ctx.fillRect(351, 137, 5, baseY - 137);

    // East Tower structural steel core spine (x=384..396, topY=128..baseY)
    ctx.fillStyle = out;
    ctx.fillRect(383, 128, 14, baseY - 128);
    ctx.fillStyle = '#47576e';
    ctx.fillRect(384, 129, 7, baseY - 129);
    ctx.fillStyle = '#9db3cc';
    ctx.fillRect(391, 129, 5, baseY - 129);

    // Asymmetric cantilevered stacked glass blocks (West x=334..364, East x=376..408)
    drawCantileverBox(334, 144, 28, 30, false);
    drawCantileverBox(336, 188, 26, 28, false);
    drawCantileverBox(335, 232, 29, 32, false);

    drawCantileverBox(376, 134, 30, 32, true);
    drawCantileverBox(378, 180, 30, 30, true);
    drawCantileverBox(376, 224, 32, 36, true);

    // Suspended featherweight steel-truss Skybridge (y=172..182, spanning x=356..384)
    ctx.fillStyle = out;
    ctx.fillRect(356, 173, 28, 10);
    ctx.fillStyle = '#dbe8f5';
    ctx.fillRect(357, 174, 26, 2); // top bridge deck
    ctx.fillStyle = '#4a85a8';
    ctx.fillRect(357, 176, 26, 4); // glass walkway
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(357, 180, 26, 2); // cyan under-truss LED strip
    // Diagonal suspension cables anchoring skybridge to upper tower masts
    drawLineInt(ctx, 354, 140, 370, 174, 1, '#c9ddf0', du);
    drawLineInt(ctx, 386, 132, 370, 174, 1, '#e8f4ff', du);

    // Upper rooftop drone-telemetry truss arch & beacon mast anchored at (371, 128)
    drawLineInt(ctx, 350, 136, 371, 129, 2, out, du);
    drawLineInt(ctx, 390, 129, 371, 129, 2, out, du);
    drawLineInt(ctx, 350, 136, 371, 129, 1, '#cbd5e1', du);
    drawLineInt(ctx, 390, 129, 371, 129, 1, '#e2e8f0', du);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(370, 127, 3, 3);
    ctx.fillStyle = '#fff5cc';
    ctx.fillRect(371, 127, 1, 2);
  }

  function drawCivicCenter(ctx, p, du) {
    // Shenzhen Civic Center (市民中心): x=468..626, y=228..278
    // Sweeping crimson-gold "Roc Wings" roof + central glass drum + blue/yellow wings
    const cx = 547;
    const baseY = 278;
    const out = outCol(p);

    // Broad stone civic podium steps (x=472..622, y=268..278)
    ctx.fillStyle = out;
    ctx.fillRect(472, 268, 150, 11);
    ctx.fillStyle = '#6c7787';
    ctx.fillRect(473, 269, 74, 9);
    ctx.fillStyle = '#9aa6b8';
    ctx.fillRect(547, 269, 74, 9);
    ctx.fillStyle = '#dde6f0';
    ctx.fillRect(473, 269, 148, 2);

    // Left Blue-Slate Civic Wing (x=486..522, y=246..270)
    ctx.fillStyle = out;
    ctx.fillRect(485, 245, 38, 25);
    ctx.fillStyle = '#2d4d73';
    ctx.fillRect(486, 246, 36, 23);
    ctx.fillStyle = '#4c7fb0';
    ctx.fillRect(504, 246, 18, 23);
    for (let wx = 489; wx < 519; wx += 6) {
      ctx.fillStyle = '#9be7ff';
      ctx.fillRect(wx, 250, 3, 14);
    }

    // Right Golden-Amber Civic Wing (x=572..608, y=246..270)
    ctx.fillStyle = out;
    ctx.fillRect(571, 245, 38, 25);
    ctx.fillStyle = '#9c6e24';
    ctx.fillRect(572, 246, 16, 23);
    ctx.fillStyle = '#d9a43b';
    ctx.fillRect(588, 246, 20, 23);
    for (let wx = 575; wx < 605; wx += 6) {
      ctx.fillStyle = '#ffe599';
      ctx.fillRect(wx, 250, 3, 14);
    }

    // Central Circular Glass Drum Atrium (x=532..562, y=236..270)
    ctx.fillStyle = out;
    ctx.fillRect(531, 235, 32, 35);
    ctx.fillStyle = '#3d637d';
    ctx.fillRect(532, 236, 15, 33);
    ctx.fillStyle = '#6da4c4';
    ctx.fillRect(547, 236, 14, 33);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(536, 246, 22, 18);
    ctx.fillStyle = '#fff5d4';
    ctx.fillRect(541, 248, 12, 6);

    // Towering Crimson-Gold "Roc Wings" (大鹏展翅) Gull-Wing Canopy (x=468..626, y=228..248)
    const wingsOuter = [
      [466, 228], [506, 234], [547, 237], [588, 234], [628, 228],
      [622, 240], [586, 244], [547, 246], [508, 244], [472, 240]
    ];
    fillIntPoly(ctx, du, wingsOuter, out);

    // Shaded crimson underside & bright coral-scarlet upper wing surface
    fillIntPoly(ctx, du, [
      [470, 230], [508, 236], [547, 239], [586, 236], [624, 230],
      [620, 239], [585, 243], [547, 245], [509, 243], [474, 239]
    ], '#a62632');
    fillIntPoly(ctx, du, [
      [470, 230], [508, 235], [547, 238], [586, 235], [624, 230],
      [622, 235], [586, 239], [547, 241], [508, 239], [472, 235]
    ], '#de4049');

    // Sunlit right wing coral-gold highlight & golden trim edge
    drawLineInt(ctx, 547, 238, 586, 235, 2, '#ff7b6b', du);
    drawLineInt(ctx, 586, 235, 624, 229, 2, '#ffd166', du);
    drawLineInt(ctx, 470, 229, 508, 235, 1, '#f5ba5b', du);
    drawLineInt(ctx, 508, 235, 547, 238, 1, '#f5ba5b', du);

    // Underside structural colonnade steel struts supporting wings
    const strutXs = [480, 502, 526, 568, 592, 614];
    for (let i = 0; i < strutXs.length; i++) {
      drawLineInt(ctx, strutXs[i], 243, strutXs[i], 269, 1, '#c4ced9', du);
    }
  }

  function drawPingAnFinanceCenter(ctx, p, du) {
    // Ping An Finance Center (平安金融中心): x=648..708 (cx=678), topY=40, baseY=272
    const cx = 678;
    const topY = 40;
    const crownBaseY = 98;
    const baseY = 272;
    const out = outCol(p);

    function shaftHalfW(y) {
      if (y <= 66) return 1; // needle spire
      if (y <= crownBaseY) {
        const u = (y - 66) / (crownBaseY - 66);
        return Math.max(2, Math.round(2 + u * 16)); // faceted pyramid crown
      }
      const v = (y - crownBaseY) / (baseY - crownBaseY);
      return Math.round(18 + v * 12); // 18..30 -> full width 60px (648..708)
    }

    // 1. Podium Plaza Base (x=642..714, y=254..274)
    ctx.fillStyle = out;
    ctx.fillRect(641, 253, 74, 21);
    ctx.fillStyle = '#33465e';
    ctx.fillRect(642, 254, 36, 19);
    ctx.fillStyle = '#6885a3';
    ctx.fillRect(678, 254, 35, 19);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(646, 260, 62, 5);

    // 2. Crisp dark outer silhouette from spire tip y=40 down to y=272
    ctx.fillStyle = out;
    for (let y = topY; y <= baseY; y++) {
      const hw = shaftHalfW(y);
      ctx.fillRect(cx - hw - 1, y, hw * 2 + 2, 1);
    }

    // 3. Recessed blue-cyan curtain wall body + sunlit right bevel
    for (let y = 66; y < baseY; y++) {
      const hw = shaftHalfW(y);
      const leftW = Math.max(1, Math.floor(hw * 0.78));
      const midW = Math.max(1, Math.floor(hw * 0.65));
      const rightW = Math.max(1, hw * 2 - leftW - midW);

      ctx.fillStyle = '#1f364d';
      ctx.fillRect(cx - hw, y, leftW, 1);
      ctx.fillStyle = '#345e80';
      ctx.fillRect(cx - hw + leftW, y, midW, 1);
      ctx.fillStyle = '#6ca7c9';
      ctx.fillRect(cx - hw + leftW + midW, y, rightW, 1);
    }

    // 4. Horizontal office spandrels & warm/cyan illuminated window bands
    for (let fy = 104; fy < baseY - 12; fy += 6) {
      const hw = shaftHalfW(fy);
      ctx.fillStyle = '#152536';
      ctx.fillRect(cx - hw + 2, fy + 4, hw * 2 - 4, 1);
      if (fy % 18 === 0) {
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(cx - hw + 4, fy + 1, hw * 2 - 8, 2);
      } else if (fy % 12 === 0) {
        ctx.fillStyle = '#67e8f9';
        ctx.fillRect(cx - hw + 4, fy + 1, hw * 2 - 8, 2);
      }
    }

    // 5. Iconic 8-ribbed tapered stainless steel exoskeleton piers (key architectural signature!)
    const pierOffsets = [-0.94, -0.44, 0.44, 0.94];
    for (let i = 0; i < pierOffsets.length; i++) {
      const ratio = pierOffsets[i];
      const isRightLit = ratio > 0;
      const colMain = isRightLit ? '#dce8f5' : '#859cb8';
      const colHi = isRightLit ? '#ffdcb3' : '#b8cde0';
      for (let y = 68; y < baseY; y++) {
        const hw = shaftHalfW(y);
        const px = Math.round(cx + hw * ratio);
        const pw = hw > 14 ? 3 : 2;
        ctx.fillStyle = colMain;
        ctx.fillRect(px - 1, y, pw, 1);
        ctx.fillStyle = colHi;
        ctx.fillRect(px + (isRightLit ? pw - 1 : 0), y, 1, 1);
      }
    }

    // 6. Faceted crown collars & slender tapered steel spire (y=40..68)
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(cx - 16, 98, 32, 2);
    ctx.fillRect(cx - 8, 82, 16, 2);
    ctx.fillStyle = '#b8cde0';
    ctx.fillRect(cx - 1, 40, 2, 28);
    ctx.fillStyle = '#fff8e0';
    ctx.fillRect(cx, 40, 1, 24);
    ctx.fillStyle = '#ff6b7a';
    ctx.fillRect(cx - 1, 39, 2, 2); // aviation warning tip
  }

  function drawKK100(ctx, p, du) {
    // KK100 (京基100): x=816..866 (cx=841), topY=82, baseY=272
    // Parabolic arched fountainhead glass skyscraper
    const cx = 841;
    const topY = 82;
    const baseY = 272;
    const out = outCol(p);

    function kkHalfW(y) {
      if (y < 126) {
        const u = Math.max(0, (y - topY) / (126 - topY));
        return Math.max(4, Math.round(4 + Math.sqrt(u) * 20)); // sweeping curved arch crown!
      }
      const v = (y - 126) / (baseY - 126);
      return Math.round(24 + v * 1); // 24..25 -> full width 50px (816..866)
    }

    ctx.fillStyle = out;
    for (let y = topY - 1; y <= baseY; y++) {
      const hw = kkHalfW(y);
      ctx.fillRect(cx - hw - 1, y, hw * 2 + 2, 1);
    }

    for (let y = topY; y < baseY; y++) {
      const hw = kkHalfW(y);
      const leftW = Math.max(2, Math.floor(hw * 0.72));
      const midW = Math.max(2, Math.floor(hw * 0.70));
      const rightW = Math.max(1, hw * 2 - leftW - midW);

      ctx.fillStyle = '#24415c';
      ctx.fillRect(cx - hw, y, leftW, 1);
      ctx.fillStyle = '#407596';
      ctx.fillRect(cx - hw + leftW, y, midW, 1);
      ctx.fillStyle = '#7fc2d9';
      ctx.fillRect(cx - hw + leftW + midW, y, rightW, 1);

      // Sunlit golden-coral rim along right arch curve
      ctx.fillStyle = '#ffd9b3';
      ctx.fillRect(cx + hw - 1, y, 1, 1);
    }

    // Horizontal cyber-LED glass bands & white curved arch ribs
    for (let fy = 92; fy < baseY - 6; fy += 6) {
      const hw = kkHalfW(fy);
      ctx.fillStyle = '#182b3d';
      ctx.fillRect(cx - hw + 2, fy + 4, hw * 2 - 4, 1);
      if (fy % 18 === 0) {
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(cx - hw + 3, fy + 1, hw * 2 - 6, 2);
      } else if (fy % 12 === 0) {
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(cx - hw + 4, fy + 1, Math.max(4, hw - 4), 2);
      }
    }

    // Signature curved white steel arch exoskeleton ribs meeting at top crown
    for (let y = topY; y < baseY; y++) {
      const hw = kkHalfW(y);
      const ribIn = Math.round(hw * 0.45);
      ctx.fillStyle = '#c4d4e3';
      ctx.fillRect(cx - hw + 1, y, 1, 1);
      ctx.fillRect(cx - ribIn, y, 1, 1);
      ctx.fillStyle = '#f0f7ff';
      ctx.fillRect(cx + ribIn, y, 1, 1);
      ctx.fillRect(cx + hw - 2, y, 1, 1);
    }
    ctx.fillStyle = '#fff5d6';
    ctx.fillRect(cx - 4, topY, 8, 2);
  }

  function drawShunHingSquare(ctx, p) {
    // Shun Hing Square (地王大厦): x=884..932 (cx=908), topY=104, baseY=274
    const cx = 908;
    const x0 = 884;
    const w = 48;
    const topY = 104;
    const roofY = 136;
    const baseY = 274;
    const out = outCol(p);

    // Side wing slabs (x=884..894 & 922..932, y=154..274)
    ctx.fillStyle = out;
    ctx.fillRect(x0 - 1, 153, w + 2, baseY - 153);
    ctx.fillStyle = '#1d474d';
    ctx.fillRect(x0, 154, 12, baseY - 154);
    ctx.fillStyle = '#5da8a3';
    ctx.fillRect(x0 + 36, 154, 12, baseY - 154);

    // Main central emerald-teal slab (x=890..926, y=136..274)
    ctx.fillStyle = out;
    ctx.fillRect(889, roofY - 1, 38, baseY - roofY + 1);
    ctx.fillStyle = '#235459';
    ctx.fillRect(890, roofY, 16, baseY - roofY);
    ctx.fillStyle = '#3b8082';
    ctx.fillRect(906, roofY, 12, baseY - roofY);
    ctx.fillStyle = '#7ec4be';
    ctx.fillRect(918, roofY, 8, baseY - roofY);
    ctx.fillStyle = '#ffd9b0';
    ctx.fillRect(925, roofY, 1, baseY - roofY);

    // Crisp horizontal floor bands & warm office windows
    for (let fy = roofY + 6; fy < baseY - 6; fy += 6) {
      ctx.fillStyle = '#163438';
      ctx.fillRect(891, fy + 3, 34, 1);
      ctx.fillStyle = (fy % 18 === 0) ? '#ffe08f' : '#9be8e0';
      ctx.fillRect(893, fy, 30, 2);
    }

    // Stepped crown podium & iconic twin broadcast spires (x=899 & 917, y=104..136)
    ctx.fillStyle = out;
    ctx.fillRect(893, 128, 30, 9);
    ctx.fillStyle = '#c4d4de';
    ctx.fillRect(894, 129, 28, 7);
    ctx.fillStyle = '#fff5d6';
    ctx.fillRect(894, 129, 28, 2);

    const needles = [899, 917];
    for (let i = 0; i < needles.length; i++) {
      const nx = needles[i];
      ctx.fillStyle = out;
      ctx.fillRect(nx - 2, topY, 4, 28);
      for (let sy = topY; sy < 128; sy += 6) {
        ctx.fillStyle = ((sy / 6) & 1) === 0 ? '#f0f6fa' : '#d64747';
        ctx.fillRect(nx - 1, sy, 2, 4);
      }
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(nx - 1, topY, 2, 2);
    }
  }

  function drawTencentBinhai(ctx, p, du) {
    // Tencent Binhai Building (腾讯滨海大厦): x=1018..1096, topY=122, baseY=276
    // Two asymmetric glass towers linked by 3 horizontal skybridges (y=156, 198, 240)
    const out = outCol(p);
    const baseY = 276;

    function drawTowerShaft(tx, tw, topY) {
      const h = baseY - topY;
      ctx.fillStyle = out;
      ctx.fillRect(tx - 1, topY - 1, tw + 2, h + 1);
      ctx.fillStyle = '#20374f';
      ctx.fillRect(tx, topY, Math.floor(tw * 0.45), h);
      ctx.fillStyle = '#386285';
      ctx.fillRect(tx + Math.floor(tw * 0.45), topY, Math.floor(tw * 0.35), h);
      ctx.fillStyle = '#75b0cf';
      ctx.fillRect(tx + Math.floor(tw * 0.80), topY, Math.ceil(tw * 0.20), h);
      ctx.fillStyle = '#ffd9b0';
      ctx.fillRect(tx + tw - 1, topY, 1, h);
      ctx.fillStyle = '#e0eef7';
      ctx.fillRect(tx, topY, tw, 2);

      // Diagonal architectural brace lines + LED louver windows
      for (let fy = topY + 6; fy < baseY - 6; fy += 6) {
        ctx.fillStyle = '#18283b';
        ctx.fillRect(tx + 1, fy + 4, tw - 2, 1);
        ctx.fillStyle = (fy % 12 === 0) ? '#38bdf8' : '#ffe08f';
        ctx.fillRect(tx + 3, fy + 1, tw - 6, 2);
      }
    }

    // West tall tower (1018..1048, topY=122) & East tower (1068..1096, topY=144)
    drawTowerShaft(1018, 30, 122);
    drawTowerShaft(1068, 28, 144);

    // Rooftop comms masts synced to map-config.js beacons (1036, 122) & (1078, 122)
    ctx.fillStyle = out;
    ctx.fillRect(1035, 119, 3, 4);
    ctx.fillRect(1077, 121, 3, 24);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(1036, 120, 1, 3);
    ctx.fillRect(1078, 122, 1, 22);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(1035, 121, 3, 2);
    ctx.fillRect(1077, 121, 3, 2);

    // Three Horizontal Connecting Skybridges spanning across the central void (x=1042..1074)
    const bridgeYs = [156, 198, 240];
    for (let i = 0; i < bridgeYs.length; i++) {
      const by = bridgeYs[i];
      ctx.fillStyle = out;
      ctx.fillRect(1041, by - 1, 34, 14);
      ctx.fillStyle = '#335978';
      ctx.fillRect(1042, by, 32, 12);
      ctx.fillStyle = '#cde0f0';
      ctx.fillRect(1042, by, 32, 2); // top bridge cornice
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(1042, by + 10, 32, 2); // bottom cyan LED beltway
      // Illuminated skybridge interior windows & diagonal steel trusses
      ctx.fillStyle = (i === 1) ? '#ffe08f' : '#9be7ff';
      ctx.fillRect(1045, by + 3, 26, 5);
      drawLineInt(ctx, 1044, by + 2, 1056, by + 10, 1, '#1c2d42', du);
      drawLineInt(ctx, 1056, by + 2, 1070, by + 10, 1, '#1c2d42', du);
    }
  }

  function drawShenzhenBayBridge(ctx, p, du, sky) {
    // Shenzhen Bay Cable-Stayed Bridge: deck (936,284) -> (982,410), pylon top y=148
    const out = outCol(p);
    const x1 = 936;
    const y1 = 284;
    const x2 = 982;
    const y2 = 410;

    // 1. Water piers supporting the east bay bridge deck
    const pierTs = [0.22, 0.50, 0.78];
    for (let i = 0; i < pierTs.length; i++) {
      const t = pierTs[i];
      const px = Math.round(x1 + (x2 - x1) * t);
      const py = Math.round(y1 + (y2 - y1) * t);
      ctx.fillStyle = out;
      ctx.fillRect(px - 6, py + 2, 14, 12);
      ctx.fillStyle = '#536275';
      ctx.fillRect(px - 5, py + 3, 6, 10);
      ctx.fillStyle = '#9aaac0';
      ctx.fillRect(px + 1, py + 3, 6, 10);
      if (sky && typeof sky.drawWaterReflection === 'function') {
        sky.drawWaterReflection(ctx, px - 5, py + 14, 12, 14, '#1b3447', 0.42, px);
      }
    }

    // 2. Sweeping dual-carriageway cable-stayed deck
    drawLineInt(ctx, x1 - 3, y1 + 2, x2 - 3, y2 + 2, 22, out, du);
    drawLineInt(ctx, x1, y1, x2, y2, 19, '#5e6b7d', du);     // concrete edge girder
    drawLineInt(ctx, x1, y1, x2, y2, 15, '#2b3242', du);     // asphalt lanes
    drawLineInt(ctx, x1 + 7, y1, x2 + 7, y2, 2, '#e3ebf5', du); // sunlit right barrier
    drawLineInt(ctx, x1 - 7, y1, x2 - 7, y2, 2, '#99a8bd', du); // left barrier
    du.drawDashedPath(ctx, [[x1, y1], [x2, y2]], '#e8cf8e', 1, 5, 5);

    // 3. Sculptural Leaning White Cable-Stayed Pylon rising cleanly to y=148
    const pylonX = 955;
    const pylonBaseY = 342;
    const pylonTopY = 148;

    // Fan of taut silver-white harp stay cables (drawn behind pylon core)
    const anchors = [
      [938, 290], [941, 299], [944, 308], [947, 317], [950, 326],
      [960, 355], [964, 366], [968, 377], [973, 389], [978, 401]
    ];
    for (let i = 0; i < anchors.length; i++) {
      const a = anchors[i];
      const topAttachY = pylonTopY + 10 + (i % 5) * 7;
      drawLineInt(ctx, pylonX, topAttachY, a[0], a[1], 1, '#c9d9eb', du);
    }

    // Pylon twin-column concrete A-frame shaft (y=148..342)
    fillIntPoly(ctx, du, [
      [pylonX - 8, pylonBaseY], [pylonX - 3, pylonTopY],
      [pylonX + 3, pylonTopY],  [pylonX + 8, pylonBaseY]
    ], out);
    fillIntPoly(ctx, du, [
      [pylonX - 6, pylonBaseY], [pylonX - 2, pylonTopY + 2],
      [pylonX, pylonTopY + 2],  [pylonX, pylonBaseY]
    ], '#8596ad');
    fillIntPoly(ctx, du, [
      [pylonX, pylonBaseY], [pylonX, pylonTopY + 2],
      [pylonX + 2, pylonTopY + 2], [pylonX + 6, pylonBaseY]
    ], '#e6eef7');
    ctx.fillStyle = '#fff3d6';
    ctx.fillRect(pylonX + 1, pylonTopY + 4, 1, 140);

    // Pylon architectural crossbeam portals & crimson aviation tip
    ctx.fillStyle = out;
    ctx.fillRect(pylonX - 6, 224, 12, 4);
    ctx.fillRect(pylonX - 4, 174, 8, 4);
    ctx.fillStyle = '#e6eef7';
    ctx.fillRect(pylonX - 5, 225, 10, 2);
    ctx.fillRect(pylonX - 3, 175, 6, 2);
    ctx.fillStyle = '#ff6b7a';
    ctx.fillRect(pylonX - 1, pylonTopY - 2, 2, 3);
  }

  // (Nantou Gate structure moved to foregroundProps.nantouGate in sprites.js; Pass 3 draws its stone plinth.)

  // Bespoke Shenzhen Botanical Helpers: Coastal Mangroves & Magenta Bougainvillea (簕杜鹃)
  function drawMangroveCluster(ctx, cx, cy, r, seed, p) {
    const ix = Math.round(cx);
    const iy = Math.round(cy);
    const rad = Math.max(6, Math.round(r || 10));
    const out = outCol(p);

    // Tidal water reflection shadow & submerged gnarled mangrove prop roots
    ctx.fillStyle = '#142a30';
    ctx.globalAlpha = 0.42;
    ctx.fillRect(ix - Math.floor(rad * 0.9), iy + 2, Math.floor(rad * 1.8), 3);
    ctx.globalAlpha = 1;

    ctx.fillStyle = '#402c22';
    for (let k = -2; k <= 2; k++) {
      const rx = ix + k * Math.max(2, Math.floor(rad * 0.32));
      ctx.fillRect(rx, iy - 2, 1, 5 + ((seed + k) & 1));
    }

    // Multi-tiered lush dark-jade coastal mangrove canopy (lit upper-right)
    const cw = Math.floor(rad * 1.9);
    const ch = Math.floor(rad * 0.85);
    const lx = ix - Math.floor(cw * 0.5);
    const ty = iy - ch;

    ctx.fillStyle = out;
    ctx.fillRect(lx - 1, ty, cw + 2, ch);
    ctx.fillRect(lx + 2, ty - 2, Math.max(4, cw - 4), ch + 1);
    ctx.fillStyle = '#18362a';
    ctx.fillRect(lx, ty + 1, cw, ch - 1);
    ctx.fillStyle = '#26543f';
    ctx.fillRect(lx + 3, ty - 1, Math.max(4, cw - 5), ch - 1);
    ctx.fillStyle = '#408057';
    ctx.fillRect(ix - Math.floor(cw * 0.1), ty - 1, Math.max(3, Math.floor(cw * 0.46)), Math.max(2, Math.floor(ch * 0.52)));
    ctx.fillStyle = '#6fb06d';
    ctx.fillRect(ix + 1, ty - 1, Math.max(2, Math.floor(cw * 0.28)), 2);
  }

  function drawBougainvilleaShrub(ctx, cx, cy, w, h, seed, p) {
    const ix = Math.round(cx);
    const iy = Math.round(cy);
    const sw = Math.max(8, Math.round(w || 14));
    const sh = Math.max(5, Math.round(h || 8));
    const lx = ix - Math.floor(sw * 0.5);
    const ty = iy - sh;
    const out = outCol(p);

    // Dark outline & lush emerald foliage cushion
    ctx.fillStyle = out;
    ctx.fillRect(lx - 1, ty, sw + 2, sh + 1);
    ctx.fillRect(lx + 2, ty - 1, Math.max(4, sw - 4), sh + 1);
    ctx.fillStyle = '#1b3d29';
    ctx.fillRect(lx, ty + 1, sw, sh - 1);
    ctx.fillStyle = '#336640';
    ctx.fillRect(lx + 1, ty, sw - 2, sh - 2);

    // Vivid magenta-rose Shenzhen bougainvillea (簕杜鹃) blossom clusters
    ctx.fillStyle = p.bougainvilleaDeep || DEFAULT_PAL.bougainvilleaDeep;
    ctx.fillRect(lx + 1, ty + 1, sw - 2, Math.max(2, sh - 3));
    ctx.fillStyle = p.bougainvillea || p.bougainvilleaMid || DEFAULT_PAL.bougainvillea;
    ctx.fillRect(lx + 2, ty, Math.max(4, sw - 3), Math.max(2, sh - 3));
    ctx.fillStyle = p.bougainvilleaBright || DEFAULT_PAL.bougainvilleaBright;
    for (let bx = lx + 2; bx < lx + sw - 2; bx += 3) {
      ctx.fillRect(bx, ty + ((bx + seed) & 1), 2, 2);
    }
    ctx.fillStyle = p.bougainvilleaRim || DEFAULT_PAL.bougainvilleaRim;
    ctx.fillRect(ix, ty, Math.max(2, Math.floor(sw * 0.25)), 1);
  }

  function drawShenzhenCoastalFlora(ctx, mask, cfg, kits) {
    const p = getPal(cfg);
    const mu = kits.MathUtils;
    const foliage = kits.FoliageKit;
    const trees = [];

    // 1. North-bank & South-bank Coastal Mangroves along Shenzhen Bay seawall edges
    const northMangroves = [36, 54, 120, 312, 326, 728, 748, 768, 788, 1118, 1138, 1160, 1218, 1242, 1262];
    for (let i = 0; i < northMangroves.length; i++) {
      drawMangroveCluster(ctx, northMangroves[i], 287, 7 + (i % 3), 100 + i * 11, p);
    }

    const southMangroves = [
      24, 48, 72, 96, 134, 162,
      244, 274, 304, 336, 368, 398,
      820, 848, 876, 904,
      1052, 1082, 1114, 1146, 1180, 1214, 1248
    ];
    for (let i = 0; i < southMangroves.length; i++) {
      drawMangroveCluster(ctx, southMangroves[i], 403, 9 + (i % 3), 200 + i * 13, p);
    }

    // 2. Tropical Palms (FoliageKit.drawPalm) & Subtropical Trees strictly RegionMask-filtered
    const blockedTags = ['water', 'road', 'plaza', 'building', 'bridge', 'boardwalk', 'cycling'];
    const shoulderTags = ['water', 'road', 'plaza', 'building', 'bridge', 'boardwalk'];

    function pushSafeTree(cx, cy, r, kind, allowCyclingShoulder) {
      const ix = Math.round(cx);
      const iy = Math.round(cy);
      const tags = allowCyclingShoulder ? shoulderTags : blockedTags;
      if (mask && typeof mask.isBlocked === 'function' && mask.isBlocked(ix, iy, tags)) {
        return;
      }
      trees.push({ x: ix, y: iy, r: r, kind: kind });
    }

    // Green verge shoulders of the cycling & bougainvillea strip (y=430, clear of boardwalk 410..428,
    // cycling asphalt 432..442, Binhai Blvd 448..474, and crosswalks 220,480,648,960)
    const stripPalms = [
      38, 92, 148, 192,
      252, 312, 374, 434,
      516, 578, 616,
      686, 744, 804, 868, 922,
      1006, 1068, 1134, 1196, 1250
    ];
    for (let i = 0; i < stripPalms.length; i++) {
      pushSafeTree(stripPalms[i], 430, 8 + (i & 1), 'palm', true);
    }

    // Outer West, East & South lush coastal framing borders (x=0..16, x=1262..1278, y=710..718)
    const borderTrees = [
      { x: 9,    y: 498, r: 10, kind: 'palm' },
      { x: 9,    y: 556, r: 10, kind: 'broadleaf' },
      { x: 9,    y: 620, r: 10, kind: 'palm' },
      { x: 9,    y: 682, r: 11, kind: 'broadleaf' },
      { x: 1270, y: 502, r: 10, kind: 'palm' },
      { x: 1270, y: 564, r: 10, kind: 'broadleaf' },
      { x: 1270, y: 626, r: 10, kind: 'palm' },
      { x: 1270, y: 686, r: 11, kind: 'broadleaf' }
    ];
    for (let i = 0; i < borderTrees.length; i++) {
      pushSafeTree(borderTrees[i].x, borderTrees[i].y, borderTrees[i].r, borderTrees[i].kind, false);
    }

    // Lianhuashan distant hillside forest canopy clusters (organic multi-pixel ridge tufts)
    for (let i = 0; i < 28; i++) {
      const tx = Math.round(430 + mu.hash2D(i * 7 + 3, 420) * 198);
      const ty = Math.round(166 + mu.hash2D(i * 11 + 5, 168) * 42);
      if (tx < 482 && ty < 182) continue;
      if (tx > 588 && ty < 182) continue;
      const cw = 8 + (i % 5);
      ctx.fillStyle = '#1b3a2b';
      ctx.fillRect(tx, ty, cw, 3);
      ctx.fillRect(tx + 2, ty - 2, Math.max(4, cw - 4), 2);
      ctx.fillStyle = '#2d5c40';
      ctx.fillRect(tx + 1, ty, Math.max(4, cw - 2), 2);
      ctx.fillRect(tx + 3, ty - 2, Math.max(2, cw - 5), 2);
      ctx.fillStyle = '#4e8c5b';
      ctx.fillRect(tx + 3, ty - 2, Math.max(2, Math.floor(cw * 0.45)), 1);
    }

    // Y-sort and draw foreground coastal trees
    trees.sort(function (a, b) { return a.y - b.y; });
    for (let i = 0; i < trees.length; i++) {
      const tr = trees[i];
      if (tr.kind === 'palm' && foliage && foliage.drawPalm) {
        foliage.drawPalm(ctx, tr.x, tr.y, tr.r, 500 + i * 13, p);
      } else if (foliage && foliage.drawBroadleaf) {
        foliage.drawBroadleaf(ctx, tr.x, tr.y, tr.r, 600 + i * 17, p, (i & 1) === 0 ? 'green' : 'olive');
      }
    }

    // 3. Vivid Magenta Bougainvillea (簕杜鹃) bushes lining green cycling strip shoulders (y=431 & y=446)
    for (let bx = 24; bx <= 1256; bx += 36) {
      let nearCross = false;
      for (let c = 0; c < CROSSWALK_XS.length; c++) {
        if (Math.abs(bx - CROSSWALK_XS[c]) <= 18) {
          nearCross = true;
          break;
        }
      }
      if (nearCross) continue;
      if (mask && mask.isBlocked(bx, 430, ['water', 'road', 'bridge', 'boardwalk'])) continue;
      drawBougainvilleaShrub(ctx, bx, 431, 14, 6, bx, p);
      drawBougainvilleaShrub(ctx, bx + 16, 446, 13, 5, bx + 9, p);
    }

    // Bottom green border bougainvillea shrubs along y=714
    for (let bx = 28; bx <= 1252; bx += 46) {
      if (mask && mask.isBlocked(bx, 714, blockedTags)) continue;
      drawBougainvilleaShrub(ctx, bx, 716, 16, 6, bx * 3, p);
    }
  }

  // ==========================================================================
  // PASS 3 HELPERS: Reflections, Boardwalk Lamps, Paving, Cyber Grid & Signs
  // ==========================================================================

  function drawShenzhenBayReflections(ctx, sky, du) {
    if (!sky || typeof sky.drawWaterReflection !== 'function') return;

    const drawClipped = function () {
      // Bay Glory & Spring Cocoon soft coastal reflection
      sky.drawWaterReflection(ctx, 54,  291, 44, 34, '#7ac6e8', 0.20, 76);
      sky.drawWaterReflection(ctx, 152, 291, 62, 26, '#c9ddeb', 0.18, 183);

      // Spring Bamboo bullet shimmer
      sky.drawWaterReflection(ctx, 256, 291, 38, 68, '#7ad8f5', 0.24, 275);
      sky.drawWaterReflection(ctx, 266, 293, 18, 52, '#ffe3a8', 0.14, 279);

      // DJI Sky City twin cyan glass reflections
      sky.drawWaterReflection(ctx, 342, 291, 58, 46, '#75cae6', 0.20, 371);

      // Civic Center crimson-gold Roc Wings reflection
      sky.drawWaterReflection(ctx, 494, 291, 106, 26, '#e65a63', 0.22, 547);
      sky.drawWaterReflection(ctx, 520, 292, 54,  18, '#ffd478', 0.18, 551);

      // Ping An Finance Center tall soaring reflection reaching across bay
      sky.drawWaterReflection(ctx, 654, 291, 48, 92, '#8cd6f5', 0.26, 678);
      sky.drawWaterReflection(ctx, 668, 292, 20, 76, '#ffe8b5', 0.16, 682);

      // KK100 & Shun Hing reflections
      sky.drawWaterReflection(ctx, 822, 291, 38, 66, '#78c9eb', 0.22, 841);
      sky.drawWaterReflection(ctx, 892, 291, 32, 54, '#6bd1c7', 0.20, 908);

      // Tencent Binhai dual towers + skybridges reflection
      sky.drawWaterReflection(ctx, 1024, 291, 66, 56, '#72c5f0', 0.22, 1057);
      sky.drawWaterReflection(ctx, 1044, 293, 28, 38, '#ffe099', 0.14, 1061);
    };

    if (du && typeof du.clipPoly === 'function') {
      du.clipPoly(ctx, WATER_POLY, drawClipped);
    } else {
      drawClipped();
    }
  }

  function drawBoardwalkAndRoadwayDetails(ctx, p, terrain) {
    const outline = outCol(p);

    // 1. Coastal Boardwalk timber plank seams (y=412..424)
    ctx.fillStyle = p.boardwalkDark || DEFAULT_PAL.boardwalkDark;
    for (let px = 4; px < 1278; px += 12) {
      ctx.fillRect(px, 412, 1, 13);
    }
    ctx.fillStyle = '#735138';
    ctx.fillRect(0, 418, 1280, 1);

    // 2. Coastal Boardwalk Railing along bay seawall edge (y=408)
    // Framing the Shenzhen Bay Bridge abutment cleanly around x=964..996
    const railOpts = {
      outline: outline,
      curbCol: p.copingLight || DEFAULT_PAL.copingLight,
      railCol: p.railing || DEFAULT_PAL.railing,
      postCol: p.railingDark || DEFAULT_PAL.railingDark,
      postStep: 11,
      height: 8
    };
    terrain.drawRailing(ctx, 4, 408, 964, 408, railOpts);
    terrain.drawRailing(ctx, 1000, 408, 1276, 408, railOpts);

    // Granite coastal viaduct abutment collar seamlessly seating Shenzhen Bay Bridge into seawall
    ctx.fillStyle = outline;
    ctx.fillRect(965, 403, 35, 9);
    ctx.fillStyle = '#5e6b7d';
    ctx.fillRect(966, 404, 33, 7);
    ctx.fillStyle = '#cbd6e3';
    ctx.fillRect(966, 404, 33, 2);
    ctx.fillStyle = '#2b3242';
    ctx.fillRect(972, 406, 21, 5);
    ctx.fillStyle = '#e8cf8e';
    ctx.fillRect(982, 407, 1, 3);

    // Bridge abutment portal bollards at (964, 408) & (1000, 408)
    const abuts = [964, 1000];
    for (let i = 0; i < abuts.length; i++) {
      const ax = abuts[i];
      ctx.fillStyle = outline;
      ctx.fillRect(ax - 2, 398, 5, 11);
      ctx.fillStyle = '#cbd6e3';
      ctx.fillRect(ax - 1, 399, 3, 9);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(ax, 400, 1, 3);
    }

    // 3. Cycling Track Lane Markings (y=436) & Micro Bicycle Stencils
    ctx.fillStyle = '#f5e6cc';
    for (let dx = 12; dx < 1268; dx += 18) {
      let skip = false;
      for (let c = 0; c < CROSSWALK_XS.length; c++) {
        if (Math.abs(dx - CROSSWALK_XS[c]) <= 15) {
          skip = true;
          break;
        }
      }
      if (skip) continue;
      ctx.fillRect(dx, 437, 8, 1);
      // Subtle white bicycle stencil marks every 180px
      if (dx % 180 === 12) {
        ctx.fillStyle = '#f5e6cc';
        ctx.fillRect(dx + 1, 434, 2, 2);
        ctx.fillRect(dx + 5, 434, 2, 2);
        ctx.fillRect(dx + 2, 434, 4, 1);
      }
    }

    // 4. Binhai Blvd Dashed Lane Divider & Pedestrian Zebra Crosswalks (220, 480, 648, 960)
    ctx.fillStyle = '#f0d28c';
    for (let dx = 8; dx < 1272; dx += 18) {
      let skip = false;
      for (let c = 0; c < CROSSWALK_XS.length; c++) {
        if (Math.abs(dx - CROSSWALK_XS[c]) <= 13) {
          skip = true;
          break;
        }
      }
      if (skip) continue;
      ctx.fillRect(dx, 460, 8, 1);
    }

    for (let i = 0; i < CROSSWALK_XS.length; i++) {
      const cx = CROSSWALK_XS[i];
      ctx.fillStyle = '#e8edf2';
      for (let cy = 452; cy <= 467; cy += 4) {
        ctx.fillRect(cx - 8, cy, 16, 2);
      }
    }
  }

  function drawDistrictPavingAndCyberGrid(ctx, p, terrain) {
    const outline = outCol(p);

    // 1. Nantou Ancient Town Cobblestone Street & Heritage Gate Approach (notched cleanly around gate 56..196)
    terrain.drawPavedPlaza(ctx, NANTOU_PLAZA_POLY, {
      baseCol: p.nantouStone || DEFAULT_PAL.nantouStone,
      tileB: p.nantouStoneDark || DEFAULT_PAL.nantouStoneDark,
      tileC: p.nantouStoneLight || DEFAULT_PAL.nantouStoneLight,
      gridCol: '#47403e',
      style: 'cobble',
      cobbleW: 11,
      cobbleH: 6,
      onClipped: function (g) {
        // Ceremonial staggered granite flagstone approach lane from Nantou Gate (cx=126, x=108..144)
        const laneTones = ['#b8aca4', '#a69a92', '#c4b8b0'];
        for (let row = 0, sy = 523; sy < 708; row++, sy += 9) {
          const offset = (row & 1) * 6;
          g.fillStyle = '#5c524f';
          g.fillRect(108, sy, 36, 9);
          for (let col = 0; col < 4; col++) {
            const bx = 109 + col * 11 - (offset > 0 && col > 0 ? 5 : 0);
            const bw = Math.min(10, 143 - bx);
            if (bx >= 143 || bw <= 0) continue;
            g.fillStyle = laneTones[(row + col) % laneTones.length];
            g.fillRect(Math.max(109, bx), sy + 1, bw, 7);
            g.fillStyle = '#d4c8bf';
            g.fillRect(Math.max(109, bx), sy + 1, bw, 1);
          }
        }
        g.fillStyle = '#5c524f';
        g.fillRect(108, 523, 1, 185);
        g.fillRect(143, 523, 1, 185);
      }
    });

    // Grounded granite plinth & threshold contact shadow pad beneath foregroundProps.nantouGate (56..196, y=486..524)
    ctx.fillStyle = outline;
    ctx.globalAlpha = 0.30;
    ctx.fillRect(58, 519, 138, 5);
    ctx.globalAlpha = 1;
    ctx.fillStyle = outline;
    ctx.fillRect(57, 486, 138, 37);
    ctx.fillStyle = '#857b75';
    ctx.fillRect(58, 487, 136, 35);
    ctx.fillStyle = '#b5aaa1';
    ctx.fillRect(58, 520, 136, 2);
    ctx.fillStyle = '#d4c8bf';
    ctx.fillRect(112, 521, 28, 3);

    // Grounded stone pads beneath Nantou Maker Cafe (248, 482..524) & Oyster Grill Stall (118, 602..644)
    ctx.fillStyle = outline;
    ctx.fillRect(243, 482, 82, 44);
    ctx.fillStyle = '#94867c';
    ctx.fillRect(244, 483, 80, 42);
    ctx.fillStyle = '#c4b6aa';
    ctx.fillRect(244, 483, 80, 2);

    ctx.fillStyle = outline;
    ctx.fillRect(114, 602, 66, 44);
    ctx.fillStyle = '#73655e';
    ctx.fillRect(115, 603, 64, 42);
    ctx.fillStyle = '#a6948a';
    ctx.fillRect(115, 603, 64, 2);

    // 2. Talent Park Coastal Sandstone Plaza + Star-Compass Medallion (440..815, 474..594)
    terrain.drawPavedPlaza(ctx, TALENT_PARK_POLY, {
      baseCol: p.plazaTileA || DEFAULT_PAL.plazaTileA,
      tileB: p.plazaTileB || DEFAULT_PAL.plazaTileB,
      tileC: p.plazaTileC || DEFAULT_PAL.plazaTileC,
      stepX: 20,
      stepY: 14,
      style: 'isometric',
      gridCol: p.plazaGrid || DEFAULT_PAL.plazaGrid,
      gridStep: 18,
      onClipped: function (g) {
        // Inlaid Talent Park Star-Compass Medallion centered at (616, 548)
        const mcx = 616;
        const mcy = 548;
        g.strokeStyle = '#384354';
        g.lineWidth = 3;
        g.beginPath();
        g.ellipse(mcx, mcy, 58, 28, 0, 0, Math.PI * 2);
        g.stroke();

        g.strokeStyle = p.neonCyan || p.szAccent || DEFAULT_PAL.neonCyan;
        g.lineWidth = 1;
        g.beginPath();
        g.ellipse(mcx, mcy, 54, 25, 0, 0, Math.PI * 2);
        g.stroke();

        g.strokeStyle = '#dce6f2';
        g.beginPath();
        g.ellipse(mcx, mcy, 34, 16, 0, 0, Math.PI * 2);
        g.stroke();

        // Subtle compass rays
        g.strokeStyle = '#627185';
        const rays = [0, 0.785, 1.57, 2.356];
        for (let r = 0; r < rays.length; r++) {
          const ang = rays[r];
          g.beginPath();
          g.moveTo(Math.round(mcx - Math.cos(ang) * 50), Math.round(mcy - Math.sin(ang) * 23));
          g.lineTo(Math.round(mcx + Math.cos(ang) * 50), Math.round(mcy + Math.sin(ang) * 23));
          g.stroke();
        }
      }
    });

    // Grounded high-tech steel/granite pads under Drone Kiosk (544, 476..514) & Tea Lab Kiosk (716, 476..514)
    const talentPads = [[540, 476, 56, 40], [712, 476, 54, 40]];
    for (let i = 0; i < talentPads.length; i++) {
      const tp = talentPads[i];
      ctx.fillStyle = outline;
      ctx.fillRect(tp[0], tp[1], tp[2], tp[3]);
      ctx.fillStyle = '#536073';
      ctx.fillRect(tp[0] + 1, tp[1] + 1, tp[2] - 2, tp[3] - 2);
      ctx.fillStyle = p.neonCyan || DEFAULT_PAL.neonCyan;
      ctx.fillRect(tp[0] + 2, tp[1] + tp[3] - 3, tp[2] - 4, 1);
    }

    // Crisp stone steps separating Talent Park (y=594) from Huaqiangbei (y=598)
    ctx.fillStyle = outline;
    ctx.fillRect(440, 593, 375, 6);
    ctx.fillStyle = '#7b8494';
    ctx.fillRect(440, 594, 375, 4);
    ctx.fillStyle = '#b8c3d1';
    ctx.fillRect(440, 594, 375, 1);
    ctx.fillStyle = p.neonCyan || DEFAULT_PAL.neonCyan;
    for (let lx = 468; lx < 800; lx += 44) {
      ctx.fillRect(lx, 596, 12, 1);
    }

    // 3. Huaqiangbei Cyber-Alley Neon Grid Paving (440..815, 598..708)
    const cyanCol = p.neonCyan || DEFAULT_PAL.neonCyan;
    const pinkCol = p.neonPink || DEFAULT_PAL.neonPink;
    terrain.drawPavedPlaza(ctx, HUAQIANGBEI_POLY, {
      baseCol: p.hqbMid || DEFAULT_PAL.hqbMid,
      tileB: p.hqbDark || DEFAULT_PAL.hqbDark,
      tileC: p.hqbLight || DEFAULT_PAL.hqbLight,
      stepX: 22,
      stepY: 14,
      style: 'orthogonal',
      gridCol: '#181e2b',
      onClipped: function (g) {
        // Cyber-alley glowing cyan & magenta circuit-board floor grid traces
        g.fillStyle = cyanCol;
        g.globalAlpha = 0.28;
        g.fillRect(442, 650, 371, 2);
        g.fillRect(442, 682, 371, 2);
        for (let gx = 466; gx < 806; gx += 66) {
          g.fillRect(gx, 600, 1, 106);
          // Subtle glowing circuit intersection nodes
          g.fillStyle = '#9be7ff';
          g.fillRect(gx - 1, 649, 3, 3);
          g.fillRect(gx - 1, 681, 3, 3);
          g.fillStyle = cyanCol;
        }
        g.fillStyle = pinkCol;
        g.globalAlpha = 0.24;
        g.fillRect(442, 666, 371, 1);
        g.fillRect(626, 600, 2, 106);
        g.globalAlpha = 1;
      }
    });

    // Grounded neon-trimmed pads under Huaqiang Arcade (492, 590..644) & Robotics Showroom (684, 594..644)
    ctx.fillStyle = outline;
    ctx.fillRect(488, 602, 96, 44);
    ctx.fillStyle = '#2d374a';
    ctx.fillRect(489, 603, 94, 42);
    ctx.fillStyle = pinkCol;
    ctx.fillRect(490, 643, 92, 2);

    ctx.fillStyle = outline;
    ctx.fillRect(680, 604, 84, 42);
    ctx.fillStyle = '#2d374a';
    ctx.fillRect(681, 605, 82, 40);
    ctx.fillStyle = cyanCol;
    ctx.fillRect(682, 643, 80, 2);

    // 4. Sea World Coastal Plaza & Maritime Compass Medallion (815..1260, 474..596)
    terrain.drawPavedPlaza(ctx, SEAWORLD_PLAZA_POLY, {
      baseCol: p.seaTileA || DEFAULT_PAL.seaTileA,
      tileB: p.seaTileB || DEFAULT_PAL.seaTileB,
      tileC: p.seaTileC || DEFAULT_PAL.seaTileC,
      stepX: 20,
      stepY: 14,
      style: 'orthogonal',
      gridCol: '#695f56',
      onClipped: function (g) {
        // Warm teak timber marina deck terrace around Sea World Bar (886..986, 478..536)
        g.fillStyle = '#7d5b40';
        g.fillRect(886, 478, 100, 58);
        g.fillStyle = '#634630';
        for (let py = 484; py < 536; py += 6) {
          g.fillRect(886, py, 100, 1);
        }
        g.fillStyle = '#bfa892';
        g.fillRect(886, 478, 100, 2);

        // Nautical Maritime Compass Rose inlaid at Sea World Plaza center (1054, 544)
        const ncx = 1054;
        const ncy = 544;
        g.strokeStyle = '#5c5249';
        g.lineWidth = 3;
        g.beginPath();
        g.ellipse(ncx, ncy, 48, 24, 0, 0, Math.PI * 2);
        g.stroke();
        g.strokeStyle = '#d4c6b6';
        g.lineWidth = 1;
        g.beginPath();
        g.ellipse(ncx, ncy, 44, 21, 0, 0, Math.PI * 2);
        g.stroke();
        g.fillStyle = cyanCol;
        g.fillRect(ncx - 3, ncy - 2, 6, 4);
      }
    });

    // Grounded pad under 24H Mini Store (1180, 488..528)
    ctx.fillStyle = outline;
    ctx.fillRect(1176, 488, 50, 42);
    ctx.fillStyle = '#5c6675';
    ctx.fillRect(1177, 489, 48, 40);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(1178, 527, 46, 2);

    // 5. Dongmen Night Food Market Court (815..1260, 596..708)
    ctx.fillStyle = outline;
    ctx.fillRect(815, 594, 445, 4);
    ctx.fillStyle = '#b3a394';
    ctx.fillRect(815, 595, 445, 2);

    terrain.drawPavedPlaza(ctx, DONGMEN_YARD_POLY, {
      baseCol: p.dongmenYard || DEFAULT_PAL.dongmenYard,
      tileB: '#4e454a',
      tileC: '#6b6064',
      stepX: 18,
      stepY: 12,
      style: 'orthogonal',
      gridCol: '#3c3438',
      onClipped: function (g) {
        // Textured staggered warm stone flagstone promenade aisle (y=650..682)
        const aisleTones = ['#75686b', '#6b5e61', '#7d6f72', '#64585b'];
        g.fillStyle = '#473d41';
        g.fillRect(818, 650, 440, 32);
        for (let row = 0, ay = 650; ay < 682; row++, ay += 8) {
          const shift = (row & 1) * 9;
          for (let col = 0, ax = 818 - shift; ax < 1258; col++, ax += 18) {
            const x0 = Math.max(818, ax + 1);
            const w = Math.min(17, 1258 - x0);
            if (w <= 0) continue;
            g.fillStyle = aisleTones[(row * 3 + col) % aisleTones.length];
            g.fillRect(x0, ay + 1, w, 6);
            g.fillStyle = '#8c7d80';
            g.fillRect(x0, ay + 1, w, 1);
          }
        }
      }
    });

    // Grounded stall pads under Coconut Chicken (988, 600..644) & Seafood BBQ (1118, 600..644)
    const dongPads = [[984, 600, 66, 46], [1114, 600, 64, 46]];
    for (let i = 0; i < dongPads.length; i++) {
      const dp = dongPads[i];
      ctx.fillStyle = outline;
      ctx.fillRect(dp[0], dp[1], dp[2], dp[3]);
      ctx.fillStyle = '#695b58';
      ctx.fillRect(dp[0] + 1, dp[1] + 1, dp[2] - 2, dp[3] - 2);
      ctx.fillStyle = '#e0a656';
      ctx.fillRect(dp[0] + 2, dp[1] + dp[3] - 3, dp[2] - 4, 1);
    }
  }

  function drawSleekCoastalLedLamp(ctx, x, y, outline) {
    const ix = Math.round(x);
    const iy = Math.round(y);

    ctx.fillStyle = outline;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(ix - 2, iy, 8, 3);
    ctx.globalAlpha = 1;

    // Sleek tapered dark-silver coastal smart LED column + bollard glow collar at y=414
    ctx.fillStyle = outline;
    ctx.fillRect(ix - 2, iy - 4, 6, 5);
    ctx.fillRect(ix - 1, iy - 24, 4, 22);
    ctx.fillStyle = '#475569';
    ctx.fillRect(ix, iy - 23, 2, 21);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(ix + 1, iy - 22, 1, 19);
    // Cyan smart-pole vertical light stripe & glowing bollard collar (synced with flickerLights y=414)
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(ix, iy - 16, 1, 8);
    ctx.fillRect(ix - 1, iy - 3, 4, 2);
    ctx.fillStyle = '#7ef5eb';
    ctx.fillRect(ix, iy - 3, 2, 1);

    // Curved cantilevered LED light wing
    ctx.fillStyle = outline;
    ctx.fillRect(ix - 1, iy - 26, 10, 4);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(ix, iy - 25, 8, 2);
    ctx.fillStyle = '#ffe599';
    ctx.fillRect(ix + 2, iy - 23, 6, 2);
    ctx.fillStyle = '#fffbe8';
    ctx.fillRect(ix + 3, iy - 23, 4, 1);
  }

  function drawLanternGarlandsAndFixtures(ctx, mask, cfg, p, terrain, arch) {
    const outline = outCol(p);
    const glow = p.lampGlow || DEFAULT_PAL.lampGlow;

    // 1. Sleek LED Coastal Lampposts along Mangrove Boardwalk (y=414, synced with flickerLights)
    for (let i = 0; i < BOARDWALK_LAMP_XS.length; i++) {
      drawSleekCoastalLedLamp(ctx, BOARDWALK_LAMP_XS[i], 414, outline);
    }

    // 2. Modern district lamps along Talent Park, Huaqiangbei & Sea World borders
    const modernLamps = [
      [446, 492], [802, 492],
      [446, 622], [806, 622],
      [826, 492], [1138, 492], [1246, 492]
    ];
    for (let i = 0; i < modernLamps.length; i++) {
      arch.drawStreetlampPost(ctx, modernLamps[i][0], modernLamps[i][1], {
        style: 'modern', outline: outline, lampGlow: glow, postCol: '#4a5768', armDir: (i & 1) === 0 ? 1 : -1
      });
    }

    // 3. Traditional Lingnan stone lanterns in Nantou Ancient Town
    const stoneLanterns = [
      [46, 516], [202, 516], [34, 694], [244, 694]
    ];
    for (let i = 0; i < stoneLanterns.length; i++) {
      arch.drawStreetlampPost(ctx, stoneLanterns[i][0], stoneLanterns[i][1], {
        style: 'stoneLantern', outline: outline, lampGlow: glow,
        stoneDark: '#69625d', stoneLight: '#bfb5aa'
      });
    }

    // 4. Draped festival lantern garlands overhead at Nantou Oyster Market & Dongmen Food Stalls
    function drawFestivalGarland(x0, x1, yTop, poleXs) {
      for (let i = 0; i < poleXs.length; i++) {
        ctx.fillStyle = outline;
        ctx.fillRect(poleXs[i], yTop, 3, 45);
        ctx.fillStyle = '#6e442c';
        ctx.fillRect(poleXs[i] + 1, yTop + 1, 1, 43);
      }
      ctx.fillStyle = outline;
      ctx.fillRect(x0, yTop + 1, x1 - x0, 1);
      for (let lx = x0 + 8; lx <= x1 - 12; lx += 14) {
        const sag = Math.round(Math.sin(((lx - x0) / Math.max(1, x1 - x0)) * Math.PI) * 3);
        const ly = yTop + 2 + sag;
        ctx.fillStyle = outline;
        ctx.fillRect(lx - 1, ly, 7, 7);
        ctx.fillStyle = '#d9382e';
        ctx.fillRect(lx, ly + 1, 5, 5);
        ctx.fillStyle = '#ff9848';
        ctx.fillRect(lx + 1, ly + 2, 3, 3);
        ctx.fillStyle = '#ffe68a';
        ctx.fillRect(lx + 2, ly + 3, 1, 1);
      }
    }

    drawFestivalGarland(96, 198, 575, [96, 196]);
    drawFestivalGarland(964, 1198, 574, [964, 1080, 1196]);

    // Compact red plastic stools tucked cleanly beside Dongmen & Oyster stalls (clear of open aisles!)
    function drawMiniStool(sx, sy) {
      ctx.fillStyle = outline;
      ctx.fillRect(sx, sy, 6, 6);
      ctx.fillStyle = '#99221d';
      ctx.fillRect(sx + 1, sy + 2, 4, 3);
      ctx.fillStyle = '#d93a32';
      ctx.fillRect(sx + 1, sy, 4, 2);
    }
    drawMiniStool(106, 636);
    drawMiniStool(182, 636);
    drawMiniStool(974, 636);
    drawMiniStool(1054, 636);
    drawMiniStool(1104, 636);
    drawMiniStool(1182, 636);

    // West Dongmen Night-Market Outdoor Snack Tables, Parasols & Stone Planters
    // Strictly clear of npc_dm_west_umb (874,652->938,658->896,686) & npc_hqb_east_link (848,648)
    function drawSnackTableSet(cx, cy, umbA, umbB) {
      ctx.fillStyle = outline;
      ctx.globalAlpha = 0.28;
      ctx.fillRect(cx - 10, cy + 4, 20, 4);
      ctx.globalAlpha = 1;

      drawMiniStool(cx - 14, cy - 1);
      drawMiniStool(cx + 9, cy - 1);

      // Folding stainless table with steaming snack bowls & drink bottles
      ctx.fillStyle = outline;
      ctx.fillRect(cx - 1, cy, 2, 6);
      ctx.fillRect(cx - 8, cy - 3, 16, 5);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(cx - 7, cy - 2, 14, 3);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(cx - 5, cy - 2, 3, 2);
      ctx.fillRect(cx + 2, cy - 2, 3, 2);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(cx - 1, cy - 4, 2, 3);

      // Striped market parasol rising cleanly above table (y=cy-14..cy)
      ctx.fillStyle = outline;
      ctx.fillRect(cx - 1, cy - 12, 2, 11);
      ctx.fillRect(cx - 11, cy - 14, 22, 6);
      ctx.fillRect(cx - 7, cy - 16, 14, 3);
      for (let ux = -10; ux <= 6; ux += 4) {
        ctx.fillStyle = (((ux + 10) >> 2) & 1) === 0 ? umbA : umbB;
        ctx.fillRect(cx + ux, cy - 13, 4, 4);
      }
      ctx.fillStyle = umbA;
      ctx.fillRect(cx - 6, cy - 15, 12, 2);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(cx - 3, cy - 15, 5, 1);
    }

    // North-west Dongmen snack court (y=600..627)
    drawSnackTableSet(864, 617, '#e04f44', '#f7ead6');
    drawSnackTableSet(916, 617, '#2f8c87', '#f7ead6');

    // Stone bougainvillea planter on NW Dongmen corner (821..837, y=603..632)
    ctx.fillStyle = outline;
    ctx.fillRect(821, 604, 16, 28);
    ctx.fillStyle = '#9ca3af';
    ctx.fillRect(822, 605, 14, 26);
    ctx.fillStyle = '#1f422b';
    ctx.fillRect(823, 606, 12, 22);
    ctx.fillStyle = p.bougainvillea || DEFAULT_PAL.bougainvillea;
    ctx.fillRect(824, 607, 10, 18);
    ctx.fillStyle = p.bougainvilleaBright || DEFAULT_PAL.bougainvilleaBright;
    ctx.fillRect(825, 608, 4, 4);
    ctx.fillRect(828, 616, 5, 4);

    // Stacked green & amber market beer crates at (938, 618)
    ctx.fillStyle = outline;
    ctx.fillRect(937, 618, 10, 12);
    ctx.fillStyle = '#15803d';
    ctx.fillRect(938, 619, 8, 5);
    ctx.fillStyle = '#b45309';
    ctx.fillRect(938, 625, 8, 4);

    // South-west Dongmen stone flowerbed & crate bench (826..866, y=687..703, clear of y<=686 paths!)
    ctx.fillStyle = outline;
    ctx.fillRect(826, 687, 36, 15);
    ctx.fillStyle = '#9ca3af';
    ctx.fillRect(827, 688, 34, 13);
    ctx.fillStyle = '#1f422b';
    ctx.fillRect(829, 689, 30, 10);
    ctx.fillStyle = p.bougainvillea || DEFAULT_PAL.bougainvillea;
    ctx.fillRect(831, 690, 26, 7);
    ctx.fillStyle = p.bougainvilleaBright || DEFAULT_PAL.bougainvilleaBright;
    ctx.fillRect(834, 691, 6, 3);
    ctx.fillRect(846, 692, 7, 3);

    // 5. Isometric Slatted Benches placed along seawall/plaza edges (strictly clear of spawn, NPCs & cats!)
    const benches = [
      [154, 407], [598, 407], [770, 407], [1114, 407], // Mangrove Boardwalk north seawall overlook
      [450, 504], [674, 578],                           // Talent Park safe pockets
      [374, 480], [824, 530], [1024, 480]               // Nantou & Sea World safe edges
    ];
    for (let i = 0; i < benches.length; i++) {
      arch.drawBench(ctx, benches[i][0], benches[i][1], outline);
    }

    // 6. Clipped Ground Details strictly filtered via RegionMask
    if (terrain && typeof terrain.scatterGroundDetails === 'function') {
      terrain.scatterGroundDetails(ctx, { x: 4, y: 426, w: 1272, h: 290 }, 160, {
        outline: outline,
        boulderDark: '#5d6573',
        boulderLight: '#8e98a8',
        mossCol: '#427d58',
        grassLight: '#5a9966',
        grassDark: '#1f422b',
        boulderEvery: 16,
        blockedTags: ['water', 'road', 'plaza', 'building', 'bridge', 'boardwalk', 'cycling'],
        guardFn: isClearOfFixtures,
        seed: 409
      }, mask);
    }

    // Scattered fallen magenta bougainvillea petals in green verges
    const MathUtils = PixelCity.MathUtils;
    for (let i = 0; i < 120; i++) {
      const gx = 8 + Math.floor(MathUtils.hash2D(i * 11 + 3, 617) * 1264);
      const gy = 427 + Math.floor(MathUtils.hash2D(i * 17 + 7, 733) * 288);
      if (mask && mask.isBlocked(gx, gy, ['water', 'road', 'plaza', 'building', 'bridge', 'boardwalk', 'cycling'])) continue;
      if (!isClearOfFixtures(gx, gy)) continue;
      ctx.fillStyle = (i & 1) === 0 ? (p.bougainvilleaBright || DEFAULT_PAL.bougainvilleaBright) : (p.bougainvilleaRim || DEFAULT_PAL.bougainvilleaRim);
      ctx.fillRect(gx, gy, 2, 1);
    }
  }

  // --------------------------------------------------------------------------
  // Crisp Pixel-Art City Signage (22 Uppercase A-Z 0-9 Signs)
  // --------------------------------------------------------------------------
  function drawSignPlaque(ctx, pf, arch, text, cx, y, opts) {
    const o = opts || {};
    // Always use PixelFont when text contains digits outside {2,4} (e.g., KK100, 24H) or when requested
    const hasMissingMicroDigit = /[01356789]/.test(text);
    const usePF = (o.usePixelFont !== false && (hasMissingMicroDigit || !!o.usePixelFont)) &&
      pf && typeof pf.drawText === 'function';
    const textW = usePF
      ? pf.measureWidth(text, 1, 1)
      : (arch ? arch.measureMicroText(text) : text.length * 4);
    const padX = typeof o.padX === 'number' ? o.padX : 3;
    const w = Math.max(14, textW + padX * 2);
    const h = o.h || 9;
    const x = Math.round(cx - w * 0.5);
    const iy = Math.round(y);
    const frameCol = o.frame || '#12161f';
    const bgCol = o.bg || '#151c29';
    const trimCol = o.trim || '#38bdf8';
    const textCol = o.textCol || '#fff8e6';

    if (o.posts) {
      const postH = o.postH || 6;
      ctx.fillStyle = frameCol;
      ctx.fillRect(x + 2, iy + h, 2, postH);
      ctx.fillRect(x + w - 4, iy + h, 2, postH);
      ctx.fillStyle = '#8b99ab';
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
      pf.drawText(ctx, text, tx, ty, { scale: 1, gap: 1, color: textCol, outlineColor: null });
    } else if (arch && typeof arch.drawMicroText === 'function') {
      arch.drawMicroText(ctx, text, tx, ty, textCol);
    }
  }

  function drawShenzhenSignage(ctx, p, kits) {
    const pf = (kits && kits.PixelFont) || PixelCity.PixelFont || null;
    const arch = (kits && kits.ArchKit) || PixelCity.ArchKit || null;
    const out = outCol(p);

    // 1. North-Bank Skyline Landmark Signs (7)
    drawSignPlaque(ctx, pf, arch, 'BAY GLORY', 76, 259, {
      frame: out, bg: '#152030', trim: '#38bdf8', textCol: '#e0f7ff', padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'SPRING BAMBOO', 275, 256, {
      frame: out, bg: '#152230', trim: '#7ef5eb', textCol: '#ffffff', h: 8, padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'DJI', 371, 160, {
      frame: out, bg: '#141d29', trim: '#38bdf8', textCol: '#fff8e6', usePixelFont: true, padX: 3, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'CIVIC', 547, 267, {
      frame: out, bg: '#2b1218', trim: '#ffd166', textCol: '#fff6d8', usePixelFont: true, h: 8, padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'PING AN', 678, 102, {
      frame: out, bg: '#131d2b', trim: '#ffe08f', textCol: '#ffffff', usePixelFont: true, padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'KK100', 841, 118, {
      frame: out, bg: '#152233', trim: '#38bdf8', textCol: '#e0f7ff', usePixelFont: true, padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'TENCENT', 1057, 146, {
      frame: out, bg: '#132030', trim: '#38bdf8', textCol: '#ffffff', padX: 2, bottomTrim: true
    });

    // 2. Coastal Boardwalk & City Gateway Signs (2)
    drawSignPlaque(ctx, pf, arch, 'SHENZHEN BAY', 328, 381, {
      frame: out, bg: '#142430', trim: '#38bdf8', textCol: '#fff8e6', padX: 3, posts: true, postH: 18, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'SHENZHEN', 614, 381, {
      frame: out, bg: '#142030', trim: '#38bdf8', textCol: '#9be7ff', padX: 3, posts: true, postH: 18, bottomTrim: true
    });

    // 3. Nantou Ancient Town Signs (2; 'NANTOU' plaque baked on foregroundProps.nantouGate)
    drawSignPlaque(ctx, pf, arch, 'MAKER', 285, 471, {
      frame: out, bg: '#1d1c24', trim: '#e09f5a', textCol: '#fff4d6', usePixelFont: true, padX: 3, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'OYSTER', 147, 591, {
      frame: out, bg: '#291512', trim: '#f28b50', textCol: '#fff4d6', usePixelFont: true, padX: 3, bottomTrim: true
    });

    // 4. Talent Park & Huaqiangbei Cyber-Tech Signs (6)
    drawSignPlaque(ctx, pf, arch, 'DRONE', 520, 471, {
      frame: out, bg: '#14212e', trim: '#38bdf8', textCol: '#9be7ff', h: 8, usePixelFont: true, padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'TALENT PARK', 690, 471, {
      frame: out, bg: '#152230', trim: '#38bdf8', textCol: '#fff8e6', h: 8, padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'TEA LAB', 790, 471, {
      frame: out, bg: '#182b26', trim: '#6ad1a8', textCol: '#fff8de', h: 8, padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'ARCADE', 536, 579, {
      frame: out, bg: '#241428', trim: '#eb4b91', textCol: '#ffe8f5', usePixelFont: true, padX: 3, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'HUAQIANGBEI', 632, 579, {
      frame: out, bg: '#141a2b', trim: '#38bdf8', textCol: '#7ef5eb', usePixelFont: true, padX: 3, posts: true, postH: 6, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'ROBOTICS', 722, 582, {
      frame: out, bg: '#132030', trim: '#38bdf8', textCol: '#ffffff', usePixelFont: true, padX: 3, bottomTrim: true
    });

    // 5. Sea World & Dongmen Night Market Signs (4)
    drawSignPlaque(ctx, pf, arch, 'SEA WORLD', 935, 471, {
      frame: out, bg: '#162433', trim: '#38bdf8', textCol: '#fff8e6', usePixelFont: true, padX: 3, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, '24H', 1201, 477, {
      frame: out, bg: '#162629', trim: '#4ade80', textCol: '#fff8de', usePixelFont: true, padX: 3, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'CHICKEN', 1017, 589, {
      frame: out, bg: '#2b1812', trim: '#f5b84c', textCol: '#fff4d6', usePixelFont: true, padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'BBQ', 1146, 589, {
      frame: out, bg: '#2e1414', trim: '#f26444', textCol: '#ffe680', usePixelFont: true, padX: 4, bottomTrim: true
    });
  }

  // ==========================================================================
  // Register 3-Pass SceneComposer Backdrop for 'shenzhen'
  // ==========================================================================
  PixelCity.SceneComposer.defineBackdrop('shenzhen', function (composer, cfg, kits) {
    // ------------------------------------------------------------------------
    // PASS 1: Layout, Coastal Dusk Sky, Hills, Shenzhen Bay & District Masks
    // ------------------------------------------------------------------------
    composer.pass(1, 'layout-and-masks', function (ctx, mask, config, k) {
      const W = config.width || 1280;
      const H = config.height || 720;
      const p = getPal(config);
      const du = (k && k.DrawUtils) || PixelCity.DrawUtils;
      const sky = (k && k.SkyWaterKit) || PixelCity.SkyWaterKit;
      const terrain = (k && k.TerrainKit) || PixelCity.TerrainKit;

      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = 1;

      drawSkyAndAtmosphere(ctx, W, p, du, sky);
      drawCoastalHillsAndRidges(ctx, W, p, du, terrain);
      drawNorthBankAndShenzhenBay(ctx, W, p, du, sky);
      drawSouthBankTerrain(ctx, W, H, p);
      registerShenzhenRegions(mask, config);

      ctx.globalAlpha = 1;
    });

    // ------------------------------------------------------------------------
    // PASS 2: Tech Skyline, Shenzhen Landmarks, Bridge & Coastal Flora
    // ------------------------------------------------------------------------
    composer.pass(2, 'structures-and-foliage', function (ctx, mask, config, k) {
      const p = getPal(config);
      const du = (k && k.DrawUtils) || PixelCity.DrawUtils;
      const sky = (k && k.SkyWaterKit) || PixelCity.SkyWaterKit;
      const arch = (k && k.ArchKit) || PixelCity.ArchKit;

      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = 1;

      drawTechSkylineBackdrop(ctx, arch);
      drawBayGloryFerrisWheel(ctx, p, du);
      drawSpringCocoonStadium(ctx, p, du);
      drawSpringBamboo(ctx, p, du);
      drawDjiSkyCity(ctx, p, du);
      drawCivicCenter(ctx, p, du);
      drawPingAnFinanceCenter(ctx, p, du);
      drawKK100(ctx, p, du);
      drawShunHingSquare(ctx, p);
      drawTencentBinhai(ctx, p, du);
      drawShenzhenBayBridge(ctx, p, du, sky);
      drawShenzhenCoastalFlora(ctx, mask, config || cfg, k || kits);

      ctx.globalAlpha = 1;
    });

    // ------------------------------------------------------------------------
    // PASS 3: Bay Reflections, Boardwalk Railing/Lamps, Plazas, Grid & Signs
    // ------------------------------------------------------------------------
    composer.pass(3, 'micro-details-and-fixtures', function (ctx, mask, config, k) {
      const p = getPal(config);
      const du = (k && k.DrawUtils) || PixelCity.DrawUtils;
      const sky = (k && k.SkyWaterKit) || PixelCity.SkyWaterKit;
      const terrain = (k && k.TerrainKit) || PixelCity.TerrainKit;
      const arch = (k && k.ArchKit) || PixelCity.ArchKit;

      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = 1;

      drawShenzhenBayReflections(ctx, sky, du);
      drawBoardwalkAndRoadwayDetails(ctx, p, terrain);
      drawDistrictPavingAndCyberGrid(ctx, p, terrain);
      drawLanternGarlandsAndFixtures(ctx, mask, config || cfg, p, terrain, arch);
      drawShenzhenSignage(ctx, p, k || kits);

      ctx.globalAlpha = 1;
    });
  });
})(window);
