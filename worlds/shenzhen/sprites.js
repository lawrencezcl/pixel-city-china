/* ==========================================================================
   World Pack: Shenzhen — sprites.js
   High-Detail Cached Offscreen 16-Bit Pixel Sprites:
   - 10 Foreground Props (atlas.props):
     nantouMakerCafe, oysterGrillStall, droneTechKiosk, teaLabKiosk,
     huaqiangArcade, roboticsShowroom, seaWorldBar, miniStore24H,
     coconutChickenStall, seafoodBbqStall
   - 3 Moving World Sprites (atlas.worldSprites):
     shekouHighSpeedFerry (72x24), deliveryDrone (22x14), roboShuttle (34x18)
   Rebuilt cleanly from scratch on every buildSprites() call for
   SpriteAtlas.disposeWorld() 0x0 cache re-entry safety.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.Worlds || !PixelCity.Worlds.shenzhen) return;
  const world = PixelCity.Worlds.shenzhen;

  function drawSignPlaque(ctx, arch, x, y, w, h, bgCol, borderCol, text, textCol, out) {
    ctx.fillStyle = out;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = bgCol;
    ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
    if (borderCol) {
      ctx.fillStyle = borderCol;
      ctx.fillRect(x + 1, y + 1, w - 2, 1);
      ctx.fillRect(x + 1, y + h - 2, w - 2, 1);
    }
    if (arch && text) {
      const tw = arch.measureMicroText(text);
      arch.drawMicroText(ctx, text, x + 1 + Math.floor((w - 2 - tw) * 0.5), y + Math.floor((h - 5) * 0.5), textCol);
    }
  }

  function fillPoly(ctx, pts, col) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.fill();
  }

  function buildNantouGate(atlas, out) {
    // 142x67 matching x:56, y:458, yBase:522 (rampart 58..194, gatehouse roof y=459..488, NANTOU sign)
    const { canvas, ctx } = atlas.createOffscreen(142, 67);
    const pf = PixelCity.PixelFont || null;
    const arch = PixelCity.ArchKit || null;

    const x = 2;       // world 58
    const w = 136;     // world 58..194
    const cx = x + 68; // 70 -> world 126
    const wallTop = 28; // world 486
    const baseY = 64;   // world 522

    // 1. Subtle dusk ground cast shadow
    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(x, baseY - 1, w + 4, 4);
    ctx.globalAlpha = 1;

    // 2. Fortress Brick & Red-Sandstone Rampart Body (local x: 2..138, y: 28..64)
    ctx.fillStyle = out;
    ctx.fillRect(x - 1, wallTop - 1, w + 2, baseY - wallTop + 2);
    // Shaded left rampart & sunlit right rampart (Key Light upper-right)
    ctx.fillStyle = '#5e606b';
    ctx.fillRect(x, wallTop + 3, 56, baseY - wallTop - 3);
    ctx.fillStyle = '#7e818c';
    ctx.fillRect(x + 56, wallTop + 3, w - 56, baseY - wallTop - 3);
    ctx.fillStyle = '#a3a5b0';
    ctx.fillRect(x + w - 2, wallTop + 3, 2, baseY - wallTop - 3);

    // Red-sandstone Lingnan lower base plinth
    ctx.fillStyle = '#6b3b34';
    ctx.fillRect(x, baseY - 7, 56, 7);
    ctx.fillStyle = '#915046';
    ctx.fillRect(x + 56, baseY - 7, w - 56, 7);

    // Ashlar brick courses along rampart wall
    ctx.fillStyle = '#474952';
    for (let by = wallTop + 6; by < baseY - 8; by += 4) {
      ctx.fillRect(x + 2, by, w - 4, 1);
    }

    // Crenellated Ming battlements along rampart parapet
    ctx.fillStyle = '#d1c7ba';
    ctx.fillRect(x, wallTop, w, 3);
    for (let bx = x + 2; bx < x + w - 5; bx += 9) {
      if (bx > cx - 32 && bx < cx + 28) continue;
      ctx.fillStyle = out;
      ctx.fillRect(bx - 1, wallTop - 4, 7, 5);
      ctx.fillStyle = '#8b8d99';
      ctx.fillRect(bx, wallTop - 3, 5, 3);
      ctx.fillStyle = '#e0d6c8';
      ctx.fillRect(bx, wallTop - 3, 5, 1);
    }

    // 3. Arched City Gate Portal (cx=70, y=39..64)
    ctx.fillStyle = out;
    ctx.fillRect(cx - 13, 39, 26, 25);
    ctx.fillStyle = '#b59d82';
    ctx.fillRect(cx - 12, 40, 24, 24);
    ctx.fillStyle = '#241816';
    ctx.fillRect(cx - 9, 43, 18, 21);
    // Warm ancient town alley glow peeking through open gate tunnel
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(cx - 6, 47, 12, 17);
    ctx.fillStyle = '#fff5d1';
    ctx.fillRect(cx - 3, 49, 6, 10);
    // Swung-open crimson studded fortress gate doors flanking tunnel
    ctx.fillStyle = '#8c2824';
    ctx.fillRect(cx - 10, 44, 3, 20);
    ctx.fillRect(cx + 7, 44, 3, 20);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(cx - 9, 48, 1, 2);
    ctx.fillRect(cx - 9, 55, 1, 2);
    ctx.fillRect(cx + 8, 48, 1, 2);
    ctx.fillRect(cx + 8, 55, 1, 2);

    // 4. Two-Tier Lingnan Gatehouse Pavilion atop center rampart (x: 38..102, y: 1..30)
    const gx = cx - 32; // 38
    const gw = 64;
    ctx.fillStyle = out;
    ctx.fillRect(gx, 16, gw, 14);
    ctx.fillStyle = '#752522';
    ctx.fillRect(gx + 1, 17, 24, 12);
    ctx.fillStyle = '#a8342c';
    ctx.fillRect(gx + 25, 17, gw - 26, 12);
    // Glowing paper sanctuary windows & timber pillars
    ctx.fillStyle = '#ffe08f';
    for (let wx = gx + 8; wx < gx + gw - 10; wx += 11) {
      ctx.fillRect(wx, 20, 6, 6);
    }
    ctx.fillStyle = '#521b18';
    for (let px = gx + 5; px <= gx + gw - 6; px += 11) {
      ctx.fillRect(px, 17, 2, 12);
    }

    // Sweeping dark-emerald glazed Lingnan double eaves (y: 2..18)
    fillPoly(ctx, [[gx - 5, 18], [gx + 6, 11], [gx + gw - 6, 11], [gx + gw + 5, 18]], out);
    fillPoly(ctx, [[gx - 3, 17], [gx + 7, 12], [cx, 12], [cx, 17]], '#214742');
    fillPoly(ctx, [[cx, 17], [cx, 12], [gx + gw - 7, 12], [gx + gw + 3, 17]], '#3c7a6e');

    fillPoly(ctx, [[gx + 6, 12], [gx + 16, 3], [gx + gw - 16, 3], [gx + gw - 6, 12]], out);
    fillPoly(ctx, [[gx + 8, 11], [gx + 17, 4], [cx, 4], [cx, 11]], '#26524c');
    fillPoly(ctx, [[cx, 11], [cx, 4], [gx + gw - 17, 4], [gx + gw - 8, 11]], '#4c9484');

    // Ridge beam & gilded pearl crest + hanging crimson gate lanterns
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(gx + 17, 3, gw - 34, 2);
    ctx.fillRect(cx - 2, 1, 4, 2);
    ctx.fillStyle = '#d9382e';
    ctx.fillRect(cx - 14, 18, 3, 4);
    ctx.fillRect(cx + 11, 18, 3, 4);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(cx - 13, 19, 1, 2);
    ctx.fillRect(cx + 12, 19, 1, 2);

    // 5. Carved "NANTOU" Sign Plaque at (cx=70, y=18 -> world 476)
    const label = 'NANTOU';
    const textW = (pf && typeof pf.measureWidth === 'function')
      ? pf.measureWidth(label, 1, 1)
      : (arch ? arch.measureMicroText(label) : 28);
    const pw = textW + 6;
    const px = Math.round(cx - pw * 0.5);
    const py = 18;
    ctx.fillStyle = out;
    ctx.fillRect(px, py, pw, 9);
    ctx.fillStyle = '#2b1514';
    ctx.fillRect(px + 1, py + 1, pw - 2, 7);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(px + 1, py + 1, pw - 2, 1);
    ctx.fillRect(px + 1, py + 7, pw - 2, 1);
    if (pf && typeof pf.drawText === 'function') {
      pf.drawText(ctx, label, px + 3, py + 2, { scale: 1, gap: 1, color: '#ffe699', outlineColor: null });
    } else if (arch) {
      arch.drawMicroText(ctx, label, px + 3, py + 2, '#ffe699');
    }

    return canvas;
  }

  function buildNantouMakerCafe(atlas, out) {
    // 76x44 matching x:248, y:482, yBase:524
    const { canvas, ctx } = atlas.createOffscreen(76, 44);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(4, 38, 68, 5);
    ctx.globalAlpha = 1;

    // 3/4 Lingnan heritage grey-brick shophouse shell (x: 4..72, y: 12..41)
    ctx.fillStyle = out;
    ctx.fillRect(4, 12, 68, 29);
    // Shaded left brick wall & sunlit main facade (key light upper-right)
    ctx.fillStyle = '#5c5863';
    ctx.fillRect(5, 14, 7, 26);
    ctx.fillStyle = '#7c7882';
    ctx.fillRect(12, 14, 59, 26);
    // Crisp mortar & sunlit brick accents
    ctx.fillStyle = '#9c97a3';
    for (let by = 17; by < 39; by += 4) {
      for (let bx = 14 + ((by & 4) ? 3 : 0); bx < 68; bx += 7) {
        ctx.fillRect(bx, by, 4, 2);
      }
    }

    // Sloped Lingnan heritage grey-jade ceramic tiled roof (y: 3..15)
    ctx.fillStyle = out;
    ctx.fillRect(2, 9, 72, 6);
    ctx.fillRect(6, 5, 64, 6);
    ctx.fillRect(10, 3, 56, 4);
    // Upturned Lingnan corner eaves
    ctx.fillRect(0, 7, 4, 4);
    ctx.fillRect(72, 7, 4, 4);

    ctx.fillStyle = '#25444a';
    ctx.fillRect(3, 10, 70, 4);
    ctx.fillStyle = '#38646b';
    ctx.fillRect(7, 6, 62, 5);
    ctx.fillStyle = '#5f969e';
    ctx.fillRect(11, 4, 54, 2);
    ctx.fillStyle = '#89c4cc';
    ctx.fillRect(1, 8, 2, 2);
    ctx.fillRect(73, 8, 2, 2);
    for (let tx = 10; tx < 68; tx += 5) {
      ctx.fillStyle = '#1d363b';
      ctx.fillRect(tx, 6, 1, 7);
    }

    // Warm timber studio fascia + crisp "CAFE" plaque (x: 18..56, y: 13..21)
    drawSignPlaque(ctx, arch, 18, 13, 38, 8, '#1b222e', '#38bdf8', 'CAFE', '#ffe294', out);

    // Striped terracotta-and-cream canvas cafe awning (x: 11..59, y: 21..25)
    ctx.fillStyle = out;
    ctx.fillRect(11, 21, 48, 5);
    for (let ax = 12; ax < 58; ax += 4) {
      const sw = Math.min(4, 58 - ax);
      ctx.fillStyle = ((((ax - 12) / 4) | 0) & 1) === 0 ? '#c26148' : '#f7ead6';
      ctx.fillRect(ax, 22, sw, 3);
    }

    // Warm glowing glass studio window with espresso machine & hanging plants (x: 14..42, y: 26..37)
    ctx.fillStyle = '#232833';
    ctx.fillRect(14, 26, 28, 11);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(15, 27, 26, 9);
    ctx.fillStyle = '#fff9de';
    ctx.fillRect(16, 27, 24, 2);
    // Espresso bar + barista silhouette
    ctx.fillStyle = '#5c3926';
    ctx.fillRect(16, 33, 24, 3);
    ctx.fillStyle = '#241c18';
    ctx.fillRect(21, 29, 3, 4);
    ctx.fillStyle = '#a3b8c2';
    ctx.fillRect(28, 30, 5, 3); // gleaming chrome espresso unit
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(36, 29, 3, 3); // maker 3D-printer glow

    // Timber cafe counter ledge & potted bougainvillea planter (x: 44..60, y: 26..40)
    ctx.fillStyle = '#33241d';
    ctx.fillRect(45, 26, 13, 14);
    ctx.fillStyle = '#7eb5c2';
    ctx.fillRect(46, 27, 11, 8);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(47, 30, 9, 4);
    ctx.fillStyle = '#2a4a33';
    ctx.fillRect(62, 30, 8, 7);
    ctx.fillStyle = '#e84393';
    ctx.fillRect(63, 31, 2, 2);
    ctx.fillRect(67, 32, 2, 2);
    ctx.fillStyle = '#7a442e';
    ctx.fillRect(63, 37, 6, 4);

    // Outdoor small wooden bistro stool beside window
    ctx.fillStyle = out;
    ctx.fillRect(16, 38, 7, 4);
    ctx.fillStyle = '#b87648';
    ctx.fillRect(17, 38, 5, 2);

    return canvas;
  }

  function buildOysterGrillStall(atlas, out) {
    // 60x44 matching x:118, y:602, yBase:644
    // Charcoal grill aligned at local (16..34, 24..28) -> world (134..152, 626..630)
    const { canvas, ctx } = atlas.createOffscreen(60, 44);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(3, 38, 54, 5);
    ctx.globalAlpha = 1;

    // Stall frame & warm lantern back wall (x: 5..55, y: 12..41)
    ctx.fillStyle = out;
    ctx.fillRect(5, 13, 50, 28);
    ctx.fillStyle = '#4f2f21';
    ctx.fillRect(6, 14, 48, 16);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(10, 17, 40, 10);
    // Cook silhouette behind grill
    ctx.fillStyle = '#241c18';
    ctx.fillRect(26, 18, 5, 4);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(25, 22, 7, 5);

    // Hanging red coastal night-market lanterns
    ctx.fillStyle = '#e63946';
    ctx.fillRect(12, 18, 4, 5);
    ctx.fillRect(44, 18, 4, 5);
    ctx.fillStyle = '#ffe08a';
    ctx.fillRect(13, 19, 2, 3);
    ctx.fillRect(45, 19, 2, 3);

    // Shaded timber counter body & sunlit serving rail (y: 28..41)
    ctx.fillStyle = '#6e4229';
    ctx.fillRect(6, 29, 48, 11);
    ctx.fillStyle = '#9c623e';
    ctx.fillRect(6, 29, 48, 3);
    ctx.fillStyle = '#e0b082';
    ctx.fillRect(7, 29, 46, 1);

    // Sizzling charcoal oyster grill bed (x: 16..34, y: 24..29) + plump white garlic oysters
    ctx.fillStyle = out;
    ctx.fillRect(16, 24, 19, 6);
    ctx.fillStyle = '#242933';
    ctx.fillRect(17, 25, 17, 4);
    ctx.fillStyle = '#ff6b35';
    ctx.fillRect(18, 27, 15, 2); // glowing embers
    // Garlic oysters on the half-shell
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(19, 25, 3, 2);
    ctx.fillRect(24, 25, 3, 2);
    ctx.fillRect(29, 25, 3, 2);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(20, 25, 1, 1);
    ctx.fillRect(25, 25, 1, 1);
    ctx.fillRect(30, 25, 1, 1);

    // Chilled ice tray of fresh Shajing oysters on right counter
    ctx.fillStyle = out;
    ctx.fillRect(38, 25, 13, 5);
    ctx.fillStyle = '#7dd3fc';
    ctx.fillRect(39, 26, 11, 3);
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(40, 26, 2, 2);
    ctx.fillRect(44, 26, 2, 2);
    ctx.fillRect(47, 26, 2, 2);

    // Sloped coral-and-cream striped night-market canopy (x: 2..58, y: 7..16)
    ctx.fillStyle = out;
    ctx.fillRect(2, 8, 56, 8);
    ctx.fillRect(5, 5, 50, 4);
    for (let ax = 3; ax < 57; ax += 4) {
      const sw = Math.min(4, 57 - ax);
      ctx.fillStyle = ((((ax - 3) / 4) | 0) & 1) === 0 ? '#d94e3f' : '#fdf0d5';
      ctx.fillRect(ax, 9, sw, 6);
      ctx.fillStyle = ((((ax - 3) / 4) | 0) & 1) === 0 ? '#f27868' : '#ffffff';
      ctx.fillRect(ax, 6, sw, 3);
    }

    // Crisp "GRILL" header plaque
    drawSignPlaque(ctx, arch, 14, 1, 32, 8, '#161b26', '#ffe08a', 'GRILL', '#fff8de', out);

    return canvas;
  }

  function buildDroneTechKiosk(atlas, out) {
    // 50x40 matching x:544, y:476, yBase:514
    const { canvas, ctx } = atlas.createOffscreen(50, 40);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.26;
    ctx.fillRect(3, 34, 44, 5);
    ctx.globalAlpha = 1;

    // Futuristic anodized slate-silver & cyan kiosk shell (x: 4..46, y: 10..37)
    ctx.fillStyle = out;
    ctx.fillRect(4, 10, 42, 27);
    ctx.fillStyle = '#253142';
    ctx.fillRect(5, 11, 6, 25); // shaded left side wing
    ctx.fillStyle = '#36475e';
    ctx.fillRect(11, 11, 34, 25);

    // Lower brushed aluminum counter & cyan LED kickstrip (y: 25..36)
    ctx.fillStyle = '#64748b';
    ctx.fillRect(6, 25, 38, 11);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(6, 25, 38, 2);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(7, 34, 36, 1);

    // Backlit tech glass vitrine showing mini drone & operator console (x: 8..42, y: 13..25)
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(8, 13, 34, 12);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(9, 14, 32, 10);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(10, 14, 30, 1);
    // Display quadcopter silhouette inside vitrine
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(14, 18, 8, 3);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(12, 17, 3, 1);
    ctx.fillRect(21, 17, 3, 1);
    ctx.fillRect(17, 20, 2, 2);
    // Telemetry monitor + controller on right
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(28, 16, 10, 6);
    ctx.fillStyle = '#7ef5eb';
    ctx.fillRect(29, 17, 6, 2);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(30, 20, 4, 1);

    // Cantilevered cyber-roof canopy with drone helipad 'H' on right roof wing (x: 1..49, y: 3..12)
    ctx.fillStyle = out;
    ctx.fillRect(1, 4, 48, 8);
    ctx.fillStyle = '#475569';
    ctx.fillRect(2, 5, 46, 6);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(3, 5, 44, 2);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(2, 10, 46, 1);

    // Mini helipad circle & 'H' pad on right roof edge (local 35..45)
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(35, 3, 11, 3);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(36, 4, 9, 1);

    // Illuminated LED badge "UAV"
    drawSignPlaque(ctx, arch, 7, 4, 24, 8, '#0f172a', '#38bdf8', 'UAV', '#7ef5eb', out);

    return canvas;
  }

  function buildTeaLabKiosk(atlas, out) {
    // 48x40 matching x:716, y:476, yBase:514
    const { canvas, ctx } = atlas.createOffscreen(48, 40);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(3, 34, 42, 5);
    ctx.globalAlpha = 1;

    // Minimalist Shenzhen modern craft tea lab shell (x: 4..44, y: 10..37)
    ctx.fillStyle = out;
    ctx.fillRect(4, 10, 40, 27);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(5, 11, 5, 25); // shaded side
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(10, 11, 33, 25);

    // Warm sunlit oak counter & slate kickplate (y: 25..36)
    ctx.fillStyle = '#b57b4e';
    ctx.fillRect(6, 25, 36, 11);
    ctx.fillStyle = '#e0ad7d';
    ctx.fillRect(6, 25, 36, 2);
    ctx.fillStyle = '#334155';
    ctx.fillRect(6, 33, 36, 3);

    // Warm backlit tea lab glass counter with cold-brew glass towers (x: 8..40, y: 13..25)
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(8, 13, 32, 12);
    ctx.fillStyle = '#fae5b4';
    ctx.fillRect(9, 14, 30, 10);
    ctx.fillStyle = '#fff9e6';
    ctx.fillRect(10, 14, 28, 2);
    // Cold-brew amber & matcha tea dispensers + barista
    ctx.fillStyle = '#475569';
    ctx.fillRect(11, 18, 4, 6);
    ctx.fillStyle = '#d97706';
    ctx.fillRect(12, 19, 2, 4);
    ctx.fillStyle = '#475569';
    ctx.fillRect(17, 18, 4, 6);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(18, 19, 2, 4);
    ctx.fillStyle = '#241c18';
    ctx.fillRect(28, 16, 4, 4);
    ctx.fillStyle = '#0f766e';
    ctx.fillRect(27, 20, 6, 4);

    // Potted green bamboo planter by right edge
    ctx.fillStyle = out;
    ctx.fillRect(41, 25, 6, 12);
    ctx.fillStyle = '#334155';
    ctx.fillRect(42, 32, 4, 4);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(42, 26, 2, 6);
    ctx.fillRect(44, 27, 2, 5);

    // Sleek overhanging white-and-teal canopy + "TEA" signboard
    ctx.fillStyle = out;
    ctx.fillRect(2, 4, 44, 8);
    ctx.fillStyle = '#0f766e';
    ctx.fillRect(3, 5, 42, 6);
    ctx.fillStyle = '#2dd4bf';
    ctx.fillRect(3, 5, 42, 2);

    drawSignPlaque(ctx, arch, 12, 3, 24, 8, '#0f172a', '#2dd4bf', 'TEA', '#fff8de', out);

    return canvas;
  }

  function buildHuaqiangArcade(atlas, out) {
    // 90x56 matching x:492, y:590, yBase:644
    // Upper cyber LED matrix marquee sits at local (10..80, 9..17) -> world (502..572, 599..607)
    const { canvas, ctx } = atlas.createOffscreen(90, 56);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(4, 49, 82, 6);
    ctx.globalAlpha = 1;

    // 3/4 Multi-story Huaqiangbei electronics arcade shell (x: 4..86, y: 4..53)
    ctx.fillStyle = out;
    ctx.fillRect(4, 5, 82, 48);
    // Shaded left depth wall & sunlit modern steel-composite facade
    ctx.fillStyle = '#263042';
    ctx.fillRect(5, 6, 8, 46);
    ctx.fillStyle = '#3b4a63';
    ctx.fillRect(13, 6, 72, 46);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(13, 6, 72, 3);

    // Rooftop electronics dishes & AC condensers
    ctx.fillStyle = out;
    ctx.fillRect(16, 1, 12, 5);
    ctx.fillRect(66, 1, 14, 5);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(17, 2, 10, 3);
    ctx.fillRect(67, 2, 12, 3);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(21, 3, 2, 1);

    // Large Cyber LED Matrix Marquee Frame (local x: 10..80, y: 9..18)
    ctx.fillStyle = out;
    ctx.fillRect(10, 9, 70, 9);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(11, 10, 68, 7);
    ctx.fillStyle = '#ec4899';
    ctx.fillRect(11, 10, 68, 1);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(11, 16, 68, 1);
    if (arch) {
      const tw = arch.measureMicroText('HQB TECH');
      arch.drawMicroText(ctx, 'HQB TECH', 11 + Math.floor((68 - tw) * 0.5), 11, '#7ef5eb');
    }

    // Second-floor tinted circuit showroom windows (y: 20..28)
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(15, 20, 66, 8);
    for (let wx = 17; wx <= 71; wx += 11) {
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(wx, 21, 9, 6);
      ctx.fillStyle = '#bae6fd';
      ctx.fillRect(wx + 1, 21, 3, 1);
    }

    // Ground-floor glowing hardware arcade booths & LED display counters (y: 30..51)
    // Left electronics parts showcase
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(15, 31, 24, 18);
    ctx.fillStyle = '#fae5b4';
    ctx.fillRect(16, 32, 22, 11);
    // Colorful GPU / motherboard / retro console shelves
    ctx.fillStyle = '#10b981'; ctx.fillRect(17, 34, 6, 3);
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(25, 34, 6, 3);
    ctx.fillStyle = '#f43f8e'; ctx.fillRect(32, 34, 5, 3);
    ctx.fillStyle = '#475569'; ctx.fillRect(16, 43, 22, 6);

    // Center automatic glass arcade entrance (x: 41..55, y: 31..52)
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(41, 31, 14, 21);
    ctx.fillStyle = '#7dd3fc';
    ctx.fillRect(42, 32, 12, 19);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(44, 37, 8, 14);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(43, 33, 2, 2);

    // Right LED display & retro handheld booth (x: 57..81, y: 31..49)
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(57, 31, 24, 18);
    ctx.fillStyle = '#fae5b4';
    ctx.fillRect(58, 32, 22, 11);
    ctx.fillStyle = '#a855f7'; ctx.fillRect(60, 34, 7, 4);
    ctx.fillStyle = '#f59e0b'; ctx.fillRect(69, 34, 8, 4);
    ctx.fillStyle = '#475569'; ctx.fillRect(58, 43, 22, 6);

    // Electric cyan awning strip above ground booths (y: 28..31)
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(14, 28, 68, 3);
    ctx.fillStyle = '#7ef5eb';
    ctx.fillRect(14, 28, 68, 1);

    return canvas;
  }

  function buildRoboticsShowroom(atlas, out) {
    // 78x52 matching x:684, y:594, yBase:644
    const { canvas, ctx } = atlas.createOffscreen(78, 52);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(4, 45, 70, 5);
    ctx.globalAlpha = 1;

    // Sleek white-and-slate AI Robotics showroom structure (x: 4..74, y: 6..49)
    ctx.fillStyle = out;
    ctx.fillRect(4, 6, 70, 43);
    ctx.fillStyle = '#475569';
    ctx.fillRect(5, 7, 7, 41); // shaded side
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(12, 7, 61, 41);
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(12, 7, 61, 3);

    // Rooftop comms dome & satellite array
    ctx.fillStyle = out;
    ctx.fillRect(54, 2, 12, 5);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(55, 3, 10, 3);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(59, 1, 2, 2);

    // Crisp "AI LAB" fascia header (x: 16..68, y: 9..17)
    drawSignPlaque(ctx, arch, 18, 9, 48, 8, '#0f172a', '#38bdf8', 'AI LAB', '#7ef5eb', out);

    // Panoramic dark-framed showroom curtain glass displaying robotic arm & humanoid bot (x: 14..70, y: 18..46)
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(14, 18, 56, 28);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(15, 19, 36, 25);
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(16, 19, 34, 2); // crisp top glass sheen

    // Articulated orange/white industrial robot arm on pedestal (x: 19..33)
    ctx.fillStyle = '#475569';
    ctx.fillRect(20, 38, 10, 6);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(23, 31, 4, 7);
    ctx.fillRect(25, 25, 6, 4);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(29, 24, 3, 2);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(31, 24, 2, 1);

    // Humanoid AI companion robot with glowing cyan visor (x: 37..47)
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(39, 25, 6, 5); // head
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(40, 27, 4, 2); // glowing cyan eye visor
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(38, 30, 8, 9); // torso
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(41, 32, 2, 3); // chest core
    ctx.fillStyle = '#64748b';
    ctx.fillRect(39, 39, 2, 5);
    ctx.fillRect(43, 39, 2, 5);

    // Right glass showroom entry door (x: 53..68, y: 20..47)
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(54, 20, 14, 26);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(56, 29, 10, 16);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(55, 21, 3, 2);

    return canvas;
  }

  function buildSeaWorldBar(atlas, out) {
    // 80x46 matching x:896, y:482, yBase:526
    const { canvas, ctx } = atlas.createOffscreen(80, 46);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(3, 40, 74, 5);
    ctx.globalAlpha = 1;

    // Rooftop nautical railing & festooned Edison bulbs (y: 2..9)
    ctx.fillStyle = out;
    ctx.fillRect(5, 3, 70, 2);
    ctx.fillRect(5, 4, 2, 6);
    ctx.fillRect(39, 4, 2, 6);
    ctx.fillRect(73, 4, 2, 6);
    for (let bx = 10; bx < 70; bx += 7) {
      ctx.fillStyle = (bx & 1) === 0 ? '#ffe599' : '#38bdf8';
      ctx.fillRect(bx, 6 + ((bx >> 2) & 1), 2, 2);
    }

    // Nautical timber & navy maritime craft bar pavilion (x: 4..76, y: 10..42)
    ctx.fillStyle = out;
    ctx.fillRect(4, 10, 72, 32);
    ctx.fillStyle = '#1e3a5f';
    ctx.fillRect(5, 11, 50, 30);
    // Vertical maritime ribs
    ctx.fillStyle = '#142640';
    for (let rx = 9; rx < 53; rx += 5) {
      ctx.fillRect(rx, 11, 1, 30);
    }
    // Warm cedar side deck wing on right (x: 55..75)
    ctx.fillStyle = '#8c4e2d';
    ctx.fillRect(55, 11, 20, 30);
    ctx.fillStyle = '#b87148';
    ctx.fillRect(55, 11, 20, 3);
    // Porthole window on cedar wing
    ctx.fillStyle = out;
    ctx.fillRect(61, 20, 8, 8);
    ctx.fillStyle = '#eab308';
    ctx.fillRect(62, 21, 6, 6);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(63, 22, 4, 4);

    // Illuminated neon "SEA BAR" fascia sign (x: 14..52, y: 10..17)
    drawSignPlaque(ctx, arch, 14, 10, 38, 7, '#0f172a', '#38bdf8', 'SEA BAR', '#ffe294', out);

    // Open warm-lit waterfront craft bar hatch & bartender (x: 8..52, y: 18..31)
    ctx.fillStyle = '#161b26';
    ctx.fillRect(8, 18, 44, 12);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(9, 19, 42, 10);
    // Backlit bottle shelves + beer tap tower
    ctx.fillStyle = '#472d1c';
    ctx.fillRect(10, 22, 18, 1);
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(11, 20, 2, 2);
    ctx.fillStyle = '#f43f8e'; ctx.fillRect(15, 20, 2, 2);
    ctx.fillStyle = '#10b981'; ctx.fillRect(19, 20, 2, 2);
    ctx.fillStyle = '#eab308'; ctx.fillRect(23, 20, 2, 2);
    // Bartender + brass taps
    ctx.fillStyle = '#241c18';
    ctx.fillRect(33, 20, 4, 4);
    ctx.fillStyle = '#1e3a5f';
    ctx.fillRect(32, 24, 6, 5);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(43, 22, 5, 7);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(42, 22, 7, 2);

    // Bar counter ledge & 3 front maritime barstools (y: 30..42)
    ctx.fillStyle = out;
    ctx.fillRect(7, 30, 46, 4);
    ctx.fillStyle = '#d49d6a';
    ctx.fillRect(8, 31, 44, 2);
    const stools = [13, 28, 43];
    for (let i = 0; i < stools.length; i++) {
      const sx = stools[i];
      ctx.fillStyle = out;
      ctx.fillRect(sx, 34, 6, 7);
      ctx.fillStyle = '#e06448';
      ctx.fillRect(sx + 1, 34, 4, 2);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(sx + 2, 36, 2, 4);
    }

    return canvas;
  }

  function buildMiniStore24H(atlas, out) {
    // 44x42 matching x:1180, y:488, yBase:528
    const { canvas, ctx } = atlas.createOffscreen(44, 42);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(3, 36, 38, 5);
    ctx.globalAlpha = 1;

    // 3/4 outer convenience store shell (x: 3..41, y: 5..39)
    ctx.fillStyle = out;
    ctx.fillRect(3, 5, 38, 34);
    ctx.fillStyle = '#475569';
    ctx.fillRect(4, 6, 6, 32); // shaded left wall
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(10, 6, 30, 4);

    // Rooftop compact HVAC unit
    ctx.fillStyle = out;
    ctx.fillRect(25, 2, 10, 5);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(26, 3, 8, 3);
    ctx.fillStyle = '#334155';
    ctx.fillRect(27, 4, 2, 1);

    // Glowing Shenzhen smart "24H" fascia sign (x: 10..40, y: 10..18)
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(10, 10, 30, 8);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(10, 10, 30, 2);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(10, 16, 30, 2);
    if (arch) {
      const tw = arch.measureMicroText('MART');
      arch.drawMicroText(ctx, 'MART', 10 + Math.floor((30 - tw) * 0.5), 11, '#fff8de');
    }

    // Striped cyan-and-white awning (y: 18..22)
    ctx.fillStyle = out;
    ctx.fillRect(9, 18, 32, 4);
    for (let ax = 10; ax < 40; ax += 3) {
      const sw = Math.min(3, 40 - ax);
      ctx.fillStyle = ((((ax - 10) / 3) | 0) & 1) === 0 ? '#0284c7' : '#f8fafc';
      ctx.fillRect(ax, 19, sw, 2);
    }

    // Bright glass storefront + beverage cooler & snack shelves (y: 22..38)
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(10, 22, 30, 16);
    ctx.fillStyle = '#fae5b4';
    ctx.fillRect(11, 23, 18, 13);
    ctx.fillStyle = '#fff9de';
    ctx.fillRect(12, 23, 16, 2);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(12, 25, 6, 10);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(13, 26, 2, 2);
    ctx.fillStyle = '#475569';
    ctx.fillRect(19, 27, 9, 1);
    ctx.fillRect(19, 31, 9, 1);
    ctx.fillStyle = '#f43f5e'; ctx.fillRect(20, 25, 7, 2);
    ctx.fillStyle = '#22c55e'; ctx.fillRect(20, 29, 7, 2);
    ctx.fillStyle = '#eab308'; ctx.fillRect(20, 32, 7, 2);

    // Automatic sliding glass door (x: 31..39)
    ctx.fillStyle = '#334155';
    ctx.fillRect(31, 23, 8, 15);
    ctx.fillStyle = '#7dd3fc';
    ctx.fillRect(32, 24, 6, 12);
    ctx.fillStyle = '#fae5b4';
    ctx.fillRect(33, 29, 4, 6);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(33, 25, 2, 1);

    return canvas;
  }

  function buildCoconutChickenStall(atlas, out) {
    // 60x46 matching x:988, y:600, yBase:644
    // Hotpot aligned at local (20..34, 25..29) -> world (1008..1022, 625..629)
    const { canvas, ctx } = atlas.createOffscreen(60, 46);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(3, 40, 54, 5);
    ctx.globalAlpha = 1;

    // Tropical timber pavilion frame (x: 5..55, y: 13..43)
    ctx.fillStyle = out;
    ctx.fillRect(5, 13, 50, 30);
    ctx.fillStyle = '#4a3122';
    ctx.fillRect(6, 14, 48, 17);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(10, 18, 40, 11);

    // Hanging glowing yellow-green tropical lanterns
    ctx.fillStyle = '#10b981';
    ctx.fillRect(12, 19, 4, 5);
    ctx.fillRect(44, 19, 4, 5);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(13, 20, 2, 3);
    ctx.fillRect(45, 20, 2, 3);

    // Warm bamboo-slatted serving counter (y: 30..42)
    ctx.fillStyle = '#784829';
    ctx.fillRect(6, 30, 48, 12);
    ctx.fillStyle = '#ad6f42';
    ctx.fillRect(6, 30, 48, 3);
    ctx.fillStyle = '#e8c496';
    ctx.fillRect(7, 30, 46, 1);

    // Simmering stainless Coconut Chicken hotpot at (20..34, 25..29)
    ctx.fillStyle = out;
    ctx.fillRect(20, 25, 14, 6);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(21, 27, 12, 3);
    ctx.fillStyle = '#fefce8';
    ctx.fillRect(22, 26, 10, 2); // creamy coconut broth!
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(24, 26, 3, 1); // chicken & water chestnut garnish

    // Stack of fresh green coconuts on left & right counter
    ctx.fillStyle = out;
    ctx.fillRect(9, 25, 8, 6);
    ctx.fillRect(40, 25, 10, 6);
    ctx.fillStyle = '#16a34a';
    ctx.fillRect(10, 26, 3, 4);
    ctx.fillRect(13, 27, 3, 3);
    ctx.fillRect(41, 26, 4, 4);
    ctx.fillRect(45, 26, 4, 4);
    ctx.fillStyle = '#86efac';
    ctx.fillRect(11, 26, 1, 1);
    ctx.fillRect(42, 26, 1, 1);

    // Tropical green-and-cream striped palm awning (y: 6..16)
    ctx.fillStyle = out;
    ctx.fillRect(2, 8, 56, 8);
    ctx.fillRect(5, 5, 50, 4);
    for (let ax = 3; ax < 57; ax += 4) {
      const sw = Math.min(4, 57 - ax);
      ctx.fillStyle = ((((ax - 3) / 4) | 0) & 1) === 0 ? '#15803d' : '#fef3c7';
      ctx.fillRect(ax, 9, sw, 6);
      ctx.fillStyle = ((((ax - 3) / 4) | 0) & 1) === 0 ? '#22c55e' : '#ffffff';
      ctx.fillRect(ax, 6, sw, 3);
    }

    drawSignPlaque(ctx, arch, 11, 1, 38, 8, '#14261c', '#86efac', 'COCONUT', '#fef9c3', out);

    return canvas;
  }

  function buildSeafoodBbqStall(atlas, out) {
    // 58x46 matching x:1118, y:600, yBase:644
    // Charcoal grill aligned at local (16..34, 25..29) -> world (1134..1152, 625..629)
    const { canvas, ctx } = atlas.createOffscreen(58, 46);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(3, 40, 52, 5);
    ctx.globalAlpha = 1;

    // Dongmen BBQ stall frame & lit interior (x: 5..53, y: 13..43)
    ctx.fillStyle = out;
    ctx.fillRect(5, 13, 48, 30);
    ctx.fillStyle = '#3b241d';
    ctx.fillRect(6, 14, 46, 17);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(9, 18, 40, 11);

    // Hanging red BBQ lanterns
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(11, 19, 4, 5);
    ctx.fillRect(43, 19, 4, 5);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(12, 20, 2, 3);
    ctx.fillRect(44, 20, 2, 3);

    // Counter base & stainless trim (y: 30..42)
    ctx.fillStyle = '#475569';
    ctx.fillRect(6, 30, 46, 12);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(6, 30, 46, 3);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(7, 30, 44, 1);

    // Glowing charcoal skewer grill bed at (16..34, 25..29)
    ctx.fillStyle = out;
    ctx.fillRect(16, 25, 19, 6);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(17, 26, 17, 4);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(18, 28, 15, 2); // hot coals
    // Sizzling prawn & squid skewers
    ctx.fillStyle = '#fb7185';
    ctx.fillRect(19, 26, 3, 2);
    ctx.fillRect(24, 26, 3, 2);
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(29, 26, 3, 2);

    // Iced seafood skewer display tray on right (x: 37..50)
    ctx.fillStyle = out;
    ctx.fillRect(37, 25, 13, 6);
    ctx.fillStyle = '#7dd3fc';
    ctx.fillRect(38, 26, 11, 4);
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(39, 27, 3, 2);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(44, 27, 3, 2);

    // Coral-amber night market awning (y: 6..16)
    ctx.fillStyle = out;
    ctx.fillRect(2, 8, 54, 8);
    ctx.fillRect(5, 5, 48, 4);
    for (let ax = 3; ax < 55; ax += 4) {
      const sw = Math.min(4, 55 - ax);
      ctx.fillStyle = ((((ax - 3) / 4) | 0) & 1) === 0 ? '#ea580c' : '#fef3c7';
      ctx.fillRect(ax, 9, sw, 6);
      ctx.fillStyle = ((((ax - 3) / 4) | 0) & 1) === 0 ? '#fb923c' : '#ffffff';
      ctx.fillRect(ax, 6, sw, 3);
    }

    drawSignPlaque(ctx, arch, 11, 1, 36, 8, '#161b26', '#fb923c', 'SEAFOOD', '#fff8de', out);

    return canvas;
  }

  function buildShekouHighSpeedFerry(atlas, out) {
    // 72x24 sleek white-and-cyan Shekou Cruise catamaran fast ferry (facing right)
    const { canvas, ctx } = atlas.createOffscreen(72, 24);

    // Radar mast & navigation light on upper deck (x: 30..40, y: 0..6)
    ctx.fillStyle = out;
    ctx.fillRect(32, 0, 2, 5);
    ctx.fillRect(28, 2, 10, 2);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(30, 2, 6, 1);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(32, 0, 2, 1);

    // Upper panoramic bridge & sunlit observation deck (x: 16..52, y: 5..11)
    ctx.fillStyle = out;
    ctx.fillRect(16, 5, 36, 7);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(17, 6, 33, 5);
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(18, 6, 26, 2);
    // Angled dark cockpit windshield on right bow
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(42, 7, 8, 3);
    ctx.fillStyle = '#7ef5eb';
    ctx.fillRect(43, 8, 6, 1);

    // Main passenger saloon deck with warm glowing cabin windows (x: 8..60, y: 11..17)
    ctx.fillStyle = out;
    ctx.fillRect(8, 11, 53, 7);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(9, 12, 50, 5);
    ctx.fillStyle = '#ffe08a';
    for (let wx = 12; wx <= 48; wx += 6) {
      ctx.fillRect(wx, 13, 4, 2);
    }
    ctx.fillStyle = '#7ef5eb';
    ctx.fillRect(52, 13, 6, 2); // forward lounge glass

    // Sleek catamaran wave-piercing white hull & cyan livery stripe (x: 2..69, y: 16..23)
    ctx.fillStyle = out;
    ctx.fillRect(2, 16, 65, 7);
    ctx.fillRect(65, 17, 5, 4); // sharp wave-piercing bow prow
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(3, 17, 63, 3);
    ctx.fillRect(65, 18, 4, 2);
    // Signature Shekou electric cyan & coral stripe
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(4, 19, 62, 1);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(4, 20, 62, 2);
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(5, 22, 60, 1);
    // Warm bow navigation lamp
    ctx.fillStyle = '#ffe680';
    ctx.fillRect(67, 18, 2, 1);

    return canvas;
  }

  function buildDeliveryDrone(atlas, out) {
    // 22x14 autonomous Shenzhen delivery quadcopter with parcel box
    const { canvas, ctx } = atlas.createOffscreen(22, 14);

    // Four spinning rotor discs at outer arms (y: 1..3)
    ctx.fillStyle = out;
    ctx.fillRect(0, 1, 7, 2);
    ctx.fillRect(15, 1, 7, 2);
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(1, 1, 5, 1);
    ctx.fillRect(16, 1, 5, 1);

    // Carbon-slate rotor struts & central aerodynamic body (y: 3..8)
    ctx.fillStyle = out;
    ctx.fillRect(3, 3, 16, 4);
    ctx.fillRect(7, 2, 8, 6);
    ctx.fillStyle = '#475569';
    ctx.fillRect(4, 4, 14, 2);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(8, 3, 6, 3);
    // Glowing cyan flight LED & optical sensor eye
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(10, 4, 2, 2);
    ctx.fillStyle = '#f43f8e';
    ctx.fillRect(4, 4, 1, 1);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(17, 4, 1, 1);

    // Slung insulated amber-and-white delivery parcel box & landing skids (y: 7..13)
    ctx.fillStyle = out;
    ctx.fillRect(6, 8, 10, 6);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(7, 9, 8, 4);
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(8, 9, 6, 1);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(10, 10, 2, 2);

    return canvas;
  }

  function buildRoboShuttle(atlas, out) {
    // 34x18 futuristic Shenzhen autonomous robo-shuttle pod (facing right)
    const { canvas, ctx } = atlas.createOffscreen(34, 18);

    // Rooftop spinning LiDAR sensor dome puck (x: 13..21, y: 0..3)
    ctx.fillStyle = out;
    ctx.fillRect(13, 0, 8, 3);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(14, 1, 6, 2);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(16, 1, 2, 1);

    // Rounded aerodynamic pearl-white & electric-cyan body (x: 1..33, y: 3..16)
    ctx.fillStyle = out;
    ctx.fillRect(2, 3, 30, 13);
    ctx.fillRect(1, 5, 32, 10);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(3, 4, 28, 10);
    ctx.fillRect(2, 6, 30, 7);
    // Sunlit white top roof highlight
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(4, 4, 26, 2);

    // Continuous panoramic tinted cabin glass (x: 3..30, y: 6..10)
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(3, 6, 27, 4);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(5, 7, 6, 2);
    ctx.fillRect(13, 7, 7, 2);
    ctx.fillStyle = '#7ef5eb';
    ctx.fillRect(22, 7, 7, 2);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(6, 7, 2, 1);
    ctx.fillRect(23, 7, 3, 1);

    // Electric cyan lower cyber livery & side door seam
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(2, 11, 30, 3);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(3, 11, 28, 1);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(16, 6, 1, 8);

    // Recessed smart wheel arches & alloy wheels (y: 14..18)
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(5, 14, 6, 4);
    ctx.fillRect(23, 14, 6, 4);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(7, 15, 2, 2);
    ctx.fillRect(25, 15, 2, 2);

    // Bright cyan-white LED headlights & red rear lights
    ctx.fillStyle = '#e0f2fe';
    ctx.fillRect(31, 10, 2, 2);
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(1, 10, 2, 2);

    return canvas;
  }

  world.buildSprites = function (atlas, cfg) {
    const out = (cfg && cfg.palette && cfg.palette.outline) ? cfg.palette.outline : '#12161f';

    // Rebuild every offscreen sprite cleanly from scratch for disposeWorld() safety
    atlas.props.nantouGate          = buildNantouGate(atlas, out);
    atlas.props.nantouMakerCafe     = buildNantouMakerCafe(atlas, out);
    atlas.props.oysterGrillStall    = buildOysterGrillStall(atlas, out);
    atlas.props.droneTechKiosk      = buildDroneTechKiosk(atlas, out);
    atlas.props.teaLabKiosk         = buildTeaLabKiosk(atlas, out);
    atlas.props.huaqiangArcade      = buildHuaqiangArcade(atlas, out);
    atlas.props.roboticsShowroom    = buildRoboticsShowroom(atlas, out);
    atlas.props.seaWorldBar         = buildSeaWorldBar(atlas, out);
    atlas.props.miniStore24H        = buildMiniStore24H(atlas, out);
    atlas.props.coconutChickenStall = buildCoconutChickenStall(atlas, out);
    atlas.props.seafoodBbqStall     = buildSeafoodBbqStall(atlas, out);

    atlas.worldSprites.shekouHighSpeedFerry = buildShekouHighSpeedFerry(atlas, out);
    atlas.worldSprites.deliveryDrone        = buildDeliveryDrone(atlas, out);
    atlas.worldSprites.roboShuttle          = buildRoboShuttle(atlas, out);
  };
})(window);
