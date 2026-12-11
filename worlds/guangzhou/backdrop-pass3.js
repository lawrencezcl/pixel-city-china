/* ==========================================================================
   World Pack: Guangzhou — backdrop-pass3.js
   Pass 3: Plazas, Paving, Haizhu Kapok Tramway, Riverfront Parapet,
           Millennium Ancient Roadway Pit, Canton Night Dai Pai Dong Market,
           Street Furniture, Masked Ground Details, River Reflections &
           23 Crisp Pixel-Art City Signs.
   Registers the full 3-pass SceneComposer backdrop for 'guangzhou'.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.SceneComposer) return;

  const DEFAULT_PAL = {
    outline: '#1a1310',
    lampGlow: '#ffe08f',
    graniteCoping: '#c9b49b',
    graniteLight: '#b39f89',
    graniteMid: '#948272',
    graniteDark: '#6b5c53',
    plazaTileA: '#ccb99e',
    plazaTileB: '#b8a388',
    plazaTileC: '#d6c6ae',
    plazaGrid: '#8a765e',
    railing: '#dfd2bc',
    railingDark: '#4a3d33',
    kapokRed: '#e6523e',
    kapokBright: '#ff7a52'
  };

  // Canton Tower Plaza polygon notched around relocated Canton Tower base (652..720, 474..506)
  const CANTON_PLAZA_POLY = [
    [465, 474], [648, 474], [648, 508], [724, 508],
    [724, 474], [795, 474], [795, 590], [465, 590]
  ];

  // Yongqing Fang cobble alley wrapping cleanly around Chen Clan wings & Shiwan roof
  const YONGQING_ALLEY_POLY = [
    [18, 522], [315, 522], [315, 616], [240, 616],
    [240, 580], [229, 580], [229, 574], [206, 574],
    [206, 552], [114, 552], [114, 574], [87, 574],
    [87, 580], [76, 580], [76, 616], [18, 616]
  ];

  // Chen Clan Ancestral Hall granite flagstone forecourt
  const CHEN_CLAN_FORECOURT_POLY = [
    [18, 618], [325, 618], [325, 708], [18, 708]
  ];

  // Beijing Road Pedestrian Street excluding Dafo Temple (342..416, 576..634) & Yum Cha lawn (508..652)
  const BEIJING_RD_WEST_POLY = [
    [325, 592], [342, 592], [342, 634], [416, 634],
    [416, 592], [508, 592], [508, 708], [325, 708]
  ];

  const BEIJING_RD_EAST_POLY = [
    [652, 592], [800, 592], [800, 708], [652, 708]
  ];

  const YUM_CHA_TERRACE_POLY = [
    [520, 602], [596, 602], [596, 660], [520, 660]
  ];

  // Party Pier timber boardwalk segments around Pearl Brewery (842..952) & Live Stage (978..1050)
  const PARTY_BOARDWALK_MAIN_POLY = [
    [962, 528], [1260, 528], [1260, 596], [962, 596]
  ];
  const PARTY_BOARDWALK_EAST_WING = [
    [1050, 474], [1260, 474], [1260, 530], [1050, 530]
  ];
  const PARTY_BOARDWALK_MID_WING = [
    [952, 474], [978, 474], [978, 530], [952, 530]
  ];
  const PEARL_BREWERY_YARD_POLY = [
    [842, 528], [962, 528], [962, 596], [842, 596]
  ];

  // Night Dai Pai Dong stone market yard (x: 800..1260, y: 596..708)
  const DAI_PAI_DONG_YARD_POLY = [
    [800, 596], [1260, 596], [1260, 708], [800, 708]
  ];

  const CATENARY_POLE_XS = [80, 240, 400, 560, 740, 920, 1100];
  const RIVERFRONT_LAMP_XS = [88, 180, 290, 440, 540, 756, 840, 1020, 1180, 1244];
  const AVENUE_CROSSWALK_XS = [232, 340, 636, 744, 948];

  // Fixtures & colliders exclusion boxes for scatterGroundDetails guard
  const FIXTURE_GUARD_BOXES = [
    [84, 454, 68, 68],     // Opera Stage
    [244, 482, 38, 42],    // Qilou Gate
    [64, 550, 176, 68],    // Chen Clan Hall
    [344, 576, 72, 60],    // Dafo Temple
    [420, 634, 56, 28],    // Millennium Ancient Roadway pit
    [524, 588, 66, 64],    // Yum Cha Pavilion
    [560, 470, 46, 42],    // Canton Kiosk
    [650, 474, 74, 34],    // Relocated Canton Tower Base on Plaza
    [702, 604, 90, 46],    // Bing Sutt & Herb Tea
    [840, 466, 114, 64],   // Pearl Brewery Silos
    [976, 476, 76, 50],    // Party Pier Stage
    [1064, 504, 60, 44],   // Party Pier Bar
    [1182, 502, 46, 44],   // Mini 24H
    [956, 592, 292, 112],  // Dai Pai Dong Market
    [336, 394, 68, 46],    // Water Bus Pier
    [340, 474, 125, 114]   // NW Park walkway band checked in guard
  ];

  function getPal(cfg) {
    return (cfg && cfg.palette) ? cfg.palette : DEFAULT_PAL;
  }

  function outCol(p) {
    return p.outline || DEFAULT_PAL.outline;
  }

  function isClearOfFixtures(gx, gy) {
    // Keep out of river, paved promenade (410..424), tram tracks, and avenue
    if (gy < 425) return false;
    if (gy >= 434 && gy <= 444) return false;
    if (gy >= 450 && gy <= 475) return false;
    // Keep tramway crosswalk pads clear
    if (gy >= 424 && gy <= 452 && ((gx >= 320 && gx <= 368) || (gx >= 650 && gx <= 722))) return false;
    // Keep NW park diagonal sandstone walkway clear
    if (gx >= 338 && gx <= 466 && gy >= 474 && gy <= 590) {
      if (gx >= 340 && gx <= 406 && gy <= 558) return false;
      if (gx >= 394 && gx <= 466 && gy >= 526 && gy <= 562) return false;
      if (gx >= 352 && gx <= 390 && gy >= 546 && gy <= 590) return false;
    }
    for (let i = 0; i < FIXTURE_GUARD_BOXES.length - 1; i++) {
      const b = FIXTURE_GUARD_BOXES[i];
      if (gx >= b[0] && gx <= b[0] + b[2] && gy >= b[1] && gy <= b[1] + b[3]) {
        return false;
      }
    }
    return true;
  }

  // --------------------------------------------------------------------------
  // 1. Subtle Pearl River Reflections (Customs, IFC, CTF, Canton Fair, GZ Circle, Liede)
  // --------------------------------------------------------------------------
  function drawPearlRiverReflections(ctx, sky) {
    if (sky && typeof sky.drawWaterReflection === 'function') {
      // Canton Customs House (168, 224) — clear of Jiefang Bridge (205..235)
      sky.drawWaterReflection(ctx, 152, 293, 32, 46, '#f0d29c', 0.22, 168);
      sky.drawWaterReflection(ctx, 160, 295, 16, 26, '#fff2cc', 0.14, 173);

      // IFC West Tower (492..546, baseY=258) — west of Haixinsha prow (525..540)
      sky.drawWaterReflection(ctx, 496, 293, 28, 60, '#8cc2cc', 0.24, 519);
      sky.drawWaterReflection(ctx, 506, 294, 14, 46, '#f5d490', 0.16, 523);

      // CTF East Tower (672..728) — south of Haixinsha (y >= 306), flanking Canton Tower live LEDs
      sky.drawWaterReflection(ctx, 688, 306, 36, 56, '#e8a874', 0.22, 700);
      sky.drawWaterReflection(ctx, 700, 307, 16, 44, '#ffe09c', 0.16, 708);

      // Pazhou / Canton Fair wave exhibition halls (980..1150)
      sky.drawWaterReflection(ctx, 988,  293, 46, 30, '#9cc6cc', 0.18, 991);
      sky.drawWaterReflection(ctx, 1044, 293, 46, 32, '#fae09e', 0.18, 1051);
      sky.drawWaterReflection(ctx, 1096, 293, 44, 28, '#9cc6cc', 0.16, 1103);

      // Liede Bridge flanking pylon & cable reflections (avoiding bridge span 905..948)
      sky.drawWaterReflection(ctx, 888, 298, 16, 52, '#dce8ec', 0.18, 901);
      sky.drawWaterReflection(ctx, 948, 318, 16, 50, '#f5d896', 0.18, 953);
    }

    // Guangzhou Circle (1192, 198) iconic golden copper bi-disc reflection with hollow center gap
    const gcx = 1192;
    for (let dy = 0; dy < 54; dy += 2) {
      const ry = 294 + dy;
      const frac = dy / 54;
      const norm = (frac - 0.45) / 0.55;
      const halfSpan = Math.max(6, Math.round(22 * Math.sqrt(Math.max(0.18, 1 - norm * norm * 0.65))));
      const sway = Math.round(Math.sin(dy * 0.25) * 1.5);
      const isHoleRow = (dy >= 16 && dy <= 34);

      ctx.globalAlpha = Math.max(0.08, 0.26 * (1 - frac * 0.55));
      ctx.fillStyle = (dy % 4 === 0) ? '#fce29c' : '#e6b25c';
      if (isHoleRow) {
        const wingW = Math.max(4, halfSpan - 6);
        ctx.fillRect(gcx - halfSpan + sway, ry, wingW, 1);
        ctx.fillRect(gcx + 6 + sway, ry, wingW, 1);
      } else {
        ctx.fillRect(gcx - halfSpan + sway, ry, halfSpan * 2, 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // 2. Isometric & Stone Paving + Millennium Ancient Roadway Pit
  // --------------------------------------------------------------------------
  function drawMillenniumAncientRoadwayPit(ctx, outline) {
    // Exact collider footprint: (422, 636, 52, 24)
    const x = 422;
    const y = 636;
    const w = 52;
    const h = 24;

    // Subtle ground ambient shadow & outer museum frame
    ctx.fillStyle = outline;
    ctx.globalAlpha = 0.28;
    ctx.fillRect(x + 1, y + h, w, 3);
    ctx.globalAlpha = 1;

    ctx.fillStyle = outline;
    ctx.fillRect(x - 1, y - 1, w + 2, h + 2);

    // Granite & brushed bronze museum curb surround
    ctx.fillStyle = '#9c8b76';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#dfd0b8';
    ctx.fillRect(x, y, w, 2);
    ctx.fillStyle = '#695b4c';
    ctx.fillRect(x, y + h - 2, w, 2);

    // Recessed excavation pit interior (x+3..x+w-3, y+3..y+h-3 -> 46x18)
    const px = x + 3;
    const py = y + 3;
    const pw = w - 6;
    const ph = h - 6;
    ctx.fillStyle = outline;
    ctx.fillRect(px - 1, py - 1, pw + 2, ph + 2);

    // Archaeological strata walls descending from top edge:
    // Layer 1: Song / Ming grey-brick stratum
    ctx.fillStyle = '#6e6a68';
    ctx.fillRect(px, py, pw, 4);
    ctx.fillStyle = '#8f8a86';
    for (let bx = px + 2; bx < px + pw - 3; bx += 6) {
      ctx.fillRect(bx, py + 1, 4, 2);
    }

    // Layer 2: Tang Dynasty warm terracotta brick stratum
    ctx.fillStyle = '#8c4c38';
    ctx.fillRect(px, py + 4, pw, 4);
    ctx.fillStyle = '#b86c50';
    for (let bx = px + 4; bx < px + pw - 3; bx += 7) {
      ctx.fillRect(bx, py + 5, 4, 2);
    }

    // Layer 3: Han / Nanyue deep earthen foundation
    ctx.fillStyle = '#4f3626';
    ctx.fillRect(px, py + 8, pw, 3);

    // Excavated ancient imperial stone-flagged roadway floor
    ctx.fillStyle = '#75604b';
    ctx.fillRect(px, py + 11, pw, ph - 11);
    for (let sx = px + 1; sx < px + pw - 4; sx += 7) {
      ctx.fillStyle = ((sx & 2) === 0) ? '#a68d70' : '#8f775d';
      ctx.fillRect(sx, py + 12, 5, 3);
      ctx.fillStyle = '#bfa688';
      ctx.fillRect(sx, py + 12, 4, 1);
      ctx.fillStyle = '#5c4938';
      ctx.fillRect(sx + 1, py + 15, 5, 2);
    }

    // Recessed warm amber museum uplights illuminating the ancient strata
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(px + 3, py + 1, 2, 1);
    ctx.fillRect(px + Math.floor(pw * 0.5) - 1, py + 1, 2, 1);
    ctx.fillRect(px + pw - 5, py + 1, 2, 1);

    // Tempered cyan museum glass canopy over pit + frame seams & diagonal specular sheen
    ctx.fillStyle = '#73d4de';
    ctx.globalAlpha = 0.24;
    ctx.fillRect(px, py, pw, ph);

    ctx.fillStyle = '#2d4c54';
    ctx.globalAlpha = 0.72;
    ctx.fillRect(px + 15, py, 1, ph);
    ctx.fillRect(px + 30, py, 1, ph);
    ctx.fillRect(px, py + 8, pw, 1);

    // Crisp diagonal glass specular reflections
    ctx.fillStyle = '#dcfafd';
    ctx.globalAlpha = 0.56;
    ctx.fillRect(px + 3, py + 2, 5, 1);
    ctx.fillRect(px + 4, py + 3, 5, 1);
    ctx.fillRect(px + 5, py + 4, 3, 1);
    ctx.fillRect(px + 20, py + 3, 6, 1);
    ctx.fillRect(px + 21, py + 4, 5, 1);
    ctx.fillRect(px + 35, py + 2, 5, 1);
    ctx.fillRect(px + 36, py + 3, 4, 1);
    ctx.globalAlpha = 1;

    // Stainless steel museum guard-rail stanchions along north & south curbs
    ctx.fillStyle = '#2c363b';
    ctx.fillRect(x + 2, y - 3, w - 4, 1);
    ctx.fillStyle = '#b8c8cf';
    ctx.fillRect(x + 2, y - 4, w - 4, 1);
    for (let rx = x + 3; rx <= x + w - 4; rx += 11) {
      ctx.fillStyle = outline;
      ctx.fillRect(rx, y - 4, 2, 5);
      ctx.fillStyle = '#d4e0e6';
      ctx.fillRect(rx, y - 4, 1, 3);
    }
  }

  function drawCantonTowerPlaza(ctx, p, terrain) {
    const outline = outCol(p);

    // Crisp isometric sandstone plaza paving notched cleanly around Canton Tower base
    terrain.drawPavedPlaza(ctx, CANTON_PLAZA_POLY, {
      baseCol: p.plazaTileA || DEFAULT_PAL.plazaTileA,
      tileB: p.plazaTileB || DEFAULT_PAL.plazaTileB,
      tileC: p.plazaTileC || DEFAULT_PAL.plazaTileC,
      stepX: 22,
      stepY: 14,
      style: 'isometric',
      gridCol: p.plazaGrid || DEFAULT_PAL.plazaGrid,
      gridStep: 20,
      onClipped: function (g) {
        // Circular/octagonal granite viewing medallion surrounding Canton Tower base (686, 494)
        const mcx = 686;
        const mcy = 494;
        g.strokeStyle = '#635347';
        g.lineWidth = 3;
        g.beginPath();
        g.ellipse(mcx, mcy, 76, 36, 0, 0, Math.PI * 2);
        g.stroke();

        g.strokeStyle = '#e8d5b3';
        g.lineWidth = 2;
        g.beginPath();
        g.ellipse(mcx, mcy, 74, 34, 0, 0, Math.PI * 2);
        g.stroke();

        // Octagonal inlaid granite stone collar
        g.strokeStyle = '#85705c';
        g.lineWidth = 2;
        g.beginPath();
        g.ellipse(mcx, mcy, 58, 26, 0, 0, Math.PI * 2);
        g.stroke();

        g.strokeStyle = '#f2e4c8';
        g.lineWidth = 1;
        g.beginPath();
        g.ellipse(mcx, mcy, 56, 25, 0, 0, Math.PI * 2);
        g.stroke();

        // Radial viewing compass rays
        g.strokeStyle = '#8c7761';
        g.globalAlpha = 0.55;
        const rayAngles = [0.25, 0.78, 1.32, 1.82, 2.36, 2.89];
        for (let r = 0; r < rayAngles.length; r++) {
          const ang = rayAngles[r];
          g.beginPath();
          g.moveTo(Math.round(mcx + Math.cos(ang) * 38), Math.round(mcy + Math.sin(ang) * 16));
          g.lineTo(Math.round(mcx + Math.cos(ang) * 73), Math.round(mcy + Math.sin(ang) * 33));
          g.stroke();
        }
        g.globalAlpha = 1;
      }
    });

    // Top plaza sunlit curb rim & south retaining edge
    ctx.fillStyle = '#e8d8be';
    ctx.fillRect(465, 474, 183, 1);
    ctx.fillRect(724, 474, 71, 1);

    // Sunken granite steps stepping down from Canton Tower Plaza (y=582..594) to Beijing Road
    const stairSpans = [
      { x: 480, w: 54 },
      { x: 610, w: 78 }
    ];
    for (let s = 0; s < stairSpans.length; s++) {
      const st = stairSpans[s];
      ctx.fillStyle = outline;
      ctx.fillRect(st.x - 1, 582, st.w + 2, 13);
      for (let t = 0; t < 3; t++) {
        const ty = 583 + t * 4;
        ctx.fillStyle = (t === 0) ? '#dfd0b8' : ((t === 1) ? '#c9b89e' : '#b3a087');
        ctx.fillRect(st.x, ty, st.w, 3);
        ctx.fillStyle = '#f2e8d5';
        ctx.fillRect(st.x, ty, st.w, 1);
        ctx.fillStyle = '#756454';
        ctx.fillRect(st.x, ty + 3, st.w, 1);
      }
      // Flanking granite stair cheek blocks with warm embedded step lights
      ctx.fillStyle = outline;
      ctx.fillRect(st.x - 4, 581, 5, 13);
      ctx.fillRect(st.x + st.w - 1, 581, 5, 13);
      ctx.fillStyle = '#c9b89e';
      ctx.fillRect(st.x - 3, 582, 3, 11);
      ctx.fillRect(st.x + st.w, 582, 3, 11);
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(st.x - 2, 583, 2, 2);
      ctx.fillRect(st.x + st.w + 1, 583, 2, 2);
    }

    // Center iron safety handrail down wide ceremonial stairs
    ctx.fillStyle = outline;
    ctx.fillRect(648, 580, 2, 14);
    ctx.fillStyle = '#9aa8b0';
    ctx.fillRect(648, 580, 1, 12);

    // Low granite curb segments between plaza stairs with warm recessed step-lights
    const curbSegs = [
      [465, 476], [538, 606], [692, 795]
    ];
    for (let c = 0; c < curbSegs.length; c++) {
      const x0 = curbSegs[c][0];
      const x1 = curbSegs[c][1];
      ctx.fillStyle = outline;
      ctx.fillRect(x0, 587, x1 - x0, 6);
      ctx.fillStyle = '#8f7d69';
      ctx.fillRect(x0, 588, x1 - x0, 4);
      ctx.fillStyle = '#dfd0b8';
      ctx.fillRect(x0, 588, x1 - x0, 1);
      for (let bx = x0 + 14; bx < x1 - 10; bx += 28) {
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(bx, 589, 2, 2);
      }
    }
  }

  function drawChenClanAndYongqingPaving(ctx, p, terrain) {
    const outline = outCol(p);

    // 1. Yongqing Fang stone cobble alley (wrapping cleanly around Chen Clan Hall)
    terrain.drawPavedPlaza(ctx, YONGQING_ALLEY_POLY, {
      baseCol: '#858285',
      tileB: '#737074',
      tileC: '#969396',
      gridCol: '#545155',
      style: 'cobble',
      cobbleW: 10,
      cobbleH: 6
    });
    // Granite curb drainage channel along Qilou arcade edge
    ctx.fillStyle = '#635d5c';
    ctx.fillRect(18, 522, 297, 2);
    ctx.fillStyle = '#b3aba4';
    ctx.fillRect(18, 524, 297, 1);

    // Small Xiguan shop crates & potted terracotta kumquats tucked beside Qilou alley corners
    ctx.fillStyle = outline;
    ctx.fillRect(26, 526, 10, 7);
    ctx.fillStyle = '#99643d';
    ctx.fillRect(27, 527, 8, 5);
    ctx.fillStyle = '#c98e5b';
    ctx.fillRect(27, 527, 8, 1);

    ctx.fillStyle = outline;
    ctx.fillRect(288, 526, 8, 7);
    ctx.fillStyle = '#476b36';
    ctx.fillRect(289, 524, 6, 4);
    ctx.fillStyle = '#f29e38';
    ctx.fillRect(290, 525, 1, 1);
    ctx.fillRect(293, 526, 1, 1);

    // 2. Chen Clan Ancestral Hall Lingnan granite flagstone forecourt (x=18..325, y=618..708)
    terrain.drawPavedPlaza(ctx, CHEN_CLAN_FORECOURT_POLY, {
      baseCol: '#a69f96',
      tileB: '#948d85',
      tileC: '#b8b0a6',
      stepX: 20,
      stepY: 14,
      style: 'orthogonal',
      gridCol: '#69625b'
    });

    // Ceremonial central stone approach carpet & 3 granite threshold steps (x=124..196, y=618..627)
    ctx.fillStyle = '#bfb6ab';
    ctx.fillRect(132, 627, 56, 78);
    ctx.fillStyle = '#877f76';
    ctx.fillRect(132, 627, 1, 78);
    ctx.fillRect(187, 627, 1, 78);
    for (let gy = 638; gy < 702; gy += 12) {
      ctx.fillRect(132, gy, 56, 1);
    }

    ctx.fillStyle = outline;
    ctx.fillRect(123, 617, 74, 11);
    for (let t = 0; t < 3; t++) {
      const sy = 618 + t * 3;
      ctx.fillStyle = (t === 0) ? '#dbd3c8' : ((t === 1) ? '#bfb7ac' : '#a39b90');
      ctx.fillRect(124, sy, 72, 2);
      ctx.fillStyle = '#736c64';
      ctx.fillRect(124, sy + 2, 72, 1);
    }

    // Carved Granite Stone Drum Plinths (Baogushi) flanking Chen Clan Hall gate
    const drumXs = [115, 198];
    for (let i = 0; i < drumXs.length; i++) {
      const dx = drumXs[i];
      ctx.fillStyle = outline;
      ctx.fillRect(dx, 616, 10, 12);
      ctx.fillStyle = '#877f76';
      ctx.fillRect(dx + 1, 623, 8, 4); // carved plinth base
      ctx.fillStyle = '#c4bcb0';
      ctx.fillRect(dx + 2, 617, 6, 6); // circular stone drum body
      ctx.fillStyle = '#ebe4d8';
      ctx.fillRect(dx + 2, 617, 4, 2); // sunlit drum rim
      ctx.fillStyle = '#5c554e';
      ctx.fillRect(dx + 4, 619, 2, 2); // carved spiral motif
    }

    // Low Lingnan grey-brick & emerald-glazed tile wing courtyard walls (leaving side alleys open)
    const wingWalls = [
      [52, 95],
      [225, 268]
    ];
    for (let w = 0; w < wingWalls.length; w++) {
      const x0 = wingWalls[w][0];
      const x1 = wingWalls[w][1];
      const ww = x1 - x0;
      ctx.fillStyle = outline;
      ctx.fillRect(x0, 616, ww, 10);
      ctx.fillStyle = '#2a5754';
      ctx.fillRect(x0 + 1, 617, ww - 2, 3); // green-glazed tile coping
      ctx.fillStyle = '#427d78';
      ctx.fillRect(x0 + 1, 617, ww - 2, 1);
      ctx.fillStyle = '#73767d';
      ctx.fillRect(x0 + 1, 620, ww - 2, 5); // grey Lingnan brick wall
      ctx.fillStyle = '#57595e';
      for (let bx = x0 + 4; bx < x1 - 3; bx += 7) {
        ctx.fillRect(bx, 621, 1, 4);
      }
    }

    // Low perimeter granite courtyard curb at bottom corners (leaving central entry open)
    const southCurbs = [[20, 96], [224, 314]];
    for (let c = 0; c < southCurbs.length; c++) {
      const x0 = southCurbs[c][0];
      const ww = southCurbs[c][1] - x0;
      ctx.fillStyle = outline;
      ctx.fillRect(x0, 702, ww, 5);
      ctx.fillStyle = '#b5ada2';
      ctx.fillRect(x0 + 1, 703, ww - 2, 3);
      ctx.fillStyle = '#dcd5ca';
      ctx.fillRect(x0 + 1, 703, ww - 2, 1);
    }
  }

  function drawBeijingRoadAndPartyPierPaving(ctx, p, terrain) {
    const outline = outCol(p);

    // 1. Beijing Road Pedestrian Street (excluding Dafo Temple & Yum Cha Tea Garden lawn)
    terrain.drawPavedPlaza(ctx, BEIJING_RD_WEST_POLY, {
      baseCol: '#bfa88c',
      tileB: '#ad9479',
      tileC: '#cfb99e',
      stepX: 18,
      stepY: 12,
      style: 'orthogonal',
      gridCol: '#85705c'
    });

    // Yum Cha stone pavilion terrace & connecting garden flagstone stepping path
    terrain.drawPavedPlaza(ctx, YUM_CHA_TERRACE_POLY, {
      baseCol: '#c4b199',
      tileB: '#b39f86',
      tileC: '#d4c3aa',
      stepX: 16,
      stepY: 12,
      style: 'orthogonal',
      gridCol: '#877562'
    });
    // Garden stepping stones linking Beijing Rd (508, 636) -> Yum Cha -> East Beijing Rd (652, 650)
    const stepStones = [
      [508, 634, 12, 8], [596, 634, 12, 8], [612, 642, 12, 8],
      [628, 646, 12, 8], [642, 648, 10, 8], [550, 662, 16, 10],
      [550, 676, 16, 10], [550, 690, 16, 10]
    ];
    for (let i = 0; i < stepStones.length; i++) {
      const s = stepStones[i];
      ctx.fillStyle = '#857360';
      ctx.fillRect(s[0], s[1], s[2], s[3]);
      ctx.fillStyle = '#cbb89e';
      ctx.fillRect(s[0] + 1, s[1] + 1, s[2] - 2, s[3] - 2);
      ctx.fillStyle = '#dfd0b8';
      ctx.fillRect(s[0] + 1, s[1] + 1, s[2] - 2, 1);
    }

    // East Beijing Road (Bing Sutt & Herb Tea promenade)
    terrain.drawPavedPlaza(ctx, BEIJING_RD_EAST_POLY, {
      baseCol: '#b89f86',
      tileB: '#a68d74',
      tileC: '#c9b196',
      stepX: 18,
      stepY: 12,
      style: 'orthogonal',
      gridCol: '#7d6856'
    });

    // Millennium Ancient Roadway sunken archaeological glass showcase pit at (422, 636, 52, 24)
    drawMillenniumAncientRoadwayPit(ctx, outline);

    // 2. Pearl Brewery Concrete Courtyard & Party Pier Timber Boardwalk
    terrain.drawPavedPlaza(ctx, PEARL_BREWERY_YARD_POLY, {
      baseCol: '#7a6f69',
      tileB: '#6b615c',
      tileC: '#8a7e77',
      stepX: 22,
      stepY: 14,
      style: 'orthogonal',
      gridCol: '#524945'
    });

    const teakOpts = {
      baseCol: '#8a664a',
      tileB: '#7a593e',
      tileC: '#9c7556',
      stepX: 26,
      stepY: 7,
      style: 'orthogonal',
      gridCol: '#523826'
    };
    terrain.drawPavedPlaza(ctx, PARTY_BOARDWALK_MAIN_POLY, teakOpts);
    terrain.drawPavedPlaza(ctx, PARTY_BOARDWALK_EAST_WING, teakOpts);
    terrain.drawPavedPlaza(ctx, PARTY_BOARDWALK_MID_WING, teakOpts);

    // Boardwalk transition step rim separating timber deck (y=595) from Night Dai Pai Dong stone yard
    ctx.fillStyle = outline;
    ctx.fillRect(800, 594, 460, 4);
    ctx.fillStyle = '#a8927b';
    ctx.fillRect(800, 595, 460, 2);

    // 3. Canton Night Dai Pai Dong stone market yard (x=800..1260, y=596..708)
    terrain.drawPavedPlaza(ctx, DAI_PAI_DONG_YARD_POLY, {
      baseCol: '#695d58',
      tileB: '#5c514c',
      tileC: '#786b65',
      stepX: 18,
      stepY: 12,
      style: 'orthogonal',
      gridCol: '#473e3a',
      onClipped: function (g) {
        // Slightly warmer central stone aisle runner (y=640..675) for smooth walking visibility
        g.fillStyle = '#7d6f67';
        g.fillRect(804, 640, 452, 35);
        g.fillStyle = '#5c514c';
        for (let ax = 816; ax < 1256; ax += 20) {
          g.fillRect(ax, 640, 1, 35);
        }
        g.fillRect(804, 657, 452, 1);
      }
    });
  }

  // --------------------------------------------------------------------------
  // 3. Haizhu Tramway Corridor & Riverfront Promenade (y = 408..476)
  // --------------------------------------------------------------------------
  function drawPromenadeAndTramway(ctx, p, terrain) {
    const outline = outCol(p);

    // 1. Full-width south-bank granite river parapet railing along y = 409
    //    Leaves open gateway at Water Bus Pier (x=320..366) & bridge landings
    const railOpts = {
      outline: outline,
      curbCol: p.graniteCoping || DEFAULT_PAL.graniteCoping,
      railCol: p.railing || DEFAULT_PAL.railing,
      postCol: p.railingDark || DEFAULT_PAL.railingDark,
      postStep: 10,
      height: 8
    };
    terrain.drawRailing(ctx, 4, 409, 194, 409, railOpts);
    terrain.drawRailing(ctx, 214, 409, 320, 409, railOpts);
    terrain.drawRailing(ctx, 366, 409, 624, 409, railOpts);
    terrain.drawRailing(ctx, 646, 409, 934, 409, railOpts);
    terrain.drawRailing(ctx, 960, 409, 1276, 409, railOpts);

    // Carved granite pier portal pillars framing Water Bus Pier opening (320 & 366)
    const pierPosts = [320, 366];
    for (let i = 0; i < pierPosts.length; i++) {
      const px = pierPosts[i];
      ctx.fillStyle = outline;
      ctx.fillRect(px - 3, 398, 7, 13);
      ctx.fillStyle = '#b8a58e';
      ctx.fillRect(px - 2, 399, 5, 11);
      ctx.fillStyle = '#dfd0b8';
      ctx.fillRect(px - 2, 399, 5, 2);
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(px - 1, 401, 3, 2);
    }

    // Stone bridge abutment posts at Jiefang, Haixin & Liede Bridge portals
    const bridgePosts = [194, 214, 624, 646, 934, 960];
    for (let i = 0; i < bridgePosts.length; i++) {
      const bx = bridgePosts[i];
      ctx.fillStyle = outline;
      ctx.fillRect(bx - 2, 400, 5, 11);
      ctx.fillStyle = '#c4b299';
      ctx.fillRect(bx - 1, 401, 3, 9);
      ctx.fillStyle = '#ebe0cc';
      ctx.fillRect(bx - 1, 401, 3, 1);
    }

    // 2. Haizhu Kapok Tramway twin steel rails (y = 436..442) inside green grass trambed (y = 425..450)
    // Granite trambed border curbs (gapped at Water Bus Pier 322..366 & Canton Tower crossing 652..720)
    const curbSegments = [
      [0, 322],
      [366, 652],
      [720, 1280]
    ];
    for (let c = 0; c < curbSegments.length; c++) {
      const sx = curbSegments[c][0];
      const sw = curbSegments[c][1] - sx;
      ctx.fillStyle = '#9e8c78';
      ctx.fillRect(sx, 424, sw, 2);
      ctx.fillRect(sx, 450, sw, 2);
      ctx.fillStyle = '#c9b69c';
      ctx.fillRect(sx, 424, sw, 1);
      ctx.fillRect(sx, 450, sw, 1);
    }

    // Embedded railway sleepers/ties inside grass trambed
    for (let tx = 4; tx < 1278; tx += 8) {
      if ((tx >= 322 && tx <= 366) || (tx >= 654 && tx <= 718)) continue;
      ctx.fillStyle = '#473e38';
      ctx.fillRect(tx, 435, 3, 8);
      ctx.fillStyle = '#6b5e54';
      ctx.fillRect(tx + 1, 435, 1, 8);
    }

    // Twin continuous steel tram rails at y = 436 & y = 442
    ctx.fillStyle = '#242022';
    ctx.fillRect(0, 437, 1280, 1);
    ctx.fillRect(0, 443, 1280, 1);
    ctx.fillStyle = '#a8b5ba';
    ctx.fillRect(0, 436, 1280, 1);
    ctx.fillRect(0, 442, 1280, 1);
    ctx.fillStyle = '#e0eaed';
    for (let rx = 0; rx < 1280; rx += 6) {
      ctx.fillRect(rx, 436, 3, 1);
      ctx.fillRect(rx + 2, 442, 3, 1);
    }

    // Overhead catenary contact wire + slender catenary poles at exact x positions
    ctx.fillStyle = '#2e383d';
    ctx.globalAlpha = 0.48;
    ctx.fillRect(0, 400, 1280, 1);
    ctx.fillRect(0, 403, 1280, 1);
    ctx.globalAlpha = 1;

    for (let i = 0; i < CATENARY_POLE_XS.length; i++) {
      const px = CATENARY_POLE_XS[i];
      // Vertical steel pole anchored on north curb of trambed (y = 425)
      ctx.fillStyle = outline;
      ctx.fillRect(px - 1, 397, 4, 28);
      ctx.fillStyle = '#455459';
      ctx.fillRect(px, 398, 2, 26);
      ctx.fillStyle = '#8fa0a6';
      ctx.fillRect(px, 398, 1, 25);
      // Cantilever crossarm extending over tram rails
      ctx.fillStyle = outline;
      ctx.fillRect(px - 1, 398, 10, 3);
      ctx.fillStyle = '#75858a';
      ctx.fillRect(px, 399, 8, 1);
      ctx.fillStyle = '#d9b252';
      ctx.fillRect(px + 6, 400, 2, 3); // insulator drop
    }

    // Tiny Tram Platform Shelter Markers (CANTON TOWER & PARTY PIER)
    drawTramStopMarker(ctx, 486, 445, outline);
    drawTramStopMarker(ctx, 1032, 445, outline);

    // 3. Crisp dashed lane markings along the riverfront avenue (y = 462, continuous across 644..724)
    ctx.fillStyle = p.roadMarking || '#e8d7b2';
    for (let dx = 6; dx < 1272; dx += 16) {
      let skipCross = false;
      for (let c = 0; c < AVENUE_CROSSWALK_XS.length; c++) {
        if (dx >= AVENUE_CROSSWALK_XS[c] - 9 && dx <= AVENUE_CROSSWALK_XS[c] + 9) {
          skipCross = true;
          break;
        }
      }
      if (skipCross) continue;
      ctx.fillRect(dx, 462, 8, 1);
    }
  }

  function drawTramStopMarker(ctx, x, y, outline) {
    // Raised narrow stone stop platform pad along south edge of tramway
    ctx.fillStyle = outline;
    ctx.fillRect(x, y, 52, 6);
    ctx.fillStyle = '#c4b299';
    ctx.fillRect(x + 1, y + 1, 50, 4);
    ctx.fillStyle = '#e6d8be';
    ctx.fillRect(x + 1, y + 1, 50, 1);

    // Sleek steel-and-glass mini tram canopy shelter
    ctx.fillStyle = outline;
    ctx.fillRect(x + 4, y - 10, 2, 11);
    ctx.fillRect(x + 36, y - 10, 2, 11);
    ctx.fillRect(x + 2, y - 13, 38, 5);
    ctx.fillStyle = '#2d4d52';
    ctx.fillRect(x + 3, y - 12, 36, 3);
    ctx.fillStyle = '#7ac2c4';
    ctx.fillRect(x + 4, y - 12, 34, 1);
    ctx.fillStyle = '#ffe294';
    ctx.fillRect(x + 8, y - 9, 24, 1);

    // Small route totem post at east end of platform
    ctx.fillStyle = outline;
    ctx.fillRect(x + 43, y - 11, 6, 12);
    ctx.fillStyle = '#243a40';
    ctx.fillRect(x + 44, y - 10, 4, 10);
    ctx.fillStyle = '#4aa878';
    ctx.fillRect(x + 44, y - 9, 4, 4);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(x + 45, y - 4, 2, 2);
  }

  // --------------------------------------------------------------------------
  // 4. Canton Night Dai Pai Dong Food Market (x=960..1248, y=602..702)
  //    Central aisle (y=640..675) kept completely open!
  // --------------------------------------------------------------------------
  function drawRedPlasticStool(ctx, x, y, outline) {
    ctx.fillStyle = outline;
    ctx.fillRect(x, y, 6, 6);
    ctx.fillStyle = '#99221d';
    ctx.fillRect(x + 1, y + 2, 4, 3);
    ctx.fillStyle = outline;
    ctx.fillRect(x + 2, y + 3, 2, 2); // plastic stool leg cutout
    ctx.fillStyle = '#d93a32';
    ctx.fillRect(x + 1, y, 4, 2);
    ctx.fillStyle = '#ff6e5e';
    ctx.fillRect(x + 1, y, 3, 1);
  }

  function drawDaiPaiDongMarket(ctx, p, arch) {
    const outline = outCol(p);

    // --- A. 4 Lively Open-Air Cantonese Food Stalls along north pad (y = 604..634) ---

    // Stall 1: Claypot Rice (964, 604, w=36, h=28)
    arch.drawStreetStall(ctx, 964, 604, {
      w: 36, h: 28, outline: outline,
      awningCol: '#c9523e', stripeCol: '#fff0cc',
      counterGlow: '#fae09e', counterBase: '#634330'
    });
    // Stacked black terracotta claypots (Shaguo) & glowing charcoal stove embers
    ctx.fillStyle = '#2e2624';
    ctx.fillRect(968, 621, 5, 4);
    ctx.fillRect(974, 621, 5, 4);
    ctx.fillRect(971, 618, 4, 3);
    ctx.fillStyle = '#c49b72';
    ctx.fillRect(969, 621, 3, 1);
    ctx.fillRect(975, 621, 3, 1);
    ctx.fillRect(972, 618, 2, 1);
    ctx.fillStyle = '#ff6e38';
    ctx.fillRect(985, 623, 8, 2);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(987, 622, 4, 2);
    drawRedPlasticStool(ctx, 968, 632, outline);
    drawRedPlasticStool(ctx, 989, 632, outline);

    // Stall 2: Sizzling Wok & Wonton Noodles (1012, 604, w=40, h=28)
    // Wok positioned accurately at (1020, 622) matching effects.js rising steam!
    arch.drawStreetStall(ctx, 1012, 604, {
      w: 40, h: 28, outline: outline,
      awningCol: '#3d7b80', stripeCol: '#fff0cc',
      counterGlow: '#fae09e', counterBase: '#5c4232'
    });
    // Sizzling cast-iron wok at (1020, 622) + fiery wok-hei burner + bamboo noodle basket
    ctx.fillStyle = outline;
    ctx.fillRect(1016, 621, 10, 5);
    ctx.fillStyle = '#2d3336';
    ctx.fillRect(1017, 622, 8, 3);
    ctx.fillStyle = '#ff7828';
    ctx.fillRect(1018, 625, 6, 1);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(1019, 621, 4, 2);
    // Bamboo noodle strainer & soy sauce jars on right
    ctx.fillStyle = '#d4a65a';
    ctx.fillRect(1032, 620, 5, 4);
    ctx.fillStyle = '#7a3b24';
    ctx.fillRect(1041, 621, 3, 3);
    ctx.fillStyle = '#fae6a8';
    ctx.fillRect(1045, 621, 3, 3);
    drawRedPlasticStool(ctx, 1018, 632, outline);
    drawRedPlasticStool(ctx, 1040, 632, outline);

    // Stall 3: Cantonese Roast Goose Cabinet (1068, 604, w=42, h=28)
    arch.drawStreetStall(ctx, 1068, 604, {
      w: 42, h: 28, outline: outline,
      awningCol: '#b83834', stripeCol: '#f5dc9b',
      counterGlow: '#ffd882', counterBase: '#6b4230'
    });
    // Glowing glass roast-goose display cabinet (Shaola)
    ctx.fillStyle = outline;
    ctx.fillRect(1071, 613, 23, 14);
    ctx.fillStyle = '#ffeaa8';
    ctx.fillRect(1072, 614, 21, 12);
    ctx.fillStyle = '#fff9de';
    ctx.fillRect(1073, 614, 19, 2);
    // 4 hanging glazed crimson-mahogany roast geese / ducks
    for (let g = 0; g < 4; g++) {
      const gx = 1074 + g * 5;
      ctx.fillStyle = '#9c341c';
      ctx.fillRect(gx, 616, 3, 7);
      ctx.fillStyle = '#d45c34';
      ctx.fillRect(gx + 1, 617, 2, 4);
      ctx.fillStyle = '#fff0b8';
      ctx.fillRect(gx + 1, 617, 1, 2);
    }
    // Diagonal glass reflection glint & wooden chopping block on right
    ctx.fillStyle = '#d6fafc';
    ctx.globalAlpha = 0.55;
    ctx.fillRect(1073, 616, 4, 1);
    ctx.fillRect(1074, 617, 4, 1);
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#c48f5a';
    ctx.fillRect(1097, 623, 9, 4);
    ctx.fillStyle = '#dfe8eb';
    ctx.fillRect(1100, 621, 4, 2); // cleaver blade
    drawRedPlasticStool(ctx, 1076, 632, outline);
    drawRedPlasticStool(ctx, 1097, 632, outline);

    // Stall 4: Night Seafood Wok & Cantonese Sweet Soup (1126, 604, w=42, h=28)
    // Simmering wok/pot positioned accurately at (1140, 622) matching effects.js rising steam!
    arch.drawStreetStall(ctx, 1126, 604, {
      w: 42, h: 28, outline: outline,
      awningCol: '#d98f32', stripeCol: '#fff0cc',
      counterGlow: '#fae09e', counterBase: '#664732'
    });
    // Sizzling wok / copper cauldron at (1140, 622)
    ctx.fillStyle = outline;
    ctx.fillRect(1136, 621, 10, 5);
    ctx.fillStyle = '#b87635';
    ctx.fillRect(1137, 622, 8, 3);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(1139, 621, 4, 2);
    // Colorful Tong Sui dessert bowls & syrup jars
    ctx.fillStyle = '#f29e68'; ctx.fillRect(1150, 622, 4, 3);
    ctx.fillStyle = '#7ad4b8'; ctx.fillRect(1155, 622, 4, 3);
    ctx.fillStyle = '#fae288'; ctx.fillRect(1160, 622, 4, 3);
    drawRedPlasticStool(ctx, 1134, 632, outline);
    drawRedPlasticStool(ctx, 1156, 632, outline);

    // Side Drink Cart & Stacked Pearl River Beer Crates (x=1182..1238, y=608..632)
    ctx.fillStyle = outline;
    ctx.fillRect(1184, 610, 32, 22);
    ctx.fillStyle = '#477a58';
    ctx.fillRect(1185, 611, 30, 5);
    ctx.fillStyle = '#f5e4c3';
    for (let cx = 1188; cx < 1212; cx += 6) ctx.fillRect(cx, 611, 3, 5);
    ctx.fillStyle = '#ffe09e';
    ctx.fillRect(1186, 617, 28, 8);
    ctx.fillStyle = '#7a5238';
    ctx.fillRect(1185, 625, 30, 6);
    // Stacked green Pearl River beer crates
    ctx.fillStyle = outline;
    ctx.fillRect(1220, 618, 16, 14);
    ctx.fillStyle = '#387542';
    ctx.fillRect(1221, 619, 14, 6);
    ctx.fillRect(1221, 626, 14, 5);
    ctx.fillStyle = '#87cc82';
    ctx.fillRect(1223, 620, 2, 2);
    ctx.fillRect(1227, 620, 2, 2);
    ctx.fillRect(1231, 620, 2, 2);

    // --- B. Draped Red Cantonese Festival Lantern Garlands (y = 582..591, above signs!) ---
    const archPoles = [958, 1060, 1176, 1244];
    for (let i = 0; i < archPoles.length; i++) {
      const px = archPoles[i];
      ctx.fillStyle = outline;
      ctx.fillRect(px, 581, 3, 52);
      ctx.fillStyle = '#75462c';
      ctx.fillRect(px + 1, 582, 1, 50);
    }
    // Garland wire & glowing crimson-gold lanterns across all 3 spans
    ctx.fillStyle = outline;
    ctx.fillRect(958, 582, 288, 1);
    for (let lx = 966; lx <= 1236; lx += 14) {
      const spanMod = (lx - 958) % 102;
      const sag = Math.round(Math.sin((spanMod / 102) * Math.PI) * 4);
      const ly = 583 + sag;
      ctx.fillStyle = outline;
      ctx.fillRect(lx - 1, ly, 7, 7);
      ctx.fillStyle = '#d9382e';
      ctx.fillRect(lx, ly + 1, 5, 5);
      ctx.fillStyle = '#ff9848';
      ctx.fillRect(lx + 1, ly + 2, 3, 3);
      ctx.fillStyle = '#ffe68a';
      ctx.fillRect(lx + 2, ly + 3, 1, 1);
      ctx.fillRect(lx + 2, ly + 6, 1, 2); // gold tassel
    }

    // --- C. South Outdoor Dining Tables, Colorful Umbrellas & Red Plastic Stools (y = 678..704) ---
    // Keeps central aisle (y = 640..675) 100% open!
    const tables = [
      { cx: 988,  cy: 690, umbA: '#d94f3d', umbB: '#f5e4c3' },
      { cx: 1056, cy: 690, umbA: '#3d8487', umbB: '#f5e4c3' },
      { cx: 1140, cy: 690, umbA: '#e0a33b', umbB: '#f5e4c3' },
      { cx: 1210, cy: 690, umbA: '#4d8c57', umbB: '#f5e4c3' }
    ];
    for (let t = 0; t < tables.length; t++) {
      const tb = tables[t];
      // Table cast shadow
      ctx.fillStyle = outline;
      ctx.globalAlpha = 0.28;
      ctx.fillRect(tb.cx - 11, tb.cy + 5, 22, 4);
      ctx.globalAlpha = 1;

      // Red plastic stools flanking each round table
      drawRedPlasticStool(ctx, tb.cx - 16, tb.cy - 1, outline);
      drawRedPlasticStool(ctx, tb.cx + 11, tb.cy - 1, outline);
      drawRedPlasticStool(ctx, tb.cx - 3, tb.cy + 5, outline);

      // Folding stainless round dining table with bowls & green beer bottles
      ctx.fillStyle = outline;
      ctx.fillRect(tb.cx - 1, tb.cy, 2, 7); // table pedestal leg
      ctx.fillRect(tb.cx - 10, tb.cy - 3, 20, 6);
      ctx.fillStyle = '#c4cdd1';
      ctx.fillRect(tb.cx - 9, tb.cy - 2, 18, 4);
      ctx.fillStyle = '#ebf2f5';
      ctx.fillRect(tb.cx - 8, tb.cy - 2, 16, 2);
      // Tiny dishes & Pearl River beer bottles
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(tb.cx - 6, tb.cy - 2, 3, 2);
      ctx.fillRect(tb.cx + 3, tb.cy - 1, 3, 2);
      ctx.fillStyle = '#387542';
      ctx.fillRect(tb.cx - 1, tb.cy - 4, 2, 3);

      // Striped folding outdoor patio umbrella rising cleanly above table (y = 674..689)
      ctx.fillStyle = outline;
      ctx.fillRect(tb.cx - 1, tb.cy - 13, 2, 12); // umbrella pole
      ctx.fillRect(tb.cx - 12, tb.cy - 14, 24, 6);
      ctx.fillRect(tb.cx - 8, tb.cy - 16, 16, 3);
      for (let ux = -11; ux <= 8; ux += 4) {
        const stripeCol = (((ux + 11) >> 2) & 1) === 0 ? tb.umbA : tb.umbB;
        ctx.fillStyle = stripeCol;
        ctx.fillRect(tb.cx + ux, tb.cy - 13, 4, 4);
      }
      ctx.fillStyle = tb.umbA;
      ctx.fillRect(tb.cx - 7, tb.cy - 15, 14, 2);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(tb.cx - 4, tb.cy - 15, 6, 1);
    }
  }

  // --------------------------------------------------------------------------
  // 5. Street Furniture, Dual-Globe Lamps, Stone Lanterns & Masked Scatter
  // --------------------------------------------------------------------------
  function drawDualGlobeRiverLamp(ctx, x, y, outline, glow) {
    const ix = Math.round(x);
    const iy = Math.round(y);

    // Subtle ground cast shadow
    ctx.fillStyle = outline;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(ix - 2, iy, 9, 3);
    ctx.globalAlpha = 1;

    // Ornate fluted cast-iron base & column (iy-22..iy)
    ctx.fillStyle = outline;
    ctx.fillRect(ix - 3, iy - 4, 7, 5);
    ctx.fillRect(ix - 1, iy - 22, 4, 20);
    ctx.fillStyle = '#3b454a';
    ctx.fillRect(ix - 2, iy - 3, 5, 3);
    ctx.fillRect(ix, iy - 21, 2, 19);
    ctx.fillStyle = '#7c8c91';
    ctx.fillRect(ix, iy - 20, 1, 17);

    // Scrolled twin-arm crossbar & top finial
    ctx.fillStyle = outline;
    ctx.fillRect(ix - 6, iy - 22, 14, 3);
    ctx.fillRect(ix, iy - 25, 2, 4);
    ctx.fillStyle = '#607075';
    ctx.fillRect(ix - 5, iy - 21, 12, 1);

    // Dual glowing vintage amber globes
    const globes = [-5, 5];
    for (let g = 0; g < globes.length; g++) {
      const gx = ix + globes[g];
      ctx.fillStyle = outline;
      ctx.fillRect(gx - 2, iy - 27, 5, 6);
      ctx.fillStyle = glow;
      ctx.fillRect(gx - 1, iy - 26, 3, 4);
      ctx.fillStyle = '#fffbe6';
      ctx.fillRect(gx, iy - 25, 1, 2);
    }
  }

  function drawStreetFurnitureAndScatter(ctx, mask, cfg, p, terrain, arch) {
    const outline = outCol(p);
    const glow = p.lampGlow || DEFAULT_PAL.lampGlow;

    // 1. Vintage dual-globe riverfront streetlamps along y = 413 (synced with flickerLights!)
    for (let i = 0; i < RIVERFRONT_LAMP_XS.length; i++) {
      drawDualGlobeRiverLamp(ctx, RIVERFRONT_LAMP_XS[i], 413, outline, glow);
    }

    // 2. Vintage streetlamps across Canton Tower Plaza, Beijing Road & Party Pier
    const vintageLamps = [
      // Canton Tower Plaza north/south perimeter (bases clear of NPCs & spawn)
      [500, 464], [626, 460], [758, 462], [534, 560], [708, 560],
      // Beijing Road south sidewalk curb (base y=705, clear of NPCs)
      [356, 681], [514, 681], [644, 681], [772, 681],
      // Party Pier north boardwalk edge (base y=494)
      [814, 470], [964, 470], [1132, 470], [1246, 470]
    ];
    for (let i = 0; i < vintageLamps.length; i++) {
      arch.drawStreetlampPost(ctx, vintageLamps[i][0], vintageLamps[i][1], {
        style: 'vintage', outline: outline, lampGlow: glow
      });
    }

    // 3. Warm Lingnan stone lanterns around Chen Clan Hall & Dafo Temple
    const stoneLanterns = [
      [76, 626], [244, 626], [38, 692], [292, 692], // Chen Clan Forecourt
      [338, 626], [418, 626]                        // Dafo Temple entrance
    ];
    for (let i = 0; i < stoneLanterns.length; i++) {
      arch.drawStreetlampPost(ctx, stoneLanterns[i][0], stoneLanterns[i][1], {
        style: 'stoneLantern', outline: outline, lampGlow: glow,
        stoneDark: '#6e6862', stoneLight: '#c4bdb2'
      });
    }

    // 4. Isometric slatted wooden benches (strictly clear of spawn, colliders & NPC paths)
    const benches = [
      // Canton Tower Plaza
      [496, 474], [612, 474], [702, 574],
      // Chen Clan Ancestral Hall Forecourt
      [28, 628], [102, 692], [272, 692],
      // Beijing Road & Yum Cha south promenade
      [332, 692], [622, 692], [708, 692],
      // Party Pier promenade (un-cramped)
      [804, 524], [854, 580], [1144, 486]
    ];
    for (let i = 0; i < benches.length; i++) {
      arch.drawBench(ctx, benches[i][0], benches[i][1], outline);
    }

    // 5. TerrainKit.scatterGroundDetails strictly masked via RegionMask
    if (terrain && typeof terrain.scatterGroundDetails === 'function') {
      // A. Natural boulders & grass tufts in park borders (strictly masked from water/roads/plazas/buildings/tramway)
      terrain.scatterGroundDetails(ctx, { x: 4, y: 472, w: 1272, h: 244 }, 140, {
        outline: outline,
        boulderDark: '#787068',
        boulderLight: '#a69c90',
        mossCol: '#5b8244',
        grassLight: '#6e9e4c',
        grassDark: '#345229',
        boulderEvery: 14,
        blockedTags: ['water', 'road', 'plaza', 'building', 'tramway'],
        guardFn: isClearOfFixtures,
        seed: 317
      }, mask);

      // B. Green Haizhu trambed shoulders (tufts & pebbles along y=425..433 & 445..450)
      terrain.scatterGroundDetails(ctx, { x: 8, y: 425, w: 1264, h: 26 }, 120, {
        outline: outline,
        boulderDark: '#6b6258',
        boulderLight: '#968a7c',
        mossCol: '#5b8244',
        grassLight: '#73a652',
        grassDark: '#395c34',
        boulderEvery: 29,
        blockedTags: ['water', 'road', 'building'],
        guardFn: function (gx, gy) {
          return isClearOfFixtures(gx, gy) && ((gy >= 425 && gy <= 433) || (gy >= 445 && gy <= 450));
        },
        seed: 509
      }, mask);
    }

    // 6. Masked flowerbeds & fallen crimson-orange Kapok petals (Guangzhou's city flower!)
    const MathUtils = PixelCity.MathUtils;
    const kapokRed = p.kapokRed || DEFAULT_PAL.kapokRed;
    const kapokBright = p.kapokBright || DEFAULT_PAL.kapokBright;

    // Lush flowerbed borders along NW Kapok park & Yum Cha garden edge
    const flowerBeds = [
      [330, 480, 14, 38], [430, 562, 28, 12],
      [512, 602, 7, 46],  [604, 602, 24, 9],
      [802, 560, 32, 16]
    ];
    for (let f = 0; f < flowerBeds.length; f++) {
      const fb = flowerBeds[f];
      ctx.fillStyle = '#243c1e';
      ctx.fillRect(fb[0], fb[1], fb[2], fb[3]);
      ctx.fillStyle = '#4a7342';
      ctx.fillRect(fb[0] + 1, fb[1] + 1, fb[2] - 2, fb[3] - 2);
      for (let fy = fb[1] + 2; fy < fb[1] + fb[3] - 2; fy += 4) {
        for (let fx = fb[0] + 2; fx < fb[0] + fb[2] - 2; fx += 5) {
          const h = MathUtils.hash2D(fx * 7, fy * 11);
          ctx.fillStyle = h > 0.65 ? kapokBright : (h > 0.30 ? '#f0c456' : kapokRed);
          ctx.fillRect(fx, fy, 2, 2);
        }
      }
    }

    // Masked scatter of fallen crimson Kapok petals across tramway turf, park & plaza edges
    for (let i = 0; i < 160; i++) {
      const gx = 10 + Math.floor(MathUtils.hash2D(i * 11 + 5, 701) * 1260);
      const gy = 425 + Math.floor(MathUtils.hash2D(i * 17 + 9, 809) * 285);
      if (mask && mask.isBlocked(gx, gy, ['water', 'road', 'building'])) continue;
      if (!isClearOfFixtures(gx, gy)) continue;
      ctx.fillStyle = (i % 3 === 0) ? kapokBright : kapokRed;
      ctx.fillRect(gx, gy, (i & 1) === 0 ? 2 : 1, 1);
    }
  }

  // --------------------------------------------------------------------------
  // 6. 23 Crisp Readable Signs (PixelFont & ArchKit MicroText on Dark Plaques)
  // --------------------------------------------------------------------------
  function drawSignPlaque(ctx, pf, arch, text, cx, y, opts) {
    const o = opts || {};
    const usePF = !!o.usePixelFont && pf && typeof pf.drawText === 'function';
    const textW = usePF
      ? pf.measureWidth(text, 1, 1)
      : (arch ? arch.measureMicroText(text) : text.length * 4);
    const padX = typeof o.padX === 'number' ? o.padX : 3;
    const w = Math.max(12, textW + padX * 2);
    const h = o.h || 9;
    const x = Math.round(cx - w * 0.5);
    const iy = Math.round(y);
    const frameCol = o.frame || '#1a1310';
    const bgCol = o.bg || '#181318';
    const trimCol = o.trim || '#e3b664';
    const textCol = o.textCol || '#fff8de';

    // Optional mounting posts grounding standalone street plaques
    if (o.posts) {
      ctx.fillStyle = frameCol;
      ctx.fillRect(x + 2, iy + h, 2, o.postH || 5);
      ctx.fillRect(x + w - 4, iy + h, 2, o.postH || 5);
      ctx.fillStyle = '#7d746b';
      ctx.fillRect(x + 2, iy + h, 1, Math.max(1, (o.postH || 5) - 1));
      ctx.fillRect(x + w - 4, iy + h, 1, Math.max(1, (o.postH || 5) - 1));
    }

    // Plaque outer dark outline, dark contrast backing & colored header trim
    ctx.fillStyle = frameCol;
    ctx.fillRect(x, iy, w, h);
    ctx.fillStyle = bgCol;
    ctx.fillRect(x + 1, iy + 1, w - 2, h - 2);
    ctx.fillStyle = trimCol;
    ctx.fillRect(x + 1, iy + 1, w - 2, 1);
    if (o.bottomTrim) {
      ctx.fillRect(x + 1, iy + h - 2, w - 2, 1);
    }

    const tx = x + Math.floor((w - textW) * 0.5);
    const ty = iy + Math.floor((h - 5) * 0.5);
    if (usePF) {
      pf.drawText(ctx, text, tx, ty, { scale: 1, gap: 1, color: textCol, outlineColor: null });
    } else if (arch && typeof arch.drawMicroText === 'function') {
      arch.drawMicroText(ctx, text, tx, ty, textCol);
    }
  }

  function drawCitySignage(ctx, p, kits) {
    const pf = (kits && kits.PixelFont) || PixelCity.PixelFont || null;
    const arch = (kits && kits.ArchKit) || PixelCity.ArchKit || null;
    const outline = outCol(p);

    // --- 1. North Bank / Skyline Signs (4) ---
    drawSignPlaque(ctx, pf, arch, 'IFC', 519, 102, {
      frame: outline, bg: '#14202b', trim: '#7ec8cf', textCol: '#e8fbfc'
    });
    drawSignPlaque(ctx, pf, arch, 'CTF', 710, 90, {
      frame: outline, bg: '#211917', trim: '#e6b25c', textCol: '#fff4d6'
    });
    drawSignPlaque(ctx, pf, arch, 'CITIC', 659, 122, {
      frame: outline, bg: '#162229', trim: '#8cc4c8', textCol: '#fff8de', padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'CANTON FAIR', 1064, 224, {
      frame: outline, bg: '#16222b', trim: '#7ad6cf', textCol: '#ffffff', bottomTrim: true
    });

    // --- 2. River / Haizhu Tramway Signs ---
    drawSignPlaque(ctx, pf, arch, 'WATER BUS', 316, 393, {
      frame: outline, bg: '#142629', trim: '#52c4bd', textCol: '#fff8de', padX: 2, posts: true, postH: 5
    });
    drawSignPlaque(ctx, pf, arch, 'CANTON TOWER', 506, 424, {
      frame: outline, bg: '#182228', trim: '#7ec8cf', textCol: '#f5ebd8', h: 8, padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'THZ1', 543, 424, {
      frame: outline, bg: '#182b24', trim: '#6ad18c', textCol: '#fff8de', usePixelFont: true, padX: 2, posts: true, postH: 10
    });
    drawSignPlaque(ctx, pf, arch, 'PARTY PIER', 1051, 424, {
      frame: outline, bg: '#182228', trim: '#e07a5f', textCol: '#f5ebd8', h: 8, padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'THZ1', 1085, 424, {
      frame: outline, bg: '#182b24', trim: '#6ad18c', textCol: '#fff8de', usePixelFont: true, padX: 2, posts: true, postH: 10
    });

    // --- 3. Xiguan / Chen Clan Signs (4) ---
    drawSignPlaque(ctx, pf, arch, 'XIGUAN', 176, 473, {
      frame: outline, bg: '#2b1214', trim: '#f2c85c', textCol: '#ffe28a', usePixelFont: true, padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'TAOTAOJU', 220, 474, {
      frame: outline, bg: '#261412', trim: '#e07a5f', textCol: '#ffe8a8', bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'DIM SUM', 300, 472, {
      frame: outline, bg: '#162421', trim: '#7db39a', textCol: '#fff8de', bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'CHEN CLAN', 266, 608, {
      frame: outline, bg: '#1d2226', trim: '#427d78', textCol: '#fff4d6', padX: 2, bottomTrim: true, posts: true, postH: 6
    });

    // --- 4. Canton Tower / Beijing Rd / Yum Cha Signs (6) ---
    drawSignPlaque(ctx, pf, arch, 'CANTON TOWER', 686, 487, {
      frame: outline, bg: '#1b161c', trim: '#e07a5f', textCol: '#fff6d8', h: 8, padX: 3, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'DAFO', 379, 566, {
      frame: outline, bg: '#2e1312', trim: '#f2c85c', textCol: '#ffe680', usePixelFont: true, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'ANCIENT RD', 448, 623, {
      frame: outline, bg: '#1c2026', trim: '#7ec8cf', textCol: '#fff8de', padX: 2, bottomTrim: true, posts: true, postH: 4
    });
    drawSignPlaque(ctx, pf, arch, 'YUM CHA', 612, 600, {
      frame: outline, bg: '#241812', trim: '#deaa64', textCol: '#fff4d6', usePixelFont: true, padX: 2, bottomTrim: true, posts: true, postH: 10
    });
    drawSignPlaque(ctx, pf, arch, 'BING SUTT', 724, 594, {
      frame: outline, bg: '#162629', trim: '#78d4cf', textCol: '#fff8de', bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'HERB TEA', 770, 594, {
      frame: outline, bg: '#241c12', trim: '#e3b664', textCol: '#ffe694', bottomTrim: true
    });

    // --- 5. Party Pier / Canton Night Dai Pai Dong Signs (7) ---
    drawSignPlaque(ctx, pf, arch, 'PEARL BREW', 874, 460, {
      frame: outline, bg: '#1c2429', trim: '#e0a94f', textCol: '#fff4d6', usePixelFont: true, padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'LIVE', 1014, 468, {
      frame: outline, bg: '#241326', trim: '#ff6e8a', textCol: '#7ef5eb', usePixelFont: true, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'PARTY PIER', 1094, 494, {
      frame: outline, bg: '#1d1c24', trim: '#e07a5f', textCol: '#fff8de', usePixelFont: true, padX: 2, bottomTrim: true
    });
    drawSignPlaque(ctx, pf, arch, 'CLAYPOT', 982, 593, {
      frame: outline, bg: '#291512', trim: '#e07a5f', textCol: '#fff4d6', usePixelFont: true, padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'WONTON', 1032, 593, {
      frame: outline, bg: '#142629', trim: '#6ad1c8', textCol: '#fff8de', usePixelFont: true, padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'ROAST', 1089, 593, {
      frame: outline, bg: '#2b1214', trim: '#f2c85c', textCol: '#ffe680', usePixelFont: true, padX: 2
    });
    drawSignPlaque(ctx, pf, arch, 'SWEET', 1147, 593, {
      frame: outline, bg: '#261c12', trim: '#f0b84f', textCol: '#fff8de', usePixelFont: true, padX: 2
    });
  }

  // --------------------------------------------------------------------------
  // Pass 3 Entry Point
  // --------------------------------------------------------------------------
  function guangzhouPass3(ctx, mask, cfg, kits) {
    const p = getPal(cfg);
    const du = (kits && kits.DrawUtils) || PixelCity.DrawUtils;
    const sky = (kits && kits.SkyWaterKit) || PixelCity.SkyWaterKit;
    const terrain = (kits && kits.TerrainKit) || PixelCity.TerrainKit;
    const arch = (kits && kits.ArchKit) || PixelCity.ArchKit;

    drawPearlRiverReflections(ctx, sky);
    drawCantonTowerPlaza(ctx, p, terrain);
    drawChenClanAndYongqingPaving(ctx, p, terrain);
    drawBeijingRoadAndPartyPierPaving(ctx, p, terrain);
    drawPromenadeAndTramway(ctx, p, terrain);
    drawDaiPaiDongMarket(ctx, p, arch);
    drawStreetFurnitureAndScatter(ctx, mask, cfg, p, terrain, arch);
    drawCitySignage(ctx, p, kits);

    if (du) ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = 1;
  }

  // ==========================================================================
  // Register Full 3-Pass SceneComposer Backdrop for 'guangzhou'
  // ==========================================================================
  PixelCity.SceneComposer.defineBackdrop('guangzhou', function (composer, cfg, kits) {
    composer.pass(1, 'guangzhou-layout-and-masks', function (ctx, mask, c, k) {
      if (PixelCity.CityPasses && typeof PixelCity.CityPasses.guangzhouPass1 === 'function') {
        PixelCity.CityPasses.guangzhouPass1(ctx, mask, c, k);
      }
    });

    composer.pass(2, 'guangzhou-landmarks-and-foliage', function (ctx, mask, c, k) {
      if (PixelCity.CityPasses && typeof PixelCity.CityPasses.guangzhouPass2 === 'function') {
        PixelCity.CityPasses.guangzhouPass2(ctx, mask, c, k);
      }
    });

    composer.pass(3, 'guangzhou-plazas-signs-and-fixtures', function (ctx, mask, c, k) {
      guangzhouPass3(ctx, mask, c || cfg, k || kits);
    });
  });
})(window);
