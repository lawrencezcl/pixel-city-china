/* ==========================================================================
   World Pack: Chongqing — effects.js (Strict Zero-GC, Custom Signatures)
   - Zero dynamic rgba or hsla strings, zero per-frame array/object/closure allocs
   - All offscreen sprite draws guarded by (sprite && sprite.width > 0 && sprite.height > 0)
   - Behind Entities:
     1. Hongyadong 11-Tier Golden Glow, Raffles Skybridge Pulse & Two-River Reflections
     2. Liziba Monorail-Through-Building (x=16..268, y=220 + front facade wall occlusion)
     3. Yangtze River Cableway Counter-Gliding Cabins ((348,268) <-> (288,424))
     4. Two-Rivers Night Cruise Ship (passing cleanly under Qiansimen Bridge)
     5. Jiangbei Climbing Commercial Airliner (EffectsKit.drawDetailedAirliner)
   - Above Entities:
     1. Sichuan Opera Stage Lanterns, Silk Ribbons & Warm Footlights
     2. Nine-Grid Hotpot ((932,520), (1052,622)) & Xiaomian (146,616) Chili Steam & Glow
     3. Warm Storefront & Shibati Courtyard Light Spills
     4. 3 Animated Mountain-City Cats (cfg.cats)
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.Worlds || !PixelCity.Worlds.chongqing) return;
  const MathUtils = PixelCity.MathUtils;
  const ColorUtils = PixelCity.ColorUtils;
  const world = PixelCity.Worlds.chongqing;

  // --------------------------------------------------------------------------
  // Hoisted Module-Scope Constants (STRICT ZERO-GC in render loops!)
  // --------------------------------------------------------------------------

  // Hongyadong 11-tier Diaojiaolou golden eave & lantern sparkle anchors (x=548..768, y=172..286)
  const HONGYA_TIER_X = [632, 622, 616, 566, 614, 704, 558, 614, 696, 554, 694];
  const HONGYA_TIER_Y = [180, 196, 212, 218, 228, 224, 240, 244, 244, 258, 258];
  const HONGYA_TIER_W = [52,  72,  84,  54,  88,  56,  64,  88,  66,  70,  70];

  // Hongyadong Jialing River reflection band offsets (14 rows, zero allocs)
  const HONGYA_REFL_Y = [296, 301, 306, 312, 318, 324, 330, 336, 343, 350, 358, 366, 374, 382];
  const HONGYA_REFL_W = [196, 188, 178, 168, 156, 146, 134, 122, 110, 98,  86,  74,  62,  48];

  // Sichuan Opera stage lanterns & footlights on chuanOperaTeahouse (214..290, 482..534)
  const OPERA_LANTERN_X = [223, 237, 261, 276];
  const OPERA_LANTERN_Y = [502, 503, 503, 502];
  const OPERA_FOOTLIGHT_X = [228, 240, 252, 264, 276];

  // Culinary Chili Steam & Glow sources:
  // Hotpot Pavilion (932, 520), Wanzhou Grilled Fish (1052, 622), Xiaomian Stall (146, 616),
  // plus Bayi Snacks (608, 628) & Shibati outdoor Nine-Grid courtyard cauldrons
  const STEAM_X = [932, 936, 1052, 1056, 146, 150, 608, 918, 998, 1106, 1190];
  const STEAM_Y = [520, 519, 622,  621,  616, 617, 628, 687, 687, 687,  687];
  const STEAM_SPD = [0.74, 0.65, 0.78, 0.68, 0.66, 0.58, 0.56, 0.52, 0.48, 0.54, 0.50];

  function wrapCoord(val, minVal, maxVal) {
    const span = maxVal - minVal;
    const raw = (val - minVal) % span;
    return minVal + (raw < 0 ? raw + span : raw);
  }

  const ChongqingEffects = {
    // 1. Hongyadong Golden Glow, Raffles Skybridge Shimmer & Two-River Reflections
    _renderHongyadongAndRivers(ctx, elapsed) {
      // A. Warm shimmering golden Diaojiaolou glow across Hongyadong's 11 tiers
      for (let i = 0; i < HONGYA_TIER_Y.length; i++) {
        const tx = HONGYA_TIER_X[i];
        const ty = HONGYA_TIER_Y[i];
        const tw = HONGYA_TIER_W[i];
        const shimmer = 0.16 + 0.08 * Math.sin(elapsed * 3.4 + i * 0.85);
        ctx.globalAlpha = shimmer;
        ctx.fillStyle = (i % 3 === 0) ? '#ffe07d' : '#ffab40';
        ctx.fillRect(tx, ty, tw, 3);

        // Twinkling red-amber lantern bead gliding across tier eaves
        const lanternTick = (Math.floor(elapsed * 3.2 + i) % 3);
        const lx = tx + 6 + lanternTick * Math.floor((tw - 14) * 0.45);
        ctx.globalAlpha = 0.78;
        ctx.fillStyle = '#fff5cc';
        ctx.fillRect(lx, ty + 2, 2, 1);
      }

      // B. Shimmering golden-amber Hongyadong reflection on emerald Jialing River (y = 296..384)
      const hcx = 658;
      for (let r = 0; r < HONGYA_REFL_Y.length; r++) {
        const ry = HONGYA_REFL_Y[r];
        const rw = HONGYA_REFL_W[r];
        const rippleShift = Math.round(Math.sin(elapsed * 2.9 + r * 0.55) * 2.2);
        const alphaPulse = 0.22 - r * 0.011 + 0.05 * Math.sin(elapsed * 3.6 + r * 0.6);

        ctx.globalAlpha = Math.max(0.05, alphaPulse);
        ctx.fillStyle = (r & 1) === 0 ? '#ffca5c' : '#ff9442';
        ctx.fillRect(hcx - (rw >> 1) + rippleShift, ry, rw, 2);

        if (r < 9) {
          ctx.globalAlpha = Math.max(0.06, alphaPulse * 0.85);
          ctx.fillStyle = '#fff0b3';
          ctx.fillRect(hcx - (rw >> 2) - rippleShift, ry + 1, rw >> 1, 1);
        }
      }

      // C. Raffles City Crystal Skybridge animated light sweep (x = 958..1156, y = 104..118)
      const skyT = (elapsed * 0.22) % 1;
      const sweepX = Math.round(962 + skyT * 184);
      const lift = Math.round(Math.sin(skyT * Math.PI) * 3);
      ctx.globalAlpha = 0.52;
      ctx.fillStyle = '#9ef5fa';
      ctx.fillRect(sweepX - 8, 108 - lift, 18, 4);
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(sweepX - 3, 110 - lift, 8, 3);

      // D. Raffles City & Two-River Color Confluence reflection ripples (y = 308..392)
      for (let ry = 308; ry <= 386; ry += 6) {
        const u = (ry - 308) / 78;
        const shift = Math.round(Math.sin(elapsed * 2.6 + ry * 0.22) * 2);
        const halfW = Math.round(86 - u * 44);
        ctx.globalAlpha = 0.20 - u * 0.08;
        ctx.fillStyle = ((ry >> 1) & 1) === 0 ? '#f5e2ba' : '#8ad9e0';
        ctx.fillRect(1058 - halfW + shift, ry, halfW * 2, 2);

        // Two-River color confluence ripple glints along Chaotianmen diagonal seam
        const seamX = Math.round(946 + u * 54 + Math.sin(elapsed * 2.4 + ry * 0.18) * 3);
        ctx.globalAlpha = 0.26;
        ctx.fillStyle = '#ffe094';
        ctx.fillRect(seamX - 6, ry + 2, 10, 1);
      }
      ctx.globalAlpha = 1;
    },

    // 2. Liziba Monorail-Through-Building (x = 16..268, y = 220 + front facade wall occlusion)
    _renderLizibaMonorail(ctx, elapsed, sprAtlas, mu) {
      const worldSprites = sprAtlas && sprAtlas.worldSprites;
      const monorail = worldSprites ? worldSprites.lizibaMonorailCar : null;
      if (!monorail || monorail.width <= 0 || monorail.height <= 0) return;

      const lerpFn = (mu && typeof mu.lerp === 'function') ? mu.lerp : MathUtils.lerp;
      // Smooth continuous back-and-forth transit across elevated viaduct x = 16..268
      const cycle = 0.5 - 0.5 * Math.cos(elapsed * 0.55);
      const mx = Math.round(lerpFn(18, 210, cycle));
      const my = 213; // 56x14 sprite centered at y = 220, bogies riding y = 226 rail

      // Clip monorail strictly to viaduct span x = 16..268
      ctx.save();
      ctx.beginPath();
      ctx.rect(16, 198, 252, 40);
      ctx.clip();
      ctx.drawImage(monorail, mx, my);
      ctx.restore();

      // Overdraw the front facade framing walls & concrete piers of Liziba Tower (x = 114..166)
      // so the monorail physically enters & exits right through floors 6-8!
      const tx = 114;
      const tw = 52;
      const portalTop = 214;
      const portalBot = 234;
      const out = '#171110';

      // Left outer front concrete framing wall/column (x = 114..121)
      ctx.fillStyle = out;
      ctx.fillRect(tx - 1, portalTop - 1, 8, portalBot - portalTop + 2);
      ctx.fillStyle = '#d9cab6';
      ctx.fillRect(tx, portalTop - 1, 6, portalBot - portalTop + 2);
      ctx.fillStyle = '#f0e2cc';
      ctx.fillRect(tx, portalTop - 1, 1, portalBot - portalTop + 2);

      // Middle residential facade framing pier wall (x = 134..147) clipping center of train
      ctx.fillStyle = out;
      ctx.fillRect(133, portalTop, 14, portalBot - portalTop + 1);
      ctx.fillStyle = '#cfc0ab';
      ctx.fillRect(134, portalTop, 12, portalBot - portalTop);
      ctx.fillStyle = '#e6d8c3';
      ctx.fillRect(134, portalTop, 1, portalBot - portalTop);
      ctx.fillStyle = '#736257';
      ctx.fillRect(134, 223, 12, 1);
      // Warm station observation window on central tower wall
      ctx.fillStyle = '#241c1a';
      ctx.fillRect(137, 216, 6, 5);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(138, 217, 4, 3);

      // Right outer shaded 3/4 tower wall/column (x = 159..166)
      ctx.fillStyle = out;
      ctx.fillRect(tx + tw - 7, portalTop - 1, 8, portalBot - portalTop + 2);
      ctx.fillStyle = '#78695e';
      ctx.fillRect(tx + tw - 6, portalTop - 1, 6, portalBot - portalTop + 2);

      // Upper portal concrete arch lintel beam (x = 113..167, y = 210..215)
      ctx.fillStyle = out;
      ctx.fillRect(tx - 1, 210, tw + 2, 5);
      ctx.fillStyle = '#e0d1bc';
      ctx.fillRect(tx, 211, 38, 3);
      ctx.fillStyle = '#8f7e72';
      ctx.fillRect(tx + 38, 211, tw - 38, 3);

      // Lower 6th-floor sill ledge (y = 231..235)
      ctx.fillStyle = out;
      ctx.fillRect(tx - 1, 231, tw + 2, 4);
      ctx.fillStyle = '#bfb09c';
      ctx.fillRect(tx, 232, 38, 2);
      ctx.fillStyle = '#75665c';
      ctx.fillRect(tx + 38, 232, tw - 38, 2);
    },

    // 3. Yangtze River Cableway Counter-Gliding Cabins ((348, 268) <-> (288, 424))
    _renderYangtzeCableway(ctx, elapsed, sprAtlas, mu) {
      const worldSprites = sprAtlas && sprAtlas.worldSprites;
      const cabin = worldSprites ? worldSprites.yangtzeCableCar : null;
      if (!cabin || cabin.width <= 0 || cabin.height <= 0) return;

      const lerpFn = (mu && typeof mu.lerp === 'function') ? mu.lerp : MathUtils.lerp;
      const t1 = 0.5 - 0.5 * Math.cos(elapsed * 0.28 + 0.65);
      const t2 = 1 - t1;

      const x1 = Math.round(lerpFn(348, 288, t1));
      const y1 = Math.round(lerpFn(268, 424, t1));
      const x2 = Math.round(lerpFn(348, 288, t2));
      const y2 = Math.round(lerpFn(268, 424, t2));

      // Draw north/far cabin first, then south/near cabin
      if (y1 <= y2) {
        ctx.drawImage(cabin, x1 - 17, y1 - 1);
        ctx.drawImage(cabin, x2 - 17, y2 - 1);
      } else {
        ctx.drawImage(cabin, x2 - 17, y2 - 1);
        ctx.drawImage(cabin, x1 - 17, y1 - 1);
      }
    },

    // 4. Two-Rivers Night Cruise Ship (gliding cleanly past Hongyadong & under Qiansimen Bridge)
    _renderTwoRiversCruise(ctx, elapsed, sprAtlas) {
      const worldSprites = sprAtlas && sprAtlas.worldSprites;
      const ship = worldSprites ? worldSprites.twoRiversCruiseShip : null;
      if (!ship || ship.width <= 0 || ship.height <= 0) return;

      const fx = Math.round(wrapCoord(540 - elapsed * 16, -86, 1344));
      const bob = Math.round(Math.sin(elapsed * 1.6) * 0.6);
      const fy = 318 + bob;

      // Warm golden-coral water reflection shimmer beneath cruise hull
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = '#ffe294';
      ctx.fillRect(fx + 10, 346, 56, 2);
      ctx.globalAlpha = 0.22;
      ctx.fillStyle = '#ff7b5c';
      ctx.fillRect(fx + 16, 349, 44, 1);

      // Foamy stern wake & bow ripple
      const wakeFlick = Math.floor(elapsed * 6) & 1;
      ctx.globalAlpha = 0.56;
      ctx.fillStyle = '#eefcfa';
      ctx.fillRect(fx + 75, 342, 14 + wakeFlick * 3, 1);
      ctx.fillRect(fx + 79, 344, 18, 1);
      ctx.globalAlpha = 0.34;
      ctx.fillRect(fx + 90, 346, 15, 1);
      ctx.fillRect(fx - 4 - wakeFlick, 343, 6, 1);
      ctx.globalAlpha = 1;

      ctx.drawImage(ship, fx, fy);

      // Occlude Qiansimen Bridge deck & pylon piers over the cruise ship when passing x=804..856
      if (fx < 868 && fx + 78 > 802) {
        const out = '#171110';
        // Bridge deck segment from y = 314 (x~822) to y = 352 (x~835)
        ctx.strokeStyle = out;
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.moveTo(822, 314);
        ctx.lineTo(835, 352);
        ctx.stroke();

        ctx.strokeStyle = '#3d373b';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(822, 314);
        ctx.lineTo(835, 352);
        ctx.stroke();

        ctx.strokeStyle = '#f0dec4';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(816, 314);
        ctx.lineTo(829, 352);
        ctx.stroke();

        ctx.strokeStyle = '#948272';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(828, 314);
        ctx.lineTo(841, 352);
        ctx.stroke();

        // Main Shuttle Pylon Pile-Cap Pier at (834, 348) & lower pylon legs (y=314..348)
        ctx.fillStyle = out;
        ctx.fillRect(820, 314, 4, 34);
        ctx.fillRect(844, 314, 4, 34);
        ctx.fillStyle = '#f2e6d4';
        ctx.fillRect(821, 314, 2, 34);
        ctx.fillStyle = '#96877a';
        ctx.fillRect(845, 314, 2, 34);

        ctx.fillStyle = out;
        ctx.fillRect(817, 346, 34, 11);
        ctx.fillStyle = '#b5a694';
        ctx.fillRect(818, 347, 16, 9);
        ctx.fillStyle = '#736559';
        ctx.fillRect(834, 347, 16, 9);
        ctx.fillStyle = '#f2e4ce';
        ctx.fillRect(818, 347, 32, 2);
      }
    },

    // 5. Jiangbei Airport Climbing Commercial Airliner (x = 580 -> 1290, clear of WFC & Raffles spires)
    _renderJiangbeiAirliner(ctx, elapsed) {
      const ek = PixelCity.EffectsKit;
      if (!ek || typeof ek.drawDetailedAirliner !== 'function') return;

      const p = (elapsed * 0.0625 + 0.10) % 1;
      if (p >= 0.84) return;

      const u = p / 0.84;
      const jx = 580 + u * 710;
      const jy = 126 - u * 104;
      const rx = Math.round(jx);
      const ry = Math.round(jy);

      // Fading dual-engine contrail behind climbing jet
      ctx.fillStyle = '#fff5e2';
      ctx.globalAlpha = 0.44;
      ctx.fillRect(rx - 30, ry + 3, 18, 1);
      ctx.fillRect(rx - 26, ry + 5, 14, 1);
      ctx.globalAlpha = 0.24;
      ctx.fillRect(rx - 52, ry + 7, 22, 1);
      ctx.fillRect(rx - 44, ry + 9, 16, 1);
      ctx.globalAlpha = 0.12;
      ctx.fillRect(rx - 72, ry + 11, 20, 1);
      ctx.globalAlpha = 1;

      const gearDown = u < 0.12;
      const strobeOn = Math.sin(elapsed * 8.0) > 0.15;
      const showHeadlight = u < 0.50;
      ek.drawDetailedAirliner(ctx, rx, ry, 1, -0.15, '#d93d2e', '#f59e0b', gearDown, strobeOn, showHeadlight);
    },

    // 6. Sichuan Opera Stage Lanterns, Silk Ribbons & Warm Footlights (214..290, 482..534)
    _renderOperaStageLive(ctx, elapsed) {
      // Swaying crimson-gold Sichuan Opera lanterns suspended beneath teahouse eaves
      for (let i = 0; i < OPERA_LANTERN_X.length; i++) {
        const sway = Math.round(Math.sin(elapsed * 2.2 + i * 1.15) * 1);
        const lx = OPERA_LANTERN_X[i] + sway;
        const ly = OPERA_LANTERN_Y[i];

        ctx.globalAlpha = 0.28;
        ctx.fillStyle = '#ffa852';
        ctx.fillRect(lx - 2, ly - 1, 7, 8);
        ctx.globalAlpha = 1;

        ctx.fillStyle = '#171110';
        ctx.fillRect(lx - 1, ly, 5, 6);
        ctx.fillStyle = '#d43328';
        ctx.fillRect(lx, ly + 1, 3, 4);
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(lx + 1, ly + 2, 1, 2);
        ctx.fillStyle = '#f5c84c';
        ctx.fillRect(lx + 1, ly + 6, 1, 2);
      }

      // Fluttering crimson & amber silk stage streamers along teahouse pillars
      for (let s = 0; s < 5; s++) {
        const waveL = Math.round(Math.sin(elapsed * 4.4 + s * 0.9) * 1.5);
        const waveR = Math.round(Math.cos(elapsed * 4.2 + s * 0.9) * 1.5);
        ctx.fillStyle = (s & 1) === 0 ? '#d93328' : '#ffaa47';
        ctx.fillRect(218 + waveL, 502 + s * 3, 2, 3);
        ctx.fillRect(284 + waveR, 502 + s * 3, 2, 3);
      }

      // Flowing Bian Lian silk cape & water-sleeve ribbons fluttering across stage mouth
      for (let seg = 0; seg < 4; seg++) {
        const rxL = 236 - seg * 2 + Math.round(Math.sin(elapsed * 4.8 + seg * 0.8) * 1);
        const rxR = 264 + seg * 2 + Math.round(Math.cos(elapsed * 4.8 + seg * 0.8) * 1);
        const ry = 513 + seg;
        ctx.fillStyle = seg === 3 ? '#f5c84c' : '#e63d30';
        ctx.fillRect(rxL, ry, 2, 2);
        ctx.fillRect(rxR, ry, 2, 2);
      }

      // Warm pulsing stage footlight glows along front podium edge (y = 524..528)
      const footAlpha = 0.22 + 0.08 * Math.sin(elapsed * 3.6);
      for (let i = 0; i < OPERA_FOOTLIGHT_X.length; i++) {
        ColorUtils.fillRectAlpha(ctx, OPERA_FOOTLIGHT_X[i] - 3, 523, 8, 5, '#ffe08f', footAlpha);
      }
      ctx.globalAlpha = 1;
    },

    // 7. Nine-Grid Hotpot ((932,520), (1052,622)) & Xiaomian (146,616) Rising Chili Steam & Glow
    _renderChiliSteamAndGlow(ctx, elapsed) {
      const flick = Math.floor(elapsed * 10) & 1;

      // Sizzling crimson-orange chili broth & charcoal ember glow pulses
      const glowA = 0.24 + 0.08 * Math.sin(elapsed * 4.8);
      ColorUtils.fillRectAlpha(ctx, 924, 514, 16, 10, '#ff6838', glowA);
      ColorUtils.fillRectAlpha(ctx, 1042, 616, 20, 12, '#ff6838', glowA);
      ColorUtils.fillRectAlpha(ctx, 138, 612, 16, 10, '#ffa047', glowA);

      // Bubbling spicy broth & ember core specks
      ctx.fillStyle = '#ff7033';
      ctx.globalAlpha = 0.78;
      ctx.fillRect(930, 518 - flick, 5, 2 + flick);
      ctx.fillRect(1049, 623 - flick, 7, 2 + flick);
      ctx.fillRect(144, 617 - flick, 5, 2);
      ctx.fillStyle = '#ffe58f';
      ctx.globalAlpha = 0.90;
      ctx.fillRect(931, 518, 2, 1);
      ctx.fillRect(1051, 623, 3, 1);
      ctx.fillRect(145, 617, 2, 1);

      // Rising chili-aroma pixel steam wisps
      for (let k = 0; k < STEAM_X.length; k++) {
        const bx = STEAM_X[k];
        const by = STEAM_Y[k];
        const spd = STEAM_SPD[k];
        for (let s = 0; s < 4; s++) {
          const p = (elapsed * spd + s * 0.25) % 1;
          const sx = Math.round(bx + Math.sin(elapsed * 2.9 + s * 1.6 + k) * 2.2);
          const sy = Math.round(by - p * 18);
          const fade = p < 0.2 ? p * 3.0 : (1 - p);
          ctx.globalAlpha = fade * 0.62;
          ctx.fillStyle = ((s + k) & 1) === 0 ? '#fff7eb' : '#ffd8b8';
          ctx.fillRect(sx, sy, (s & 1) === 0 ? 3 : 2, 2);
        }
      }
      ctx.globalAlpha = 1;
    },

    // 8. Warm Storefront & Shibati Night-Market Light Spills
    _renderWarmStorefrontSpills(ctx, elapsed) {
      const flickA = 0.12 + 0.03 * Math.sin(elapsed * 3.2);
      const flickB = 0.12 + 0.03 * Math.cos(elapsed * 2.9);

      // Ciqikou Gate, Xiaomian Stall & Chuan Opera Teahouse
      ColorUtils.fillRectAlpha(ctx, 74, 522, 34, 7, '#ffcb70', flickA);
      ColorUtils.fillRectAlpha(ctx, 224, 532, 56, 8, '#ffcf78', flickB);
      ColorUtils.fillRectAlpha(ctx, 124, 642, 44, 8, '#ffd885', flickA);

      // Jiefangbei Monument clock-dial glow, Kiosk & Bayi Snack Pavilion
      ColorUtils.fillRectAlpha(ctx, 612, 444, 12, 12, '#ffe08f', 0.14 + 0.04 * Math.sin(elapsed * 3.1));
      ColorUtils.fillRectAlpha(ctx, 506, 514, 40, 7, '#ffe08f', flickB);
      ColorUtils.fillRectAlpha(ctx, 582, 646, 56, 8, '#ffcf70', flickA);

      // Shibati Hotpot Pavilion, 24H Convenience Store & Wanzhou Grilled Fish
      ColorUtils.fillRectAlpha(ctx, 902, 534, 64, 9, '#ff9e52', flickA);
      ColorUtils.fillRectAlpha(ctx, 1184, 526, 34, 8, '#fff0b8', 0.14 + 0.025 * Math.sin(elapsed * 3.5));
      ColorUtils.fillRectAlpha(ctx, 1028, 642, 50, 8, '#ffab5c', flickB);

      // Soft stepped amber cauldron glows centered on the 4 Nine-Grid hotpot tables (y = 689)
      ColorUtils.fillRectAlpha(ctx, 908, 685, 20, 7, '#ff8a47', flickA * 0.75);
      ColorUtils.fillRectAlpha(ctx, 912, 686, 12, 5, '#ffd078', flickA);
      ColorUtils.fillRectAlpha(ctx, 988, 685, 20, 7, '#ff8a47', flickB * 0.75);
      ColorUtils.fillRectAlpha(ctx, 992, 686, 12, 5, '#ffd078', flickB);
      ColorUtils.fillRectAlpha(ctx, 1096, 685, 20, 7, '#ff8a47', flickA * 0.75);
      ColorUtils.fillRectAlpha(ctx, 1100, 686, 12, 5, '#ffd078', flickA);
      ColorUtils.fillRectAlpha(ctx, 1180, 685, 20, 7, '#ff8a47', flickB * 0.75);
      ColorUtils.fillRectAlpha(ctx, 1184, 686, 12, 5, '#ffd078', flickB);
    },

    // 9. 3 Animated Mountain-City Cats (cfg.cats)
    _renderMountainCats(ctx, elapsed, cfg) {
      const cats = cfg && cfg.cats;
      if (!cats || cats.length === 0) return;

      const out = (cfg.palette && cfg.palette.outline) ? cfg.palette.outline : '#171110';
      const tailPhase = Math.floor(elapsed * 2.8);
      const blinkPhase = Math.floor(elapsed * 2.0);

      for (let i = 0; i < cats.length; i++) {
        const c = cats[i];
        const cx = Math.round(c.x);
        const cy = Math.round(c.y);
        const wag = (tailPhase + i) & 1;
        const blinking = ((blinkPhase + i * 3) % 11) === 0;

        // Ground contact shadow
        ctx.globalAlpha = 0.26;
        ctx.fillStyle = out;
        ctx.fillRect(cx - 1, cy + 5, 10, 2);
        ctx.globalAlpha = 1;

        // Dark 1px silhouette outline
        ctx.fillStyle = out;
        ctx.fillRect(cx - 1, cy - 1, 9, 7);
        ctx.fillRect(cx - 1, cy - 3, 3, 2);
        ctx.fillRect(cx + 3, cy - 3, 3, 2);

        // Coat & ears
        ctx.fillStyle = c.col;
        ctx.fillRect(cx, cy, 7, 5);
        ctx.fillRect(cx, cy - 2, 2, 2);
        ctx.fillRect(cx + 3, cy - 2, 2, 2);

        // Inner ear & tabby stripes
        ctx.fillStyle = '#f0a3a8';
        ctx.fillRect(cx + 1, cy - 2, 1, 1);
        ctx.fillStyle = c.stripe;
        ctx.fillRect(cx + 4, cy + 1, 2, 2);
        ctx.fillRect(cx + 2, cy, 1, 1);

        // Expressive eyes
        ctx.fillStyle = blinking ? c.stripe : '#ffe08f';
        ctx.fillRect(cx + 1, cy + 1, 1, 1);
        ctx.fillRect(cx + 3, cy + 1, 1, 1);

        // Wagging curved tail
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
    ChongqingEffects._renderHongyadongAndRivers(ctx, elapsed);
    ChongqingEffects._renderLizibaMonorail(ctx, elapsed, sprAtlas, mu);
    ChongqingEffects._renderTwoRiversCruise(ctx, elapsed, sprAtlas);
    ChongqingEffects._renderYangtzeCableway(ctx, elapsed, sprAtlas, mu);
    ChongqingEffects._renderJiangbeiAirliner(ctx, elapsed);
    ctx.globalAlpha = 1;
  };

  world.renderAboveEntities = function (ctx, elapsed, cfg, mu, isCustomMap) {
    if (!isCustomMap) {
      ChongqingEffects._renderOperaStageLive(ctx, elapsed);
      ChongqingEffects._renderChiliSteamAndGlow(ctx, elapsed);
      ChongqingEffects._renderWarmStorefrontSpills(ctx, elapsed);
      ChongqingEffects._renderMountainCats(ctx, elapsed, cfg);
    }
    ctx.globalAlpha = 1;
  };
})(window);
