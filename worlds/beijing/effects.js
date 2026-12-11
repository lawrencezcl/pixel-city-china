/* ==========================================================================
   World Pack: Beijing — effects.js (Strict Zero-GC, Custom Signatures)
   - Zero dynamic rgba or hsla strings, zero per-frame array/object/closure allocations
   - All offscreen sprite draws guarded by (sprite && sprite.width > 0 && sprite.height > 0)
   - Behind Entities:
     1. Great Wall Watchtower #2 Beacon Fire & Rising Smoke at (182, 108)
     2. China Zun & CCTV Loop LED Sweeps + Golden Moat / Shichahai Reflections
     3. Gliding Houhai Pleasure Boat & Imperial Dragon Barge with Water Wakes
     4. Beijing Capital Airport Climbing Commercial Jet (EffectsKit.drawDetailedAirliner)
   - Above Entities:
     1. Peking Opera Pavilion Swaying Crimson Lanterns, Silk Ribbons & Footlights
     2. Copper-Pot Hotpot (1018, 610), Roast Duck Oven (278, 486), Tea & Noodle Steam
     3. Gui Street Red Lantern Shimmer & Warm Storefront Light Spills
     4. 3 Animated Palace / Hutong Cats (cfg.cats)
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.Worlds || !PixelCity.Worlds.beijing) return;
  const ColorUtils = PixelCity.ColorUtils;
  const world = PixelCity.Worlds.beijing;

  // --------------------------------------------------------------------------
  // Hoisted Module-Scope Constants (STRICT ZERO-GC in render loops!)
  // --------------------------------------------------------------------------

  // Peking Opera Pavilion hanging crimson lanterns & footlights (prop at 656, 586, 68x62)
  const OPERA_LANTERN_X = [664, 678, 702, 716];
  const OPERA_LANTERN_Y = [611, 612, 612, 611];
  const OPERA_FOOTLIGHT_X = [666, 677, 689, 701, 712];

  // Steam vent coordinates: Copper Hotpot (1018,610), Duck Oven (278,486), Tea (140,622), Zhajiang (1139,618)
  const STEAM_X = [1018, 1021, 278, 281, 140, 1139];
  const STEAM_Y = [610,  612,  486, 488, 622, 618];
  const STEAM_SPD = [0.76, 0.66, 0.56, 0.48, 0.52, 0.70];
  const STEAM_H = [20, 18, 22, 18, 15, 18];

  // Gui Street overhead red festival lantern row (y: 594..602)
  const GUI_LANTERN_X = [858, 882, 906, 930, 954, 996, 1040, 1084, 1126, 1168, 1212];

  function chinaZunHalfWidth(y) {
    // Matches concave zun silhouette: topY=56 (hw~16), narrow waist y~156 (hw~10), baseY=256 (hw~20)
    if (y <= 156) {
      const u = (156 - y) / 100;
      return 10 + Math.round(u * u * 6);
    }
    const u = (y - 156) / 100;
    return 10 + Math.round(u * u * 10);
  }

  const BeijingEffects = {
    // 1. Great Wall Watchtower #2 Beacon Fire & Rising Smoke at (182, 108)
    _renderGreatWallBeacon(ctx, elapsed) {
      const bx = 182;
      const by = 108;
      const flick = Math.floor(elapsed * 9) & 1;
      const sway = Math.round(Math.sin(elapsed * 5.5) * 1);
      const glowAlpha = 0.24 + 0.10 * Math.sin(elapsed * 6.2);

      // Warm dusk beacon glow around watchtower brazier
      ColorUtils.fillRectAlpha(ctx, bx - 7, by - 7, 15, 11, '#ff9c38', glowAlpha);

      // Flickering 2-tier pixel signal fire
      ctx.fillStyle = '#d94826';
      ctx.fillRect(bx - 3, by - 4 - flick, 6, 4 + flick);
      ctx.fillStyle = '#ff9c38';
      ctx.fillRect(bx - 2 + sway, by - 5 - flick, 4, 4);
      ctx.fillStyle = '#ffe680';
      ctx.fillRect(bx - 1, by - 3 - flick, 2, 3);
      ctx.fillStyle = '#fff9d6';
      ctx.fillRect(bx, by - 2, 1, 2);

      // Rising Wolf-Smoke signal plume drifting gently right in autumn breeze
      for (let s = 0; s < 6; s++) {
        const p = (elapsed * 0.36 + s * 0.166) % 1;
        const sx = Math.round(bx + p * 12 + Math.sin(elapsed * 2.2 + s * 1.4) * 2.2);
        const sy = Math.round(by - 6 - p * 26);
        const fade = p < 0.18 ? p * 3.2 : (1 - p);
        ctx.globalAlpha = fade * 0.56;
        ctx.fillStyle = (s & 1) === 0 ? '#cfc4ba' : '#a69890';
        ctx.fillRect(sx, sy, p > 0.45 ? 4 : 3, 2);
      }
      ctx.globalAlpha = 1;
    },

    // 2. China Zun & CCTV Loop LED Sweeps + Shichahai / Golden Moat Reflections
    _renderCBDAndMoatReflections(ctx, elapsed) {
      const lutMain = ColorUtils && ColorUtils.HUE_LUT_64;
      const lutBright = ColorUtils && ColorUtils.HUE_LUT_BRIGHT_64;
      const scrollIdx = Math.floor(elapsed * 6.5);

      // A. China Zun (cx = 1017, topY = 56, baseY = 256) sweeping imperial gold-crimson-cyan LED ribbons
      const zunCx = 1017;
      const waveY = 252 - ((elapsed * 52) % 192);
      for (let fy = 62; fy <= 250; fy += 8) {
        const hw = chinaZunHalfWidth(fy);
        const isPulse = Math.abs(fy - waveY) < 22;
        const hue = (scrollIdx + ((256 - fy) >> 2)) & 63;
        ctx.globalAlpha = isPulse ? 0.56 : 0.24;
        ctx.fillStyle = lutBright ? lutBright[hue] : '#ffe08f';
        ctx.fillRect(zunCx - hw + 2, fy, Math.max(4, hw * 2 - 4), isPulse ? 3 : 2);

        // Helical corner accent node tracing concave tower rib
        const nodeX = Math.round(Math.sin(fy * 0.06 - elapsed * 2.4) * (hw - 2));
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = '#fff5d6';
        ctx.fillRect(zunCx + nodeX, fy, 2, 2);
      }
      // China Zun crown ring shimmer
      ctx.globalAlpha = 0.42 + 0.16 * Math.sin(elapsed * 3.6);
      ctx.fillStyle = '#ffd970';
      ctx.fillRect(1002, 58, 30, 3);

      // B. CCTV Headquarters Loop (x: 1072..1156, cx = 1114, topY = 128, baseY = 258) animated loop runner
      const cctvLoopT = (elapsed * 0.35) % 1;
      let lx = 1084;
      let ly = 134;
      if (cctvLoopT < 0.25) {
        const u = cctvLoopT / 0.25;
        lx = Math.round(1082 + u * 62);
        ly = 132;
      } else if (cctvLoopT < 0.5) {
        const u = (cctvLoopT - 0.25) / 0.25;
        lx = 1144;
        ly = Math.round(132 + u * 118);
      } else if (cctvLoopT < 0.75) {
        const u = (cctvLoopT - 0.5) / 0.25;
        lx = Math.round(1144 - u * 62);
        ly = 250;
      } else {
        const u = (cctvLoopT - 0.75) / 0.25;
        lx = 1082;
        ly = Math.round(250 - u * 118);
      }
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = '#ffd25c';
      ctx.fillRect(lx - 3, ly - 2, 7, 5);
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(lx - 1, ly - 1, 3, 2);

      // C. Golden Moat & Shichahai Animated Water Reflections (y: 304..384)
      // China Zun golden-prism moat reflection (cx = 1017)
      for (let ry = 304; ry <= 382; ry += 5) {
        const dist = (ry - 304) / 78;
        const shift = Math.round(Math.sin(elapsed * 3.0 + ry * 0.25) * 2);
        const halfW = Math.max(6, Math.round(16 - dist * 6));
        const hue = (scrollIdx + (ry >> 2)) & 63;
        ctx.globalAlpha = 0.24 + 0.08 * Math.sin(elapsed * 3.8 + ry * 0.2);
        ctx.fillStyle = lutMain ? lutMain[hue] : '#ffe08f';
        ctx.fillRect(zunCx - halfW + shift, ry, halfW * 2, 2);
      }

      // CCTV Loop reflection (cx = 1114)
      for (let ry = 306; ry <= 362; ry += 5) {
        const shift = Math.round(Math.cos(elapsed * 2.8 + ry * 0.3) * 2);
        ctx.globalAlpha = 0.22 + 0.07 * Math.sin(elapsed * 3.2 + ry * 0.25);
        ctx.fillStyle = '#ffd25c';
        ctx.fillRect(1094 + shift, ry, 10, 2);
        ctx.fillRect(1124 + shift, ry, 10, 2);
      }

      // Tiananmen / Forbidden City crimson-gold moat shimmer (cx = 468, y: 318..354)
      for (let ry = 318; ry <= 354; ry += 6) {
        const shift = Math.round(Math.sin(elapsed * 2.4 + ry * 0.22) * 2);
        ctx.globalAlpha = 0.20 + 0.06 * Math.sin(elapsed * 3.0 + ry);
        ctx.fillStyle = '#e8b84b';
        ctx.fillRect(436 + shift, ry, 64, 2);
      }

      // Temple of Heaven cobalt-gold water shimmer (cx = 842, y: 304..346)
      for (let ry = 304; ry <= 346; ry += 6) {
        const shift = Math.round(Math.cos(elapsed * 2.6 + ry * 0.24) * 2);
        ctx.globalAlpha = 0.22 + 0.06 * Math.sin(elapsed * 3.2 + ry);
        ctx.fillStyle = (ry & 1) === 0 ? '#5c9be0' : '#ffe08f';
        ctx.fillRect(828 + shift, ry, 28, 2);
      }
      ctx.globalAlpha = 1;
    },

    // 3. Gliding Houhai Pleasure Boat & Imperial Dragon Barge inside Central-East Shichahai Basin (532..940)
    _renderShichahaiBoats(ctx, elapsed, sprAtlas) {
      const worldSprites = sprAtlas && sprAtlas.worldSprites;
      if (!worldSprites) return;

      // A. Houhai Pleasure Boat (64x24, smooth ping-pong cruise across open basin x: 532..874, y = 338)
      const boat = worldSprites.houhaiPleasureBoat;
      if (boat && boat.width > 0 && boat.height > 0) {
        const rawT = (elapsed * 0.042 + 0.12) % 2;
        const movingRight = rawT < 1;
        const pingT = movingRight ? rawT : (2 - rawT);
        const bx = Math.round(532 + pingT * 342);
        const bob = Math.round(Math.sin(elapsed * 1.7) * 0.6);
        const by = 320 + bob; // waterline aligns at y ~ 340..344

        // Warm golden hull & lantern reflection beneath boat
        ctx.globalAlpha = 0.26;
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(bx + 12, 344, 40, 2);
        ctx.globalAlpha = 0.22;
        ctx.fillStyle = '#d9483b';
        ctx.fillRect(bx + 8, 346, 48, 1);

        // Bow ripple & trailing stern wake matching travel direction
        const flick = Math.floor(elapsed * 6) & 1;
        ctx.globalAlpha = 0.56;
        ctx.fillStyle = '#eefcfa';
        if (movingRight) {
          ctx.fillRect(bx - 14 - flick * 2, 341, 13, 1);
          ctx.fillRect(bx - 18, 343, 16, 1);
          ctx.fillRect(bx + 61 + flick, 341, 5, 1);
        } else {
          ctx.fillRect(bx + 65, 341, 13 + flick * 2, 1);
          ctx.fillRect(bx + 67, 343, 16, 1);
          ctx.fillRect(bx - 4 - flick, 341, 5, 1);
        }
        ctx.globalAlpha = 1;

        if (movingRight) {
          ctx.drawImage(boat, bx, by);
        } else {
          ctx.save();
          ctx.translate(bx + 64, by);
          ctx.scale(-1, 1);
          ctx.drawImage(boat, 0, 0);
          ctx.restore();
        }
      }

      // B. Imperial Dragon Barge (68x24, smooth ping-pong cruise across open basin x: 532..870, y = 370)
      const barge = worldSprites.imperialDragonBarge;
      if (barge && barge.width > 0 && barge.height > 0) {
        const rawD = (elapsed * 0.048 + 1.15) % 2;
        const movingLeft = rawD < 1;
        const pingD = movingLeft ? (1 - rawD) : (rawD - 1);
        const dx = Math.round(532 + pingD * 338);
        const bob = Math.round(Math.sin(elapsed * 2.1 + 1.1) * 0.6);
        const dy = 352 + bob;

        // Golden imperial canopy shimmer & crimson hull reflection
        ctx.globalAlpha = 0.28;
        ctx.fillStyle = '#ffd970';
        ctx.fillRect(dx + 14, 376, 40, 2);
        ctx.globalAlpha = 0.20;
        ctx.fillStyle = '#d9483b';
        ctx.fillRect(dx + 10, 379, 46, 1);

        // Trailing V-wake & bow foam matching travel direction
        const wakeFlick = Math.floor(elapsed * 6) & 1;
        ctx.globalAlpha = 0.58;
        ctx.fillStyle = '#eefcfa';
        if (movingLeft) {
          ctx.fillRect(dx + 66, 373, 14 + wakeFlick * 3, 1);
          ctx.fillRect(dx + 70, 375, 18, 1);
          ctx.fillRect(dx - 5 - wakeFlick, 374, 6, 1);
        } else {
          ctx.fillRect(dx - 16 - wakeFlick * 2, 373, 14, 1);
          ctx.fillRect(dx - 20, 375, 18, 1);
          ctx.fillRect(dx + 66 + wakeFlick, 374, 6, 1);
        }
        ctx.globalAlpha = 1;

        if (movingLeft) {
          ctx.drawImage(barge, dx, dy);
        } else {
          ctx.save();
          ctx.translate(dx + 68, dy);
          ctx.scale(-1, 1);
          ctx.drawImage(barge, 0, 0);
          ctx.restore();
        }
      }
    },

    // 4. Beijing Capital Airport Climbing Commercial Jet (x = 760 -> 1290, climbing cleanly above CBD towers)
    _renderCapitalAirliner(ctx, elapsed) {
      const ek = PixelCity.EffectsKit;
      if (!ek || typeof ek.drawDetailedAirliner !== 'function') return;

      const p = (elapsed * 0.0625 + 0.14) % 1;
      if (p >= 0.82) return;

      const u = p / 0.82;
      const jx = 760 + u * 530;
      const jy = 66 - u * 44;
      const rx = Math.round(jx);
      const ry = Math.round(jy);

      // Fading dual-engine contrail ribbons behind climbing jet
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
      const showHeadlight = u < 0.48;
      // Crimson-and-gold Capital hub livery
      ek.drawDetailedAirliner(ctx, rx, ry, 1, -0.16, '#c93c30', '#e8b84b', gearDown, strobeOn, showHeadlight);
    },

    // 5. Peking Opera Pavilion Swaying Crimson Lanterns, Silk Ribbons & Stage Footlights
    _renderPekingOperaLive(ctx, elapsed) {
      // 4 swaying red palace lanterns under pavilion eaves (x: 656..724, y: 586..648)
      for (let i = 0; i < OPERA_LANTERN_X.length; i++) {
        const sway = Math.round(Math.sin(elapsed * 2.2 + i * 1.15) * 1);
        const lx = OPERA_LANTERN_X[i] + sway;
        const ly = OPERA_LANTERN_Y[i];

        ctx.globalAlpha = 0.30;
        ctx.fillStyle = '#ffa852';
        ctx.fillRect(lx - 2, ly - 1, 7, 8);
        ctx.globalAlpha = 1;

        ctx.fillStyle = '#1a1310';
        ctx.fillRect(lx - 1, ly, 5, 6);
        ctx.fillStyle = '#d43a2e';
        ctx.fillRect(lx, ly + 1, 3, 4);
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(lx + 1, ly + 2, 1, 2);
        ctx.fillStyle = '#f5cc58';
        ctx.fillRect(lx + 1, ly + 6, 1, 2);
      }

      // Fluttering crimson & gold silk ribbons flanking the opera stage
      for (let s = 0; s < 4; s++) {
        const waveL = Math.round(Math.sin(elapsed * 4.4 + s * 0.9) * 1.4);
        const waveR = Math.round(Math.cos(elapsed * 4.2 + s * 0.9) * 1.4);
        ctx.fillStyle = (s & 1) === 0 ? '#d9382e' : '#ff8a6b';
        ctx.fillRect(660 + waveL, 616 + s * 3, 2, 2);
        ctx.fillRect(718 + waveR, 616 + s * 3, 2, 2);
      }

      // Animated Dan silk water-sleeve ribbons across center stage mouth
      for (let seg = 0; seg < 3; seg++) {
        const rxL = 674 - seg * 2 + Math.round(Math.sin(elapsed * 4.6 + seg * 0.8) * 1);
        const rxR = 702 + seg * 2 + Math.round(Math.cos(elapsed * 4.6 + seg * 0.8) * 1);
        const ry = 626 + seg;
        ctx.fillStyle = seg === 2 ? '#f5cc58' : '#f28fa0';
        ctx.fillRect(rxL, ry, 2, 2);
        ctx.fillRect(rxR, ry, 2, 2);
      }

      // Warm pulsing brass stage footlight glows
      const footAlpha = 0.22 + 0.08 * Math.sin(elapsed * 3.6);
      for (let i = 0; i < OPERA_FOOTLIGHT_X.length; i++) {
        ColorUtils.fillRectAlpha(ctx, OPERA_FOOTLIGHT_X[i] - 3, 635, 8, 5, '#ffe08f', footAlpha);
      }
      ctx.globalAlpha = 1;
    },

    // 6. Copper-Pot Charcoal Hotpot (1018, 610), Roast Duck Oven (278, 486), Tea & Zhajiang Steam
    _renderBeijingCulinarySteam(ctx, elapsed) {
      const flick = Math.floor(elapsed * 10) & 1;

      // Glowing charcoal embers in Copper-Pot Hotpot hearth (1018, 623) & Duck Oven firebox (278, 508)
      ctx.fillStyle = '#ff7b29';
      ctx.globalAlpha = 0.68;
      ctx.fillRect(1016, 623 - flick, 4, 2 + flick);
      ctx.fillRect(276, 508 - flick, 5, 3 + flick);
      ctx.fillStyle = '#ffe680';
      ctx.globalAlpha = 0.88;
      ctx.fillRect(1017, 623, 2, 1);
      ctx.fillRect(277, 509, 3, 2);

      // Rising pixel steam wisps (#fff7eb alternating alpha & x-sway)
      ctx.fillStyle = '#fff7eb';
      for (let k = 0; k < STEAM_X.length; k++) {
        const bx = STEAM_X[k];
        const by = STEAM_Y[k];
        const spd = STEAM_SPD[k];
        const maxH = STEAM_H[k];
        for (let s = 0; s < 4; s++) {
          const p = (elapsed * spd + s * 0.25) % 1;
          const sx = Math.round(bx + Math.sin(elapsed * 2.8 + s * 1.6 + k) * 2.3);
          const sy = Math.round(by - p * maxH);
          const fade = p < 0.2 ? p * 3.0 : (1 - p);
          ctx.globalAlpha = fade * 0.65;
          ctx.fillRect(sx, sy, (s & 1) === 0 ? 3 : 2, 2);
        }
      }
      ctx.globalAlpha = 1;
    },

    // 7. Gui Street Red Lantern Shimmer & Warm Storefront Spills
    _renderGuiStreetAndStoreSpills(ctx, elapsed) {
      const flickA = 0.14 + 0.03 * Math.sin(elapsed * 3.2);
      const flickB = 0.14 + 0.03 * Math.cos(elapsed * 2.9);

      // Shimmering scarlet festival lantern row along Gui Street (y: 594..602)
      for (let i = 0; i < GUI_LANTERN_X.length; i++) {
        const lx = GUI_LANTERN_X[i] + Math.round(Math.sin(elapsed * 2.0 + i * 0.9) * 1);
        const ly = 595 + (i & 1);
        const haloAlpha = 0.24 + 0.08 * Math.sin(elapsed * 3.6 + i * 1.1);

        ColorUtils.fillRectAlpha(ctx, lx - 3, ly - 1, 9, 8, '#ff7a52', haloAlpha);
        ctx.fillStyle = '#1a1310';
        ctx.fillRect(lx - 1, ly, 5, 6);
        ctx.fillStyle = '#d9382e';
        ctx.fillRect(lx, ly + 1, 3, 4);
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(lx + 1, ly + 2, 1, 2);
      }

      // Warm storefront light spills onto cobblestone & marble plazas
      ColorUtils.fillRectAlpha(ctx, 222, 526, 66, 12, '#ffe08f', flickA);
      ColorUtils.fillRectAlpha(ctx, 114, 644, 52, 10, '#ffd47a', flickB);
      ColorUtils.fillRectAlpha(ctx, 662, 648, 56, 11, '#ffe08f', flickA);
      ColorUtils.fillRectAlpha(ctx, 890, 528, 66, 12, '#aeeff2', 0.12 + 0.025 * Math.sin(elapsed * 3.0));
      ColorUtils.fillRectAlpha(ctx, 1180, 530, 38, 12, '#fff0b8', 0.16 + 0.025 * Math.sin(elapsed * 3.5));
      ColorUtils.fillRectAlpha(ctx, 990, 642, 54, 12, '#ffcf70', flickA);
      ColorUtils.fillRectAlpha(ctx, 1120, 642, 50, 12, '#ffd47a', flickB);
      ColorUtils.fillRectAlpha(ctx, 1014, 678, 146, 12, '#ffae66', flickA * 0.85);
      ctx.globalAlpha = 1;
    },

    // 8. 3 Animated Palace & Hutong Street Cats (cfg.cats)
    _renderBeijingCats(ctx, elapsed, cfg) {
      const cats = cfg && cfg.cats;
      if (!cats || cats.length === 0) return;

      const out = (cfg.palette && cfg.palette.outline) ? cfg.palette.outline : '#1a1310';
      const tailPhase = Math.floor(elapsed * 2.8);
      const blinkPhase = Math.floor(elapsed * 2.0);

      for (let i = 0; i < cats.length; i++) {
        const c = cats[i];
        const cx = Math.round(c.x);
        const cy = Math.round(c.y);
        const wag = (tailPhase + i) & 1;
        const blinking = ((blinkPhase + i * 3) % 11) === 0;

        // Soft pixel ground shadow
        ctx.globalAlpha = 0.26;
        ctx.fillStyle = out;
        ctx.fillRect(cx - 1, cy + 5, 10, 2);
        ctx.globalAlpha = 1;

        // 1px dark cat silhouette outline
        ctx.fillStyle = out;
        ctx.fillRect(cx - 1, cy - 1, 9, 7);
        ctx.fillRect(cx - 1, cy - 3, 3, 2);
        ctx.fillRect(cx + 3, cy - 3, 3, 2);

        // Fur body & ears
        ctx.fillStyle = c.col;
        ctx.fillRect(cx, cy, 7, 5);
        ctx.fillRect(cx, cy - 2, 2, 2);
        ctx.fillRect(cx + 3, cy - 2, 2, 2);

        // Inner ear & tabby coat pattern
        ctx.fillStyle = '#f0a3a8';
        ctx.fillRect(cx + 1, cy - 2, 1, 1);
        ctx.fillStyle = c.stripe;
        ctx.fillRect(cx + 4, cy + 1, 2, 2);
        ctx.fillRect(cx + 2, cy, 1, 1);

        // Blinking golden eyes
        ctx.fillStyle = blinking ? c.stripe : '#ffe08f';
        ctx.fillRect(cx + 1, cy + 1, 1, 1);
        ctx.fillRect(cx + 3, cy + 1, 1, 1);

        // Wagging 2-segment pixel tail
        ctx.fillStyle = out;
        ctx.fillRect(cx + 7, cy + 1 - wag, 3, 3);
        ctx.fillStyle = c.col;
        ctx.fillRect(cx + 7, cy + 2 - wag, 2, 1);
        ctx.fillRect(cx + 8, cy + 1 - wag, 1, 1);
      }
      ctx.globalAlpha = 1;
    }
  };

  world.renderBehindEntities = function (ctx, elapsed, cfg, mu, atlas) {
    const sprAtlas = atlas || PixelCity.SpriteAtlas;
    BeijingEffects._renderGreatWallBeacon(ctx, elapsed);
    BeijingEffects._renderCBDAndMoatReflections(ctx, elapsed);
    BeijingEffects._renderShichahaiBoats(ctx, elapsed, sprAtlas);
    BeijingEffects._renderCapitalAirliner(ctx, elapsed);
    ctx.globalAlpha = 1;
  };

  world.renderAboveEntities = function (ctx, elapsed, cfg, mu, isCustomMap) {
    if (!isCustomMap) {
      BeijingEffects._renderPekingOperaLive(ctx, elapsed);
      BeijingEffects._renderBeijingCulinarySteam(ctx, elapsed);
      BeijingEffects._renderGuiStreetAndStoreSpills(ctx, elapsed);
      BeijingEffects._renderBeijingCats(ctx, elapsed, cfg);
    }
    ctx.globalAlpha = 1;
  };
})(window);
