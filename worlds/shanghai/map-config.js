/* ==========================================================================
   World Pack: Shanghai — map-config.js
   The Bund, Lujiazui & Shikumen Panorama
   Centralized spatial blueprint, Plum-Rose Twilight palette, 6 walkable
   districts, 12 colliders, 9 foreground props, 15 landmarks, 6 extra skins,
   72 dynamic NPCs, and declarative Zero-GC EffectsKit configuration.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;

  // 6 Shanghai signature NPC palettes (indices 9..14 extending base SKINS 0..8)
  const SHANGHAI_EXTRA_SKINS = [
    { // 9: Old Shanghai Qipao & Silk Shawl (burgundy plum embroidered silk, pearl cream trim)
      hair: '#1d161b', hairHi: '#3d3039', skin: '#f5d4b0',
      shirt: '#a83452', shirtHi: '#cc5271', shirtShade: '#731e35',
      accent: '#f5e6cc', pack: null, pants: '#45202b', boots: '#161218', hat: null
    },
    { // 10: Peace Hotel Jazz Musician (charcoal-navy dinner jacket, brass tie & fedora)
      hair: '#242026', hairHi: '#423c47', skin: '#ecc198',
      shirt: '#2a3347', shirtHi: '#43516e', shirtShade: '#1a202e',
      accent: '#f0c464', pack: null, pants: '#1f2533', boots: '#161218', hat: '#36323d'
    },
    { // 11: Bund Heritage Street Photographer (camel trench coat, camera pack & newsboy cap)
      hair: '#29201c', hairHi: '#473832', skin: '#f0c79e',
      shirt: '#b88c5e', shirtHi: '#d6aa7a', shirtShade: '#87623d',
      accent: '#3e5c6b', pack: '#2d2624', pants: '#363a45', boots: '#161218', hat: '#54463e'
    },
    { // 12: Nanxiang Dim Sum Chef (crisp ivory chef jacket, vermilion collar trim & toque)
      hair: '#201a18', hairHi: '#3c322e', skin: '#ecc29a',
      shirt: '#ede6da', shirtHi: '#ffffff', shirtShade: '#c4baa8',
      accent: '#c94238', pack: null, pants: '#2d3138', boots: '#161218', hat: '#f7f3eb'
    },
    { // 13: Lujiazui Finance Commuter (slate-indigo wool coat, magenta-rose scarf & satchel)
      hair: '#1e1920', hairHi: '#3b3240', skin: '#f2cba4',
      shirt: '#455470', shirtHi: '#627699', shirtShade: '#2d374d',
      accent: '#e0587c', pack: '#3b2e2a', pants: '#272c38', boots: '#161218', hat: null
    },
    { // 14: Wutong Boulevard Artist (autumn olive-moss jacket, golden beret & sketch tote)
      hair: '#2e2420', hairHi: '#4d3d37', skin: '#e8bb90',
      shirt: '#5a7858', shirtHi: '#789c75', shirtShade: '#3d543b',
      accent: '#e8b856', pack: '#8c623d', pants: '#3e3834', boots: '#161218', hat: '#d49a42'
    }
  ];

  const MAP_CONFIG = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Nanjing Road Pedestrian Mall',
    theme: { '--ui-accent': '#e0587c' },

    palette: {
      // Twilight Plum-Indigo to Rose-Gold Sky over Huangpu River
      skyTop: '#2b2242',
      skyUpper: '#563963',
      skyMid: '#9a546d',
      skyLow: '#e3967a',
      skyHorizon: '#f5cb9c',
      cloudBright: '#ffecd1',
      cloudMid: '#eba892',
      cloudShade: '#8c5a6e',
      farMountain: '#524b69',
      midMountain: '#3d3954',

      // Huangpu River & Suzhou Creek
      riverDeep: '#1d2d45',
      riverDark: '#273f5e',
      riverMid: '#37587a',
      riverLight: '#4e7799',
      riverSparkle: '#ffd796',
      bridge: '#cfc8c0',
      bridgeShadow: '#5e5a66',

      // Lujiazui Skyline & Bund Heritage Architecture
      cityLight: '#cfc2ba',
      cityWarm: '#dfc4ab',
      cityMid: '#7d788a',
      cityDark: '#474559',
      cityWindowWarm: '#ffe294',
      cityWindowCool: '#8ad4e0',
      bundGranite: '#c4b4a2',
      bundGraniteLit: '#dfd1c0',
      bundGraniteShade: '#8c7e72',
      peaceRoofGreen: '#3c7d6e',
      peaceRoofLight: '#5da694',
      shikumenBrick: '#66636b',
      shikumenBrickLit: '#88848f',
      shikumenRed: '#a8473e',
      yuTileDark: '#2c3d42',
      yuTileLight: '#4a6269',

      // Golden Autumn Wutong Plane Trees, Pines & Broadleaf Foliage
      forestOutline: '#151d17',
      forestDeep: '#1e3021',
      forestDark: '#2d452c',
      forestMid: '#466337',
      forestLight: '#738c46',
      forestRim: '#b8ad56',
      broadleafDark: '#6b4722',
      broadleafMid: '#a8742c',
      broadleafLight: '#d9a441',
      broadleafRim: '#f7d574',
      coniferShade: '#1d3020',
      coniferMidA: '#2c472d',
      coniferMidB: '#3b5c37',
      coniferLight: '#5f8245',
      pineDark: '#1b2c1d',
      pineMid: '#314d2e',
      pineLight: '#5a7a42',
      trunk: '#593927',
      trunkLight: '#7a5038',

      // Roads, Bund Granite, Xintiandi Brick & Plazas
      grassDark: '#415c3a',
      grassLight: '#5a7a48',
      roadAsphalt: '#32303b',
      roadMarking: '#e8d8b5',
      wallTop: '#d4c4b2',
      wallFace: '#948678',
      wallMid: '#75685d',
      wallShadow: '#4d433d',
      plazaTileA: '#c7b8a8',
      plazaTileB: '#b3a394',
      plazaTileC: '#d6c8b8',
      plazaGrid: '#807268',
      railing: '#d9cbb8',
      railingDark: '#453c38',

      // Accent & Lighting
      shanghaiAccent: '#e0587c',
      lampGlow: '#ffe294',
      outline: '#161218'
    },

    extraSkins: SHANGHAI_EXTRA_SKINS,

    spawn: { x: 612, y: 508, dir: 'down' },

    perspective: { minY: 412, maxY: 706, minScale: 0.82, maxScale: 1.06 },

    // Spatial exclusion regions auto-registered into SceneComposer's RegionMask
    regions: [
      {
        tag: 'water',
        polygon: [[0, 288], [1280, 288], [1280, 408], [0, 408]]
      },
      {
        tag: 'water',
        rect: [874, 494, 176, 72]
      },
      {
        tag: 'road',
        rect: [0, 450, 1280, 20]
      },
      {
        tag: 'plaza',
        rect: [18, 412, 1242, 36]
      },
      {
        tag: 'plaza',
        rect: [18, 476, 402, 108]
      },
      {
        tag: 'plaza',
        rect: [420, 476, 410, 118]
      },
      {
        tag: 'plaza',
        rect: [18, 588, 442, 120]
      },
      {
        tag: 'plaza',
        rect: [460, 476, 800, 232]
      },
      {
        tag: 'building',
        rect: [34, 450, 92, 70]
      },
      {
        tag: 'building',
        rect: [138, 458, 110, 62]
      },
      {
        tag: 'building',
        rect: [260, 440, 86, 80]
      }
    ],

    // 6 seamlessly overlapping walkable districts + 4 vertical crosswalk bridges over Zhongshan E. 1st Rd
    walkableZones: [
      {
        id: 'bund_promenade',
        name: 'The Bund Promenade',
        polygon: [
          [18, 412], [1260, 412], [1260, 449],
          [933, 449], [933, 478], [907, 478], [907, 449],
          [653, 449], [653, 478], [627, 478], [627, 449],
          [493, 449], [493, 478], [467, 478], [467, 449],
          [223, 449], [223, 478], [197, 478], [197, 449],
          [18, 449]
        ]
      },
      {
        id: 'bund_heritage',
        name: 'The Bund Heritage Row',
        polygon: [
          [18, 473], [424, 473], [424, 590], [18, 590]
        ]
      },
      {
        id: 'nanjing_road',
        name: 'Nanjing Road Pedestrian Mall',
        polygon: [
          [418, 473], [834, 473], [834, 598], [418, 598]
        ]
      },
      {
        id: 'xintiandi_shikumen',
        name: 'Xintiandi Shikumen',
        polygon: [
          [18, 584], [464, 584], [464, 708], [18, 708]
        ]
      },
      {
        id: 'yu_garden_bazaar',
        name: 'Yu Garden & Nine-Turn Bridge',
        polygon: [
          [828, 473], [1260, 473], [1260, 598], [828, 598]
        ]
      },
      {
        id: 'yuyuan_food_market',
        name: 'Yuyuan Xiaolongbao Plaza',
        polygon: [
          [458, 590], [1260, 590], [1260, 708], [458, 708]
        ]
      }
    ],

    // 12 Solid obstacle AABBs — strictly clear of spawn, all 15 landmarks & all 72 NPCs
    colliders: [
      { id: 'bund_signal_col',   label: 'Bund Weather Signal Tower',            x: 320,  y: 414, w: 40,  h: 22 },
      { id: 'peace_hotel_col',   label: 'Fairmont Peace Hotel',                 x: 34,   y: 484, w: 92,  h: 36 },
      { id: 'hsbc_dome_col',     label: 'HSBC Neoclassical Dome',               x: 138,  y: 484, w: 110, h: 36 },
      { id: 'customs_col',       label: 'Shanghai Customs House',               x: 260,  y: 484, w: 86,  h: 36 },
      { id: 'sh_kiosk_col',      label: 'Bund & Nanjing Sightseeing Kiosk',     x: 548,  y: 484, w: 44,  h: 28 },
      { id: 'nanjing_tram_col',  label: 'Nanjing Road Tram Shelter',            x: 716,  y: 484, w: 48,  h: 28 },
      { id: 'shikumen_gate_col', label: 'Xintiandi Shikumen Gate',              x: 72,   y: 604, w: 42,  h: 30 },
      { id: 'wutong_cafe_col',   label: 'Wutong Plane-Tree Cafe',               x: 222,  y: 606, w: 86,  h: 32 },
      { id: 'yu_pond_col',       label: 'Yu Garden Lotus Pond & Nine-Turn Bridge', x: 874, y: 494, w: 176, h: 72 },
      { id: 'xlb_shop_col',      label: 'Nanxiang Xiaolongbao House',           x: 596,  y: 614, w: 66,  h: 32 },
      { id: 'shengjian_col',     label: 'Pan-Fried Shengjian Stall',            x: 1094, y: 610, w: 54,  h: 30 },
      { id: 'sh_24h_col',        label: '24H Convenience Store',                x: 1184, y: 510, w: 42,  h: 28 }
    ],

    // 12 Y-sorted foreground props matching sprites.js (Bund Heritage Row + 9 district props)
    foregroundProps: [
      { id: 'peace_hotel_prop',        type: 'peaceHotel',        x: 32,   y: 444, yBase: 520 },
      { id: 'hsbc_dome_prop',          type: 'hsbcDome',          x: 136,  y: 454, yBase: 520 },
      { id: 'customs_house_prop',      type: 'customsHouse',      x: 258,  y: 434, yBase: 520 },
      { id: 'bund_signal_tower_prop',  type: 'bundSignalTower',   x: 318,  y: 388, yBase: 434 },
      { id: 'sightseeing_kiosk_prop',  type: 'sightseeingKiosk',  x: 548,  y: 476, yBase: 512 },
      { id: 'nanjing_tram_stop_prop',  type: 'nanjingTramStop',   x: 716,  y: 476, yBase: 512 },
      { id: 'shikumen_gate_prop',      type: 'shikumenGate',      x: 74,   y: 594, yBase: 636 },
      { id: 'wutong_cafe_prop',        type: 'wutongCafe',        x: 224,  y: 596, yBase: 638 },
      { id: 'huxinting_pavilion_prop', type: 'huxintingPavilion', x: 930,  y: 476, yBase: 542 },
      { id: 'xiaolongbao_shop_prop',   type: 'xiaolongbaoShop',   x: 596,  y: 594, yBase: 646 },
      { id: 'shengjian_stall_prop',    type: 'shengjianStall',    x: 1094, y: 598, yBase: 640 },
      { id: 'mini_24h_prop',           type: 'miniStore24H',      x: 1184, y: 498, yBase: 538 }
    ],

    // 3 Shanghai alley & shikumen cats rendered by effects.js
    cats: [
      { x: 192,  y: 650, col: '#f2e4cc', stripe: '#b87638' },
      { x: 556,  y: 662, col: '#48454f', stripe: '#221f29' },
      { x: 1068, y: 654, col: '#e89b4e', stripe: '#a65624' }
    ],

    // 15 Reachable Interactive Shanghai Landmarks
    landmarks: [
      {
        id: 'oriental_pearl_lujiazui',
        name: 'Oriental Pearl & Lujiazui Overlook',
        x: 438,
        y: 424,
        radius: 44,
        pages: [
          'Rising directly across the Huangpu River, the Oriental Pearl Radio & TV Tower anchors Lujiazui with three glowing magenta-pearl spheres lifted on slanted concrete struts.',
          'Flanked by the golden Aurora Tower, tiered pagoda-like Jin Mao Tower, bottle-opener SWFC, and twisting 632-meter Shanghai Tower, Pudong traces three decades of vertical skyline history.'
        ]
      },
      {
        id: 'waibaidu_bridge',
        name: 'Waibaidu Steel Truss Bridge',
        x: 132,
        y: 424,
        radius: 44,
        pages: [
          'Completed in 1907 where Suzhou Creek meets the Huangpu River, Waibaidu Bridge is China\'s earliest surviving all-steel camelback truss bridge.',
          'Just behind its riveted arches rises Broadway Mansions, the stepped 1934 terracotta-brick Art Deco landmark framing the northern bend of the Bund.'
        ]
      },
      {
        id: 'bund_signal_tower',
        name: 'Bund Weather Signal Tower',
        x: 340,
        y: 444,
        radius: 42,
        pages: [
          'Built in 1907 in crisp red brick and white stone trim, the Gutzlaff Signal Tower once hoisted typhoon storm flags and fired time-balls for ships anchored on the Huangpu.',
          'Today its white lattice anemometer mast still watches over joggers and strollers along the granite Bund waterfront promenade.'
        ]
      },
      {
        id: 'peace_hotel_jazz',
        name: 'Fairmont Peace Hotel & Old Jazz',
        x: 80,
        y: 540,
        radius: 46,
        pages: [
          'Crowned by its unmistakable oxidized emerald-copper pyramid roof, the 1929 Peace Hotel (Sassoon House) remains the grand Art Deco flagship of Waitan.',
          'Inside its warm walnut-paneled Jazz Bar, silver-haired Shanghai musicians still swing vintage brass saxophones and trumpets every evening.'
        ]
      },
      {
        id: 'hsbc_customs_clock',
        name: 'HSBC Dome & Customs House Clock',
        x: 248,
        y: 540,
        radius: 46,
        pages: [
          'Standing side by side along Zhongshan East 1st Road, the neoclassical HSBC Building\'s bronze-green dome and the 1927 Customs House clock tower form the heart of "Ten-Thousand-Nation Architecture."',
          'At every quarter-hour, the Customs House bell chimes the Westminster melody out across the passing Huangpu river barges.'
        ]
      },
      {
        id: 'nanjing_road_mall',
        name: 'Nanjing Road Pedestrian Mall',
        x: 570,
        y: 546,
        radius: 46,
        pages: [
          'Known as "China\'s No. 1 Commercial Street," East Nanjing Road glows at twilight beneath stacked vertical neon billboards and historic department store arcades like Wing On.',
          'Sightseers pause beside the sleek Bund-Nanjing visitor kiosk while warm storefront light spills across broad granite paving slabs.'
        ]
      },
      {
        id: 'ding_ding_tram',
        name: 'Nanjing Road Heritage Ding-Ding Tram',
        x: 740,
        y: 538,
        radius: 44,
        pages: [
          'Modeled after early 20th-century Shanghai streetcars, the emerald-and-cream "Dang-Dang" Ding-Ding sightseeing tram glides smoothly down the pedestrian mall.',
          'Wait beneath the brass-trimmed tram shelter as its rooftop pantograph hums past and its iconic brass bell rings gently through the evening crowd.'
        ]
      },
      {
        id: 'xintiandi_shikumen',
        name: 'Xintiandi Shikumen Stone Gate',
        x: 94,
        y: 654,
        radius: 46,
        pages: [
          'Shikumen — "Stone-Framed Gate" — marries Jiangnan courtyard residences with Western carved granite lintels, black lacquered timber doors, and alternating grey-and-red brick rows.',
          'Restored lanes across Xintiandi buzz with galleries, boutique bakeries, and quiet stone alleys glowing under warm wrought-iron sconces.'
        ]
      },
      {
        id: 'wutong_plane_cafe',
        name: 'Wutong Plane-Tree Boulevard Cafe',
        x: 266,
        y: 656,
        radius: 46,
        pages: [
          'Beneath golden-autumn French Wutong plane trees planted over a century ago, heritage brick terrace cafes pour velvet flat whites and osmanthus cold brews.',
          'Warm amber window light illuminates sidewalk bistro tables as cyclists and alley cats linger beneath rustling amber leaves.'
        ]
      },
      {
        id: 'yu_garden_nine_turn',
        name: 'Yu Garden & Nine-Turn Zigzag Bridge',
        x: 852,
        y: 536,
        radius: 46,
        pages: [
          'First laid out during the Ming Dynasty in 1559, Yu Garden (Yuyuan) clusters upturned flying eaves, Taihu scholar rocks, and carved dragon walls beside a serene lotus pond.',
          'Across the water winds the carved stone Nine-Turn Bridge (Jiuquqiao), whose nine zigzags are steeped in auspicious folk tradition.'
        ]
      },
      {
        id: 'huxinting_teahouse',
        name: 'Huxinting Mid-Lake Teahouse',
        x: 962,
        y: 578,
        radius: 48,
        pages: [
          'Floating at the center of Yu Garden\'s lotus pond, the two-story timber Huxinting Teahouse has welcomed tea drinkers since the Qianlong era without a single iron nail.',
          'Lantern light reflects off dark jade ripples as visitors sip Longjing green tea and spiced tea eggs overlooking the zigzag stone parapet.'
        ]
      },
      {
        id: 'nanxiang_xiaolongbao',
        name: 'Nanxiang Steamed Xiaolongbao',
        x: 628,
        y: 666,
        radius: 44,
        pages: [
          'Rising from stacked bamboo steamers outside the timber lattice window comes the savory aroma of Nanxiang Xiaolongbao — delicate soup dumplings pleated eighteen times by hand.',
          'Each paper-thin parcel seals rich pork-and-crab-roe broth that steams gently into the cool autumn twilight.'
        ]
      },
      {
        id: 'pan_fried_shengjian',
        name: 'Crispy Pan-Fried Shengjianbao',
        x: 1120,
        y: 660,
        radius: 44,
        pages: [
          'Over heavy seasoned cast-iron griddles, Shanghai Shengjianbao crackle until their bottoms turn golden-crisp while toasted sesame seeds and bright green scallions crown each bun.',
          'Locals queue shoulder-to-shoulder at the open counter for a piping-hot paper box paired with clear curry beef-vermicelli soup.'
        ]
      },
      {
        id: 'nanpu_spiral_bridge',
        name: 'Nanpu Bridge & Spiral Interchange',
        x: 1088,
        y: 426,
        radius: 46,
        pages: [
          'Downstream to the east, the twin H-shaped white concrete pylons of Nanpu Bridge fan scores of tension cables across the wide Huangpu shipping channel.',
          'Its famous helical circular approach ramp spirals gracefully down from the main span, carrying ribbons of twilight headlights toward Pudong.'
        ]
      },
      {
        id: 'huangpu_night_cruise',
        name: 'Huangpu River Night Cruise Wharf',
        x: 732,
        y: 424,
        radius: 44,
        pages: [
          'As twilight deepens into plum and gold, multi-deck Huangpu River sightseeing vessels glide silently between historic Puxi and futuristic Pudong.',
          'Heavy river cargo barges chug calmly past illuminated cruise decks while neon reflections ripple across the historic Shanghai harbor.'
        ]
      }
    ],

    // 72 Dynamic NPCs across all 6 districts (strictly inside walkableZones, outside colliders, off road asphalt)
    npcSpawns: [
      // --- 1. The Bund Promenade & Crosswalks (15 NPCs) ---
      {
        id: 'npc_prom_waibaidu_photo', skin: 11, x: 112, y: 420, dir: 'up', speed: 0, pauseTime: 4.6,
        traits: ['photographer'], waypoints: [{ x: 112, y: 420 }]
      },
      {
        id: 'npc_prom_west_walk', skin: 2, x: 56, y: 422, dir: 'right', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 56, y: 422 }, { x: 196, y: 422 }, { x: 148, y: 438 }]
      },
      {
        id: 'npc_prom_west_cross', skin: 13, x: 210, y: 426, dir: 'down', speed: 32, pauseTime: 1.8,
        waypoints: [{ x: 210, y: 426 }, { x: 210, y: 476 }, { x: 254, y: 476 }, { x: 210, y: 476 }]
      },
      {
        id: 'npc_prom_signal_stroll', skin: 4, x: 242, y: 422, dir: 'right', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 242, y: 422 }, { x: 308, y: 422 }, { x: 308, y: 442 }, { x: 252, y: 442 }]
      },
      {
        id: 'npc_prom_signal_watch', skin: 6, x: 344, y: 443, dir: 'up', speed: 0, pauseTime: 4.5,
        waypoints: [{ x: 344, y: 443 }]
      },
      {
        id: 'npc_prom_pearl_photo1', skin: 1, x: 426, y: 420, dir: 'up', speed: 0, pauseTime: 4.4,
        traits: ['photographer'], waypoints: [{ x: 426, y: 420 }]
      },
      {
        id: 'npc_prom_pearl_photo2', skin: 9, x: 454, y: 422, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 454, y: 422 }]
      },
      {
        id: 'npc_prom_mid_cross1', skin: 14, x: 480, y: 430, dir: 'down', speed: 34, pauseTime: 1.6,
        waypoints: [{ x: 480, y: 430 }, { x: 480, y: 482 }, { x: 524, y: 482 }, { x: 480, y: 482 }]
      },
      {
        id: 'npc_prom_skyline_jog', skin: 5, x: 518, y: 422, dir: 'right', speed: 36, pauseTime: 1.4,
        waypoints: [{ x: 518, y: 422 }, { x: 694, y: 422 }, { x: 610, y: 438 }]
      },
      {
        id: 'npc_prom_nanjing_cross', skin: 3, x: 640, y: 432, dir: 'down', speed: 30, pauseTime: 1.9,
        waypoints: [{ x: 640, y: 432 }, { x: 640, y: 484 }, { x: 640, y: 432 }]
      },
      {
        id: 'npc_prom_cruise_photo', skin: 11, x: 732, y: 420, dir: 'up', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 732, y: 420 }]
      },
      {
        id: 'npc_prom_umb_stroll', skin: 8, x: 786, y: 430, dir: 'right', speed: 26, pauseTime: 2.3,
        traits: ['umbrella'], waypoints: [{ x: 786, y: 430 }, { x: 894, y: 430 }, { x: 830, y: 440 }]
      },
      {
        id: 'npc_prom_yuyuan_cross', skin: 13, x: 920, y: 424, dir: 'down', speed: 30, pauseTime: 1.8,
        waypoints: [{ x: 920, y: 424 }, { x: 920, y: 482 }, { x: 862, y: 482 }, { x: 920, y: 482 }]
      },
      {
        id: 'npc_prom_nanpu_photo', skin: 1, x: 1088, y: 422, dir: 'up', speed: 0, pauseTime: 4.6,
        traits: ['photographer'], waypoints: [{ x: 1088, y: 422 }]
      },
      {
        id: 'npc_prom_east_walk', skin: 7, x: 966, y: 424, dir: 'right', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 966, y: 424 }, { x: 1212, y: 424 }, { x: 1126, y: 440 }]
      },

      // --- 2. The Bund Heritage Row (12 NPCs) ---
      {
        id: 'npc_bund_jazz_busker', skin: 10, x: 84, y: 534, dir: 'down', speed: 0, pauseTime: 5.0,
        traits: ['busker'], waypoints: [{ x: 84, y: 534 }]
      },
      {
        id: 'npc_bund_jazz_fan1', skin: 9, x: 64, y: 552, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 64, y: 552 }]
      },
      {
        id: 'npc_bund_jazz_fan2', skin: 13, x: 104, y: 554, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 104, y: 554 }]
      },
      {
        id: 'npc_bund_peace_photo', skin: 11, x: 148, y: 536, dir: 'up', speed: 0, pauseTime: 4.4,
        traits: ['photographer'], waypoints: [{ x: 148, y: 536 }]
      },
      {
        id: 'npc_bund_hsbc_walk1', skin: 2, x: 184, y: 542, dir: 'right', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 184, y: 542 }, { x: 292, y: 542 }, { x: 236, y: 568 }]
      },
      {
        id: 'npc_bund_hsbc_walk2', skin: 5, x: 38, y: 562, dir: 'right', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 38, y: 562 }, { x: 174, y: 568 }, { x: 126, y: 534 }]
      },
      {
        id: 'npc_bund_customs_photo', skin: 1, x: 298, y: 536, dir: 'up', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 298, y: 536 }]
      },
      {
        id: 'npc_bund_customs_elder', skin: 9, x: 338, y: 554, dir: 'left', speed: 24, pauseTime: 2.6,
        waypoints: [{ x: 338, y: 554 }, { x: 268, y: 572 }, { x: 368, y: 572 }]
      },
      {
        id: 'npc_bund_east_umb', skin: 8, x: 382, y: 504, dir: 'down', speed: 26, pauseTime: 2.4,
        traits: ['umbrella'], waypoints: [{ x: 382, y: 504 }, { x: 382, y: 568 }, { x: 356, y: 534 }]
      },
      {
        id: 'npc_bund_east_commuter', skin: 13, x: 396, y: 546, dir: 'right', speed: 32, pauseTime: 1.9,
        waypoints: [{ x: 396, y: 546 }, { x: 446, y: 554 }, { x: 364, y: 572 }]
      },
      {
        id: 'npc_bund_west_gate', skin: 3, x: 24, y: 502, dir: 'down', speed: 26, pauseTime: 2.2,
        waypoints: [{ x: 24, y: 502 }, { x: 24, y: 574 }, { x: 46, y: 544 }, { x: 24, y: 574 }]
      },
      {
        id: 'npc_bund_curb_walker', skin: 14, x: 246, y: 477, dir: 'right', speed: 26, pauseTime: 2.5,
        waypoints: [{ x: 246, y: 477 }, { x: 358, y: 477 }, { x: 358, y: 526 }, { x: 358, y: 477 }]
      },

      // --- 3. Nanjing Road Pedestrian Mall (15 NPCs) ---
      {
        id: 'npc_nj_west_arch1', skin: 2, x: 448, y: 496, dir: 'right', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 448, y: 496 }, { x: 528, y: 496 }, { x: 492, y: 548 }]
      },
      {
        id: 'npc_nj_west_umb', skin: 9, x: 468, y: 554, dir: 'right', speed: 26, pauseTime: 2.3,
        traits: ['umbrella'], waypoints: [{ x: 468, y: 554 }, { x: 548, y: 574 }, { x: 446, y: 574 }]
      },
      {
        id: 'npc_nj_kiosk_guest1', skin: 14, x: 536, y: 504, dir: 'right', speed: 0, pauseTime: 4.2,
        waypoints: [{ x: 536, y: 504 }]
      },
      {
        id: 'npc_nj_kiosk_guest2', skin: 7, x: 522, y: 498, dir: 'down', speed: 28, pauseTime: 2.1,
        waypoints: [{ x: 522, y: 498 }, { x: 522, y: 562 }, { x: 564, y: 562 }]
      },
      {
        id: 'npc_nj_spawn_stroll', skin: 13, x: 644, y: 494, dir: 'right', speed: 30, pauseTime: 2.2,
        waypoints: [{ x: 644, y: 494 }, { x: 702, y: 494 }, { x: 682, y: 556 }]
      },
      {
        id: 'npc_nj_center_photo', skin: 11, x: 594, y: 554, dir: 'up', speed: 0, pauseTime: 4.6,
        traits: ['photographer'], waypoints: [{ x: 594, y: 554 }]
      },
      {
        id: 'npc_nj_mall_shopper1', skin: 2, x: 626, y: 562, dir: 'right', speed: 32, pauseTime: 1.9,
        waypoints: [{ x: 626, y: 562 }, { x: 726, y: 568 }, { x: 668, y: 582 }]
      },
      {
        id: 'npc_nj_mall_shopper2', skin: 5, x: 504, y: 576, dir: 'right', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 504, y: 576 }, { x: 618, y: 576 }, { x: 564, y: 552 }]
      },
      {
        id: 'npc_nj_tram_wait1', skin: 13, x: 706, y: 504, dir: 'right', speed: 0, pauseTime: 4.4,
        waypoints: [{ x: 706, y: 504 }]
      },
      {
        id: 'npc_nj_tram_wait2', skin: 9, x: 774, y: 504, dir: 'left', speed: 0, pauseTime: 4.6,
        waypoints: [{ x: 774, y: 504 }]
      },
      {
        id: 'npc_nj_tram_wait3', skin: 3, x: 740, y: 540, dir: 'up', speed: 24, pauseTime: 2.6,
        waypoints: [{ x: 740, y: 540 }, { x: 718, y: 554 }, { x: 756, y: 554 }]
      },
      {
        id: 'npc_nj_east_busker', skin: 10, x: 794, y: 546, dir: 'down', speed: 0, pauseTime: 5.0,
        traits: ['busker'], waypoints: [{ x: 794, y: 546 }]
      },
      {
        id: 'npc_nj_east_fan', skin: 7, x: 774, y: 562, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 774, y: 562 }]
      },
      {
        id: 'npc_nj_east_walk1', skin: 4, x: 786, y: 492, dir: 'down', speed: 30, pauseTime: 2.1,
        waypoints: [{ x: 786, y: 492 }, { x: 818, y: 524 }, { x: 818, y: 576 }, { x: 758, y: 576 }]
      },
      {
        id: 'npc_nj_south_link', skin: 14, x: 438, y: 576, dir: 'down', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 438, y: 576 }, { x: 498, y: 616 }, { x: 542, y: 578 }]
      },

      // --- 4. Xintiandi Shikumen & Wutong Boulevard Cafe (10 NPCs) ---
      {
        id: 'npc_xt_gate_photo', skin: 11, x: 96, y: 652, dir: 'up', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 96, y: 652 }]
      },
      {
        id: 'npc_xt_qipao_stroll', skin: 9, x: 52, y: 622, dir: 'down', speed: 26, pauseTime: 2.4,
        waypoints: [{ x: 52, y: 622 }, { x: 52, y: 678 }, { x: 132, y: 678 }, { x: 132, y: 618 }, { x: 132, y: 678 }, { x: 52, y: 678 }]
      },
      {
        id: 'npc_xt_west_umb', skin: 2, x: 146, y: 604, dir: 'down', speed: 26, pauseTime: 2.2,
        traits: ['umbrella'], waypoints: [{ x: 146, y: 604 }, { x: 186, y: 638 }, { x: 134, y: 656 }]
      },
      {
        id: 'npc_xt_lane_elder', skin: 6, x: 34, y: 662, dir: 'right', speed: 22, pauseTime: 2.8,
        waypoints: [{ x: 34, y: 662 }, { x: 84, y: 686 }, { x: 42, y: 690 }]
      },
      {
        id: 'npc_xt_cafe_patron1', skin: 14, x: 244, y: 654, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 244, y: 654 }]
      },
      {
        id: 'npc_xt_cafe_patron2', skin: 3, x: 282, y: 652, dir: 'up', speed: 0, pauseTime: 4.6,
        waypoints: [{ x: 282, y: 652 }]
      },
      {
        id: 'npc_xt_wutong_artist', skin: 14, x: 202, y: 676, dir: 'right', speed: 28, pauseTime: 2.3,
        waypoints: [{ x: 202, y: 676 }, { x: 318, y: 676 }, { x: 318, y: 618 }, { x: 318, y: 676 }]
      },
      {
        id: 'npc_xt_east_walk1', skin: 13, x: 342, y: 612, dir: 'down', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 342, y: 612 }, { x: 398, y: 646 }, { x: 342, y: 682 }]
      },
      {
        id: 'npc_xt_east_photo', skin: 1, x: 416, y: 632, dir: 'left', speed: 26, pauseTime: 2.5,
        traits: ['photographer'], waypoints: [{ x: 416, y: 632 }, { x: 374, y: 672 }, { x: 436, y: 674 }]
      },
      {
        id: 'npc_xt_east_bridge', skin: 5, x: 442, y: 604, dir: 'right', speed: 32, pauseTime: 1.8,
        waypoints: [{ x: 442, y: 604 }, { x: 492, y: 632 }, { x: 446, y: 668 }]
      },

      // --- 5. Yu Garden & Huxinting Koi Pond (10 NPCs) ---
      {
        id: 'npc_yu_west_photo', skin: 11, x: 852, y: 526, dir: 'right', speed: 0, pauseTime: 4.6,
        traits: ['photographer'], waypoints: [{ x: 852, y: 526 }]
      },
      {
        id: 'npc_yu_west_walk', skin: 9, x: 848, y: 486, dir: 'down', speed: 26, pauseTime: 2.4,
        waypoints: [{ x: 848, y: 486 }, { x: 848, y: 576 }, { x: 912, y: 576 }, { x: 848, y: 576 }]
      },
      {
        id: 'npc_yu_north_walk', skin: 2, x: 916, y: 482, dir: 'right', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 916, y: 482 }, { x: 1068, y: 482 }, { x: 1068, y: 528 }, { x: 1068, y: 482 }]
      },
      {
        id: 'npc_yu_huxinting_view1', skin: 10, x: 946, y: 578, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 946, y: 578 }]
      },
      {
        id: 'npc_yu_huxinting_view2', skin: 1, x: 984, y: 578, dir: 'up', speed: 0, pauseTime: 4.6,
        traits: ['photographer'], waypoints: [{ x: 984, y: 578 }]
      },
      {
        id: 'npc_yu_south_umb', skin: 8, x: 924, y: 582, dir: 'right', speed: 26, pauseTime: 2.4,
        traits: ['umbrella'], waypoints: [{ x: 924, y: 582 }, { x: 1066, y: 582 }, { x: 1066, y: 544 }, { x: 1066, y: 582 }]
      },
      {
        id: 'npc_yu_east_stroll1', skin: 7, x: 1072, y: 504, dir: 'down', speed: 28, pauseTime: 2.1,
        waypoints: [{ x: 1072, y: 504 }, { x: 1072, y: 576 }, { x: 1146, y: 576 }]
      },
      {
        id: 'npc_yu_east_stroll2', skin: 4, x: 1122, y: 492, dir: 'right', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 1122, y: 492 }, { x: 1166, y: 526 }, { x: 1126, y: 564 }]
      },
      {
        id: 'npc_yu_24h_guest', skin: 13, x: 1198, y: 554, dir: 'up', speed: 26, pauseTime: 2.5,
        waypoints: [{ x: 1198, y: 554 }, { x: 1242, y: 554 }, { x: 1164, y: 574 }]
      },
      {
        id: 'npc_yu_24h_east', skin: 14, x: 1242, y: 494, dir: 'down', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 1242, y: 494 }, { x: 1242, y: 578 }, { x: 1188, y: 582 }, { x: 1242, y: 578 }]
      },

      // --- 6. Nanxiang Xiaolongbao, Pan-Fried Shengjian & Yuyuan Bazaar (10 NPCs) ---
      {
        id: 'npc_xlb_chef_host', skin: 12, x: 578, y: 632, dir: 'right', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 578, y: 632 }]
      },
      {
        id: 'npc_xlb_diner1', skin: 2, x: 616, y: 662, dir: 'up', speed: 0, pauseTime: 4.6,
        waypoints: [{ x: 616, y: 662 }]
      },
      {
        id: 'npc_xlb_diner2', skin: 13, x: 644, y: 662, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 644, y: 662 }]
      },
      {
        id: 'npc_xlb_west_walk', skin: 5, x: 518, y: 618, dir: 'down', speed: 28, pauseTime: 2.1,
        waypoints: [{ x: 518, y: 618 }, { x: 518, y: 682 }, { x: 584, y: 682 }]
      },
      {
        id: 'npc_xlb_bazaar_umb', skin: 9, x: 694, y: 624, dir: 'right', speed: 28, pauseTime: 2.2,
        traits: ['umbrella'], waypoints: [{ x: 694, y: 624 }, { x: 794, y: 624 }, { x: 744, y: 678 }]
      },
      {
        id: 'npc_yu_bazaar_walk', skin: 3, x: 822, y: 656, dir: 'right', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 822, y: 656 }, { x: 944, y: 656 }, { x: 882, y: 684 }]
      },
      {
        id: 'npc_sj_chef_host', skin: 12, x: 1082, y: 626, dir: 'right', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 1082, y: 626 }]
      },
      {
        id: 'npc_sj_diner1', skin: 11, x: 1114, y: 658, dir: 'up', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 1114, y: 658 }]
      },
      {
        id: 'npc_sj_diner2', skin: 7, x: 1138, y: 658, dir: 'up', speed: 0, pauseTime: 4.6,
        waypoints: [{ x: 1138, y: 658 }]
      },
      {
        id: 'npc_sj_east_stroll', skin: 14, x: 1168, y: 628, dir: 'down', speed: 30, pauseTime: 2.1,
        waypoints: [{ x: 1168, y: 628 }, { x: 1236, y: 638 }, { x: 1212, y: 684 }, { x: 1022, y: 684 }, { x: 1172, y: 668 }]
      }
    ],

    // Declarative Zero-GC Live Effects (compiled once by PixelCity.EffectsKit)
    effects: {
      outline: '#161218',

      // Distant skyline roadway traffic (Waibaidu Bridge, Pudong Binjiang Ave, Nanpu Bridge & Spiral Ramp)
      trafficLanes: [
        { ax: 106,  ay: 274, bx: 222,  by: 274, count: 4, speed: 0.115, col: '#ffe59c', w: 2, h: 1 },
        { ax: 222,  ay: 277, bx: 106,  by: 277, count: 4, speed: 0.105, col: '#e85b52', w: 2, h: 1 },
        { ax: 240,  ay: 281, bx: 940,  by: 281, count: 9, speed: 0.068, col: '#ffe59c', w: 2, h: 1 },
        { ax: 940,  ay: 284, bx: 240,  by: 284, count: 8, speed: 0.062, col: '#e85b52', w: 2, h: 1 },
        { ax: 965,  ay: 279, bx: 1152, by: 265, count: 6, speed: 0.095, col: '#ffe59c', w: 2, h: 1 },
        { ax: 1152, ay: 268, bx: 965,  by: 282, count: 6, speed: 0.088, col: '#e85b52', w: 2, h: 1 },
        { ax: 1152, ay: 265, bx: 1236, by: 272, count: 3, speed: 0.120, col: '#ffe59c', w: 2, h: 1 },
        { ax: 1236, ay: 276, bx: 1154, by: 284, count: 3, speed: 0.115, col: '#e85b52', w: 2, h: 1 }
      ],

      // Zhongshan East 1st Road Bund Sightseeing Buses & Classic Shanghai Taxis (y=457..465)
      pathVehicles: [
        {
          style: 'bus',
          compact: false,
          count: 1,
          duration: 24,
          phaseOffset: 0.08,
          stopWindow: [0.22, 0.30],
          stopAt: 0.25,
          useSegmentSampling: false,
          points: [[0, 464], [1280, 464]],
          color: '#c93848',
          roofHighlight: '#eb5e6e',
          lowerShade: '#871d29',
          roofPodColor: '#f5ebd6',
          roofPodHighlight: '#fff9eb',
          badgeLetter: 'B',
          badgeBg: '#f5f0e4',
          plateColor: '#e6b842',
          windowColor: '#ffe294',
          windshieldColor: '#8ad4e0',
          headlightColor: '#fff8de'
        },
        {
          style: 'bus',
          compact: true,
          count: 1,
          duration: 26,
          phaseOffset: 0.56,
          reverse: true,
          useSegmentSampling: false,
          points: [[0, 458], [1280, 458]],
          color: '#2e7399',
          roofHighlight: '#509cc4',
          lowerShade: '#1d4d69',
          roofPodColor: '#ebe4d5',
          roofPodHighlight: '#fffbf0',
          badgeLetter: 'B',
          badgeBg: '#f5f0e4',
          plateColor: '#e6b842',
          windowColor: '#ffe294',
          windshieldColor: '#8ad4e0',
          headlightColor: '#fff8de'
        },
        {
          style: 'car',
          count: 2,
          speed: 0.062,
          phaseOffset: 0.34,
          useSegmentSampling: false,
          points: [[0, 465], [1280, 465]],
          colors: ['#45a39b', '#a83452'],
          headlightColor: '#fff2b2'
        },
        {
          style: 'car',
          count: 2,
          speed: 0.068,
          phaseOffset: 0.78,
          reverse: true,
          useSegmentSampling: false,
          points: [[0, 457], [1280, 457]],
          colors: ['#e0b050', '#45a39b'],
          headlightColor: '#fff2b2'
        }
      ],

      // Distant Waibaidu Bridge & Lujiazui Waterfront Crowd Streams
      crowdStreams: [
        {
          layer: 'behind',
          scale: 'mini',
          axis: 'x',
          count: 10,
          minX: 108,
          maxX: 220,
          baseY: 271,
          spreadY: 1,
          seed: 3,
          minSpeed: 5.5,
          speedStep: 1.8,
          speedBuckets: 3,
          coats: ['#ffe294', '#e0587c', '#74bfb8', '#f2e4c4']
        },
        {
          layer: 'behind',
          scale: 'mini',
          axis: 'x',
          count: 42,
          minX: 250,
          maxX: 940,
          baseY: 287,
          spreadY: 2,
          seed: 7,
          minSpeed: 5.5,
          speedStep: 2.2,
          speedBuckets: 5,
          coats: ['#ffe294', '#e0587c', '#74bfb8', '#f2e4c4', '#b882c9', '#8eb56c']
        }
      ],

      // Huangpu River Harbor Ferries, Yachts & Sightseeing Boats (clear of y=336 Cruise & y=374 Barge)
      watercraft: [
        { type: 'ferry', x: 240,  y: 318, dir: 1,  speed: 8.2, minX: 48,  maxX: 540,  col: '#ebe4d8', accentCol: '#ffe294' },
        { type: 'ferry', x: 860,  y: 356, dir: -1, speed: 7.4, minX: 640, maxX: 1180, col: '#f2eadc', accentCol: '#7ef5eb' },
        { type: 'yacht', x: 110,  y: 350, dir: 1,  speed: 4.2, minX: 36,  maxX: 340,  col: '#ebe4d8', accentCol: '#e0587c' },
        { type: 'yacht', x: 560,  y: 314, dir: -1, speed: 4.6, minX: 380, maxX: 790,  col: '#f5e1be', accentCol: '#37587a' },
        { type: 'yacht', x: 1020, y: 318, dir: 1,  speed: 4.0, minX: 840, maxX: 1230, col: '#ebe4d8', accentCol: '#e0587c' },
        { type: 'kayak', x: 310,  y: 380, dir: 1,  speed: 5.8, minX: 140, maxX: 580,  col: '#e0587c', riderCol: '#ffe294' },
        { type: 'kayak', x: 880,  y: 384, dir: -1, speed: 5.4, minX: 680, maxX: 1140, col: '#5eb0b5', riderCol: '#f2e0c2' }
      ],

      // Warm Art Deco Riverfront Streetlamps, Heritage Facades, Nanjing Neon & Yuyuan Lanterns
      flickerLights: [
        { x: 76,   y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 0.0 },
        { x: 176,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 1.4 },
        { x: 276,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 2.8 },
        { x: 420,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 4.2 },
        { x: 540,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 5.6 },
        { x: 680,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 7.0 },
        { x: 820,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 8.4 },
        { x: 980,  y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 9.8 },
        { x: 1140, y: 413, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 11.2 },

        // Bund Heritage Sconces & Xintiandi Shikumen Warm Lamps
        { x: 80,   y: 506, w: 16, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.6, phase: 0.6 },
        { x: 192,  y: 506, w: 16, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.6, phase: 2.0 },
        { x: 304,  y: 506, w: 16, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.6, phase: 3.4 },
        { x: 94,   y: 622, w: 14, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 4.0, phase: 1.1, col: '#ffb870' },
        { x: 266,  y: 626, w: 18, h: 14, baseAlpha: 0.22, amp: 0.08, speed: 4.1, phase: 2.5 },

        // Nanjing Road Neon Portal Arches & Yuyuan / Huxinting Lantern Glows
        { x: 482,  y: 477, w: 28, h: 10, baseAlpha: 0.22, amp: 0.08, speed: 4.2, phase: 0.9, col: '#ff6e9c' },
        { x: 654,  y: 477, w: 28, h: 10, baseAlpha: 0.22, amp: 0.08, speed: 4.2, phase: 2.3, col: '#7ef5eb' },
        { x: 628,  y: 620, w: 18, h: 14, baseAlpha: 0.24, amp: 0.08, speed: 4.4, phase: 0.5, col: '#ffb36b' },
        { x: 962,  y: 514, w: 18, h: 14, baseAlpha: 0.24, amp: 0.08, speed: 4.0, phase: 1.7, col: '#ffb36b' },
        { x: 1120, y: 618, w: 18, h: 14, baseAlpha: 0.24, amp: 0.08, speed: 4.4, phase: 3.1, col: '#ffb36b' },
        { x: 1205, y: 522, w: 16, h: 12, baseAlpha: 0.22, amp: 0.07, speed: 3.9, phase: 4.5 }
      ],

      // Lujiazui Aviation & Nanpu Bridge H-Pylon Beacons
      beacons: [
        { x: 438,  y: 28,  speed: 3.4, phase: 0.0, coreSize: 4, glowSize: 10 },
        { x: 580,  y: 92,  speed: 3.0, phase: 1.0, coreSize: 3, glowSize: 8 },
        { x: 652,  y: 76,  speed: 2.8, phase: 2.0, coreSize: 3, glowSize: 8 },
        { x: 735,  y: 44,  speed: 3.2, phase: 3.1, coreSize: 4, glowSize: 10 },
        { x: 1056, y: 146, speed: 2.9, phase: 4.2, coreSize: 3, glowSize: 8 }
      ],

      // Lujiazui Supertall LED Media Facades (Aurora, Jin Mao, SWFC & Shanghai Tower)
      mediaFacades: [
        {
          cx: 521,
          topY: 196,
          baseY: 274,
          topHalfW: 16,
          bottomHalfW: 18,
          bandStep: 7,
          bandH: 2,
          speed: 4.6,
          waveSpeed: 28,
          mainAlpha: 0.30,
          hiAlpha: 0.54,
          crownGlow: false,
          reflectionY: 306,
          reflectionW: 20
        },
        {
          cx: 580,
          topY: 114,
          baseY: 272,
          topHalfW: 9,
          bottomHalfW: 20,
          bandStep: 9,
          bandH: 3,
          speed: 5.0,
          waveSpeed: 34,
          mainAlpha: 0.26,
          hiAlpha: 0.48,
          reflectionY: 310,
          reflectionW: 22
        },
        {
          cx: 652,
          topY: 132,
          baseY: 272,
          topHalfW: 14,
          bottomHalfW: 22,
          bandStep: 9,
          bandH: 3,
          speed: 4.8,
          waveSpeed: 36,
          mainAlpha: 0.24,
          hiAlpha: 0.44,
          crownGlow: false,
          reflectionY: 312,
          reflectionW: 24
        },
        {
          cx: 735,
          topY: 62,
          baseY: 274,
          topHalfW: 14,
          bottomHalfW: 26,
          bandStep: 9,
          bandH: 3,
          speed: 5.5,
          waveSpeed: 42,
          mainAlpha: 0.32,
          hiAlpha: 0.60,
          reflectionY: 308,
          reflectionW: 28
        }
      ],

      // Huangpu River Twilight Fireworks (positioned in clear sky windows 125..395 & 780..1030)
      fireworks: [
        { cx: 174,  cy: 96,  offset: 0.00, col: '#ff5e88', mid: '#ffd966', inner: '#ffffff', maxR: 40, glowCol: '#ff7096', launchY: 288, reflectionY: 310 },
        { cx: 244,  cy: 64,  offset: 0.68, col: '#7ef5eb', mid: '#ffe294', inner: '#fff7d6', maxR: 44, glowCol: '#80f5eb', launchY: 288, reflectionY: 316 },
        { cx: 348,  cy: 108, offset: 1.32, col: '#ff9b30', mid: '#fff08a', inner: '#ffffff', maxR: 38, glowCol: '#ffb048', launchY: 288, reflectionY: 322 },
        { cx: 814,  cy: 76,  offset: 1.98, col: '#b37dff', mid: '#ff96c5', inner: '#fff7e8', maxR: 42, glowCol: '#ba8aff', launchY: 288, reflectionY: 312 },
        { cx: 882,  cy: 98,  offset: 2.62, col: '#ff6452', mid: '#ffe078', inner: '#ffffff', maxR: 42, glowCol: '#ff7460', launchY: 288, reflectionY: 314 },
        { cx: 948,  cy: 68,  offset: 3.25, col: '#ffe047', mid: '#ff7096', inner: '#ffffff', maxR: 40, glowCol: '#ffe060', launchY: 288, reflectionY: 320 },
        { cx: 1002, cy: 106, offset: 3.90, col: '#69e8a8', mid: '#fff280', inner: '#ffffff', maxR: 38, glowCol: '#74eeb0', launchY: 288, reflectionY: 314 }
      ],

      // Sky-writing Fireworks inside west clear twilight sky window (x=125..395)
      wordFireworks: {
        cx: 260,
        cy: 56,
        launchY: 288,
        duration: 7.4,
        scale: 4,
        charGap: 7,
        lineStep: 28,
        spaceWidth: 12,
        shows: [
          { lines: ['WELCOME TO', 'SHANGHAI'], main: '#ffe66d', edge: '#4f142c', hi: '#ffffff', halo: '#e0587c' },
          { lines: ['HELLO', 'THE BUND'],   main: '#ff85b3', edge: '#2b143b', hi: '#fff5e6', halo: '#7ef5eb' }
        ]
      },

      // High-altitude twilight cruiser (clear of Pudong climbing airliner in effects.js)
      plane: { x: 160, y: 20, speed: 12.5, dir: 1, tailCol: '#d94858', stripeCol: '#f5b878' },

      weather: { type: 'none' }
    }
  };

  PixelCity.registerWorld('shanghai', {
    id: 'shanghai',
    name: 'Shanghai',
    country: 'China',
    title: 'The Bund, Lujiazui & Shikumen Panorama',
    defaultZoneName: 'Nanjing Road Pedestrian Mall',
    theme: { '--ui-accent': '#e0587c' },
    config: MAP_CONFIG,
    buildSprites: null,
    renderBackdrop: null,
    renderBehindEntities: null,
    renderAboveEntities: null,
    createEntities: null
  });
})(window);
