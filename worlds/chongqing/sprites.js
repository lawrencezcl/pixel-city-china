/* ==========================================================================
   World Pack: Chongqing — sprites.js
   High-Detail Cached Offscreen 16-Bit Pixel Sprites:
   - 9 Foreground Props (atlas.props):
     cablewayStation, ciqikouGate, chuanOperaTeahouse, xiaomianStall,
     jiefangbeiKiosk, bayiSnackPavilion, hotpotPavilion, miniStore24H,
     grilledFishStall
   - 3 Moving World Sprites (atlas.worldSprites):
     yangtzeCableCar (34x28), twoRiversCruiseShip (78x28),
     lizibaMonorailCar (56x14)
   Rebuilt cleanly from scratch on every world.buildSprites() call for
   SpriteAtlas.disposeWorld() 0x0 cache re-entry safety.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.Worlds || !PixelCity.Worlds.chongqing) return;
  const world = PixelCity.Worlds.chongqing;

  function buildCablewayStation(atlas, out) {
    // 60x46 matching x:266, y:396, yBase:440
    const { canvas, ctx } = atlas.createOffscreen(60, 46);
    const arch = PixelCity.ArchKit;

    // Ground cast shadow under boarding terrace
    ctx.fillStyle = out;
    ctx.globalAlpha = 0.26;
    ctx.fillRect(3, 40, 54, 5);
    ctx.globalAlpha = 1;

    // Granite promenade platform & boarding stairs (y: 31..44)
    ctx.fillStyle = out;
    ctx.fillRect(3, 32, 54, 13);
    ctx.fillStyle = '#85776b';
    ctx.fillRect(4, 34, 52, 10);
    ctx.fillStyle = '#bfa992';
    ctx.fillRect(4, 33, 52, 3);
    ctx.fillStyle = '#e0cfb8';
    ctx.fillRect(4, 33, 52, 1);

    // Boarding steel safety railings
    ctx.fillStyle = out;
    ctx.fillRect(34, 31, 21, 3);
    ctx.fillStyle = '#d99f42';
    ctx.fillRect(35, 32, 19, 1);

    // Left glass & brick ticket office (x: 6..32, y: 15..34)
    ctx.fillStyle = out;
    ctx.fillRect(6, 15, 26, 20);
    ctx.fillStyle = '#6e3d28';
    ctx.fillRect(7, 16, 24, 18);
    ctx.fillStyle = '#9c5a3c';
    ctx.fillRect(7, 27, 24, 2);
    ctx.fillStyle = '#d9ad82';
    ctx.fillRect(8, 27, 22, 1);

    // Warm lit ticket window & operator
    ctx.fillStyle = '#241a15';
    ctx.fillRect(9, 18, 17, 9);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(10, 19, 15, 7);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(11, 19, 13, 2);
    ctx.fillStyle = '#261b16';
    ctx.fillRect(16, 21, 4, 3);
    ctx.fillStyle = '#326b73';
    ctx.fillRect(15, 24, 6, 2);
    ctx.fillStyle = '#59341d';
    ctx.fillRect(14, 19, 1, 7);
    ctx.fillRect(21, 19, 1, 7);

    // Vintage red-amber cableway departure board on right pier (x: 34..54, y: 16..33)
    ctx.fillStyle = out;
    ctx.fillRect(34, 16, 3, 17);
    ctx.fillRect(51, 16, 3, 17);
    ctx.fillStyle = '#52646b';
    ctx.fillRect(35, 17, 1, 15);
    ctx.fillRect(52, 17, 1, 15);
    ctx.fillStyle = out;
    ctx.fillRect(37, 17, 14, 8);
    ctx.fillStyle = '#1d1614';
    ctx.fillRect(38, 18, 12, 6);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(39, 19, 7, 1);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(39, 21, 10, 1);

    // Overhead steel cable gantry pulley truss on rooftop (x: 16..44, y: 0..8)
    ctx.fillStyle = out;
    ctx.fillRect(18, 1, 24, 6);
    ctx.fillStyle = '#596a73';
    ctx.fillRect(19, 2, 22, 4);
    ctx.fillStyle = '#b84232';
    ctx.fillRect(22, 2, 4, 4);
    ctx.fillRect(34, 2, 4, 4);
    ctx.fillStyle = '#f5c84c';
    ctx.fillRect(23, 3, 2, 2);
    ctx.fillRect(35, 3, 2, 2);

    // Curved Chongqing crimson-slate station canopy roof (x: 2..58, y: 6..17)
    ctx.fillStyle = out;
    ctx.fillRect(2, 11, 56, 6);
    ctx.fillRect(6, 7, 48, 5);
    ctx.fillStyle = '#7d2a22';
    ctx.fillRect(3, 12, 54, 4);
    ctx.fillStyle = '#b83c30';
    ctx.fillRect(7, 8, 46, 5);
    ctx.fillStyle = '#eb6754';
    ctx.fillRect(9, 8, 42, 2);
    // Underside timber beam & Edison eave lamps
    ctx.fillStyle = '#4f2718';
    ctx.fillRect(5, 16, 50, 1);
    ctx.fillStyle = '#ffe294';
    ctx.fillRect(10, 16, 2, 1);
    ctx.fillRect(24, 16, 2, 1);
    ctx.fillRect(38, 16, 2, 1);
    ctx.fillRect(49, 16, 2, 1);

    // Crisp "CABLE" fascia plaque
    ctx.fillStyle = out;
    ctx.fillRect(17, 10, 26, 8);
    ctx.fillStyle = '#1c1514';
    ctx.fillRect(18, 11, 24, 6);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(18, 11, 24, 1);
    if (arch) {
      const tw = arch.measureMicroText('CABLE');
      arch.drawMicroText(ctx, 'CABLE', 18 + Math.floor((24 - tw) * 0.5), 12, '#fff6d6');
    }

    return canvas;
  }

  function buildCiqikouGate(atlas, out) {
    // 60x46 matching x:68, y:480, yBase:524 (centered cleanly between 36..68 and 128..162 gables)
    const { canvas, ctx } = atlas.createOffscreen(60, 46);
    const arch = PixelCity.ArchKit;

    // Ground cast shadow under outer pillars
    ctx.fillStyle = out;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(5, 40, 11, 5);
    ctx.fillRect(44, 40, 11, 5);
    ctx.globalAlpha = 1;

    // Left & right carved stone drum plinths & crimson timber pillars
    const pillars = [6, 15, 41, 50];
    for (let i = 0; i < pillars.length; i++) {
      const px = pillars[i];
      ctx.fillStyle = out;
      ctx.fillRect(px, 14, 4, 29);
      ctx.fillStyle = '#9e2c24';
      ctx.fillRect(px + 1, 15, 2, 23);
      ctx.fillStyle = '#d4483a';
      ctx.fillRect(px + 1, 15, 1, 23);
      // Stone plinth base
      ctx.fillStyle = out;
      ctx.fillRect(px - 1, 38, 6, 6);
      ctx.fillStyle = '#cfc0ab';
      ctx.fillRect(px, 39, 4, 4);
      ctx.fillStyle = '#ede0cc';
      ctx.fillRect(px, 39, 4, 1);
    }

    // Carved Ba-Yu wooden lattice lintel & crossbeam (x: 6..54, y: 13..21)
    ctx.fillStyle = out;
    ctx.fillRect(6, 13, 48, 8);
    ctx.fillStyle = '#5c2a1a';
    ctx.fillRect(7, 14, 46, 6);
    ctx.fillStyle = '#8f472c';
    ctx.fillRect(7, 15, 46, 4);
    // Gold fretwork lattice inside side bays
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(10, 16, 4, 2);
    ctx.fillRect(46, 16, 4, 2);

    // Side-bay grey-slate upturned tiled eaves
    ctx.fillStyle = out;
    ctx.fillRect(2, 10, 17, 5);
    ctx.fillRect(41, 10, 17, 5);
    ctx.fillRect(0, 8, 4, 4);
    ctx.fillRect(56, 8, 4, 4);
    ctx.fillStyle = '#474c52';
    ctx.fillRect(3, 11, 15, 3);
    ctx.fillRect(42, 11, 15, 3);
    ctx.fillStyle = '#737b85';
    ctx.fillRect(4, 11, 13, 1);
    ctx.fillRect(43, 11, 13, 1);
    ctx.fillRect(1, 9, 2, 2);
    ctx.fillRect(57, 9, 2, 2);

    // Grand central Ba-Yu two-tier upturned slate tiled Pailou roof (x: 13..47, y: 1..13)
    ctx.fillStyle = out;
    ctx.fillRect(13, 7, 34, 7);
    ctx.fillRect(18, 3, 24, 5);
    ctx.fillRect(11, 5, 4, 4);
    ctx.fillRect(45, 5, 4, 4);
    ctx.fillRect(27, 0, 6, 4);

    ctx.fillStyle = '#383d42';
    ctx.fillRect(14, 8, 32, 5);
    ctx.fillStyle = '#596169';
    ctx.fillRect(19, 4, 22, 5);
    ctx.fillStyle = '#89949e';
    ctx.fillRect(20, 4, 20, 2);
    ctx.fillRect(12, 6, 2, 2);
    ctx.fillRect(46, 6, 2, 2);
    // Gold ridge crest & tile rib stripes
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(28, 1, 4, 2);
    for (let tx = 17; tx < 44; tx += 4) {
      ctx.fillStyle = '#292d30';
      ctx.fillRect(tx, 8, 1, 5);
    }

    // Twin hanging glowing red festival lanterns under side bays
    ctx.fillStyle = out;
    ctx.fillRect(10, 21, 5, 6);
    ctx.fillRect(45, 21, 5, 6);
    ctx.fillStyle = '#d93829';
    ctx.fillRect(11, 22, 3, 4);
    ctx.fillRect(46, 22, 3, 4);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(12, 23, 1, 2);
    ctx.fillRect(47, 23, 1, 2);
    ctx.fillStyle = '#f5c84c';
    ctx.fillRect(12, 27, 1, 2);
    ctx.fillRect(47, 27, 1, 2);

    // Center "CIQIKOU" gilded dark-lacquer archway plaque
    ctx.fillStyle = out;
    ctx.fillRect(13, 12, 34, 9);
    ctx.fillStyle = '#1c1412';
    ctx.fillRect(14, 13, 32, 7);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(14, 13, 32, 1);
    ctx.fillRect(14, 19, 32, 1);
    if (arch) {
      const tw = arch.measureMicroText('CIQIKOU');
      arch.drawMicroText(ctx, 'CIQIKOU', 14 + Math.floor((32 - tw) * 0.5), 14, '#ffe599');
    }

    return canvas;
  }

  function buildChuanOperaTeahouse(atlas, out) {
    // 76x54 matching x:214, y:482, yBase:534
    const { canvas, ctx } = atlas.createOffscreen(76, 54);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(3, 48, 70, 5);
    ctx.globalAlpha = 1;

    // Raised stone teahouse stage podium & central steps (y: 41..52)
    ctx.fillStyle = out;
    ctx.fillRect(3, 42, 70, 11);
    ctx.fillStyle = '#7a6e65';
    ctx.fillRect(4, 46, 68, 6);
    ctx.fillStyle = '#b5a494';
    ctx.fillRect(4, 45, 68, 2);
    // Center granite stair treads
    ctx.fillStyle = out;
    ctx.fillRect(29, 46, 18, 7);
    ctx.fillStyle = '#ded0be';
    ctx.fillRect(30, 47, 16, 2);
    ctx.fillStyle = '#b5a494';
    ctx.fillRect(30, 49, 16, 2);
    ctx.fillStyle = '#8c7e72';
    ctx.fillRect(30, 51, 16, 1);

    // Warm timber stage apron floor
    ctx.fillStyle = '#7d3f24';
    ctx.fillRect(4, 42, 68, 3);
    ctx.fillStyle = '#b5633c';
    ctx.fillRect(4, 42, 68, 1);

    // Open Sichuan Opera stage hall with crimson dragon-screen backdrop (x: 7..69, y: 20..42)
    ctx.fillStyle = '#240d0c';
    ctx.fillRect(7, 21, 62, 21);
    ctx.fillStyle = '#6e1914';
    ctx.fillRect(10, 23, 56, 19);
    ctx.fillStyle = '#99261d';
    ctx.fillRect(16, 24, 44, 17);
    // Gold embroidered Sichuan Opera cloud-mask motif on backdrop
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(24, 26, 28, 1);
    ctx.fillRect(34, 28, 8, 3);
    ctx.fillRect(30, 31, 16, 2);
    ctx.fillStyle = '#fff0a8';
    ctx.fillRect(36, 29, 4, 1);

    // Two Sichuan Opera Performers: Bian Lian (Face-Changing Master, left) & Huadan (right)
    // Bian Lian performer in crimson-black billowing cape & gilded opera crown
    ctx.fillStyle = out;
    ctx.fillRect(25, 31, 7, 11);
    ctx.fillStyle = '#c92e24';
    ctx.fillRect(26, 35, 5, 6);
    ctx.fillStyle = '#1f181c';
    ctx.fillRect(24, 36, 2, 4); // billowing sleeve cape
    ctx.fillStyle = '#f5c84c';
    ctx.fillRect(26, 36, 5, 1);
    ctx.fillStyle = '#fff5e6'; // painted opera mask face
    ctx.fillRect(27, 32, 3, 3);
    ctx.fillStyle = '#d93829';
    ctx.fillRect(28, 33, 1, 1);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(26, 30, 5, 2);

    // Huadan performer in emerald-teal & peach silk robe
    ctx.fillStyle = out;
    ctx.fillRect(44, 31, 7, 11);
    ctx.fillStyle = '#3ca396';
    ctx.fillRect(45, 35, 5, 6);
    ctx.fillStyle = '#f28296';
    ctx.fillRect(50, 36, 2, 4);
    ctx.fillStyle = '#f5d2ac';
    ctx.fillRect(46, 32, 3, 3);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(45, 30, 5, 2);

    // Four crimson lacquered stage pillars & draped curtains
    const cols = [6, 17, 55, 66];
    for (let i = 0; i < cols.length; i++) {
      const cx = cols[i];
      ctx.fillStyle = out;
      ctx.fillRect(cx, 20, 4, 23);
      ctx.fillStyle = '#a83026';
      ctx.fillRect(cx + 1, 21, 2, 20);
      ctx.fillStyle = '#d95242';
      ctx.fillRect(cx + 1, 21, 1, 20);
      ctx.fillStyle = '#d4c4b0';
      ctx.fillRect(cx, 40, 4, 3);
    }
    ctx.fillStyle = '#b82e24';
    ctx.fillRect(10, 23, 6, 14);
    ctx.fillRect(60, 23, 6, 14);

    // Wooden tea-table & teapot corners on left/right stage wings
    ctx.fillStyle = out;
    ctx.fillRect(11, 37, 6, 5);
    ctx.fillRect(59, 37, 6, 5);
    ctx.fillStyle = '#8c5330';
    ctx.fillRect(12, 38, 4, 3);
    ctx.fillRect(60, 38, 4, 3);
    ctx.fillStyle = '#f5efe2';
    ctx.fillRect(13, 36, 2, 2);
    ctx.fillRect(61, 36, 2, 2);

    // Two-tier Ba-Yu upturned dark-slate & crimson-gold tiled roof (y: 1..22)
    ctx.fillStyle = out;
    ctx.fillRect(2, 14, 72, 7);
    ctx.fillRect(7, 10, 62, 5);
    ctx.fillRect(0, 12, 4, 4);
    ctx.fillRect(72, 12, 4, 4);

    ctx.fillStyle = '#38383d';
    ctx.fillRect(3, 15, 70, 5);
    ctx.fillStyle = '#575961';
    ctx.fillRect(8, 11, 60, 5);
    ctx.fillStyle = '#828691';
    ctx.fillRect(10, 11, 56, 2);
    ctx.fillStyle = '#c94234';
    ctx.fillRect(3, 18, 70, 2);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(1, 13, 2, 2);
    ctx.fillRect(73, 13, 2, 2);

    // Upper roof tier
    ctx.fillStyle = out;
    ctx.fillRect(15, 5, 46, 7);
    ctx.fillRect(22, 2, 32, 4);
    ctx.fillRect(35, 0, 6, 3);
    ctx.fillStyle = '#404247';
    ctx.fillRect(16, 6, 44, 5);
    ctx.fillStyle = '#686b75';
    ctx.fillRect(23, 3, 30, 4);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(25, 2, 26, 2);
    ctx.fillRect(36, 0, 4, 2);

    // Center "OPERA" dark-lacquer gilded plaque
    ctx.fillStyle = out;
    ctx.fillRect(24, 16, 28, 8);
    ctx.fillStyle = '#1c1412';
    ctx.fillRect(25, 17, 26, 6);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(25, 17, 26, 1);
    ctx.fillRect(25, 22, 26, 1);
    if (arch) {
      const tw = arch.measureMicroText('OPERA');
      arch.drawMicroText(ctx, 'OPERA', 25 + Math.floor((26 - tw) * 0.5), 18, '#ffe28a');
    }

    return canvas;
  }

  function buildXiaomianStall(atlas, out) {
    // 56x44 matching x:118, y:602, yBase:644
    // Copper boiling noodle pot centered around local (28, 16) -> world (146, 618) for rising chili steam!
    const { canvas, ctx } = atlas.createOffscreen(56, 44);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(4, 39, 48, 4);
    ctx.globalAlpha = 1;

    // Stall frame (x: 4..52, y: 11..40)
    ctx.fillStyle = out;
    ctx.fillRect(4, 11, 48, 29);
    ctx.fillStyle = '#6e3d24';
    ctx.fillRect(5, 12, 46, 27);

    // Warm lit open cooking counter interior (x: 6..50, y: 13..28)
    ctx.fillStyle = '#2b1912';
    ctx.fillRect(6, 13, 44, 15);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(7, 14, 42, 13);
    ctx.fillStyle = '#fff6d6';
    ctx.fillRect(8, 14, 40, 3);

    // Hanging dried red Chongqing chili strings on left & right eaves
    ctx.fillStyle = '#d93829';
    ctx.fillRect(9, 15, 2, 6);
    ctx.fillRect(45, 15, 2, 6);
    ctx.fillStyle = '#ff664d';
    ctx.fillRect(9, 16, 1, 2);
    ctx.fillRect(45, 18, 1, 2);

    // Noodle chef silhouette behind counter + copper boiling noodle cauldron right at (23..33, 16..26) -> world (146, 618)
    ctx.fillStyle = '#241b16';
    ctx.fillRect(15, 16, 4, 4);
    ctx.fillStyle = '#ede4d2';
    ctx.fillRect(14, 20, 6, 5);
    // Glowing copper noodle cauldron + simmering broth + ladled bamboo basket
    ctx.fillStyle = out;
    ctx.fillRect(23, 18, 10, 9);
    ctx.fillStyle = '#b87638';
    ctx.fillRect(24, 20, 8, 6);
    ctx.fillStyle = '#e8a854';
    ctx.fillRect(24, 20, 4, 4);
    ctx.fillStyle = '#ff6b42'; // fiery chili-broth reflection rim
    ctx.fillRect(25, 19, 6, 2);
    ctx.fillStyle = '#fff5bd';
    ctx.fillRect(26, 19, 3, 1);

    // Porcelain noodle bowls & red chili oil jar on right counter
    ctx.fillStyle = '#f5efe2';
    ctx.fillRect(36, 22, 4, 3);
    ctx.fillRect(41, 22, 4, 3);
    ctx.fillStyle = '#d93829';
    ctx.fillRect(37, 22, 2, 1);
    ctx.fillRect(42, 22, 2, 1);

    // Sunlit timber serving counter ledge & red-and-timber lower apron (y: 26..39)
    ctx.fillStyle = '#cfa072';
    ctx.fillRect(5, 26, 46, 3);
    ctx.fillStyle = '#f5e1be';
    ctx.fillRect(6, 26, 44, 1);
    ctx.fillStyle = '#9e2e24';
    ctx.fillRect(6, 29, 44, 9);
    ctx.fillStyle = '#6e1e18';
    for (let px = 12; px < 48; px += 8) {
      ctx.fillRect(px, 30, 1, 7);
    }

    // Two low red Chongqing plastic/wooden noodle stools in front (y: 38..42)
    ctx.fillStyle = out;
    ctx.fillRect(14, 38, 6, 4);
    ctx.fillRect(36, 38, 6, 4);
    ctx.fillStyle = '#d93d2e';
    ctx.fillRect(15, 39, 4, 2);
    ctx.fillRect(37, 39, 4, 2);

    // Traditional Ba-Yu grey-tile roof canopy + "XIAOMIAN" sign (y: 1..13)
    ctx.fillStyle = out;
    ctx.fillRect(2, 5, 52, 8);
    ctx.fillRect(6, 1, 44, 5);
    ctx.fillRect(0, 4, 3, 4);
    ctx.fillRect(53, 4, 3, 4);
    ctx.fillStyle = '#3d4045';
    ctx.fillRect(3, 6, 50, 6);
    ctx.fillStyle = '#636870';
    ctx.fillRect(7, 2, 42, 5);
    ctx.fillStyle = '#9aa1ab';
    ctx.fillRect(9, 2, 38, 2);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(1, 5, 2, 2);
    ctx.fillRect(53, 5, 2, 2);

    ctx.fillStyle = out;
    ctx.fillRect(8, 7, 40, 8);
    ctx.fillStyle = '#1c1412';
    ctx.fillRect(9, 8, 38, 6);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(9, 8, 38, 1);
    if (arch) {
      const tw = arch.measureMicroText('XIAOMIAN');
      arch.drawMicroText(ctx, 'XIAOMIAN', 9 + Math.floor((38 - tw) * 0.5), 9, '#fff5cc');
    }

    return canvas;
  }

  function buildJiefangbeiKiosk(atlas, out) {
    // 44x38 matching x:504, y:480, yBase:516
    const { canvas, ctx } = atlas.createOffscreen(44, 38);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(3, 32, 38, 5);
    ctx.globalAlpha = 1;

    // Main urban kiosk shell (x: 4..40, y: 10..35)
    ctx.fillStyle = out;
    ctx.fillRect(4, 10, 36, 25);
    ctx.fillStyle = '#364952';
    ctx.fillRect(33, 11, 6, 23);

    // Warm slatted timber lower counter & sunlit oak serving ledge
    ctx.fillStyle = '#7a4a2c';
    ctx.fillRect(5, 23, 28, 11);
    ctx.fillStyle = '#5c361e';
    for (let wx = 8; wx < 32; wx += 4) {
      ctx.fillRect(wx, 25, 1, 9);
    }
    ctx.fillStyle = '#cfa072';
    ctx.fillRect(4, 22, 30, 3);
    ctx.fillStyle = '#f5e1be';
    ctx.fillRect(5, 22, 28, 1);

    // Glowing tourist showcase window (x: 6..32, y: 12..22)
    ctx.fillStyle = '#24333b';
    ctx.fillRect(6, 12, 26, 10);
    ctx.fillStyle = '#fae2a2';
    ctx.fillRect(7, 13, 24, 9);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(8, 13, 22, 2);

    // Miniature Jiefangbei clock-spire model & attendant inside booth
    ctx.fillStyle = '#a89b8a';
    ctx.fillRect(10, 16, 3, 6);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(11, 15, 1, 2);
    ctx.fillStyle = '#2c2019';
    ctx.fillRect(18, 15, 4, 4);
    ctx.fillStyle = '#c94638';
    ctx.fillRect(17, 19, 6, 3);
    // City map rack
    ctx.fillStyle = '#488fa3';
    ctx.fillRect(26, 16, 4, 6);
    ctx.fillStyle = '#ffdf85';
    ctx.fillRect(27, 17, 2, 2);

    // Cantilevered plaza canopy roof & "INFO" LED plaque (x: 1..43, y: 4..12)
    ctx.fillStyle = out;
    ctx.fillRect(1, 4, 42, 8);
    ctx.fillStyle = '#3b4e57';
    ctx.fillRect(2, 5, 40, 6);
    ctx.fillStyle = '#688491';
    ctx.fillRect(2, 5, 40, 3);
    ctx.fillStyle = '#d6e6eb';
    ctx.fillRect(3, 5, 38, 1);

    ctx.fillStyle = '#182126';
    ctx.fillRect(10, 6, 24, 6);
    if (arch) {
      const tw = arch.measureMicroText('INFO');
      arch.drawMicroText(ctx, 'INFO', 10 + Math.floor((24 - tw) * 0.5), 7, '#ffd966');
    }

    // Small camellia planter beside left corner
    ctx.fillStyle = out;
    ctx.fillRect(1, 27, 5, 8);
    ctx.fillStyle = '#8f4230';
    ctx.fillRect(2, 31, 3, 3);
    ctx.fillStyle = '#3d6630';
    ctx.fillRect(2, 28, 3, 3);
    ctx.fillStyle = '#e04f3e';
    ctx.fillRect(3, 28, 1, 1);

    return canvas;
  }

  function buildBayiSnackPavilion(atlas, out) {
    // 68x52 matching x:576, y:598, yBase:648
    const { canvas, ctx } = atlas.createOffscreen(68, 52);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(3, 46, 62, 5);
    ctx.globalAlpha = 1;

    // Main snack pavilion structure (x: 4..64, y: 12..47)
    ctx.fillStyle = out;
    ctx.fillRect(4, 12, 60, 35);
    ctx.fillStyle = '#6e3d28';
    ctx.fillRect(5, 13, 58, 33);

    // Rooftop ventilation & warm string-light poles (y: 4..12)
    ctx.fillStyle = out;
    ctx.fillRect(42, 6, 12, 6);
    ctx.fillStyle = '#b8b0a2';
    ctx.fillRect(43, 7, 10, 4);
    ctx.fillStyle = '#334045';
    ctx.fillRect(45, 8, 3, 2);

    // Glowing "SNACKS" neon crimson-gold fascia (x: 5..63, y: 12..20)
    ctx.fillStyle = out;
    ctx.fillRect(5, 12, 58, 8);
    ctx.fillStyle = '#1c1412';
    ctx.fillRect(6, 13, 56, 6);
    ctx.fillStyle = '#d93d2e';
    ctx.fillRect(6, 13, 56, 1);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(6, 18, 56, 1);
    if (arch) {
      const tw = arch.measureMicroText('BAYI FOOD');
      arch.drawMicroText(ctx, 'BAYI FOOD', 6 + Math.floor((56 - tw) * 0.5), 14, '#fff5cc');
    }

    // Striped red & warm-cream scalloped awning (x: 3..65, y: 20..25)
    ctx.fillStyle = out;
    ctx.fillRect(3, 20, 62, 5);
    for (let ax = 4; ax < 64; ax += 4) {
      const sw = Math.min(4, 64 - ax);
      ctx.fillStyle = ((((ax - 4) / 4) | 0) & 1) === 0 ? '#c93c2e' : '#f5ebd6';
      ctx.fillRect(ax, 21, sw, 3);
    }

    // Open warm-lit food market counter (skewers, hot & sour noodles, golden mahua)
    ctx.fillStyle = '#291711';
    ctx.fillRect(6, 25, 56, 13);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(7, 26, 54, 11);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(8, 26, 52, 2);

    // Hanging red lanterns flanking open counter
    ctx.fillStyle = '#d93829';
    ctx.fillRect(8, 27, 3, 4);
    ctx.fillRect(57, 27, 3, 4);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(9, 28, 1, 2);
    ctx.fillRect(58, 28, 1, 2);

    // Sizzling skewers grill (left), vendor (center), glass noodle bowls (right)
    ctx.fillStyle = '#332824';
    ctx.fillRect(14, 32, 12, 4);
    ctx.fillStyle = '#ff7038';
    ctx.fillRect(15, 33, 10, 2);
    ctx.fillStyle = '#f5c84c';
    ctx.fillRect(16, 31, 8, 2);
    ctx.fillStyle = '#241b16';
    ctx.fillRect(32, 28, 4, 4);
    ctx.fillStyle = '#d93d2e';
    ctx.fillRect(31, 32, 6, 4);
    ctx.fillStyle = '#f5efe2';
    ctx.fillRect(42, 32, 5, 3);
    ctx.fillRect(49, 32, 5, 3);
    ctx.fillStyle = '#e89838';
    ctx.fillRect(43, 31, 3, 1);
    ctx.fillRect(50, 31, 3, 1);

    // Oak counter ledge & red-and-timber market apron + 3 front stools
    ctx.fillStyle = '#cfa072';
    ctx.fillRect(5, 37, 58, 3);
    ctx.fillStyle = '#f5e1be';
    ctx.fillRect(6, 37, 56, 1);
    ctx.fillStyle = '#8c2d23';
    ctx.fillRect(6, 40, 56, 6);
    const stools = [14, 32, 50];
    for (let i = 0; i < stools.length; i++) {
      ctx.fillStyle = out;
      ctx.fillRect(stools[i], 45, 6, 4);
      ctx.fillStyle = '#d93d2e';
      ctx.fillRect(stools[i] + 1, 46, 4, 2);
    }

    return canvas;
  }

  function buildHotpotPavilion(atlas, out) {
    // 84x58 matching x:892, y:480, yBase:536
    // Iconic Nine-Grid Spicy Hotpot cauldron centered near local (40, 40) -> world (932, 520) for chili steam!
    const { canvas, ctx } = atlas.createOffscreen(84, 58);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(3, 52, 78, 5);
    ctx.globalAlpha = 1;

    // Carved Ba-Yu granite terrace plinth & steps (y: 44..56)
    ctx.fillStyle = out;
    ctx.fillRect(3, 45, 78, 12);
    ctx.fillStyle = '#85776b';
    ctx.fillRect(4, 48, 76, 8);
    ctx.fillStyle = '#c4b39f';
    ctx.fillRect(4, 46, 76, 3);
    // Center granite steps
    ctx.fillStyle = out;
    ctx.fillRect(32, 49, 20, 8);
    ctx.fillStyle = '#ded0be';
    ctx.fillRect(33, 50, 18, 2);
    ctx.fillStyle = '#b5a494';
    ctx.fillRect(33, 52, 18, 2);
    ctx.fillStyle = '#8c7e72';
    ctx.fillRect(33, 54, 18, 2);

    // Open hotpot pavilion dining hall (x: 8..76, y: 20..46)
    ctx.fillStyle = '#29120f';
    ctx.fillRect(8, 21, 68, 25);
    ctx.fillStyle = '#5e2318';
    ctx.fillRect(10, 23, 64, 23);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(14, 26, 56, 17);
    ctx.fillStyle = '#fff5d4';
    ctx.fillRect(24, 27, 36, 9);

    // Four crimson lacquered pavilion columns
    const cols = [7, 19, 61, 73];
    for (let i = 0; i < cols.length; i++) {
      const cx = cols[i];
      ctx.fillStyle = out;
      ctx.fillRect(cx, 20, 4, 26);
      ctx.fillStyle = '#a82d22';
      ctx.fillRect(cx + 1, 21, 2, 23);
      ctx.fillStyle = '#d9483b';
      ctx.fillRect(cx + 1, 21, 1, 23);
      ctx.fillStyle = '#d4c4b0';
      ctx.fillRect(cx, 44, 4, 2);
    }

    // Center Nine-Grid Hotpot Dining Table right at local (33..47, 36..46) -> cauldron (40, 40) = world (932, 520)!
    ctx.fillStyle = out;
    ctx.fillRect(32, 38, 18, 8);
    ctx.fillStyle = '#7a4424';
    ctx.fillRect(33, 39, 16, 4);
    ctx.fillStyle = '#522c16';
    ctx.fillRect(39, 43, 4, 3);
    // Brass & iron Nine-Grid boiling chili pot centered at (40, 40)
    ctx.fillStyle = out;
    ctx.fillRect(35, 35, 11, 7);
    ctx.fillStyle = '#d99f38';
    ctx.fillRect(36, 36, 9, 5);
    ctx.fillStyle = '#d93025'; // bubbling spicy crimson chili broth
    ctx.fillRect(37, 37, 7, 3);
    ctx.fillStyle = '#ff8a38'; // bright chili oil simmer highlights (nine-grid pattern)
    ctx.fillRect(37, 37, 2, 1);
    ctx.fillRect(40, 37, 1, 1);
    ctx.fillRect(42, 37, 2, 1);
    ctx.fillRect(38, 39, 2, 1);
    ctx.fillRect(41, 39, 2, 1);

    // Side spice & sesame-oil dipping-bowl tables + red stools
    ctx.fillStyle = out;
    ctx.fillRect(22, 39, 7, 7);
    ctx.fillRect(53, 39, 7, 7);
    ctx.fillStyle = '#8c5330';
    ctx.fillRect(23, 40, 5, 3);
    ctx.fillRect(54, 40, 5, 3);
    ctx.fillStyle = '#f5efe2';
    ctx.fillRect(24, 39, 2, 1);
    ctx.fillRect(55, 39, 2, 1);

    // Hanging red Chongqing festival lanterns under eaves
    const lanterns = [14, 26, 56, 68];
    for (let i = 0; i < lanterns.length; i++) {
      ctx.fillStyle = '#d93829';
      ctx.fillRect(lanterns[i], 26, 3, 4);
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(lanterns[i] + 1, 27, 1, 2);
    }

    // Ornate two-tier crimson-and-slate Ba-Yu pavilion roof (y: 1..22)
    ctx.fillStyle = out;
    ctx.fillRect(2, 14, 80, 7);
    ctx.fillRect(7, 10, 70, 5);
    ctx.fillRect(0, 12, 4, 4);
    ctx.fillRect(80, 12, 4, 4);
    ctx.fillStyle = '#382a2c';
    ctx.fillRect(3, 15, 78, 5);
    ctx.fillStyle = '#7d2a22';
    ctx.fillRect(8, 11, 68, 5);
    ctx.fillStyle = '#b83c30';
    ctx.fillRect(10, 11, 64, 2);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(1, 13, 2, 2);
    ctx.fillRect(81, 13, 2, 2);

    ctx.fillStyle = out;
    ctx.fillRect(16, 5, 52, 6);
    ctx.fillRect(24, 2, 36, 4);
    ctx.fillRect(39, 0, 6, 3);
    ctx.fillStyle = '#472522';
    ctx.fillRect(17, 6, 50, 4);
    ctx.fillStyle = '#992e24';
    ctx.fillRect(25, 3, 34, 4);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(27, 2, 30, 1);
    ctx.fillRect(40, 0, 4, 2);

    // "HOTPOT" carved gold-and-lacquer signboard
    ctx.fillStyle = out;
    ctx.fillRect(26, 16, 32, 8);
    ctx.fillStyle = '#1c1412';
    ctx.fillRect(27, 17, 30, 6);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(27, 17, 30, 1);
    ctx.fillRect(27, 22, 30, 1);
    if (arch) {
      const tw = arch.measureMicroText('HOTPOT');
      arch.drawMicroText(ctx, 'HOTPOT', 27 + Math.floor((30 - tw) * 0.5), 18, '#ffe28a');
    }

    return canvas;
  }

  function buildMiniStore24H(atlas, out) {
    // 42x42 matching x:1180, y:488, yBase:528
    const { canvas, ctx } = atlas.createOffscreen(42, 42);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(3, 36, 36, 5);
    ctx.globalAlpha = 1;

    // 3/4 outer convenience store shell
    ctx.fillStyle = out;
    ctx.fillRect(3, 6, 36, 33);
    ctx.fillStyle = '#8c7e74';
    ctx.fillRect(4, 7, 34, 4);
    ctx.fillStyle = '#544942';
    ctx.fillRect(34, 10, 4, 28);

    // Compact rooftop AC condenser
    ctx.fillStyle = out;
    ctx.fillRect(24, 3, 9, 5);
    ctx.fillStyle = '#c4baa8';
    ctx.fillRect(25, 4, 7, 3);
    ctx.fillStyle = '#2b3236';
    ctx.fillRect(26, 5, 2, 1);

    // Warm Chongqing amber-and-teal "24H" fascia sign (x: 4..34, y: 11..18)
    ctx.fillStyle = '#24363b';
    ctx.fillRect(4, 11, 30, 7);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(4, 11, 30, 2);
    ctx.fillStyle = '#c94638';
    ctx.fillRect(4, 16, 30, 2);
    ctx.fillStyle = '#171110';
    ctx.fillRect(10, 12, 20, 5);
    if (arch) {
      const tw = arch.measureMicroText('24H');
      arch.drawMicroText(ctx, '24H', 10 + Math.floor((20 - tw) * 0.5), 12, '#fff8de');
    }

    // Striped amber-and-cream shop awning
    ctx.fillStyle = out;
    ctx.fillRect(3, 18, 32, 4);
    for (let ax = 4; ax < 34; ax += 3) {
      const sw = Math.min(3, 34 - ax);
      ctx.fillStyle = ((((ax - 4) / 3) | 0) & 1) === 0 ? '#d97828' : '#f5eedc';
      ctx.fillRect(ax, 19, sw, 2);
    }

    // Glowing glass storefront window + beverage cooler & snack aisles
    ctx.fillStyle = '#382e26';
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
    ctx.fillStyle = '#d9483b'; ctx.fillRect(14, 25, 7, 2);
    ctx.fillStyle = '#e6b24e'; ctx.fillRect(14, 28, 7, 2);
    ctx.fillStyle = '#7ab862'; ctx.fillRect(14, 31, 7, 2);

    // Automatic glass entry door
    ctx.fillStyle = '#2d444a';
    ctx.fillRect(25, 23, 8, 15);
    ctx.fillStyle = '#8cc4c7';
    ctx.fillRect(26, 24, 6, 12);
    ctx.fillStyle = '#fae5b4';
    ctx.fillRect(27, 29, 4, 6);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(27, 25, 2, 1);

    return canvas;
  }

  function buildGrilledFishStall(atlas, out) {
    // 58x46 matching x:1024, y:600, yBase:644
    // Wanzhou Grilled Fish sizzling charcoal pan centered near local (28, 22) -> world (1052, 622)!
    const { canvas, ctx } = atlas.createOffscreen(58, 46);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(3, 40, 52, 5);
    ctx.globalAlpha = 1;

    // Stall frame (x: 4..54, y: 10..42)
    ctx.fillStyle = out;
    ctx.fillRect(4, 10, 50, 32);
    ctx.fillStyle = '#6b3a24';
    ctx.fillRect(5, 11, 48, 30);

    // Warm glowing open prep counter (x: 6..52, y: 16..30)
    ctx.fillStyle = '#291510';
    ctx.fillRect(6, 17, 46, 13);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(7, 18, 44, 11);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(8, 18, 42, 2);

    // Hanging dried red chili braids & garlic garlands
    ctx.fillStyle = '#d93829';
    ctx.fillRect(9, 19, 2, 6);
    ctx.fillRect(47, 19, 2, 6);
    ctx.fillStyle = '#f5eedc';
    ctx.fillRect(12, 19, 2, 4);
    ctx.fillRect(44, 19, 2, 4);

    // Sizzling Charcoal Wanzhou Grilled Fish Hearth right at local (21..36, 20..29) -> center (28, 22) = world (1052, 622)!
    ctx.fillStyle = out;
    ctx.fillRect(20, 20, 17, 9);
    ctx.fillStyle = '#332926';
    ctx.fillRect(21, 21, 15, 7);
    // Glowing red-orange charcoal embers beneath pan
    ctx.fillStyle = '#ff622e';
    ctx.fillRect(22, 26, 13, 2);
    ctx.fillStyle = '#ffe078';
    ctx.fillRect(25, 26, 6, 1);
    // Rectangular iron platter with sizzling whole grilled fish & bright red chili oil
    ctx.fillStyle = '#b83228';
    ctx.fillRect(22, 21, 13, 4);
    ctx.fillStyle = '#f2c172'; // crispy golden grilled fish fillet
    ctx.fillRect(24, 22, 9, 2);
    ctx.fillStyle = '#ff4f38'; // chili pepper bits
    ctx.fillRect(23, 21, 2, 1);
    ctx.fillRect(31, 23, 2, 1);
    ctx.fillStyle = '#74b856'; // scallion garnish
    ctx.fillRect(27, 22, 2, 1);

    // Timber counter ledge & lower stall apron + 2 stools
    ctx.fillStyle = '#cfa072';
    ctx.fillRect(5, 29, 48, 3);
    ctx.fillStyle = '#f5e1be';
    ctx.fillRect(6, 29, 46, 1);
    ctx.fillStyle = '#8c2d23';
    ctx.fillRect(6, 32, 46, 8);
    ctx.fillStyle = out;
    ctx.fillRect(14, 39, 6, 4);
    ctx.fillRect(38, 39, 6, 4);
    ctx.fillStyle = '#d93d2e';
    ctx.fillRect(15, 40, 4, 2);
    ctx.fillRect(39, 40, 4, 2);

    // Crimson & gold corrugated night-market awning + "GRILL" sign (y: 3..18)
    ctx.fillStyle = out;
    ctx.fillRect(2, 4, 54, 13);
    for (let ax = 3; ax < 55; ax += 4) {
      const sw = Math.min(4, 55 - ax);
      ctx.fillStyle = ((((ax - 3) / 4) | 0) & 1) === 0 ? '#c93829' : '#f5ebd6';
      ctx.fillRect(ax, 12, sw, 4);
    }
    ctx.fillStyle = '#4f241c';
    ctx.fillRect(3, 5, 52, 7);
    ctx.fillStyle = out;
    ctx.fillRect(14, 5, 30, 8);
    ctx.fillStyle = '#1c1412';
    ctx.fillRect(15, 6, 28, 6);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(15, 6, 28, 1);
    if (arch) {
      const tw = arch.measureMicroText('GRILL');
      arch.drawMicroText(ctx, 'GRILL', 15 + Math.floor((28 - tw) * 0.5), 7, '#ffe599');
    }

    return canvas;
  }

  function buildYangtzeCableCar(atlas, out) {
    // 34x28 iconic crimson-and-cream Yangtze River Cableway aerial cabin
    const { canvas, ctx } = atlas.createOffscreen(34, 28);

    // Overhead dual-cable trolley bogie & hanger arm centered at x=17, y=1
    ctx.fillStyle = out;
    ctx.fillRect(10, 0, 14, 4);
    ctx.fillRect(15, 3, 4, 7);
    ctx.fillStyle = '#9aa8ab';
    ctx.fillRect(11, 1, 12, 2);
    ctx.fillRect(16, 4, 2, 6);
    ctx.fillStyle = '#242e33';
    ctx.fillRect(12, 1, 2, 2);
    ctx.fillRect(20, 1, 2, 2);

    // Cabin outer contour (x: 3..31, y: 10..27)
    ctx.fillStyle = out;
    ctx.fillRect(3, 10, 28, 16);
    ctx.fillRect(5, 9, 24, 18);

    // Warm cream cabin roof & ventilation pod
    ctx.fillStyle = '#ebe0cc';
    ctx.fillRect(5, 10, 24, 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(6, 10, 22, 1);
    ctx.fillStyle = '#b84232';
    ctx.fillRect(12, 9, 10, 1);

    // Wide panoramic observation windows with warm interior light & sightseer silhouettes
    ctx.fillStyle = '#24353b';
    ctx.fillRect(5, 13, 24, 7);
    ctx.fillStyle = '#8ec7c9';
    ctx.fillRect(6, 14, 6, 5);
    ctx.fillRect(14, 14, 6, 5);
    ctx.fillRect(22, 14, 6, 5);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(7, 16, 4, 3);
    ctx.fillRect(15, 16, 4, 3);
    ctx.fillRect(23, 16, 4, 3);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(6, 14, 2, 1);
    ctx.fillRect(14, 14, 2, 1);
    ctx.fillRect(22, 14, 2, 1);
    ctx.fillStyle = '#291e1a';
    ctx.fillRect(9, 16, 2, 3);
    ctx.fillRect(17, 16, 2, 3);
    ctx.fillRect(24, 16, 2, 3);

    // Signature Chongqing Yangtze Cableway crimson lower hull + gold trim band
    ctx.fillStyle = '#f5c84c';
    ctx.fillRect(5, 20, 24, 1);
    ctx.fillStyle = '#c93829';
    ctx.fillRect(5, 21, 24, 4);
    ctx.fillStyle = '#8f2419';
    ctx.fillRect(6, 25, 22, 1);
    ctx.fillStyle = '#ffe599';
    ctx.fillRect(6, 22, 2, 1);
    ctx.fillRect(26, 22, 2, 1);

    return canvas;
  }

  function buildTwoRiversCruiseShip(atlas, out) {
    // 78x28 illuminated Ba-Yu Two-Rivers Night Cruise palace vessel (facing left)
    const { canvas, ctx } = atlas.createOffscreen(78, 28);

    // Top golden Ba-Yu upturned pavilion roof crown & mast
    ctx.fillStyle = out;
    ctx.fillRect(36, 0, 2, 4);
    ctx.fillRect(28, 3, 24, 5);
    ctx.fillStyle = '#b82e24';
    ctx.fillRect(29, 4, 22, 3);
    ctx.fillStyle = '#f5c84c';
    ctx.fillRect(26, 4, 4, 2);
    ctx.fillRect(50, 4, 4, 2);
    ctx.fillRect(30, 3, 20, 1);
    ctx.fillStyle = '#fff5bd';
    ctx.fillRect(36, 1, 2, 2);

    // Upper sightseeing deck & wheelhouse (x: 16..64, y: 7..14)
    ctx.fillStyle = out;
    ctx.fillRect(16, 7, 49, 7);
    ctx.fillStyle = '#293947';
    ctx.fillRect(17, 8, 47, 5);
    ctx.fillStyle = '#8ce6eb';
    ctx.fillRect(17, 9, 7, 3);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(18, 9, 2, 1);
    ctx.fillStyle = '#ffe294';
    for (let wx = 26; wx <= 58; wx += 6) {
      ctx.fillRect(wx, 9, 4, 3);
    }
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(17, 12, 47, 1);

    // Main golden banquet saloon deck (x: 10..70, y: 13..20)
    ctx.fillStyle = out;
    ctx.fillRect(10, 13, 61, 7);
    ctx.fillStyle = '#243340';
    ctx.fillRect(11, 14, 59, 5);
    ctx.fillStyle = '#ffe294';
    for (let wx = 13; wx <= 63; wx += 6) {
      ctx.fillRect(wx, 15, 4, 3);
    }
    ctx.fillStyle = '#fff8de';
    for (let wx = 14; wx <= 64; wx += 6) {
      ctx.fillRect(wx, 15, 2, 1);
    }
    // Neon crimson-gold & emerald promenade deck trim
    ctx.fillStyle = '#ff6b52';
    ctx.fillRect(11, 19, 59, 1);

    // Sleek cream-white cruise hull & dark red waterline (x: 2..75, y: 19..27)
    ctx.fillStyle = out;
    ctx.fillRect(4, 19, 71, 8);
    ctx.fillRect(2, 20, 4, 4);
    ctx.fillStyle = '#f0ede4';
    ctx.fillRect(5, 20, 69, 4);
    ctx.fillStyle = '#b8c4cc';
    ctx.fillRect(6, 23, 68, 2);
    ctx.fillStyle = '#b83228';
    ctx.fillRect(7, 25, 66, 1);

    // Warm golden bow lantern
    ctx.fillStyle = '#ffe680';
    ctx.fillRect(2, 20, 3, 2);
    ctx.fillStyle = '#fff9d6';
    ctx.fillRect(2, 20, 1, 1);

    return canvas;
  }

  function buildLizibaMonorailCar(atlas, out) {
    // 56x14 articulated 4-car Chongqing Rail Line 2 straddle-beam monorail
    const { canvas, ctx } = atlas.createOffscreen(56, 14);

    // Outer streamlined train silhouette (x: 0..56, y: 1..13)
    ctx.fillStyle = out;
    ctx.fillRect(2, 1, 52, 11);
    ctx.fillRect(1, 3, 54, 8);
    ctx.fillRect(0, 5, 56, 5);
    // Straddle-beam under-skirt bogies hugging the elevated concrete rail
    ctx.fillRect(6, 11, 10, 3);
    ctx.fillRect(23, 11, 10, 3);
    ctx.fillRect(40, 11, 10, 3);

    // Main ivory-cream roof & lower CRT Line-2 emerald-green livery
    ctx.fillStyle = '#f7f1e3';
    ctx.fillRect(3, 2, 50, 4);
    ctx.fillRect(2, 4, 52, 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(4, 2, 48, 1);

    // Emerald-teal Line 2 body & amber waist stripe
    ctx.fillStyle = '#2d7a64';
    ctx.fillRect(2, 7, 52, 4);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(3, 7, 50, 1);

    // Articulated dark bellows joints separating 4 cars (x=14, 27, 40)
    ctx.fillStyle = '#1f2629';
    ctx.fillRect(14, 2, 1, 9);
    ctx.fillRect(27, 2, 1, 9);
    ctx.fillRect(40, 2, 1, 9);

    // Front & rear sloping cab windshields + warm headlights/taillights
    ctx.fillStyle = '#80e3eb';
    ctx.fillRect(1, 5, 3, 3);
    ctx.fillRect(52, 5, 3, 3);
    ctx.fillStyle = '#fff9d6';
    ctx.fillRect(1, 5, 1, 1);
    ctx.fillRect(54, 5, 1, 1);
    ctx.fillStyle = '#ff6b52';
    ctx.fillRect(0, 8, 1, 2);
    ctx.fillStyle = '#ffe599';
    ctx.fillRect(55, 8, 1, 2);

    // Warm lit passenger windows across all 4 cars
    const winXs = [6, 10, 17, 21, 30, 34, 43, 47];
    for (let i = 0; i < winXs.length; i++) {
      ctx.fillStyle = '#1f2b30';
      ctx.fillRect(winXs[i], 4, 3, 3);
      ctx.fillStyle = '#ffe294';
      ctx.fillRect(winXs[i], 4, 2, 2);
    }

    // Straddle-beam skirt steel highlight
    ctx.fillStyle = '#475257';
    ctx.fillRect(7, 11, 8, 2);
    ctx.fillRect(24, 11, 8, 2);
    ctx.fillRect(41, 11, 8, 2);

    return canvas;
  }

  function buildJiefangbeiMonument(atlas, out) {
    // 44x74 matching x:596, y:432, yBase:506 (renders in EntityPool AFTER Nanbin Ave traffic!)
    const { canvas, ctx } = atlas.createOffscreen(44, 74);
    const du = PixelCity.DrawUtils;
    const cx = 22;

    // Octagonal stepped granite pedestal base (ly: 56..73 -> world y: 488..505)
    ctx.fillStyle = out;
    ctx.fillRect(1, 56, 42, 17);
    ctx.fillRect(6, 46, 32, 12);
    ctx.fillStyle = '#d4c3aa';
    ctx.fillRect(2, 57, 24, 15);
    ctx.fillStyle = '#8c7a66';
    ctx.fillRect(26, 57, 16, 15);
    ctx.fillStyle = '#f2e4ce';
    ctx.fillRect(2, 57, 40, 2);

    // Upper pedestal terrace & stone memorial parapet (ly: 46..57)
    ctx.fillStyle = '#dfd0b8';
    ctx.fillRect(7, 47, 20, 10);
    ctx.fillStyle = '#9e8b77';
    ctx.fillRect(27, 47, 10, 10);
    ctx.fillStyle = '#f5ebd8';
    ctx.fillRect(7, 47, 30, 1);

    // Tapered Ivory-Cream Monument Shaft (ly: 10..48 -> world y: 442..480)
    ctx.fillStyle = out;
    ctx.fillRect(cx - 9, 10, 18, 38);
    ctx.fillStyle = '#f0e2ca';
    ctx.fillRect(cx - 8, 11, 10, 36);
    ctx.fillStyle = '#bfb098';
    ctx.fillRect(cx + 2, 11, 6, 36);
    ctx.fillStyle = '#fff8e3';
    ctx.fillRect(cx - 8, 11, 2, 36);

    // Vertical memorial slit vents & crimson monument inscription bar
    ctx.fillStyle = '#332924';
    ctx.fillRect(cx - 4, 27, 2, 16);
    ctx.fillRect(cx + 2, 27, 2, 16);
    ctx.fillStyle = '#d9483b';
    ctx.fillRect(cx - 1, 31, 2, 8);

    // Iconic Illuminated 4-Sided Clock Crown & Observation Balcony (ly: 11..24)
    ctx.fillStyle = out;
    ctx.fillRect(cx - 11, 11, 22, 13);
    ctx.fillStyle = '#e6d6bc';
    ctx.fillRect(cx - 10, 12, 13, 11);
    ctx.fillStyle = '#a8967e';
    ctx.fillRect(cx + 3, 12, 7, 11);
    ctx.fillStyle = '#fff5e0';
    ctx.fillRect(cx - 10, 12, 1, 11);

    // Glowing circular clock dial at local (22, 18) -> world (618, 450)
    ctx.fillStyle = out;
    if (du && typeof du.fillPixelDisc1px === 'function') {
      du.fillPixelDisc1px(ctx, cx, 18, 4);
      ctx.fillStyle = '#fff5cc';
      du.fillPixelDisc1px(ctx, cx, 18, 3);
    } else {
      ctx.fillRect(cx - 4, 14, 8, 8);
      ctx.fillStyle = '#fff5cc';
      ctx.fillRect(cx - 3, 15, 6, 6);
    }
    ctx.fillStyle = out;
    ctx.fillRect(cx, 16, 1, 3);
    ctx.fillRect(cx, 18, 2, 1);

    // Rooftop observation ring & spire mast reaching ly = 0 (world y = 432)
    ctx.fillStyle = out;
    ctx.fillRect(cx - 10, 7, 20, 4);
    ctx.fillStyle = '#f5ebd8';
    ctx.fillRect(cx - 9, 8, 18, 2);
    ctx.fillStyle = out;
    ctx.fillRect(cx - 1, 0, 2, 8);
    ctx.fillStyle = '#ffe082';
    ctx.fillRect(cx, 0, 1, 6);
    ctx.fillStyle = '#d9382e';
    ctx.fillRect(cx + 1, 1, 4, 3); // fluttering crimson rooftop flag

    return canvas;
  }

  world.buildSprites = function (atlas, cfg) {
    const out = (cfg && cfg.palette && cfg.palette.outline) ? cfg.palette.outline : '#171110';

    // Rebuild every offscreen sprite cleanly from scratch for disposeWorld() safety
    atlas.props.cablewayStation    = buildCablewayStation(atlas, out);
    atlas.props.ciqikouGate        = buildCiqikouGate(atlas, out);
    atlas.props.chuanOperaTeahouse = buildChuanOperaTeahouse(atlas, out);
    atlas.props.xiaomianStall      = buildXiaomianStall(atlas, out);
    atlas.props.jiefangbeiMonument = buildJiefangbeiMonument(atlas, out);
    atlas.props.jiefangbeiKiosk    = buildJiefangbeiKiosk(atlas, out);
    atlas.props.bayiSnackPavilion  = buildBayiSnackPavilion(atlas, out);
    atlas.props.hotpotPavilion     = buildHotpotPavilion(atlas, out);
    atlas.props.miniStore24H       = buildMiniStore24H(atlas, out);
    atlas.props.grilledFishStall   = buildGrilledFishStall(atlas, out);

    atlas.worldSprites.yangtzeCableCar     = buildYangtzeCableCar(atlas, out);
    atlas.worldSprites.twoRiversCruiseShip = buildTwoRiversCruiseShip(atlas, out);
    atlas.worldSprites.lizibaMonorailCar   = buildLizibaMonorailCar(atlas, out);
  };
})(window);
