/* ==========================================================================
   World Pack: Guangzhou — backdrop-pass2.js
   Pass 2: Distant Multi-Tone Skyline, Baiyun Mountain & Yuexiu Landmarks,
           Tianhe & Zhujiang New Town CBD, North-Bank Heritage & Pazhou,
           Guangzhou Circle, 3 Iconic Pearl River Bridges, Canton Tower
           ("Xiao Man Yao"), Yongqing Fang Xiguan Qilou, Chen Clan Hall,
           Dafo Temple, Pearl Brewery Silos, Party Pier Stage & RegionMask
           Lingnan Foliage (Banyans, Palms & Blooming Crimson Kapok Trees).
   Key Light: Warm golden dusk sun from upper-right (980, 92).
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  PixelCity.CityPasses = PixelCity.CityPasses || {};

  const DEFAULT_OUTLINE = '#1a1310';

  // Atmospheric golden-dusk palettes for distant multi-tone skyline
  const GZ_SKYLINE_PALETTES = [
    { shade: '#7a7482', lit: '#a69ca8', rim: '#d4c3ca' }, // twilight mauve-slate
    { shade: '#8a7976', lit: '#c4aa9c', rim: '#ebd1be' }, // sunset terracotta-taupe
    { shade: '#6b7c82', lit: '#9cb2b5', rim: '#c9dede' }, // cool Pearl River mist-teal
    { shade: '#877880', lit: '#b8a09d', rim: '#e2c9be' }  // dusty rose-stone
  ];

  // --------------------------------------------------------------------------
  // Integer Pixel Drawing Helpers (Zero Gradients, Zero shadowBlur)
  // --------------------------------------------------------------------------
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

  // --------------------------------------------------------------------------
  // Bespoke Lingnan Botanical Helpers: Banyan (Aerial Roots) & Kapok Trees
  // --------------------------------------------------------------------------
  function drawBanyanTree(ctx, cx, cy, r, seed, pal) {
    const ix = Math.round(cx);
    const iy = Math.round(cy);
    const rad = Math.max(7, Math.round(r || 13));
    const outline = (pal && pal.forestOutline) || '#132114';
    const barkOutline = (pal && pal.outline) || DEFAULT_OUTLINE;
    const trunkDark = '#3d2a22';
    const trunkLit = '#6b4939';
    const darkCol = '#1c3820';
    const midCol = '#31592e';
    const lightCol = '#53853e';
    const rimCol = '#85b358';

    // Ground shadow
    ctx.fillStyle = '#0e1710';
    ctx.globalAlpha = 0.28;
    ctx.fillRect(ix - Math.floor(rad * 1.1), iy + Math.floor(rad * 0.4), Math.floor(rad * 2.2), 4);
    ctx.globalAlpha = 1;

    // Broad gnarly buttressed trunk & spreading lower limbs
    const trunkH = Math.max(5, Math.floor(rad * 0.62));
    ctx.fillStyle = barkOutline;
    ctx.fillRect(ix - 4, iy - 1, 8, trunkH + 3);
    ctx.fillRect(ix - 7, iy - 3, 5, 4);
    ctx.fillRect(ix + 2, iy - 3, 5, 4);
    ctx.fillStyle = trunkDark;
    ctx.fillRect(ix - 3, iy, 4, trunkH + 1);
    ctx.fillStyle = trunkLit;
    ctx.fillRect(ix + 1, iy, 2, trunkH + 1); // sunlit right bark facing (980, 92)

    // Characteristic hanging aerial roots (气根) dangling beneath broad canopy
    const rootSpan = Math.max(5, Math.floor(rad * 0.88));
    const rootCount = rad >= 12 ? 4 : 2;
    for (let k = 0; k < rootCount; k++) {
      const frac = rootCount === 1 ? 0 : (k / (rootCount - 1)) * 2 - 1;
      const rx = ix + Math.round(frac * rootSpan);
      if (Math.abs(rx - ix) < 4) continue;
      const rLen = 4 + ((Math.abs(seed + k * 7) % 5));
      ctx.fillStyle = '#4a352c';
      ctx.fillRect(rx, iy - 2, 1, rLen);
      ctx.fillStyle = '#735344';
      ctx.fillRect(rx, iy - 1, 1, Math.max(2, Math.floor(rLen * 0.5)));
    }

    // Wide spreading umbrella-shaped stepped banyan crown (lit top & upper-right)
    const cw = Math.floor(rad * 2.1);
    const ch = Math.floor(rad * 0.95);
    const lx = ix - Math.floor(cw * 0.5);
    const ty = iy - ch - 1;

    const lobes = [
      [lx + 4, ty, Math.max(6, cw - 8), Math.max(4, Math.floor(ch * 0.45))],
      [lx, ty + Math.floor(ch * 0.22), cw, Math.max(5, Math.floor(ch * 0.52))],
      [lx + 2, ty + Math.floor(ch * 0.54), Math.max(6, cw - 4), Math.max(4, Math.floor(ch * 0.42))]
    ];

    ctx.fillStyle = outline;
    for (let i = 0; i < lobes.length; i++) {
      ctx.fillRect(lobes[i][0] - 1, lobes[i][1] - 1, lobes[i][2] + 2, lobes[i][3] + 2);
    }
    ctx.fillStyle = darkCol;
    for (let i = 0; i < lobes.length; i++) {
      ctx.fillRect(lobes[i][0], lobes[i][1], lobes[i][2], lobes[i][3]);
    }
    // Mid foliage volume shifted slightly toward upper-right sunset light
    ctx.fillStyle = midCol;
    ctx.fillRect(lx + 5, ty + 1, Math.max(4, cw - 9), Math.max(3, Math.floor(ch * 0.72)));
    ctx.fillRect(lx + 2, ty + Math.floor(ch * 0.24), Math.max(4, cw - 4), Math.max(3, Math.floor(ch * 0.42)));

    // Sunlit upper-right banyan foliage shelves
    ctx.fillStyle = lightCol;
    ctx.fillRect(ix - Math.floor(cw * 0.1), ty + 1, Math.max(4, Math.floor(cw * 0.48)), Math.max(2, Math.floor(ch * 0.42)));
    ctx.fillRect(ix, ty + Math.floor(ch * 0.25), Math.max(3, Math.floor(cw * 0.44)), Math.max(2, Math.floor(ch * 0.28)));

    // Golden-dusk leaf rim accents on upper-right edge
    ctx.fillStyle = rimCol;
    ctx.fillRect(ix, ty + 1, Math.max(3, Math.floor(cw * 0.30)), 2);
    ctx.fillRect(ix + Math.floor(cw * 0.16), ty + Math.floor(ch * 0.26), Math.max(2, Math.floor(cw * 0.26)), 1);
  }

  function drawKapokTree(ctx, cx, cy, r, seed, pal) {
    const ix = Math.round(cx);
    const iy = Math.round(cy);
    const rad = Math.max(7, Math.round(r || 12));
    const outline = (pal && pal.outline) || DEFAULT_OUTLINE;
    const trunkDark = '#452e27';
    const trunkLit = '#785648';
    const leafDark = '#274224';
    const leafMid = '#466b34';
    const flowerDeep = '#b83128';
    const flowerMid = (pal && pal.kapokRed) || '#e6523e';
    const flowerHi = (pal && pal.kapokBright) || '#ff7a52';
    const flowerGold = '#ffd488';

    // Ground shadow + scattered fallen crimson Kapok petals at base
    ctx.fillStyle = '#0e1710';
    ctx.globalAlpha = 0.26;
    ctx.fillRect(ix - Math.floor(rad * 0.75), iy + Math.floor(rad * 0.42), Math.floor(rad * 1.5), 3);
    ctx.globalAlpha = 1;
    ctx.fillStyle = flowerMid;
    ctx.fillRect(ix - Math.floor(rad * 0.55), iy + Math.floor(rad * 0.48), 2, 1);
    ctx.fillStyle = flowerHi;
    ctx.fillRect(ix + Math.floor(rad * 0.25), iy + Math.floor(rad * 0.45), 2, 1);

    // Tall straight buttressed trunk with layered horizontal pagoda boughs
    const trunkH = Math.max(8, Math.floor(rad * 1.25));
    const topY = iy - trunkH + 3;
    ctx.fillStyle = outline;
    ctx.fillRect(ix - 2, topY + 2, 4, trunkH + 3);
    ctx.fillRect(ix - 3, iy + 2, 6, Math.max(2, Math.floor(rad * 0.45)));
    ctx.fillStyle = trunkDark;
    ctx.fillRect(ix - 1, topY + 3, 2, trunkH + 1);
    ctx.fillStyle = trunkLit;
    ctx.fillRect(ix, topY + 3, 1, trunkH + 1);

    // 3 horizontal tiered Kapok branch shelves laden with crimson-orange blossoms
    const tiers = [
      { oy: 0,                        w: Math.floor(rad * 1.55), h: 5 },
      { oy: -Math.floor(rad * 0.42),  w: Math.floor(rad * 1.30), h: 5 },
      { oy: -Math.floor(rad * 0.80),  w: Math.floor(rad * 0.92), h: 4 }
    ];

    for (let t = 0; t < tiers.length; t++) {
      const tr = tiers[t];
      const sw = Math.max(6, tr.w);
      const sx = ix - Math.floor(sw * 0.5) + (((seed + t) & 1) === 0 ? 1 : -1);
      const sy = iy + tr.oy - Math.floor(rad * 0.35);

      // Horizontal branch strut
      ctx.fillStyle = trunkDark;
      ctx.fillRect(sx + 2, sy + tr.h - 1, Math.max(3, sw - 4), 1);

      // Dark pixel outline & olive leaf cushion
      ctx.fillStyle = outline;
      ctx.fillRect(sx - 1, sy, sw + 2, tr.h + 1);
      ctx.fillRect(sx + 2, sy - 1, Math.max(2, sw - 4), tr.h + 2);
      ctx.fillStyle = leafDark;
      ctx.fillRect(sx, sy + 1, sw, tr.h - 1);
      ctx.fillStyle = leafMid;
      ctx.fillRect(sx + 2, sy, Math.max(2, sw - 3), tr.h - 2);

      // Vivid blooming crimson-orange Kapok blossom clusters
      ctx.fillStyle = flowerDeep;
      ctx.fillRect(sx, sy + 1, sw, tr.h - 2);
      ctx.fillStyle = flowerMid;
      ctx.fillRect(sx + 1, sy, Math.max(3, sw - 2), tr.h - 1);

      // Sunlit upper-right tangerine-red petals & golden stamen glints
      const hiW = Math.max(3, Math.floor(sw * 0.56));
      ctx.fillStyle = flowerHi;
      ctx.fillRect(sx + sw - hiW - 1, sy, hiW, 2);
      for (let fx = sx + 2; fx < sx + sw - 2; fx += 4) {
        ctx.fillStyle = flowerGold;
        ctx.fillRect(fx, sy + 1, 1, 1);
      }
    }
  }

  function drawMixedLingnanTree(ctx, tr, idx, foliage, p) {
    const seed = 700 + idx * 17;
    if (tr.kind === 'banyan') {
      drawBanyanTree(ctx, tr.x, tr.y, tr.r, seed, p);
    } else if (tr.kind === 'kapok') {
      drawKapokTree(ctx, tr.x, tr.y, tr.r, seed, p);
    } else if (tr.kind === 'palm' && foliage && foliage.drawPalm) {
      foliage.drawPalm(ctx, tr.x, tr.y, tr.r, seed, p);
    } else if (tr.kind === 'pine' && foliage && foliage.drawPine) {
      foliage.drawPine(ctx, tr.x, tr.y, tr.r, seed, p);
    } else if (tr.kind === 'conifer' && foliage && foliage.drawConifer) {
      foliage.drawConifer(ctx, tr.x, tr.y, tr.r, seed, p);
    } else if (tr.kind === 'cypress' && foliage && foliage.drawCypress) {
      foliage.drawCypress(ctx, tr.x, tr.y, tr.r, seed, p, tr.variant || 'green');
    } else if (foliage && foliage.drawBroadleaf) {
      foliage.drawBroadleaf(ctx, tr.x, tr.y, tr.r, seed, p, tr.variant || 'green');
    }
  }

  // --------------------------------------------------------------------------
  // 1. Distant Multi-Tone Skyline (y = 115..220, full 0..1280 horizon stitch)
  // --------------------------------------------------------------------------
  function drawDistantSkylineBand(ctx, arch) {
    if (!arch || typeof arch.drawDistantSkyline !== 'function') return;

    // West foothills (low urban rim tucked below Yuexiu Hill so Five Rams / Zhenhai / Memorial Hall read cleanly)
    arch.drawDistantSkyline(ctx, {
      x0: 0, x1: 118, step: 9, baseY: 216,
      minH: 8, maxH: 18, seed: 109,
      palettes: GZ_SKYLINE_PALETTES,
      windowCol: '#f5d89a', coolWinCol: '#9bc4c7', windowProb: 0.45
    });
    arch.drawDistantSkyline(ctx, {
      x0: 162, x1: 392, step: 9, baseY: 216,
      minH: 8, maxH: 20, seed: 147,
      palettes: GZ_SKYLINE_PALETTES,
      windowCol: '#f5d89a', coolWinCol: '#9bc4c7', windowProb: 0.48
    });

    // Mid-West to Zhujiang New Town transition
    arch.drawDistantSkyline(ctx, {
      x0: 392, x1: 554, step: 9, baseY: 216,
      minH: 18, maxH: 52, seed: 211,
      palettes: GZ_SKYLINE_PALETTES,
      windowCol: '#fae09e', coolWinCol: '#9bc4c7', windowProb: 0.56
    });

    // Tianhe & Zhujiang New Town dense CBD backdrop
    arch.drawDistantSkyline(ctx, {
      x0: 554, x1: 1138, step: 8, baseY: 216,
      minH: 30, maxH: 96, seed: 307,
      palettes: GZ_SKYLINE_PALETTES,
      windowCol: '#fae09e', coolWinCol: '#9bc4c7', windowProb: 0.64
    });

    // East Pazhou horizon framing Guangzhou Circle (1192, 198)
    arch.drawDistantSkyline(ctx, {
      x0: 1138, x1: 1280, step: 9, baseY: 216,
      minH: 14, maxH: 40, seed: 419,
      palettes: GZ_SKYLINE_PALETTES,
      windowCol: '#fae09e', coolWinCol: '#9bc4c7', windowProb: 0.52
    });

    // Midground urban infill behind North-Bank waterfront landmarks (eliminates flat grey y=216..256 band)
    arch.drawDistantSkyline(ctx, {
      x0: 148, x1: 492, step: 11, baseY: 256,
      minH: 18, maxH: 36, seed: 503,
      palettes: GZ_SKYLINE_PALETTES,
      windowCol: '#fae09e', coolWinCol: '#9bc4c7', windowProb: 0.50
    });
    arch.drawDistantSkyline(ctx, {
      x0: 734, x1: 1278, step: 11, baseY: 254,
      minH: 16, maxH: 34, seed: 617,
      palettes: GZ_SKYLINE_PALETTES,
      windowCol: '#fae09e', coolWinCol: '#9bc4c7', windowProb: 0.48
    });
  }

  // --------------------------------------------------------------------------
  // 2. Baiyun Mountain & Yuexiu Hill Landmarks (x = 0..560, y = 78..216)
  // --------------------------------------------------------------------------
  function drawBaiyunAndYuexiu(ctx, p, du) {
    const out = p.outline || DEFAULT_OUTLINE;

    // 2A. Five Rams Statue (五羊石雕) on terraced granite plinth at (64, 184)
    {
      const cx = 64;
      const py = 184;

      // Terraced granite base & steps
      ctx.fillStyle = out;
      ctx.fillRect(cx - 19, py - 2, 38, 12);
      ctx.fillStyle = '#756b70';
      ctx.fillRect(cx - 18, py, 20, 9);
      ctx.fillStyle = '#bfb4a6';
      ctx.fillRect(cx + 2, py, 16, 9);
      ctx.fillStyle = '#ede2d0';
      ctx.fillRect(cx - 16, py - 1, 34, 2); // sunlit upper coping
      ctx.fillStyle = '#5c5257';
      ctx.fillRect(cx - 6, py + 4, 12, 5);  // carved front steps
      ctx.fillStyle = '#d6cab8';
      ctx.fillRect(cx - 5, py + 5, 10, 1);
      ctx.fillRect(cx - 6, py + 7, 12, 1);

      // Sculpted granite Mother Ram standing tall at center (y = 158..183)
      ctx.fillStyle = out;
      fillPolyInt(ctx, du, [
        [cx - 8, py - 1], [cx - 8, py - 15], [cx - 3, py - 21], [cx + 2, py - 26],
        [cx + 6, py - 24], [cx + 7, py - 17], [cx + 5, py - 12], [cx + 7, py - 1]
      ], out);
      // Shaded left body & sunlit right granite highlights facing (980, 92)
      ctx.fillStyle = '#9e9594';
      ctx.fillRect(cx - 6, py - 15, 7, 13);
      ctx.fillRect(cx - 1, py - 22, 4, 10);
      ctx.fillStyle = '#dfd5c6';
      ctx.fillRect(cx + 1, py - 23, 5, 11);
      ctx.fillRect(cx + 1, py - 14, 4, 12);
      ctx.fillStyle = '#fff3de';
      ctx.fillRect(cx + 3, py - 23, 2, 6);
      // Curved granite horns & golden legendary rice stalk in mouth
      ctx.fillStyle = '#f2e8d6';
      ctx.fillRect(cx, py - 26, 4, 2);
      ctx.fillRect(cx - 2, py - 25, 2, 2);
      ctx.fillStyle = '#f2c864';
      ctx.fillRect(cx + 6, py - 19, 3, 2);

      // 4 Young Rams flanking Mother Ram around plinth
      const lambs = [
        [cx - 14, py - 8, 6, 7],
        [cx - 10, py - 10, 5, 9],
        [cx + 8,  py - 9, 6, 8],
        [cx + 13, py - 7, 5, 6]
      ];
      for (let i = 0; i < lambs.length; i++) {
        const lm = lambs[i];
        ctx.fillStyle = out;
        ctx.fillRect(lm[0] - 1, lm[1] - 1, lm[2] + 2, lm[3] + 1);
        ctx.fillStyle = '#8c8384';
        ctx.fillRect(lm[0], lm[1], Math.floor(lm[2] * 0.5), lm[3]);
        ctx.fillStyle = '#ded4c4';
        ctx.fillRect(lm[0] + Math.floor(lm[2] * 0.5), lm[1], Math.ceil(lm[2] * 0.5), lm[3]);
      }
    }

    // 2B. Zhenhai Tower (镇海楼) — 5-tier crimson & emerald-tile Ming pagoda at (118, 152)
    {
      const cx = 118;
      const baseY = 154;

      // Red sandstone Yuexiu terrace rampart base (y = 152..163)
      ctx.fillStyle = out;
      ctx.fillRect(cx - 21, baseY - 2, 42, 11);
      ctx.fillStyle = '#6e322e';
      ctx.fillRect(cx - 20, baseY - 1, 22, 9);
      ctx.fillStyle = '#9c4b40';
      ctx.fillRect(cx + 2, baseY - 1, 18, 9);
      ctx.fillStyle = '#d9cab6';
      ctx.fillRect(cx - 20, baseY - 1, 40, 1);

      // 5 tiered crimson-wall & emerald-tile stories (y = 112..153)
      for (let tier = 0; tier < 5; tier++) {
        const w = 36 - tier * 3;
        const h = 7;
        const ty = baseY - (tier + 1) * 7 - 1;
        const half = Math.floor(w * 0.5);

        // Story wall (left shadow, mid crimson, sunlit right rim)
        ctx.fillStyle = out;
        ctx.fillRect(cx - half - 1, ty, w + 2, h + 1);
        ctx.fillStyle = '#6b2220';
        ctx.fillRect(cx - half, ty + 2, Math.floor(w * 0.45), h - 2);
        ctx.fillStyle = '#a6382e';
        ctx.fillRect(cx - half + Math.floor(w * 0.45), ty + 2, Math.ceil(w * 0.55), h - 2);
        ctx.fillStyle = '#d45846';
        ctx.fillRect(cx + half - 3, ty + 2, 3, h - 2);

        // Warm gallery lantern dots & dark timber pillars
        ctx.fillStyle = '#ffe08f';
        for (let lx = cx - half + 4; lx < cx + half - 3; lx += 6) {
          ctx.fillRect(lx, ty + 4, 2, 2);
        }

        // Upturned emerald-jade glazed eaves overhanging each tier
        const eaveHalf = half + 3;
        fillPolyInt(ctx, du, [
          [cx - eaveHalf - 1, ty + 2],
          [cx - half + 1, ty - 2],
          [cx + half - 1, ty - 2],
          [cx + eaveHalf + 1, ty + 2],
          [cx + half, ty + 4],
          [cx - half, ty + 4]
        ], out);
        fillPolyInt(ctx, du, [
          [cx - eaveHalf, ty + 2],
          [cx - half + 2, ty - 1],
          [cx + half - 2, ty - 1],
          [cx + eaveHalf, ty + 2]
        ], '#265448');
        // Sunlit right roof slope & jade rim highlight
        fillPolyInt(ctx, du, [
          [cx, ty + 2],
          [cx, ty - 1],
          [cx + half - 2, ty - 1],
          [cx + eaveHalf, ty + 2]
        ], '#438571');
        ctx.fillStyle = '#73baa0';
        ctx.fillRect(cx + 1, ty - 1, Math.max(2, half - 2), 1);
        ctx.fillStyle = '#265448';
        ctx.fillRect(cx - eaveHalf, ty + 1, 2, 1);
        ctx.fillStyle = '#73baa0';
        ctx.fillRect(cx + eaveHalf - 1, ty + 1, 2, 1);
      }

      // Top ridge beam & golden spire finial (y = 110..116)
      const topY = baseY - 37;
      ctx.fillStyle = '#e8c068';
      ctx.fillRect(cx - 10, topY, 20, 1);
      ctx.fillRect(cx - 1, topY - 4, 2, 4);
      ctx.fillStyle = '#fff4cc';
      ctx.fillRect(cx, topY - 4, 1, 2);
    }

    // 2C. Sun Yat-sen Memorial Hall (中山纪念堂) at (238, 178)
    {
      const cx = 238;
      const baseY = 178;

      // Broad granite palace terrace & front stairs
      ctx.fillStyle = out;
      ctx.fillRect(cx - 34, baseY - 2, 68, 9);
      ctx.fillStyle = '#857b7a';
      ctx.fillRect(cx - 33, baseY - 1, 34, 7);
      ctx.fillStyle = '#cfc3b4';
      ctx.fillRect(cx + 1, baseY - 1, 32, 7);
      ctx.fillStyle = '#ede2d0';
      ctx.fillRect(cx - 33, baseY - 1, 66, 2);
      ctx.fillStyle = '#f5ebd8';
      ctx.fillRect(cx - 9, baseY + 1, 18, 5);

      // Crimson octagonal colonnade hall (y = 161..177)
      ctx.fillStyle = out;
      ctx.fillRect(cx - 26, baseY - 17, 52, 16);
      ctx.fillStyle = '#6b2220';
      ctx.fillRect(cx - 25, baseY - 16, 20, 14);
      ctx.fillStyle = '#a8382e';
      ctx.fillRect(cx - 5, baseY - 16, 30, 14);
      ctx.fillStyle = '#d15645';
      ctx.fillRect(cx + 18, baseY - 16, 7, 14);

      // Recessed arched entrance portals glowing amber + colonnade pillars
      ctx.fillStyle = '#fae09e';
      for (let px = cx - 20; px <= cx + 16; px += 9) {
        ctx.fillRect(px, baseY - 11, 5, 9);
      }
      ctx.fillStyle = '#f2e4ce';
      for (let px = cx - 24; px <= cx + 22; px += 9) {
        ctx.fillRect(px, baseY - 15, 2, 13);
      }
      // White stone eaves cornice frieze
      ctx.fillStyle = '#ebe0cc';
      ctx.fillRect(cx - 26, baseY - 17, 52, 2);

      // Iconic Royal-Blue Glazed Octagonal Double-Tiered Palace Roof (y = 136..162)
      // Lower tier octagonal skirt
      fillPolyInt(ctx, du, [
        [cx - 31, baseY - 16],
        [cx - 21, baseY - 27],
        [cx + 21, baseY - 27],
        [cx + 31, baseY - 16]
      ], out);
      fillPolyInt(ctx, du, [
        [cx - 29, baseY - 17],
        [cx - 20, baseY - 26],
        [cx, baseY - 26],
        [cx, baseY - 17]
      ], '#1e4278');
      fillPolyInt(ctx, du, [
        [cx, baseY - 17],
        [cx, baseY - 26],
        [cx + 20, baseY - 26],
        [cx + 29, baseY - 17]
      ], '#346ec2');
      fillPolyInt(ctx, du, [
        [cx + 8, baseY - 17],
        [cx + 10, baseY - 26],
        [cx + 20, baseY - 26],
        [cx + 28, baseY - 17]
      ], '#5fa0eb');

      // Upper octagonal pyramidal roof & golden finial
      fillPolyInt(ctx, du, [
        [cx - 21, baseY - 26],
        [cx, baseY - 41],
        [cx + 21, baseY - 26]
      ], out);
      fillPolyInt(ctx, du, [
        [cx - 19, baseY - 27],
        [cx, baseY - 39],
        [cx, baseY - 27]
      ], '#224a87');
      fillPolyInt(ctx, du, [
        [cx, baseY - 27],
        [cx, baseY - 39],
        [cx + 19, baseY - 27]
      ], '#4684d6');
      fillPolyInt(ctx, du, [
        [cx + 4, baseY - 27],
        [cx, baseY - 39],
        [cx + 18, baseY - 27]
      ], '#78b5f5');

      // Octagonal golden roof rib seams & gilded apex knob
      ctx.fillStyle = '#ffd97d';
      ctx.fillRect(cx - 1, baseY - 43, 2, 4);
      ctx.fillRect(cx - 12, baseY - 27, 24, 1);
      ctx.fillStyle = '#fff5cc';
      ctx.fillRect(cx, baseY - 43, 1, 2);
    }

    // 2D. Baiyun Cableway (白云索道): Lower (140, 198) <-> Upper (312, 118) + Pylons & Cable
    {
      const lx = 140;
      const ly = 198;
      const ux = 312;
      const uy = 118;

      // Support Pylons along (140, 198) -> (312, 118), positioned clear of Memorial Hall
      const pylonTs = [0.29, 0.76];
      for (let i = 0; i < pylonTs.length; i++) {
        const t = pylonTs[i];
        const px = Math.round(lx + (ux - lx) * t);
        const py = Math.round(ly + (uy - ly) * t);
        const ph = 18;
        ctx.fillStyle = out;
        ctx.fillRect(px - 2, py, 4, ph);
        ctx.fillStyle = '#6c7782';
        ctx.fillRect(px - 1, py + 1, 1, ph - 1);
        ctx.fillStyle = '#cfd6de';
        ctx.fillRect(px, py + 1, 1, ph - 1); // sunlit right pylon face
        // Crossarm & pulley wheels
        ctx.fillStyle = out;
        ctx.fillRect(px - 5, py - 1, 10, 3);
        ctx.fillStyle = '#d4cdc4';
        ctx.fillRect(px - 4, py, 8, 1);
      }

      // Upper Mountain Station (312, 118) perched on Baiyun slope
      ctx.fillStyle = out;
      ctx.fillRect(ux - 18, uy - 9, 36, 15);
      ctx.fillStyle = '#525963';
      ctx.fillRect(ux - 17, uy - 5, 22, 10);
      ctx.fillStyle = '#9ea6ad';
      ctx.fillRect(ux + 5, uy - 5, 11, 10);
      // Curved Lingnan modernist roof & glowing glass boarding bay
      ctx.fillStyle = '#2c424a';
      ctx.fillRect(ux - 19, uy - 10, 38, 4);
      ctx.fillStyle = '#d9cfc4';
      ctx.fillRect(ux - 17, uy - 10, 34, 1);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(ux - 13, uy - 3, 20, 5);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(ux - 9, uy - 3, 8, 1);
      // Bullwheel housing
      ctx.fillStyle = out;
      ctx.fillRect(ux - 4, uy - 2, 6, 4);

      // Lower Foothill Station (140, 198)
      ctx.fillStyle = out;
      ctx.fillRect(lx - 17, ly - 8, 34, 14);
      ctx.fillStyle = '#695c57';
      ctx.fillRect(lx - 16, ly - 4, 20, 9);
      ctx.fillStyle = '#b5a699';
      ctx.fillRect(lx + 4, ly - 4, 11, 9);
      ctx.fillStyle = '#344f57';
      ctx.fillRect(lx - 18, ly - 9, 36, 4);
      ctx.fillStyle = '#e8dcc8';
      ctx.fillRect(lx - 16, ly - 9, 32, 1);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(lx - 12, ly - 2, 18, 5);
      ctx.fillStyle = out;
      ctx.fillRect(lx - 2, ly - 2, 5, 4);

      // Tension steel cable lines (main track + upper haul cable)
      ctx.globalAlpha = 0.72;
      drawLineInt(ctx, lx, ly, ux, uy, 1, '#292429', du);
      drawLineInt(ctx, lx, ly - 2, ux, uy - 2, 1, '#b8c4cc', du);
      ctx.globalAlpha = 1;
    }
  }

  // --------------------------------------------------------------------------
  // 3. Tianhe & North-East Skyline (x = 560..1280, y = 55..216)
  // --------------------------------------------------------------------------
  function drawTianheSkyline(ctx, p, du) {
    const out = p.outline || DEFAULT_OUTLINE;

    // 3A. Tianhe Sports Center (天河体育中心) — curved white-steel stadium bowl (595, 178)
    {
      const cx = 595;
      const baseY = 188;

      // Stadium concrete base & outer radial ribs
      ctx.fillStyle = out;
      ctx.fillRect(cx - 38, baseY - 12, 76, 14);
      ctx.fillStyle = '#7b7882';
      ctx.fillRect(cx - 37, baseY - 10, 42, 11);
      ctx.fillStyle = '#b8b2b8';
      ctx.fillRect(cx + 5, baseY - 10, 31, 11);
      for (let rx = cx - 32; rx <= cx + 32; rx += 8) {
        ctx.fillStyle = '#524e59';
        ctx.fillRect(rx, baseY - 9, 1, 9);
      }

      // Sweeping saddle-curved white-steel roof canopy (y = 160..180)
      fillPolyInt(ctx, du, [
        [cx - 41, baseY - 12],
        [cx - 28, baseY - 24],
        [cx, baseY - 21],
        [cx + 28, baseY - 25],
        [cx + 41, baseY - 12],
        [cx + 34, baseY - 8],
        [cx - 34, baseY - 8]
      ], out);
      fillPolyInt(ctx, du, [
        [cx - 39, baseY - 12],
        [cx - 27, baseY - 23],
        [cx, baseY - 20],
        [cx + 27, baseY - 24],
        [cx + 39, baseY - 12],
        [cx + 33, baseY - 10],
        [cx - 33, baseY - 10]
      ], '#c9c5cc');
      // Sunlit right canopy slope facing (980, 92)
      fillPolyInt(ctx, du, [
        [cx, baseY - 20],
        [cx + 27, baseY - 24],
        [cx + 38, baseY - 12],
        [cx + 12, baseY - 11]
      ], '#f5ede0');
      // Dark interior stadium bowl mouth & warm stadium floodlight dots
      ctx.fillStyle = '#2d333d';
      ctx.fillRect(cx - 28, baseY - 12, 56, 4);
      ctx.fillStyle = '#ffe08f';
      for (let lx = cx - 24; lx <= cx + 24; lx += 8) {
        ctx.fillRect(lx, baseY - 13, 2, 1);
      }
      drawLineInt(ctx, cx, baseY - 20, cx + 27, baseY - 24, 1, '#fff8eb', du);
    }

    // 3B. CITIC Plaza (中信广场) — twin silver-cyan spire skyscraper (spires 653 & 674, y=96)
    // Positioned at x = 644..682 cleanly left of Canton Tower crown & CTF
    {
      const x0 = 644;
      const w = 38;
      const topY = 118;
      const baseY = 216;

      // Twin silver-cyan rooftop spires (right spire hits beacon (674, 96))
      const spireXs = [653, 674];
      for (let i = 0; i < spireXs.length; i++) {
        const sx = spireXs[i];
        ctx.fillStyle = out;
        ctx.fillRect(sx - 2, 95, 4, 24);
        ctx.fillStyle = '#6c919c';
        ctx.fillRect(sx - 1, 96, 1, 22);
        ctx.fillStyle = '#d4f2f2';
        ctx.fillRect(sx, 96, 1, 22);
      }

      // Main silver-cyan tower shaft
      ctx.fillStyle = out;
      ctx.fillRect(x0 - 1, topY - 1, w + 2, baseY - topY + 2);
      ctx.fillStyle = '#4e7382';
      ctx.fillRect(x0, topY, 17, baseY - topY);
      ctx.fillStyle = '#7da8b3';
      ctx.fillRect(x0 + 17, topY, 16, baseY - topY);
      ctx.fillStyle = '#b8e0e0';
      ctx.fillRect(x0 + 33, topY, 5, baseY - topY);
      ctx.fillStyle = '#ffebc2';
      ctx.fillRect(x0 + 37, topY, 1, baseY - topY); // sunset rim

      // Iconic diagonal rooftop bevel crown & glowing cyan-amber floor grid
      ctx.fillStyle = '#dff2f0';
      ctx.fillRect(x0 + 2, topY + 1, w - 4, 2);
      for (let fy = topY + 5; fy < baseY - 4; fy += 5) {
        ctx.fillStyle = '#334d59';
        ctx.fillRect(x0 + 1, fy + 3, w - 2, 1);
        ctx.fillStyle = (fy % 15 === 0) ? '#fae09e' : '#9ed4d6';
        ctx.fillRect(x0 + 3, fy, 12, 2);
        ctx.fillRect(x0 + 19, fy, 14, 2);
      }
    }

    // 3C. Supporting Tianhe CBD Skyscrapers flanking Sports Center & CITIC (zero sky/horizon voids)
    const tianheTowers = [
      { x: 540, w: 22, topY: 132, baseY: 216, shade: '#4e5d6b', lit: '#7c93a3', rim: '#ebd1be' },
      { x: 622, w: 20, topY: 140, baseY: 216, shade: '#5e5666', lit: '#8e8294', rim: '#f2ccb0' },
      { x: 734, w: 26, topY: 134, baseY: 216, shade: '#526873', lit: '#829ea8', rim: '#fae0b8' },
      { x: 766, w: 28, topY: 148, baseY: 216, shade: '#6e5c63', lit: '#a18688', rim: '#f5cfa8' },
      { x: 800, w: 24, topY: 160, baseY: 216, shade: '#576870', lit: '#859ca1', rim: '#e6cfc0' }
    ];
    for (let i = 0; i < tianheTowers.length; i++) {
      const t = tianheTowers[i];
      const h = t.baseY - t.topY;
      ctx.fillStyle = out;
      ctx.fillRect(t.x - 1, t.topY - 1, t.w + 2, h + 1);
      ctx.fillStyle = t.shade;
      ctx.fillRect(t.x, t.topY, Math.floor(t.w * 0.55), h);
      ctx.fillStyle = t.lit;
      ctx.fillRect(t.x + Math.floor(t.w * 0.55), t.topY, Math.ceil(t.w * 0.45), h);
      ctx.fillStyle = t.rim;
      ctx.fillRect(t.x + t.w - 1, t.topY, 1, h);
      ctx.fillRect(t.x, t.topY, t.w, 1);
      for (let fy = t.topY + 4; fy < t.baseY - 4; fy += 5) {
        ctx.fillStyle = (fy + i * 3) % 10 === 0 ? '#fae09e' : '#8dc2c7';
        ctx.fillRect(t.x + 3, fy, t.w - 6, 2);
      }
    }
  }

  // --------------------------------------------------------------------------
  // 4. North-Bank Heritage, Zhujiang New Town CBD & Pazhou (y = 84..295)
  // --------------------------------------------------------------------------
  function drawShamianVilla(ctx, du, x, baseY, w, h, wallShade, wallLit, roofShade, roofLit, style, out) {
    const ty = baseY - h;
    const sw = Math.max(5, Math.floor(w * 0.24));
    const fw = w - sw;

    // 3/4 building block (left cool shade, right sunset-lit facade per (980, 92) key light!)
    ctx.fillStyle = out;
    ctx.fillRect(x - 1, ty - 1, w + 2, h + 1);
    ctx.fillStyle = wallShade;
    ctx.fillRect(x, ty + 4, sw, h - 4);
    ctx.fillStyle = wallLit;
    ctx.fillRect(x + sw, ty + 4, fw, h - 4);
    ctx.fillStyle = '#fff0d8';
    ctx.fillRect(x + w - 1, ty + 4, 1, h - 4); // right sunlit rim

    // Pitched hip / mansard / pediment roof
    if (style === 'mansard') {
      fillPolyInt(ctx, du, [[x - 1, ty + 5], [x + 3, ty - 5], [x + w - 3, ty - 5], [x + w + 1, ty + 5]], out);
      fillPolyInt(ctx, du, [[x, ty + 4], [x + 4, ty - 4], [x + Math.floor(w * 0.45), ty - 4], [x + Math.floor(w * 0.45), ty + 4]], roofShade);
      fillPolyInt(ctx, du, [[x + Math.floor(w * 0.45), ty + 4], [x + Math.floor(w * 0.45), ty - 4], [x + w - 4, ty - 4], [x + w, ty + 4]], roofLit);
    } else if (style === 'cupola') {
      ctx.fillStyle = roofShade;
      ctx.fillRect(x, ty, w, 4);
      ctx.fillStyle = roofLit;
      ctx.fillRect(x + sw, ty, fw, 3);
      // Corner copper dome cupola
      const dx = x + w - 9;
      ctx.fillStyle = out;
      fillEllipseInt(ctx, du, dx, ty - 3, 6, 5, out);
      fillEllipseInt(ctx, du, dx, ty - 3, 5, 4, '#396b64');
      fillEllipseInt(ctx, du, dx + 1, ty - 4, 3, 2, '#73b3a6');
      ctx.fillStyle = '#ffe299';
      ctx.fillRect(dx, ty - 9, 1, 3);
    } else {
      const peakX = x + Math.floor(w * 0.52);
      fillPolyInt(ctx, du, [[x - 2, ty + 5], [peakX, ty - 6], [x + w + 2, ty + 5]], out);
      fillPolyInt(ctx, du, [[x - 1, ty + 4], [peakX, ty - 5], [peakX, ty + 4]], roofShade);
      fillPolyInt(ctx, du, [[peakX, ty + 4], [peakX, ty - 5], [x + w + 1, ty + 4]], roofLit);
    }

    // White classical cornice & corner pilasters
    ctx.fillStyle = '#f2e8d6';
    ctx.fillRect(x, ty + 4, w, 2);
    ctx.fillRect(x + sw, ty + 6, 1, h - 6);
    ctx.fillRect(x + w - 2, ty + 6, 1, h - 6);

    // 2F Arched colonial windows with shutters & warm interiors
    for (let wx = x + sw + 2; wx < x + w - 5; wx += 8) {
      ctx.fillStyle = '#241c1a';
      ctx.fillRect(wx, ty + 10, 5, 8);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(wx + 1, ty + 11, 3, 6);
      ctx.fillStyle = '#fff7de';
      ctx.fillRect(wx + 2, ty + 11, 1, 2);
      ctx.fillStyle = '#f2e8d6';
      ctx.fillRect(wx, ty + 9, 5, 1);
    }

    // 1F Arched colonnade veranda arcade
    ctx.fillStyle = '#2c2224';
    ctx.fillRect(x + sw + 2, baseY - 12, fw - 4, 12);
    for (let ax = x + sw + 3; ax < x + w - 5; ax += 7) {
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(ax, baseY - 10, 4, 9);
      ctx.fillStyle = '#f2e8d6';
      ctx.fillRect(ax - 1, baseY - 12, 2, 12);
    }
    ctx.fillStyle = '#cfc3b4';
    ctx.fillRect(x, baseY - 2, w, 2);
  }

  function drawNorthBankDistricts(ctx, p, du) {
    const out = p.outline || DEFAULT_OUTLINE;

    // 4A. Huacheng Avenue Roadway Strip across Zhujiang New Town (x = 430..836, y = 262..268)
    ctx.fillStyle = '#2b2428';
    ctx.fillRect(426, 261, 412, 9);
    ctx.fillStyle = '#423c42';
    ctx.fillRect(426, 262, 412, 7);
    ctx.fillStyle = '#b5a28c';
    ctx.fillRect(426, 261, 412, 1);
    ctx.fillRect(426, 269, 412, 1);

    // 4B. Shamian Island (沙面岛, x = 12..148, y = 205..286)
    // Lush rear banyan garden crowns peaking behind the colonial villas
    drawBanyanTree(ctx, 28,  234, 9, 101, p);
    drawBanyanTree(ctx, 64,  234, 8, 103, p);
    drawBanyanTree(ctx, 98,  234, 9, 107, p);
    drawBanyanTree(ctx, 132, 234, 8, 113, p);
    drawShamianVilla(ctx, du, 14,  272, 30, 38, '#a3875d', '#e3c48e', '#8c3f34', '#c7614c', 'gable', out);
    drawShamianVilla(ctx, du, 47,  272, 31, 42, '#628575', '#9ec9b3', '#36454d', '#5c727d', 'mansard', out);
    drawShamianVilla(ctx, du, 81,  272, 31, 40, '#96524b', '#d98474', '#7a352c', '#b55644', 'gable', out);
    drawShamianVilla(ctx, du, 115, 272, 31, 38, '#a69a88', '#ede0ca', '#43545c', '#6a828a', 'cupola', out);

    // 4C. Canton Customs House (粤海关大钟楼, x = 168, y = 224 clock tower)
    {
      const cx = 168;
      const baseY = 274;
      const x = 149;
      const w = 39;

      // Neoclassical 3-story granite hall (y = 240..274)
      ctx.fillStyle = out;
      ctx.fillRect(x - 1, baseY - 35, w + 2, 36);
      ctx.fillStyle = '#8d8580';
      ctx.fillRect(x, baseY - 34, 14, 34);
      ctx.fillStyle = '#cfc4b6';
      ctx.fillRect(x + 14, baseY - 34, w - 14, 34);
      ctx.fillStyle = '#f2e6d4';
      ctx.fillRect(x + w - 1, baseY - 34, 1, 34);

      // Granite portico pediment & Corinthian columns
      fillPolyInt(ctx, du, [[x + 4, baseY - 34], [cx, baseY - 42], [x + w - 4, baseY - 34]], out);
      fillPolyInt(ctx, du, [[x + 6, baseY - 34], [cx, baseY - 40], [x + w - 6, baseY - 34]], '#e3d6c4');
      for (let colX = x + 4; colX <= x + w - 6; colX += 7) {
        ctx.fillStyle = colX < cx ? '#b8ad9f' : '#f2e6d4';
        ctx.fillRect(colX, baseY - 22, 2, 20);
      }
      // Illuminated hall windows
      for (let wy = baseY - 30; wy <= baseY - 12; wy += 9) {
        for (let wx = x + 6; wx <= x + w - 8; wx += 8) {
          ctx.fillStyle = '#241c1a';
          ctx.fillRect(wx, wy, 4, 6);
          ctx.fillStyle = '#fae09e';
          ctx.fillRect(wx + 1, wy + 1, 2, 4);
        }
      }

      // Rising Neoclassical Clock Tower (x = 160..176, y = 214..240)
      ctx.fillStyle = out;
      ctx.fillRect(cx - 9, 213, 18, 28);
      ctx.fillStyle = '#918882';
      ctx.fillRect(cx - 8, 214, 6, 26);
      ctx.fillStyle = '#dbd0c2';
      ctx.fillRect(cx - 2, 214, 10, 26);
      ctx.fillStyle = '#fff2de';
      ctx.fillRect(cx + 7, 214, 1, 26);

      // Illuminated circular clock face centered at (168, 224)
      fillDiscInt(ctx, du, cx, 224, 5, out);
      fillDiscInt(ctx, du, cx, 224, 4, '#fff5cc');
      ctx.fillStyle = out;
      ctx.fillRect(cx, 221, 1, 4);
      ctx.fillRect(cx, 224, 3, 1);

      // Ribbed copper-granite dome cupola (y = 197..214)
      fillEllipseInt(ctx, du, cx, 211, 8, 7, out);
      fillEllipseInt(ctx, du, cx, 211, 7, 6, '#39635e');
      fillEllipseInt(ctx, du, cx + 2, 210, 4, 4, '#6aa39a');
      ctx.fillStyle = '#e8c468';
      ctx.fillRect(cx - 1, 198, 2, 6);
    }

    // 4D. Sacred Heart Cathedral (石室圣心大教堂, cx = 242, twin spires y = 196)
    {
      const cx = 242;
      const baseY = 274;

      // Twin Gothic granite towers (x = 223..235 and x = 249..261, spires to y = 196)
      const spires = [cx - 13, cx + 13];
      for (let i = 0; i < spires.length; i++) {
        const sx = spires[i];
        ctx.fillStyle = out;
        ctx.fillRect(sx - 6, 224, 12, 50);
        ctx.fillStyle = '#857d7d';
        ctx.fillRect(sx - 5, 225, 4, 48);
        ctx.fillStyle = '#cfc4b6';
        ctx.fillRect(sx - 1, 225, 6, 48);
        ctx.fillStyle = '#f2e6d4';
        ctx.fillRect(sx + 4, 225, 1, 48);

        // Belfry louvers
        ctx.fillStyle = '#241c1a';
        ctx.fillRect(sx - 3, 229, 6, 7);
        ctx.fillStyle = '#f0ca78';
        ctx.fillRect(sx - 2, 231, 4, 4);

        // Pointed Gothic stone spire + golden cross at y = 196
        fillPolyInt(ctx, du, [[sx - 6, 225], [sx, 199], [sx + 6, 225]], out);
        fillPolyInt(ctx, du, [[sx - 5, 224], [sx, 201], [sx, 224]], '#7a7272');
        fillPolyInt(ctx, du, [[sx, 224], [sx, 201], [sx + 5, 224]], '#d1c5b6');
        ctx.fillStyle = '#ffe07d';
        ctx.fillRect(sx, 195, 1, 6);
        ctx.fillRect(sx - 2, 197, 5, 1);
      }

      // Central Gothic granite nave & rose window (x = 233..251, y = 236..274)
      ctx.fillStyle = out;
      ctx.fillRect(cx - 10, 236, 20, 38);
      fillPolyInt(ctx, du, [[cx - 10, 237], [cx, 227], [cx + 10, 237]], out);
      fillPolyInt(ctx, du, [[cx - 9, 237], [cx, 229], [cx + 9, 237]], '#cfc4b6');
      ctx.fillStyle = '#b5aaa0';
      ctx.fillRect(cx - 9, 237, 8, 36);
      ctx.fillStyle = '#dcd0c0';
      ctx.fillRect(cx - 1, 237, 10, 36);

      // Luminous stained-glass rose window
      fillDiscInt(ctx, du, cx, 245, 5, out);
      fillDiscInt(ctx, du, cx, 245, 4, '#24313b');
      ctx.fillStyle = '#e06055'; ctx.fillRect(cx - 1, 242, 3, 2);
      ctx.fillStyle = '#6ed4cf'; ctx.fillRect(cx - 3, 244, 2, 2);
      ctx.fillStyle = '#ffe07d'; ctx.fillRect(cx + 1, 244, 2, 2);
      ctx.fillStyle = '#fff8de'; ctx.fillRect(cx, 245, 1, 1);

      // Triple pointed Gothic portals glowing warmly at street level
      const portals = [cx - 14, cx, cx + 14];
      for (let i = 0; i < portals.length; i++) {
        const px = portals[i];
        ctx.fillStyle = '#241c1a';
        ctx.fillRect(px - 3, baseY - 12, 6, 12);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(px - 2, baseY - 10, 4, 9);
      }
    }

    // 4E. Mid-West Commercial Waterfront Blocks (x = 274..396, y = 210..275) — Zero Gap!
    {
      // Block 1: Aiqun Mansion (爱群大厦) Art-Deco stepped landmark (x = 274..304, topY = 210)
      const ax = 274, aw = 30, ay = 210, ab = 275;
      ctx.fillStyle = out;
      ctx.fillRect(ax - 1, ay - 1, aw + 2, ab - ay + 2);
      ctx.fillRect(ax + 5, ay - 9, 20, 9);
      ctx.fillStyle = '#8c7e76';
      ctx.fillRect(ax, ay, 10, ab - ay);
      ctx.fillStyle = '#d6c6b2';
      ctx.fillRect(ax + 10, ay, 20, ab - ay);
      ctx.fillStyle = '#f5e6cc';
      ctx.fillRect(ax + aw - 1, ay, 1, ab - ay);
      // Stepped crown tower
      ctx.fillStyle = '#cfc0ac';
      ctx.fillRect(ax + 6, ay - 8, 18, 8);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(ax + 11, ay - 6, 8, 4);
      // Vertical art-deco piers & glowing window bands
      for (let fy = ay + 4; fy < ab - 6; fy += 6) {
        ctx.fillStyle = '#383036';
        ctx.fillRect(ax + 3, fy, aw - 6, 3);
        ctx.fillStyle = (fy % 12 === 0) ? '#fae09e' : '#85b3b8';
        ctx.fillRect(ax + 4, fy + 1, aw - 8, 2);
      }
      ctx.fillStyle = '#ebe0ce';
      ctx.fillRect(ax + 9, ay + 2, 2, ab - ay - 4);
      ctx.fillRect(ax + 19, ay + 2, 2, ab - ay - 4);

      // Block 2: Xidi Waterfront Arcade Hotel (x = 307..346, topY = 224)
      const bx = 307, bw = 39, by = 224, bb = 275;
      ctx.fillStyle = out;
      ctx.fillRect(bx - 1, by - 1, bw + 2, bb - by + 2);
      ctx.fillStyle = '#754f47';
      ctx.fillRect(bx, by, 10, bb - by);
      ctx.fillStyle = '#ba7a62';
      ctx.fillRect(bx + 10, by, 29, bb - by);
      ctx.fillStyle = '#f2c8a0';
      ctx.fillRect(bx + bw - 1, by, 1, bb - by);
      ctx.fillStyle = '#e8d7c0';
      ctx.fillRect(bx, by, bw, 3);
      for (let fy = by + 6; fy < bb - 10; fy += 6) {
        for (let wx = bx + 4; wx < bx + bw - 5; wx += 7) {
          ctx.fillStyle = '#241c1a';
          ctx.fillRect(wx, fy, 4, 4);
          ctx.fillStyle = ((wx + fy) % 3 === 0) ? '#7eaeb5' : '#fae09e';
          ctx.fillRect(wx + 1, fy + 1, 2, 2);
        }
      }
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(bx + 4, bb - 7, bw - 8, 5);

      // Block 3: Haizhu Square Teal-Glass Riverfront Tower + Gallery Wing (x = 349..395, topY = 216)
      const cx = 349, cw = 28, cy = 216, cb = 275;
      ctx.fillStyle = out;
      ctx.fillRect(cx - 1, cy - 1, cw + 2, cb - cy + 2);
      ctx.fillStyle = '#425b66';
      ctx.fillRect(cx, cy, 10, cb - cy);
      ctx.fillStyle = '#6c98a3';
      ctx.fillRect(cx + 10, cy, 18, cb - cy);
      ctx.fillStyle = '#d6e8e4';
      ctx.fillRect(cx + cw - 1, cy, 1, cb - cy);
      for (let fy = cy + 4; fy < cb - 6; fy += 5) {
        ctx.fillStyle = '#2d414a';
        ctx.fillRect(cx + 1, fy + 3, cw - 2, 1);
        ctx.fillStyle = (fy % 10 === 0) ? '#fae09e' : '#9ed4d6';
        ctx.fillRect(cx + 3, fy, cw - 6, 2);
      }
      // Low connecting waterfront pavilion (x = 378..396, topY = 248)
      ctx.fillStyle = out;
      ctx.fillRect(377, 247, 19, 28);
      ctx.fillStyle = '#756b6e';
      ctx.fillRect(378, 248, 6, 26);
      ctx.fillStyle = '#b5a8a0';
      ctx.fillRect(384, 248, 11, 26);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(380, 260, 12, 8);
    }

    // 4F. Guangzhou Opera House (广州大剧院, cx = 434, y = 248) — Twin faceted "pebble" boulders
    {
      const baseY = 272;
      // Stone plaza deck under Opera House
      ctx.fillStyle = out;
      ctx.fillRect(396, baseY - 2, 80, 6);
      ctx.fillStyle = '#b5a494';
      ctx.fillRect(397, baseY - 1, 78, 4);

      // Left Grand Pebble (x = 398..444, y = 232..270)
      fillPolyInt(ctx, du, [
        [398, baseY], [404, 248], [418, 232], [438, 234], [446, 250], [442, baseY]
      ], out);
      fillPolyInt(ctx, du, [
        [400, baseY - 1], [406, 249], [419, 234], [427, 248], [418, baseY - 1]
      ], '#555461'); // cool left granite facet
      fillPolyInt(ctx, du, [
        [419, 234], [437, 236], [427, 248]
      ], '#a8a2ad'); // top mid facet
      fillPolyInt(ctx, du, [
        [427, 248], [437, 236], [444, 250], [440, baseY - 1], [418, baseY - 1]
      ], '#cfc3bc'); // sunlit right facet
      drawLineInt(ctx, 419, 234, 437, 236, 1, '#fff0d8', du);
      drawLineInt(ctx, 437, 236, 444, 250, 1, '#ffe4be', du);
      drawLineInt(ctx, 406, 249, 427, 248, 1, '#7c7b87', du);
      // Faceted glowing glass atrium triangle inside Grand Pebble
      fillPolyInt(ctx, du, [[415, 268], [426, 246], [439, 268]], '#263942');
      fillPolyInt(ctx, du, [[418, 267], [426, 251], [435, 267]], '#fae09e');
      drawLineInt(ctx, 426, 246, 422, 268, 1, '#587882', du);
      drawLineInt(ctx, 420, 258, 433, 258, 1, '#587882', du);

      // Right Minor Pebble (x = 446..474, y = 246..270)
      fillPolyInt(ctx, du, [
        [445, baseY], [448, 252], [460, 245], [472, 252], [474, baseY]
      ], out);
      fillPolyInt(ctx, du, [[447, baseY - 1], [450, 253], [460, 247], [459, baseY - 1]], '#474752');
      fillPolyInt(ctx, du, [[459, baseY - 1], [460, 247], [471, 253], [472, baseY - 1]], '#9c969c');
      drawLineInt(ctx, 460, 247, 471, 253, 1, '#fae3ba', du);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(455, 261, 10, 6);
    }

    // 4G. IFC West Tower (广州国际金融中心/西塔, x = 492..546, topY = 98, baseY = 258)
    {
      const cx = 519;
      const topY = 98;
      const baseY = 258;
      const h = baseY - topY; // 160

      // Curved tapered parabolic outline + crystal glass faces
      for (let dy = 0; dy <= h; dy++) {
        const u = dy / h; // 0 at top -> 1 at base
        // Gentle outward curve widest slightly below middle, tapering sharply near crown
        const hw = Math.round(11 + 16 * Math.pow(u, 0.72));
        const y = topY + dy;
        ctx.fillStyle = out;
        ctx.fillRect(cx - hw - 1, y, hw * 2 + 2, 1);
        ctx.fillStyle = '#385669'; // shaded left glass
        ctx.fillRect(cx - hw, y, Math.floor(hw * 0.85), 1);
        ctx.fillStyle = '#6091a3'; // mid cyan glass
        ctx.fillRect(cx - hw + Math.floor(hw * 0.85), y, Math.floor(hw * 0.65), 1);
        ctx.fillStyle = '#9cd1d6'; // lit right glass
        ctx.fillRect(cx + Math.floor(hw * 0.5), y, Math.ceil(hw * 0.5), 1);
        ctx.fillStyle = '#ffe7b8'; // upper-right sunset edge highlight
        ctx.fillRect(cx + hw - 1, y, 1, 1);

        // Horizontal floor spandrel bands + warm lit office ribbons
        if (dy > 6 && dy % 7 === 0) {
          ctx.fillStyle = '#263a45';
          ctx.fillRect(cx - hw, y, hw * 2, 1);
        } else if (dy > 8 && dy % 14 === 3) {
          ctx.fillStyle = '#fae09e';
          ctx.fillRect(cx - hw + 3, y, Math.max(4, hw * 2 - 6), 2);
        }
      }

      // Crisp diagonal pixel diamond diagrid structural ribs across IFC shaft
      ctx.fillStyle = '#253842';
      for (let startY = topY + 8; startY < baseY - 12; startY += 20) {
        for (let step = 0; step < 20; step += 2) {
          const y = startY + step;
          if (y >= baseY - 1) break;
          const u = (y - topY) / h;
          const hw = Math.round(11 + 16 * Math.pow(u, 0.72));
          const ox = Math.round((step / 20) * (hw * 1.8) - hw * 0.9);
          ctx.fillRect(cx + ox, y, 1, 2);
          ctx.fillRect(cx - ox, y, 1, 2);
        }
      }
      // Crown helipad ring & slanted tip
      ctx.fillStyle = '#e8eff0';
      ctx.fillRect(cx - 11, topY, 22, 2);
      ctx.fillStyle = '#ffe5ad';
      ctx.fillRect(cx - 1, topY - 2, 2, 3);
    }

    // 4H. Flower City Square Cultural Wings (花城广场, x = 554..664, y = 212..262)
    {
      // Left Wing: Guangzhou Library (stacked architectural volumes, x = 555..585, baseY = 260)
      const lx = 555, lw = 30, ly = 232, lb = 260;
      ctx.fillStyle = out;
      ctx.fillRect(lx - 1, ly - 1, lw + 2, lb - ly + 2);
      ctx.fillStyle = '#6e656b';
      ctx.fillRect(lx, ly, 10, lb - ly);
      ctx.fillStyle = '#cfc2b4';
      ctx.fillRect(lx + 10, ly, 20, lb - ly);
      ctx.fillStyle = '#fff0d6';
      ctx.fillRect(lx + lw - 1, ly, 1, lb - ly);
      // Stacked cantilevers & reading glass slits
      ctx.fillStyle = '#486e78';
      for (let fy = ly + 4; fy < lb - 4; fy += 6) {
        ctx.fillRect(lx + 3, fy, lw - 6, 3);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(lx + 12, fy + 1, 10, 2);
        ctx.fillStyle = '#486e78';
      }

      // Right Wing: Cultural Pavilion / Grand Plaza Arcade (x = 634..664, baseY = 260)
      const rx = 634, rw = 30, ry = 236, rb = 260;
      ctx.fillStyle = out;
      ctx.fillRect(rx - 1, ry - 1, rw + 2, rb - ry + 2);
      ctx.fillStyle = '#4e4854';
      ctx.fillRect(rx, ry, 10, rb - ry);
      ctx.fillStyle = '#94868c';
      ctx.fillRect(rx + 10, ry, 20, rb - ry);
      ctx.fillStyle = '#f2d3b3';
      ctx.fillRect(rx + rw - 1, ry, 1, rb - ry);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(rx + 4, ry + 6, rw - 8, 10);
      ctx.fillStyle = '#38464d';
      for (let mx = rx + 8; mx < rx + rw - 4; mx += 6) {
        ctx.fillRect(mx, ry + 6, 1, 10);
      }
    }

    // 4I. CTF Finance Centre East Tower (周大福金融中心/东塔, x = 672..728, topY = 84, baseY = 258)
    // Stepped setbacks on left side leave CITIC twin spires (662, 690) cleanly visible!
    {
      const tiers = [
        { x: 672, w: 56, y0: 186, y1: 258 }, // Lower main shaft
        { x: 682, w: 44, y0: 136, y1: 186 }, // Mid setback
        { x: 694, w: 28, y0: 84,  y1: 136 }  // Upper supertall crown (beacon at 700, 84)
      ];

      for (let t = 0; t < tiers.length; t++) {
        const tr = tiers[t];
        const th = tr.y1 - tr.y0;
        ctx.fillStyle = out;
        ctx.fillRect(tr.x - 1, tr.y0 - 1, tr.w + 2, th + 2);

        // Recessed glazed core
        ctx.fillStyle = '#334857';
        ctx.fillRect(tr.x, tr.y0, Math.floor(tr.w * 0.45), th);
        ctx.fillStyle = '#537b8c';
        ctx.fillRect(tr.x + Math.floor(tr.w * 0.45), tr.y0, Math.ceil(tr.w * 0.55), th);

        // Warm lit interior floor bands
        for (let fy = tr.y0 + 5; fy < tr.y1 - 4; fy += 6) {
          ctx.fillStyle = (fy % 12 === 0) ? '#fae09e' : '#8ac0c7';
          ctx.fillRect(tr.x + 2, fy, tr.w - 4, 2);
        }

        // Iconic vertical terracotta-stone structural fins catching upper-right sunset
        for (let fx = tr.x; fx < tr.x + tr.w; fx += 6) {
          const isRightSide = fx >= tr.x + Math.floor(tr.w * 0.5);
          ctx.fillStyle = isRightSide ? '#e8b692' : '#785050';
          ctx.fillRect(fx, tr.y0, 2, th);
        }
        // Crisp sunset rim on right edge & setback ledges
        ctx.fillStyle = '#ffdfb3';
        ctx.fillRect(tr.x + tr.w - 2, tr.y0, 2, th);
        ctx.fillRect(tr.x, tr.y0, tr.w, 2);
      }
    }

    // 4J. Guangdong Museum (广东省博物馆, cx = 764, y = 246) — Carved Chinese lacquer treasure box
    {
      const x = 736;
      const w = 60;
      const baseY = 271;
      const boxTop = 224;
      const boxBot = 259;

      // Dark obsidian structural undercroft & plaza plinth
      ctx.fillStyle = out;
      ctx.fillRect(x + 4, boxBot - 1, w - 8, baseY - boxBot + 2);
      ctx.fillStyle = '#252129';
      ctx.fillRect(x + 5, boxBot, w - 10, baseY - boxBot);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(x + 14, boxBot + 3, w - 28, 6); // illuminated museum lobby entrance

      // Cantilevered upper Chinese lacquer treasure-box volume
      ctx.fillStyle = out;
      ctx.fillRect(x - 1, boxTop - 1, w + 2, boxBot - boxTop + 2);
      ctx.fillStyle = '#732121'; // cool left lacquer shade
      ctx.fillRect(x, boxTop, 16, boxBot - boxTop);
      ctx.fillStyle = '#b33930'; // mid Chinese lacquer crimson
      ctx.fillRect(x + 16, boxTop, 36, boxBot - boxTop);
      ctx.fillStyle = '#df604b'; // sunset-lit right face
      ctx.fillRect(x + 52, boxTop, 8, boxBot - boxTop);
      ctx.fillStyle = '#f5b889';
      ctx.fillRect(x + w - 1, boxTop, 1, boxBot - boxTop);
      ctx.fillRect(x, boxTop, w, 2);

      // Carved obsidian lattice ribs & glowing geometric window slits
      ctx.fillStyle = '#1f1a21';
      for (let gx = x + 6; gx < x + w - 4; gx += 9) {
        ctx.fillRect(gx, boxTop + 3, 2, boxBot - boxTop - 6);
      }
      ctx.fillRect(x + 2, boxTop + 11, w - 4, 2);
      ctx.fillRect(x + 2, boxTop + 23, w - 4, 2);
      ctx.fillStyle = '#fae09e';
      const slits = [[x + 9, boxTop + 6], [x + 27, boxTop + 6], [x + 45, boxTop + 16], [x + 18, boxTop + 16], [x + 36, boxTop + 27]];
      for (let i = 0; i < slits.length; i++) {
        ctx.fillRect(slits[i][0], slits[i][1], 5, 3);
      }
    }

    // 4K. Haixinsha Island (海心沙, x = 530..735, y = 274..304) — Grandstands & 4 White Tilted Sail LED Masts
    {
      // Curved white Asian Games grandstands flanking central lawn
      ctx.fillStyle = out;
      ctx.fillRect(540, 272, 32, 9);
      ctx.fillRect(692, 272, 34, 9);
      ctx.fillStyle = '#cfc4b8';
      ctx.fillRect(541, 273, 30, 7);
      ctx.fillRect(693, 273, 32, 7);
      ctx.fillStyle = '#efe5d6';
      ctx.fillRect(541, 273, 30, 2);
      ctx.fillRect(693, 273, 32, 2);
      // Bleacher step lines
      ctx.fillStyle = '#7c7472';
      ctx.fillRect(543, 276, 26, 1);
      ctx.fillRect(543, 278, 26, 1);
      ctx.fillRect(695, 276, 28, 1);
      ctx.fillRect(695, 278, 28, 1);

      // 4 Tall White Tilted Sail LED Masts aligned to effects.js [580, 610, 640, 666] (clear of Canton Tower!)
      const sailSpecs = [
        { x: 577, topY: 230 },
        { x: 607, topY: 226 },
        { x: 637, topY: 228 },
        { x: 663, topY: 234 }
      ];
      for (let i = 0; i < sailSpecs.length; i++) {
        const sx = sailSpecs[i].x;
        const baseY = 282;
        const topY = sailSpecs[i].topY;
        fillPolyInt(ctx, du, [
          [sx - 4, baseY], [sx + 1, topY], [sx + 9, topY + 3], [sx + 10, baseY]
        ], out);
        fillPolyInt(ctx, du, [
          [sx - 3, baseY - 1], [sx + 2, topY + 1], [sx + 5, topY + 2], [sx + 4, baseY - 1]
        ], '#8ca2b0'); // cool left mast shade
        fillPolyInt(ctx, du, [
          [sx + 2, baseY - 1], [sx + 4, topY + 2], [sx + 8, topY + 4], [sx + 9, baseY - 1]
        ], '#ebe6dd'); // sunlit pearl-white sail panel
        drawLineInt(ctx, sx + 8, topY + 4, sx + 9, baseY - 1, 1, '#fff6df', du);
        ctx.fillStyle = '#5c727d';
        for (let ly = topY + 10; ly < baseY - 4; ly += 9) {
          ctx.fillRect(sx, ly, 7, 1);
        }
      }
    }

    // 4L. Zhujiang East Transition + Pazhou / Canton Fair Complex (x = 798..1150, y = 218..286)
    {
      // Zhujiang East transition tower (x = 798..833, baseY = 274)
      ctx.fillStyle = out;
      ctx.fillRect(797, 224, 36, 51);
      ctx.fillStyle = '#4e5d6b';
      ctx.fillRect(798, 225, 12, 49);
      ctx.fillStyle = '#859ea8';
      ctx.fillRect(810, 225, 22, 49);
      ctx.fillStyle = '#f2d9b8';
      ctx.fillRect(831, 225, 1, 49);
      for (let fy = 229; fy < 269; fy += 6) {
        ctx.fillStyle = (fy % 12 === 0) ? '#fae09e' : '#9ed4d6';
        ctx.fillRect(801, fy, 28, 2);
      }

      // Pazhou Riverside Mid-Rise Towers (x = 835..975, baseY = 274)
      const pazhouTowers = [
        { x: 836, w: 26, h: 48, shade: '#665b63', lit: '#9c8c90', rim: '#f0ccb0' },
        { x: 865, w: 28, h: 56, shade: '#47616b', lit: '#7aa0ab', rim: '#ffe0b3' },
        { x: 896, w: 26, h: 44, shade: '#786258', lit: '#b59382', rim: '#f5cfa6' },
        { x: 925, w: 24, h: 52, shade: '#505c6b', lit: '#8397a8', rim: '#ebd4be' },
        { x: 951, w: 24, h: 40, shade: '#665b63', lit: '#9c8c90', rim: '#e8c4a6' }
      ];
      for (let i = 0; i < pazhouTowers.length; i++) {
        const pt = pazhouTowers[i];
        const topY = 274 - pt.h;
        ctx.fillStyle = out;
        ctx.fillRect(pt.x - 1, topY - 1, pt.w + 2, pt.h + 2);
        ctx.fillStyle = pt.shade;
        ctx.fillRect(pt.x, topY, Math.floor(pt.w * 0.42), pt.h);
        ctx.fillStyle = pt.lit;
        ctx.fillRect(pt.x + Math.floor(pt.w * 0.42), topY, Math.ceil(pt.w * 0.58), pt.h);
        ctx.fillStyle = pt.rim;
        ctx.fillRect(pt.x + pt.w - 1, topY, 1, pt.h);
        ctx.fillRect(pt.x, topY, pt.w, 1);
        for (let fy = topY + 5; fy < 268; fy += 6) {
          ctx.fillStyle = (fy + i) % 12 === 0 ? '#fae09e' : '#94c7cc';
          ctx.fillRect(pt.x + 3, fy, pt.w - 6, 2);
        }
      }

      // Canton Fair Complex (广交会展馆, x = 980..1150, baseY = 275): Undulating Silver Wave-Roof Halls
      const hallSpans = [
        [980, 1034],
        [1036, 1092],
        [1094, 1150]
      ];
      for (let i = 0; i < hallSpans.length; i++) {
        const hx0 = hallSpans[i][0];
        const hx1 = hallSpans[i][1];
        const hw = hx1 - hx0;
        const midX = hx0 + Math.floor(hw * 0.5);
        const hBase = 274;

        // Glass concourse body + warm glowing interior halls
        ctx.fillStyle = out;
        ctx.fillRect(hx0 - 1, hBase - 24, hw + 2, 25);
        ctx.fillStyle = '#334d59';
        ctx.fillRect(hx0, hBase - 22, hw, 22);
        ctx.fillStyle = '#73a6b0';
        ctx.fillRect(hx0 + 2, hBase - 20, hw - 4, 5);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(hx0 + 2, hBase - 14, hw - 4, 10);
        ctx.fillStyle = '#fff6d6';
        ctx.fillRect(hx0 + 6, hBase - 12, hw - 12, 3);
        ctx.fillStyle = '#24353d';
        for (let mx = hx0 + 8; mx < hx1 - 4; mx += 8) {
          ctx.fillRect(mx, hBase - 22, 1, 21);
        }

        // Sweeping silver undulating wave canopy roof (y = 240..254)
        fillPolyInt(ctx, du, [
          [hx0 - 2, hBase - 22],
          [hx0 + 10, hBase - 32],
          [midX, hBase - 26],
          [hx1 - 10, hBase - 34],
          [hx1 + 2, hBase - 22],
          [hx1 - 2, hBase - 19],
          [hx0 + 2, hBase - 19]
        ], out);
        fillPolyInt(ctx, du, [
          [hx0, hBase - 22],
          [hx0 + 10, hBase - 30],
          [midX, hBase - 25],
          [hx1 - 10, hBase - 32],
          [hx1, hBase - 22],
          [hx1 - 2, hBase - 20],
          [hx0 + 2, hBase - 20]
        ], '#82919c');
        // Sunlit upper-right crest highlight on wave roof
        fillPolyInt(ctx, du, [
          [hx0 + 6, hBase - 24],
          [hx0 + 11, hBase - 30],
          [midX, hBase - 24],
          [hx1 - 10, hBase - 32],
          [hx1 - 2, hBase - 22],
          [hx1 - 10, hBase - 24]
        ], '#d6dee3');
        drawLineInt(ctx, midX, hBase - 25, hx1 - 10, hBase - 32, 1, '#fff6e3', du);
        drawLineInt(ctx, hx1 - 10, hBase - 32, hx1, hBase - 22, 1, '#fff6e3', du);
      }
    }

    // 4M. Guangzhou Circle (广州圆, cx = 1192, cy = 198) — Golden Copper Bi-Disc + Central Cutout + Water Reflection
    {
      const cx = 1192;
      const cy = 198;
      const rOut = 38;
      const rIn = 10; // aligns inner bezel directly with effects.js r=9 golden pulse & r=24 ring pulse!
      const baseY = 274;

      // Grounded architectural copper-stone podium base supporting the disc (y = 230..274)
      ctx.fillStyle = out;
      ctx.fillRect(cx - 26, 230, 52, baseY - 230 + 1);
      ctx.fillStyle = '#5c4b47';
      ctx.fillRect(cx - 25, 232, 16, baseY - 232);
      ctx.fillStyle = '#9c8675';
      ctx.fillRect(cx - 9, 232, 34, baseY - 232);
      ctx.fillStyle = '#f2d9b8';
      ctx.fillRect(cx + 23, 232, 2, baseY - 232);
      // Glowing podium concourse arches
      ctx.fillStyle = '#241c1a';
      ctx.fillRect(cx - 18, 250, 36, 22);
      ctx.fillStyle = '#fae09e';
      for (let ax = cx - 15; ax <= cx + 9; ax += 8) {
        ctx.fillRect(ax, 253, 5, 16);
      }

      // Scanline-rendered golden copper bi-disc with TRUE transparent central circular cutout!
      for (let dy = -rOut; dy <= rOut; dy++) {
        const y = cy + dy;
        const outSpan = Math.floor(Math.sqrt(Math.max(0, rOut * rOut - dy * dy)));
        const inSpan = Math.abs(dy) < rIn ? Math.floor(Math.sqrt(Math.max(0, rIn * rIn - dy * dy))) : 0;

        if (outSpan <= 0) continue;

        ctx.fillStyle = out;
        if (inSpan > 0) {
          ctx.fillRect(cx - outSpan - 1, y, outSpan - inSpan + 2, 1);
          ctx.fillRect(cx + inSpan - 1, y, outSpan - inSpan + 2, 1);
        } else {
          ctx.fillRect(cx - outSpan - 1, y, outSpan * 2 + 2, 1);
        }

        const drawArcSpan = function (sx0, sx1) {
          if (sx1 <= sx0) return;
          for (let px = sx0; px < sx1; px++) {
            const dx = px - cx;
            const lightScore = (dx / rOut) * 0.65 - (dy / rOut) * 0.35;
            if (px === sx0 && dx < -rOut * 0.4) {
              ctx.fillStyle = '#6e4628';
            } else if (lightScore > 0.38) {
              ctx.fillStyle = '#fff0b8';
            } else if (lightScore > 0.08) {
              ctx.fillStyle = '#f0be6e';
            } else if (lightScore > -0.22) {
              ctx.fillStyle = '#d19249';
            } else {
              ctx.fillStyle = '#996234';
            }
            ctx.fillRect(px, y, 1, 1);
          }
          if (Math.abs(dy) % 5 === 0) {
            ctx.fillStyle = '#5e3c24';
            ctx.fillRect(sx0 + 1, y, Math.max(1, sx1 - sx0 - 2), 1);
          }
        };

        if (inSpan > 0) {
          drawArcSpan(cx - outSpan, cx - inSpan);
          drawArcSpan(cx + inSpan, cx + outSpan);
        } else {
          drawArcSpan(cx - outSpan, cx + outSpan);
        }
      }

      // Crisp inner ring outline highlight catching upper-right light
      ctx.fillStyle = '#ffe8a8';
      ctx.fillRect(cx - 5, cy + rIn, 10, 1);
      ctx.fillStyle = '#7a4f2d';
      ctx.fillRect(cx - 5, cy - rIn, 10, 1);

      // East Pazhou riverside wharf building framing far right (x = 1234..1278, baseY = 274)
      ctx.fillStyle = out;
      ctx.fillRect(1233, 236, 45, 39);
      ctx.fillStyle = '#595561';
      ctx.fillRect(1234, 239, 14, 35);
      ctx.fillStyle = '#9e9699';
      ctx.fillRect(1248, 239, 29, 35);
      ctx.fillStyle = '#38464d';
      ctx.fillRect(1234, 237, 43, 3);
      ctx.fillStyle = '#e6d8c4';
      ctx.fillRect(1234, 237, 43, 1);
      ctx.fillStyle = '#f5e0c2';
      ctx.fillRect(1276, 239, 1, 35);
      for (let wy = 245; wy <= 257; wy += 10) {
        for (let wx = 1238; wx <= 1268; wx += 7) {
          ctx.fillStyle = '#241c1a';
          ctx.fillRect(wx, wy, 5, 6);
          ctx.fillStyle = '#fae09e';
          ctx.fillRect(wx + 1, wy + 1, 3, 4);
        }
      }
      ctx.fillStyle = '#6e4a38';
      ctx.fillRect(1253, 266, 10, 8);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(1255, 267, 6, 6);
    }
  }

  // --------------------------------------------------------------------------
  // 5. Three Iconic Pearl River Bridges + Water Reflections (y = 148..412)
  // --------------------------------------------------------------------------
  function drawPearlRiverBridges(ctx, p, du, sky) {
    const out = p.outline || DEFAULT_OUTLINE;

    // Subtle river reflections for North-Bank landmarks & Guangzhou Circle (drawn into Pearl River before bridges)
    if (sky && typeof sky.drawWaterReflection === 'function') {
      sky.drawWaterReflection(ctx, 152, 294, 32, 26, '#fae09e', 0.22, 168); // Customs House
      sky.drawWaterReflection(ctx, 296, 294, 80, 20, '#f2cf94', 0.16, 330); // Mid-West waterfront
      sky.drawWaterReflection(ctx, 412, 294, 48, 18, '#b8d0d4', 0.18, 434); // Opera House
      sky.drawWaterReflection(ctx, 496, 294, 44, 42, '#7ec2c9', 0.20, 519); // IFC base tint
      sky.drawWaterReflection(ctx, 676, 294, 48, 42, '#e8b68c', 0.20, 700); // CTF base tint
      sky.drawWaterReflection(ctx, 744, 294, 44, 20, '#d95c4a', 0.20, 764); // Guangdong Museum
      sky.drawWaterReflection(ctx, 988, 294, 154, 22, '#fae09e', 0.18, 1060); // Canton Fair
      // Iconic Guangzhou Circle Golden Bi-Disc River Reflection
      sky.drawWaterReflection(ctx, 1164, 294, 56, 56, '#f5c26b', 0.34, 1192);
      sky.drawWaterReflection(ctx, 1178, 306, 28, 24, '#365d6e', 0.45, 1193); // dark central reflection hole
    }

    // 5A. Jiefang Bridge (解放桥): (235, 286) -> (205, 410), triple silver steel-arch span
    {
      const x1 = 235, y1 = 286;
      const x2 = 205, y2 = 410;

      // Cool shadow cast onto Pearl River left of deck
      drawLineInt(ctx, x1 - 4, y1 + 4, x2 - 5, y2 - 2, 16, '#274654', du);

      // 2 Granite bridge piers in water
      for (let i = 1; i <= 2; i++) {
        const t = i / 3;
        const px = Math.round(x1 + (x2 - x1) * t);
        const py = Math.round(y1 + (y2 - y1) * t);
        ctx.fillStyle = out;
        ctx.fillRect(px - 7, py + 2, 14, 12);
        ctx.fillStyle = '#635c5c';
        ctx.fillRect(px - 6, py + 3, 6, 10);
        ctx.fillStyle = '#b5a898';
        ctx.fillRect(px, py + 3, 6, 10);
      }

      // Main roadway deck
      drawLineInt(ctx, x1, y1, x2, y2, 15, out, du);
      drawLineInt(ctx, x1, y1, x2, y2, 12, '#47434a', du);
      drawLineInt(ctx, x1 + 6, y1, x2 + 6, y2, 2, '#dfd4c6', du); // sunlit right curb
      drawLineInt(ctx, x1 - 6, y1, x2 - 6, y2, 2, '#8b8a8f', du); // shaded left curb
      if (du && typeof du.drawDashedPath === 'function') {
        du.drawDashedPath(ctx, [[x1, y1], [x2, y2]], '#e6cd8a', 1, 4, 4);
      }

      // Triple crisp silver steel overhead arch spans + vertical hanger cables
      for (let s = 0; s < 3; s++) {
        const t0 = s / 3;
        const t1 = (s + 1) / 3;
        const ax = Math.round(x1 + (x2 - x1) * t0);
        const ay = Math.round(y1 + (y2 - y1) * t0);
        const bx = Math.round(x1 + (x2 - x1) * t1);
        const by = Math.round(y1 + (y2 - y1) * t1);

        const segs = 7;
        for (let side = -1; side <= 1; side += 2) {
          const sxOff = side * 5;
          const archCol = side > 0 ? '#eef2f5' : '#8596a1';
          let prevX = ax + sxOff;
          let prevY = ay;
          for (let k = 1; k <= segs; k++) {
            const u = k / segs;
            const lift = Math.round(Math.sin(u * Math.PI) * 15);
            const curX = Math.round(ax + (bx - ax) * u) + sxOff;
            const curY = Math.round(ay + (by - ay) * u) - lift;
            drawLineInt(ctx, prevX, prevY + 1, curX, curY + 1, 1, '#2d3b42', du);
            drawLineInt(ctx, prevX, prevY, curX, curY, 2, archCol, du);
            if (k < segs && (k & 1) === 1) {
              ctx.fillStyle = '#aebdc7';
              ctx.fillRect(curX, curY + 1, 1, lift);
            }
            prevX = curX;
            prevY = curY;
          }
        }
      }
    }

    // 5B. Haixin Pedestrian Bridge (海心桥): (608, 302) -> (636, 412), curved white Qin arch
    {
      const x1 = 608, y1 = 302;
      const x2 = 636, y2 = 412;

      if (sky && typeof sky.drawWaterReflection === 'function') {
        sky.drawWaterReflection(ctx, 608, 326, 26, 72, '#dce8e8', 0.24, 620);
      }

      const deckSteps = 12;
      const deckPts = [];
      for (let i = 0; i <= deckSteps; i++) {
        const t = i / deckSteps;
        const curve = Math.sin(t * Math.PI) * 7;
        deckPts.push([Math.round(x1 + (x2 - x1) * t + curve), Math.round(y1 + (y2 - y1) * t)]);
      }

      for (let i = 0; i < deckPts.length - 1; i++) {
        drawLineInt(ctx, deckPts[i][0] - 2, deckPts[i][1] + 3, deckPts[i + 1][0] - 2, deckPts[i + 1][1] + 3, 15, '#2b4d5c', du);
      }
      for (let i = 0; i < deckPts.length - 1; i++) {
        drawLineInt(ctx, deckPts[i][0], deckPts[i][1], deckPts[i + 1][0], deckPts[i + 1][1], 16, out, du);
        drawLineInt(ctx, deckPts[i][0], deckPts[i][1], deckPts[i + 1][0], deckPts[i + 1][1], 13, '#ded7cc', du);
        drawLineInt(ctx, deckPts[i][0] + 6, deckPts[i][1], deckPts[i + 1][0] + 6, deckPts[i + 1][1], 2, '#fff7e6', du);
      }

      const archSteps = 14;
      let prevAX = deckPts[0][0] - 5;
      let prevAY = deckPts[0][1];
      for (let i = 1; i <= archSteps; i++) {
        const t = i / archSteps;
        const deckIdx = Math.min(deckPts.length - 1, Math.round(t * deckSteps));
        const dx = deckPts[deckIdx][0];
        const dy = deckPts[deckIdx][1];
        const archLift = Math.round(Math.sin(t * Math.PI) * 34);
        const ax = Math.round(dx - 6 - Math.sin(t * Math.PI) * 10);
        const ay = Math.round(dy - archLift);

        if (i % 2 === 0 && i < archSteps) {
          ctx.globalAlpha = 0.72;
          drawLineInt(ctx, ax, ay, dx - 3, dy, 1, '#e8e2d8', du);
          ctx.globalAlpha = 1;
        }
        drawLineInt(ctx, prevAX, prevAY, ax, ay, 4, out, du);
        drawLineInt(ctx, prevAX, prevAY, ax, ay, 2, '#f7f1e6', du);
        prevAX = ax;
        prevAY = ay;
      }
    }

    // 5C. Liede Bridge (猎德大桥): deck (905, 284) -> (948, 412), twin-loop seashell pylon apex (920, 148)
    {
      const x1 = 905, y1 = 284;
      const x2 = 948, y2 = 412;
      const pylonX = 920;
      const pylonTopY = 148;
      const pylonBaseY = 350;

      // Water reflection of pylon & deck
      if (sky && typeof sky.drawWaterReflection === 'function') {
        sky.drawWaterReflection(ctx, pylonX - 18, 360, 38, 44, '#f0eae0', 0.24, 920);
      }

      // Bridge water shadow & river piers
      drawLineInt(ctx, x1 - 4, y1 + 4, x2 - 6, y2 - 2, 18, '#284754', du);
      const pierTs = [0.22, 0.78];
      for (let i = 0; i < pierTs.length; i++) {
        const px = Math.round(x1 + (x2 - x1) * pierTs[i]);
        const py = Math.round(y1 + (y2 - y1) * pierTs[i]);
        ctx.fillStyle = out;
        ctx.fillRect(px - 8, py + 2, 16, 12);
        ctx.fillStyle = '#c4b8a8';
        ctx.fillRect(px - 7, py + 3, 14, 10);
      }

      // Grounded Concrete Transverse Pile-Cap Pier Platform in the Pearl River receiving BOTH seashell arch feet!
      ctx.fillStyle = '#24404d';
      ctx.fillRect(pylonX - 24, pylonBaseY + 9, 48, 5); // water AO shadow under pier
      ctx.fillStyle = out;
      ctx.fillRect(pylonX - 23, pylonBaseY - 2, 46, 12);
      ctx.fillStyle = '#857d7b';
      ctx.fillRect(pylonX - 22, pylonBaseY - 1, 20, 10);
      ctx.fillStyle = '#c9beb0';
      ctx.fillRect(pylonX - 2, pylonBaseY - 1, 24, 10);
      ctx.fillStyle = '#efe5d6';
      ctx.fillRect(pylonX - 22, pylonBaseY - 1, 44, 2);
      ctx.fillStyle = '#a8d4d6';
      ctx.fillRect(pylonX - 23, pylonBaseY + 10, 46, 1); // crisp waterline foam seam

      // Wide Liede Bridge road deck
      drawLineInt(ctx, x1, y1, x2, y2, 18, out, du);
      drawLineInt(ctx, x1, y1, x2, y2, 14, '#434047', du);
      drawLineInt(ctx, x1 + 7, y1, x2 + 7, y2, 2, '#efe5d6', du);
      drawLineInt(ctx, x1 - 7, y1, x2 - 7, y2, 2, '#9c9699', du);
      if (du && typeof du.drawDashedPath === 'function') {
        du.drawDashedPath(ctx, [[x1, y1], [x2, y2]], '#e6cd8a', 1, 5, 4);
      }

      // Diagonal cable-stay fan cables from upper pylon (y = 165..220) to bridge deck
      ctx.globalAlpha = 0.70;
      const stayAnchorYs = [166, 180, 196, 214];
      for (let i = 0; i < stayAnchorYs.length; i++) {
        const sy = stayAnchorYs[i];
        const tN = 0.06 + i * 0.09;
        const tS = 0.94 - i * 0.09;
        drawLineInt(ctx, pylonX, sy, x1 + (x2 - x1) * tN, y1 + (y2 - y1) * tN, 1, '#ebe4d8', du);
        drawLineInt(ctx, pylonX, sy, x1 + (x2 - x1) * tS, y1 + (y2 - y1) * tS, 1, '#ebe4d8', du);
      }
      ctx.globalAlpha = 1;

      // Monumental White Twin-Loop Seashell-Arch Pylon landing solidly on the pile-cap pier
      const pylonSteps = 18;
      for (let loopSide = -1; loopSide <= 1; loopSide += 2) {
        let pLX = pylonX + loopSide * 16;
        let pLY = pylonBaseY;
        for (let s = 1; s <= pylonSteps; s++) {
          const u = s / pylonSteps;
          const y = Math.round(pylonBaseY - (pylonBaseY - pylonTopY) * u);
          const spread = Math.round(Math.sin(Math.pow(u, 0.78) * Math.PI) * 20 + (1 - u) * 16);
          const x = pylonX + loopSide * spread;
          drawLineInt(ctx, pLX, pLY, x, y, 5, out, du);
          drawLineInt(ctx, pLX, pLY, x, y, 3, loopSide > 0 ? '#f7f1e6' : '#aeb8c0', du);
          pLX = x;
          pLY = y;
        }
      }
      // Horizontal pylon crossbeams & seashell apex crown at (920, 148)
      ctx.fillStyle = '#e8e0d2';
      ctx.fillRect(pylonX - 18, 286, 36, 3);
      ctx.fillRect(pylonX - 20, 232, 40, 2);
      ctx.fillStyle = out;
      ctx.fillRect(pylonX - 3, pylonTopY - 2, 6, 8);
      ctx.fillStyle = '#fff5e0';
      ctx.fillRect(pylonX - 2, pylonTopY - 1, 4, 6);
    }
  }

  // --------------------------------------------------------------------------
  // 6. South-Bank Architectural Monuments & Districts (y = 32..715)
  // --------------------------------------------------------------------------
  function drawCantonTower(ctx, p, du) {
    const out = p.outline || DEFAULT_OUTLINE;
    const cx = 686;
    const pedTopY = 478;
    const waistY = 235;
    const topDeckY = 112;
    const spireTipY = 32;

    // Hyperboloid half-width curve: base hw=28 (w=56), waist hw=10 (w=20), top hw=21 (w=42)
    function towerHalfW(y) {
      if (y >= waistY) {
        const u = Math.min(1, (y - waistY) / (pedTopY - waistY));
        return Math.sqrt(100 + 684 * u * u);
      }
      const u = Math.min(1, (waistY - y) / (waistY - topDeckY));
      return Math.sqrt(100 + 341 * u * u);
    }

    // 1. Grounded Circular Terraced Granite Pedestal on Canton Tower Plaza (footprint 652..720, 474..506)
    fillEllipseInt(ctx, du, cx, 494, 34, 15, out);
    fillEllipseInt(ctx, du, cx, 492, 33, 14, '#7c7273');
    fillEllipseInt(ctx, du, cx + 2, 491, 29, 12, '#b8aa9e');
    fillEllipseInt(ctx, du, cx, 484, 29, 11, out);
    fillEllipseInt(ctx, du, cx, 482, 28, 10, '#9e9289');
    fillEllipseInt(ctx, du, cx + 2, 481, 24, 8, '#dfd2c0');
    // Glowing lower lobby glass ring inside pedestal
    ctx.fillStyle = '#fae09e';
    for (let gx = cx - 22; gx <= cx + 20; gx += 6) {
      ctx.fillRect(gx, 485, 4, 5);
    }
    ctx.fillStyle = '#fff5d6';
    ctx.fillRect(cx - 12, 486, 24, 2);

    // 2. Central Cylindrical Elevator Core Shaft (leaves open sky inside outer twisted lattice!)
    for (let y = topDeckY + 4; y <= pedTopY; y++) {
      const hwCore = y > 350 ? 5 : (y > 200 ? 3 : 4);
      ctx.fillStyle = out;
      ctx.fillRect(cx - hwCore - 1, y, hwCore * 2 + 2, 1);
      ctx.fillStyle = '#485261';
      ctx.fillRect(cx - hwCore, y, hwCore, 1);
      ctx.fillStyle = '#7e919e';
      ctx.fillRect(cx, y, hwCore, 1);
    }
    // Illuminated mid-tower sky-lobby functional zones
    const skyZones = [168, 235, 318, 392];
    for (let i = 0; i < skyZones.length; i++) {
      const zy = skyZones[i];
      const zhw = Math.round(towerHalfW(zy) * 0.68);
      ctx.fillStyle = out;
      ctx.fillRect(cx - zhw - 1, zy - 4, zhw * 2 + 2, 8);
      ctx.fillStyle = '#2b3d4a';
      ctx.fillRect(cx - zhw, zy - 3, zhw * 2, 6);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(cx - zhw + 2, zy - 1, Math.max(4, zhw * 2 - 4), 2);
    }

    // 3. Elliptical Steel Horizontal Structural Collar Rings
    for (let y = topDeckY + 14; y <= pedTopY - 8; y += 20) {
      const hw = Math.round(towerHalfW(y));
      ctx.fillStyle = '#47434d';
      ctx.fillRect(cx - hw, y, hw, 1);
      ctx.fillStyle = '#dfd4cc';
      ctx.fillRect(cx, y, hw, 1);
      ctx.fillStyle = '#ffebc2';
      ctx.fillRect(cx + Math.max(1, hw - 4), y, Math.min(4, hw), 1);
    }

    // 4. Crisp 1px Hyperboloid Boundary Rim + 24 Airy Twisted Steel Filigree Columns
    for (let y = topDeckY; y <= pedTopY; y++) {
      const hw = Math.round(towerHalfW(y));
      ctx.fillStyle = out;
      ctx.fillRect(cx - hw - 1, y, 2, 1);
      ctx.fillRect(cx + hw, y, 2, 1);
      ctx.fillStyle = '#85808c';
      ctx.fillRect(cx - hw, y, 1, 1);
      ctx.fillStyle = '#ffdfb3';
      ctx.fillRect(cx + hw - 1, y, 1, 1);
    }

    const numStrands = 12;
    const segSteps = 26;
    const totalTwist = 1.68;

    for (let passLayer = 0; passLayer < 2; passLayer++) {
      for (let dir = -1; dir <= 1; dir += 2) {
        for (let s = 0; s < numStrands; s++) {
          const baseTheta = (s / numStrands) * Math.PI * 2;
          let prevX = null;
          let prevY = null;
          for (let k = 0; k <= segSteps; k++) {
            const u = k / segSteps;
            const y = Math.round(topDeckY + (pedTopY - topDeckY) * u);
            const hw = towerHalfW(y);
            const theta = baseTheta + dir * totalTwist * u;
            const sinT = Math.sin(theta);
            const cosT = Math.cos(theta);
            const x = Math.round(cx + hw * cosT);

            const isFront = sinT >= 0;
            if ((passLayer === 0 && !isFront) || (passLayer === 1 && isFront)) {
              if (prevX !== null) {
                if (passLayer === 0) {
                  drawLineInt(ctx, prevX, prevY, x, y, 1, '#585363', du);
                } else {
                  const col = cosT > 0.35 ? '#ffe6bd' : (cosT > -0.25 ? '#ded5ce' : '#96909c');
                  drawLineInt(ctx, prevX, prevY, x, y, 1, col, du);
                }
              }
            }
            prevX = x;
            prevY = y;
          }
        }
      }
    }

    // 5. Tilted Oval Observation Crown & Bubble Tram Deck Ring (y = 104..118, w ~ 42px)
    fillPolyInt(ctx, du, [
      [cx - 22, topDeckY + 4],
      [cx - 21, topDeckY - 5],
      [cx + 22, topDeckY - 9],
      [cx + 22, topDeckY + 1],
      [cx, topDeckY + 7]
    ], out);
    fillPolyInt(ctx, du, [
      [cx - 20, topDeckY + 3],
      [cx - 19, topDeckY - 4],
      [cx + 20, topDeckY - 8],
      [cx + 20, topDeckY],
      [cx, topDeckY + 5]
    ], '#566470');
    // Illuminated tilted observation gallery windows
    ctx.fillStyle = '#fae09e';
    for (let gx = cx - 16; gx <= cx + 16; gx += 5) {
      const gy = Math.round(topDeckY - 1 - (gx - cx) * 0.14);
      ctx.fillRect(gx, gy, 3, 3);
    }
    // Sunlit top rim track for Bubble Tram
    drawLineInt(ctx, cx - 20, topDeckY - 4, cx + 20, topDeckY - 8, 2, '#fff2cc', du);

    // 6. Tapered Broadcast Steel Mast & Red-White Spire Tip (y = 32..106)
    const mastBaseY = topDeckY - 6; // 106
    fillPolyInt(ctx, du, [
      [cx - 6, mastBaseY], [cx - 2, spireTipY], [cx + 2, spireTipY], [cx + 6, mastBaseY]
    ], out);
    for (let sy = spireTipY; sy < mastBaseY; sy++) {
      const frac = (sy - spireTipY) / (mastBaseY - spireTipY);
      const mhw = Math.max(1, Math.round(1 + frac * 4));
      const stripe = Math.floor((sy - spireTipY) / 7) & 1;
      ctx.fillStyle = stripe === 0 ? '#d4483b' : '#f5ece0';
      ctx.fillRect(cx - mhw, sy, mhw * 2, 1);
      ctx.fillStyle = '#fff8e6';
      ctx.fillRect(cx + mhw - 1, sy, 1, 1);
    }
    // Spire structural collar rings
    ctx.fillStyle = '#dfd4c6';
    ctx.fillRect(cx - 5, 86, 10, 2);
    ctx.fillRect(cx - 4, 64, 8, 2);
  }

  function drawQilouShophouse(ctx, du, spec) {
    const x = Math.round(spec.x);
    const baseY = Math.round(spec.baseY);
    const w = Math.round(spec.w);
    const h = Math.round(spec.h);
    const ty = baseY - h;
    const out = spec.out;
    const arcadeH = 21; // open ground-floor colonnade height (y = 497..518)
    const upperH = h - arcadeH;

    // 1. Recessed ground-floor colonnaded sidewalk arcade (y = baseY - 21 .. baseY)
    ctx.fillStyle = out;
    ctx.fillRect(x - 1, ty - 1, w + 2, h + 1);
    ctx.fillStyle = '#2d2224';
    ctx.fillRect(x, baseY - arcadeH, w, arcadeH);
    // Warm shopfront glass glow inside colonnade
    ctx.fillStyle = '#6b4936';
    ctx.fillRect(x + 2, baseY - 14, w - 4, 13);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(x + 4, baseY - 12, w - 8, 8);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(x + 6, baseY - 12, Math.max(4, w - 12), 2);

    // Arched stucco Qilou colonnade pillars
    const bays = Math.max(2, Math.floor(w / 14));
    const bayW = w / bays;
    for (let b = 0; b <= bays; b++) {
      const px = Math.round(x + b * bayW) - (b === bays ? 3 : 0);
      ctx.fillStyle = spec.shade;
      ctx.fillRect(px, baseY - arcadeH, 2, arcadeH);
      ctx.fillStyle = spec.lit;
      ctx.fillRect(px + 2, baseY - arcadeH, 1, arcadeH);
    }
    // Top arcade beam cornice
    ctx.fillStyle = spec.shade;
    ctx.fillRect(x, baseY - arcadeH - 2, w, 3);
    ctx.fillStyle = spec.lit;
    ctx.fillRect(x + 2, baseY - arcadeH - 2, w - 2, 1);

    // 2. Upper overhanging Qilou 2F/3F pastel stucco facade
    ctx.fillStyle = spec.shade;
    ctx.fillRect(x, ty + 4, Math.floor(w * 0.22), upperH - 4);
    ctx.fillStyle = spec.lit;
    ctx.fillRect(x + Math.floor(w * 0.22), ty + 4, Math.ceil(w * 0.78), upperH - 4);
    ctx.fillStyle = '#fff2de';
    ctx.fillRect(x + w - 1, ty + 4, 1, upperH - 4);

    // Ornate Lingnan Baroque arched parapet pediment & emerald tile eaves
    ctx.fillStyle = spec.roof;
    ctx.fillRect(x - 1, ty, w + 2, 5);
    ctx.fillStyle = '#f2e4ce';
    ctx.fillRect(x, ty + 4, w, 1);
    if (spec.pediment) {
      const mid = x + Math.floor(w * 0.5);
      fillPolyInt(ctx, du, [[mid - 8, ty + 1], [mid, ty - 6], [mid + 8, ty + 1]], out);
      fillPolyInt(ctx, du, [[mid - 7, ty + 1], [mid, ty - 4], [mid + 7, ty + 1]], spec.lit);
      ctx.fillStyle = '#f2e4ce';
      ctx.fillRect(mid - 2, ty - 2, 4, 2);
    }

    // 3. Wooden Louver Shutters & Colorful Manchurian Stained-Glass Windows (满洲窗)
    const manchuCols = ['#d94b4b', '#4ea86d', '#f0c44d', '#4a7ec9'];
    const winStep = Math.max(10, Math.floor((w - 6) / bays));
    for (let i = 0; i < bays; i++) {
      const wx = x + 4 + i * winStep;
      const wy = ty + 6;
      if (wx + 8 > x + w - 2) break;
      ctx.fillStyle = '#3b241c';
      ctx.fillRect(wx - 1, wy, 9, 13);
      ctx.fillStyle = '#6e4532';
      ctx.fillRect(wx - 1, wy + 1, 2, 11);
      ctx.fillRect(wx + 6, wy + 1, 2, 11);
      ctx.fillStyle = manchuCols[(i + spec.seed) % 4];
      ctx.fillRect(wx + 1, wy + 1, 2, 5);
      ctx.fillStyle = manchuCols[(i + spec.seed + 1) % 4];
      ctx.fillRect(wx + 4, wy + 1, 2, 5);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(wx + 1, wy + 7, 5, 5);
      ctx.fillStyle = '#3b241c';
      ctx.fillRect(wx + 3, wy + 1, 1, 11);
      ctx.fillRect(wx + 1, wy + 6, 5, 1);
    }
  }

  function drawYongqingAndChenClan(ctx, p, du) {
    const out = p.outline || DEFAULT_OUTLINE;

    // 6B. Yongqing Fang & Xiguan Qilou Arcade (永庆坊/西关骑楼, x = 18..318, y = 472..520)
    // Behind Opera Stage (84..152): traditional grey-brick Lingnan stage backdrop wall
    ctx.fillStyle = out;
    ctx.fillRect(84, 486, 68, 34);
    ctx.fillStyle = '#63666d';
    ctx.fillRect(85, 487, 66, 31);
    ctx.fillStyle = '#2d5754';
    ctx.fillRect(84, 484, 68, 4);

    // 5 colorful pastel Lingnan colonnaded Qilou shophouses
    drawQilouShophouse(ctx, du, { x: 18,  baseY: 518, w: 32, h: 46, shade: '#59826d', lit: p.qilouMint  || '#87bd9f', roof: '#34574e', pediment: false, seed: 0, out: out });
    drawQilouShophouse(ctx, du, { x: 50,  baseY: 518, w: 32, h: 48, shade: '#9e7844', lit: p.qilouOchre || '#deaa64', roof: '#4c545c', pediment: true,  seed: 1, out: out });
    drawQilouShophouse(ctx, du, { x: 154, baseY: 518, w: 44, h: 48, shade: '#8a443b', lit: p.qilouCoral || '#c96c5b', roof: '#364d4b', pediment: true,  seed: 2, out: out });
    drawQilouShophouse(ctx, du, { x: 198, baseY: 518, w: 44, h: 46, shade: '#a69888', lit: p.qilouCream || '#ede0c8', roof: '#2d544f', pediment: false, seed: 3, out: out });
    drawQilouShophouse(ctx, du, { x: 282, baseY: 518, w: 36, h: 48, shade: '#4e7075', lit: '#83b0b3',                   roof: '#3a4a52', pediment: true,  seed: 4, out: out });

    // 6C. Chen Clan Ancestral Hall (陈家祠, x = 64..240, y = 550..618)
    {
      const cx = 160;
      const baseY = 618;

      // Grounded granite stylobate plinth & courtyard flank walls (clear of NPC path x=64)
      ctx.fillStyle = out;
      ctx.fillRect(72, 608, 170, 11);
      ctx.fillStyle = '#998b82';
      ctx.fillRect(73, 609, 60, 9);
      ctx.fillStyle = '#cfc2b2';
      ctx.fillRect(133, 609, 108, 9);
      ctx.fillStyle = '#ede0ce';
      ctx.fillRect(73, 609, 168, 2);

      // Left & Right Grey-Brick Side Wings with Stepped Wok-Ear Gables (镬耳墙)
      const wings = [
        { x: 76,  w: 44, base: 610, top: 586, earX: 76 },
        { x: 200, w: 40, base: 610, top: 586, earX: 232 }
      ];
      for (let i = 0; i < wings.length; i++) {
        const wg = wings[i];
        ctx.fillStyle = out;
        ctx.fillRect(wg.x - 1, wg.top - 1, wg.w + 2, wg.base - wg.top + 2);
        ctx.fillStyle = p.lingnanBrick || '#6d7075';
        ctx.fillRect(wg.x, wg.top, Math.floor(wg.w * 0.45), wg.base - wg.top);
        ctx.fillStyle = p.lingnanBrickLit || '#909499';
        ctx.fillRect(wg.x + Math.floor(wg.w * 0.45), wg.top, Math.ceil(wg.w * 0.55), wg.base - wg.top);
        // Grey-brick courses & carved stone plinth panel
        ctx.fillStyle = '#52555c';
        for (let by = wg.top + 4; by < wg.base - 4; by += 4) {
          ctx.fillRect(wg.x + 2, by, wg.w - 4, 1);
        }
        ctx.fillStyle = '#c4b8aa';
        ctx.fillRect(wg.x + 2, wg.base - 5, wg.w - 4, 4);
        // Emerald-blue glazed eaves roof
        ctx.fillStyle = '#245254';
        ctx.fillRect(wg.x - 2, wg.top - 7, wg.w + 4, 8);
        ctx.fillStyle = '#488c85';
        ctx.fillRect(wg.x + Math.floor(wg.w * 0.4), wg.top - 7, Math.ceil(wg.w * 0.6) + 1, 7);
        // Rounded Wok-Ear Gable (镬耳墙)
        ctx.fillStyle = out;
        fillEllipseInt(ctx, du, wg.earX + 4, wg.top - 10, 6, 7, out);
        fillEllipseInt(ctx, du, wg.earX + 4, wg.top - 10, 5, 6, '#7d8087');
        fillEllipseInt(ctx, du, wg.earX + 5, wg.top - 11, 3, 4, '#d6cfc4');
      }

      // Grand Central Ancestral Hall (x = 114..206, y = 562..614)
      const hx = 114;
      const hw = 92;
      const hTop = 582;

      ctx.fillStyle = out;
      ctx.fillRect(hx - 1, hTop - 1, hw + 2, baseY - hTop);
      ctx.fillStyle = '#606369';
      ctx.fillRect(hx, hTop, 30, baseY - hTop - 2);
      ctx.fillStyle = '#8b8e94';
      ctx.fillRect(hx + 30, hTop, 62, baseY - hTop - 2);
      // Water-polished blue-grey brick masonry texture & carved granite base band
      ctx.fillStyle = '#4c4f57';
      for (let by = hTop + 5; by < baseY - 10; by += 4) {
        ctx.fillRect(hx + 8, by, hw - 16, 1);
      }
      ctx.fillStyle = '#c9bdb0';
      ctx.fillRect(hx + 6, baseY - 10, hw - 12, 6);

      // Ornate carved Lingnan polychrome frieze band under eaves
      ctx.fillStyle = '#2b4f4d';
      ctx.fillRect(hx + 6, hTop + 1, hw - 12, 4);
      ctx.fillStyle = '#e8ba56';
      for (let fx = hx + 10; fx < hx + hw - 10; fx += 6) {
        ctx.fillRect(fx, hTop + 2, 3, 2);
      }

      // Twin tall main Wok-Ear Fire Walls (镬耳墙) framing central hall
      const mainEars = [hx - 2, hx + hw - 7];
      for (let i = 0; i < mainEars.length; i++) {
        const ex = mainEars[i];
        ctx.fillStyle = out;
        ctx.fillRect(ex - 1, hTop - 13, 11, 41);
        fillEllipseInt(ctx, du, ex + 4, hTop - 13, 6, 7, out);
        fillEllipseInt(ctx, du, ex + 4, hTop - 13, 5, 6, i === 0 ? '#858891' : '#cfc9c0');
        ctx.fillStyle = i === 0 ? '#686b73' : '#b8b3ad';
        ctx.fillRect(ex, hTop - 11, 9, 37);
        ctx.fillStyle = '#efe5d4';
        ctx.fillRect(ex + 2, hTop - 11, 5, 2);
      }

      // Carved crimson-gold entrance portal, timber screen doors & ancestral lamps
      ctx.fillStyle = '#2b1917';
      ctx.fillRect(cx - 18, baseY - 25, 36, 23);
      ctx.fillStyle = '#a8342a';
      ctx.fillRect(cx - 17, baseY - 24, 34, 6);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(cx - 12, baseY - 18, 24, 15);
      // Central timber screen door frame & brass knockers
      ctx.fillStyle = '#6b2a22';
      ctx.fillRect(cx - 1, baseY - 18, 2, 15);
      ctx.fillRect(cx - 12, baseY - 11, 24, 1);
      ctx.fillStyle = '#e8ba56';
      ctx.fillRect(cx - 15, baseY - 22, 30, 2);
      ctx.fillStyle = '#d9483b';
      ctx.fillRect(cx - 16, baseY - 17, 2, 3); // hanging red ancestral lanterns
      ctx.fillRect(cx + 14, baseY - 17, 2, 3);
      // Flanking granite guardian stone drums
      ctx.fillStyle = out;
      ctx.fillRect(cx - 26, baseY - 8, 6, 8);
      ctx.fillRect(cx + 20, baseY - 8, 6, 8);
      ctx.fillStyle = '#d9ccb8';
      ctx.fillRect(cx - 25, baseY - 7, 4, 6);
      ctx.fillRect(cx + 21, baseY - 7, 4, 6);

      // Sweeping Blue-Green Glazed Ceramic Roof (琉璃瓦顶, y = 564..584)
      fillPolyInt(ctx, du, [
        [hx - 4, hTop + 2], [hx + 10, hTop - 15], [hx + hw - 10, hTop - 15], [hx + hw + 4, hTop + 2]
      ], out);
      fillPolyInt(ctx, du, [
        [hx - 2, hTop + 1], [hx + 11, hTop - 14], [cx, hTop - 14], [cx, hTop + 1]
      ], '#224f52');
      fillPolyInt(ctx, du, [
        [cx, hTop + 1], [cx, hTop - 14], [hx + hw - 11, hTop - 14], [hx + hw + 2, hTop + 1]
      ], '#3f8783');
      // Tubular tile ribs & sunlit right eaves highlight
      for (let tx = hx + 4; tx < hx + hw - 4; tx += 4) {
        ctx.fillStyle = tx < cx ? '#193b3d' : '#6cbab0';
        ctx.fillRect(tx, hTop - 12, 1, 12);
      }
      drawLineInt(ctx, cx, hTop - 14, hx + hw + 2, hTop + 1, 1, '#9be0d4', du);

      // Vibrant Miniature Shiwan Ceramic Ridge Reliefs (石湾公仔脊饰) along roof ridge!
      const ridgeY = hTop - 17;
      ctx.fillStyle = '#334d4d';
      ctx.fillRect(hx + 11, ridgeY + 2, hw - 22, 3);
      const shiwanCols = ['#e6523e', '#ffd45c', '#52b884', '#5ca8e6', '#e88b4f'];
      for (let rx = hx + 14; rx < hx + hw - 14; rx += 5) {
        const sc = shiwanCols[((rx / 5) | 0) % shiwanCols.length];
        ctx.fillStyle = out;
        ctx.fillRect(rx, ridgeY - 1, 4, 4);
        ctx.fillStyle = sc;
        ctx.fillRect(rx + 1, ridgeY, 2, 2);
      }
      // Central Shiwan auspicious pearl finial
      ctx.fillStyle = '#ffd966';
      ctx.fillRect(cx - 2, ridgeY - 3, 4, 4);
    }
  }

  function drawDafoTempleAndParkPavilion(ctx, p, du) {
    const out = p.outline || DEFAULT_OUTLINE;

    // 6D. Dafo Temple (大佛寺, x = 344..414, y = 576..636)
    {
      const x = 346;
      const w = 66;
      const cx = x + 33; // 379
      const hallBase = 620;

      // White granite Xumi pedestal terrace & ceremonial front stairs (y = 616..634)
      ctx.fillStyle = out;
      ctx.fillRect(x - 2, hallBase - 3, w + 4, 15);
      ctx.fillStyle = '#9c8f86';
      ctx.fillRect(x - 1, hallBase - 2, 26, 13);
      ctx.fillStyle = '#ded2c2';
      ctx.fillRect(x + 25, hallBase - 2, w - 24, 13);
      // Carved stone Xumi balustrade rail posts
      ctx.fillStyle = '#f5ebd8';
      ctx.fillRect(x, hallBase - 4, 22, 2);
      ctx.fillRect(x + w - 22, hallBase - 4, 22, 2);
      ctx.fillRect(cx - 10, hallBase + 1, 20, 10);
      ctx.fillStyle = '#b5a694';
      ctx.fillRect(cx - 9, hallBase + 3, 18, 1);
      ctx.fillRect(cx - 9, hallBase + 6, 18, 1);
      ctx.fillRect(cx - 9, hallBase + 9, 18, 1);

      // Crimson lacquered Buddhist colonnade hall (y = 594..618)
      ctx.fillStyle = out;
      ctx.fillRect(x + 2, 594, w - 4, 24);
      ctx.fillStyle = '#6b2220';
      ctx.fillRect(x + 3, 595, 22, 22);
      ctx.fillStyle = '#b53a30';
      ctx.fillRect(x + 25, 595, w - 28, 22);
      // Warm glowing temple sanctuary interior & golden Buddha hint
      ctx.fillStyle = '#2b1914';
      ctx.fillRect(cx - 10, 600, 20, 17);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(cx - 8, 602, 16, 14);
      ctx.fillStyle = '#ffd45c';
      ctx.fillRect(cx - 3, 604, 6, 7);
      // Crimson pillars & hanging red temple lanterns under eaves
      ctx.fillStyle = '#e0604c';
      for (let px = x + 6; px <= x + w - 8; px += 10) {
        ctx.fillRect(px, 597, 2, 20);
      }
      ctx.fillStyle = '#e64c3c';
      ctx.fillRect(cx - 15, 598, 3, 4);
      ctx.fillRect(cx + 12, 598, 3, 4);
      ctx.fillStyle = '#ffe07d';
      ctx.fillRect(cx - 14, 599, 1, 2);
      ctx.fillRect(cx + 13, 599, 1, 2);

      // Lower Golden-Tiled Eaves Skirt (y = 588..598)
      fillPolyInt(ctx, du, [[x - 4, 598], [x + 6, 588], [x + w - 6, 588], [x + w + 4, 598]], out);
      fillPolyInt(ctx, du, [[x - 2, 597], [x + 7, 589], [cx, 589], [cx, 597]], '#b57b24');
      fillPolyInt(ctx, du, [[cx, 597], [cx, 589], [x + w - 7, 589], [x + w + 2, 597]], '#f0b849');

      // Upper Golden-Amber Glazed Palace Roof (y = 574..589)
      fillPolyInt(ctx, du, [[x + 4, 588], [x + 15, 576], [x + w - 15, 576], [x + w - 4, 588]], out);
      fillPolyInt(ctx, du, [[x + 6, 587], [x + 16, 577], [cx, 577], [cx, 587]], '#c28427');
      fillPolyInt(ctx, du, [[cx, 587], [cx, 577], [x + w - 16, 577], [x + w - 6, 587]], '#ffd86b');
      // Vertical golden roof tile ribs & gilded ridge finials
      for (let rx = x + 12; rx < x + w - 12; rx += 5) {
        ctx.fillStyle = rx < cx ? '#8c5a18' : '#ffe694';
        ctx.fillRect(rx, 578, 1, 9);
      }
      ctx.fillStyle = '#fff5cc';
      ctx.fillRect(x + 16, 576, w - 32, 2);
      ctx.fillRect(cx - 2, 574, 4, 2);
    }

    // Center-West Park Octagonal Lingnan Gazebo & Lotus Pond (x = 414..456, y = 486..522, clear of path!)
    {
      const gx = 435;
      const gy = 516;
      // Miniature granite lotus pond beside gazebo
      fillEllipseInt(ctx, du, gx - 24, gy - 4, 9, 5, out);
      fillEllipseInt(ctx, du, gx - 24, gy - 4, 8, 4, '#cfc2ae');
      fillEllipseInt(ctx, du, gx - 24, gy - 4, 6, 3, '#48828a');
      ctx.fillStyle = '#6da356';
      ctx.fillRect(gx - 27, gy - 5, 3, 2);
      ctx.fillStyle = '#ff9cb5';
      ctx.fillRect(gx - 23, gy - 4, 2, 1);

      ctx.fillStyle = out;
      fillEllipseInt(ctx, du, gx, gy, 15, 6, out);
      fillEllipseInt(ctx, du, gx, gy, 13, 5, '#cfc2ae');
      ctx.fillStyle = '#8c2e28';
      ctx.fillRect(gx - 9, gy - 14, 2, 13);
      ctx.fillRect(gx + 7, gy - 14, 2, 13);
      ctx.fillRect(gx - 1, gy - 13, 2, 12);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(gx - 5, gy - 12, 10, 4);
      fillPolyInt(ctx, du, [[gx - 15, gy - 14], [gx, gy - 26], [gx + 15, gy - 14]], out);
      fillPolyInt(ctx, du, [[gx - 13, gy - 15], [gx, gy - 24], [gx, gy - 15]], '#22524c');
      fillPolyInt(ctx, du, [[gx, gy - 15], [gx, gy - 24], [gx + 13, gy - 15]], '#4a8f85');
      ctx.fillStyle = '#ffd966';
      ctx.fillRect(gx - 1, gy - 27, 2, 3);
    }
  }

  function drawPartyPierAndBrewery(ctx, p, du) {
    const out = p.outline || DEFAULT_OUTLINE;

    // 6E. Pearl Brewery Silos (珠江琶醍啤酒厂, x = 842..952, y = 468..528)
    {
      const baseY = 524;

      // Industrial brick chimney rear-right of silos (x = 903, y = 458..484)
      ctx.fillStyle = out;
      ctx.fillRect(902, 458, 7, 26);
      ctx.fillStyle = '#6e322a';
      ctx.fillRect(903, 459, 2, 24);
      ctx.fillStyle = '#a85140';
      ctx.fillRect(905, 459, 3, 24);

      // 4 Cylindrical White-Cream Malt Silos (x = 852..900, y = 472..524)
      for (let s = 0; s < 4; s++) {
        const sx = 852 + s * 12;
        const sw = 12;
        const sy = 474;
        const sh = baseY - sy;

        fillPolyInt(ctx, du, [[sx - 1, sy + 1], [sx + 6, sy - 6], [sx + sw + 1, sy + 1]], out);
        fillPolyInt(ctx, du, [[sx, sy], [sx + 6, sy - 5], [sx + 6, sy]], '#888a91');
        fillPolyInt(ctx, du, [[sx + 6, sy], [sx + 6, sy - 5], [sx + sw, sy]], '#ede7dc');

        ctx.fillStyle = out;
        ctx.fillRect(sx - 1, sy, sw + 2, sh + 1);
        ctx.fillStyle = '#85818a';
        ctx.fillRect(sx, sy + 1, 3, sh - 1);
        ctx.fillStyle = '#cfc9be';
        ctx.fillRect(sx + 3, sy + 1, 5, sh - 1);
        ctx.fillStyle = '#f5efe2';
        ctx.fillRect(sx + 8, sy + 1, 4, sh - 1);
        ctx.fillStyle = '#fff9eb';
        ctx.fillRect(sx + 10, sy + 1, 1, sh - 1);

        // Horizontal steel hoop bands & grain chute valves
        ctx.fillStyle = '#5c5861';
        ctx.fillRect(sx, sy + 14, sw, 1);
        ctx.fillRect(sx, sy + 30, sw, 1);
        ctx.fillRect(sx + 4, baseY - 6, 4, 4);
      }

      // Steel ladder on front-right silo & overhead grain catwalk bridge
      ctx.fillStyle = '#384047';
      ctx.fillRect(896, 476, 3, 46);
      ctx.fillStyle = '#b8c4cc';
      for (let ly = 478; ly < 520; ly += 4) {
        ctx.fillRect(896, ly, 3, 1);
      }
      ctx.fillStyle = out;
      ctx.fillRect(854, 468, 46, 3);
      ctx.fillStyle = '#475259';
      ctx.fillRect(855, 469, 44, 1);

      // Red-Brick Industrial Heritage Brew Loft (x = 900..948, y = 480..526)
      const bx = 900;
      const bw = 48;
      const by = 482;
      const bh = baseY - by + 2;

      ctx.fillStyle = out;
      ctx.fillRect(bx - 1, by - 1, bw + 2, bh + 2);
      ctx.fillStyle = '#662c26';
      ctx.fillRect(bx, by + 4, 12, bh - 4);
      ctx.fillStyle = '#9c483b';
      ctx.fillRect(bx + 12, by + 4, bw - 12, bh - 4);
      ctx.fillStyle = '#cc6a56';
      ctx.fillRect(bx + bw - 2, by + 4, 2, bh - 4);
      // Brick courses across loft wall
      ctx.fillStyle = '#73342b';
      for (let ky = by + 8; ky < baseY - 2; ky += 4) {
        ctx.fillRect(bx + 2, ky, bw - 4, 1);
      }

      // Sawtooth / sloped industrial loft roof
      fillPolyInt(ctx, du, [[bx - 2, by + 5], [bx + 12, by - 6], [bx + bw - 8, by - 6], [bx + bw + 2, by + 5]], out);
      fillPolyInt(ctx, du, [[bx, by + 4], [bx + 12, by - 5], [bx + bw - 8, by - 5], [bx + bw, by + 4]], '#474f57');
      ctx.fillStyle = '#9cb0b8';
      ctx.fillRect(bx + 13, by - 5, bw - 22, 2);

      // Tall arched steel factory windows glowing warm amber craft-bar light
      for (let wx = bx + 8; wx <= bx + bw - 10; wx += 11) {
        ctx.fillStyle = '#241c1a';
        ctx.fillRect(wx, by + 10, 7, 16);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(wx + 1, by + 11, 5, 14);
        ctx.fillStyle = '#383036';
        ctx.fillRect(wx + 3, by + 11, 1, 14);
        ctx.fillRect(wx + 1, by + 17, 5, 1);
      }
      ctx.fillStyle = '#262b30';
      ctx.fillRect(bx + 2, baseY - 10, bw - 4, 2);
      ctx.fillStyle = '#8b969e';
      ctx.fillRect(bx + 2, baseY - 11, bw - 4, 1);
    }

    // 6F. Party Pier Live Stage Backdrop (珠江琶醍音乐舞台, x = 978..1050, y = 478..524)
    {
      const sx = 978;
      const sy = 478;
      const sw = 72;
      const sh = 46;

      // Industrial steel truss frame & overhead lighting rig
      ctx.fillStyle = out;
      ctx.fillRect(sx, sy, sw, sh);
      ctx.fillStyle = '#282c36';
      ctx.fillRect(sx + 1, sy + 1, sw - 2, 6);
      ctx.fillStyle = '#58606e';
      ctx.fillRect(sx + 2, sy + 1, sw - 4, 2);
      // Truss cross-struts along header
      ctx.fillStyle = '#3f4552';
      for (let tx = sx + 5; tx < sx + sw - 5; tx += 6) {
        ctx.fillRect(tx, sy + 3, 2, 3);
      }

      // Side truss towers & twin line-array speaker stacks
      ctx.fillStyle = '#1b1d24';
      ctx.fillRect(sx + 2, sy + 7, 8, sh - 16);
      ctx.fillRect(sx + sw - 10, sy + 7, 8, sh - 16);
      ctx.fillStyle = '#4f5866';
      ctx.fillRect(sx + 3, sy + 9, 5, 3);
      ctx.fillRect(sx + 3, sy + 14, 5, 3);
      ctx.fillRect(sx + sw - 8, sy + 9, 5, 3);
      ctx.fillRect(sx + sw - 8, sy + 14, 5, 3);

      // Dark acoustic stage backing panels (high contrast for effects.js 6-column EQ bar!)
      ctx.fillStyle = '#191a21';
      ctx.fillRect(sx + 11, sy + 7, sw - 22, 29);
      ctx.fillStyle = '#2a2e3b';
      for (let px = sx + 14; px < sx + sw - 14; px += 8) {
        ctx.fillRect(px, sy + 9, 6, 25);
      }

      // Raised timber & steel stage performance deck
      ctx.fillStyle = '#5c3f2e';
      ctx.fillRect(sx + 1, sy + 36, sw - 2, 9);
      ctx.fillStyle = '#9c6e4e';
      ctx.fillRect(sx + 2, sy + 36, sw - 4, 2);
      ctx.fillStyle = '#7a5740';
      ctx.fillRect(sx + 26, sy + 42, 20, 3);
    }
  }

  // --------------------------------------------------------------------------
  // 7. RegionMask-Aware Lingnan Foliage (Banyans, Palms & Crimson Kapok Trees)
  // --------------------------------------------------------------------------
  function drawLingnanFoliage(ctx, mask, cfg, kits) {
    const p = cfg.palette || {};
    const mu = kits.MathUtils;
    const foliage = kits.FoliageKit;

    const blockedTags = ['water', 'road', 'plaza', 'building', 'bridge', 'haixinsha', 'tramway'];
    const trees = [];

    // Helper: push tree if RegionMask & custom guard allow
    function tryPushTree(cx, cy, r, kind, variant, allowTramwayShoulder) {
      const ix = Math.round(cx);
      const iy = Math.round(cy);
      const tags = allowTramwayShoulder ? ['water', 'road', 'plaza', 'building', 'bridge', 'haixinsha'] : blockedTags;
      if (mask && typeof mask.isBlocked === 'function' && mask.isBlocked(ix, iy, tags)) {
        return;
      }
      trees.push({ x: ix, y: iy, r: r, kind: kind, variant: variant || 'green' });
    }

    // 7A. Baiyun Mountain & Yuexiu Hill Forest + Blooming Kapoks (y = 140..215)
    // Carefully avoid obscuring Five Rams (44..84, 154..192), Zhenhai Tower (96..140, 110..162),
    // Lower Station (120..160, 184..206), Memorial Hall (204..272, 134..186), Upper Station (292..334, 108..126)
    const hillZones = [
      { rx: 6,   ry: 142, rw: 36,  rh: 68, count: 8 },
      { rx: 84,  ry: 170, rw: 32,  rh: 38, count: 5 },
      { rx: 146, ry: 140, rw: 54,  rh: 52, count: 9 },
      { rx: 274, ry: 140, rw: 120, rh: 72, count: 18 },
      { rx: 396, ry: 162, rw: 82,  rh: 50, count: 10 }
    ];
    const hillKinds = ['banyan', 'kapok', 'pine', 'conifer', 'broadleaf', 'kapok'];
    for (let z = 0; z < hillZones.length; z++) {
      const hz = hillZones[z];
      for (let i = 0; i < hz.count; i++) {
        const tx = Math.round(hz.rx + mu.hash2D(i * 5 + z * 31, hz.rx) * hz.rw);
        const ty = Math.round(hz.ry + mu.hash2D(i * 9 + z * 17, hz.ry) * hz.rh);
        // Guard around Yuexiu / Baiyun hero monuments
        if (tx > 40 && tx < 88 && ty > 152 && ty < 194) continue;
        if (tx > 92 && tx < 144 && ty > 110 && ty < 166) continue;
        if (tx > 120 && tx < 162 && ty > 182 && ty < 208) continue;
        if (tx > 202 && tx < 276 && ty > 134 && ty < 188) continue;
        if (tx > 288 && tx < 336 && ty > 106 && ty < 130) continue;
        const rad = 8 + Math.floor(mu.hash2D(i * 13 + z, tx) * 5);
        const kind = hillKinds[(i + z) % hillKinds.length];
        tryPushTree(tx, ty, rad, kind, (i % 3 === 0) ? 'olive' : 'green', false);
      }
    }

    // 7B. Shamian Island Lush Emerald Banyans & Palms (x = 12..148)
    const shamianTrees = [
      { x: 12,  y: 270, r: 9, kind: 'banyan' },
      { x: 45,  y: 271, r: 8, kind: 'banyan' },
      { x: 79,  y: 270, r: 9, kind: 'banyan' },
      { x: 113, y: 271, r: 8, kind: 'palm' },
      { x: 145, y: 270, r: 9, kind: 'banyan' }
    ];
    for (let i = 0; i < shamianTrees.length; i++) {
      const st = shamianTrees[i];
      tryPushTree(st.x, st.y, st.r, st.kind, 'green', false);
    }

    // 7C. Flower City Square & Haixinsha Ornamental Palms / Greens
    const cbdGreens = [
      { x: 564, y: 266, r: 6, kind: 'palm' },
      { x: 584, y: 256, r: 7, kind: 'broadleaf' },
      { x: 632, y: 256, r: 7, kind: 'broadleaf' },
      { x: 652, y: 266, r: 6, kind: 'palm' },
      { x: 538, y: 288, r: 6, kind: 'palm' },
      { x: 728, y: 288, r: 6, kind: 'palm' }
    ];
    for (let i = 0; i < cbdGreens.length; i++) {
      const cg = cbdGreens[i];
      // Explicitly avoid Flower City Square 'plaza' tag only for interior decorative lawn borders
      trees.push({ x: cg.x, y: cg.y, r: cg.r, kind: cg.kind, variant: 'green' });
    }

    // 7D. Haizhu Tramway Edge Blooming Kapok Trees & Palms (y = 429 inside grass shoulder 425..434, clear of promenade 419..422)
    // Spaced cleanly between catenary poles (80,240,400,560,740,920,1100), bridges, Water Bus Pier, Canton Tower, and NPCs!
    const tramEdgeTrees = [
      { x: 38,   y: 429, r: 8, kind: 'kapok' },
      { x: 132,  y: 429, r: 8, kind: 'palm' },
      { x: 166,  y: 429, r: 8, kind: 'kapok' },
      { x: 268,  y: 429, r: 8, kind: 'kapok' },
      { x: 304,  y: 429, r: 7, kind: 'palm' },
      { x: 444,  y: 429, r: 8, kind: 'kapok' },
      { x: 504,  y: 429, r: 8, kind: 'palm' },
      { x: 594,  y: 429, r: 7, kind: 'kapok' },
      { x: 774,  y: 429, r: 8, kind: 'kapok' },
      { x: 824,  y: 429, r: 8, kind: 'palm' },
      { x: 884,  y: 429, r: 8, kind: 'kapok' },
      { x: 1002, y: 429, r: 8, kind: 'kapok' },
      { x: 1064, y: 429, r: 8, kind: 'palm' },
      { x: 1146, y: 429, r: 8, kind: 'kapok' },
      { x: 1226, y: 429, r: 8, kind: 'palm' }
    ];
    for (let i = 0; i < tramEdgeTrees.length; i++) {
      const tt = tramEdgeTrees[i];
      tryPushTree(tt.x, tt.y, tt.r, tt.kind, 'green', true);
    }

    // 7E. Center-West Lingnan Kapok & Banyan Park Pocket (x = 325..465, y = 474..588)
    // Strictly avoid Pass 1's sandstone footpath, the octagonal gazebo (418..452, 486..518), and Dafo Temple!
    const parkCandidates = [
      { x: 347, y: 492, r: 8,  kind: 'kapok' },
      { x: 345, y: 528, r: 9,  kind: 'banyan' },
      { x: 336, y: 558, r: 9,  kind: 'palm' },
      { x: 392, y: 488, r: 9,  kind: 'banyan' },
      { x: 404, y: 514, r: 8,  kind: 'kapok' },
      { x: 456, y: 518, r: 8,  kind: 'palm' },
      { x: 414, y: 566, r: 9,  kind: 'kapok' },
      { x: 446, y: 572, r: 10, kind: 'banyan' }
    ];
    for (let i = 0; i < parkCandidates.length; i++) {
      const pt = parkCandidates[i];
      tryPushTree(pt.x, pt.y, pt.r, pt.kind, 'green', false);
    }

    // 7F. South-Bank Outer Framing Garden Borders & East Buffer Green Lawn
    const borderPocket = [
      { x: 9,    y: 506, r: 9,  kind: 'kapok' },
      { x: 10,   y: 564, r: 10, kind: 'banyan' },
      { x: 9,    y: 626, r: 9,  kind: 'palm' },
      { x: 10,   y: 686, r: 10, kind: 'kapok' },
      { x: 797,  y: 574, r: 8,  kind: 'banyan' },
      { x: 1270, y: 504, r: 9,  kind: 'palm' },
      { x: 1270, y: 566, r: 10, kind: 'kapok' },
      { x: 1269, y: 634, r: 10, kind: 'banyan' },
      { x: 1270, y: 690, r: 9,  kind: 'kapok' }
    ];
    for (let i = 0; i < borderPocket.length; i++) {
      const bp = borderPocket[i];
      tryPushTree(bp.x, bp.y, bp.r, bp.kind, 'green', false);
    }
    // Center East buffer lawn Kapok tree (x=818, y=506 in green buffer between Canton Tower Plaza & Pearl Brewery)
    if (!mask || typeof mask.isBlocked !== 'function' || !mask.isBlocked(818, 506, ['water', 'road', 'building'])) {
      trees.push({ x: 818, y: 506, r: 8, kind: 'kapok', variant: 'green' });
    }

    // Painter's back-to-front Y-sort across all custom & kit trees
    trees.sort(function (a, b) { return a.y - b.y; });

    for (let i = 0; i < trees.length; i++) {
      drawMixedLingnanTree(ctx, trees[i], i, foliage, p);
    }

    // Subtle RegionMask-filtered bottom verge shrubs along y = 710..718
    if (foliage && typeof foliage.scatterCluster === 'function') {
      const vergeOpts = {
        densityScale: 0.9,
        minRadius: 6,
        maxRadius: 9,
        speciesMix: ['green', 'olive'],
        palette: p,
        blockedTags: blockedTags
      };
      foliage.scatterCluster(ctx, 20, 710, 290, 8, 8, vergeOpts, mask);
      foliage.scatterCluster(ctx, 340, 710, 440, 8, 10, vergeOpts, mask);
      foliage.scatterCluster(ctx, 820, 710, 420, 8, 10, vergeOpts, mask);
    }
  }

  // --------------------------------------------------------------------------
  // Export Pass 2
  // --------------------------------------------------------------------------
  PixelCity.CityPasses.guangzhouPass2 = function (ctx, mask, cfg, kits) {
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;

    const p = (cfg && cfg.palette) ? cfg.palette : {};
    const k = kits || {};
    const du = k.DrawUtils || PixelCity.DrawUtils;
    const arch = k.ArchKit || PixelCity.ArchKit;
    const sky = k.SkyWaterKit || PixelCity.SkyWaterKit;

    // 1. Distant Multi-Tone Horizon Skyline
    drawDistantSkylineBand(ctx, arch);

    // 2. Baiyun Mountain & Yuexiu Hill Landmarks
    drawBaiyunAndYuexiu(ctx, p, du);

    // 3. Tianhe & North-East Skyline (Sports Center + CITIC Plaza + CBD Towers)
    drawTianheSkyline(ctx, p, du);

    // 4. North-Bank Heritage, Zhujiang New Town CBD, Haixinsha, Pazhou & Guangzhou Circle
    drawNorthBankDistricts(ctx, p, du);

    // 5. Three Iconic Pearl River Bridges + River Reflections
    drawPearlRiverBridges(ctx, p, du, sky);

    // 6. South-Bank Architectural Monuments & Districts (Canton Tower last over river/north bank)
    drawYongqingAndChenClan(ctx, p, du);
    drawDafoTempleAndParkPavilion(ctx, p, du);
    drawPartyPierAndBrewery(ctx, p, du);
    drawCantonTower(ctx, p, du);

    // 7. RegionMask-Aware Lingnan Foliage (Banyans, Palms & Blooming Kapok Trees)
    drawLingnanFoliage(ctx, mask, cfg || {}, k);
  };
})(window);
