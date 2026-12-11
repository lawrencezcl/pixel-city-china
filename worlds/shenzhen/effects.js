/* ==========================================================================
   World Pack: Shenzhen — effects.js (Strict Zero-GC, Custom Signatures)
   - Zero dynamic rgba or hsla strings, zero per-frame array/object/closure allocations
   - All offscreen sprite draws guarded by (sprite && sprite.width > 0 && sprite.height > 0)
   - Behind Entities:
     1. 24-Drone Synchronized Light Show morphing 4 pixel formations (360..450, 62..120)
     2. Bay Glory Ferris Wheel rotating spokes, neon rim & 14 hanging capsules (76, 204)
     3. Ping An, Spring Bamboo & Tencent Binhai Skybridges LED Pulses + Bay Reflections
     4. Gliding Shekou High-Speed Ferry & Autonomous Robo-Shuttle on Binhai Blvd
     5. Flying White Mangrove Egrets & Bao'an Airport Climbing Airliner
   - Above Entities:
     1. Flying Delivery Drone hovering near Drone Tech Kiosk (544..592, 476..514)
     2. Huaqiangbei LED Matrix Sign Flickers & Cyber Showcase Glow
     3. Oyster Grill, Coconut Chicken & Seafood BBQ Grill Glow + Rising Smoke/Steam
     4. Warm Storefront Light Spills across Nantou, Talent Park, HQB, Sea World & Dongmen
     5. 3 Animated Tech-Park Street Cats (cfg.cats)
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.Worlds || !PixelCity.Worlds.shenzhen) return;
  const ColorUtils = PixelCity.ColorUtils;
  const world = PixelCity.Worlds.shenzhen;

  // --------------------------------------------------------------------------
  // Hoisted Module-Scope Constants (STRICT ZERO-GC in render loops!)
  // --------------------------------------------------------------------------

  // 24-Drone Synchronized Light Show — 4 Morphing Formations inside (360..450, 62..120), center (405, 91)
  // Formation 0: Cyber Heart
  const DRONE_F0_X = new Int16Array([
    393, 399, 411, 417, 385, 390, 405, 420, 425, 382, 382, 428,
    428, 385, 425, 390, 420, 396, 414, 401, 409, 405, 401, 409
  ]);
  const DRONE_F0_Y = new Int16Array([
    72, 72, 72, 72, 76, 79, 79, 79, 76, 84, 91, 84,
    91, 97, 97, 103, 103, 108, 108, 113, 113, 117, 90, 90
  ]);

  // Formation 1: Winged Roc / DJI Sky Emblem ("Pengcheng" spreading wings)
  const DRONE_F1_X = new Int16Array([
    365, 372, 379, 386, 393, 399, 405, 411, 417, 424, 431, 438,
    445, 372, 381, 390, 398, 412, 420, 429, 438, 405, 401, 409
  ]);
  const DRONE_F1_Y = new Int16Array([
    75, 79, 83, 86, 89, 84, 72, 84, 89, 86, 83, 79,
    75, 90, 94, 98, 101, 101, 98, 94, 90, 108, 114, 114
  ]);

  // Formation 2: 'SZ' Pixel Monogram (left 'S', right 'Z')
  const DRONE_F2_X = new Int16Array([
    394, 386, 378, 378, 386, 394, 394, 386, 378, 382, 390, 386,
    412, 420, 428, 434, 428, 422, 416, 412, 420, 428, 434, 424
  ]);
  const DRONE_F2_Y = new Int16Array([
    72, 72, 75, 83, 89, 95, 104, 110, 109, 78, 102, 89,
    72, 72, 72, 77, 83, 89, 95, 109, 109, 109, 109, 90
  ]);

  // Formation 3: Microchip Starburst Diamond
  const DRONE_F3_X = new Int16Array([
    405, 414, 423, 432, 441, 432, 423, 414, 405, 396, 387, 378,
    369, 378, 387, 396, 405, 415, 405, 395, 405, 411, 405, 399
  ]);
  const DRONE_F3_Y = new Int16Array([
    65, 72, 78, 84, 91, 98, 104, 110, 117, 110, 104, 98,
    91, 84, 78, 72, 78, 91, 104, 91, 85, 91, 97, 91
  ]);

  const DRONE_FORM_X = [DRONE_F0_X, DRONE_F1_X, DRONE_F2_X, DRONE_F3_X];
  const DRONE_FORM_Y = [DRONE_F0_Y, DRONE_F1_Y, DRONE_F2_Y, DRONE_F3_Y];
  const DRONE_COLS = ['#38bdf8', '#7ef5eb', '#f472b6', '#ffe270'];

  // Bay Glory Ferris Wheel 14 capsule cabin accent colors
  const FERRIS_CABIN_COLS = ['#38bdf8', '#ffe08a', '#f472b6', '#7ef5eb'];

  // Tencent Binhai 3 horizontal skybridges (cx=1057, 1018..1096; bridge spans 1032..1082 at y=156, 198, 240)
  const TENCENT_BRIDGE_Y = [156, 198, 240];

  // Flying white mangrove egrets across Shenzhen Bay
  const EGRET_X   = [1085, 1124, 1168, 195, 242];
  const EGRET_Y   = [296,  310,  286,  274, 290];
  const EGRET_SPD = [-18,  -15,  -20,  16,  14];
  const EGRET_PH  = [0.0,  1.4,  2.8,  0.7, 2.1];

  // Culinary smoke/steam sources: Oyster Grill (140,624)/(147,625), Coconut Chicken (1012,624)/(1018,625), Seafood BBQ (1140,624)/(1148,625)
  const STEAM_X   = [140, 147, 1012, 1018, 1140, 1148];
  const STEAM_Y   = [624, 625, 624,  625,  624,  625];
  const STEAM_SPD = [0.68, 0.58, 0.56, 0.48, 0.74, 0.64];

  // Huaqiangbei LED matrix ticker colors
  const HQB_LED_COLS = ['#38bdf8', '#f43f8e', '#7ef5eb', '#ffe270', '#a855f7'];

  function wrapCoord(val, minVal, maxVal) {
    const span = maxVal - minVal;
    const raw = (val - minVal) % span;
    return minVal + (raw < 0 ? raw + span : raw);
  }

  function pingAnHalfWidth(y) {
    // Matches Ping An Finance Center tapered silhouette: spire top y=40, crown y=72, base y=272
    if (y < 72) return 4 + Math.round(((y - 40) / 32) * 7);
    const u = (y - 72) / 200;
    return 11 + Math.round(u * 16);
  }

  const ShenzhenEffects = {
    // 1. 24-Drone Synchronized Light Show across (360..450, 62..120)
    _renderDroneLightShow(ctx, elapsed) {
      const cycleDur = 5.4;
      const totalElapsed = elapsed;
      const formIdx = Math.floor(totalElapsed / cycleDur) & 3;
      const nextIdx = (formIdx + 1) & 3;
      const localT = (totalElapsed % cycleDur) / cycleDur;

      // Hold formation for first 68% of cycle, smoothly morph over final 32%
      let morph = 0;
      if (localT > 0.68) {
        const u = (localT - 0.68) / 0.32;
        morph = u * u * (3 - 2 * u);
      }

      const ax = DRONE_FORM_X[formIdx];
      const ay = DRONE_FORM_Y[formIdx];
      const bx = DRONE_FORM_X[nextIdx];
      const by = DRONE_FORM_Y[nextIdx];
      const colIdxBase = formIdx;
      const twinkleTick = Math.floor(elapsed * 8);

      for (let i = 0; i < 24; i++) {
        const hoverY = Math.sin(elapsed * 3.4 + i * 0.7) * 0.8;
        const dx = Math.round(ax[i] + (bx[i] - ax[i]) * morph);
        const dy = Math.round(ay[i] + (by[i] - ay[i]) * morph + hoverY);
        const col = DRONE_COLS[(colIdxBase + (i % 3 === 0 ? 1 : 0)) & 3];
        const bright = ((twinkleTick + i) & 3) === 0;

        ctx.globalAlpha = 0.34;
        ctx.fillStyle = col;
        ctx.fillRect(dx - 1, dy - 1, 4, 4);

        ctx.globalAlpha = 0.96;
        ctx.fillStyle = bright ? '#ffffff' : col;
        ctx.fillRect(dx, dy, 2, 2);
      }

      // Shimmering drone formation reflection rippling in Shenzhen Bay (x: 374..436, y: 294..314)
      const reflCol = DRONE_COLS[colIdxBase];
      for (let r = 0; r < 5; r++) {
        const ry = 295 + r * 4;
        const shift = Math.round(Math.sin(elapsed * 3.2 + r * 0.9) * 2);
        const rw = 44 - r * 5;
        ctx.globalAlpha = 0.24 - r * 0.03;
        ctx.fillStyle = reflCol;
        ctx.fillRect(405 - Math.floor(rw * 0.5) + shift, ry, rw, 1);
      }
      ctx.globalAlpha = 1;
    },

    // 2. Bay Glory Ferris Wheel Rotating Spokes, Neon Rim & 14 Hanging Capsules (76, 204), r=52
    _renderBayGloryFerrisWheel(ctx, elapsed) {
      const cx = 76;
      const cy = 204;
      const rOuter = 52;
      const rInner = 45;
      const baseAng = elapsed * 0.14;
      const hueOffset = Math.floor(elapsed * 6);
      const lutBright = ColorUtils && ColorUtils.HUE_LUT_BRIGHT_64;

      // Subtle rotating inner radial shimmer inside wheel rim
      ctx.strokeStyle = '#9be7ff';
      ctx.lineWidth = 1;
      for (let i = 0; i < 14; i++) {
        const a = baseAng + (i * Math.PI * 2) / 14;
        const rx = cx + Math.cos(a) * (rInner - 2);
        const ry = cy + Math.sin(a) * (rInner - 2);
        ctx.globalAlpha = 0.24;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(Math.round(rx), Math.round(ry));
        ctx.stroke();
      }

      // Shimmering double neon LED rim lights & 14 vertical-hanging passenger capsules
      for (let i = 0; i < 14; i++) {
        const a = baseAng + (i * Math.PI * 2) / 14;
        const cosA = Math.cos(a);
        const sinA = Math.sin(a);
        const kx = Math.round(cx + cosA * rOuter);
        const ky = Math.round(cy + sinA * rOuter);
        const ix = Math.round(cx + cosA * rInner);
        const iy = Math.round(cy + sinA * rInner);

        const rimCol = lutBright ? lutBright[(hueOffset + i * 4) & 63] : FERRIS_CABIN_COLS[i & 3];
        ctx.globalAlpha = 0.88;
        ctx.fillStyle = rimCol;
        ctx.fillRect(ix - 1, iy - 1, 2, 2);

        // Capsule pod hanging straight down from outer rim joint
        const cabX = kx - 3;
        const cabY = ky - 2;
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#12161f';
        ctx.fillRect(cabX, cabY, 7, 6);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(cabX + 1, cabY + 1, 5, 4);
        ctx.fillStyle = FERRIS_CABIN_COLS[i & 3];
        ctx.fillRect(cabX + 1, cabY + 2, 5, 2);
        ctx.fillStyle = '#fff9de';
        ctx.fillRect(cabX + 2, cabY + 2, 2, 1);
      }

      // Neon LED dots between capsules on outer rim (14 mid-points)
      for (let i = 0; i < 14; i++) {
        const a = baseAng + ((i + 0.5) * Math.PI * 2) / 14;
        const lx = Math.round(cx + Math.cos(a) * rOuter);
        const ly = Math.round(cy + Math.sin(a) * rOuter);
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = lutBright ? lutBright[(hueOffset + i * 4 + 2) & 63] : '#38bdf8';
        ctx.fillRect(lx, ly, 2, 2);
      }

      // Ferris Wheel glowing hub cap
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#12161f';
      ctx.fillRect(cx - 4, cy - 4, 8, 8);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(cx - 3, cy - 3, 6, 6);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(cx - 1, cy - 1, 2, 2);

      // Shimmering neon wheel reflection in western Shenzhen Bay (x: 52..100, y: 292..326)
      for (let ry = 294; ry <= 324; ry += 5) {
        const frac = (ry - 294) / 30;
        const hw = Math.round(22 * Math.sin((0.2 + frac * 0.7) * Math.PI));
        const shift = Math.round(Math.sin(elapsed * 3.0 + ry * 0.3) * 2);
        ctx.globalAlpha = 0.25;
        ctx.fillStyle = lutBright ? lutBright[(hueOffset + (ry >> 2)) & 63] : '#38bdf8';
        ctx.fillRect(cx - hw + shift, ry, hw * 2, 2);
      }
      ctx.globalAlpha = 1;
    },

    // 3. Ping An, Spring Bamboo & Tencent Binhai Skybridges LED Pulses + Bay Reflections
    _renderSkylinePulsesAndReflections(ctx, elapsed) {
      const lutBright = ColorUtils && ColorUtils.HUE_LUT_BRIGHT_64;
      const scrollIdx = Math.floor(elapsed * 7.2);

      // A. Ping An Finance Center (cx = 678, topY = 40, baseY = 272) vertical spire & edge LED sweep
      const waveY = 268 - ((elapsed * 64) % 220);
      for (let py = 46; py <= 268; py += 6) {
        const hw = pingAnHalfWidth(py);
        const pulse = Math.abs(py - waveY) < 22;
        const col = lutBright ? lutBright[(scrollIdx + (py >> 3)) & 63] : '#38bdf8';
        ctx.globalAlpha = pulse ? 0.88 : 0.45;
        ctx.fillStyle = pulse ? '#e0f2fe' : col;
        ctx.fillRect(678 - hw, py, 2, 3);
        ctx.fillRect(678 + hw - 2, py, 2, 3);
        if (py >= 72 && ((py - 72) % 18 === 0)) {
          ctx.globalAlpha = pulse ? 0.70 : 0.30;
          ctx.fillRect(678 - hw + 3, py, Math.max(4, hw * 2 - 6), 1);
        }
      }
      // Ping An vertical bay reflection (x: 662..694, y: 300..388)
      for (let ry = 304; ry <= 388; ry += 5) {
        const shift = Math.round(Math.sin(elapsed * 3.5 + ry * 0.25) * 2);
        const hw = 10 + Math.round(((ry - 304) / 84) * 5);
        ctx.globalAlpha = 0.24 + 0.08 * Math.sin(elapsed * 4.0 + ry * 0.2);
        ctx.fillStyle = lutBright ? lutBright[(scrollIdx + (ry >> 2)) & 63] : '#38bdf8';
        ctx.fillRect(678 - hw + shift, ry, hw * 2, 2);
      }

      // B. Spring Bamboo (cx = 275, topY = 74, baseY = 276) spiral diagrid diamond LED glints
      for (let sy = 88; sy <= 268; sy += 10) {
        const u = (sy - 88) / 180;
        const hw = 6 + Math.round(u * 17);
        const xOff = Math.round(Math.sin(sy * 0.08 - elapsed * 3.2) * (hw - 2));
        ctx.globalAlpha = 0.82;
        ctx.fillStyle = ((sy + scrollIdx) & 1) === 0 ? '#ffe08a' : '#7ef5eb';
        ctx.fillRect(275 + xOff - 1, sy, 2, 2);
      }

      // C. Tencent Binhai Dual Towers + 3 Horizontal Skybridges (1042..1074 at y=156, 198, 240)
      for (let b = 0; b < TENCENT_BRIDGE_Y.length; b++) {
        const by = TENCENT_BRIDGE_Y[b];
        const dir = (b & 1) === 0 ? 1 : -1;
        const bridgeCol = b === 1 ? '#7ef5eb' : '#38bdf8';

        ctx.globalAlpha = 0.48;
        ctx.fillStyle = bridgeCol;
        ctx.fillRect(1043, by + 9, 30, 2);

        // Streaming data-packet LED pulses running back and forth across each skybridge
        for (let d = 0; d < 3; d++) {
          const p = ((elapsed * 0.60 * dir + d * 0.33 + b * 0.21) % 1 + 1) % 1;
          const px = Math.round(1044 + p * 27);
          ctx.globalAlpha = 0.96;
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(px, by + 5, 3, 2);
        }
      }
      // Vertical cyan accent strips on Tencent left (1018..1048) & right (1068..1096) towers
      ctx.globalAlpha = 0.50;
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(1022, 130, 2, 140);
      ctx.fillRect(1090, 152, 2, 118);

      // Tencent shimmering cyan bay reflection (x: 1026..1088, y: 298..348)
      for (let ry = 300; ry <= 345; ry += 5) {
        const shift = Math.round(Math.sin(elapsed * 3.1 + ry * 0.3) * 2);
        ctx.globalAlpha = 0.24;
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(1028 + shift, ry, 18, 2);
        ctx.fillRect(1068 - shift, ry, 18, 2);
      }
      ctx.globalAlpha = 1;
    },

    // 4. Gliding Shekou High-Speed Ferry & Autonomous Robo-Shuttle
    _renderShekouFerryAndShuttle(ctx, elapsed, sprAtlas) {
      const worldSprites = sprAtlas && sprAtlas.worldSprites;
      if (!worldSprites) return;

      // A. Shekou High-Speed Catamaran Ferry (72x24) gliding rightwards along y = 336
      const ferry = worldSprites.shekouHighSpeedFerry;
      if (ferry && ferry.width > 0 && ferry.height > 0) {
        const fx = Math.round(wrapCoord(280 + elapsed * 24, -84, 1356));
        const bob = Math.round(Math.sin(elapsed * 2.0) * 0.6);
        const fy = 336 + bob; // waterline aligns at y ~ 358

        // Shimmering cyan-white cabin reflection beneath catamaran hull
        ctx.globalAlpha = 0.26;
        ctx.fillStyle = '#ffe08a';
        ctx.fillRect(fx + 10, 360, 48, 2);
        ctx.globalAlpha = 0.22;
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(fx + 16, 363, 38, 1);

        // Trailing foamy catamaran stern wake (stern on left when facing right)
        const wakeFlick = Math.floor(elapsed * 8) & 1;
        ctx.globalAlpha = 0.64;
        ctx.fillStyle = '#eefcfa';
        ctx.fillRect(fx - 16 - wakeFlick * 3, 356, 18, 1);
        ctx.fillRect(fx - 22, 358, 24, 1);
        ctx.globalAlpha = 0.38;
        ctx.fillRect(fx - 34, 360, 20, 1);
        ctx.fillRect(fx + 69, 357 + wakeFlick, 6, 1); // crisp bow spray
        ctx.globalAlpha = 1;

        ctx.drawImage(ferry, fx, fy);
      }

      // B. Autonomous Robo-Shuttle (34x18) gliding smoothly along Binhai Blvd (y = 456)
      const shuttle = worldSprites.roboShuttle;
      if (shuttle && shuttle.width > 0 && shuttle.height > 0) {
        const sx = Math.round(wrapCoord(160 + elapsed * 42, -46, 1330));
        const sy = 440; // wheels rest cleanly on y = 457 (inside Binhai Blvd y=450..470)

        // Ground shadow & glowing cyan headlight cone
        ctx.globalAlpha = 0.34;
        ctx.fillStyle = '#12161f';
        ctx.fillRect(sx + 2, sy + 16, 30, 3);
        ctx.globalAlpha = 0.26;
        ctx.fillStyle = '#bae6fd';
        ctx.fillRect(sx + 33, sy + 9, 12, 4);
        ctx.globalAlpha = 1;

        ctx.drawImage(shuttle, sx, sy);

        // Blinking cyan LiDAR dome pulse atop shuttle roof
        if ((Math.floor(elapsed * 6) & 1) === 0) {
          ctx.fillStyle = '#7ef5eb';
          ctx.fillRect(sx + 16, sy - 1, 2, 2);
        }
      }
    },

    // 5. Flying White Mangrove Egrets & Bao'an Airport Climbing Airliner
    _renderEgretsAndBaoAnJet(ctx, elapsed) {
      // A. Five White Mangrove Egrets skimming above Shenzhen Bay wetlands
      for (let i = 0; i < EGRET_X.length; i++) {
        const spd = EGRET_SPD[i];
        const ex = Math.round(wrapCoord(EGRET_X[i] + elapsed * spd, -24, 1304));
        const ey = Math.round(EGRET_Y[i] + Math.sin(elapsed * 1.8 + EGRET_PH[i]) * 3);
        const flap = Math.floor(elapsed * 6 + i * 1.7) & 1;

        ctx.fillStyle = '#f8fafc';
        if (flap === 0) {
          ctx.fillRect(ex - 4, ey - 2, 3, 1);
          ctx.fillRect(ex - 1, ey, 3, 2);
          ctx.fillRect(ex + 2, ey - 2, 3, 1);
        } else {
          ctx.fillRect(ex - 4, ey + 1, 3, 1);
          ctx.fillRect(ex - 1, ey - 1, 3, 2);
          ctx.fillRect(ex + 2, ey + 1, 3, 1);
        }
        // Subtle grey underwing pixel
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(ex, ey + 1, 1, 1);
      }

      // B. Bao'an Airport Climbing Commercial Jet (x: 720 -> 1295, y: 76 -> 22, pitch -0.16)
      const ek = PixelCity.EffectsKit;
      if (!ek || typeof ek.drawDetailedAirliner !== 'function') return;

      const p = (elapsed * 0.0625 + 0.12) % 1;
      if (p >= 0.82) return;

      const u = p / 0.82;
      const jx = 720 + u * 575;
      const jy = 76 - u * 54;
      const rx = Math.round(jx);
      const ry = Math.round(jy);

      // Soft dual-engine contrail ribbons behind climbing jet
      ctx.fillStyle = '#fff5e2';
      ctx.globalAlpha = 0.42;
      ctx.fillRect(rx - 30, ry + 3, 18, 1);
      ctx.fillRect(rx - 26, ry + 5, 14, 1);
      ctx.globalAlpha = 0.22;
      ctx.fillRect(rx - 52, ry + 6, 22, 1);
      ctx.fillRect(rx - 44, ry + 8, 16, 1);
      ctx.globalAlpha = 1;

      const gearDown = u < 0.10;
      const strobeOn = Math.sin(elapsed * 8.0) > 0.15;
      const showHeadlight = u < 0.48;
      ek.drawDetailedAirliner(ctx, rx, ry, 1, -0.16, '#0284c7', '#ef4444', gearDown, strobeOn, showHeadlight);
    },

    // 6. Flying Delivery Drone Hovering Near Drone Tech Kiosk (544..592, 476..514)
    _renderDeliveryDrone(ctx, elapsed, sprAtlas) {
      const worldSprites = sprAtlas && sprAtlas.worldSprites;
      const drone = worldSprites ? worldSprites.deliveryDrone : null;
      if (!drone || drone.width <= 0 || drone.height <= 0) return;

      const dx = Math.round(566 + Math.sin(elapsed * 0.90) * 18);
      const dy = Math.round(466 + Math.sin(elapsed * 2.50) * 4);

      // Subtle ground/roof hover shadow below drone
      ctx.globalAlpha = 0.26;
      ctx.fillStyle = '#12161f';
      ctx.fillRect(dx + 4, 480, 14, 3);
      ctx.globalAlpha = 1;

      ctx.drawImage(drone, dx, dy);

      // Animated high-speed rotor blur flicker & blinking delivery beacon
      const rotSpin = Math.floor(elapsed * 18) & 1;
      ctx.fillStyle = rotSpin === 0 ? '#e0f2fe' : '#38bdf8';
      ctx.fillRect(dx + 1 + rotSpin, dy + 1, 4, 1);
      ctx.fillRect(dx + 16 + rotSpin, dy + 1, 4, 1);
      if ((Math.floor(elapsed * 6) & 1) === 0) {
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(dx + 10, dy + 4, 2, 1);
      }
    },

    // 7. Huaqiangbei LED Matrix Sign Flickers (502..572, 599..607)
    _renderHuaqiangbeiLedSign(ctx, elapsed) {
      const tick = Math.floor(elapsed * 9);

      // Moving neon border scan dots around HQB TECH marquee frame
      const scanX = 503 + ((tick * 4) % 64);
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(scanX, 600, 4, 1);
      ctx.fillStyle = '#ffe270';
      ctx.fillRect(570 - ((tick * 4) % 64), 606, 4, 1);

      // Animated 5-column micro-EQ spectrum dots flanking HQB TECH title
      for (let b = 0; b < 5; b++) {
        const bh = 1 + ((tick + b * 2) % 4);
        const col = HQB_LED_COLS[(b + (tick >> 2)) % HQB_LED_COLS.length];
        ctx.fillStyle = col;
        ctx.fillRect(504 + b * 2, 605 - bh, 1, bh);
        ctx.fillRect(561 + b * 2, 605 - bh, 1, bh);
      }

      // Subtle glowing electronics display case pulse inside HQB glass windows
      const winPulse = 0.16 + 0.06 * Math.sin(elapsed * 3.8);
      ColorUtils.fillRectAlpha(ctx, 507, 622, 22, 12, '#7ef5eb', winPulse);
      ColorUtils.fillRectAlpha(ctx, 549, 622, 22, 12, '#f472b6', winPulse);
      ctx.globalAlpha = 1;
    },

    // 8. Oyster Grill, Coconut Chicken Hotpot & Seafood BBQ Glow + Rising Smoke/Steam
    _renderNightMarketGrillSmoke(ctx, elapsed) {
      const flick = Math.floor(elapsed * 10) & 1;

      // Charcoal ember sizzle glow at Oyster Grill (140, 628) & Dongmen Seafood BBQ (1142, 628)
      ctx.fillStyle = '#ff7b38';
      ctx.globalAlpha = 0.65;
      ctx.fillRect(136, 627 - flick, 14, 2 + flick);
      ctx.fillRect(1136, 627 - flick, 14, 2 + flick);
      ctx.fillStyle = '#ffe082';
      ctx.globalAlpha = 0.88;
      ctx.fillRect(140, 627, 6, 1);
      ctx.fillRect(1140, 627, 6, 1);

      // Rising pixel smoke / steam wisps (#fff7eb alternating alpha & x wobble)
      ctx.fillStyle = '#fff7eb';
      for (let k = 0; k < STEAM_X.length; k++) {
        const bx = STEAM_X[k];
        const by = STEAM_Y[k];
        const spd = STEAM_SPD[k];
        for (let s = 0; s < 4; s++) {
          const p = (elapsed * spd + s * 0.25) % 1;
          const sx = Math.round(bx + Math.sin(elapsed * 2.9 + s * 1.6 + k) * 2.2);
          const sy = Math.round(by - p * 18);
          const fade = p < 0.2 ? p * 3.0 : (1 - p);
          ctx.globalAlpha = fade * 0.60;
          ctx.fillRect(sx, sy, (s & 1) === 0 ? 3 : 2, 2);
        }
      }
      ctx.globalAlpha = 1;
    },

    // 9. Warm Storefront & Night Market Ground Spills
    _renderStorefrontSpills(ctx, elapsed) {
      const flickA = 0.14 + 0.03 * Math.sin(elapsed * 3.2);
      const flickB = 0.14 + 0.03 * Math.cos(elapsed * 2.9);

      // Nantou Maker Cafe & Oyster Grill
      ColorUtils.fillRectAlpha(ctx, 256, 522, 60, 11, '#ffe08f', flickA);
      ColorUtils.fillRectAlpha(ctx, 122, 642, 50, 12, '#ffcf70', flickB);

      // Talent Park Drone Tech Kiosk & Tea Lab Kiosk
      ColorUtils.fillRectAlpha(ctx, 548, 512, 42, 10, '#7ef5eb', flickA * 0.85);
      ColorUtils.fillRectAlpha(ctx, 720, 512, 40, 10, '#ffe5a3', flickB * 0.90);

      // Huaqiangbei Arcade & AI Robotics Showroom
      ColorUtils.fillRectAlpha(ctx, 498, 642, 76, 13, '#38bdf8', flickA);
      ColorUtils.fillRectAlpha(ctx, 690, 642, 66, 12, '#bae6fd', flickB * 0.88);

      // Sea World Waterfront Bar & 24H Smart Convenience Store
      ColorUtils.fillRectAlpha(ctx, 902, 524, 68, 12, '#ffd480', flickA);
      ColorUtils.fillRectAlpha(ctx, 1184, 526, 36, 13, '#fff0b8', 0.16 + 0.025 * Math.sin(elapsed * 3.5));

      // Dongmen Coconut Chicken & Seafood BBQ Night Market Spills
      ColorUtils.fillRectAlpha(ctx, 992, 642, 52, 13, '#ffd47a', flickA);
      ColorUtils.fillRectAlpha(ctx, 1122, 642, 50, 13, '#ffcf70', flickB);
    },

    // 10. 3 Animated Tech-Park Street Cats (cfg.cats)
    _renderTechParkCats(ctx, elapsed, cfg) {
      const cats = cfg && cfg.cats;
      if (!cats || cats.length === 0) return;

      const out = (cfg.palette && cfg.palette.outline) ? cfg.palette.outline : '#12161f';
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

        // Dark 1px cat silhouette outline
        ctx.fillStyle = out;
        ctx.fillRect(cx - 1, cy - 1, 9, 7);
        ctx.fillRect(cx - 1, cy - 3, 3, 2);
        ctx.fillRect(cx + 3, cy - 3, 3, 2);

        // Fur body & perky ears
        ctx.fillStyle = c.col;
        ctx.fillRect(cx, cy, 7, 5);
        ctx.fillRect(cx, cy - 2, 2, 2);
        ctx.fillRect(cx + 3, cy - 2, 2, 2);

        // Inner pink ear pixel & tabby stripe coat pattern
        ctx.fillStyle = '#f0a3a8';
        ctx.fillRect(cx + 1, cy - 2, 1, 1);
        ctx.fillStyle = c.stripe;
        ctx.fillRect(cx + 4, cy + 1, 2, 2);
        ctx.fillRect(cx + 2, cy, 1, 1);

        // Expressive blinking eyes
        ctx.fillStyle = blinking ? c.stripe : '#ffe08f';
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

  world.renderBehindEntities = function (ctx, elapsed, cfg, mu, atlas) {
    const sprAtlas = atlas || PixelCity.SpriteAtlas;
    ShenzhenEffects._renderDroneLightShow(ctx, elapsed);
    ShenzhenEffects._renderBayGloryFerrisWheel(ctx, elapsed);
    ShenzhenEffects._renderSkylinePulsesAndReflections(ctx, elapsed);
    ShenzhenEffects._renderShekouFerryAndShuttle(ctx, elapsed, sprAtlas);
    ShenzhenEffects._renderEgretsAndBaoAnJet(ctx, elapsed);
    ctx.globalAlpha = 1;
  };

  world.renderAboveEntities = function (ctx, elapsed, cfg, mu, isCustomMap) {
    if (!isCustomMap) {
      const sprAtlas = PixelCity.SpriteAtlas;
      ShenzhenEffects._renderDeliveryDrone(ctx, elapsed, sprAtlas);
      ShenzhenEffects._renderHuaqiangbeiLedSign(ctx, elapsed);
      ShenzhenEffects._renderNightMarketGrillSmoke(ctx, elapsed);
      ShenzhenEffects._renderStorefrontSpills(ctx, elapsed);
      ShenzhenEffects._renderTechParkCats(ctx, elapsed, cfg);
    }
    ctx.globalAlpha = 1;
  };
})(window);
