/* ==========================================================================
   World Pack: Shanghai — sprites.js
   High-Detail Cached Offscreen 16-Bit Pixel Sprites:
   - 12 Foreground Props (atlas.props):
     peaceHotel, hsbcDome, customsHouse, bundSignalTower, sightseeingKiosk,
     nanjingTramStop, shikumenGate, wutongCafe, huxintingPavilion,
     xiaolongbaoShop, shengjianStall, miniStore24H
   - 3 Moving World Sprites (atlas.worldSprites):
     huangpuCruiseShip (78x28), cargoBarge (68x18), dingDingTram (42x20)
   Rebuilt cleanly from scratch on every buildSprites() call for
   SpriteAtlas.disposeWorld() 0x0 cache re-entry safety.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.Worlds || !PixelCity.Worlds.shanghai) return;
  const world = PixelCity.Worlds.shanghai;

  function fillPolyInt(ctx, du, pts, col) {
    if (!pts || pts.length < 3) return;
    ctx.fillStyle = col;
    if (du && typeof du.fillPoly === 'function') {
      du.fillPoly(ctx, pts);
      return;
    }
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.fill();
  }

  function fillEllipseInt(ctx, du, cx, cy, rx, ry, col) {
    ctx.fillStyle = col;
    if (du && typeof du.fillPixelEllipse === 'function') {
      du.fillPixelEllipse(ctx, cx, cy, rx, ry);
      return;
    }
    for (let dy = -ry; dy <= ry; dy += 2) {
      const ratio = dy / Math.max(1, ry);
      const span = Math.floor(rx * Math.sqrt(Math.max(0, 1 - ratio * ratio)));
      if (span > 0) ctx.fillRect(cx - span, cy + dy, span * 2, 2);
    }
  }

  function fillDiscInt(ctx, du, cx, cy, r, col) {
    ctx.fillStyle = col;
    if (du && typeof du.fillPixelDisc1px === 'function') {
      du.fillPixelDisc1px(ctx, cx, cy, r);
      return;
    }
    for (let dy = -r; dy <= r; dy++) {
      const span = Math.floor(Math.sqrt(Math.max(0, r * r - dy * dy)));
      if (span > 0) ctx.fillRect(cx - span, cy + dy, span * 2, 1);
    }
  }

  function drawSpriteSignPlaque(ctx, arch, text, cx, y, bg, trim, textCol, out) {
    if (!arch) return;
    const tw = arch.measureMicroText(text);
    const innerW = tw + 4;
    const boxW = innerW + 2;
    const bx = Math.round(cx - boxW * 0.5);
    const by = Math.round(y);
    ctx.fillStyle = out;
    ctx.fillRect(bx, by, boxW, 9);
    ctx.fillStyle = bg;
    ctx.fillRect(bx + 1, by + 1, innerW, 7);
    ctx.fillStyle = trim;
    ctx.fillRect(bx + 1, by + 1, innerW, 1);
    ctx.fillRect(bx + 1, by + 7, innerW, 1);
    arch.drawMicroText(ctx, text, bx + 3, by + 2, textCol);
  }

  function buildPeaceHotel(atlas, out) {
    // 96x78 matching x:32, y:444, yBase:520 (footprint x:34..126, y:446..520)
    const { canvas, ctx } = atlas.createOffscreen(96, 78);
    const du = PixelCity.DrawUtils;
    const arch = PixelCity.ArchKit;
    const x = 2;
    const w = 92;
    const cx = 48;
    const baseY = 76;
    const mainTop = 36;

    // Ground ambient shadow
    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(x, baseY - 1, w + 2, 3);
    ctx.globalAlpha = 1;

    // Main 4-story limestone Art Deco mass (ly: 36..76)
    ctx.fillStyle = out;
    ctx.fillRect(x - 1, mainTop - 1, w + 2, baseY - mainTop + 1);
    ctx.fillStyle = '#cfc0ad';
    ctx.fillRect(x, mainTop, 64, baseY - mainTop);
    ctx.fillStyle = '#8f8176';
    ctx.fillRect(x + 64, mainTop, w - 64, baseY - mainTop);
    ctx.fillStyle = '#f2e6d4';
    ctx.fillRect(x, mainTop, 2, baseY - mainTop);
    ctx.fillRect(x, mainTop, w, 2);

    // Stepped central tower shaft (lx: 26..70, ly: 22..36)
    ctx.fillStyle = out;
    ctx.fillRect(25, 21, 46, 16);
    ctx.fillStyle = '#dfd0be';
    ctx.fillRect(26, 22, 28, 14);
    ctx.fillStyle = '#99897c';
    ctx.fillRect(54, 22, 16, 14);

    // Iconic Emerald-Copper Oxidized Pyramid Roof (ly: 6..23)
    fillPolyInt(ctx, du, [[22, 23], [cx, 6], [74, 23]], out);
    fillPolyInt(ctx, du, [[24, 22], [cx, 7], [cx, 22]], '#5cb39c');
    fillPolyInt(ctx, du, [[cx, 22], [cx, 7], [72, 22]], '#265c53');
    if (du && typeof du.drawLineThick === 'function') {
      du.drawLineThick(ctx, 24, 22, cx, 7, 1, '#9be0cc');
    }
    ctx.fillStyle = '#ffd97d';
    ctx.fillRect(cx - 1, 2, 2, 5); // gilded spire finial

    // Vertical Art Deco stone piers & warm glowing arched hotel windows
    for (let wx = x + 5; wx < x + w - 7; wx += 10) {
      ctx.fillStyle = '#241b21';
      ctx.fillRect(wx, mainTop + 7, 5, 8);
      ctx.fillRect(wx, mainTop + 18, 5, 8);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(wx + 1, mainTop + 8, 3, 6);
      ctx.fillRect(wx + 1, mainTop + 19, 3, 6);
      ctx.fillStyle = wx < x + 64 ? '#ebe0ce' : '#73655e';
      ctx.fillRect(wx + 7, mainTop + 4, 2, 26);
    }

    // Peace Jazz Lounge warm illuminated brass canopy & entrance (ly: 58..76)
    ctx.fillStyle = out;
    ctx.fillRect(cx - 24, 58, 48, 18);
    ctx.fillStyle = '#33221d';
    ctx.fillRect(cx - 22, 60, 44, 15);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(cx - 18, 63, 36, 11);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(cx - 10, 65, 20, 8);
    ctx.fillStyle = '#e8ba56';
    ctx.fillRect(cx - 25, 57, 50, 2);

    // Crisp building signage directly on sprite
    drawSpriteSignPlaque(ctx, arch, 'PEACE HOTEL', cx, 23, '#142420', '#5cb39c', '#fff6d8', out);
    drawSpriteSignPlaque(ctx, arch, 'PEACE JAZZ', cx, 47, '#261816', '#f2c85c', '#ffe694', out);

    return canvas;
  }

  function buildHsbcDome(atlas, out) {
    // 114x68 matching x:136, y:454, yBase:520 (footprint x:138..248, y:456..520)
    const { canvas, ctx } = atlas.createOffscreen(114, 68);
    const du = PixelCity.DrawUtils;
    const arch = PixelCity.ArchKit;
    const x = 2;
    const w = 110;
    const cx = 57;
    const baseY = 66;
    const mainTop = 28;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(x, baseY - 1, w + 2, 3);
    ctx.globalAlpha = 1;

    // Neoclassical granite palace body (ly: 28..66)
    ctx.fillStyle = out;
    ctx.fillRect(x - 1, mainTop - 1, w + 2, baseY - mainTop + 1);
    ctx.fillStyle = '#d4c6b4';
    ctx.fillRect(x, mainTop, 80, baseY - mainTop);
    ctx.fillStyle = '#8f8176';
    ctx.fillRect(x + 80, mainTop, w - 80, baseY - mainTop);
    ctx.fillStyle = '#f5e8d6';
    ctx.fillRect(x, mainTop, 2, baseY - mainTop);
    ctx.fillRect(x, mainTop, w, 2);

    // Octagonal drum & iconic emerald-bronze neoclassical dome (cx=57, ly=4..28)
    ctx.fillStyle = out;
    ctx.fillRect(cx - 20, 16, 40, 13);
    ctx.fillStyle = '#e3d5c3';
    ctx.fillRect(cx - 19, 17, 24, 11);
    ctx.fillStyle = '#9c8d80';
    ctx.fillRect(cx + 5, 17, 14, 11);
    ctx.fillStyle = '#fae09e';
    for (let dx = cx - 15; dx <= cx + 11; dx += 6) {
      ctx.fillRect(dx, 19, 3, 6);
    }

    fillEllipseInt(ctx, du, cx, 16, 17, 11, out);
    fillEllipseInt(ctx, du, cx, 16, 16, 10, '#2a5752');
    fillEllipseInt(ctx, du, cx - 3, 15, 11, 8, '#4e9185');
    fillEllipseInt(ctx, du, cx - 6, 13, 6, 4, '#87c9bc');
    ctx.fillStyle = '#ffd97d';
    ctx.fillRect(cx - 1, 2, 2, 4);

    // Classical triangular pediment & Corinthian columns
    fillPolyInt(ctx, du, [[cx - 24, 30], [cx, 22], [cx + 24, 30]], out);
    fillPolyInt(ctx, du, [[cx - 21, 30], [cx, 24], [cx + 21, 30]], '#efe2d0');

    for (let wx = x + 6; wx < x + w - 8; wx += 10) {
      ctx.fillStyle = '#241b21';
      ctx.fillRect(wx, mainTop + 7, 5, 10);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(wx + 1, mainTop + 8, 3, 8);
    }

    // Grand arched triple banking portal & colonnade
    ctx.fillStyle = '#332422';
    ctx.fillRect(cx - 20, 44, 40, 21);
    for (let ax = cx - 17; ax <= cx + 11; ax += 11) {
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(ax, 47, 6, 16);
      ctx.fillStyle = '#f2e6d4';
      ctx.fillRect(ax - 3, 44, 2, 21);
    }
    ctx.fillStyle = '#f2e6d4';
    ctx.fillRect(cx + 18, 44, 2, 21);

    // Crisp HSBC plaque
    drawSpriteSignPlaque(ctx, arch, 'HSBC', cx, 19, '#24161a', '#d9544f', '#fff8de', out);

    return canvas;
  }

  function buildCustomsHouse(atlas, out) {
    // 90x88 matching x:258, y:434, yBase:520 (footprint x:260..346, y:436..520)
    const { canvas, ctx } = atlas.createOffscreen(90, 88);
    const du = PixelCity.DrawUtils;
    const arch = PixelCity.ArchKit;
    const x = 2;
    const w = 86;
    const cx = 45;
    const baseY = 86;
    const mainTop = 46;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(x, baseY - 1, w + 2, 3);
    ctx.globalAlpha = 1;

    // Neoclassical granite base hall (ly: 46..86)
    ctx.fillStyle = out;
    ctx.fillRect(x - 1, mainTop - 1, w + 2, baseY - mainTop + 1);
    ctx.fillStyle = '#cbbba8';
    ctx.fillRect(x, mainTop, 60, baseY - mainTop);
    ctx.fillStyle = '#87786e';
    ctx.fillRect(x + 60, mainTop, w - 60, baseY - mainTop);
    ctx.fillStyle = '#f2e6d4';
    ctx.fillRect(x, mainTop, 2, baseY - mainTop);
    ctx.fillRect(x, mainTop, w, 2);

    // Doric columns & glowing arched entrance
    for (let wx = x + 6; wx < x + w - 8; wx += 11) {
      ctx.fillStyle = '#241b21';
      ctx.fillRect(wx, mainTop + 8, 5, 11);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(wx + 1, mainTop + 9, 3, 9);
    }
    ctx.fillStyle = '#2e2124';
    ctx.fillRect(cx - 16, 67, 32, 18);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(cx - 12, 70, 24, 14);
    ctx.fillStyle = '#e8dcc8';
    ctx.fillRect(cx - 18, 65, 3, 20);
    ctx.fillRect(cx - 6,  65, 2, 20);
    ctx.fillRect(cx + 4,  65, 2, 20);
    ctx.fillRect(cx + 15, 65, 3, 20);

    // Soaring "Big Ching" Square Clock Tower Shaft (cx=45, ly: 16..46)
    ctx.fillStyle = out;
    ctx.fillRect(cx - 13, 16, 26, 31);
    ctx.fillStyle = '#dfd0be';
    ctx.fillRect(cx - 12, 17, 16, 29);
    ctx.fillStyle = '#99897c';
    ctx.fillRect(cx + 4, 17, 8, 29);
    ctx.fillStyle = '#fff0d8';
    ctx.fillRect(cx - 12, 17, 1, 29);

    // Glowing circular clock face centered at (45, 29) -> world (303, 463)
    fillDiscInt(ctx, du, cx, 29, 7, out);
    fillDiscInt(ctx, du, cx, 29, 6, '#fff6d6');
    ctx.fillStyle = out;
    ctx.fillRect(cx, 25, 1, 5);
    ctx.fillRect(cx, 29, 4, 1);

    // Tiered copper-bronze belfry cupola & spire (ly: 2..17)
    ctx.fillStyle = out;
    ctx.fillRect(cx - 9, 11, 18, 6);
    ctx.fillStyle = '#4e9185';
    ctx.fillRect(cx - 8, 12, 10, 4);
    ctx.fillStyle = '#265c53';
    ctx.fillRect(cx + 2, 12, 6, 4);
    fillPolyInt(ctx, du, [[cx - 8, 12], [cx, 5], [cx + 8, 12]], out);
    fillPolyInt(ctx, du, [[cx - 6, 11], [cx, 6], [cx, 11]], '#6ec2ad');
    fillPolyInt(ctx, du, [[cx, 11], [cx, 6], [cx + 6, 11]], '#2a5c53');
    ctx.fillStyle = '#ffd97d';
    ctx.fillRect(cx - 1, 2, 2, 4);

    // Crisp CUSTOMS plaque below clock face
    drawSpriteSignPlaque(ctx, arch, 'CUSTOMS', cx, 38, '#1a2026', '#e8c468', '#fff6d8', out);

    return canvas;
  }

  function buildBundSignalTower(atlas, out) {
    // 44x48 matching x:318, y:388, yBase:434
    const { canvas, ctx } = atlas.createOffscreen(44, 48);

    // Soft dusk drop shadow beneath stone plinth
    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(6, 42, 32, 5);
    ctx.globalAlpha = 1;

    // Granite terraced plinth (y: 38..46)
    ctx.fillStyle = out;
    ctx.fillRect(7, 38, 30, 8);
    ctx.fillStyle = '#9e8f82';
    ctx.fillRect(8, 39, 28, 6);
    ctx.fillStyle = '#d4c4b2';
    ctx.fillRect(8, 39, 28, 2);
    ctx.fillStyle = '#6e6056';
    ctx.fillRect(28, 41, 8, 4);

    // Red-and-grey brick cylindrical/octagonal Gutzlaff Signal Tower shaft (x: 11..33, y: 17..39)
    ctx.fillStyle = out;
    ctx.fillRect(11, 17, 22, 22);
    ctx.fillStyle = '#9e433c';
    ctx.fillRect(12, 18, 20, 20);
    // Sunlit left facade & shaded right face
    ctx.fillStyle = '#c45b4f';
    ctx.fillRect(12, 18, 12, 20);
    ctx.fillStyle = '#752e29';
    ctx.fillRect(25, 18, 7, 20);

    // White limestone corner quoins & horizontal stringcourses
    ctx.fillStyle = '#dfd2c0';
    ctx.fillRect(12, 24, 20, 2);
    ctx.fillRect(12, 32, 20, 1);
    for (let qy = 19; qy < 37; qy += 4) {
      ctx.fillRect(12, qy, 2, 2);
      ctx.fillRect(30, qy, 2, 2);
    }

    // Arched observation windows & timber door glowing warm amber
    ctx.fillStyle = '#241b22';
    ctx.fillRect(18, 20, 8, 4);
    ctx.fillStyle = '#ffe294';
    ctx.fillRect(19, 21, 6, 3);
    ctx.fillStyle = '#241b22';
    ctx.fillRect(19, 28, 6, 10);
    ctx.fillStyle = '#5c3424';
    ctx.fillRect(20, 29, 4, 9);
    ctx.fillStyle = '#ffe294';
    ctx.fillRect(21, 30, 2, 3);

    // Corbelled observation gallery balcony & oxidized verdigris cupola dome (y: 10..18)
    ctx.fillStyle = out;
    ctx.fillRect(9, 15, 26, 4);
    ctx.fillStyle = '#dfd2c0';
    ctx.fillRect(10, 16, 24, 2);
    ctx.fillStyle = out;
    ctx.fillRect(13, 10, 18, 6);
    ctx.fillStyle = '#3b7a6b';
    ctx.fillRect(14, 11, 16, 4);
    ctx.fillStyle = '#5ea895';
    ctx.fillRect(15, 11, 9, 2);

    // Tall white steel meteorological signal mast, cross-yardarm & storm sphere (y: 0..11)
    ctx.fillStyle = out;
    ctx.fillRect(20, 0, 4, 11);
    ctx.fillRect(13, 4, 18, 3);
    ctx.fillStyle = '#ebe4dc';
    ctx.fillRect(21, 1, 2, 9);
    ctx.fillRect(14, 5, 16, 1);
    // Red typhoon time-ball on mast & glowing warm beacon tip
    ctx.fillStyle = '#d9413b';
    ctx.fillRect(14, 6, 3, 3);
    ctx.fillStyle = '#ffe294';
    ctx.fillRect(21, 0, 2, 2);

    return canvas;
  }

  function buildSightseeingKiosk(atlas, out) {
    // 44x38 matching x:548, y:476, yBase:512
    const { canvas, ctx } = atlas.createOffscreen(44, 38);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(3, 32, 38, 5);
    ctx.globalAlpha = 1;

    // Sleek Bund & Nanjing Rd dark-bronze kiosk body (x: 4..40, y: 10..35)
    ctx.fillStyle = out;
    ctx.fillRect(4, 10, 36, 25);
    ctx.fillStyle = '#332e3b';
    ctx.fillRect(32, 11, 7, 23); // shaded side bay

    // Backlit Shanghai city map poster inside side frame
    ctx.fillStyle = '#ffe5a6';
    ctx.fillRect(33, 15, 5, 10);
    ctx.fillStyle = '#37587a';
    ctx.fillRect(34, 18, 3, 4);

    // Warm brass-and-oak lower counter (y: 23..34)
    ctx.fillStyle = '#7a4b32';
    ctx.fillRect(5, 23, 27, 11);
    ctx.fillStyle = '#573321';
    for (let wx = 8; wx < 31; wx += 4) {
      ctx.fillRect(wx, 25, 1, 9);
    }
    ctx.fillStyle = '#cfa072';
    ctx.fillRect(4, 22, 29, 3);
    ctx.fillStyle = '#f5e2c2';
    ctx.fillRect(5, 22, 27, 1);

    // Warm lit glass display window + attendant + tiny Oriental Pearl miniature
    ctx.fillStyle = '#202633';
    ctx.fillRect(6, 12, 25, 10);
    ctx.fillStyle = '#fae2a2';
    ctx.fillRect(7, 13, 23, 9);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(8, 13, 21, 2);

    // Mini Oriental Pearl souvenir on left ledge
    ctx.fillStyle = '#e0587c';
    ctx.fillRect(10, 17, 2, 5);
    ctx.fillStyle = '#ffd1e0';
    ctx.fillRect(10, 15, 2, 2);
    // Attendant silhouette
    ctx.fillStyle = '#241e26';
    ctx.fillRect(17, 15, 4, 4);
    ctx.fillStyle = '#455470';
    ctx.fillRect(16, 19, 6, 3);
    // Guidebook display rack
    ctx.fillStyle = '#45a39b';
    ctx.fillRect(24, 16, 4, 6);
    ctx.fillStyle = '#ffe294';
    ctx.fillRect(25, 17, 2, 2);

    // Cantilevered steel-and-rose-gold Art Deco kiosk canopy (x: 1..43, y: 4..12)
    ctx.fillStyle = out;
    ctx.fillRect(1, 4, 42, 8);
    ctx.fillStyle = '#383647';
    ctx.fillRect(2, 5, 40, 6);
    ctx.fillStyle = '#5e5b73';
    ctx.fillRect(2, 5, 40, 2);
    ctx.fillStyle = '#e0587c';
    ctx.fillRect(3, 10, 38, 1);

    // Illuminated LED fascia badge reading "INFO"
    ctx.fillStyle = '#191624';
    ctx.fillRect(11, 5, 22, 6);
    if (arch) {
      const tw = arch.measureMicroText('INFO');
      arch.drawMicroText(ctx, 'INFO', 11 + Math.floor((22 - tw) * 0.5), 6, '#ffe294');
    }

    return canvas;
  }

  function buildNanjingTramStop(atlas, out) {
    // 48x38 matching x:716, y:476, yBase:512
    const { canvas, ctx } = atlas.createOffscreen(48, 38);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.26;
    ctx.fillRect(3, 32, 42, 5);
    ctx.globalAlpha = 1;

    // Granite shelter curb pad (y: 31..36)
    ctx.fillStyle = out;
    ctx.fillRect(3, 31, 42, 5);
    ctx.fillStyle = '#b8a898';
    ctx.fillRect(4, 32, 40, 3);
    ctx.fillStyle = '#dfd1c0';
    ctx.fillRect(4, 32, 40, 1);

    // Heritage emerald-green wrought-iron shelter columns
    ctx.fillStyle = out;
    ctx.fillRect(6, 11, 4, 21);
    ctx.fillRect(38, 11, 4, 21);
    ctx.fillStyle = '#2c5e4d';
    ctx.fillRect(7, 12, 2, 19);
    ctx.fillRect(39, 12, 2, 19);

    // Back glass screen & illuminated Ding-Ding route map lightbox (x: 11..23, y: 13..31)
    ctx.fillStyle = out;
    ctx.fillRect(11, 13, 13, 18);
    ctx.fillStyle = '#1b2c30';
    ctx.fillRect(12, 14, 11, 16);
    ctx.fillStyle = '#fae2a2';
    ctx.fillRect(13, 15, 9, 12);
    ctx.fillStyle = '#e0587c';
    ctx.fillRect(14, 20, 7, 2); // tram route line
    ctx.fillStyle = '#387d68';
    ctx.fillRect(15, 17, 5, 2);

    // Wooden waiting bench on right half (x: 25..37, y: 24..32)
    ctx.fillStyle = out;
    ctx.fillRect(25, 24, 12, 8);
    ctx.fillStyle = '#8c5332';
    ctx.fillRect(26, 25, 10, 3);
    ctx.fillStyle = '#ba7648';
    ctx.fillRect(26, 25, 10, 1);
    ctx.fillStyle = '#24302c';
    ctx.fillRect(27, 28, 2, 4);
    ctx.fillRect(34, 28, 2, 4);

    // Curved heritage emerald & brass canopy roof (x: 2..46, y: 3..13)
    ctx.fillStyle = out;
    ctx.fillRect(2, 6, 44, 7);
    ctx.fillRect(6, 3, 36, 4);
    ctx.fillStyle = '#2a5948';
    ctx.fillRect(3, 7, 42, 5);
    ctx.fillStyle = '#488c74';
    ctx.fillRect(7, 4, 34, 4);
    ctx.fillStyle = '#7ec2a6';
    ctx.fillRect(9, 4, 30, 1);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(3, 11, 42, 1); // brass cornice trim

    // Crisp "TRAM" dark plaque
    ctx.fillStyle = out;
    ctx.fillRect(12, 6, 24, 7);
    ctx.fillStyle = '#182422';
    ctx.fillRect(13, 7, 22, 5);
    if (arch) {
      const tw = arch.measureMicroText('TRAM');
      arch.drawMicroText(ctx, 'TRAM', 13 + Math.floor((22 - tw) * 0.5), 7, '#ffe294');
    }

    return canvas;
  }

  function buildShikumenGate(atlas, out) {
    // 40x44 matching x:74, y:594, yBase:636
    const { canvas, ctx } = atlas.createOffscreen(40, 44);

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(3, 38, 34, 5);
    ctx.globalAlpha = 1;

    // Alternating grey & terracotta brick flanking garden walls (x: 2..38, y: 12..41)
    ctx.fillStyle = out;
    ctx.fillRect(2, 12, 36, 29);
    ctx.fillStyle = '#5c5863';
    ctx.fillRect(3, 13, 34, 27);
    // Horizontal red-brick bands (Shikumen signature "Qingshui" brick striping)
    ctx.fillStyle = '#9e473e';
    for (let by = 16; by < 39; by += 6) {
      ctx.fillRect(3, by, 34, 2);
    }
    ctx.fillStyle = '#7c7885';
    ctx.fillRect(3, 13, 34, 2);

    // Traditional curved grey-tile wall coping & upturned ridge (y: 7..13)
    ctx.fillStyle = out;
    ctx.fillRect(1, 9, 38, 4);
    ctx.fillStyle = '#2d3b42';
    ctx.fillRect(2, 10, 36, 2);
    ctx.fillStyle = '#526873';
    ctx.fillRect(3, 10, 34, 1);

    // Carved Western-style granite pediment & door frame (x: 9..31, y: 2..41)
    ctx.fillStyle = out;
    ctx.fillRect(14, 1, 12, 5);
    ctx.fillRect(10, 5, 20, 8);
    ctx.fillRect(9, 12, 22, 29);

    ctx.fillStyle = '#c4b4a2';
    ctx.fillRect(15, 2, 10, 4);
    ctx.fillRect(11, 6, 18, 7);
    ctx.fillRect(10, 13, 4, 27);
    ctx.fillRect(26, 13, 4, 27);
    // Sunlit stone bevel & carved scroll crest
    ctx.fillStyle = '#dfd1c0';
    ctx.fillRect(16, 2, 8, 1);
    ctx.fillRect(12, 6, 16, 2);
    ctx.fillRect(10, 13, 2, 27);
    ctx.fillStyle = '#87796d';
    ctx.fillRect(13, 10, 14, 2);

    // Black lacquered Shikumen double timber doors & bronze ring knockers (x: 14..26, y: 15..40)
    ctx.fillStyle = '#1b171f';
    ctx.fillRect(14, 15, 12, 25);
    ctx.fillStyle = '#2d2633';
    ctx.fillRect(15, 16, 4, 22);
    ctx.fillRect(21, 16, 4, 22);
    // Brass ring knockers
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(18, 26, 2, 2);
    ctx.fillRect(20, 26, 2, 2);

    // Granite threshold step & warm gatehouse sconce lamp
    ctx.fillStyle = '#d4c4b2';
    ctx.fillRect(12, 39, 16, 2);
    ctx.fillStyle = out;
    ctx.fillRect(18, 11, 4, 4);
    ctx.fillStyle = '#ffe294';
    ctx.fillRect(19, 12, 2, 2);

    return canvas;
  }

  function buildWutongCafe(atlas, out) {
    // 84x44 matching x:224, y:596, yBase:638
    const { canvas, ctx } = atlas.createOffscreen(84, 44);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(3, 37, 78, 6);
    ctx.globalAlpha = 1;

    // Historic French Concession warm brick & sandstone cafe facade (x: 4..80, y: 6..38)
    ctx.fillStyle = out;
    ctx.fillRect(4, 6, 76, 32);
    ctx.fillStyle = '#874a3e';
    ctx.fillRect(5, 7, 68, 30);
    ctx.fillStyle = '#5c312a';
    ctx.fillRect(73, 7, 6, 30); // right shaded wall

    // Stone cornice & decorative parapet coping (y: 4..9)
    ctx.fillStyle = out;
    ctx.fillRect(3, 4, 78, 5);
    ctx.fillStyle = '#c4b4a2';
    ctx.fillRect(4, 5, 76, 3);
    ctx.fillStyle = '#dfd1c0';
    ctx.fillRect(4, 5, 76, 1);

    // Lit "CAFE" signboard fascia (x: 24..60, y: 9..16)
    ctx.fillStyle = out;
    ctx.fillRect(24, 9, 34, 7);
    ctx.fillStyle = '#1b1621';
    ctx.fillRect(25, 10, 32, 5);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(25, 10, 32, 1);
    if (arch) {
      const tw = arch.measureMicroText('CAFE');
      arch.drawMicroText(ctx, 'CAFE', 25 + Math.floor((32 - tw) * 0.5), 10, '#ffe5a3');
    }

    // Striped plum-rose & cream terrace awning (x: 3..75, y: 16..21)
    ctx.fillStyle = out;
    ctx.fillRect(3, 16, 72, 5);
    for (let ax = 4; ax < 74; ax += 4) {
      const sw = Math.min(4, 74 - ax);
      ctx.fillStyle = ((((ax - 4) / 4) | 0) & 1) === 0 ? '#a83452' : '#f5ebd6';
      ctx.fillRect(ax, 17, sw, 3);
    }

    // Warm arched mullioned French windows + espresso bar & glazed entry door (y: 21..37)
    ctx.fillStyle = '#291c18';
    ctx.fillRect(8, 22, 22, 12);
    ctx.fillRect(44, 22, 22, 12);
    ctx.fillStyle = '#fae2a2';
    ctx.fillRect(9, 23, 20, 10);
    ctx.fillRect(45, 23, 20, 10);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(10, 23, 18, 2);
    ctx.fillRect(46, 23, 18, 2);
    // Window mullion bars
    ctx.fillStyle = '#3b2822';
    ctx.fillRect(18, 23, 2, 10);
    ctx.fillRect(54, 23, 2, 10);

    // Center dark-timber glass cafe door
    ctx.fillStyle = '#2b1e1a';
    ctx.fillRect(33, 21, 9, 16);
    ctx.fillStyle = '#8ad4e0';
    ctx.fillRect(34, 22, 7, 12);
    ctx.fillStyle = '#ffe294';
    ctx.fillRect(35, 27, 5, 6);

    // Outdoor sidewalk bistro tables & tiny porcelain coffee cups (y: 33..41)
    const tables = [12, 60];
    for (let i = 0; i < tables.length; i++) {
      const tx = tables[i];
      ctx.fillStyle = out;
      ctx.fillRect(tx, 34, 12, 7);
      ctx.fillStyle = '#dfd1c0';
      ctx.fillRect(tx + 1, 34, 10, 2);
      ctx.fillStyle = '#f7f0e6';
      ctx.fillRect(tx + 4, 32, 2, 2); // espresso cup
      ctx.fillStyle = '#2d2930';
      ctx.fillRect(tx + 5, 36, 2, 4);
    }

    // Golden autumn Wutong shrub pots flanking facade
    const pots = [2, 76];
    for (let i = 0; i < pots.length; i++) {
      const px = pots[i];
      ctx.fillStyle = out;
      ctx.fillRect(px, 29, 6, 9);
      ctx.fillStyle = '#8c4430';
      ctx.fillRect(px + 1, 34, 4, 3);
      ctx.fillStyle = '#bd8e2a';
      ctx.fillRect(px + 1, 30, 4, 4);
      ctx.fillStyle = '#f5d264';
      ctx.fillRect(px + 1, 30, 2, 2);
    }

    return canvas;
  }

  function buildHuxintingPavilion(atlas, out) {
    // 64x68 matching x:930, y:476, yBase:542
    const { canvas, ctx } = atlas.createOffscreen(64, 68);
    const arch = PixelCity.ArchKit;

    // Dark jade pond reflection beneath stone pier foundation
    ctx.fillStyle = '#1b2b3d';
    ctx.globalAlpha = 0.38;
    ctx.fillRect(6, 58, 52, 8);
    ctx.globalAlpha = 1;

    // Carved stone lotus-pond platform & octagonal balustrade (y: 52..65)
    ctx.fillStyle = out;
    ctx.fillRect(6, 52, 52, 13);
    ctx.fillStyle = '#75685d';
    ctx.fillRect(7, 56, 50, 8);
    ctx.fillStyle = '#c4b4a2';
    ctx.fillRect(7, 53, 50, 3);
    ctx.fillStyle = '#dfd1c0';
    ctx.fillRect(9, 53, 46, 1);

    // Lower pavilion floor & vermilion timber columns (y: 35..53)
    ctx.fillStyle = '#2b1614';
    ctx.fillRect(10, 35, 44, 18);
    ctx.fillStyle = '#fae2a2';
    ctx.fillRect(14, 38, 36, 13);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(18, 39, 28, 5);
    // Lattice window dividers
    ctx.fillStyle = '#5c261e';
    for (let lx = 18; lx <= 46; lx += 7) {
      ctx.fillRect(lx, 38, 1, 13);
    }
    const lowerCols = [9, 21, 41, 53];
    for (let i = 0; i < lowerCols.length; i++) {
      ctx.fillStyle = out;
      ctx.fillRect(lowerCols[i], 35, 3, 18);
      ctx.fillStyle = '#a8342a';
      ctx.fillRect(lowerCols[i] + 1, 36, 1, 16);
    }

    // Lower tier upturned Ming-Qing dark-jade tiled eaves (y: 26..37)
    ctx.fillStyle = out;
    ctx.fillRect(3, 30, 58, 7);
    ctx.fillRect(7, 26, 50, 5);
    ctx.fillRect(1, 28, 4, 4);
    ctx.fillRect(59, 28, 4, 4);
    ctx.fillStyle = '#25363d';
    ctx.fillRect(4, 31, 56, 5);
    ctx.fillStyle = '#3f5963';
    ctx.fillRect(8, 27, 48, 5);
    ctx.fillStyle = '#688c99';
    ctx.fillRect(11, 27, 42, 1);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(2, 29, 2, 2);
    ctx.fillRect(60, 29, 2, 2);

    // Upper hexagonal teahouse story & carved wooden balcony (y: 16..27)
    ctx.fillStyle = out;
    ctx.fillRect(15, 17, 34, 10);
    ctx.fillStyle = '#fae2a2';
    ctx.fillRect(18, 18, 28, 8);
    ctx.fillStyle = '#a8342a';
    ctx.fillRect(16, 17, 2, 9);
    ctx.fillRect(31, 17, 2, 9);
    ctx.fillRect(46, 17, 2, 9);

    // Upper upturned flying eaves & gilded gourd finial (y: 1..18)
    ctx.fillStyle = out;
    ctx.fillRect(10, 12, 44, 6);
    ctx.fillRect(16, 7, 32, 6);
    ctx.fillRect(8, 10, 4, 4);
    ctx.fillRect(52, 10, 4, 4);
    ctx.fillStyle = '#293c45';
    ctx.fillRect(11, 13, 42, 4);
    ctx.fillStyle = '#476570';
    ctx.fillRect(17, 8, 30, 6);
    ctx.fillStyle = '#739aa8';
    ctx.fillRect(20, 8, 24, 1);
    // Gilded finial spire
    ctx.fillStyle = out;
    ctx.fillRect(30, 1, 4, 7);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(31, 2, 2, 5);
    ctx.fillStyle = '#fff5bd';
    ctx.fillRect(31, 2, 1, 2);

    // Hanging red teahouse lanterns under eaves & golden "TEA" plaque
    ctx.fillStyle = '#d93c30';
    ctx.fillRect(13, 37, 3, 4);
    ctx.fillRect(48, 37, 3, 4);
    ctx.fillStyle = '#ffe294';
    ctx.fillRect(14, 38, 1, 2);
    ctx.fillRect(49, 38, 1, 2);

    ctx.fillStyle = out;
    ctx.fillRect(23, 32, 18, 8);
    ctx.fillStyle = '#1b1416';
    ctx.fillRect(24, 33, 16, 6);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(24, 33, 16, 1);
    if (arch) {
      const tw = arch.measureMicroText('TEA');
      arch.drawMicroText(ctx, 'TEA', 24 + Math.floor((16 - tw) * 0.5), 34, '#ffe294');
    }

    return canvas;
  }

  function buildXiaolongbaoShop(atlas, out) {
    // 66x54 matching x:596, y:594, yBase:646
    // Steamer stack positioned around local (32, 20) -> world (628, 614) for steam wisps!
    const { canvas, ctx } = atlas.createOffscreen(66, 54);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(4, 47, 58, 6);
    ctx.globalAlpha = 1;

    // Two-story Jiangnan dark-timber & white-plaster shopfront (x: 4..62, y: 10..51)
    ctx.fillStyle = out;
    ctx.fillRect(4, 10, 58, 41);
    ctx.fillStyle = '#d4c6b4';
    ctx.fillRect(5, 11, 56, 14);
    ctx.fillStyle = '#5c3422';
    ctx.fillRect(5, 25, 56, 25);

    // Upturned dark-slate roof eaves & crest (y: 2..14)
    ctx.fillStyle = out;
    ctx.fillRect(2, 8, 62, 6);
    ctx.fillRect(7, 3, 52, 6);
    ctx.fillStyle = '#293940';
    ctx.fillRect(3, 9, 60, 4);
    ctx.fillStyle = '#475e69';
    ctx.fillRect(8, 4, 50, 5);
    ctx.fillStyle = '#73919e';
    ctx.fillRect(10, 4, 46, 1);

    // Golden-trimmed "XLB" shop plaque
    ctx.fillStyle = out;
    ctx.fillRect(22, 12, 22, 8);
    ctx.fillStyle = '#1b1416';
    ctx.fillRect(23, 13, 20, 6);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(23, 13, 20, 1);
    if (arch) {
      const tw = arch.measureMicroText('XLB');
      arch.drawMicroText(ctx, 'XLB', 23 + Math.floor((20 - tw) * 0.5), 14, '#ffe294');
    }

    // Warm glowing open kitchen counter & bamboo steamer tower at local (29..36, 20..29)
    ctx.fillStyle = '#2b1a14';
    ctx.fillRect(9, 25, 36, 14);
    ctx.fillStyle = '#fae2a2';
    ctx.fillRect(10, 26, 34, 12);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(12, 26, 30, 3);

    // Chef silhouette inside window
    ctx.fillStyle = '#ede6da';
    ctx.fillRect(16, 28, 4, 3); // chef hat
    ctx.fillStyle = '#ecc29a';
    ctx.fillRect(17, 31, 3, 2);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(15, 33, 6, 4);

    // Stacked Nanxiang bamboo dim sum steamers centered right at (32, 20..29)!
    ctx.fillStyle = out;
    ctx.fillRect(28, 20, 9, 12);
    ctx.fillStyle = '#d9ab62';
    ctx.fillRect(29, 21, 7, 10);
    ctx.fillStyle = '#8c622b';
    ctx.fillRect(29, 23, 7, 1);
    ctx.fillRect(29, 26, 7, 1);
    ctx.fillRect(29, 29, 7, 1);
    ctx.fillStyle = '#fff4d6';
    ctx.fillRect(30, 21, 5, 1); // sunlit top lid

    // Sunlit timber serving counter apron (y: 38..50)
    ctx.fillStyle = '#9e5d38';
    ctx.fillRect(9, 38, 36, 12);
    ctx.fillStyle = '#cfa072';
    ctx.fillRect(8, 37, 38, 2);

    // Carved lattice entry door on right (x: 48..58, y: 26..50)
    ctx.fillStyle = '#381f14';
    ctx.fillRect(48, 26, 10, 24);
    ctx.fillStyle = '#8c4c2e';
    ctx.fillRect(49, 27, 8, 22);
    ctx.fillStyle = '#ffe294';
    ctx.fillRect(50, 29, 6, 7);
    ctx.fillStyle = '#4f2818';
    ctx.fillRect(52, 29, 2, 7);

    // Twin red festival lanterns
    ctx.fillStyle = '#d93c30';
    ctx.fillRect(7, 23, 3, 4);
    ctx.fillRect(56, 23, 3, 4);
    ctx.fillStyle = '#ffe294';
    ctx.fillRect(8, 24, 1, 2);
    ctx.fillRect(57, 24, 1, 2);

    return canvas;
  }

  function buildShengjianStall(atlas, out) {
    // 54x44 matching x:1094, y:598, yBase:640
    // Sizzling pan-fried griddle positioned around local (26, 16..24) -> world (1120, 614)!
    const { canvas, ctx } = atlas.createOffscreen(54, 44);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(3, 37, 48, 6);
    ctx.globalAlpha = 1;

    // Timber street stall base & stone plinth (x: 4..50, y: 14..41)
    ctx.fillStyle = out;
    ctx.fillRect(4, 14, 46, 27);
    ctx.fillStyle = '#47281a';
    ctx.fillRect(5, 15, 44, 14);
    ctx.fillStyle = '#fae2a2';
    ctx.fillRect(7, 17, 40, 11);

    // Lower crimson-lacquer & oak stall apron
    ctx.fillStyle = '#9e382e';
    ctx.fillRect(5, 29, 44, 11);
    ctx.fillStyle = '#d9a472';
    ctx.fillRect(4, 28, 46, 2);
    ctx.fillStyle = '#6b231c';
    for (let px = 9; px < 46; px += 8) {
      ctx.fillRect(px, 31, 5, 7);
    }

    // Giant seasoned cast-iron Shengjian griddle pan at local (19..33, 18..28) -> world ~(1120, 616)!
    ctx.fillStyle = out;
    ctx.fillRect(19, 20, 15, 8);
    ctx.fillStyle = '#2d3138';
    ctx.fillRect(20, 21, 13, 6);
    // Crispy golden-white Shengjian buns topped with green scallions & sesame!
    for (let bx = 21; bx <= 29; bx += 4) {
      ctx.fillStyle = '#f5e8cc';
      ctx.fillRect(bx, 22, 3, 3);
      ctx.fillStyle = '#d99138';
      ctx.fillRect(bx, 24, 3, 1); // golden crispy base
      ctx.fillStyle = '#5da652';
      ctx.fillRect(bx + 1, 22, 1, 1); // green scallion
    }
    // Glowing warm amber heat under griddle
    ctx.fillStyle = '#ff9442';
    ctx.fillRect(21, 27, 11, 1);

    // Upturned dark-tile street stall roof & gilded "FRY" plaque (y: 2..15)
    ctx.fillStyle = out;
    ctx.fillRect(1, 8, 52, 7);
    ctx.fillRect(6, 3, 42, 6);
    ctx.fillStyle = '#293940';
    ctx.fillRect(2, 9, 50, 5);
    ctx.fillStyle = '#475e69';
    ctx.fillRect(7, 4, 40, 5);
    ctx.fillStyle = '#73919e';
    ctx.fillRect(9, 4, 36, 1);

    ctx.fillStyle = out;
    ctx.fillRect(17, 9, 20, 8);
    ctx.fillStyle = '#1b1416';
    ctx.fillRect(18, 10, 18, 6);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(18, 10, 18, 1);
    if (arch) {
      const tw = arch.measureMicroText('FRY');
      arch.drawMicroText(ctx, 'FRY', 18 + Math.floor((18 - tw) * 0.5), 11, '#ffe294');
    }

    // Twin glowing red lanterns hanging at corners
    ctx.fillStyle = '#d93c30';
    ctx.fillRect(6, 15, 3, 4);
    ctx.fillRect(45, 15, 3, 4);
    ctx.fillStyle = '#ffe294';
    ctx.fillRect(7, 16, 1, 2);
    ctx.fillRect(46, 16, 1, 2);

    return canvas;
  }

  function buildMiniStore24H(atlas, out) {
    // 42x42 matching x:1184, y:498, yBase:538
    const { canvas, ctx } = atlas.createOffscreen(42, 42);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(3, 35, 36, 5);
    ctx.globalAlpha = 1;

    // 3/4 outer convenience building shell
    ctx.fillStyle = out;
    ctx.fillRect(3, 6, 36, 33);
    ctx.fillStyle = '#8c8278';
    ctx.fillRect(4, 7, 34, 4);
    ctx.fillStyle = '#544b42';
    ctx.fillRect(34, 10, 4, 28); // right shaded wall

    // Rooftop HVAC unit
    ctx.fillStyle = out;
    ctx.fillRect(24, 3, 9, 5);
    ctx.fillStyle = '#c4baa8';
    ctx.fillRect(25, 4, 7, 3);
    ctx.fillStyle = '#2b3236';
    ctx.fillRect(26, 5, 2, 1);

    // Crisp Shanghai 24H convenience fascia sign (rose-magenta & teal trim)
    ctx.fillStyle = '#24303b';
    ctx.fillRect(4, 11, 30, 7);
    ctx.fillStyle = '#e0587c';
    ctx.fillRect(4, 11, 30, 2);
    ctx.fillStyle = '#45a39b';
    ctx.fillRect(4, 16, 30, 2);
    ctx.fillStyle = '#161218';
    ctx.fillRect(11, 12, 18, 5);
    if (arch) {
      const tw = arch.measureMicroText('24H');
      arch.drawMicroText(ctx, '24H', 11 + Math.floor((18 - tw) * 0.5), 12, '#fff8de');
    }

    // Striped shop awning
    ctx.fillStyle = out;
    ctx.fillRect(3, 18, 32, 4);
    for (let ax = 4; ax < 34; ax += 3) {
      const sw = Math.min(3, 34 - ax);
      ctx.fillStyle = ((((ax - 4) / 3) | 0) & 1) === 0 ? '#e0587c' : '#f5eedc';
      ctx.fillRect(ax, 19, sw, 2);
    }

    // Glowing glass storefront window + beverage cooler + snack aisles
    ctx.fillStyle = '#383028';
    ctx.fillRect(4, 22, 30, 16);
    ctx.fillStyle = '#fae5b4';
    ctx.fillRect(5, 23, 18, 13);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(6, 23, 16, 2);
    ctx.fillStyle = '#6fc4c7';
    ctx.fillRect(6, 25, 6, 9);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(7, 26, 2, 2);
    ctx.fillStyle = '#5c4232';
    ctx.fillRect(13, 27, 9, 1);
    ctx.fillRect(13, 30, 9, 1);
    ctx.fillStyle = '#d96f55'; ctx.fillRect(14, 25, 7, 2);
    ctx.fillStyle = '#7ab862'; ctx.fillRect(14, 28, 7, 2);
    ctx.fillStyle = '#e6b24e'; ctx.fillRect(14, 31, 7, 2);

    // Automatic glass double door
    ctx.fillStyle = '#2d464d';
    ctx.fillRect(25, 23, 8, 15);
    ctx.fillStyle = '#8cc4c7';
    ctx.fillRect(26, 24, 6, 12);
    ctx.fillStyle = '#fae5b4';
    ctx.fillRect(27, 29, 4, 6);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(27, 25, 2, 1);

    return canvas;
  }

  function buildHuangpuCruiseShip(atlas, out) {
    // 78x28 illuminated 3-deck Huangpu River Night Cruise Ship (facing left)
    const { canvas, ctx } = atlas.createOffscreen(78, 28);

    // Illuminated upper observation pavilion crown & mast
    ctx.fillStyle = out;
    ctx.fillRect(34, 0, 2, 4);
    ctx.fillRect(25, 3, 28, 5);
    ctx.fillStyle = '#a83452';
    ctx.fillRect(26, 4, 26, 3);
    ctx.fillStyle = '#ffe294';
    ctx.fillRect(24, 4, 3, 2);
    ctx.fillRect(51, 4, 3, 2);
    ctx.fillRect(28, 3, 22, 1);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(34, 1, 2, 2);

    // Upper panoramic deck & wheelhouse (x: 15..65, y: 7..13)
    ctx.fillStyle = out;
    ctx.fillRect(15, 7, 50, 7);
    ctx.fillStyle = '#273547';
    ctx.fillRect(16, 8, 48, 5);
    ctx.fillStyle = '#8ce6eb';
    ctx.fillRect(16, 9, 7, 3);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(17, 9, 2, 1);
    ctx.fillStyle = '#ffe294';
    for (let wx = 25; wx <= 57; wx += 6) {
      ctx.fillRect(wx, 9, 4, 3);
    }
    ctx.fillStyle = '#e0587c';
    ctx.fillRect(16, 12, 48, 1);

    // Main illuminated saloon deck (x: 9..71, y: 13..20)
    ctx.fillStyle = out;
    ctx.fillRect(9, 13, 62, 7);
    ctx.fillStyle = '#202d3d';
    ctx.fillRect(10, 14, 60, 5);
    ctx.fillStyle = '#ffe294';
    for (let wx = 12; wx <= 62; wx += 6) {
      ctx.fillRect(wx, 15, 4, 3);
    }
    ctx.fillStyle = '#fff8de';
    for (let wx = 13; wx <= 63; wx += 6) {
      ctx.fillRect(wx, 15, 2, 1);
    }
    ctx.fillStyle = '#7ef5eb';
    ctx.fillRect(10, 19, 60, 1);

    // Sleek white cruise hull & crimson-gold waterline (x: 2..75, y: 19..27)
    ctx.fillStyle = out;
    ctx.fillRect(4, 19, 71, 8);
    ctx.fillRect(2, 20, 4, 4);
    ctx.fillStyle = '#edf2f5';
    ctx.fillRect(5, 20, 69, 4);
    ctx.fillStyle = '#a8b8c4';
    ctx.fillRect(6, 23, 68, 2);
    ctx.fillStyle = '#c93848';
    ctx.fillRect(7, 25, 66, 1);

    // Warm golden bow beacon
    ctx.fillStyle = '#ffe680';
    ctx.fillRect(2, 20, 3, 2);
    ctx.fillStyle = '#fff9d6';
    ctx.fillRect(2, 20, 1, 1);

    return canvas;
  }

  function buildCargoBarge(atlas, out) {
    // 68x18 working Huangpu River steel bulk cargo barge (facing right)
    const { canvas, ctx } = atlas.createOffscreen(68, 18);

    // Rear wheelhouse cabin & navigation mast (stern left x: 5..16, y: 1..11)
    ctx.fillStyle = out;
    ctx.fillRect(8, 0, 2, 4);
    ctx.fillRect(4, 3, 12, 9);
    ctx.fillStyle = '#e8e0d4';
    ctx.fillRect(5, 4, 10, 7);
    ctx.fillStyle = '#334857';
    ctx.fillRect(11, 5, 4, 3);
    ctx.fillStyle = '#ffe294';
    ctx.fillRect(12, 6, 2, 1); // warm cabin light
    ctx.fillRect(8, 1, 2, 1);  // mast light

    // Stacked steel cargo containers midship (x: 17..54, y: 5..12)
    const boxCols = ['#387d78', '#c96248', '#d4a048', '#45678a'];
    const boxHi   = ['#58a6a0', '#e6846a', '#edd068', '#688cb3'];
    for (let i = 0; i < 4; i++) {
      const bx = 17 + i * 9;
      ctx.fillStyle = out;
      ctx.fillRect(bx, 6, 9, 6);
      ctx.fillStyle = boxCols[i];
      ctx.fillRect(bx + 1, 7, 7, 4);
      ctx.fillStyle = boxHi[i];
      ctx.fillRect(bx + 1, 7, 7, 1);
    }

    // Heavy slate-and-rust steel barge hull & pointed bow (x: 1..66, y: 11..17)
    ctx.fillStyle = out;
    ctx.fillRect(1, 11, 63, 6);
    ctx.fillRect(62, 12, 5, 4);
    ctx.fillStyle = '#474f5c';
    ctx.fillRect(2, 12, 62, 3);
    ctx.fillStyle = '#737d8c';
    ctx.fillRect(3, 12, 60, 1);
    ctx.fillStyle = '#8f3f33';
    ctx.fillRect(3, 15, 60, 1);
    // Warm bow marker light
    ctx.fillStyle = '#ffe294';
    ctx.fillRect(64, 13, 2, 1);

    return canvas;
  }

  function buildDingDingTram(atlas, out) {
    // 42x20 heritage emerald-and-cream Nanjing Road Ding-Ding sightseeing tram (facing right)
    const { canvas, ctx } = atlas.createOffscreen(42, 20);

    // Rooftop diamond pantograph collector (y: 0..5)
    ctx.fillStyle = '#687378';
    ctx.fillRect(15, 0, 12, 1);
    ctx.fillRect(18, 1, 1, 3);
    ctx.fillRect(23, 1, 1, 3);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(19, 1, 4, 1);

    // Clerestory roof & heritage tram body outline (x: 2..40, y: 4..18)
    ctx.fillStyle = out;
    ctx.fillRect(6, 3, 30, 3);
    ctx.fillRect(2, 5, 38, 13);

    // Warm cream clerestory & upper window surround
    ctx.fillStyle = '#f2e6cc';
    ctx.fillRect(7, 4, 28, 2);
    ctx.fillRect(3, 6, 36, 6);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(8, 4, 26, 1);

    // Heritage emerald-green lower body & brass trim belt
    ctx.fillStyle = '#255c4a';
    ctx.fillRect(3, 12, 36, 5);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(3, 12, 36, 1);
    ctx.fillStyle = '#183d31';
    ctx.fillRect(3, 16, 36, 1);

    // Continuous dark glass frame & warm lit passenger windows
    ctx.fillStyle = '#1d2b2e';
    ctx.fillRect(4, 7, 34, 5);
    ctx.fillStyle = '#ffe294';
    for (let wx = 5; wx <= 31; wx += 6) {
      ctx.fillRect(wx, 8, 4, 3);
    }
    // Front panoramic windshield & golden route sign
    ctx.fillStyle = '#8ad4e0';
    ctx.fillRect(35, 8, 3, 3);
    ctx.fillStyle = '#ffe294';
    ctx.fillRect(35, 6, 3, 1);

    // Steel bogie wheels & warm brass headlight + bell
    ctx.fillStyle = '#1a161c';
    ctx.fillRect(7, 17, 7, 3);
    ctx.fillRect(28, 17, 7, 3);
    ctx.fillStyle = '#9ca8b0';
    ctx.fillRect(9, 18, 3, 1);
    ctx.fillRect(30, 18, 3, 1);
    ctx.fillStyle = '#fff5bd';
    ctx.fillRect(39, 13, 3, 2);

    return canvas;
  }

  world.buildSprites = function (atlas, cfg) {
    const out = (cfg && cfg.palette && cfg.palette.outline) ? cfg.palette.outline : '#161218';

    // Always rebuild every offscreen sprite cleanly from scratch for disposeWorld() safety
    atlas.props.peaceHotel        = buildPeaceHotel(atlas, out);
    atlas.props.hsbcDome          = buildHsbcDome(atlas, out);
    atlas.props.customsHouse      = buildCustomsHouse(atlas, out);
    atlas.props.bundSignalTower   = buildBundSignalTower(atlas, out);
    atlas.props.sightseeingKiosk  = buildSightseeingKiosk(atlas, out);
    atlas.props.nanjingTramStop   = buildNanjingTramStop(atlas, out);
    atlas.props.shikumenGate      = buildShikumenGate(atlas, out);
    atlas.props.wutongCafe        = buildWutongCafe(atlas, out);
    atlas.props.huxintingPavilion = buildHuxintingPavilion(atlas, out);
    atlas.props.xiaolongbaoShop   = buildXiaolongbaoShop(atlas, out);
    atlas.props.shengjianStall    = buildShengjianStall(atlas, out);
    atlas.props.miniStore24H      = buildMiniStore24H(atlas, out);

    atlas.worldSprites.huangpuCruiseShip = buildHuangpuCruiseShip(atlas, out);
    atlas.worldSprites.cargoBarge        = buildCargoBarge(atlas, out);
    atlas.worldSprites.dingDingTram      = buildDingDingTram(atlas, out);
  };
})(window);
