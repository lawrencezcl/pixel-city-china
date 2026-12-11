/* ==========================================================================
   World Pack: Guangzhou — backdrop-pass1.js
   Pass 1: Golden Dusk Sky over the Pearl River, Baiyun & Yuexiu Mountains,
           North Bank & Flower City Square, Haixinsha Island, Pearl River
           Waterway, South Bank Haizhu Grass Trambed, Roadways, District
           Base Terrains & RegionMask Exclusion Registration
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  PixelCity.CityPasses = PixelCity.CityPasses || {};

  // Default fallback palette matching "Golden Dusk over the Pearl River"
  const DEFAULT_PAL = {
    outline: '#1a1310',

    // Dusk sky bands (upper coral-rose -> golden peach horizon)
    skyTop: '#8e5464',
    skyUpper: '#c77063',
    skyMid: '#e89b6e',
    skyLow: '#f7d09c',

    // Warm sunset clouds
    cloudShade: '#b8686d',
    cloudMid: '#eba57e',
    cloudBright: '#ffe1b0',
    cloudRim: '#fff5dc',

    // Baiyun & Yuexiu mountains (muted sage-teal to deep forest jade)
    farMountain: '#7d928e',
    midMountain: '#5b7f76',
    nearMountain: '#426b5e',
    jadeDeep: '#2a4b40',
    jadeDark: '#365e4f',
    jadeMid: '#4c7965',
    jadeLit: '#719b7b',

    // Pearl River dusk bands
    riverDeep: '#365d6e',
    riverDark: '#467687',
    riverMid: '#5b8fa0',
    riverLight: '#76a6b0',
    riverSparkle: '#fad896',

    // Stone, roads & district ground bases
    graniteCoping: '#c9b49b',
    graniteLight: '#b39f89',
    graniteMid: '#948272',
    graniteDark: '#6b5c53',
    asphalt: '#3b363a',
    asphaltInner: '#464045',
    turfDark: '#395c34',
    turfMid: '#4a7342',
    turfLight: '#5e8a4e',
    slateDark: '#47494f',
    slateMid: '#5a5d63',
    slateLight: '#6e7178',
    sandstoneMid: '#ab9682',
    sandstoneLight: '#c2ad96',
    sandstoneWarm: '#9c8571',
    boardwalkMid: '#85634a',
    boardwalkLight: '#967154',
    boardwalkDark: '#593e2c',
    marketYard: '#70635d',
    marketAisle: '#7d6f67'
  };

  // Dusk cumulus formations framed around skyline spires & upper-right sun (980, 92)
  const DUSK_CLOUDS = [
    { x: 112,  y: 78,  s: 1.15 },
    { x: 248,  y: 56,  s: 1.00 },
    { x: 396,  y: 44,  s: 0.84 },
    { x: 830,  y: 120, s: 0.92 },
    { x: 1142, y: 66,  s: 1.12 },
    { x: 1228, y: 108, s: 0.88 }
  ];

  const WATER_POLY = [
    [0, 290], [525, 290], [540, 304], [730, 304],
    [745, 290], [1280, 290], [1280, 406], [0, 406]
  ];

  // Helper: snap polygon vertices to integers and fill
  function fillIntPoly(ctx, du, pts, col) {
    if (!pts || pts.length < 3) return;
    if (col) ctx.fillStyle = col;
    if (du && typeof du.fillPoly === 'function') {
      const snapped = new Array(pts.length);
      for (let i = 0; i < pts.length; i++) {
        snapped[i] = [Math.round(pts[i][0]), Math.round(pts[i][1])];
      }
      du.fillPoly(ctx, snapped);
      return;
    }
    ctx.beginPath();
    ctx.moveTo(Math.round(pts[0][0]), Math.round(pts[0][1]));
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(Math.round(pts[i][0]), Math.round(pts[i][1]));
    }
    ctx.closePath();
    ctx.fill();
  }

  // --------------------------------------------------------------------------
  // 1. Sky Bands, Bayer Dither Seams, Sun Halo (980, 92), Stars & Clouds
  // --------------------------------------------------------------------------
  function drawSkyAndAtmosphere(ctx, W, p, du, sky) {
    const skyTop = p.skyTop || DEFAULT_PAL.skyTop;
    const skyUpper = p.skyUpper || DEFAULT_PAL.skyUpper;
    const skyMid = p.skyMid || DEFAULT_PAL.skyMid;
    const skyLow = p.skyLow || DEFAULT_PAL.skyLow;

    // 4 stepped dusk bands + Bayer dithered seams extending down to y = 224 behind mountain bases
    if (sky && typeof sky.drawSkyBands === 'function') {
      sky.drawSkyBands(ctx, W, [
        { y: 0,   h: 46, col: skyTop },
        { y: 46,  h: 48, col: skyUpper },
        { y: 94,  h: 54, col: skyMid },
        { y: 148, h: 76, col: skyLow }
      ], [
        { y: 38,  h: 12, col: skyUpper, threshold: 0.65 },
        { y: 86,  h: 12, col: skyMid,   threshold: 0.65 },
        { y: 140, h: 12, col: skyLow,   threshold: 0.65 }
      ]);
    } else {
      ctx.fillStyle = skyTop;   ctx.fillRect(0, 0, W, 46);
      ctx.fillStyle = skyUpper; ctx.fillRect(0, 46, W, 48);
      ctx.fillStyle = skyMid;   ctx.fillRect(0, 94, W, 54);
      ctx.fillStyle = skyLow;   ctx.fillRect(0, 148, W, 76);
    }

    // Subtle upper-sky early twilight stars away from bright solar glare
    if (sky && typeof sky.drawStars === 'function') {
      sky.drawStars(ctx, 16, 8, 820, 62, 26, 41, ['#fff6e8', '#ffd9c2', '#f7e5c6', '#e8c4d0']);
      sky.drawStars(ctx, 1110, 10, 155, 50, 7, 73, ['#fff6e8', '#ffd9c2', '#f7e5c6']);
    }

    // Golden sunset solar halo & luminous 16-bit sun disc at (980, 92)
    if (sky && typeof sky.drawCelestialGlow === 'function') {
      sky.drawCelestialGlow(ctx, 980, 92, [
        { rx: 265, ry: 88, col: '#f7c988', alpha: 0.14 },
        { rx: 184, ry: 62, col: '#ffe2a3', alpha: 0.18 },
        { rx: 112, ry: 38, col: '#fff1c4', alpha: 0.25 },
        { rx: 48,  ry: 21, col: '#fff8db', alpha: 0.36 },
        { rx: 17,  ry: 16, col: '#fff7d6', alpha: 0.85 },
        { rx: 12,  ry: 11, col: '#fffef2', alpha: 0.96 }
      ]);
    }

    // Layered dusk cumulus cloud towers
    if (sky && typeof sky.drawClouds === 'function') {
      sky.drawClouds(ctx, DUSK_CLOUDS, {
        cloudShade: p.cloudShade || DEFAULT_PAL.cloudShade,
        cloudMid: p.cloudMid || DEFAULT_PAL.cloudMid,
        cloudBright: p.cloudBright || DEFAULT_PAL.cloudBright
      });
    }

    // Add sunward upper-right golden rim highlights facing (980, 92)
    if (du && typeof du.fillPixelEllipse === 'function') {
      ctx.fillStyle = p.cloudRim || DEFAULT_PAL.cloudRim;
      for (let i = 0; i < DUSK_CLOUDS.length; i++) {
        const c = DUSK_CLOUDS[i];
        const s = c.s;
        const rimDir = c.x < 980 ? 1 : -1;
        du.fillPixelEllipse(
          ctx,
          Math.round(c.x + rimDir * 14 * s),
          Math.round(c.y - 6 * s),
          Math.max(4, Math.round(20 * s)),
          Math.max(2, Math.round(5 * s))
        );
      }
    }

    // Soft horizon golden-apricot glow band behind northern ridges
    ctx.fillStyle = skyLow;
    ctx.globalAlpha = 0.45;
    ctx.fillRect(0, 198, W, 22);
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // 2. Northern Mountains: Baiyun Mountain (x=0..580) & Yuexiu/Tianhe Ridges
  // --------------------------------------------------------------------------
  function drawNorthernMountains(ctx, W, p, du, terrain) {
    const farCol = p.farMountain || DEFAULT_PAL.farMountain;
    const midCol = p.midMountain || DEFAULT_PAL.midMountain;
    const nearCol = p.nearMountain || DEFAULT_PAL.nearMountain;
    const jadeDeep = p.jadeDeep || DEFAULT_PAL.jadeDeep;
    const jadeDark = p.jadeDark || DEFAULT_PAL.jadeDark;
    const jadeMid = p.jadeMid || DEFAULT_PAL.jadeMid;
    const jadeLit = p.jadeLit || DEFAULT_PAL.jadeLit;

    // Distant Tianhe / Baiyun atmospheric horizon silhouettes across full width
    if (terrain && typeof terrain.drawMountainLayers === 'function') {
      terrain.drawMountainLayers(ctx, [
        { x0: 0,   x1: W,   baseY: 186, amp: 20, col: farCol,  freq: 0.0072, bottomY: 224 },
        { x0: 420, x1: W,   baseY: 196, amp: 13, col: '#698880', freq: 0.0110, bottomY: 224 },
        { x0: 0,   x1: 590, baseY: 170, amp: 24, col: midCol,  freq: 0.0092, bottomY: 224 }
      ]);
    }

    // Subtle atmospheric dusk haze veiling distant Tianhe/Baiyun bases
    ctx.fillStyle = '#d9b59c';
    ctx.globalAlpha = 0.16;
    ctx.fillRect(0, 192, W, 12);
    ctx.globalAlpha = 0.22;
    ctx.fillRect(0, 204, W, 12);
    ctx.globalAlpha = 1;

    // Sculpted Baiyun Mountain ("Moxing Ridge") massif peaking cleanly behind upper cableway (312, 118)
    fillIntPoly(ctx, du, [
      [0, 222], [0, 144], [38, 126], [84, 114], [128, 124], [174, 108],
      [226, 98], [268, 92], [308, 82], [336, 98], [362, 116], [406, 134],
      [464, 162], [526, 186], [580, 216], [580, 222]
    ], nearCol);

    // Sunlit right-facing slopes of Baiyun Mountain catching golden dusk light from (980, 92)
    fillIntPoly(ctx, du, [
      [308, 82], [336, 98], [362, 116], [406, 134], [464, 162], [526, 186],
      [576, 216], [450, 216], [392, 174], [344, 146], [316, 122]
    ], jadeMid);
    fillIntPoly(ctx, du, [
      [308, 82], [336, 98], [362, 116], [402, 134], [358, 128], [326, 114]
    ], jadeLit);
    fillIntPoly(ctx, du, [
      [174, 108], [226, 98], [268, 92], [242, 118], [198, 124]
    ], jadeMid);

    // Subtle terraced mountain ridge platform at upper Baiyun Cableway station (312, 118)
    ctx.fillStyle = jadeDeep;
    ctx.fillRect(292, 118, 42, 6);
    ctx.fillStyle = jadeLit;
    ctx.fillRect(294, 117, 38, 2);

    // Subtle misty ravine veil separating high Baiyun range from foreground Yuexiu Hill
    ctx.fillStyle = '#a3bab0';
    ctx.globalAlpha = 0.20;
    ctx.fillRect(0, 146, 396, 10);
    ctx.globalAlpha = 0.14;
    ctx.fillRect(0, 156, 440, 10);
    ctx.globalAlpha = 1;

    // Foreground Yuexiu Hill stepped ridge (supports Zhenhai Tower (118,152), Five Rams (64,184),
    // Sun Yat-sen Memorial Hall (238,178), and lower Baiyun Cableway station (140,198))
    fillIntPoly(ctx, du, [
      [0, 222], [0, 160], [42, 154], [84, 146], [122, 140], [164, 152],
      [210, 168], [254, 172], [312, 184], [372, 198], [442, 216], [0, 216]
    ], jadeDark);
    fillIntPoly(ctx, du, [
      [122, 140], [164, 152], [210, 168], [254, 172], [312, 184], [364, 200],
      [300, 212], [216, 204], [148, 182]
    ], jadeMid);
    fillIntPoly(ctx, du, [
      [0, 182], [54, 176], [108, 168], [168, 186], [260, 198], [358, 216], [0, 216]
    ], jadeDeep);

    // Stepped hill plinths/terraces under Yuexiu landmarks
    ctx.fillStyle = '#5e7d67';
    ctx.fillRect(96, 152, 46, 4);  // Zhenhai Tower ridge shelf
    ctx.fillRect(46, 184, 38, 4);  // Five Rams terrace
    ctx.fillRect(204, 178, 68, 4); // Memorial Hall ridge shelf
    ctx.fillRect(122, 198, 38, 4); // Lower cableway station shelf
  }

  // --------------------------------------------------------------------------
  // 3. North Bank Ground Strip, Flower City Square & Yanjiang Road (y=216..290)
  // --------------------------------------------------------------------------
  function drawNorthBankGround(ctx, W, p, du) {
    const outline = p.outline || DEFAULT_PAL.outline;
    const turfDark = p.turfDark || DEFAULT_PAL.turfDark;
    const turfMid = p.turfMid || DEFAULT_PAL.turfMid;
    const turfLight = p.turfLight || DEFAULT_PAL.turfLight;
    const asphalt = p.asphalt || DEFAULT_PAL.asphalt;
    const asphaltInner = p.asphaltInner || DEFAULT_PAL.asphaltInner;

    // Continuous North-Bank urban terrace fill (y = 216..276)
    ctx.fillStyle = '#6e625d';
    ctx.fillRect(0, 216, W, 38);
    ctx.fillStyle = '#85766c';
    ctx.fillRect(0, 254, W, 22);

    // Subtle stone terrace grid texture along CBD / Pazhou / Mid-West waterfront
    ctx.fillStyle = '#786962';
    for (let sx = 160; sx < W; sx += 24) {
      ctx.fillRect(sx, 254, 12, 10);
      ctx.fillRect(sx + 12, 265, 12, 9);
    }
    ctx.fillStyle = '#9e8c7b';
    ctx.fillRect(156, 254, W - 156, 1);

    // Shamian Island (x=10..154, y=216..276) separated by historic Shamian Canal ribbon
    ctx.fillStyle = '#395f6c';
    ctx.fillRect(10, 216, 144, 5);
    ctx.fillStyle = '#628d96';
    ctx.fillRect(14, 218, 136, 1);
    ctx.fillStyle = '#9e8c79';
    ctx.fillRect(10, 221, 144, 2);
    ctx.fillStyle = turfDark;
    ctx.fillRect(10, 223, 144, 53);
    ctx.fillStyle = turfMid;
    ctx.fillRect(14, 226, 136, 44);
    // Warm colonial lane & promenade apron across Shamian
    ctx.fillStyle = '#9c8874';
    ctx.fillRect(14, 258, 136, 16);
    ctx.fillStyle = '#b8a28c';
    ctx.fillRect(14, 258, 136, 2);

    // Flower City Square green central axis (x=554..664, y=212..280)
    ctx.fillStyle = outline;
    ctx.fillRect(553, 212, 112, 65);
    ctx.fillStyle = '#9e8b78';
    ctx.fillRect(554, 213, 110, 64);
    ctx.fillStyle = '#baa58e';
    ctx.fillRect(556, 213, 106, 2);
    // Twin outer sandstone walkway promenades flanking central sunken turf axis
    ctx.fillStyle = '#b39e88';
    ctx.fillRect(556, 216, 18, 59);
    ctx.fillRect(644, 216, 18, 59);
    ctx.fillStyle = turfDark;
    ctx.fillRect(576, 215, 66, 60);
    ctx.fillStyle = turfMid;
    ctx.fillRect(578, 217, 62, 56);
    ctx.fillStyle = turfLight;
    ctx.fillRect(584, 221, 50, 48);
    // Central civic water-mirror & stone walkway spine
    ctx.fillStyle = '#487687';
    ctx.fillRect(604, 222, 10, 46);
    ctx.fillStyle = '#76a6b0';
    ctx.fillRect(606, 224, 6, 42);
    ctx.fillStyle = '#c4b097';
    ctx.fillRect(596, 238, 26, 4);
    ctx.fillRect(596, 256, 26, 4);

    // Pazhou / Canton Fair riverside exhibition apron (x=835..1280, y=250..276)
    ctx.fillStyle = '#7c706a';
    ctx.fillRect(835, 248, 445, 28);
    ctx.fillStyle = '#94867c';
    ctx.fillRect(838, 254, 438, 18);
    ctx.fillStyle = '#ad9d8f';
    ctx.fillRect(838, 254, 438, 1);

    // Yanjiang West/Central / Linjiang Roadway (y=276..290)
    ctx.fillStyle = '#9e8c7a';
    ctx.fillRect(0, 274, W, 2);
    ctx.fillStyle = outline;
    ctx.fillRect(0, 276, W, 12);
    ctx.fillStyle = asphalt;
    ctx.fillRect(0, 277, W, 9);
    ctx.fillStyle = asphaltInner;
    ctx.fillRect(0, 279, W, 5);
    // Crisp dashed golden-cream centerline along y = 281
    ctx.fillStyle = '#d9be82';
    for (let dx = 8; dx < W; dx += 18) {
      ctx.fillRect(dx, 281, 8, 1);
    }
    // Causeway apron linking Flower City Square across Yanjiang Rd toward Haixinsha
    ctx.fillStyle = '#9c8a76';
    ctx.fillRect(588, 274, 42, 16);
    ctx.fillStyle = '#c2ad96';
    ctx.fillRect(590, 275, 38, 13);
  }

  // --------------------------------------------------------------------------
  // 4. Pearl River (y=290..406), Haixinsha Island & North/South Embankments
  // --------------------------------------------------------------------------
  function drawPearlRiverAndEmbankments(ctx, W, p, du, sky) {
    const outline = p.outline || DEFAULT_PAL.outline;
    const riverDeep = p.riverDeep || DEFAULT_PAL.riverDeep;
    const riverDark = p.riverDark || DEFAULT_PAL.riverDark;
    const riverMid = p.riverMid || DEFAULT_PAL.riverMid;
    const riverLight = p.riverLight || DEFAULT_PAL.riverLight;
    const coping = p.graniteCoping || DEFAULT_PAL.graniteCoping;
    const graniteMid = p.graniteMid || DEFAULT_PAL.graniteMid;
    const graniteDark = p.graniteDark || DEFAULT_PAL.graniteDark;

    // Pearl River main body clipped tightly to the river channel polygon
    const drawRiverClipped = function () {
      if (sky && typeof sky.drawWaterBody === 'function') {
        sky.drawWaterBody(ctx, [
          { x: 0, y: 290, w: W, h: 24, col: riverDeep },
          { x: 0, y: 314, w: W, h: 28, col: riverDark },
          { x: 0, y: 342, w: W, h: 32, col: riverMid },
          { x: 0, y: 374, w: W, h: 32, col: riverLight }
        ], {
          count: 420,
          x0: 0,
          width: W - 12,
          y0: 294,
          height: 108,
          sparkleMinX: 830,
          sparkleMaxX: 1120,
          sparkleCol: p.riverSparkle || DEFAULT_PAL.riverSparkle,
          darkCol: '#2e4e5e',
          lightCol: '#95c1c7',
          seedA: 13,
          seedB: 29
        });
      } else {
        ctx.fillStyle = riverDeep;  ctx.fillRect(0, 290, W, 24);
        ctx.fillStyle = riverDark;  ctx.fillRect(0, 314, W, 28);
        ctx.fillStyle = riverMid;   ctx.fillRect(0, 342, W, 32);
        ctx.fillStyle = riverLight; ctx.fillRect(0, 374, W, 32);
      }

      // Bayer dither seams between water depth bands for smooth dusk transitions
      if (du && typeof du.drawDitherSeam === 'function') {
        du.drawDitherSeam(ctx, 0, 309, W, 8, riverDark, 0.65);
        du.drawDitherSeam(ctx, 0, 337, W, 8, riverMid, 0.65);
        du.drawDitherSeam(ctx, 0, 369, W, 8, riverLight, 0.65);
      }

      // Warm golden sunset sun-path shimmer below (980, 92)
      if (sky && typeof sky.drawWaterReflection === 'function') {
        sky.drawWaterReflection(ctx, 916, 294, 128, 108, '#ffd994', 0.22, 98);
      }

      // Ambient occlusion water shadow along north & south riverfront embankments
      ctx.fillStyle = '#24414f';
      ctx.globalAlpha = 0.42;
      ctx.fillRect(0, 290, W, 5);
      ctx.fillRect(536, 304, 198, 4);
      ctx.fillRect(0, 402, W, 4);
      ctx.globalAlpha = 1;
    };

    if (du && typeof du.clipPoly === 'function') {
      du.clipPoly(ctx, WATER_POLY, drawRiverClipped);
    } else {
      drawRiverClipped();
    }

    // North Bank Granite Riverfront Retaining Wall / Embankment (y = 286..294, framing Haixinsha)
    const drawEmbankmentSeg = function (sx, sw) {
      if (sky && typeof sky.drawWaterfrontEmbankment === 'function') {
        sky.drawWaterfrontEmbankment(ctx, sx, 286, sw, [
          { h: 1, col: outline },
          { h: 2, col: coping, dashCol: '#e8d5bc', dashStep: 20, dashW: 8, dashH: 1 },
          { h: 3, col: graniteMid, dashCol: graniteDark, dashStep: 14, dashW: 1, dashH: 3 },
          { h: 2, col: '#47403c' },
          { h: 1, col: outline }
        ]);
      } else {
        ctx.fillStyle = coping;     ctx.fillRect(sx, 287, sw, 2);
        ctx.fillStyle = graniteMid; ctx.fillRect(sx, 289, sw, 3);
        ctx.fillStyle = '#47403c';  ctx.fillRect(sx, 292, sw, 2);
      }
    };
    drawEmbankmentSeg(0, 526);
    drawEmbankmentSeg(744, W - 744);

    // Haixinsha Island diamond-prow base (x=530..735, y=274..304)
    const islandOuter = [
      [525, 274], [745, 274], [745, 290], [730, 304], [540, 304], [525, 290]
    ];
    fillIntPoly(ctx, du, islandOuter, outline);
    fillIntPoly(ctx, du, [
      [527, 275], [743, 275], [743, 289], [729, 302], [541, 302], [527, 289]
    ], graniteMid);
    fillIntPoly(ctx, du, [
      [529, 275], [741, 275], [741, 286], [727, 297], [543, 297], [529, 286]
    ], '#b8a38c');
    // Sunlit top-right granite rim along Haixinsha ship-prow
    if (du && typeof du.drawStrokePath === 'function') {
      du.drawStrokePath(ctx, [[529, 276], [741, 276], [741, 286], [727, 297]], 1, '#e0ccb2');
    }
    // Sunken green central festival lawn on Haixinsha
    fillIntPoly(ctx, du, [
      [554, 279], [712, 279], [712, 288], [700, 294], [566, 294], [554, 288]
    ], p.turfMid || DEFAULT_PAL.turfMid);
    fillIntPoly(ctx, du, [
      [564, 281], [702, 281], [702, 287], [694, 291], [572, 291], [564, 287]
    ], p.turfLight || DEFAULT_PAL.turfLight);
    // Crisp stone coping & gentle waterline ripple below Haixinsha prow
    ctx.fillStyle = '#9ec9cc';
    ctx.fillRect(542, 304, 186, 1);

    // South Bank Granite Riverfront Seawall & Wide Paved Promenade (y=404..424)
    if (sky && typeof sky.drawWaterfrontEmbankment === 'function') {
      sky.drawWaterfrontEmbankment(ctx, 0, 404, W, [
        { h: 1,  col: outline },
        { h: 2,  col: '#e3cfa8' },
        { h: 3,  col: coping,     dashCol: '#9e8c78', dashStep: 18, dashW: 2,  dashH: 2 },
        { h: 3,  col: '#9e8b78',  dashCol: '#7d6d5e', dashStep: 16, dashW: 1,  dashH: 3 },
        { h: 11, col: '#b3a08b',  dashCol: '#9c8976', dashStep: 20, dashW: 10, dashH: 1 },
        { h: 1,  col: outline }
      ]);
    } else {
      ctx.fillStyle = outline;   ctx.fillRect(0, 404, W, 21);
      ctx.fillStyle = coping;    ctx.fillRect(0, 405, W, 5);
      ctx.fillStyle = '#b3a08b'; ctx.fillRect(0, 410, W, 14);
    }

    // Water Bus Pier granite landing projection (x=320..366, y=398..424)
    ctx.fillStyle = outline;
    ctx.fillRect(320, 398, 46, 26);
    ctx.fillStyle = graniteMid;
    ctx.fillRect(322, 400, 42, 24);
    ctx.fillStyle = coping;
    ctx.fillRect(322, 400, 42, 4);
    ctx.fillStyle = '#e3cfa8';
    ctx.fillRect(322, 400, 42, 1);
  }

  // --------------------------------------------------------------------------
  // 5. South Bank Base Terrain, Haizhu Grass Trambed & 3 District Plazas
  // --------------------------------------------------------------------------
  function drawSouthBankTerrain(ctx, W, H, p, du) {
    const outline = p.outline || DEFAULT_PAL.outline;
    const turfDark = p.turfDark || DEFAULT_PAL.turfDark;
    const turfMid = p.turfMid || DEFAULT_PAL.turfMid;
    const turfLight = p.turfLight || DEFAULT_PAL.turfLight;
    const asphalt = p.asphalt || DEFAULT_PAL.asphalt;
    const asphaltInner = p.asphaltInner || DEFAULT_PAL.asphaltInner;
    const coping = p.graniteCoping || DEFAULT_PAL.graniteCoping;
    const graniteMid = p.graniteMid || DEFAULT_PAL.graniteMid;

    // 5A. Haizhu Grass Trambed (y = 425..450)
    ctx.fillStyle = turfMid;
    ctx.fillRect(0, 425, W, 25);
    // Subtle sunlit turf bands & shaded curb borders
    ctx.fillStyle = turfDark;
    ctx.fillRect(0, 425, W, 2);
    ctx.fillRect(0, 448, W, 2);
    ctx.fillStyle = turfLight;
    for (let tx = 6; tx < W; tx += 36) {
      ctx.fillRect(tx, 428, 20, 4);
      ctx.fillRect(tx + 12, 445, 18, 2);
    }
    // Subtle recessed railbed groove along y = 434..443 ready for Pass 3 steel tram rails
    ctx.fillStyle = '#406338';
    ctx.fillRect(0, 434, W, 9);
    ctx.fillStyle = '#53684a';
    ctx.fillRect(0, 436, W, 5);

    // Stone pedestrian crossing pads across trambed at Water Bus Pier (322..366) & Canton Tower (654..720)
    ctx.fillStyle = '#9c8b78';
    ctx.fillRect(322, 424, 44, 26);
    ctx.fillRect(654, 424, 66, 26);
    ctx.fillStyle = '#b5a28c';
    ctx.fillRect(324, 424, 40, 26);
    ctx.fillRect(656, 424, 62, 26);

    // 5B. Continuous Riverfront Avenue (y = 452..471, south curb 471..476)
    ctx.fillStyle = outline;
    ctx.fillRect(0, 450, W, 26);
    ctx.fillStyle = graniteMid;
    ctx.fillRect(0, 451, W, 1);
    ctx.fillStyle = asphalt;
    ctx.fillRect(0, 452, W, 19);
    ctx.fillStyle = asphaltInner;
    ctx.fillRect(0, 455, W, 13);
    // Subtle pedestrian zebra crosswalks linking key waterfront crossings
    const crossXs = [232, 340, 636, 686, 744, 948];
    ctx.fillStyle = '#a89784';
    for (let c = 0; c < crossXs.length; c++) {
      const cx = crossXs[c];
      for (let cy = 455; cy <= 467; cy += 4) {
        ctx.fillRect(cx - 5, cy, 10, 2);
      }
    }
    // Continuous south stone sidewalk curb separating avenue from south districts (y = 471..476)
    ctx.fillStyle = coping;
    ctx.fillRect(0, 471, W, 3);
    ctx.fillStyle = graniteMid;
    ctx.fillRect(0, 474, W, 1);
    ctx.fillStyle = outline;
    ctx.fillRect(0, 475, W, 1);

    // 5C. Continuous Full-Coverage South-Bank District Base (y = 476..720, zero voids!)
    // Fallback base fill covering entire y = 476..720
    ctx.fillStyle = '#6e6059';
    ctx.fillRect(0, 476, W, H - 476);

    // --- WEST DISTRICT (x = 0..325, y = 476..720): Yongqing Fang & Chen Clan Courtyard ---
    // Yongqing Fang stone lane & Qilou arcade apron (y = 476..582)
    ctx.fillStyle = '#756760';
    ctx.fillRect(0, 476, 325, 106);
    ctx.fillStyle = '#918075';
    ctx.fillRect(16, 477, 300, 47); // Qilou arcade foundation pad
    ctx.fillStyle = '#a89588';
    ctx.fillRect(16, 477, 300, 2);
    ctx.fillStyle = '#665a54';
    ctx.fillRect(16, 524, 300, 56); // Yongqing Fang stone lane base

    // Chen Clan Ancestral Hall grey-slate courtyard base (y = 582..720)
    ctx.fillStyle = p.slateDark || DEFAULT_PAL.slateDark;
    ctx.fillRect(0, 582, 325, H - 582);
    ctx.fillStyle = p.slateMid || DEFAULT_PAL.slateMid;
    ctx.fillRect(18, 582, 297, 38); // ancestral hall building plinth
    ctx.fillStyle = p.slateLight || DEFAULT_PAL.slateLight;
    ctx.fillRect(18, 620, 297, 88); // Chen Clan slate forecourt base
    ctx.fillStyle = '#3b3d42';
    ctx.fillRect(18, 618, 297, 3); // granite terrace step shadow

    // Outer West Lingnan garden fringe (x = 0..18 and bottom verge)
    ctx.fillStyle = turfDark;
    ctx.fillRect(0, 476, 18, H - 476);
    ctx.fillStyle = turfMid;
    ctx.fillRect(2, 478, 13, H - 482);
    ctx.fillStyle = turfDark;
    ctx.fillRect(0, 708, 325, 12);
    ctx.fillStyle = '#4a403b';
    ctx.fillRect(323, 476, 2, H - 476); // clean district boundary seam

    // --- CENTER DISTRICT (x = 325..800, y = 475..720): Park, Canton Tower Plaza, Beijing Rd & Yum Cha ---
    // North-West Center Lingnan Kapok park pocket (x = 325..465, y = 476..588)
    ctx.fillStyle = turfDark;
    ctx.fillRect(325, 476, 140, 112);
    ctx.fillStyle = turfMid;
    ctx.fillRect(328, 477, 134, 107);
    ctx.fillStyle = turfLight;
    ctx.fillRect(334, 482, 92, 52);
    // Winding warm sandstone park walkway connecting Water Bus Pier road to Beijing Rd / Canton Tower Plaza
    fillIntPoly(ctx, du, [
      [340, 476], [372, 476], [404, 528], [465, 534],
      [465, 558], [398, 552], [386, 588], [356, 588], [362, 536]
    ], '#9c8875');
    fillIntPoly(ctx, du, [
      [344, 476], [368, 476], [398, 532], [465, 538],
      [465, 554], [394, 548], [382, 588], [360, 588], [366, 534]
    ], '#b5a18c');

    // Canton Tower Plaza terraced podium (x = 465..795, y = 475..592)
    ctx.fillStyle = outline;
    ctx.fillRect(464, 475, 333, 119);
    ctx.fillStyle = '#7a685c';
    ctx.fillRect(465, 588, 331, 6); // southern terraced podium retaining curb
    ctx.fillStyle = p.sandstoneMid || DEFAULT_PAL.sandstoneMid;
    ctx.fillRect(465, 476, 330, 112);
    ctx.fillStyle = p.sandstoneLight || DEFAULT_PAL.sandstoneLight;
    ctx.fillRect(465, 476, 330, 4); // sunlit northern edge
    // Raised Canton Tower pedestal apron cleanly seated on Canton Tower Plaza (648, 474, 76, 34)
    ctx.fillStyle = outline;
    ctx.fillRect(648, 474, 76, 34);
    ctx.fillStyle = '#8a786b';
    ctx.fillRect(650, 475, 72, 32);
    ctx.fillStyle = '#b5a18c';
    ctx.fillRect(652, 476, 68, 4);

    // Beijing Road Pedestrian Street & Dafo Temple sandstone base (x = 325..508, y = 588..720)
    ctx.fillStyle = p.sandstoneWarm || DEFAULT_PAL.sandstoneWarm;
    ctx.fillRect(325, 592, 183, H - 592);
    ctx.fillStyle = '#ad9680';
    ctx.fillRect(328, 594, 178, 114);
    // Dafo Temple warm crimson-stone foundation plinth (344..414, 576..636)
    ctx.fillStyle = '#7a6054';
    ctx.fillRect(342, 576, 74, 60);
    ctx.fillStyle = '#997a68';
    ctx.fillRect(344, 578, 70, 56);

    // Yum Cha Tea Garden terrace (x = 508..652, y = 592..720)
    ctx.fillStyle = '#5a734b';
    ctx.fillRect(508, 592, 144, H - 592);
    ctx.fillStyle = '#6f875b';
    ctx.fillRect(514, 596, 132, 112);
    // Stone tea pavilion courtyard pad (522..594, 602..658)
    ctx.fillStyle = '#9e8c78';
    ctx.fillRect(520, 600, 76, 60);
    ctx.fillStyle = '#b8a58e';
    ctx.fillRect(522, 602, 72, 56);

    // East Beijing Road / Bing Sutt & Herb Tea terrace (x = 652..800, y = 592..720)
    ctx.fillStyle = '#8a7365';
    ctx.fillRect(652, 592, 148, H - 592);
    ctx.fillStyle = '#9c8474';
    ctx.fillRect(656, 596, 140, 112);

    // Bottom green & stone trim along Center District edge (y = 708..720)
    ctx.fillStyle = turfDark;
    ctx.fillRect(325, 708, 475, 12);
    ctx.fillStyle = '#5c4e47';
    ctx.fillRect(325, 707, 475, 2);

    // --- EAST DISTRICT (x = 800..1280, y = 476..720): Party Pier & Night Dai Pai Dong ---
    // Landscaped green buffer separating Canton Tower Plaza from Pearl Brewery (x = 796..842, y = 476..594)
    ctx.fillStyle = turfDark;
    ctx.fillRect(796, 476, 46, 118);
    ctx.fillStyle = turfMid;
    ctx.fillRect(799, 478, 40, 112);
    // Stone footpath linking Canton Tower Plaza (795, 530) -> Party Pier (842, 530)
    ctx.fillStyle = '#9c8a78';
    ctx.fillRect(795, 526, 49, 26);
    ctx.fillStyle = '#b3a08b';
    ctx.fillRect(795, 528, 49, 22);

    // Pearl Brewery concrete industrial yard (x = 842..962, y = 476..594)
    ctx.fillStyle = '#5e5552';
    ctx.fillRect(842, 476, 120, 118);
    ctx.fillStyle = '#736863';
    ctx.fillRect(844, 478, 116, 112);
    ctx.fillStyle = '#8a7d75';
    ctx.fillRect(850, 482, 102, 50); // silo pad

    // Party Pier warm timber boardwalk (x = 962..1262, y = 476..594)
    ctx.fillStyle = p.boardwalkDark || DEFAULT_PAL.boardwalkDark;
    ctx.fillRect(962, 476, 300, 118);
    ctx.fillStyle = p.boardwalkMid || DEFAULT_PAL.boardwalkMid;
    ctx.fillRect(964, 478, 296, 114);
    ctx.fillStyle = p.boardwalkLight || DEFAULT_PAL.boardwalkLight;
    ctx.fillRect(964, 478, 296, 2);
    // Subtle boardwalk deck plank lines
    ctx.fillStyle = p.boardwalkDark || DEFAULT_PAL.boardwalkDark;
    for (let py = 486; py < 592; py += 8) {
      ctx.fillRect(964, py, 296, 1);
    }

    // Night Dai Pai Dong stone market yard (x = 800..1262, y = 594..720)
    ctx.fillStyle = '#5c504b';
    ctx.fillRect(800, 594, 462, 4);
    ctx.fillStyle = '#8f7e72';
    ctx.fillRect(800, 594, 462, 1); // boardwalk-to-market stone step rim
    ctx.fillStyle = p.marketYard || DEFAULT_PAL.marketYard;
    ctx.fillRect(800, 598, 462, H - 598);
    // Upper and lower stall pads flanking open central walking aisle (y = 638..678)
    ctx.fillStyle = '#5e534e';
    ctx.fillRect(956, 602, 294, 34);
    ctx.fillRect(956, 678, 294, 28);
    ctx.fillStyle = p.marketAisle || DEFAULT_PAL.marketAisle;
    ctx.fillRect(804, 638, 454, 40);

    // Outer East & bottom border green framing (x = 1260..1280, y = 708..720)
    ctx.fillStyle = turfDark;
    ctx.fillRect(1260, 476, 20, H - 476);
    ctx.fillRect(800, 708, 480, 12);
    ctx.fillStyle = turfMid;
    ctx.fillRect(1262, 478, 16, H - 482);
  }

  // --------------------------------------------------------------------------
  // 6. RegionMask Registration
  // --------------------------------------------------------------------------
  function registerRegions(mask, cfg) {
    if (!mask) return;
    const hasPoly = typeof mask.addPoly === 'function';
    const hasRect = typeof mask.addRect === 'function';

    // Sync declared cfg.regions if RegionMask was not pre-populated by SceneComposer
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

    // Explicit Pass 1 exclusion regions so Pass 2 foliage never leaks into water, roads, bridges, or plazas
    if (hasPoly) {
      mask.addPoly('water', WATER_POLY);
      // 3 Pearl River bridge corridors
      mask.addPoly('bridge', [[225, 286], [245, 286], [215, 412], [195, 412]]);
      mask.addPoly('bridge', [[598, 302], [618, 302], [646, 412], [626, 412]]);
      mask.addPoly('bridge', [[895, 284], [918, 284], [960, 412], [936, 412]]);
    }
    if (hasRect) {
      mask.addRect('haixinsha', 530, 274, 205, 30);
      mask.addRect('tramway', 24, 424, 1232, 27);

      // Roadway corridors (excluding green Haizhu trambed shoulders at y=425..433 and 444..450)
      mask.addRect('road', 0, 274, 1280, 16);  // Yanjiang Road
      mask.addRect('road', 0, 434, 1280, 10);  // Haizhu steel tram tracks strip
      mask.addRect('road', 0, 452, 1280, 24);  // South riverfront avenue & south curb

      // Plazas & paved district yards
      mask.addRect('plaza', 0, 408, 1280, 16);   // South riverfront granite promenade
      mask.addRect('plaza', 554, 212, 110, 68);  // Flower City Square axis
      mask.addRect('plaza', 465, 474, 330, 118); // Canton Tower Plaza
      mask.addRect('plaza', 18, 476, 297, 232);  // Yongqing Fang & Chen Clan Hall
      mask.addRect('plaza', 325, 588, 475, 120); // Beijing Road & Yum Cha
      mask.addRect('plaza', 800, 476, 460, 232); // Party Pier & Night Dai Pai Dong

      // Major landmark building footprints
      mask.addRect('building', 652, 474, 68, 34);   // Canton Tower base
      mask.addRect('building', 344, 576, 70, 60);   // Dafo Temple
      mask.addRect('building', 842, 468, 110, 60);  // Pearl Brewery Silos
      mask.addRect('building', 978, 478, 72, 46);   // Party Pier Live Stage
    }
  }

  // --------------------------------------------------------------------------
  // Export Pass 1
  // --------------------------------------------------------------------------
  PixelCity.CityPasses.guangzhouPass1 = function (ctx, mask, cfg, kits) {
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = 1;

    const W = (cfg && cfg.width) || 1280;
    const H = (cfg && cfg.height) || 720;
    const p = (cfg && cfg.palette) || DEFAULT_PAL;
    const du = (kits && kits.DrawUtils) || PixelCity.DrawUtils;
    const sky = (kits && kits.SkyWaterKit) || PixelCity.SkyWaterKit;
    const terrain = (kits && kits.TerrainKit) || PixelCity.TerrainKit;

    registerRegions(mask, cfg);
    drawSkyAndAtmosphere(ctx, W, p, du, sky);
    drawNorthernMountains(ctx, W, p, du, terrain);
    drawNorthBankGround(ctx, W, p, du);
    drawPearlRiverAndEmbankments(ctx, W, p, du, sky);
    drawSouthBankTerrain(ctx, W, H, p, du);

    ctx.globalAlpha = 1;
  };
})(window);
