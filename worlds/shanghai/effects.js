/* ==========================================================================
   World Pack: Shanghai — effects.js (Strict Zero-GC, Custom Signatures)
   - Zero dynamic rgba or hsla strings, zero per-frame array/object/closure allocations
   - All offscreen sprite draws guarded by (sprite && sprite.width > 0 && sprite.height > 0)
   - Behind Entities:
     1. Oriental Pearl Tower Magenta Sphere Pulses & Huangpu River Reflection
     2. Shanghai Tower Helical LED Sweep & Aurora Gold Scrolling Ticker
     3. Huangpu River Night Cruise Ship & Working Cargo Barge with Wakes
     4. Pudong Climbing Commercial Airliner (EffectsKit.drawDetailedAirliner)
   - Y-Sorted Custom Entities (createEntities):
     5. Nanjing Road Heritage Ding-Ding Tram gliding along y=524..528 rails
   - Above Entities:
     1. Nanjing Road Neon Portal Pulse & Kiosk / Tram Stop Shimmer
     2. Nanxiang Xiaolongbao (628,614) & Shengjian (1120,610) Steamer Smoke
     3. Huxinting Teahouse Swaying Lanterns & Lotus Pond Shimmer
     4. Warm Bund, Shikumen, Wutong & Market Storefront Spills (ColorUtils.fillRectAlpha)
     5. 3 Animated Shanghai Alley Cats (cfg.cats)
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.Worlds || !PixelCity.Worlds.shanghai) return;
  const ColorUtils = PixelCity.ColorUtils;
  const world = PixelCity.Worlds.shanghai;

  // --------------------------------------------------------------------------
  // Hoisted Module-Scope Constants (STRICT ZERO-GC in render/update loops!)
  // --------------------------------------------------------------------------

  // Oriental Pearl 3 spheres: (cx=438, y=202 r=13, y=122 r=10, y=82 r=5)
  const PEARL_SPHERE_Y = [202, 122, 82];
  const PEARL_SPHERE_R = [13, 10, 5];
  const PEARL_RING_COS = new Float32Array(12);
  const PEARL_RING_SIN = new Float32Array(12);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI * 2) / 12;
    PEARL_RING_COS[i] = Math.cos(a);
    PEARL_RING_SIN[i] = Math.sin(a);
  }

  // Aurora Gold Tower ticker bar rows (x: 504..538, y: 204..264)
  const AURORA_ROW_Y = [206, 214, 222, 230, 238, 246, 254, 262];

  // Nanjing Road Neon Portal Sign positions matching backdrop.js portal arches (434..530 & 608..700)
  const NANJING_NEON_X = [436, 610];
  const NANJING_NEON_W = [92, 88];
  const NANJING_NEON_COLS = ['#ff5e96', '#5ce6d8'];

  // Xiaolongbao steamers (628, 614) & Pan-Fried Shengjian griddle (1120, 610)
  const STEAM_X = [627, 632, 1117, 1123];
  const STEAM_Y = [614, 616, 610, 612];
  const STEAM_SPD = [0.56, 0.48, 0.74, 0.66];

  // Huxinting Mid-Lake Teahouse swaying eaves lanterns (x: 930..994, y: 476..542)
  const HUXINTING_LANTERN_X = [943, 980];

  function wrapCoord(val, minVal, maxVal) {
    const span = maxVal - minVal;
    const raw = (val - minVal) % span;
    return minVal + (raw < 0 ? raw + span : raw);
  }

  function shanghaiTowerHalfWidth(y) {
    // Tapered spiral silhouette: crown ~13px halfW (y=58), wide base ~27px halfW (y=274)
    const u = Math.max(0, Math.min(1, (y - 58) / 216));
    return 13 + Math.round(u * 14);
  }

  // Module-scope update/render for Y-sorted Nanjing Road Ding-Ding Tram (Zero-GC)
  function updateDingDingTram(dt, elapsed) {
    // 26-second round trip along x = 446..780 on y = 528 railbed, pausing at nanjingTramStop (x=718)
    const cycle = (elapsed / 26) % 1;
    let x = 446;
    let facingRight = true;
    let stopped = false;

    if (cycle < 0.38) {
      const u = cycle / 0.38;
      x = 446 + u * (718 - 446);
    } else if (cycle < 0.50) {
      x = 718;
      stopped = true;
    } else if (cycle < 0.58) {
      const u = (cycle - 0.50) / 0.08;
      x = 718 + u * (772 - 718);
    } else if (cycle < 0.96) {
      const u = (cycle - 0.58) / 0.38;
      x = 772 - u * (772 - 446);
      facingRight = false;
    } else {
      x = 446;
      stopped = true;
      facingRight = true;
    }

    this.x = x;
    this.facingRight = facingRight;
    this.stopped = stopped;
    this.elapsed = elapsed;
    this.yBase = 529;
  }

  function renderDingDingTram(ctx) {
    if (PixelCity.MapBackdrop && PixelCity.MapBackdrop.isCustom) return;
    const atlas = PixelCity.SpriteAtlas;
    const tram = atlas && atlas.worldSprites ? atlas.worldSprites.dingDingTram : null;
    if (!tram || tram.width <= 0 || tram.height <= 0) return;

    const tx = Math.round(this.x);
    const ty = 509; // 509 + 20 = 529 -> wheels rest directly on y=524..528 rails

    // Soft track shadow under tram undercarriage
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = '#161218';
    ctx.fillRect(tx + 2, ty + 18, 38, 3);
    ctx.globalAlpha = 1;

    if (this.facingRight) {
      ctx.drawImage(tram, tx, ty);
      // Warm headlight glow beam right
      ctx.globalAlpha = 0.24;
      ctx.fillStyle = '#ffe294';
      ctx.fillRect(tx + 41, ty + 12, 8, 4);
    } else {
      ctx.save();
      ctx.translate(tx + tram.width, ty);
      ctx.scale(-1, 1);
      ctx.drawImage(tram, 0, 0);
      ctx.restore();
      // Warm headlight glow beam left
      ctx.globalAlpha = 0.24;
      ctx.fillStyle = '#ffe294';
      ctx.fillRect(tx - 7, ty + 12, 8, 4);
    }

    // Blinking brass boarding bell chime sparkle when stopped at Nanjing Tram Shelter
    if (this.stopped && (Math.floor(this.elapsed * 5) & 1)) {
      ctx.globalAlpha = 0.88;
      ctx.fillStyle = '#ffe294';
      ctx.fillRect(tx + 19, ty - 2, 4, 2);
      ctx.fillStyle = '#fff9de';
      ctx.fillRect(tx + 20, ty - 3, 2, 1);
    }
    ctx.globalAlpha = 1;
  }

  const ShanghaiEffects = {
    // 1. Oriental Pearl Magenta Spheres, Shanghai Tower Helical Sweep & Aurora Gold Ticker
    _renderLujiazuiAndRiver(ctx, elapsed) {
      const lutMain = ColorUtils && ColorUtils.HUE_LUT_64;
      const lutBright = ColorUtils && ColorUtils.HUE_LUT_BRIGHT_64;
      const pcx = 438;

      // A. Oriental Pearl Huangpu River Magenta-Cyan Reflection (x: 422..454, y: 296..396)
      for (let ry = 296; ry <= 394; ry += 5) {
        const dist = (ry - 296) / 98;
        const ripple = Math.round(Math.sin(elapsed * 3.2 + ry * 0.25) * 2);
        const halfW = 6 + Math.round((1 - Math.abs(dist - 0.45)) * 8);
        const isGold = ((ry >> 2) + Math.floor(elapsed * 4)) % 3 === 0;
        ctx.globalAlpha = 0.22 + 0.08 * Math.sin(elapsed * 3.8 + ry * 0.2);
        ctx.fillStyle = isGold ? '#ff85b3' : '#e0587c';
        ctx.fillRect(pcx - halfW + ripple, ry, halfW * 2, 2);
        ctx.globalAlpha = 0.30;
        ctx.fillStyle = isGold ? '#ffe294' : '#9cf5f0';
        ctx.fillRect(pcx - 4 - ripple, ry, 8, 1);
      }

      // B. Oriental Pearl Glowing Magenta Sphere Pulses (y = 202, 122, 82)
      const orbStep = Math.floor(elapsed * 8);
      for (let s = 0; s < 3; s++) {
        const sy = PEARL_SPHERE_Y[s];
        const sr = PEARL_SPHERE_R[s];
        const pulse = 0.34 + 0.18 * Math.sin(elapsed * 2.8 + s * 1.1);

        // Soft glowing core highlight on each pearl sphere
        ctx.globalAlpha = pulse;
        ctx.fillStyle = '#ff6ea0';
        ctx.fillRect(pcx - sr + 2, sy - Math.floor(sr * 0.45), (sr - 2) * 2, Math.max(3, Math.floor(sr * 0.9)));

        // Orbiting sparkling ring pixels around each magenta sphere
        for (let k = 0; k < 12; k++) {
          const rx = Math.round(pcx + PEARL_RING_COS[k] * (sr - 1));
          const ry = Math.round(sy + PEARL_RING_SIN[k] * (sr - 1));
          const spark = ((k - orbStep + s * 3) & 3) === 0;
          ctx.globalAlpha = spark ? 0.92 : 0.45;
          ctx.fillStyle = spark ? '#fff5db' : '#ff8ec2';
          ctx.fillRect(rx, ry, spark ? 2 : 1, spark ? 2 : 1);
        }
      }

      // Vertical spire shimmer (y = 30..74)
      for (let py = 32; py <= 72; py += 7) {
        const on = ((py + orbStep) & 1) === 0;
        ctx.globalAlpha = on ? 0.85 : 0.35;
        ctx.fillStyle = on ? '#fff5db' : '#ff70a6';
        ctx.fillRect(pcx - 1, py, 2, 3);
      }

      // C. Aurora Gold Tower Animated Golden LED Curtain & Ticker (x: 500..542, y: 196..278)
      const auroraPhase = Math.floor(elapsed * 7);
      for (let r = 0; r < AURORA_ROW_Y.length; r++) {
        const ay = AURORA_ROW_Y[r];
        const activeBand = (r === (auroraPhase & 7)) || (r === ((auroraPhase + 4) & 7));
        ctx.globalAlpha = activeBand ? 0.82 : 0.34;
        ctx.fillStyle = activeBand ? '#fff6cc' : '#ffd262';
        ctx.fillRect(504, ay, 34, activeBand ? 3 : 2);

        // Scrolling golden ticker blocks across row
        const scrollX = 505 + ((auroraPhase * 4 + r * 7) % 26);
        ctx.globalAlpha = 0.90;
        ctx.fillStyle = '#fffbe0';
        ctx.fillRect(scrollX, ay, 6, 2);
      }

      // D. Shanghai Tower Helical LED Sweep (cx = 735, y = 58..272) via HUE_LUT_BRIGHT_64
      if (lutBright) {
        const scrollIdx = Math.floor(elapsed * 7.5);
        const waveY = 272 - ((elapsed * 52) % 210);
        for (let fy = 60; fy <= 270; fy += 7) {
          const hw = shanghaiTowerHalfWidth(fy);
          const isPulse = Math.abs(fy - waveY) < 22;
          const hueIdx = (scrollIdx + Math.floor((270 - fy) * 0.25)) & 63;

          ctx.globalAlpha = isPulse ? 0.62 : 0.30;
          ctx.fillStyle = lutBright[hueIdx];
          ctx.fillRect(735 - hw + 2, fy, Math.max(6, hw * 2 - 4), isPulse ? 3 : 2);

          // Twisting spiral LED node tracking the 120-degree facade twist
          const helixX = Math.round(Math.sin(fy * 0.036 - elapsed * 2.4) * (hw - 3));
          ctx.globalAlpha = 0.90;
          ctx.fillStyle = '#fff8e6';
          ctx.fillRect(735 + helixX - 1, fy, 2, 2);
        }

        // Soft spiral reflection on Huangpu River beneath Shanghai Tower (x: 720..750, y: 298..356)
        for (let ry = 300; ry <= 354; ry += 6) {
          const shift = Math.round(Math.sin(elapsed * 3.0 + ry * 0.25) * 2);
          ctx.globalAlpha = 0.25;
          ctx.fillStyle = lutMain ? lutMain[(scrollIdx + (ry >> 2)) & 63] : lutBright[scrollIdx & 63];
          ctx.fillRect(722 + shift, ry, 26, 2);
        }
      }

      ctx.globalAlpha = 1;
    },

    // 2. Huangpu River Night Cruise Ship & Working Cargo Barge
    _renderHuangpuVessels(ctx, elapsed, sprAtlas) {
      const worldSprites = sprAtlas && sprAtlas.worldSprites;
      if (!worldSprites) return;

      // A. Huangpu River Night Cruise Ship (y = 336, gliding leftwards)
      const cruise = worldSprites.huangpuCruiseShip;
      if (cruise && cruise.width > 0 && cruise.height > 0) {
        const cx = Math.round(wrapCoord(560 - elapsed * 14, -90, 1345));
        const bob = Math.round(Math.sin(elapsed * 1.5) * 0.6);
        const cy = 315 + bob;

        // Multi-tone twilight river reflection beneath illuminated hull
        ctx.globalAlpha = 0.26;
        ctx.fillStyle = '#ffe294';
        ctx.fillRect(cx + 10, 343, 56, 2);
        ctx.globalAlpha = 0.22;
        ctx.fillStyle = '#e0587c';
        ctx.fillRect(cx + 16, 346, 44, 1);

        // Trailing foamy stern wake ripples (stern right)
        const wake = Math.floor(elapsed * 6) & 1;
        ctx.globalAlpha = 0.56;
        ctx.fillStyle = '#eefcfa';
        ctx.fillRect(cx + 75, 340, 14 + wake * 3, 1);
        ctx.fillRect(cx + 79, 342, 18, 1);
        ctx.globalAlpha = 0.32;
        ctx.fillRect(cx + 90, 344, 15, 1);
        ctx.fillRect(cx - 4 - wake, 341, 6, 1);
        ctx.globalAlpha = 1;

        ctx.drawImage(cruise, cx, cy);
      }

      // B. Working Huangpu Cargo Barge (y = 374, chugging rightwards)
      const barge = worldSprites.cargoBarge;
      if (barge && barge.width > 0 && barge.height > 0) {
        const bx = Math.round(wrapCoord(280 + elapsed * 11, -80, 1345));
        const bob = Math.round(Math.sin(elapsed * 1.3 + 1.4) * 0.5);
        const by = 362 + bob;

        // Subtle dark steel hull reflection
        ctx.globalAlpha = 0.22;
        ctx.fillStyle = '#5a6875';
        ctx.fillRect(bx + 6, 380, 54, 2);

        // Chugging stern wake behind barge (stern left)
        const wake = Math.floor(elapsed * 5) & 1;
        ctx.globalAlpha = 0.50;
        ctx.fillStyle = '#dff7fa';
        ctx.fillRect(bx - 13 - wake * 2, 377, 13, 1);
        ctx.fillRect(bx - 9, 379, 10, 1);
        ctx.globalAlpha = 0.28;
        ctx.fillRect(bx - 21, 378, 10, 1);
        ctx.globalAlpha = 1;

        ctx.drawImage(barge, bx, by);

        // Warm mast navigation light blink
        if ((Math.floor(elapsed * 3) & 1) === 0) {
          ctx.fillStyle = '#ffe294';
          ctx.fillRect(bx + 8, by + 1, 2, 1);
        }
      }
    },

    // 3. Pudong Climbing Commercial Airliner (x = 785 -> 1295, pitch -0.16)
    _renderPudongAirliner(ctx, elapsed) {
      const ek = PixelCity.EffectsKit;
      if (!ek || typeof ek.drawDetailedAirliner !== 'function') return;

      const p = (elapsed * 0.0625 + 0.14) % 1;
      if (p >= 0.82) return;

      const u = p / 0.82;
      const rx = Math.round(785 + u * 510);
      const ry = Math.round(128 - u * 84);

      // Fading dual-engine contrail ribbons behind climbing jet
      ctx.fillStyle = '#ffe8d6';
      ctx.globalAlpha = 0.42;
      ctx.fillRect(rx - 30, ry + 3, 18, 1);
      ctx.fillRect(rx - 26, ry + 5, 14, 1);
      ctx.globalAlpha = 0.22;
      ctx.fillRect(rx - 52, ry + 7, 22, 1);
      ctx.fillRect(rx - 44, ry + 9, 16, 1);
      ctx.globalAlpha = 0.10;
      ctx.fillRect(rx - 72, ry + 11, 20, 1);
      ctx.globalAlpha = 1;

      const gearDown = u < 0.12;
      const strobeOn = Math.sin(elapsed * 8.0) > 0.15;
      const showHeadlight = u < 0.48;
      ek.drawDetailedAirliner(ctx, rx, ry, 1, -0.16, '#245fa6', '#d43c48', gearDown, strobeOn, showHeadlight);
    },

    // 4. Nanjing Road Neon Portal Pulse & Signboard Shimmer (portal arches x=434..530 & 608..700)
    _renderNanjingNeonPulse(ctx, elapsed) {
      const step = Math.floor(elapsed * 4.5);
      for (let i = 0; i < NANJING_NEON_X.length; i++) {
        const nx = NANJING_NEON_X[i];
        const nw = NANJING_NEON_W[i];
        const col = NANJING_NEON_COLS[i];
        const pulse = 0.14 + 0.08 * Math.sin(elapsed * 3.4 + i * 1.45);

        ColorUtils.fillRectAlpha(ctx, nx, 474, nw, 5, col, pulse);

        // Chasing neon border pixel glints along the overhead Nanjing Rd portal arches
        const glintX = nx + 2 + ((step * 4 + i * 11) % Math.max(4, nw - 4));
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = '#fff9e0';
        ctx.fillRect(glintX, 474, 2, 1);
        ctx.fillRect(nx + nw - 3 - (glintX - nx), 478, 2, 1);
      }
      ctx.globalAlpha = 1;
    },

    // 5. Xiaolongbao (628, 614) & Shengjian (1120, 610) Steamer Smoke + Griddle Sizzle
    _renderCulinarySteam(ctx, elapsed) {
      // Sizzling orange-gold cast-iron griddle glow beneath Shengjian pan (1114..1127, y=624)
      const flick = Math.floor(elapsed * 9) & 1;
      ctx.fillStyle = '#ff9438';
      ctx.globalAlpha = 0.65;
      ctx.fillRect(1115, 625 - flick, 11, 2);
      ctx.fillStyle = '#ffe680';
      ctx.globalAlpha = 0.86;
      ctx.fillRect(1117, 625, 7, 1);

      // Rising multi-puff pixel steam wisps at Xiaolongbao (628,614) & Shengjian (1120,610)
      ctx.fillStyle = '#fff7eb';
      for (let k = 0; k < STEAM_X.length; k++) {
        const bx = STEAM_X[k];
        const by = STEAM_Y[k];
        const spd = STEAM_SPD[k];
        for (let s = 0; s < 4; s++) {
          const p = (elapsed * spd + s * 0.25) % 1;
          const sx = Math.round(bx + Math.sin(elapsed * 2.8 + s * 1.5 + k) * 2.2);
          const sy = Math.round(by - p * 18);
          const fade = p < 0.2 ? p * 3.0 : (1 - p);
          ctx.globalAlpha = fade * 0.72;
          ctx.fillRect(sx, sy, (s & 1) === 0 ? 3 : 2, 2);
        }
      }
      ctx.globalAlpha = 1;
    },

    // 6. Huxinting Teahouse Swaying Red Lanterns & Lotus Pond Ripples
    _renderYuGardenLanterns(ctx, elapsed) {
      for (let i = 0; i < HUXINTING_LANTERN_X.length; i++) {
        const sway = Math.round(Math.sin(elapsed * 2.1 + i * 1.4) * 1);
        const lx = HUXINTING_LANTERN_X[i] + sway;
        const ly = 513;

        ColorUtils.fillRectAlpha(ctx, lx - 2, ly - 1, 7, 8, '#ffa852', 0.28);
        ctx.fillStyle = '#161218';
        ctx.fillRect(lx - 1, ly, 5, 6);
        ctx.fillStyle = '#d93c30';
        ctx.fillRect(lx, ly + 1, 3, 4);
        ctx.fillStyle = '#ffe294';
        ctx.fillRect(lx + 1, ly + 2, 1, 2);
        ctx.fillStyle = '#f5cc58';
        ctx.fillRect(lx + 1, ly + 6, 1, 2);
      }

      // Gentle lantern shimmer rippling on Yu Garden lotus pond below (y=546..560)
      const shimmer = 0.18 + 0.07 * Math.sin(elapsed * 2.9);
      const waveX = Math.round(Math.sin(elapsed * 2.4) * 2);
      ColorUtils.fillRectAlpha(ctx, 944 + waveX, 548, 36, 2, '#ffe294', shimmer);
      ColorUtils.fillRectAlpha(ctx, 950 - waveX, 554, 24, 2, '#ffb866', shimmer * 0.85);
      ctx.globalAlpha = 1;
    },

    // 7. Warm Bund, Shikumen, Wutong & Food Market Storefront Light Spills
    _renderWarmStorefrontSpills(ctx, elapsed) {
      const flickA = 0.13 + 0.03 * Math.sin(elapsed * 3.1);
      const flickB = 0.13 + 0.03 * Math.cos(elapsed * 2.8);

      // Bund Heritage Facades (Peace Hotel, HSBC, Customs House along y=520..532)
      ColorUtils.fillRectAlpha(ctx, 52,  520, 56, 11, '#ffe294', flickA);
      ColorUtils.fillRectAlpha(ctx, 166, 520, 56, 11, '#ffe294', flickB);
      ColorUtils.fillRectAlpha(ctx, 278, 520, 50, 11, '#ffe294', flickA);

      // Xintiandi Shikumen Gate (74, 594..638) & Wutong Plane Cafe (224, 596..638)
      ColorUtils.fillRectAlpha(ctx, 78,  636, 32, 9,  '#ffd480', flickB);
      ColorUtils.fillRectAlpha(ctx, 230, 638, 72, 12, '#ffe294', flickA);
      ColorUtils.fillRectAlpha(ctx, 238, 638, 54, 5,  '#fff4c4', flickA * 0.72);

      // Nanjing Road Sightseeing Kiosk (548, 512) & Tram Stop (716, 512)
      ColorUtils.fillRectAlpha(ctx, 550, 512, 40, 8, '#ffe294', 0.12);
      ColorUtils.fillRectAlpha(ctx, 720, 512, 40, 8, '#ffe294', 0.11);

      // Nanxiang Xiaolongbao (596, 646), Shengjian Stall (1094, 640) & 24H Store (1184, 538)
      ColorUtils.fillRectAlpha(ctx, 602,  646, 54, 11, '#ffcf70', flickA);
      ColorUtils.fillRectAlpha(ctx, 1098, 640, 46, 11, '#ffcf70', flickB);
      ColorUtils.fillRectAlpha(ctx, 1186, 538, 38, 12, '#fff0b8', 0.16 + 0.025 * Math.sin(elapsed * 3.5));
    },

    // 8. 3 Animated Shanghai Alley Cats (cfg.cats)
    _renderShanghaiCats(ctx, elapsed, cfg) {
      const cats = cfg && cfg.cats;
      if (!cats || cats.length === 0) return;

      const out = (cfg.palette && cfg.palette.outline) ? cfg.palette.outline : '#161218';
      const tailPhase = Math.floor(elapsed * 2.8);
      const blinkPhase = Math.floor(elapsed * 2.0);

      for (let i = 0; i < cats.length; i++) {
        const c = cats[i];
        const cx = Math.round(c.x);
        const cy = Math.round(c.y);
        const wag = (tailPhase + i) & 1;
        const blinking = ((blinkPhase + i * 3) % 11) === 0;

        // Soft pixel shadow under paws
        ctx.globalAlpha = 0.26;
        ctx.fillStyle = out;
        ctx.fillRect(cx - 1, cy + 5, 10, 2);
        ctx.globalAlpha = 1;

        // 1px dark cat outline
        ctx.fillStyle = out;
        ctx.fillRect(cx - 1, cy - 1, 9, 7);
        ctx.fillRect(cx - 1, cy - 3, 3, 2);
        ctx.fillRect(cx + 3, cy - 3, 3, 2);

        // Fur body & perky ears
        ctx.fillStyle = c.col;
        ctx.fillRect(cx, cy, 7, 5);
        ctx.fillRect(cx, cy - 2, 2, 2);
        ctx.fillRect(cx + 3, cy - 2, 2, 2);

        // Inner pink ear & tabby stripe coat pattern
        ctx.fillStyle = '#f0a3a8';
        ctx.fillRect(cx + 1, cy - 2, 1, 1);
        ctx.fillStyle = c.stripe;
        ctx.fillRect(cx + 4, cy + 1, 2, 2);
        ctx.fillRect(cx + 2, cy, 1, 1);

        // Expressive eyes (periodic blink)
        ctx.fillStyle = blinking ? c.stripe : '#ffe294';
        ctx.fillRect(cx + 1, cy + 1, 1, 1);
        ctx.fillRect(cx + 3, cy + 1, 1, 1);

        // Wagging 2-segment curved pixel tail
        ctx.fillStyle = out;
        ctx.fillRect(cx + 7, cy + 1 - wag, 3, 3);
        ctx.fillStyle = c.col;
        ctx.fillRect(cx + 7, cy + 2 - wag, 2, 1);
        ctx.fillRect(cx + 8, cy + 1 - wag, 1, 1);
      }
    }
  };

  // Y-sorted Nanjing Road Ding-Ding Tram custom entity (Zero-GC, rebuild-safe)
  world.createEntities = function () {
    return [
      {
        id: 'nanjing_ding_ding_tram',
        x: 446,
        y: 529,
        yBase: 529,
        facingRight: true,
        stopped: false,
        elapsed: 0,
        update: updateDingDingTram,
        render: renderDingDingTram
      }
    ];
  };

  world.renderBehindEntities = function (ctx, elapsed, cfg, mu, atlas) {
    const sprAtlas = atlas || PixelCity.SpriteAtlas;
    ShanghaiEffects._renderLujiazuiAndRiver(ctx, elapsed);
    ShanghaiEffects._renderHuangpuVessels(ctx, elapsed, sprAtlas);
    ShanghaiEffects._renderPudongAirliner(ctx, elapsed);
    ctx.globalAlpha = 1;
  };

  world.renderAboveEntities = function (ctx, elapsed, cfg, mu, isCustomMap) {
    if (!isCustomMap) {
      ShanghaiEffects._renderNanjingNeonPulse(ctx, elapsed);
      ShanghaiEffects._renderCulinarySteam(ctx, elapsed);
      ShanghaiEffects._renderYuGardenLanterns(ctx, elapsed);
      ShanghaiEffects._renderWarmStorefrontSpills(ctx, elapsed);
      ShanghaiEffects._renderShanghaiCats(ctx, elapsed, cfg);
    }
    ctx.globalAlpha = 1;
  };
})(window);
