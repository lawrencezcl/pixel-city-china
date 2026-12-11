/* ==========================================================================
   World Pack: Guangzhou — sprites.js
   High-Detail Cached Offscreen 16-Bit Pixel Sprites:
   - 9 Foreground Props (atlas.props):
     waterBusPier, operaStageCanopy, qilouPillarGate, cantonKiosk,
     yumChaPavilion, miniStoreBingSutt, miniStoreHerbTea, partyPierBar,
     miniStore24H
   - 3 Moving World Sprites (atlas.worldSprites):
     baiyunCableCar, pearlNightFerry, dragonBoat
   Rebuilt cleanly from scratch on every buildSprites() call for
   SpriteAtlas.disposeWorld() 0x0 cache re-entry safety.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.Worlds || !PixelCity.Worlds.guangzhou) return;
  const world = PixelCity.Worlds.guangzhou;

  function buildWaterBusPier(atlas, out) {
    const { canvas, ctx } = atlas.createOffscreen(64, 46);
    const arch = PixelCity.ArchKit;

    // Soft dusk drop shadow beneath boardwalk
    ctx.fillStyle = out;
    ctx.globalAlpha = 0.26;
    ctx.fillRect(4, 39, 56, 6);
    ctx.globalAlpha = 1;

    // Timber pilings & warm wooden ferry pier deck (y: 29..44)
    const pilings = [6, 20, 38, 54];
    for (let i = 0; i < pilings.length; i++) {
      const px = pilings[i];
      ctx.fillStyle = out;
      ctx.fillRect(px, 34, 4, 10);
      ctx.fillStyle = '#59341d';
      ctx.fillRect(px + 1, 35, 2, 8);
    }

    ctx.fillStyle = out;
    ctx.fillRect(3, 29, 58, 10);
    ctx.fillStyle = '#8c5532';
    ctx.fillRect(4, 30, 56, 8);
    ctx.fillStyle = '#b87a4e';
    ctx.fillRect(4, 30, 56, 3);
    ctx.fillStyle = '#59341d';
    for (let gx = 9; gx < 58; gx += 6) {
      ctx.fillRect(gx, 31, 1, 7);
    }
    ctx.fillRect(4, 35, 56, 1);

    // Mooring bollards & coiled rope on left/right edges
    ctx.fillStyle = out;
    ctx.fillRect(6, 27, 4, 5);
    ctx.fillRect(54, 27, 4, 5);
    ctx.fillStyle = '#5a6870';
    ctx.fillRect(7, 28, 2, 3);
    ctx.fillRect(55, 28, 2, 3);
    ctx.fillStyle = '#d9be8b';
    ctx.fillRect(51, 34, 3, 2);

    // Left Lingnan wood-and-glass ticket booth (x: 8..34, y: 15..34)
    ctx.fillStyle = out;
    ctx.fillRect(8, 15, 26, 20);
    ctx.fillStyle = '#7a4a2c';
    ctx.fillRect(9, 16, 24, 18);
    ctx.fillStyle = '#a86c44';
    ctx.fillRect(9, 27, 24, 2);
    ctx.fillStyle = '#e0b37e';
    ctx.fillRect(10, 27, 22, 1);

    // Warm lit ticket service window + attendant silhouette
    ctx.fillStyle = '#241b16';
    ctx.fillRect(11, 18, 17, 9);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(12, 19, 15, 7);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(13, 19, 13, 2);
    ctx.fillStyle = '#2c2019';
    ctx.fillRect(17, 21, 4, 3);
    ctx.fillStyle = '#2e7b78';
    ctx.fillRect(16, 24, 6, 2);
    // Window counter vertical grille bars
    ctx.fillStyle = '#59341d';
    ctx.fillRect(15, 19, 1, 7);
    ctx.fillRect(23, 19, 1, 7);

    // Red-and-cream lifebuoy mounted on booth side
    ctx.fillStyle = out;
    ctx.fillRect(28, 21, 5, 5);
    ctx.fillStyle = '#d14738';
    ctx.fillRect(29, 22, 3, 3);
    ctx.fillStyle = '#f5eedc';
    ctx.fillRect(30, 23, 1, 1);
    ctx.fillRect(29, 23, 1, 1);
    ctx.fillRect(31, 23, 1, 1);

    // Right boarding arch & digital Water Bus departure board (x: 36..56, y: 16..34)
    ctx.fillStyle = out;
    ctx.fillRect(36, 16, 3, 18);
    ctx.fillRect(53, 16, 3, 18);
    ctx.fillStyle = '#4f6e70';
    ctx.fillRect(37, 17, 1, 16);
    ctx.fillRect(54, 17, 1, 16);

    // Digital ferry arrival board
    ctx.fillStyle = out;
    ctx.fillRect(39, 17, 14, 7);
    ctx.fillStyle = '#18242b';
    ctx.fillRect(40, 18, 12, 5);
    ctx.fillStyle = '#7ef5eb';
    ctx.fillRect(41, 19, 6, 1);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(41, 21, 9, 1);

    // Safety boarding turnstile rail
    ctx.fillStyle = out;
    ctx.fillRect(39, 29, 13, 3);
    ctx.fillStyle = '#d4a348';
    ctx.fillRect(40, 30, 11, 1);

    // Ornate Lingnan turquoise glazed tile & wood canopy roof (x: 2..62, y: 3..17)
    ctx.fillStyle = out;
    ctx.fillRect(2, 12, 60, 6);
    ctx.fillRect(5, 7, 54, 7);
    ctx.fillRect(10, 3, 44, 5);
    // Upturned Lingnan corner eaves
    ctx.fillRect(0, 10, 4, 4);
    ctx.fillRect(60, 10, 4, 4);

    // Turquoise ceramic barrel tiles + top golden-sunlit highlight
    ctx.fillStyle = '#1d4f4e';
    ctx.fillRect(3, 13, 58, 3);
    ctx.fillStyle = '#2e7b78';
    ctx.fillRect(6, 8, 52, 6);
    ctx.fillStyle = '#4aa8a4';
    ctx.fillRect(11, 4, 42, 5);
    ctx.fillStyle = '#84d6cf';
    ctx.fillRect(14, 4, 36, 2);
    ctx.fillRect(1, 11, 2, 2);
    ctx.fillRect(61, 11, 2, 2);
    for (let tx = 8; tx < 56; tx += 4) {
      ctx.fillStyle = '#184240';
      ctx.fillRect(tx, 8, 1, 6);
    }

    // Warm wood underside beam & glowing Edison eave lights
    ctx.fillStyle = '#6e3f23';
    ctx.fillRect(5, 16, 54, 1);
    ctx.fillStyle = '#ffe294';
    ctx.fillRect(11, 16, 2, 1);
    ctx.fillRect(24, 16, 2, 1);
    ctx.fillRect(39, 16, 2, 1);
    ctx.fillRect(51, 16, 2, 1);

    // Crisp "PIER" fascia plaque
    ctx.fillStyle = out;
    ctx.fillRect(21, 10, 22, 8);
    ctx.fillStyle = '#1a242b';
    ctx.fillRect(22, 11, 20, 6);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(22, 11, 20, 1);
    if (arch) {
      const tw = arch.measureMicroText('PIER');
      arch.drawMicroText(ctx, 'PIER', 22 + Math.floor((20 - tw) * 0.5), 12, '#fff6d6');
    }

    return canvas;
  }

  function buildOperaStageCanopy(atlas, out) {
    // 68x68 matching x:84, y:454, yBase:522
    const { canvas, ctx } = atlas.createOffscreen(68, 68);
    const arch = PixelCity.ArchKit;

    // Ground shadow beneath raised granite plinth
    ctx.fillStyle = out;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(4, 61, 60, 6);
    ctx.globalAlpha = 1;

    // Carved stone stage podium & wooden floor (y: 52..66)
    ctx.fillStyle = out;
    ctx.fillRect(4, 53, 60, 14);
    ctx.fillStyle = '#85786c';
    ctx.fillRect(5, 58, 58, 8);
    ctx.fillStyle = '#b5a696';
    ctx.fillRect(5, 58, 58, 2);
    // Center granite steps
    ctx.fillStyle = out;
    ctx.fillRect(25, 59, 18, 8);
    ctx.fillStyle = '#d6c8b6';
    ctx.fillRect(26, 60, 16, 2);
    ctx.fillStyle = '#b5a696';
    ctx.fillRect(26, 62, 16, 2);
    ctx.fillStyle = '#8f8276';
    ctx.fillRect(26, 64, 16, 2);

    // Stage floor plank apron & warm brass footlights
    ctx.fillStyle = '#8c4a2b';
    ctx.fillRect(5, 54, 58, 4);
    ctx.fillStyle = '#b86c42';
    ctx.fillRect(5, 54, 58, 1);
    const footXs = [10, 20, 33, 46, 56];
    for (let i = 0; i < footXs.length; i++) {
      ctx.fillStyle = out;
      ctx.fillRect(footXs[i] - 1, 55, 4, 3);
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(footXs[i], 55, 2, 2);
    }

    // Open stage interior with crimson embroidered backdrop & 2 Cantonese Opera performers (y: 28..54)
    ctx.fillStyle = '#2b0f0c';
    ctx.fillRect(8, 29, 52, 25);
    ctx.fillStyle = '#6e1c16';
    ctx.fillRect(10, 31, 48, 23);
    ctx.fillStyle = '#8f261e';
    ctx.fillRect(14, 33, 40, 19);
    // Embroidered golden phoenix-cloud motif on stage screen
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(20, 35, 28, 1);
    ctx.fillRect(29, 37, 10, 2);
    ctx.fillRect(25, 39, 18, 2);
    ctx.fillRect(31, 41, 6, 3);
    ctx.fillStyle = '#ffdf85';
    ctx.fillRect(32, 38, 4, 2);

    // Cantonese Opera Performers: Huadan (left) & Wusheng (right)
    // Huadan (teal-pink silk robe + ornate phoenix headdress)
    ctx.fillStyle = out;
    ctx.fillRect(22, 41, 6, 13);
    ctx.fillStyle = '#4ab5ad';
    ctx.fillRect(23, 46, 4, 7);
    ctx.fillStyle = '#f07a8e';
    ctx.fillRect(21, 47, 2, 4); // flowing water sleeve
    ctx.fillStyle = '#f5d2ac';
    ctx.fillRect(24, 43, 2, 3);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(22, 40, 6, 2); // phoenix crown
    ctx.fillStyle = '#d43a2e';
    ctx.fillRect(24, 39, 2, 1);

    // Wusheng (crimson armored robe + twin pheasant plumes)
    ctx.fillStyle = out;
    ctx.fillRect(39, 40, 6, 14);
    ctx.fillStyle = '#d43c30';
    ctx.fillRect(40, 46, 4, 7);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(40, 48, 4, 2);
    ctx.fillStyle = '#f5d2ac';
    ctx.fillRect(41, 43, 2, 3);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(40, 41, 4, 2);
    ctx.fillStyle = '#f7e49e';
    ctx.fillRect(38, 37, 1, 3); // left plume
    ctx.fillRect(45, 37, 1, 3); // right plume

    // Four crimson lacquered stage pillars + granite plinth bases + side velvet curtains
    const cols = [7, 17, 47, 57];
    for (let i = 0; i < cols.length; i++) {
      const cx = cols[i];
      ctx.fillStyle = out;
      ctx.fillRect(cx, 28, 4, 27);
      ctx.fillStyle = '#a83228';
      ctx.fillRect(cx + 1, 29, 2, 24);
      ctx.fillStyle = '#d95443';
      ctx.fillRect(cx + 2, 29, 1, 24);
      // Stone base
      ctx.fillStyle = '#d4c4b0';
      ctx.fillRect(cx, 52, 4, 3);
    }
    // Draped crimson side curtains
    ctx.fillStyle = '#c9362b';
    ctx.fillRect(10, 31, 6, 17);
    ctx.fillRect(52, 31, 6, 17);
    ctx.fillStyle = '#f06252';
    ctx.fillRect(11, 32, 2, 14);
    ctx.fillRect(54, 32, 2, 14);

    // Carved golden-crimson cornice & lintel frieze (y: 25..31)
    ctx.fillStyle = out;
    ctx.fillRect(6, 25, 56, 7);
    ctx.fillStyle = '#9e281e';
    ctx.fillRect(7, 26, 54, 5);
    ctx.fillStyle = '#e8b84b';
    for (let gx = 9; gx < 59; gx += 4) {
      ctx.fillRect(gx, 27, 2, 3);
    }

    // Two-tier ornate Lingnan crimson-gold & jade glazed tile roof (y: 2..26)
    // Lower sweeping eaves
    ctx.fillStyle = out;
    ctx.fillRect(2, 18, 64, 8);
    ctx.fillRect(6, 14, 56, 6);
    ctx.fillRect(0, 15, 5, 5);
    ctx.fillRect(63, 15, 5, 5);

    ctx.fillStyle = '#8f221b';
    ctx.fillRect(3, 19, 62, 5);
    ctx.fillStyle = '#bd3b2e';
    ctx.fillRect(7, 15, 54, 6);
    ctx.fillStyle = '#e05846';
    ctx.fillRect(9, 15, 50, 2);
    // Emerald-jade corner eave trim & gold upturned tips
    ctx.fillStyle = '#428f78';
    ctx.fillRect(3, 21, 62, 2);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(1, 16, 3, 2);
    ctx.fillRect(64, 16, 3, 2);

    // Upper pavilion roof tier
    ctx.fillStyle = out;
    ctx.fillRect(12, 8, 44, 8);
    ctx.fillRect(18, 5, 32, 5);
    ctx.fillRect(10, 6, 4, 4);
    ctx.fillRect(54, 6, 4, 4);

    ctx.fillStyle = '#a82c24';
    ctx.fillRect(13, 9, 42, 6);
    ctx.fillStyle = '#d44838';
    ctx.fillRect(19, 6, 30, 5);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(21, 5, 26, 2);
    ctx.fillRect(11, 7, 2, 2);
    ctx.fillRect(55, 7, 2, 2);

    // Ceramic ridge crest & gilded spire finial (y: 0..6)
    ctx.fillStyle = out;
    ctx.fillRect(31, 0, 6, 6);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(32, 1, 4, 4);
    ctx.fillStyle = '#fff5bd';
    ctx.fillRect(33, 1, 2, 2);
    ctx.fillStyle = '#62b89a';
    ctx.fillRect(22, 4, 3, 2);
    ctx.fillRect(43, 4, 3, 2);

    // Center "OPERA" dark-lacquer gilded plaque
    ctx.fillStyle = out;
    ctx.fillRect(20, 22, 28, 9);
    ctx.fillStyle = '#1c1412';
    ctx.fillRect(21, 23, 26, 7);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(21, 23, 26, 1);
    ctx.fillRect(21, 29, 26, 1);
    if (arch) {
      const tw = arch.measureMicroText('OPERA');
      arch.drawMicroText(ctx, 'OPERA', 21 + Math.floor((26 - tw) * 0.5), 24, '#ffe28a');
    }

    return canvas;
  }

  function buildQilouPillarGate(atlas, out) {
    // 38x42 matching x:244, y:482, yBase:520
    const { canvas, ctx } = atlas.createOffscreen(38, 42);

    // Soft cast ground shadow under left & right pier bases
    ctx.fillStyle = out;
    ctx.globalAlpha = 0.24;
    ctx.fillRect(2, 37, 11, 4);
    ctx.fillRect(25, 37, 11, 4);
    ctx.globalAlpha = 1;

    // Left & right Qilou colonnade pillars (x: 2..11 and 27..36, y: 11..40)
    ctx.fillStyle = out;
    ctx.fillRect(2, 11, 9, 29);
    ctx.fillRect(27, 11, 9, 29);

    // Granite base plinths
    ctx.fillStyle = '#756c64';
    ctx.fillRect(3, 33, 7, 6);
    ctx.fillRect(28, 33, 7, 6);
    ctx.fillStyle = '#b5aa9c';
    ctx.fillRect(3, 33, 7, 2);
    ctx.fillRect(28, 33, 7, 2);

    // Cream-ochre fluted stucco piers (lit on top/right)
    ctx.fillStyle = '#b8a07e';
    ctx.fillRect(3, 12, 3, 21);
    ctx.fillRect(28, 12, 3, 21);
    ctx.fillStyle = '#e6d4b5';
    ctx.fillRect(6, 12, 4, 21);
    ctx.fillRect(31, 12, 4, 21);
    ctx.fillStyle = '#f7ebd2';
    ctx.fillRect(8, 12, 2, 21);
    ctx.fillRect(33, 12, 2, 21);

    // Tiny warm sconce lamps on inner faces of piers
    ctx.fillStyle = out;
    ctx.fillRect(9, 24, 3, 4);
    ctx.fillRect(26, 24, 3, 4);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(10, 25, 2, 2);
    ctx.fillRect(26, 25, 2, 2);

    // Arched transom lintel & Manchurian Stained-Glass Windows (满洲窗)
    ctx.fillStyle = out;
    ctx.fillRect(4, 9, 30, 14);
    // Cut arched open bottom corners so NPCs/alley show beneath arch
    ctx.clearRect(11, 21, 16, 2);
    ctx.fillStyle = '#3d2418';
    ctx.fillRect(11, 20, 2, 3);
    ctx.fillRect(25, 20, 2, 3);

    // Cream Baroque-Lingnan upper cornice & stepped gable (y: 1..11)
    ctx.fillStyle = out;
    ctx.fillRect(1, 7, 36, 5);
    ctx.fillRect(7, 4, 24, 4);
    ctx.fillRect(13, 1, 12, 4);
    ctx.fillStyle = '#e6d4b5';
    ctx.fillRect(2, 8, 34, 3);
    ctx.fillRect(8, 5, 22, 3);
    ctx.fillRect(14, 2, 10, 3);
    ctx.fillStyle = '#f7ebd2';
    ctx.fillRect(14, 2, 10, 1);
    ctx.fillStyle = '#c95c48';
    ctx.fillRect(4, 9, 30, 1);
    // Jade ceramic crest medallion
    ctx.fillStyle = '#428f78';
    ctx.fillRect(16, 4, 6, 3);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(18, 5, 2, 1);

    // Manchurian stained-glass window grid (x: 10..28, y: 12..20)
    ctx.fillStyle = '#3d2418';
    ctx.fillRect(10, 12, 18, 8);
    // Left cobalt, center-left emerald, center-right ruby, right amber
    const glassCols = ['#3d78c4', '#42a66e', '#cf4238', '#f2c44d'];
    for (let i = 0; i < 4; i++) {
      const gx = 11 + i * 4;
      ctx.fillStyle = glassCols[i];
      ctx.fillRect(gx, 13, 3, 6);
      ctx.fillStyle = '#fff6d6';
      ctx.fillRect(gx, 13, 1, 1); // jewel glint
    }
    // Horizontal stained-glass muntin bar
    ctx.fillStyle = '#3d2418';
    ctx.fillRect(10, 16, 18, 1);

    return canvas;
  }

  function buildCantonKiosk(atlas, out) {
    // 42x38 matching x:562, y:472, yBase:508
    const { canvas, ctx } = atlas.createOffscreen(42, 38);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(3, 32, 36, 5);
    ctx.globalAlpha = 1;

    // Main sleek architectural kiosk body (x: 4..38, y: 10..35)
    ctx.fillStyle = out;
    ctx.fillRect(4, 10, 34, 25);
    ctx.fillStyle = '#364d54';
    ctx.fillRect(31, 11, 6, 23); // shaded side wing

    // Warm slatted timber lower counter & sunlit oak serving ledge
    ctx.fillStyle = '#7a4b2e';
    ctx.fillRect(5, 23, 26, 11);
    ctx.fillStyle = '#5c361e';
    for (let wx = 8; wx < 30; wx += 4) {
      ctx.fillRect(wx, 25, 1, 9);
    }
    ctx.fillStyle = '#cfa072';
    ctx.fillRect(4, 22, 28, 3);
    ctx.fillStyle = '#f5e1be';
    ctx.fillRect(5, 22, 26, 1);

    // Warm glowing glass display booth (x: 6..30, y: 12..22)
    ctx.fillStyle = '#24353b';
    ctx.fillRect(6, 12, 24, 10);
    ctx.fillStyle = '#fae2a2';
    ctx.fillRect(7, 13, 22, 9);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(8, 13, 20, 2);

    // Tiny Canton Tower souvenir models & attendant inside showcase
    ctx.fillStyle = '#e07a5f';
    ctx.fillRect(10, 17, 2, 5);
    ctx.fillStyle = '#7ef5eb';
    ctx.fillRect(11, 15, 1, 2);
    ctx.fillStyle = '#2c2019';
    ctx.fillRect(17, 15, 4, 4);
    ctx.fillStyle = '#3d7880';
    ctx.fillRect(16, 19, 6, 3);
    // Postcard / brochure rack on right
    ctx.fillStyle = '#488fa3';
    ctx.fillRect(24, 16, 4, 6);
    ctx.fillStyle = '#ffdf85';
    ctx.fillRect(25, 17, 2, 2);

    // Cantilevered steel-and-glass plaza roof (x: 1..41, y: 3..12)
    ctx.fillStyle = out;
    ctx.fillRect(1, 4, 40, 8);
    ctx.fillStyle = '#3b5761';
    ctx.fillRect(2, 5, 38, 6);
    ctx.fillStyle = '#68929e';
    ctx.fillRect(2, 5, 38, 3);
    ctx.fillStyle = '#d2ecee';
    ctx.fillRect(3, 5, 36, 1);

    // Illuminated LED fascia badge reading "INFO"
    ctx.fillStyle = '#18242b';
    ctx.fillRect(10, 6, 22, 6);
    if (arch) {
      const tw = arch.measureMicroText('INFO');
      arch.drawMicroText(ctx, 'INFO', 10 + Math.floor((22 - tw) * 0.5), 7, '#8ef5ef');
    }

    // Small potted Lingnan shrub by left counter corner
    ctx.fillStyle = out;
    ctx.fillRect(1, 27, 5, 8);
    ctx.fillStyle = '#8f4230';
    ctx.fillRect(2, 31, 3, 3);
    ctx.fillStyle = '#4a7a38';
    ctx.fillRect(2, 28, 3, 3);
    ctx.fillStyle = '#88bd58';
    ctx.fillRect(2, 28, 2, 1);

    return canvas;
  }

  function buildYumChaPavilion(atlas, out) {
    // 66x64 matching x:524, y:588, yBase:652
    // Dim sum steamer stack centered near local (24, 28) -> world (548, 616) for steam wisps!
    const { canvas, ctx } = atlas.createOffscreen(66, 64);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.26;
    ctx.fillRect(4, 57, 58, 6);
    ctx.globalAlpha = 1;

    // Granite Lingnan courtyard plinth & carved stone steps (y: 49..62)
    ctx.fillStyle = out;
    ctx.fillRect(4, 49, 58, 13);
    ctx.fillStyle = '#8a7e72';
    ctx.fillRect(5, 51, 56, 10);
    ctx.fillStyle = '#c4b6a4';
    ctx.fillRect(5, 50, 56, 3);
    // Center steps
    ctx.fillStyle = out;
    ctx.fillRect(24, 54, 18, 9);
    ctx.fillStyle = '#ded2c0';
    ctx.fillRect(25, 55, 16, 2);
    ctx.fillStyle = '#bfb09c';
    ctx.fillRect(25, 58, 16, 2);
    ctx.fillStyle = '#9c8f7e';
    ctx.fillRect(25, 60, 16, 2);

    // Carved low courtyard balustrades on left & right wings
    ctx.fillStyle = out;
    ctx.fillRect(6, 44, 18, 7);
    ctx.fillRect(42, 44, 18, 7);
    ctx.fillStyle = '#bfb09c';
    ctx.fillRect(7, 45, 16, 5);
    ctx.fillRect(43, 45, 16, 5);
    ctx.fillStyle = '#5c321e';
    for (let bx = 9; bx < 22; bx += 4) ctx.fillRect(bx, 47, 2, 2);
    for (let bx = 45; bx < 58; bx += 4) ctx.fillRect(bx, 47, 2, 2);

    // Warm lit Lingnan teahouse courtyard interior (x: 10..56, y: 24..50)
    ctx.fillStyle = '#2e1a12';
    ctx.fillRect(10, 24, 46, 26);
    ctx.fillStyle = '#5e3522';
    ctx.fillRect(12, 26, 42, 23);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(16, 29, 34, 17);
    ctx.fillStyle = '#fff5d4';
    ctx.fillRect(24, 30, 18, 10);

    // Rolled-up golden bamboo blinds (竹帘) hanging along upper eaves (y: 23..29)
    ctx.fillStyle = out;
    ctx.fillRect(12, 23, 42, 7);
    ctx.fillStyle = '#c9a25e';
    ctx.fillRect(13, 24, 40, 5);
    ctx.fillStyle = '#946d32';
    ctx.fillRect(13, 25, 40, 1);
    ctx.fillRect(13, 27, 40, 1);
    ctx.fillStyle = '#e8c47a';
    ctx.fillRect(13, 24, 40, 1);

    // Four dark teak timber columns
    const colXs = [9, 19, 44, 54];
    for (let i = 0; i < colXs.length; i++) {
      ctx.fillStyle = out;
      ctx.fillRect(colXs[i], 23, 4, 27);
      ctx.fillStyle = '#6e3d24';
      ctx.fillRect(colXs[i] + 1, 24, 2, 25);
    }

    // Courtyard Yum Cha Tea Table 1 (Left-center around local (24, 28) -> world (548, 616)!)
    // Stacked bamboo dim sum steamer baskets right at (22..27, 28..33)
    ctx.fillStyle = out;
    ctx.fillRect(19, 34, 13, 12);
    ctx.fillStyle = '#8c5330';
    ctx.fillRect(20, 35, 11, 5);
    ctx.fillStyle = '#63371d';
    ctx.fillRect(24, 40, 3, 5);
    // Bamboo steamer stack sitting high on serving stand at (22..27, 28..35)
    ctx.fillStyle = out;
    ctx.fillRect(21, 28, 7, 7);
    ctx.fillStyle = '#d9ab62';
    ctx.fillRect(22, 29, 5, 5);
    ctx.fillStyle = '#8c622b';
    ctx.fillRect(22, 31, 5, 1);
    ctx.fillStyle = '#fff4d6';
    ctx.fillRect(23, 29, 3, 1); // steamer lid highlight

    // Courtyard Yum Cha Tea Table 2 (Right terrace x: 37..48, y: 36..46)
    ctx.fillStyle = out;
    ctx.fillRect(36, 37, 12, 9);
    ctx.fillStyle = '#9c5c36';
    ctx.fillRect(37, 38, 10, 4);
    ctx.fillStyle = '#63371d';
    ctx.fillRect(41, 42, 2, 4);
    // Celadon teapot & tiny porcelain teacups
    ctx.fillStyle = '#5ca894';
    ctx.fillRect(39, 36, 4, 3);
    ctx.fillStyle = '#f5efe2';
    ctx.fillRect(44, 37, 2, 2);

    // Twin glowing red teahouse paper lanterns under eaves
    ctx.fillStyle = '#d93e30';
    ctx.fillRect(15, 30, 3, 4);
    ctx.fillRect(49, 30, 3, 4);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(16, 31, 1, 2);
    ctx.fillRect(50, 31, 1, 2);

    // Two-tier Lingnan blue-jade glazed ceramic tile roof (y: 2..24)
    // Lower roof tier
    ctx.fillStyle = out;
    ctx.fillRect(2, 16, 62, 8);
    ctx.fillRect(6, 12, 54, 6);
    ctx.fillRect(0, 14, 4, 4);
    ctx.fillRect(62, 14, 4, 4);

    ctx.fillStyle = '#254452';
    ctx.fillRect(3, 17, 60, 6);
    ctx.fillStyle = '#3c6a7a';
    ctx.fillRect(7, 13, 52, 6);
    ctx.fillStyle = '#73abbd';
    ctx.fillRect(10, 13, 46, 2);
    for (let tx = 8; tx < 58; tx += 4) {
      ctx.fillStyle = '#1b3440';
      ctx.fillRect(tx, 14, 1, 7);
    }

    // Upper roof tier
    ctx.fillStyle = out;
    ctx.fillRect(13, 7, 40, 7);
    ctx.fillRect(19, 4, 28, 4);
    ctx.fillStyle = '#2b505e';
    ctx.fillRect(14, 8, 38, 5);
    ctx.fillStyle = '#4f8394';
    ctx.fillRect(20, 5, 26, 4);
    ctx.fillStyle = '#8cc4d4';
    ctx.fillRect(22, 5, 22, 1);

    // Gilded gourd roof finial
    ctx.fillStyle = out;
    ctx.fillRect(31, 0, 4, 5);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(32, 1, 2, 3);

    // "TEA" carved wooden signboard plaque
    ctx.fillStyle = out;
    ctx.fillRect(24, 19, 18, 8);
    ctx.fillStyle = '#1e1612';
    ctx.fillRect(25, 20, 16, 6);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(25, 20, 16, 1);
    if (arch) {
      const tw = arch.measureMicroText('TEA');
      arch.drawMicroText(ctx, 'TEA', 25 + Math.floor((16 - tw) * 0.5), 21, '#ffe599');
    }

    return canvas;
  }

  function buildMiniStoreBingSutt(atlas, out) {
    // 42x42 matching x:704, y:606, yBase:646
    const { canvas, ctx } = atlas.createOffscreen(42, 42);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.26;
    ctx.fillRect(3, 36, 36, 5);
    ctx.globalAlpha = 1;

    // 3/4 isometric retro Guangzhou Bing Sutt outer frame
    ctx.fillStyle = out;
    ctx.fillRect(3, 5, 36, 34);
    ctx.fillStyle = '#756c64';
    ctx.fillRect(4, 6, 34, 4);
    // Shaded right side wall
    ctx.fillStyle = '#4e7a70';
    ctx.fillRect(34, 9, 4, 29);

    // Rooftop retro AC unit
    ctx.fillStyle = out;
    ctx.fillRect(24, 3, 9, 5);
    ctx.fillStyle = '#cfd8d6';
    ctx.fillRect(25, 4, 7, 3);
    ctx.fillStyle = '#4b5a5e';
    ctx.fillRect(26, 5, 2, 1);

    // Pastel mint-jade & cream mosaic tiled facade (x: 4..34, y: 10..38)
    ctx.fillStyle = '#76baa8';
    ctx.fillRect(4, 10, 30, 28);
    ctx.fillStyle = '#a6dcd0';
    ctx.fillRect(4, 10, 30, 3);
    // Subtle retro mosaic tile dots on lower bulkhead
    ctx.fillStyle = '#f2e5cf';
    for (let tx = 5; tx < 25; tx += 3) {
      ctx.fillRect(tx, 35, 2, 2);
    }

    // Glowing retro neon "BING" signboard (x: 4..34, y: 10..18)
    ctx.fillStyle = out;
    ctx.fillRect(4, 10, 30, 8);
    ctx.fillStyle = '#18242b';
    ctx.fillRect(5, 11, 28, 6);
    ctx.fillStyle = '#ff6e8a';
    ctx.fillRect(5, 11, 28, 1);
    ctx.fillStyle = '#7ef5eb';
    ctx.fillRect(5, 16, 28, 1);
    if (arch) {
      const tw = arch.measureMicroText('BING');
      arch.drawMicroText(ctx, 'BING', 5 + Math.floor((28 - tw) * 0.5), 12, '#fff8de');
    }

    // Striped retro teal-and-cream awning (x: 3..35, y: 18..22)
    ctx.fillStyle = out;
    ctx.fillRect(3, 18, 32, 5);
    for (let ax = 4; ax < 34; ax += 3) {
      const sw = Math.min(3, 34 - ax);
      ctx.fillStyle = ((((ax - 4) / 3) | 0) & 1) === 0 ? '#388a86' : '#f5e8cc';
      ctx.fillRect(ax, 19, sw, 3);
    }

    // Warm glowing Bing Sutt window (booth, pineapple buns & pendant lamp)
    ctx.fillStyle = '#24363b';
    ctx.fillRect(5, 23, 19, 12);
    ctx.fillStyle = '#fae5a8';
    ctx.fillRect(6, 24, 17, 10);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(7, 24, 15, 2);
    // Checkered Bing Sutt floor strip & red booth
    ctx.fillStyle = '#c94c42';
    ctx.fillRect(7, 29, 6, 4);
    ctx.fillStyle = '#e8a848'; // golden pineapple bun display tray
    ctx.fillRect(15, 28, 7, 3);
    ctx.fillStyle = '#6e452c';
    ctx.fillRect(15, 31, 7, 2);
    // Window glass sheen
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(8, 25, 2, 1);

    // Framed teal glass entry door
    ctx.fillStyle = '#2b5257';
    ctx.fillRect(26, 23, 7, 15);
    ctx.fillStyle = '#8ec9cc';
    ctx.fillRect(27, 24, 5, 11);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(28, 29, 3, 5);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(28, 25, 2, 1);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(31, 30, 1, 2);

    return canvas;
  }

  function buildMiniStoreHerbTea(atlas, out) {
    // 42x42 matching x:748, y:606, yBase:646
    const { canvas, ctx } = atlas.createOffscreen(42, 42);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.26;
    ctx.fillRect(3, 36, 36, 5);
    ctx.globalAlpha = 1;

    // Lingnan brick apothecary shophouse & green-glazed tiled roof eaves
    ctx.fillStyle = out;
    ctx.fillRect(3, 5, 36, 34);
    ctx.fillStyle = '#7d4932';
    ctx.fillRect(4, 10, 30, 28);
    ctx.fillStyle = '#5c3422';
    ctx.fillRect(34, 10, 4, 28); // right shaded wall

    // Traditional Lingnan green-glazed eaves ridge (y: 4..11)
    ctx.fillStyle = '#285449';
    ctx.fillRect(4, 6, 34, 5);
    ctx.fillStyle = '#478f7b';
    ctx.fillRect(5, 6, 32, 2);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(4, 6, 2, 2);
    ctx.fillRect(36, 6, 2, 2);

    // Carved dark-lacquer gold-trimmed "HERB" signboard plaque
    ctx.fillStyle = out;
    ctx.fillRect(5, 11, 29, 8);
    ctx.fillStyle = '#1e1511';
    ctx.fillRect(6, 12, 27, 6);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(6, 12, 27, 1);
    ctx.fillRect(6, 17, 27, 1);
    if (arch) {
      const tw = arch.measureMicroText('HERB');
      arch.drawMicroText(ctx, 'HERB', 6 + Math.floor((27 - tw) * 0.5), 13, '#ffe28a');
    }

    // Twin red herbal apothecary lanterns flanking sign
    ctx.fillStyle = '#d93e30';
    ctx.fillRect(4, 14, 2, 4);
    ctx.fillRect(33, 14, 2, 4);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(4, 15, 2, 2);
    ctx.fillRect(33, 15, 2, 2);

    // Open warm-lit apothecary counter & burnished brass Liangcha gourd cauldrons (大铜葫芦鼎)
    ctx.fillStyle = '#331d13';
    ctx.fillRect(5, 20, 20, 17);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(6, 21, 18, 9);
    // Medicine jar shelf along back wall
    ctx.fillStyle = '#4a3022';
    ctx.fillRect(7, 22, 16, 2);
    ctx.fillStyle = '#5ca894';
    ctx.fillRect(8, 21, 2, 2);
    ctx.fillRect(14, 21, 2, 2);
    ctx.fillRect(19, 21, 2, 2);

    // Sunlit teak counter ledge
    ctx.fillStyle = '#a66b40';
    ctx.fillRect(5, 30, 20, 7);
    ctx.fillStyle = '#d9a472';
    ctx.fillRect(5, 30, 20, 1);

    // Two gleaming burnished brass gourd cauldrons (x: 7..13 & x: 15..21, y: 23..30)
    const pots = [7, 15];
    for (let i = 0; i < pots.length; i++) {
      const px = pots[i];
      ctx.fillStyle = out;
      ctx.fillRect(px, 23, 6, 7);
      ctx.fillStyle = '#c48f28';
      ctx.fillRect(px + 1, 26, 4, 3);
      ctx.fillRect(px + 2, 24, 2, 2); // gourd neck
      ctx.fillStyle = '#f5cf64';
      ctx.fillRect(px + 1, 26, 2, 2);
      ctx.fillStyle = '#fff5bd';
      ctx.fillRect(px + 1, 26, 1, 1); // bright brass glint
    }
    // Porcelain herbal tea bowls on right counter
    ctx.fillStyle = '#f5efe2';
    ctx.fillRect(21, 28, 3, 2);

    // Carved teak lattice shop door on right (x: 26..34, y: 20..37)
    ctx.fillStyle = '#3d2214';
    ctx.fillRect(26, 20, 8, 17);
    ctx.fillStyle = '#6e3f24';
    ctx.fillRect(27, 21, 6, 15);
    ctx.fillStyle = '#f5cc7d';
    ctx.fillRect(28, 22, 4, 5);
    ctx.fillStyle = '#5c3422';
    ctx.fillRect(29, 22, 1, 5);

    return canvas;
  }

  function buildPartyPierBar(atlas, out) {
    // 56x40 matching x:1066, y:506, yBase:544
    const { canvas, ctx } = atlas.createOffscreen(56, 40);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.26;
    ctx.fillRect(3, 34, 50, 5);
    ctx.globalAlpha = 1;

    // Rooftop timber-and-steel railing + Edison string bulbs (y: 2..9)
    ctx.fillStyle = out;
    ctx.fillRect(5, 3, 46, 2);
    ctx.fillRect(5, 4, 2, 5);
    ctx.fillRect(27, 4, 2, 5);
    ctx.fillRect(49, 4, 2, 5);
    // Festive Edison bulbs
    const bulbs = [10, 16, 22, 32, 38, 44];
    for (let i = 0; i < bulbs.length; i++) {
      ctx.fillStyle = (i & 1) === 0 ? '#ffe599' : '#ff9c6e';
      ctx.fillRect(bulbs[i], 6 + (i & 1), 2, 2);
    }

    // Corrugated industrial shipping-container craft bar shell (x: 4..52, y: 9..36)
    ctx.fillStyle = out;
    ctx.fillRect(4, 9, 48, 27);
    ctx.fillStyle = '#2b4a59';
    ctx.fillRect(5, 10, 34, 25);
    // Corrugated vertical container ribs
    ctx.fillStyle = '#1b313b';
    for (let rx = 7; rx < 38; rx += 4) {
      ctx.fillRect(rx, 10, 1, 25);
    }
    ctx.fillStyle = '#3f6a7d';
    ctx.fillRect(5, 10, 34, 2);
    // Right rust-coral container wing
    ctx.fillStyle = '#bd533c';
    ctx.fillRect(39, 10, 12, 25);
    ctx.fillStyle = '#8f3826';
    ctx.fillRect(43, 10, 1, 25);
    ctx.fillRect(47, 10, 1, 25);

    // Glowing neon "BAR" sign on container fascia (x: 15..39, y: 10..17)
    ctx.fillStyle = out;
    ctx.fillRect(15, 10, 24, 7);
    ctx.fillStyle = '#182026';
    ctx.fillRect(16, 11, 22, 5);
    ctx.fillStyle = '#7ef5eb';
    ctx.fillRect(16, 11, 22, 1);
    if (arch) {
      const tw = arch.measureMicroText('BAR');
      arch.drawMicroText(ctx, 'BAR', 16 + Math.floor((22 - tw) * 0.5), 11, '#ff9c6e');
    }

    // Open warm lit serving hatch, beer tap tower & bartender (x: 8..46, y: 17..28)
    ctx.fillStyle = '#1a2024';
    ctx.fillRect(8, 17, 38, 11);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(9, 18, 36, 9);
    // Backlit colorful craft bottle shelves
    ctx.fillStyle = '#4a3222';
    ctx.fillRect(10, 21, 14, 1);
    ctx.fillStyle = '#6ec49c'; ctx.fillRect(11, 19, 2, 2);
    ctx.fillStyle = '#e89844'; ctx.fillRect(14, 19, 2, 2);
    ctx.fillStyle = '#d95340'; ctx.fillRect(17, 19, 2, 2);
    ctx.fillStyle = '#7ef5eb'; ctx.fillRect(20, 19, 2, 2);
    // Bartender silhouette + stainless tap tower
    ctx.fillStyle = '#241c18';
    ctx.fillRect(28, 19, 4, 4);
    ctx.fillStyle = '#334d57';
    ctx.fillRect(27, 23, 6, 4);
    ctx.fillStyle = '#d4e0e6';
    ctx.fillRect(38, 21, 4, 6);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(37, 21, 6, 2);

    // Industrial bar counter ledge + 3 front barstools (y: 27..37)
    ctx.fillStyle = out;
    ctx.fillRect(7, 27, 40, 4);
    ctx.fillStyle = '#cfa072';
    ctx.fillRect(8, 28, 38, 2);
    const stools = [12, 26, 40];
    for (let i = 0; i < stools.length; i++) {
      const sx = stools[i];
      ctx.fillStyle = out;
      ctx.fillRect(sx, 31, 6, 6);
      ctx.fillStyle = '#bd533c';
      ctx.fillRect(sx + 1, 31, 4, 2);
      ctx.fillStyle = '#5c666b';
      ctx.fillRect(sx + 2, 33, 2, 4);
    }

    return canvas;
  }

  function buildMiniStore24H(atlas, out) {
    // 42x40 matching x:1184, y:504, yBase:542
    const { canvas, ctx } = atlas.createOffscreen(42, 40);
    const arch = PixelCity.ArchKit;

    ctx.fillStyle = out;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(3, 34, 36, 5);
    ctx.globalAlpha = 1;

    // 3/4 outer convenience building shell
    ctx.fillStyle = out;
    ctx.fillRect(3, 5, 36, 32);
    ctx.fillStyle = '#8c8278';
    ctx.fillRect(4, 6, 34, 4);
    ctx.fillStyle = '#544b42';
    ctx.fillRect(34, 9, 4, 27); // right shaded wall

    // Compact rooftop HVAC condenser unit
    ctx.fillStyle = out;
    ctx.fillRect(24, 3, 9, 5);
    ctx.fillStyle = '#c4baa8';
    ctx.fillRect(25, 4, 7, 3);
    ctx.fillStyle = '#2b3236';
    ctx.fillRect(26, 5, 2, 1);

    // Crisp Lingnan 24H convenience fascia sign (x: 4..34, y: 10..17)
    ctx.fillStyle = '#243b40';
    ctx.fillRect(4, 10, 30, 7);
    ctx.fillStyle = '#2e7a76';
    ctx.fillRect(4, 10, 30, 2);
    ctx.fillStyle = '#e89844';
    ctx.fillRect(4, 15, 30, 2);
    ctx.fillStyle = '#16110e';
    ctx.fillRect(11, 11, 18, 5);
    if (arch) {
      const tw = arch.measureMicroText('24H');
      arch.drawMicroText(ctx, '24H', 11 + Math.floor((18 - tw) * 0.5), 11, '#fff8de');
    }
    ctx.fillStyle = '#8ad48e';
    ctx.fillRect(26, 12, 2, 3);

    // Clean striped shop awning
    ctx.fillStyle = out;
    ctx.fillRect(3, 17, 32, 4);
    for (let ax = 4; ax < 34; ax += 3) {
      const sw = Math.min(3, 34 - ax);
      ctx.fillStyle = ((((ax - 4) / 3) | 0) & 1) === 0 ? '#2e7a76' : '#f5eedc';
      ctx.fillRect(ax, 18, sw, 2);
    }

    // Glowing glass storefront window + beverage cooler + snack aisles
    ctx.fillStyle = '#383028';
    ctx.fillRect(4, 21, 30, 15);
    ctx.fillStyle = '#fae5b4';
    ctx.fillRect(5, 22, 18, 12);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(6, 22, 16, 2);
    // Beverage cooler + shelves
    ctx.fillStyle = '#6fc4c7';
    ctx.fillRect(6, 24, 6, 9);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(7, 25, 2, 2);
    ctx.fillStyle = '#5c4232';
    ctx.fillRect(13, 26, 9, 1);
    ctx.fillRect(13, 29, 9, 1);
    ctx.fillStyle = '#d96f55'; ctx.fillRect(14, 24, 7, 2);
    ctx.fillStyle = '#7ab862'; ctx.fillRect(14, 27, 7, 2);
    ctx.fillStyle = '#e6b24e'; ctx.fillRect(14, 30, 7, 2);

    // Automatic glass double door with specular glint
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

  function buildBaiyunCableCar(atlas, out) {
    // 30x28 scenic Baiyun Mountain aerial gondola cabin
    const { canvas, ctx } = atlas.createOffscreen(30, 28);

    // Overhead steel trolley bogie, pulley wheels & suspension arm
    ctx.fillStyle = out;
    ctx.fillRect(9, 0, 12, 4);
    ctx.fillRect(13, 3, 4, 7);
    ctx.fillStyle = '#9aaeb0';
    ctx.fillRect(10, 1, 10, 2);
    ctx.fillRect(14, 4, 2, 6);
    ctx.fillStyle = '#243036';
    ctx.fillRect(11, 1, 2, 2);
    ctx.fillRect(17, 1, 2, 2);

    // Gondola cabin outer contour
    ctx.fillStyle = out;
    ctx.fillRect(3, 10, 24, 16);
    ctx.fillRect(5, 9, 20, 18);

    // Sloped forest-jade gondola roof & ventilation cap
    ctx.fillStyle = '#346e5c';
    ctx.fillRect(5, 10, 20, 4);
    ctx.fillStyle = '#549e84';
    ctx.fillRect(6, 10, 18, 2);
    ctx.fillStyle = '#d9cdb8';
    ctx.fillRect(11, 9, 8, 1);

    // Panoramic cabin window with warm interior glow, passenger silhouettes & glass sheen
    ctx.fillStyle = '#243a40';
    ctx.fillRect(5, 14, 20, 6);
    ctx.fillStyle = '#7eb5b8';
    ctx.fillRect(6, 15, 8, 4);
    ctx.fillRect(16, 15, 8, 4);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(7, 17, 6, 2);
    ctx.fillRect(17, 17, 6, 2);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(6, 15, 2, 1);
    ctx.fillRect(16, 15, 2, 1);
    ctx.fillStyle = '#2b2019';
    ctx.fillRect(9, 16, 2, 3);
    ctx.fillRect(19, 16, 2, 3);

    // Cream & coral-red Guangzhou signature lower cabin hull
    ctx.fillStyle = '#f0e4cc';
    ctx.fillRect(5, 20, 20, 3);
    ctx.fillStyle = '#e07a5f';
    ctx.fillRect(5, 22, 20, 3);
    ctx.fillStyle = '#b8563d';
    ctx.fillRect(6, 25, 18, 1);
    // Warm marker lights
    ctx.fillStyle = '#ffe599';
    ctx.fillRect(6, 21, 2, 1);
    ctx.fillRect(22, 21, 2, 1);

    return canvas;
  }

  function buildPearlNightFerry(atlas, out) {
    // 76x28 illuminated double-deck Pearl River Night Cruise ship (facing left)
    const { canvas, ctx } = atlas.createOffscreen(76, 28);

    // Top Lingnan pavilion crown & glowing mast
    ctx.fillStyle = out;
    ctx.fillRect(35, 0, 2, 4);
    ctx.fillRect(28, 3, 22, 5);
    ctx.fillStyle = '#c93c30';
    ctx.fillRect(29, 4, 20, 3);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(27, 4, 3, 2);
    ctx.fillRect(48, 4, 3, 2);
    ctx.fillRect(30, 3, 18, 1);
    ctx.fillStyle = '#fff5bd';
    ctx.fillRect(35, 1, 2, 2);

    // Upper sightseeing deck & wheelhouse (x: 16..63, y: 7..13)
    ctx.fillStyle = out;
    ctx.fillRect(16, 7, 48, 7);
    ctx.fillStyle = '#2a3d4c';
    ctx.fillRect(17, 8, 46, 5);
    // Wheelhouse glass at bow left
    ctx.fillStyle = '#8ce6eb';
    ctx.fillRect(17, 9, 7, 3);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(18, 9, 2, 1);
    // Warm golden upper-deck cabin windows & neon magenta-gold rail trim
    ctx.fillStyle = '#ffe294';
    for (let wx = 26; wx <= 56; wx += 6) {
      ctx.fillRect(wx, 9, 4, 3);
    }
    ctx.fillStyle = '#ff6e8a';
    ctx.fillRect(17, 12, 46, 1);

    // Main illuminated saloon deck (x: 10..69, y: 13..20)
    ctx.fillStyle = out;
    ctx.fillRect(10, 13, 60, 7);
    ctx.fillStyle = '#233542';
    ctx.fillRect(11, 14, 58, 5);
    ctx.fillStyle = '#ffe294';
    for (let wx = 13; wx <= 61; wx += 6) {
      ctx.fillRect(wx, 15, 4, 3);
    }
    ctx.fillStyle = '#fff8de';
    for (let wx = 14; wx <= 62; wx += 6) {
      ctx.fillRect(wx, 15, 2, 1);
    }
    // Electric cyan neon deck promenade strip
    ctx.fillStyle = '#7ef5eb';
    ctx.fillRect(11, 19, 58, 1);

    // Tapered sleek white cruise hull & crimson waterline (x: 2..73, y: 19..27)
    ctx.fillStyle = out;
    ctx.fillRect(4, 19, 69, 8);
    ctx.fillRect(2, 20, 4, 4); // pointed bow prow
    ctx.fillStyle = '#edf2f5';
    ctx.fillRect(5, 20, 67, 4);
    ctx.fillStyle = '#b4c4cf';
    ctx.fillRect(6, 23, 66, 2);
    ctx.fillStyle = '#c94638';
    ctx.fillRect(7, 25, 64, 1);

    // Warm golden bow lantern
    ctx.fillStyle = '#ffe680';
    ctx.fillRect(2, 20, 3, 2);
    ctx.fillStyle = '#fff9d6';
    ctx.fillRect(2, 20, 1, 1);

    return canvas;
  }

  function buildDragonBoat(atlas, out) {
    // 64x20 traditional Lingnan painted Dragon Boat (facing right)
    const { canvas, ctx } = atlas.createOffscreen(64, 20);

    // Long slender painted hull (x: 8..54, y: 13..19)
    ctx.fillStyle = out;
    ctx.fillRect(8, 13, 46, 6);
    ctx.fillStyle = '#b8352a';
    ctx.fillRect(9, 14, 44, 3);
    // Golden painted dragon scales & emerald waterline
    ctx.fillStyle = '#e8b84b';
    for (let sx = 11; sx < 51; sx += 4) {
      ctx.fillRect(sx, 14, 2, 2);
    }
    ctx.fillStyle = '#3e8a6e';
    ctx.fillRect(10, 17, 42, 1);

    // Raised curved Dragon Tail at stern left (x: 0..10, y: 4..16)
    ctx.fillStyle = out;
    ctx.fillRect(4, 10, 6, 5);
    ctx.fillRect(1, 5, 5, 7);
    ctx.fillStyle = '#c9382e';
    ctx.fillRect(5, 11, 4, 3);
    ctx.fillRect(2, 6, 3, 5);
    ctx.fillStyle = '#ffe07d';
    ctx.fillRect(1, 5, 2, 2); // golden tail tip
    ctx.fillRect(4, 8, 3, 2); // trailing racing pennant

    // Carved ornate Dragon Head at bow right (x: 52..63, y: 4..16)
    ctx.fillStyle = out;
    ctx.fillRect(52, 8, 9, 8);
    ctx.fillRect(55, 4, 6, 5);
    ctx.fillRect(59, 9, 5, 5);
    // Green dragon mane, crimson head & open jaw, golden horns & white fangs
    ctx.fillStyle = '#3fa678';
    ctx.fillRect(53, 8, 3, 6);
    ctx.fillStyle = '#c9382e';
    ctx.fillRect(56, 8, 5, 4);
    ctx.fillRect(58, 12, 5, 2); // lower jaw
    ctx.fillStyle = '#ffe07d';
    ctx.fillRect(56, 4, 2, 4); // horn
    ctx.fillRect(58, 9, 2, 2); // bright eye glow
    ctx.fillRect(62, 10, 2, 1); // snout whisker
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(60, 11, 1, 1); // fang

    // Midship ceremonial canopy umbrella (罗伞) & red dragon drum (x: 26..36, y: 2..14)
    ctx.fillStyle = out;
    ctx.fillRect(30, 6, 2, 8);
    ctx.fillRect(26, 2, 10, 5);
    ctx.fillStyle = '#c9382e';
    ctx.fillRect(27, 3, 8, 3);
    ctx.fillStyle = '#ffe07d';
    ctx.fillRect(28, 2, 6, 1);
    ctx.fillRect(27, 6, 8, 1); // gold fringe
    // Red drum & drummer
    ctx.fillStyle = out;
    ctx.fillRect(32, 9, 5, 5);
    ctx.fillStyle = '#d94234';
    ctx.fillRect(33, 10, 3, 3);
    ctx.fillStyle = '#fff4d6';
    ctx.fillRect(33, 11, 1, 2);

    // 6 seated Lingnan paddlers with alternating racing vests & wooden paddles
    const paddlers = [14, 19, 24, 38, 43, 48];
    const vestCols = ['#d44638', '#e8b84b', '#3b8778'];
    for (let i = 0; i < paddlers.length; i++) {
      const px = paddlers[i];
      ctx.fillStyle = out;
      ctx.fillRect(px, 9, 3, 5);
      ctx.fillStyle = '#ecc29a';
      ctx.fillRect(px + 1, 9, 2, 2); // head
      ctx.fillStyle = vestCols[i % vestCols.length];
      ctx.fillRect(px + 1, 11, 2, 3); // racing vest
      // Angled wooden paddle shaft
      ctx.fillStyle = '#6b4226';
      ctx.fillRect(px + 2, 13, 1, 5);
    }

    return canvas;
  }

  world.buildSprites = function (atlas, cfg) {
    const out = (cfg && cfg.palette && cfg.palette.outline) ? cfg.palette.outline : '#1a1310';

    // Always rebuild every offscreen sprite cleanly from scratch for disposeWorld() safety
    atlas.props.waterBusPier      = buildWaterBusPier(atlas, out);
    atlas.props.operaStageCanopy  = buildOperaStageCanopy(atlas, out);
    atlas.props.qilouPillarGate   = buildQilouPillarGate(atlas, out);
    atlas.props.cantonKiosk       = buildCantonKiosk(atlas, out);
    atlas.props.yumChaPavilion    = buildYumChaPavilion(atlas, out);
    atlas.props.miniStoreBingSutt = buildMiniStoreBingSutt(atlas, out);
    atlas.props.miniStoreHerbTea  = buildMiniStoreHerbTea(atlas, out);
    atlas.props.partyPierBar      = buildPartyPierBar(atlas, out);
    atlas.props.miniStore24H      = buildMiniStore24H(atlas, out);

    atlas.worldSprites.baiyunCableCar  = buildBaiyunCableCar(atlas, out);
    atlas.worldSprites.pearlNightFerry = buildPearlNightFerry(atlas, out);
    atlas.worldSprites.dragonBoat      = buildDragonBoat(atlas, out);
  };
})(window);
