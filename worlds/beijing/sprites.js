/* ==========================================================================
   World Pack: Beijing — sprites.js
   High-Detail Cached Offscreen 16-Bit Pixel Sprites:
   - 9 Foreground Props (atlas.props):
     siheyuanGate, pekingDuckShop, hutongTeaStall, qianmenPaifang,
     pekingOperaPavilion, sanlitunGlassBox, miniStore24H, copperHotpotStall,
     zhajiangStall
   - 3 Moving World Sprites (atlas.worldSprites):
     houhaiPleasureBoat (64x24), dangdangTram (42x22),
     imperialDragonBarge (68x24)
   Rebuilt cleanly from scratch on every buildSprites() call for
   SpriteAtlas.disposeWorld() 0x0 cache re-entry safety.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.Worlds || !PixelCity.Worlds.beijing) return;
  const world = PixelCity.Worlds.beijing;

  function buildSiheyuanGate(atlas, out) {
    // 48x44 matching x:84, y:482, yBase:526
    const { canvas, ctx } = atlas.createOffscreen(48, 44);

    // Ground cast shadow
    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(3, 39, 42, 4);
    ctx.globalAlpha = 1;

    // Grey-brick flanking Siheyuan gate piers & masonry joints (x: 4..44, y: 12..41)
    ctx.fillStyle = out;
    ctx.fillRect(4, 12, 40, 30);
    ctx.fillStyle = '#6c717a';
    ctx.fillRect(5, 13, 38, 28);
    ctx.fillStyle = '#8f959e';
    ctx.fillRect(5, 13, 10, 28);
    ctx.fillStyle = '#545961';
    ctx.fillRect(35, 13, 8, 28);
    // Horizontal brick course lines
    ctx.fillStyle = '#474c54';
    for (let by = 17; by < 39; by += 4) {
      ctx.fillRect(5, by, 9, 1);
      ctx.fillRect(35, by, 8, 1);
    }

    // Carved stone threshold & twin drum plinths (Mendun) at doorway sides
    ctx.fillStyle = out;
    ctx.fillRect(11, 37, 26, 5);
    ctx.fillStyle = '#d9d0c0';
    ctx.fillRect(12, 38, 24, 3);
    ctx.fillStyle = '#b5ab99';
    ctx.fillRect(12, 40, 24, 1);
    // Stone drum plinths
    ctx.fillStyle = out;
    ctx.fillRect(11, 31, 6, 8);
    ctx.fillRect(31, 31, 6, 8);
    ctx.fillStyle = '#e8e0cf';
    ctx.fillRect(12, 32, 4, 6);
    ctx.fillRect(32, 32, 4, 6);
    ctx.fillStyle = '#9e9585';
    ctx.fillRect(13, 34, 2, 2);
    ctx.fillRect(33, 34, 2, 2);

    // Vermilion lacquered courtyard double doors (x: 15..33, y: 18..38)
    ctx.fillStyle = out;
    ctx.fillRect(15, 18, 18, 20);
    ctx.fillStyle = '#9e261e';
    ctx.fillRect(16, 19, 16, 18);
    ctx.fillStyle = '#c4372c';
    ctx.fillRect(17, 20, 6, 16);
    ctx.fillRect(25, 20, 6, 16);
    ctx.fillStyle = '#5c1410';
    ctx.fillRect(23, 19, 2, 18); // center door seam
    // Golden brass door knockers & lintel studs (Menhuan & MenZan)
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(20, 27, 2, 3);
    ctx.fillRect(26, 27, 2, 3);
    ctx.fillStyle = '#ffd970';
    ctx.fillRect(18, 16, 2, 2);
    ctx.fillRect(23, 16, 2, 2);
    ctx.fillRect(28, 16, 2, 2);

    // Ornate carved green-and-gold lintel beam
    ctx.fillStyle = '#2d634f';
    ctx.fillRect(13, 13, 22, 3);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(15, 14, 18, 1);

    // Twin hanging red silk courtyard lanterns
    ctx.fillStyle = out;
    ctx.fillRect(10, 19, 5, 7);
    ctx.fillRect(33, 19, 5, 7);
    ctx.fillStyle = '#d9382e';
    ctx.fillRect(11, 20, 3, 5);
    ctx.fillRect(34, 20, 3, 5);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(12, 21, 1, 3);
    ctx.fillRect(35, 21, 1, 3);

    // Sweeping grey-glazed Beijing barrel-tile gatehouse roof (y: 1..14)
    ctx.fillStyle = out;
    ctx.fillRect(1, 9, 46, 6);
    ctx.fillRect(5, 5, 38, 6);
    ctx.fillRect(10, 2, 28, 4);
    ctx.fillRect(0, 7, 3, 4);
    ctx.fillRect(45, 7, 3, 4);

    ctx.fillStyle = '#3b414a';
    ctx.fillRect(2, 10, 44, 4);
    ctx.fillStyle = '#565e6b';
    ctx.fillRect(6, 6, 36, 5);
    ctx.fillStyle = '#798394';
    ctx.fillRect(11, 3, 26, 4);
    ctx.fillStyle = '#a5b0c2';
    ctx.fillRect(12, 3, 24, 1);
    for (let tx = 8; tx < 40; tx += 4) {
      ctx.fillStyle = '#2c3138';
      ctx.fillRect(tx, 6, 1, 7);
    }
    // Ridge beasts at roof corners
    ctx.fillStyle = '#cfc6b6';
    ctx.fillRect(1, 8, 2, 2);
    ctx.fillRect(45, 8, 2, 2);

    return canvas;
  }

  function buildPekingDuckShop(atlas, out) {
    // 74x46 matching x:218, y:480, yBase:526
    // Wood-fired duck oven chimney vents at local (60, 6) -> world (278, 486)!
    const { canvas, ctx } = atlas.createOffscreen(74, 46);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(3, 40, 68, 5);
    ctx.globalAlpha = 1;

    // Main grey-brick and timber Roast Duck shop body (x: 4..54, y: 12..42)
    ctx.fillStyle = out;
    ctx.fillRect(4, 12, 50, 30);
    ctx.fillStyle = '#6c717a';
    ctx.fillRect(5, 13, 44, 28);
    ctx.fillStyle = '#4f545c';
    ctx.fillRect(49, 13, 4, 28);

    // Traditional Beijing green-and-gold glazed roof eaves (y: 3..14)
    ctx.fillStyle = out;
    ctx.fillRect(1, 9, 55, 6);
    ctx.fillRect(5, 4, 47, 7);
    ctx.fillRect(0, 7, 3, 4);
    ctx.fillRect(54, 7, 3, 4);

    ctx.fillStyle = '#1f4d3b';
    ctx.fillRect(2, 10, 53, 4);
    ctx.fillStyle = '#2d6e55';
    ctx.fillRect(6, 5, 45, 6);
    ctx.fillStyle = '#4da382';
    ctx.fillRect(8, 5, 41, 2);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(10, 4, 37, 1); // gold ridge trim
    for (let tx = 8; tx < 50; tx += 4) {
      ctx.fillStyle = '#16382b';
      ctx.fillRect(tx, 6, 1, 7);
    }

    // Gilded black-lacquer "DUCK" plaque (x: 12..44, y: 12..20)
    ctx.fillStyle = out;
    ctx.fillRect(12, 12, 32, 8);
    ctx.fillStyle = '#1a1210';
    ctx.fillRect(13, 13, 30, 6);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(13, 13, 30, 1);
    ctx.fillRect(13, 18, 30, 1);
    if (arch) {
      const tw = arch.measureMicroText('DUCK');
      arch.drawMicroText(ctx, 'DUCK', 13 + Math.floor((30 - tw) * 0.5), 14, '#ffe28a');
    }

    // Crimson lacquered timber columns & warm roast duck display window (x: 6..36, y: 21..41)
    ctx.fillStyle = '#9e261e';
    ctx.fillRect(5, 20, 3, 21);
    ctx.fillRect(36, 20, 3, 21);
    ctx.fillRect(50, 20, 3, 21);

    ctx.fillStyle = '#241914';
    ctx.fillRect(8, 21, 28, 14);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(9, 22, 26, 12);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(10, 22, 24, 2);
    // Hanging glossy mahogany-amber Peking Ducks inside showcase!
    const duckXs = [12, 18, 24, 30];
    for (let i = 0; i < duckXs.length; i++) {
      const dx = duckXs[i];
      ctx.fillStyle = '#5c2c16';
      ctx.fillRect(dx + 1, 23, 1, 2); // hook
      ctx.fillStyle = '#b85020';
      ctx.fillRect(dx, 25, 3, 5);
      ctx.fillStyle = '#e68438';
      ctx.fillRect(dx, 26, 2, 3);
    }
    // Wooden counter sill beneath window
    ctx.fillStyle = '#8c4e2b';
    ctx.fillRect(8, 35, 28, 6);
    ctx.fillStyle = '#cfa072';
    ctx.fillRect(8, 35, 28, 1);

    // Traditional crimson lattice entry door (x: 40..50, y: 22..41)
    ctx.fillStyle = '#6e1b15';
    ctx.fillRect(40, 22, 9, 19);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(41, 23, 7, 8);
    ctx.fillStyle = '#8c221b';
    ctx.fillRect(44, 23, 1, 8);
    ctx.fillRect(41, 27, 7, 1);

    // Right-wing domed brick Wood-Fired Duck Oven & Chimney (x: 54..70, y: 6..42)
    ctx.fillStyle = out;
    ctx.fillRect(54, 18, 16, 24);
    ctx.fillRect(56, 13, 12, 6);
    ctx.fillRect(58, 5, 6, 9); // oven chimney venting at local (60, 6) -> world (278, 486)!
    ctx.fillStyle = '#8a4a38';
    ctx.fillRect(55, 19, 14, 22);
    ctx.fillStyle = '#ab624d';
    ctx.fillRect(57, 14, 10, 6);
    ctx.fillStyle = '#703b2c';
    ctx.fillRect(59, 6, 4, 8);
    ctx.fillStyle = '#4a2a20';
    ctx.fillRect(58, 5, 6, 2); // chimney coping rim
    // Arched glowing oven firebox mouth (world ~ 278, 504)
    ctx.fillStyle = '#1f120d';
    ctx.fillRect(57, 25, 9, 9);
    ctx.fillStyle = '#ff7b29';
    ctx.fillRect(58, 27, 7, 6);
    ctx.fillStyle = '#ffe278';
    ctx.fillRect(59, 29, 5, 4);

    return canvas;
  }

  function buildHutongTeaStall(atlas, out) {
    // 56x44 matching x:112, y:600, yBase:644
    // Tea kettle spout near local (28, 22) -> world (140, 622)
    const { canvas, ctx } = atlas.createOffscreen(56, 44);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.26;
    ctx.fillRect(3, 38, 50, 5);
    ctx.globalAlpha = 1;

    // Timber hutong teahouse kiosk shell (x: 5..51, y: 12..39)
    ctx.fillStyle = out;
    ctx.fillRect(5, 12, 46, 27);
    ctx.fillStyle = '#6e3f24';
    ctx.fillRect(6, 13, 44, 25);

    // Grey-tile pitched Beijing eaves (y: 3..14)
    ctx.fillStyle = out;
    ctx.fillRect(2, 9, 52, 6);
    ctx.fillRect(6, 4, 44, 6);
    ctx.fillRect(1, 7, 3, 4);
    ctx.fillRect(52, 7, 3, 4);
    ctx.fillStyle = '#3b414a';
    ctx.fillRect(3, 10, 50, 4);
    ctx.fillStyle = '#565e6b';
    ctx.fillRect(7, 5, 42, 6);
    ctx.fillStyle = '#848e9e';
    ctx.fillRect(9, 5, 38, 2);
    for (let tx = 8; tx < 48; tx += 4) {
      ctx.fillStyle = '#2a2f36';
      ctx.fillRect(tx, 6, 1, 7);
    }

    // Gilded crimson "TEA" plaque (x: 16..40, y: 11..18)
    ctx.fillStyle = out;
    ctx.fillRect(16, 11, 24, 7);
    ctx.fillStyle = '#8c1f18';
    ctx.fillRect(17, 12, 22, 5);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(17, 12, 22, 1);
    if (arch) {
      const tw = arch.measureMicroText('TEA');
      arch.drawMicroText(ctx, 'TEA', 17 + Math.floor((22 - tw) * 0.5), 12, '#ffe599');
    }

    // Warm glowing open counter & wooden lattice shelves (x: 9..47, y: 19..30)
    ctx.fillStyle = '#241610';
    ctx.fillRect(9, 19, 38, 11);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(10, 20, 36, 9);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(11, 20, 34, 2);
    // Tea canister shelves
    ctx.fillStyle = '#4a2b18';
    ctx.fillRect(11, 23, 14, 1);
    ctx.fillStyle = '#2d6e55'; ctx.fillRect(12, 21, 3, 2);
    ctx.fillStyle = '#b83228'; ctx.fillRect(17, 21, 3, 2);
    ctx.fillStyle = '#e8b84b'; ctx.fillRect(21, 21, 3, 2);

    // Classic Beijing long-spout brass kettle / copper Dawancha urn at local (26..33, 22..29)
    ctx.fillStyle = out;
    ctx.fillRect(26, 22, 7, 7);
    ctx.fillStyle = '#c48f28';
    ctx.fillRect(27, 23, 5, 5);
    ctx.fillStyle = '#ffd970';
    ctx.fillRect(27, 23, 2, 3);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(24, 23, 2, 1); // long spout

    // Blue-and-white porcelain tea bowls on counter
    ctx.fillStyle = '#f5f2eb';
    ctx.fillRect(36, 26, 3, 2);
    ctx.fillRect(41, 26, 3, 2);
    ctx.fillStyle = '#32638c';
    ctx.fillRect(37, 27, 1, 1);
    ctx.fillRect(42, 27, 1, 1);

    // Cedar counter ledge & wooden customer stools
    ctx.fillStyle = '#cfa072';
    ctx.fillRect(7, 29, 42, 3);
    ctx.fillStyle = '#f5e1be';
    ctx.fillRect(8, 29, 40, 1);
    ctx.fillStyle = '#5c341d';
    ctx.fillRect(8, 32, 40, 6);
    // Twin red lanterns at outer posts
    ctx.fillStyle = '#d9382e';
    ctx.fillRect(6, 17, 3, 4);
    ctx.fillRect(47, 17, 3, 4);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(7, 18, 1, 2);
    ctx.fillRect(48, 18, 1, 2);
    // Stools
    ctx.fillStyle = out;
    ctx.fillRect(13, 39, 5, 3);
    ctx.fillRect(38, 39, 5, 3);
    ctx.fillStyle = '#a86b43';
    ctx.fillRect(14, 39, 3, 2);
    ctx.fillRect(39, 39, 3, 2);

    return canvas;
  }

  function buildQianmenPaifang(atlas, out) {
    // 88x52 matching x:454, y:468, yBase:520
    // Left pier x:0..16 covers qianmen_left_col (454..470, 504..522)
    // Right pier x:72..88 covers qianmen_right_col (526..542, 504..522)
    // Center arches (x:16..72, y:28..52) stay transparent so spawn (496,514) & walkers pass cleanly!
    const { canvas, ctx } = atlas.createOffscreen(88, 52);
    const arch = PixelCity.ArchKit;

    // Ground contact shadows strictly beneath outer pier plinths
    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(1, 47, 15, 4);
    ctx.fillRect(72, 47, 15, 4);
    ctx.globalAlpha = 1;

    // Outer Left & Right Imperial Piers + White Marble Drum Plinths (x: 1..15 & 73..87, y: 18..50)
    const pierXs = [2, 11, 73, 82];
    for (let i = 0; i < pierXs.length; i++) {
      const px = pierXs[i];
      ctx.fillStyle = out;
      ctx.fillRect(px, 18, 4, 32);
      ctx.fillStyle = '#b82e24';
      ctx.fillRect(px + 1, 19, 2, 26);
      ctx.fillStyle = '#e04c3f';
      ctx.fillRect(px + 1, 19, 1, 26);
      // White marble pedestal base
      ctx.fillStyle = '#ece7dc';
      ctx.fillRect(px, 45, 4, 4);
      ctx.fillStyle = '#9c9282';
      ctx.fillRect(px, 48, 4, 1);
    }
    // Lower stone balustrade linking twin outer columns
    ctx.fillStyle = out;
    ctx.fillRect(5, 43, 7, 7);
    ctx.fillRect(76, 43, 7, 7);
    ctx.fillStyle = '#dfd8ca';
    ctx.fillRect(6, 44, 5, 5);

    // Upper Inner Arch Framing Brackets & Hanging Red Palace Lanterns (stopping cleanly at y <= 29!)
    const innerPosts = [26, 58];
    for (let i = 0; i < innerPosts.length; i++) {
      const px = innerPosts[i];
      ctx.fillStyle = out;
      ctx.fillRect(px, 14, 4, 15);
      ctx.fillStyle = '#b82e24';
      ctx.fillRect(px + 1, 15, 2, 13);
    }

    // Green-and-gold imperial Dougong lintel crossbeam (x: 4..84, y: 16..24)
    ctx.fillStyle = out;
    ctx.fillRect(4, 16, 80, 9);
    ctx.fillStyle = '#2a634f';
    ctx.fillRect(5, 17, 78, 7);
    ctx.fillStyle = '#b82e24';
    ctx.fillRect(5, 21, 78, 3);
    ctx.fillStyle = '#e8b84b';
    for (let bx = 8; bx < 80; bx += 6) {
      ctx.fillRect(bx, 18, 3, 2);
    }

    // Hanging red imperial lanterns under side & center archways (y: 25..29)
    const lants = [18, 34, 51, 67];
    for (let i = 0; i < lants.length; i++) {
      const lx = lants[i];
      ctx.fillStyle = out;
      ctx.fillRect(lx, 24, 3, 5);
      ctx.fillStyle = '#d9382e';
      ctx.fillRect(lx + 1, 25, 1, 3);
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(lx + 1, 26, 1, 1);
    }

    // 5-Tiered Imperial Golden-Glazed Paifang Roofs (y: 0..18)
    // Outer low eaves (x: 0..18 & 70..88)
    ctx.fillStyle = out;
    ctx.fillRect(0, 12, 18, 6);
    ctx.fillRect(70, 12, 18, 6);
    ctx.fillStyle = '#b88424';
    ctx.fillRect(1, 13, 16, 4);
    ctx.fillRect(71, 13, 16, 4);
    ctx.fillStyle = '#ffd970';
    ctx.fillRect(2, 13, 14, 2);
    ctx.fillRect(72, 13, 14, 2);

    // Mid flanking roofs (x: 13..31 & 57..75)
    ctx.fillStyle = out;
    ctx.fillRect(13, 7, 19, 8);
    ctx.fillRect(56, 7, 19, 8);
    ctx.fillStyle = '#b88424';
    ctx.fillRect(14, 8, 17, 6);
    ctx.fillRect(57, 8, 17, 6);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(15, 8, 15, 3);
    ctx.fillRect(58, 8, 15, 3);
    ctx.fillStyle = '#fff0a6';
    ctx.fillRect(16, 8, 13, 1);
    ctx.fillRect(59, 8, 13, 1);

    // Grand Central Imperial Roof (x: 25..63, y: 1..13) + gilded ridge finial
    ctx.fillStyle = out;
    ctx.fillRect(25, 4, 38, 10);
    ctx.fillRect(30, 1, 28, 5);
    ctx.fillRect(23, 5, 4, 4);
    ctx.fillRect(61, 5, 4, 4);
    ctx.fillStyle = '#b88424';
    ctx.fillRect(26, 5, 36, 8);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(31, 2, 26, 7);
    ctx.fillStyle = '#ffd970';
    ctx.fillRect(32, 2, 24, 3);
    ctx.fillStyle = '#fff5bd';
    ctx.fillRect(34, 2, 20, 1);
    ctx.fillRect(24, 6, 2, 2);
    ctx.fillRect(62, 6, 2, 2);
    // Ridge flame orb
    ctx.fillStyle = out;
    ctx.fillRect(42, 0, 4, 3);
    ctx.fillStyle = '#ffd970';
    ctx.fillRect(43, 0, 2, 2);

    // Central Crimson & Gold Plaque reading "QIANMEN" (x: 27..61, y: 11..19)
    ctx.fillStyle = out;
    ctx.fillRect(27, 11, 34, 8);
    ctx.fillStyle = '#8c1f18';
    ctx.fillRect(28, 12, 32, 6);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(28, 12, 32, 1);
    ctx.fillRect(28, 17, 32, 1);
    if (arch) {
      const tw = arch.measureMicroText('QIANMEN');
      arch.drawMicroText(ctx, 'QIANMEN', 28 + Math.floor((32 - tw) * 0.5), 13, '#fff2ba');
    }

    return canvas;
  }

  function buildPekingOperaPavilion(atlas, out) {
    // 68x62 matching x:656, y:586, yBase:648
    const { canvas, ctx } = atlas.createOffscreen(68, 62);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(4, 55, 60, 6);
    ctx.globalAlpha = 1;

    // White marble imperial stage podium & central steps (y: 48..60)
    ctx.fillStyle = out;
    ctx.fillRect(4, 48, 60, 13);
    ctx.fillStyle = '#b5ab99';
    ctx.fillRect(5, 52, 58, 8);
    ctx.fillStyle = '#ece7dc';
    ctx.fillRect(5, 52, 58, 2);
    // Marble balustrades on sides
    ctx.fillStyle = '#d9d0c0';
    ctx.fillRect(6, 48, 18, 4);
    ctx.fillRect(44, 48, 18, 4);
    // Center marble steps
    ctx.fillStyle = out;
    ctx.fillRect(25, 53, 18, 9);
    ctx.fillStyle = '#ece7dc';
    ctx.fillRect(26, 54, 16, 2);
    ctx.fillStyle = '#cfc6b6';
    ctx.fillRect(26, 56, 16, 2);
    ctx.fillStyle = '#9c9282';
    ctx.fillRect(26, 58, 16, 2);

    // Stage floor apron & warm brass footlights
    ctx.fillStyle = '#8c4224';
    ctx.fillRect(5, 49, 58, 3);
    const footXs = [10, 21, 33, 45, 56];
    for (let i = 0; i < footXs.length; i++) {
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(footXs[i], 50, 2, 2);
    }

    // Crimson embroidered imperial opera screen & performers (x: 8..60, y: 26..49)
    ctx.fillStyle = '#2b0f0c';
    ctx.fillRect(8, 26, 52, 23);
    ctx.fillStyle = '#7a1c15';
    ctx.fillRect(10, 28, 48, 21);
    ctx.fillStyle = '#a3281e';
    ctx.fillRect(14, 30, 40, 17);
    // Golden Shou / dragon medallion motif
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(22, 32, 24, 1);
    ctx.fillRect(28, 34, 12, 3);
    ctx.fillRect(31, 37, 6, 3);

    // Peking Opera Performers: Dan (left) & Painted-Face Jing General (right)
    // Dan (crimson-aqua silk robe + jeweled diadem + water sleeve)
    ctx.fillStyle = out;
    ctx.fillRect(22, 36, 6, 13);
    ctx.fillStyle = '#4aa8a4';
    ctx.fillRect(23, 41, 4, 7);
    ctx.fillStyle = '#f28fa0';
    ctx.fillRect(20, 42, 3, 4); // flowing sleeve
    ctx.fillStyle = '#f5d2ac';
    ctx.fillRect(24, 38, 2, 3);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(22, 35, 6, 2);

    // Jing / Wusheng General (crimson-gold armor + flags + twin pheasant plumes)
    ctx.fillStyle = out;
    ctx.fillRect(39, 35, 6, 14);
    ctx.fillStyle = '#d9382e';
    ctx.fillRect(40, 41, 4, 7);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(40, 43, 4, 2);
    ctx.fillStyle = '#f5d2ac';
    ctx.fillRect(41, 38, 2, 3);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(40, 36, 4, 2);
    ctx.fillStyle = '#fff5bd';
    ctx.fillRect(38, 32, 1, 3); // plume L
    ctx.fillRect(45, 32, 1, 3); // plume R

    // Four vermilion stage columns
    const cols = [7, 17, 47, 57];
    for (let i = 0; i < cols.length; i++) {
      const cx = cols[i];
      ctx.fillStyle = out;
      ctx.fillRect(cx, 25, 4, 25);
      ctx.fillStyle = '#b82e24';
      ctx.fillRect(cx + 1, 26, 2, 21);
      ctx.fillStyle = '#ece7dc';
      ctx.fillRect(cx, 47, 4, 3);
    }

    // Two-tier Imperial Golden-Glazed Tile Pavilion Roof (y: 1..26)
    ctx.fillStyle = out;
    ctx.fillRect(2, 17, 64, 8);
    ctx.fillRect(6, 13, 56, 6);
    ctx.fillRect(0, 14, 4, 5);
    ctx.fillRect(64, 14, 4, 5);
    ctx.fillStyle = '#a6761f';
    ctx.fillRect(3, 18, 62, 5);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(7, 14, 54, 6);
    ctx.fillStyle = '#ffd970';
    ctx.fillRect(9, 14, 50, 2);
    ctx.fillStyle = '#2d6e55';
    ctx.fillRect(5, 22, 58, 2); // emerald dougong frieze

    // Upper roof tier
    ctx.fillStyle = out;
    ctx.fillRect(13, 7, 42, 7);
    ctx.fillRect(19, 4, 30, 5);
    ctx.fillStyle = '#a6761f';
    ctx.fillRect(14, 8, 40, 5);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(20, 5, 28, 4);
    ctx.fillStyle = '#fff0a6';
    ctx.fillRect(22, 5, 24, 1);

    // Gilded pagoda roof finial
    ctx.fillStyle = out;
    ctx.fillRect(32, 0, 4, 5);
    ctx.fillStyle = '#ffd970';
    ctx.fillRect(33, 1, 2, 3);

    // Center dark-lacquer gilded "OPERA" plaque
    ctx.fillStyle = out;
    ctx.fillRect(20, 19, 28, 8);
    ctx.fillStyle = '#1c1412';
    ctx.fillRect(21, 20, 26, 6);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(21, 20, 26, 1);
    ctx.fillRect(21, 25, 26, 1);
    if (arch) {
      const tw = arch.measureMicroText('OPERA');
      arch.drawMicroText(ctx, 'OPERA', 21 + Math.floor((26 - tw) * 0.5), 21, '#ffe28a');
    }

    return canvas;
  }

  function buildSanlitunGlassBox(atlas, out) {
    // 74x46 matching x:886, y:482, yBase:528
    const { canvas, ctx } = atlas.createOffscreen(74, 46);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(3, 40, 68, 5);
    ctx.globalAlpha = 1;

    // Sleek cantilevered Taikoo Li contemporary steel-and-glass flagship volume
    ctx.fillStyle = out;
    ctx.fillRect(3, 7, 68, 36);
    ctx.fillStyle = '#25313d';
    ctx.fillRect(4, 8, 58, 34);
    ctx.fillStyle = '#182028';
    ctx.fillRect(62, 8, 8, 34); // shaded 3/4 side wall

    // Upper architectural glass terrace & cantilevered steel overhang
    ctx.fillStyle = out;
    ctx.fillRect(1, 4, 72, 6);
    ctx.fillStyle = '#485d6e';
    ctx.fillRect(2, 5, 70, 4);
    ctx.fillStyle = '#8cb5c4';
    ctx.fillRect(3, 5, 68, 1);

    // Rooftop green terrace planter boxes
    ctx.fillStyle = '#3c6e38';
    ctx.fillRect(8, 2, 16, 3);
    ctx.fillRect(46, 2, 14, 3);
    ctx.fillStyle = '#84ba5c';
    ctx.fillRect(9, 2, 12, 1);
    ctx.fillRect(47, 2, 10, 1);

    // Glowing modern neon fascia sign reading "TAIKOO" (x: 14..50, y: 10..17)
    ctx.fillStyle = out;
    ctx.fillRect(14, 10, 36, 7);
    ctx.fillStyle = '#131920';
    ctx.fillRect(15, 11, 34, 5);
    ctx.fillStyle = '#7ef5eb';
    ctx.fillRect(15, 11, 34, 1);
    if (arch) {
      const tw = arch.measureMicroText('TAIKOO');
      arch.drawMicroText(ctx, 'TAIKOO', 15 + Math.floor((34 - tw) * 0.5), 11, '#fff8de');
    }

    // Two-bay warm backlit flagship glass curtain walls (x: 6..42 & 44..60, y: 18..40)
    ctx.fillStyle = '#1c2b36';
    ctx.fillRect(6, 18, 35, 22);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(7, 19, 33, 19);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(8, 19, 31, 3);
    // Steel vertical mullions & warm boutique silhouettes
    ctx.fillStyle = '#2b3c4a';
    ctx.fillRect(17, 19, 1, 19);
    ctx.fillRect(29, 19, 1, 19);
    ctx.fillStyle = '#d9483b';
    ctx.fillRect(10, 27, 4, 8); // designer display rack
    ctx.fillStyle = '#32638c';
    ctx.fillRect(21, 25, 5, 10);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(33, 28, 4, 7);
    // Glass diagonal sheen
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(9, 21, 2, 1);
    ctx.fillRect(20, 21, 2, 1);

    // Tall sleek frameless glass boutique entrance (x: 44..59, y: 18..40)
    ctx.fillStyle = '#294652';
    ctx.fillRect(44, 18, 15, 22);
    ctx.fillStyle = '#7ac4cf';
    ctx.fillRect(45, 19, 13, 19);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(47, 27, 9, 11);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(46, 20, 3, 1);
    ctx.fillStyle = '#1c2b36';
    ctx.fillRect(51, 19, 1, 19);

    return canvas;
  }

  function buildMiniStore24H(atlas, out) {
    // 42x40 matching x:1178, y:490, yBase:530
    const { canvas, ctx } = atlas.createOffscreen(42, 40);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.26;
    ctx.fillRect(3, 34, 36, 5);
    ctx.globalAlpha = 1;

    // Charcoal-grey Beijing 24H convenience shop shell
    ctx.fillStyle = out;
    ctx.fillRect(3, 5, 36, 32);
    ctx.fillStyle = '#7b808a';
    ctx.fillRect(4, 6, 34, 4);
    ctx.fillStyle = '#4d5259';
    ctx.fillRect(34, 9, 4, 27);

    // Rooftop HVAC unit
    ctx.fillStyle = out;
    ctx.fillRect(24, 3, 9, 5);
    ctx.fillStyle = '#c4baa8';
    ctx.fillRect(25, 4, 7, 3);
    ctx.fillStyle = '#2b3236';
    ctx.fillRect(26, 5, 2, 1);

    // Crimson & warm amber "24H" fascia sign
    ctx.fillStyle = '#2c2224';
    ctx.fillRect(4, 10, 30, 7);
    ctx.fillStyle = '#c9382e';
    ctx.fillRect(4, 10, 30, 2);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(4, 15, 30, 2);
    ctx.fillStyle = '#1a1310';
    ctx.fillRect(11, 11, 18, 5);
    if (arch) {
      const tw = arch.measureMicroText('24H');
      arch.drawMicroText(ctx, '24H', 11 + Math.floor((18 - tw) * 0.5), 11, '#fff8de');
    }
    ctx.fillStyle = '#8ad48e';
    ctx.fillRect(26, 12, 2, 3);

    // Striped red & cream awning
    ctx.fillStyle = out;
    ctx.fillRect(3, 17, 32, 4);
    for (let ax = 4; ax < 34; ax += 3) {
      const sw = Math.min(3, 34 - ax);
      ctx.fillStyle = ((((ax - 4) / 3) | 0) & 1) === 0 ? '#c9382e' : '#f5eedc';
      ctx.fillRect(ax, 18, sw, 2);
    }

    // Glowing glass storefront & beverage cooler
    ctx.fillStyle = '#383028';
    ctx.fillRect(4, 21, 30, 15);
    ctx.fillStyle = '#fae5b4';
    ctx.fillRect(5, 22, 18, 12);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(6, 22, 16, 2);
    ctx.fillStyle = '#6fc4c7';
    ctx.fillRect(6, 24, 6, 9);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(7, 25, 2, 2);
    ctx.fillStyle = '#5c4232';
    ctx.fillRect(13, 26, 9, 1);
    ctx.fillRect(13, 29, 9, 1);
    ctx.fillStyle = '#d9483b'; ctx.fillRect(14, 24, 7, 2);
    ctx.fillStyle = '#7ab862'; ctx.fillRect(14, 27, 7, 2);
    ctx.fillStyle = '#e6b24e'; ctx.fillRect(14, 30, 7, 2);

    // Glass automatic double door
    ctx.fillStyle = '#2d464d';
    ctx.fillRect(25, 22, 8, 14);
    ctx.fillStyle = '#8cc4c7';
    ctx.fillRect(26, 23, 6, 11);
    ctx.fillStyle = '#fae5b4';
    ctx.fillRect(27, 28, 4, 5);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(27, 24, 2, 1);

    return canvas;
  }

  function buildCopperHotpotStall(atlas, out) {
    // 58x44 matching x:988, y:598, yBase:642
    // Copper hotpot chimney mouth centered at local (30, 12) -> world (1018, 610)
    const { canvas, ctx } = atlas.createOffscreen(58, 44);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(3, 38, 52, 5);
    ctx.globalAlpha = 1;

    // Gui Street crimson-lacquer timber pavilion shell (x: 4..54, y: 12..39)
    ctx.fillStyle = out;
    ctx.fillRect(4, 12, 50, 27);
    ctx.fillStyle = '#7a1c15';
    ctx.fillRect(5, 13, 48, 25);

    // Upturned Beijing grey-tile eaves (y: 2..13)
    ctx.fillStyle = out;
    ctx.fillRect(1, 8, 56, 6);
    ctx.fillRect(6, 3, 46, 6);
    ctx.fillRect(0, 6, 3, 4);
    ctx.fillRect(55, 6, 3, 4);
    ctx.fillStyle = '#3b414a';
    ctx.fillRect(2, 9, 54, 4);
    ctx.fillStyle = '#565e6b';
    ctx.fillRect(7, 4, 44, 6);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(9, 3, 40, 1);
    for (let tx = 8; tx < 50; tx += 4) {
      ctx.fillStyle = '#2a2f36';
      ctx.fillRect(tx, 5, 1, 7);
    }

    // Warm glowing interior dining counter (x: 7..51, y: 12..31)
    ctx.fillStyle = '#24140f';
    ctx.fillRect(7, 13, 44, 18);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(8, 14, 42, 16);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(9, 14, 40, 2);

    // Gleaming Hammered Copper Mongolian Hotpot (local x=24..36, y=12..29 -> chimney top (30, 12) = world (1018, 610)!)
    ctx.fillStyle = out;
    ctx.fillRect(28, 12, 5, 8); // tall central charcoal chimney
    ctx.fillRect(24, 19, 13, 9); // wide copper broth ring bowl
    ctx.fillStyle = '#c47528';
    ctx.fillRect(25, 20, 11, 7);
    ctx.fillStyle = '#f2a84b';
    ctx.fillRect(26, 20, 7, 5);
    ctx.fillStyle = '#ffe699';
    ctx.fillRect(27, 21, 3, 2); // hammered copper sheen
    ctx.fillStyle = '#d98f32';
    ctx.fillRect(29, 13, 3, 7);
    ctx.fillStyle = '#ffd970';
    ctx.fillRect(29, 13, 1, 6);
    // Glowing orange charcoal ember vent at base of copper pot
    ctx.fillStyle = '#ff6a26';
    ctx.fillRect(28, 25, 5, 2);
    ctx.fillStyle = '#ffe278';
    ctx.fillRect(29, 25, 3, 1);

    // Red-and-white sliced mutton platters & sesame sauce bowls flanking hotpot
    ctx.fillStyle = '#f5f2eb';
    ctx.fillRect(11, 25, 8, 4);
    ctx.fillRect(40, 25, 8, 4);
    ctx.fillStyle = '#d9483b';
    ctx.fillRect(12, 26, 6, 2);
    ctx.fillRect(41, 26, 6, 2);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(13, 26, 2, 1);
    ctx.fillRect(42, 26, 2, 1);

    // Cedar counter & lower "MUTTON" counter plaque + twin red lanterns + stools
    ctx.fillStyle = '#cfa072';
    ctx.fillRect(6, 29, 46, 3);
    ctx.fillStyle = '#8c3520';
    ctx.fillRect(7, 32, 44, 6);
    ctx.fillStyle = '#1c1210';
    ctx.fillRect(16, 32, 26, 6);
    if (arch) {
      const tw = arch.measureMicroText('MUTTON');
      arch.drawMicroText(ctx, 'MUTTON', 16 + Math.floor((26 - tw) * 0.5), 33, '#ffe28a');
    }
    ctx.fillStyle = '#d9382e';
    ctx.fillRect(5, 16, 3, 5);
    ctx.fillRect(50, 16, 3, 5);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(6, 17, 1, 3);
    ctx.fillRect(51, 17, 1, 3);

    ctx.fillStyle = out;
    ctx.fillRect(13, 39, 5, 3);
    ctx.fillRect(40, 39, 5, 3);
    ctx.fillStyle = '#d9483b';
    ctx.fillRect(14, 39, 3, 2);
    ctx.fillRect(41, 39, 3, 2);

    return canvas;
  }

  function buildZhajiangStall(atlas, out) {
    // 54x44 matching x:1118, y:598, yBase:642
    // Noodle cauldron centered near local (21, 20) -> world (1139, 618)
    const { canvas, ctx } = atlas.createOffscreen(54, 44);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(3, 38, 48, 5);
    ctx.globalAlpha = 1;

    // Dark timber hutong noodle house shell (x: 4..50, y: 12..39)
    ctx.fillStyle = out;
    ctx.fillRect(4, 12, 46, 27);
    ctx.fillStyle = '#5c3b28';
    ctx.fillRect(5, 13, 44, 25);

    // Striped crimson & warm cream Beijing canopy (y: 4..13)
    ctx.fillStyle = out;
    ctx.fillRect(2, 5, 50, 9);
    for (let ax = 3; ax < 51; ax += 4) {
      const sw = Math.min(4, 51 - ax);
      ctx.fillStyle = ((((ax - 3) / 4) | 0) & 1) === 0 ? '#b82e24' : '#f5ebd6';
      ctx.fillRect(ax, 6, sw, 7);
    }
    ctx.fillStyle = '#fff8de';
    ctx.globalAlpha = 0.35;
    ctx.fillRect(3, 6, 48, 1);
    ctx.globalAlpha = 1;

    // Dark lacquer "NOODLE" sign plaque (x: 12..42, y: 12..19)
    ctx.fillStyle = out;
    ctx.fillRect(12, 12, 30, 7);
    ctx.fillStyle = '#1c1412';
    ctx.fillRect(13, 13, 28, 5);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(13, 13, 28, 1);
    if (arch) {
      const tw = arch.measureMicroText('NOODLE');
      arch.drawMicroText(ctx, 'NOODLE', 13 + Math.floor((28 - tw) * 0.5), 13, '#ffe28a');
    }

    // Warm glowing open counter (x: 7..47, y: 19..31)
    ctx.fillStyle = '#241610';
    ctx.fillRect(7, 19, 40, 12);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(8, 20, 38, 10);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(9, 20, 36, 2);

    // Steaming iron noodle-boiling cauldron at local (17..25, 22..29) -> world (1139, 618)
    ctx.fillStyle = out;
    ctx.fillRect(17, 22, 9, 7);
    ctx.fillStyle = '#3b4248';
    ctx.fillRect(18, 23, 7, 5);
    ctx.fillStyle = '#f5f0e2';
    ctx.fillRect(19, 23, 5, 2); // boiling noodle foam

    // Two ceramic bowls of Zhajiangmian (white noodles + dark soybean paste + crisp green cucumber)
    const bowls = [30, 38];
    for (let i = 0; i < bowls.length; i++) {
      const bx = bowls[i];
      ctx.fillStyle = out;
      ctx.fillRect(bx, 25, 6, 4);
      ctx.fillStyle = '#f5f2eb';
      ctx.fillRect(bx + 1, 26, 4, 2);
      ctx.fillStyle = '#6e3b1e';
      ctx.fillRect(bx + 2, 25, 2, 1); // zhajiang paste
      ctx.fillStyle = '#68a64e';
      ctx.fillRect(bx + 4, 25, 1, 1); // cucumber strips
    }

    // Timber serving ledge & wooden stools
    ctx.fillStyle = '#cfa072';
    ctx.fillRect(6, 29, 42, 3);
    ctx.fillStyle = '#4a2b18';
    ctx.fillRect(7, 32, 40, 6);
    ctx.fillStyle = out;
    ctx.fillRect(12, 39, 5, 3);
    ctx.fillRect(36, 39, 5, 3);
    ctx.fillStyle = '#a86b43';
    ctx.fillRect(13, 39, 3, 2);
    ctx.fillRect(37, 39, 3, 2);

    return canvas;
  }

  function buildHouhaiPleasureBoat(atlas, out) {
    // 64x24 traditional Shichahai / Houhai painted wooden canopy pleasure boat (facing right)
    const { canvas, ctx } = atlas.createOffscreen(64, 24);

    // Carved upturned stern (left) and prow (right) + crimson hull (y: 14..22)
    ctx.fillStyle = out;
    ctx.fillRect(5, 15, 54, 7);
    ctx.fillRect(1, 11, 6, 7);
    ctx.fillRect(57, 11, 6, 7);
    ctx.fillStyle = '#9e261e';
    ctx.fillRect(6, 16, 52, 4);
    ctx.fillRect(2, 12, 4, 5);
    ctx.fillRect(58, 12, 4, 5);
    // Golden cloud-scroll gunwale & teal waterline
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(6, 15, 52, 1);
    ctx.fillRect(2, 12, 2, 2);
    ctx.fillRect(60, 12, 2, 2);
    ctx.fillStyle = '#2d6e55';
    ctx.fillRect(7, 20, 50, 1);

    // Traditional latticed canopy cabin (x: 13..51, y: 6..16)
    ctx.fillStyle = out;
    ctx.fillRect(13, 7, 38, 9);
    ctx.fillStyle = '#6e221b';
    ctx.fillRect(14, 8, 36, 7);
    // Warm glowing cabin windows & seated tea riders
    ctx.fillStyle = '#fae09e';
    for (let wx = 17; wx <= 43; wx += 7) {
      ctx.fillRect(wx, 9, 5, 4);
    }
    ctx.fillStyle = '#2b2019';
    ctx.fillRect(25, 10, 2, 3);
    ctx.fillRect(39, 10, 2, 3);

    // Sweeping grey-gold glazed pleasure boat pavilion roof (x: 10..54, y: 1..8)
    ctx.fillStyle = out;
    ctx.fillRect(10, 4, 44, 5);
    ctx.fillRect(15, 1, 34, 4);
    ctx.fillStyle = '#3b414a';
    ctx.fillRect(11, 5, 42, 3);
    ctx.fillStyle = '#687382';
    ctx.fillRect(16, 2, 32, 3);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(18, 2, 28, 1); // gold ridge trim
    // Hanging red lanterns at front & rear eaves
    ctx.fillStyle = '#d9382e';
    ctx.fillRect(11, 8, 2, 3);
    ctx.fillRect(51, 8, 2, 3);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(11, 9, 1, 1);
    ctx.fillRect(51, 9, 1, 1);

    return canvas;
  }

  function buildDangdangTram(atlas, out) {
    // 42x22 vintage Qianmen "Dangdang" Streetcar (green & cream two-tone livery)
    const { canvas, ctx } = atlas.createOffscreen(42, 22);

    // Rooftop brass pantograph collector & clerestory monitor roof (y: 0..8)
    ctx.fillStyle = '#5c6669';
    ctx.fillRect(15, 0, 12, 1);
    ctx.fillRect(17, 1, 1, 3);
    ctx.fillRect(24, 1, 1, 3);
    ctx.fillStyle = out;
    ctx.fillRect(7, 3, 28, 3);
    ctx.fillStyle = '#9e2a24';
    ctx.fillRect(8, 4, 26, 2);

    // Cream upper window bay & classic Beijing green lower body (x: 2..40, y: 6..19)
    ctx.fillStyle = out;
    ctx.fillRect(2, 6, 38, 13);
    ctx.fillStyle = '#f2e2be';
    ctx.fillRect(3, 7, 36, 7);
    ctx.fillStyle = '#235c3d';
    ctx.fillRect(3, 14, 36, 4);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(3, 14, 36, 1); // gold trim stripe

    // Warm lit arched passenger windows
    ctx.fillStyle = '#24353b';
    ctx.fillRect(5, 8, 32, 5);
    ctx.fillStyle = '#fae09e';
    for (let wx = 6; wx <= 32; wx += 5) {
      ctx.fillRect(wx, 9, 3, 3);
    }
    ctx.fillStyle = '#2b2019';
    ctx.fillRect(12, 10, 2, 2);
    ctx.fillRect(22, 10, 2, 2);

    // Bronze "Dangdang" bell, brass headlamp & steel bogies
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(38, 15, 2, 2);
    ctx.fillStyle = '#fff5bd';
    ctx.fillRect(39, 15, 2, 2);
    ctx.fillStyle = '#24201e';
    ctx.fillRect(7, 18, 8, 4);
    ctx.fillRect(27, 18, 8, 4);
    ctx.fillStyle = '#9e978b';
    ctx.fillRect(9, 19, 4, 2);
    ctx.fillRect(29, 19, 4, 2);

    return canvas;
  }

  function buildImperialDragonBarge(atlas, out) {
    // 68x24 Grand Imperial Golden-and-Vermilion Dragon Barge (facing left)
    const { canvas, ctx } = atlas.createOffscreen(68, 24);

    // Long imperial vermilion & gold hull (x: 11..60, y: 15..22)
    ctx.fillStyle = out;
    ctx.fillRect(11, 15, 49, 7);
    ctx.fillStyle = '#b82e24';
    ctx.fillRect(12, 16, 47, 4);
    ctx.fillStyle = '#e8b84b';
    for (let sx = 14; sx < 57; sx += 4) {
      ctx.fillRect(sx, 16, 2, 2);
    }
    ctx.fillStyle = '#2d6e55';
    ctx.fillRect(13, 20, 45, 1);

    // Carved Gilded Dragon Head at bow left (x: 0..13, y: 6..20)
    ctx.fillStyle = out;
    ctx.fillRect(4, 10, 9, 9);
    ctx.fillRect(3, 6, 6, 5);
    ctx.fillRect(0, 11, 5, 5);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(5, 7, 3, 4); // horns
    ctx.fillStyle = '#c9382e';
    ctx.fillRect(5, 11, 6, 5);
    ctx.fillRect(1, 14, 5, 2); // lower jaw
    ctx.fillStyle = '#ffd970';
    ctx.fillRect(3, 11, 2, 2); // glowing eye
    ctx.fillStyle = '#2d6e55';
    ctx.fillRect(9, 10, 3, 6); // emerald mane

    // Raised curved Dragon Tail at stern right (x: 58..67, y: 6..19)
    ctx.fillStyle = out;
    ctx.fillRect(58, 12, 6, 6);
    ctx.fillRect(61, 6, 6, 7);
    ctx.fillStyle = '#c9382e';
    ctx.fillRect(59, 13, 4, 4);
    ctx.fillRect(62, 7, 4, 5);
    ctx.fillStyle = '#ffd970';
    ctx.fillRect(64, 6, 3, 2);

    // Two-tier Imperial Golden-Roofed Pavilion Deck (x: 19..50, y: 1..16)
    ctx.fillStyle = out;
    ctx.fillRect(19, 8, 31, 8);
    ctx.fillStyle = '#8c1f18';
    ctx.fillRect(20, 9, 29, 6);
    ctx.fillStyle = '#fae09e';
    for (let wx = 22; wx <= 44; wx += 5) {
      ctx.fillRect(wx, 10, 3, 4);
    }
    // Lower and upper golden imperial roofs
    ctx.fillStyle = out;
    ctx.fillRect(16, 4, 37, 5);
    ctx.fillRect(22, 1, 25, 4);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(17, 5, 35, 3);
    ctx.fillRect(23, 2, 23, 3);
    ctx.fillStyle = '#fff2ba';
    ctx.fillRect(25, 2, 19, 1);

    return canvas;
  }

  world.buildSprites = function (atlas, cfg) {
    const out = (cfg && cfg.palette && cfg.palette.outline) ? cfg.palette.outline : '#1a1310';

    // Always rebuild every offscreen sprite cleanly from scratch for disposeWorld() safety
    atlas.props.siheyuanGate        = buildSiheyuanGate(atlas, out);
    atlas.props.pekingDuckShop      = buildPekingDuckShop(atlas, out);
    atlas.props.hutongTeaStall      = buildHutongTeaStall(atlas, out);
    atlas.props.qianmenPaifang      = buildQianmenPaifang(atlas, out);
    atlas.props.pekingOperaPavilion = buildPekingOperaPavilion(atlas, out);
    atlas.props.sanlitunGlassBox    = buildSanlitunGlassBox(atlas, out);
    atlas.props.miniStore24H        = buildMiniStore24H(atlas, out);
    atlas.props.copperHotpotStall   = buildCopperHotpotStall(atlas, out);
    atlas.props.zhajiangStall       = buildZhajiangStall(atlas, out);

    atlas.worldSprites.houhaiPleasureBoat = buildHouhaiPleasureBoat(atlas, out);
    atlas.worldSprites.dangdangTram        = buildDangdangTram(atlas, out);
    atlas.worldSprites.imperialDragonBarge = buildImperialDragonBarge(atlas, out);
  };
})(window);
