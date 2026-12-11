/* ==========================================================================
   World Pack: Guangzhou — effects.js (Strict Zero-GC, Custom Signatures)
   - Zero dynamic rgba or hsla strings, zero per-frame array/object/closure allocations
   - All offscreen sprite draws guarded by (sprite && sprite.width > 0 && sprite.height > 0)
   - Behind Entities:
     1. Canton Tower Rainbow Waist LEDs, Bubble Tram & Pearl River LED Reflection
     2. Haixinsha Sail LEDs & Guangzhou Circle Golden Pulse + Reflection
     3. Pearl River Night Cruise & Dragon Boat with Rhythmic Oar-Splash Pixels
     4. Baiyun Mountain Cableway Gondolas (Zero-GC MathUtils.lerp)
     5. Baiyun Airport Climbing Commercial Airliner (EffectsKit.drawDetailedAirliner)
   - Above Entities:
     1. Cantonese Opera Stage Swaying Lanterns, Silk Ribbons & Warm Footlights
     2. Yum Cha Dim Sum & Dai Pai Dong Wok Rising Steam Wisps
     3. Party Pier Live Stage 6-Column EQ Bar, Spotlights & Crowd Glowsticks
     4. Warm Storefront Light Spills (Bing Sutt, Herb Tea, 24H, Dai Pai Dong)
     5. 3 Animated Lingnan Street Cats (cfg.cats)
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.Worlds || !PixelCity.Worlds.guangzhou) return;
  const MathUtils = PixelCity.MathUtils;
  const ColorUtils = PixelCity.ColorUtils;
  const world = PixelCity.Worlds.guangzhou;

  // --------------------------------------------------------------------------
  // Hoisted Module-Scope Constants (STRICT ZERO-GC in render loops!)
  // --------------------------------------------------------------------------

  // Haixinsha 4 tilted sail LED masts (x: 575..695, y: 225..280; aligned to pass2 sails & clear of Canton Tower)
  const HAIXINSHA_SAIL_X = [581, 611, 641, 667];
  const HAIXINSHA_SAIL_H = [46, 50, 48, 42];

  // Guangzhou Circle golden rim shimmer sample circle (24 steps, zero runtime trig allocation)
  const GZ_CIRCLE_COS = new Float32Array(24);
  const GZ_CIRCLE_SIN = new Float32Array(24);
  for (let i = 0; i < 24; i++) {
    const ang = (i * Math.PI * 2) / 24;
    GZ_CIRCLE_COS[i] = Math.cos(ang);
    GZ_CIRCLE_SIN[i] = Math.sin(ang);
  }

  // Dragon Boat 6 paddler oar offsets along the 64x20 hull (bow facing right)
  const DRAGON_OAR_OFF = [15, 20, 25, 39, 44, 49];

  // Cantonese Opera Stage hanging lantern coordinates (above 86..148, 456..490)
  const OPERA_LANTERN_X = [92, 108, 128, 144];
  const OPERA_LANTERN_Y = [482, 483, 483, 482];
  const OPERA_FOOTLIGHT_X = [96, 107, 118, 129, 140];

  // Yum Cha dim sum steamer (548, 616) & Dai Pai Dong woks (1020, 622), (1140, 622)
  const STEAM_X = [548, 553, 1020, 1026, 1140, 1146];
  const STEAM_Y = [616, 618, 622, 620, 622, 624];
  const STEAM_SPD = [0.54, 0.46, 0.72, 0.65, 0.75, 0.66];

  // Party Pier Live Stage 6-column EQ bar & front crowd glowsticks (986..1040, 488..520)
  const PARTY_EQ_COLS = ['#ff6e8a', '#ffe08f', '#7ef5eb', '#ff945c', '#a8f078', '#e08cff'];
  const PARTY_CROWD_X = [986, 993, 1000, 1007, 1014, 1021, 1028, 1035, 1041];
  const PARTY_CROWD_Y = [527, 530, 526, 531, 527, 529, 526, 531, 528];
  const GLOWSTICK_COLS = ['#ffe08f', '#ff6e8a', '#7ef5eb', '#fff8de'];

  function wrapCoord(val, minVal, maxVal) {
    const span = maxVal - minVal;
    const raw = (val - minVal) % span;
    return minVal + (raw < 0 ? raw + span : raw);
  }

  function cantonTowerHalfWidth(y) {
    // Matches twisted hyperboloid silhouette: crown ~42px (y=114), narrow waist ~20px (y=245), base ~56px (pedTopY=478)
    if (y <= 245) {
      const u = (245 - y) / 131;
      return 9 + Math.round(u * u * 10);
    }
    const u = (y - 245) / 233;
    return 9 + Math.round(u * u * 16);
  }

  const GuangzhouEffects = {
    // 1. Canton Tower Rainbow Waist LEDs, Orbiting Bubble Trams & Pearl River LED Reflection
    _renderCantonTowerAndRiver(ctx, elapsed) {
      const lutMain = ColorUtils && ColorUtils.HUE_LUT_64;
      const lutBright = ColorUtils && ColorUtils.HUE_LUT_BRIGHT_64;
      if (!lutBright) return;

      const cx = 686;
      const scrollIdx = Math.floor(elapsed * 8.5);
      const waveY = 474 - ((elapsed * 68) % 354);

      // A. Shimmering multi-hue vertical LED reflection in the Pearl River below (x: 668..704, y: 308..400)
      for (let ry = 308; ry <= 400; ry += 4) {
        const dist = (ry - 308) / 92;
        const rippleShift = Math.round(Math.sin(elapsed * 3.4 + ry * 0.28) * 2);
        const halfRefW = 12 + Math.round(dist * 6);
        const hueIdx = (scrollIdx + ((ry >> 2) * 3)) & 63;
        ctx.globalAlpha = 0.24 + 0.08 * Math.sin(elapsed * 4.2 + ry * 0.2);
        ctx.fillStyle = lutMain ? lutMain[hueIdx] : lutBright[hueIdx];
        ctx.fillRect(cx - halfRefW + rippleShift, ry, halfRefW * 2, 2);
        ctx.globalAlpha = 0.34;
        ctx.fillStyle = lutBright[(hueIdx + 4) & 63];
        ctx.fillRect(cx - 5 - rippleShift, ry, 10, 1);
      }

      // B. Canton Tower Hyperboloid Rainbow Waist LED Bands (x: 674..698 waist, widening top/bottom, y: 120..474)
      for (let fy = 120; fy <= 474; fy += 7) {
        const hw = cantonTowerHalfWidth(fy);
        const spanW = hw * 2;
        const bandHue = (scrollIdx + Math.floor((474 - fy) * 0.22)) & 63;
        const isPulse = Math.abs(fy - waveY) < 26;

        ctx.globalAlpha = isPulse ? 0.66 : 0.38;
        ctx.fillStyle = lutBright[bandHue];
        ctx.fillRect(cx - hw + 1, fy, Math.max(4, spanW - 2), isPulse ? 3 : 2);

        // Helical diagonal LED node glint tracing the hyperboloid twist
        const helixOffset = Math.round(Math.sin(fy * 0.045 - elapsed * 2.6) * (hw - 2));
        ctx.globalAlpha = 0.88;
        ctx.fillStyle = '#fff8e6';
        ctx.fillRect(cx + helixOffset - 1, fy, 2, 2);
      }

      // C. Rotating Observation Crown Beacon Ring & Spire Shimmer (y: 34..120)
      const crownHue = (scrollIdx + 12) & 63;
      ctx.globalAlpha = 0.46;
      ctx.fillStyle = lutBright[crownHue];
      ctx.fillRect(668, 114, 36, 3);

      for (let r = 0; r < 6; r++) {
        const ringT = (elapsed * 0.85 + r / 6) % 1;
        const rx = Math.round(669 + ringT * 34);
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = lutBright[(crownHue + r * 5) & 63];
        ctx.fillRect(rx, 115, 2, 2);
      }

      // Vertical spire mast rainbow pulse (y: 36..102)
      for (let sy = 40; sy <= 98; sy += 8) {
        ctx.globalAlpha = 0.70;
        ctx.fillStyle = lutBright[(scrollIdx + (sy >> 2)) & 63];
        ctx.fillRect(cx - 1, sy, 2, 4);
      }

      // D. Two Slowly Orbiting Rooftop Bubble Tram Pods at the slanted crown (y: 104..116)
      const orbAng = elapsed * 0.45;
      for (let p = 0; p < 2; p++) {
        const a = orbAng + p * Math.PI;
        const cosA = Math.cos(a);
        const sinA = Math.sin(a);
        const bx = Math.round(cx + cosA * 18);
        const by = Math.round(110 + sinA * 4 - cosA * 2);
        const front = sinA >= 0;

        ctx.globalAlpha = front ? 0.96 : 0.65;
        ctx.fillStyle = '#1a1310';
        ctx.fillRect(bx - 2, by - 2, 5, 5);
        ctx.fillStyle = front ? '#9ef5fa' : '#6cb5ba';
        ctx.fillRect(bx - 1, by - 1, 3, 3);
        ctx.fillStyle = '#fff9de';
        ctx.fillRect(bx - 1, by - 1, 2, 1);
      }
      ctx.globalAlpha = 1;
    },

    // 2. Haixinsha Sail LEDs & Guangzhou Circle Golden Pulse + Pearl River Reflection
    _renderHaixinshaAndCircle(ctx, elapsed) {
      const lutBright = ColorUtils && ColorUtils.HUE_LUT_BRIGHT_64;
      const baseIdx = Math.floor(elapsed * 5.2);

      // A. Haixinsha 4 Sail LEDs (x: 575..695, y: 228..278)
      for (let i = 0; i < HAIXINSHA_SAIL_X.length; i++) {
        const sx = HAIXINSHA_SAIL_X[i];
        const sh = HAIXINSHA_SAIL_H[i];
        const topY = 278 - sh;
        const hue = (baseIdx + i * 9) & 63;
        const col = lutBright ? lutBright[hue] : '#7ef5eb';

        ctx.globalAlpha = 0.42 + 0.14 * Math.sin(elapsed * 3.0 + i * 1.1);
        ctx.fillStyle = col;
        ctx.fillRect(sx, topY, 2, sh);

        // Rising bright LED runner pixel up each sail mast
        const runner = Math.round((elapsed * 18 + i * 11) % sh);
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(sx, 276 - runner, 2, 3);
      }

      // Soft Haixinsha LED reflection along riverfront edge (y: 306..316)
      ctx.globalAlpha = 0.24;
      ctx.fillStyle = lutBright ? lutBright[baseIdx & 63] : '#7ef5eb';
      ctx.fillRect(574, 307, 94, 2);
      ctx.fillRect(588, 312, 68, 1);

      // B. Guangzhou Circle Golden Pulse around (1192, 198) + Figure-8 River Reflection
      const gcx = 1192;
      const gcy = 198;
      const pulse = 0.45 + 0.28 * Math.sin(elapsed * 2.6);
      const sweepStep = Math.floor(elapsed * 10);

      for (let k = 0; k < 24; k++) {
        const cosA = GZ_CIRCLE_COS[k];
        const sinA = GZ_CIRCLE_SIN[k];
        const ox = Math.round(gcx + cosA * 24);
        const oy = Math.round(gcy + sinA * 24);
        const ix = Math.round(gcx + cosA * 9);
        const iy = Math.round(gcy + sinA * 9);
        const isSpark = ((k - sweepStep) & 7) === 0;

        ctx.globalAlpha = isSpark ? 0.90 : pulse * 0.55;
        ctx.fillStyle = isSpark ? '#fff9d6' : '#ffd262';
        ctx.fillRect(ox - 1, oy - 1, 2, 2);
        ctx.fillRect(ix, iy, 1, 1);
      }

      // Golden bi-disc reflection in Pearl River below (x: 1170..1214, y: 294..354)
      for (let i = 0; i < 11; i++) {
        const ry = 296 + i * 5;
        const norm = (i - 5) / 5;
        const ringW = Math.max(8, Math.round(22 * Math.sqrt(Math.max(0.15, 1 - norm * norm * 0.7))));
        const shift = Math.round(Math.sin(elapsed * 3.1 + i * 0.8) * 2);
        const innerGap = Math.abs(i - 5) <= 1 ? 6 : 0;

        ctx.globalAlpha = 0.28 + 0.10 * Math.sin(elapsed * 2.4 + i);
        ctx.fillStyle = '#ffd86b';
        if (innerGap > 0) {
          const wingW = Math.max(4, Math.floor((ringW * 2 - innerGap) * 0.5));
          ctx.fillRect(gcx - ringW + shift, ry, wingW, 2);
          ctx.fillRect(gcx + (innerGap >> 1) + shift, ry, wingW, 2);
        } else {
          ctx.fillRect(gcx - ringW + shift, ry, ringW * 2, 2);
        }
      }
      ctx.globalAlpha = 1;
    },

    // 3. Pearl River Night Cruise Ferry & Dragon Boat with Rhythmic Oar-Splash Pixels
    _renderPearlRiverBoats(ctx, elapsed, sprAtlas) {
      const worldSprites = sprAtlas && sprAtlas.worldSprites;
      if (!worldSprites) return;

      // A. Pearl River Night Cruise Ferry (y = 336, wrapping smoothly leftwards)
      const ferry = worldSprites.pearlNightFerry;
      if (ferry && ferry.width > 0 && ferry.height > 0) {
        const fx = Math.round(wrapCoord(490 - elapsed * 15, -86, 1340));
        const bob = Math.round(Math.sin(elapsed * 1.6) * 0.6);
        const fy = 316 + bob; // waterline aligns cleanly at y ~ 336..342

        // Warm multi-tone water reflection shimmer beneath cruise hull
        ctx.globalAlpha = 0.28;
        ctx.fillStyle = '#ffe294';
        ctx.fillRect(fx + 10, 344, 54, 2);
        ctx.globalAlpha = 0.24;
        ctx.fillStyle = '#7ef5eb';
        ctx.fillRect(fx + 16, 347, 42, 1);

        // Trailing foamy stern wake ripples (stern on right when moving left)
        const wakeFlick = Math.floor(elapsed * 6) & 1;
        ctx.globalAlpha = 0.58;
        ctx.fillStyle = '#eefcfa';
        ctx.fillRect(fx + 73, 340, 14 + wakeFlick * 3, 1);
        ctx.fillRect(fx + 77, 342, 18, 1);
        ctx.globalAlpha = 0.34;
        ctx.fillRect(fx + 88, 344, 16, 1);
        ctx.fillRect(fx - 4 - wakeFlick, 341, 6, 1); // crisp bow ripple
        ctx.globalAlpha = 1;

        ctx.drawImage(ferry, fx, fy);
      }

      // B. Traditional Lingnan Dragon Boat (row rightwards along y = 374 with animated oar splashes)
      const dragon = worldSprites.dragonBoat;
      if (dragon && dragon.width > 0 && dragon.height > 0) {
        const dx = Math.round(wrapCoord(692 + elapsed * 20, -74, 1344));
        const strokeCycle = elapsed * 5.4;
        const dip = Math.sin(strokeCycle);
        const strokeDown = dip > 0;
        const dy = 358 + (strokeDown ? 1 : 0);

        // Trailing stern V-wake behind dragon boat (stern on left)
        ctx.globalAlpha = 0.55;
        ctx.fillStyle = '#e8fafc';
        ctx.fillRect(dx - 16, 375, 18, 1);
        ctx.fillRect(dx - 11, 377, 13, 1);
        ctx.globalAlpha = 0.32;
        ctx.fillRect(dx - 24, 376, 12, 1);

        // Subtle crimson-gold hull reflection
        ctx.globalAlpha = 0.24;
        ctx.fillStyle = '#e8b84b';
        ctx.fillRect(dx + 10, 378, 42, 2);
        ctx.globalAlpha = 1;

        ctx.drawImage(dragon, dx, dy);

        // Rhythmic animated oar-splash pixels & dipped oar tips along y = 374..377
        const splashPhase = Math.floor(elapsed * 8) & 1;
        for (let i = 0; i < DRAGON_OAR_OFF.length; i++) {
          const ox = dx + DRAGON_OAR_OFF[i];
          if (strokeDown) {
            ctx.fillStyle = '#6b4226';
            ctx.fillRect(ox - 1, dy + 16, 2, 3);
            ctx.globalAlpha = 0.82;
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(ox - 2 - splashPhase, 376, 3, 1);
            ctx.globalAlpha = 0.55;
            ctx.fillStyle = '#9ef5fa';
            ctx.fillRect(ox - 3, 377 + splashPhase, 4, 1);
          } else {
            ctx.globalAlpha = 0.42;
            ctx.fillStyle = '#dff9fc';
            ctx.fillRect(ox - 2, 376, 2, 1);
          }
        }
        ctx.globalAlpha = 1;
      }
    },

    // 4. Baiyun Mountain Cableway Gondolas (opposite directions along (140,198)<->(312,118))
    _renderBaiyunCableway(ctx, elapsed, sprAtlas, mu) {
      const worldSprites = sprAtlas && sprAtlas.worldSprites;
      const gondola = worldSprites ? worldSprites.baiyunCableCar : null;
      if (gondola && gondola.width > 0 && gondola.height > 0) {
        const lerpFn = (mu && typeof mu.lerp === 'function') ? mu.lerp : MathUtils.lerp;
        const t1 = 0.5 - 0.5 * Math.cos(elapsed * 0.24 + 0.85);
        const t2 = 1 - t1;

        const x1 = Math.round(lerpFn(140, 312, t1));
        const y1 = Math.round(lerpFn(198, 118, t1));
        const x2 = Math.round(lerpFn(140, 312, t2));
        const y2 = Math.round(lerpFn(198, 118, t2));

        // Draw far/upper-lane gondola first, then near gondola
        ctx.drawImage(gondola, x1 - 15, y1 - 1);
        ctx.drawImage(gondola, x2 - 15, y2 - 1);
      }
    },

    // 5. Baiyun Airport Climbing Commercial Airliner (x = 760 -> 1290, pitch -0.16)
    _renderBaiyunAirliner(ctx, elapsed) {
      const ek = PixelCity.EffectsKit;
      if (!ek || typeof ek.drawDetailedAirliner !== 'function') return;

      const p = (elapsed * 0.0625 + 0.08) % 1;
      if (p >= 0.82) return;

      const u = p / 0.82;
      const jx = 760 + u * 530;
      const jy = 132 - u * 86; // steady aerodynamic climb matching pitch -0.16 rad
      const rx = Math.round(jx);
      const ry = Math.round(jy);

      // Fading dual-engine contrail behind climbing jet (trailing down-left)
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
      // Red-blue airline tail & cheatline (China Southern / Guangzhou Baiyun hub palette)
      ek.drawDetailedAirliner(ctx, rx, ry, 1, -0.16, '#2c6fb3', '#d14338', gearDown, strobeOn, showHeadlight);
    },

    // 6. Cantonese Opera Stage Live: Swaying Lanterns, Silk Ribbons & Warm Footlights
    _renderOperaStageLive(ctx, elapsed) {
      // Swaying red festival lanterns suspended beneath eaves (86..148, 456..490)
      for (let i = 0; i < OPERA_LANTERN_X.length; i++) {
        const sway = Math.round(Math.sin(elapsed * 2.2 + i * 1.15) * 1);
        const lx = OPERA_LANTERN_X[i] + sway;
        const ly = OPERA_LANTERN_Y[i];

        ctx.globalAlpha = 0.28;
        ctx.fillStyle = '#ffa852';
        ctx.fillRect(lx - 2, ly - 1, 7, 8);
        ctx.globalAlpha = 1;

        ctx.fillStyle = '#1a1310';
        ctx.fillRect(lx - 1, ly, 5, 6);
        ctx.fillStyle = '#d43a2e';
        ctx.fillRect(lx, ly + 1, 3, 4);
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(lx + 1, ly + 2, 1, 2);
        // Gold tassel below lantern
        ctx.fillStyle = '#f5cc58';
        ctx.fillRect(lx + 1, ly + 6, 1, 2);
      }

      // Fluttering crimson silk stage ribbons & roof-eave streamers (86..148, 456..490)
      for (let s = 0; s < 5; s++) {
        const waveL = Math.round(Math.sin(elapsed * 4.4 + s * 0.9) * 1.5);
        const waveR = Math.round(Math.cos(elapsed * 4.2 + s * 0.9) * 1.5);
        ctx.fillStyle = (s & 1) === 0 ? '#d9382e' : '#ff6e5e';
        ctx.fillRect(87 + waveL, 470 + s * 3, 2, 3);
        ctx.fillRect(148 + waveR, 470 + s * 3, 2, 3);
      }

      // Flowing silk water-sleeve ribbons fluttering across upper stage mouth (y: 486..490)
      for (let seg = 0; seg < 4; seg++) {
        const rxL = 102 - seg * 2 + Math.round(Math.sin(elapsed * 4.8 + seg * 0.8) * 1);
        const rxR = 132 + seg * 2 + Math.round(Math.cos(elapsed * 4.8 + seg * 0.8) * 1);
        const ry = 486 + seg;
        ctx.fillStyle = seg === 3 ? '#f5cc58' : '#e64238';
        ctx.fillRect(rxL, ry, 2, 2);
        ctx.fillRect(rxR, ry, 2, 2);
      }

      // Warm pulsing stage footlight glows along front stage edge (y: 515..520)
      const footAlpha = 0.22 + 0.08 * Math.sin(elapsed * 3.6);
      for (let i = 0; i < OPERA_FOOTLIGHT_X.length; i++) {
        ColorUtils.fillRectAlpha(ctx, OPERA_FOOTLIGHT_X[i] - 3, 514, 8, 5, '#ffe08f', footAlpha);
      }
      ctx.globalAlpha = 1;
    },

    // 7. Yum Cha Dim Sum & Dai Pai Dong Wok Rising Steam Wisps
    _renderCulinarySteam(ctx, elapsed) {
      // Sizzling orange-gold wok hei flame glow at Dai Pai Dong woks (1020, 622) & (1140, 622)
      const flick = Math.floor(elapsed * 10) & 1;
      ctx.fillStyle = '#ff8c38';
      ctx.globalAlpha = 0.65;
      ctx.fillRect(1019, 623 - flick, 4, 2 + flick);
      ctx.fillRect(1139, 623 - flick, 4, 2 + flick);
      ctx.fillStyle = '#ffe680';
      ctx.globalAlpha = 0.85;
      ctx.fillRect(1020, 623, 2, 1);
      ctx.fillRect(1140, 623, 2, 1);

      // Rising pixel steam wisps (#fff7eb alternating alpha & y)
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
          ctx.globalAlpha = fade * 0.62;
          ctx.fillRect(sx, sy, (s & 1) === 0 ? 3 : 2, 2);
        }
      }
      ctx.globalAlpha = 1;
    },

    // 8. Party Pier Live Stage Equalizer, Spotlights & Crowd Glowsticks (986..1040, 488..520)
    _renderPartyPierLive(ctx, elapsed) {
      // Two sweeping stage spotlight cones from upper truss
      const swayA = Math.round(Math.sin(elapsed * 2.2) * 10);
      const swayB = Math.round(Math.cos(elapsed * 1.9) * 10);

      ctx.globalAlpha = 0.16;
      ctx.fillStyle = '#ffe08f';
      ctx.beginPath();
      ctx.moveTo(996, 488);
      ctx.lineTo(988 + swayA, 520);
      ctx.lineTo(1006 + swayA, 520);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#7ef5eb';
      ctx.beginPath();
      ctx.moveTo(1030, 488);
      ctx.lineTo(1018 + swayB, 520);
      ctx.lineTo(1036 + swayB, 520);
      ctx.closePath();
      ctx.fill();

      // Animated 6-column pixel EQ bar on stage backdrop (x: 994..1030, base y = 512)
      const beat = elapsed * 8.2;
      ctx.globalAlpha = 0.92;
      for (let b = 0; b < 6; b++) {
        const bh = 3 + Math.floor((Math.sin(beat + b * 1.05) * 0.5 + 0.5) * 10);
        ctx.fillStyle = PARTY_EQ_COLS[b];
        ctx.fillRect(995 + b * 6, 512 - bh, 4, bh);
        ctx.fillStyle = '#fff9e6';
        ctx.fillRect(995 + b * 6, 512 - bh, 4, 1);
      }

      // Warm stage rim spill onto front stage floor
      const stageGlow = 0.18 + 0.08 * Math.sin(elapsed * 4.5);
      ColorUtils.fillRectAlpha(ctx, 988, 514, 50, 7, '#ffe08f', stageGlow);

      // Bobbing concert glowsticks in front crowd (y: 526..532)
      const waveTick = Math.floor(elapsed * 5.6);
      for (let i = 0; i < PARTY_CROWD_X.length; i++) {
        const gx = PARTY_CROWD_X[i];
        const bob = (waveTick + i) & 1;
        const gy = PARTY_CROWD_Y[i] - bob;
        const col = GLOWSTICK_COLS[i & 3];

        ctx.globalAlpha = 0.44;
        ctx.fillStyle = col;
        ctx.fillRect(gx - 1, gy - 1, 3, 3);
        ctx.globalAlpha = 1;
        ctx.fillRect(gx, gy, 1, 2);
      }
      ctx.globalAlpha = 1;
    },

    // 9. Warm Storefront & Dai Pai Dong Light Spills
    _renderWarmStorefrontSpills(ctx, elapsed) {
      const flickA = 0.14 + 0.03 * Math.sin(elapsed * 3.2);
      const flickB = 0.14 + 0.03 * Math.cos(elapsed * 2.9);

      // Bing Sutt (x: 704, y: 606..648) & Herb Tea (x: 748, y: 606..648)
      ColorUtils.fillRectAlpha(ctx, 706, 646, 38, 12, '#ffe08f', flickA);
      ColorUtils.fillRectAlpha(ctx, 710, 646, 28, 5, '#fff2bd', flickA * 0.72);
      ColorUtils.fillRectAlpha(ctx, 750, 646, 38, 12, '#ffd47a', flickB);
      ColorUtils.fillRectAlpha(ctx, 754, 646, 26, 5, '#ffebad', flickB * 0.72);

      // 24H Convenience Store (x: 1184, y: 504..544) & Party Pier Bar (x: 1066, y: 506..546)
      ColorUtils.fillRectAlpha(ctx, 1186, 542, 38, 13, '#fff0b8', 0.16 + 0.025 * Math.sin(elapsed * 3.5));
      ColorUtils.fillRectAlpha(ctx, 1068, 544, 52, 10, '#ffd480', 0.11);

      // Yum Cha Pavilion courtyard spill (x: 524, y: 588..652)
      ColorUtils.fillRectAlpha(ctx, 532, 650, 50, 9, '#ffe08f', 0.10);

      // Night Dai Pai Dong outdoor dining table amber lantern spills (x: 960..1248, y: 602..702)
      ColorUtils.fillRectAlpha(ctx, 984, 626, 64, 14, '#ffcf70', flickA);
      ColorUtils.fillRectAlpha(ctx, 1084, 626, 64, 14, '#ffcf70', flickB);
      ColorUtils.fillRectAlpha(ctx, 1010, 678, 72, 14, '#ffd47a', flickA);
      ColorUtils.fillRectAlpha(ctx, 1120, 678, 72, 14, '#ffd47a', flickB);
    },

    // 10. 3 Animated Lingnan Street Cats (cfg.cats)
    _renderLingnanCats(ctx, elapsed, cfg) {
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

        // Soft pixel shadow under paws
        ctx.globalAlpha = 0.26;
        ctx.fillStyle = out;
        ctx.fillRect(cx - 1, cy + 5, 10, 2);
        ctx.globalAlpha = 1;

        // Dark 1px cat silhouette outline
        ctx.fillStyle = out;
        ctx.fillRect(cx - 1, cy - 1, 9, 7);
        ctx.fillRect(cx - 1, cy - 3, 3, 2); // left ear outline
        ctx.fillRect(cx + 3, cy - 3, 3, 2); // right ear outline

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

        // Expressive eyes (occasionally blinking)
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
    GuangzhouEffects._renderCantonTowerAndRiver(ctx, elapsed);
    GuangzhouEffects._renderHaixinshaAndCircle(ctx, elapsed);
    GuangzhouEffects._renderPearlRiverBoats(ctx, elapsed, sprAtlas);
    GuangzhouEffects._renderBaiyunCableway(ctx, elapsed, sprAtlas, mu);
    GuangzhouEffects._renderBaiyunAirliner(ctx, elapsed);
    ctx.globalAlpha = 1;
  };

  world.renderAboveEntities = function (ctx, elapsed, cfg, mu, isCustomMap) {
    if (!isCustomMap) {
      GuangzhouEffects._renderOperaStageLive(ctx, elapsed);
      GuangzhouEffects._renderCulinarySteam(ctx, elapsed);
      GuangzhouEffects._renderPartyPierLive(ctx, elapsed);
      GuangzhouEffects._renderWarmStorefrontSpills(ctx, elapsed);
      GuangzhouEffects._renderLingnanCats(ctx, elapsed, cfg);
    }
    ctx.globalAlpha = 1;
  };
})(window);
