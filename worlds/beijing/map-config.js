/* ==========================================================================
   World Pack: Beijing — map-config.js
   Forbidden City, Great Wall & Hutong Panorama
   Centralized spatial blueprint, Royal Autumn Dusk palette, 7 walkable
   districts, 10 colliders, 9 foreground props, 15 landmarks, 6 extra skins,
   72 dynamic NPCs & Zero-GC declarative EffectsKit config.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;

  // 6 Beijing signature NPC palettes (indices 9..14 extending base SKINS 0..8)
  const BEIJING_EXTRA_SKINS = [
    { // 9: Peking Opera Painted-Face Performer (crimson embroidered mangpao robe, gold trim & headdress)
      hair: '#1a1310', hairHi: '#382c26', skin: '#f5d4b0',
      shirt: '#c9382e', shirtHi: '#eb5b4f', shirtShade: '#87201a',
      accent: '#f2c85c', pack: null, pants: '#253959', boots: '#1a1310', hat: '#f2c85c'
    },
    { // 10: Imperial Guard / Scholar (royal indigo-navy mandarin robe, gold sash & cap)
      hair: '#1f1814', hairHi: '#3d3028', skin: '#ecc29a',
      shirt: '#2c4a75', shirtHi: '#426aa3', shirtShade: '#1c3152',
      accent: '#e8b84b', pack: null, pants: '#272c36', boots: '#1a1310', hat: '#2c3d59'
    },
    { // 11: Hutong Rickshaw / Tea Elder (charcoal-indigo cotton jacket, cloth cap, warm scarf)
      hair: '#3a3430', hairHi: '#5e544d', skin: '#e8bb90',
      shirt: '#4c5763', shirtHi: '#6b7887', shirtShade: '#303740',
      accent: '#d9ccb2', pack: null, pants: '#36322e', boots: '#1a1310', hat: '#4a433d'
    },
    { // 12: Roast Duck Master Chef (crisp white double-breasted tunic, crimson neckerchief & chef toque)
      hair: '#241c17', hairHi: '#42342b', skin: '#f0c79e',
      shirt: '#efe9dc', shirtHi: '#ffffff', shirtShade: '#c7beae',
      accent: '#c93c30', pack: null, pants: '#2b3036', boots: '#1a1310', hat: '#f7f3eb'
    },
    { // 13: Trendy Sanlitun Youth (obsidian streetwear jacket, coral-red scarf & crossbody pack)
      hair: '#241b1a', hairHi: '#473634', skin: '#f2cba4',
      shirt: '#2d333b', shirtHi: '#49525e', shirtShade: '#1a1e24',
      accent: '#e65c4f', pack: '#8c342b', pants: '#3b424d', boots: '#1a1310', hat: null
    },
    { // 14: Autumn Winter Wool Coat (warm camel-oatmeal wool overcoat, crimson scarf & dark boots)
      hair: '#2b2019', hairHi: '#4d3a2d', skin: '#ecc29a',
      shirt: '#c99e63', shirtHi: '#e3ba7d', shirtShade: '#946f3e',
      accent: '#b83228', pack: '#593d2b', pants: '#38322e', boots: '#1a1310', hat: null
    }
  ];

  const MAP_CONFIG = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Qianmen Imperial Axis',
    theme: { '--ui-accent': '#d9483b' },

    palette: {
      // Sky & Clouds ("Royal Autumn Dusk over Beijing")
      skyTop: '#6e495f',
      skyUpper: '#ad5e58',
      skyMid: '#de8e62',
      skyLow: '#f5ca92',
      cloudBright: '#fff2d6',
      cloudMid: '#f5ca98',
      cloudShade: '#b56b68',
      farMountain: '#7a8a8e',
      midMountain: '#5c6f73',
      nearMountain: '#3f5452',

      // Golden Moat & Shichahai Lake
      riverDeep: '#2e4e5e',
      riverDark: '#3e6878',
      riverMid: '#538291',
      riverLight: '#6fa0ab',
      riverSparkle: '#ffe39e',
      bridge: '#e8e1d3',
      bridgeShadow: '#78726a',

      // Imperial Palace, CBD Skyline & Hutong Architecture
      palaceRed: '#b82e24',
      palaceRedLit: '#d9483b',
      palaceRedDark: '#7a1c15',
      imperialGold: '#e8b84b',
      imperialGoldBright: '#ffd970',
      imperialGoldShade: '#a6761f',
      cobaltRoof: '#2a578f',
      cobaltRoofLit: '#4278ba',
      marbleLight: '#ece7dc',
      marbleMid: '#cfc6b6',
      marbleShade: '#9c9282',
      cityLight: '#cfc4b6',
      cityWarm: '#dbb998',
      cityMid: '#88838a',
      cityDark: '#52515c',
      cityWindowWarm: '#ffe08f',
      cityWindowCool: '#8ec4c8',
      hutongBrick: '#6c717a',
      hutongBrickLit: '#8f959e',
      hutongTile: '#3b414a',
      hutongTileLit: '#565e6b',

      // Autumn Foliage (Golden Ginkgo, Crimson Maple & Imperial Pines)
      forestOutline: '#1a1310',
      forestDeep: '#182b1c',
      forestDark: '#244229',
      forestMid: '#355e36',
      forestLight: '#588042',
      forestRim: '#8ca652',
      coniferShade: '#182b1c',
      coniferMidA: '#244229',
      coniferMidB: '#355e36',
      coniferLight: '#588042',
      pineDark: '#1a2e1d',
      ginkgoGold: '#ffd25c',
      ginkgoAmber: '#f2aa38',
      mapleRed: '#d9483b',
      mapleOrange: '#e67e28',
      trunk: '#593927',
      trunkLight: '#7a5038',

      // Ground, Chang'an Ave, Plazas & Hutong Lanes
      grassDark: '#4a6b3b',
      grassLight: '#61874a',
      roadAsphalt: '#383438',
      roadMarking: '#ede0be',
      wallTop: '#d9cebc',
      wallFace: '#9e9282',
      wallMid: '#7d7264',
      wallShadow: '#4f463c',
      plazaTileA: '#ccc0ad',
      plazaTileB: '#b8aa96',
      plazaTileC: '#d9cebc',
      plazaGrid: '#8c7e6c',
      hutongStoneA: '#696d75',
      hutongStoneB: '#585c63',
      railing: '#ece7dc',
      railingDark: '#70685d',

      // Accent & Lighting
      cantonAccent: '#d9483b',
      lampGlow: '#ffe08f',
      outline: '#1a1310'
    },

    extraSkins: BEIJING_EXTRA_SKINS,

    spawn: { x: 496, y: 514, dir: 'down' },

    perspective: { minY: 402, maxY: 706, minScale: 0.82, maxScale: 1.06 },

    // Spatial exclusion regions auto-registered into SceneComposer's RegionMask
    regions: [
      {
        tag: 'water',
        polygon: [[0, 298], [418, 298], [418, 314], [518, 314], [518, 298], [1280, 298], [1280, 396], [0, 396]]
      },
      {
        tag: 'road',
        rect: [182, 296, 42, 102] // Yinding Stone Bridge
      },
      {
        tag: 'road',
        rect: [420, 296, 96, 24]  // Jinshui Marble Bridges
      },
      {
        tag: 'road',
        rect: [952, 296, 44, 102] // Tonghui Arch Bridge
      },
      {
        tag: 'road',
        rect: [0, 446, 1280, 24]  // Chang'an Avenue
      },
      {
        tag: 'road',
        rect: [374, 544, 444, 9]  // Qianmen Dangdang Tramway rails
      },
      {
        tag: 'plaza',
        rect: [16, 402, 1248, 42] // Chang'an & Shichahai Promenade
      },
      {
        tag: 'plaza',
        rect: [18, 474, 347, 234] // Nanluoguxiang Hutong
      },
      {
        tag: 'plaza',
        rect: [365, 474, 460, 234] // Qianmen Commercial Axis
      },
      {
        tag: 'plaza',
        rect: [825, 474, 435, 234] // Sanlitun & Gui Street
      },
      {
        tag: 'building',
        rect: [290, 192, 360, 104] // Forbidden City complex
      },
      {
        tag: 'building',
        rect: [36, 480, 140, 42] // Siheyuan courtyard wall & gate
      },
      {
        tag: 'building',
        rect: [216, 480, 78, 42] // Roast Duck shop
      },
      {
        tag: 'building',
        rect: [112, 600, 56, 40] // Hutong Tea stall
      },
      {
        tag: 'building',
        rect: [374, 474, 68, 48] // Tongrentang shopfront
      },
      {
        tag: 'building',
        rect: [454, 468, 88, 52] // Qianmen Paifang
      },
      {
        tag: 'building',
        rect: [556, 474, 92, 48] // Lao She Tea shopfront
      },
      {
        tag: 'building',
        rect: [656, 586, 68, 62] // Peking Opera pavilion
      },
      {
        tag: 'building',
        rect: [886, 482, 74, 46] // Sanlitun Taikoo Li glass box
      },
      {
        tag: 'building',
        rect: [1178, 490, 42, 40] // 24H convenience store
      },
      {
        tag: 'building',
        rect: [850, 592, 116, 46] // Gui Street red-timber facade
      },
      {
        tag: 'building',
        rect: [988, 598, 58, 44] // Gui Street Copper-Pot Hotpot
      },
      {
        tag: 'building',
        rect: [1118, 598, 54, 44] // Old Beijing Zhajiangmian
      }
    ],

    // 7 seamlessly connected walkable district polygons across promenade, crosswalks & south bank
    walkableZones: [
      {
        id: 'shichahai_changan_promenade',
        name: 'Chang\'an & Shichahai Promenade',
        polygon: [
          [18, 402], [1262, 402], [1262, 444],
          [990, 444], [990, 478], [958, 478], [958, 444],
          [696, 444], [696, 478], [664, 478], [664, 444],
          [488, 444], [488, 478], [452, 478], [452, 444],
          [218, 444], [218, 478], [186, 478], [186, 444],
          [18, 444]
        ]
      },
      {
        id: 'nanluoguxiang_hutong',
        name: 'Nanluoguxiang Hutong',
        polygon: [
          [18, 474], [372, 474], [372, 600], [18, 600]
        ]
      },
      {
        id: 'hutong_tea_lane',
        name: 'Hutong Tea & Courtyard Lane',
        polygon: [
          [18, 588], [372, 588], [372, 708], [18, 708]
        ]
      },
      {
        id: 'qianmen_imperial_axis',
        name: 'Qianmen Imperial Axis',
        polygon: [
          [362, 474], [374, 474], [374, 522], [442, 522], [442, 474],
          [556, 474], [556, 522], [648, 522], [648, 474],
          [832, 474], [832, 594], [362, 594]
        ]
      },
      {
        id: 'lao_she_opera_square',
        name: 'Lao She & Peking Opera Square',
        polygon: [
          [362, 582], [832, 582], [832, 708], [362, 708]
        ]
      },
      {
        id: 'sanlitun_taikoo_li',
        name: 'Sanlitun Taikoo Li',
        polygon: [
          [822, 474], [1260, 474], [1260, 591], [822, 591]
        ]
      },
      {
        id: 'gui_street_night_market',
        name: 'Gui Street Food Market',
        polygon: [
          [822, 584], [850, 584], [850, 638], [966, 638], [966, 584],
          [1260, 584], [1260, 708], [822, 708]
        ]
      }
    ],

    // Exact 10 solid obstacle AABBs (strictly clear of spawn, all 15 landmarks & all 72 NPCs)
    colliders: [
      { id: 'siheyuan_col',      label: 'Nanluoguxiang Siheyuan',    x: 36,   y: 486, w: 140, h: 36 },
      { id: 'peking_duck_col',   label: 'Roast Duck Heritage Shop',  x: 216,  y: 486, w: 78,  h: 36 },
      { id: 'hutong_tea_col',    label: 'Hutong Tea Stall',          x: 112,  y: 610, w: 56,  h: 30 },
      { id: 'qianmen_left_col',  label: 'Qianmen Paifang West Pier', x: 454,  y: 504, w: 16,  h: 18 },
      { id: 'qianmen_right_col', label: 'Qianmen Paifang East Pier', x: 526,  y: 504, w: 16,  h: 18 },
      { id: 'peking_opera_col',  label: 'Lao She & Peking Opera',    x: 658,  y: 614, w: 64,  h: 32 },
      { id: 'sanlitun_col',      label: 'Sanlitun Taikoo Li Glass',  x: 886,  y: 490, w: 74,  h: 36 },
      { id: 'bj_24h_col',        label: '24H Convenience Store',     x: 1178, y: 500, w: 42,  h: 28 },
      { id: 'hotpot_col',        label: 'Gui St Copper-Pot Hotpot',  x: 988,  y: 610, w: 58,  h: 30 },
      { id: 'zhajiang_col',      label: 'Old Beijing Zhajiangmian',  x: 1118, y: 610, w: 54,  h: 30 }
    ],

    // Exact 9 Y-sorted foreground props matching sprites.js
    foregroundProps: [
      { id: 'siheyuan_gate_prop',   type: 'siheyuanGate',        x: 84,   y: 482, yBase: 526 },
      { id: 'peking_duck_prop',     type: 'pekingDuckShop',      x: 218,  y: 480, yBase: 526 },
      { id: 'hutong_tea_prop',      type: 'hutongTeaStall',      x: 112,  y: 600, yBase: 644 },
      { id: 'qianmen_paifang_prop', type: 'qianmenPaifang',      x: 454,  y: 468, yBase: 520 },
      { id: 'peking_opera_prop',    type: 'pekingOperaPavilion', x: 656,  y: 586, yBase: 648 },
      { id: 'sanlitun_glass_prop',  type: 'sanlitunGlassBox',    x: 886,  y: 482, yBase: 528 },
      { id: 'mini_24h_prop',        type: 'miniStore24H',        x: 1178, y: 490, yBase: 530 },
      { id: 'copper_hotpot_prop',   type: 'copperHotpotStall',   x: 988,  y: 598, yBase: 642 },
      { id: 'zhajiang_prop',        type: 'zhajiangStall',       x: 1118, y: 598, yBase: 642 }
    ],

    // 3 Beijing Palace & Hutong street cats rendered by effects.js
    cats: [
      { x: 186,  y: 548, col: '#e89d54', stripe: '#b86228' },
      { x: 636,  y: 660, col: '#f2eadc', stripe: '#38322e' },
      { x: 1084, y: 664, col: '#4a4542', stripe: '#24201e' }
    ],

    // 15 Reachable Interactive Beijing Landmarks
    landmarks: [
      {
        id: 'great_wall',
        name: 'Great Wall & Juyongguan Watchtowers',
        x: 94,
        y: 416,
        radius: 44,
        pages: [
          'Crowning the rugged northwestern ridges of Yanshan Mountain, the Great Wall snakes across steep passes through three crenelated stone watchtowers.',
          'At the central beacon tower, ancient signal fires glow amber against the dusk sky—recalling centuries of frontier watch over the northern plains.'
        ]
      },
      {
        id: 'beihai_dagoba',
        name: 'Beihai Park & White Dagoba',
        x: 188,
        y: 416,
        radius: 42,
        pages: [
          'Rising above pine-clad Jade Flower Island in Beihai Imperial Park, the 1651 White Dagoba gleams in carved Tibetan-style plaster with a gilded bronze flame finial.',
          'Just beside it, the arched white marble Yinding Bridge links Houhai and Qianhai waters—famous for the classic "Silver Ingot Mountain View" at sunset.'
        ]
      },
      {
        id: 'shichahai_promenade',
        name: 'Shichahai & Chang\'an Ginkgo Promenade',
        x: 312,
        y: 418,
        radius: 44,
        pages: [
          'Golden autumn ginkgo leaves drift past nine-globe Hwadeng palace lamps and white marble balustrades along the Shichahai and Chang\'an Avenue promenade.',
          'Painted Houhai pleasure boats and imperial dragon barges glide lazily across the lake while Beijing buses cruise down broad Chang\'an Avenue.'
        ]
      },
      {
        id: 'jinshui_bridges',
        name: 'Jinshui White Marble Bridges',
        x: 432,
        y: 416,
        radius: 40,
        pages: [
          'Five carved white marble Jinshui ("Golden Water") bridges arch gracefully across the outer palace moat directly before Tiananmen Rostrum.',
          'Flanked by sculpted marble cloud pillars (Huabiao) and guardian stone lions, their central imperial span once served the emperor alone.'
        ]
      },
      {
        id: 'forbidden_city_tiananmen',
        name: 'Forbidden City & Tiananmen Rostrum',
        x: 512,
        y: 416,
        radius: 44,
        pages: [
          'Along Beijing\'s sacred Central Axis stand the vermilion walls and double-hipped golden-glazed roofs of Tiananmen Rostrum, the Hall of Supreme Harmony, and Jingshan\'s Wanchun Pavilion.',
          'Corner watchtowers (Jiaolou) with 72 intricate roof ridges frame the outer moat, glowing warmly beneath autumn dusk light.'
        ]
      },
      {
        id: 'birds_nest_olympic',
        name: 'Bird\'s Nest Stadium & Olympic Tower',
        x: 744,
        y: 416,
        radius: 42,
        pages: [
          'North along the extended Central Axis rises the interwoven steel lattice bowl of the Beijing National Stadium — beloved worldwide as the "Bird\'s Nest."',
          'Beside it climbs the five-ring Olympic Observation Tower, blinking red aviation beacons high above the northern skyline.'
        ]
      },
      {
        id: 'temple_of_heaven',
        name: 'Temple of Heaven (Hall of Prayer)',
        x: 848,
        y: 416,
        radius: 42,
        pages: [
          'Set on a three-tiered white marble Altar of Prayer for Good Harvests, the circular Hall of Prayer rises in triple eaves of deep cobalt-blue glazed tile crowned with a golden orb.',
          'Surrounding ancient cypress groves and crimson palace walls preserve six centuries of imperial solstice ritual architecture.'
        ]
      },
      {
        id: 'china_zun_cctv',
        name: 'Guomao CBD: China Zun & CCTV Loop',
        x: 1054,
        y: 416,
        radius: 48,
        pages: [
          'Dominating the eastern Guomao skyline, the 528-meter China Zun tower tapers inward like an ancient bronze zun wine vessel while sweeping animated light ribbons upward.',
          'Beside China World Trade Center Tower III stands the cantilevered angular loop of CCTV Headquarters, casting crisp dusk reflections onto the Tonghui canal.'
        ]
      },
      {
        id: 'nanluoguxiang_siheyuan',
        name: 'Nanluoguxiang Hutong & Siheyuan',
        x: 108,
        y: 548,
        radius: 44,
        pages: [
          'Framed by grey-brick courtyard walls, carved stone drum plinths (Mendun), and vermilion brass-studded doors, Nanluoguxiang preserves Beijing\'s Yuan-dynasty fishbone lane network.',
          'Under swaying courtyard lanterns and ancient scholar trees, elders gather near the Hutong Tea Stall for jasmine tea and neighborhood chess.'
        ]
      },
      {
        id: 'roast_duck_heritage',
        name: 'Old Beijing Roast Duck Heritage',
        x: 256,
        y: 548,
        radius: 44,
        pages: [
          'Fragrant jujube-wood smoke curls upward from the brick hearth beside rows of gleaming amber-lacquered Peking Ducks hanging inside the timber showcase.',
          'Master chefs carve crisp mahogany skin and tender meat tableside to wrap in steamed pancakes with sweet bean sauce and julienned scallions.'
        ]
      },
      {
        id: 'qianmen_paifang',
        name: 'Qianmen Five-Arch Paifang & Dangdang Tram',
        x: 496,
        y: 562,
        radius: 42,
        pages: [
          'Spanning the southern gateway of Beijing\'s Imperial Axis, the majestic Zhengyang Bridge Five-Arch Paifang gleams with green-and-gold dougong brackets and six vermilion pillars.',
          'Right along the granite boulevard, vintage green-and-cream "Dangdang" trams chime their bronze bells as they glide past time-honored Tongrentang and Qianmen shops.'
        ]
      },
      {
        id: 'lao_she_peking_opera',
        name: 'Lao She Teahouse & Peking Opera Pavilion',
        x: 690,
        y: 668,
        radius: 46,
        pages: [
          'Beneath crimson lanterns and a golden imperial pavilion roof, painted-face Jing warriors and graceful Dan heroines perform classic Peking Opera arias accompanied by jinghu fiddles.',
          'Nearby Lao She Teahouse welcomes guests to wooden tables for bowls of jasmine tea, candied hawthorn, and traditional Beijing storytelling.'
        ]
      },
      {
        id: 'sanlitun_taikoo_li',
        name: 'Sanlitun Taikoo Li & 24H Corner',
        x: 924,
        y: 548,
        radius: 44,
        pages: [
          'Sleek cantilevered steel-and-glass flagship boxes bring contemporary Beijing fashion, art exhibitions, and vibrant evening café culture to Sanlitun Taikoo Li.',
          'Across the courtyard beneath golden ginkgos, a bustling 24H corner store stays bright through the night for late city explorers.'
        ]
      },
      {
        id: 'gui_street_hotpot',
        name: 'Gui Street Copper-Pot Hotpot',
        x: 1018,
        y: 664,
        radius: 44,
        pages: [
          'Canopied beneath rows of glowing scarlet lanterns along lively Gui Street (Guijie), charcoal-fired hammered copper hotpots send fragrant steam curling into the evening air.',
          'Diners dip paper-thin mutton slices into simmering clear broth, pairing each bite with rich sesame-garlic dipping sauce and pickled sugar garlic.'
        ]
      },
      {
        id: 'old_beijing_zhajiangmian',
        name: 'Old Beijing Zhajiangmian Noodle House',
        x: 1146,
        y: 664,
        radius: 44,
        pages: [
          'Hand-pulled wheat noodles boil in a steaming iron cauldron before being crowned with glossy fermented soybean paste braised over slow heat with diced pork belly.',
          'Topped with seven crisp colorful vegetable juliennes—cucumber, radish, and bean sprouts—this humble hutong classic is pure Beijing comfort.'
        ]
      }
    ],

    // 72 Dynamic NPCs across all 7 Beijing districts (strictly walkable & collider-free)
    npcSpawns: [
      // --- 1. Chang'an & Shichahai Promenade (14 NPCs) ---
      {
        id: 'npc_prom_gw_photo', skin: 1, x: 72, y: 412, dir: 'up', speed: 0, pauseTime: 4.8,
        traits: ['photographer'], waypoints: [{ x: 72, y: 412 }]
      },
      {
        id: 'npc_prom_gw_walk', skin: 14, x: 116, y: 424, dir: 'right', speed: 30, pauseTime: 2.2,
        waypoints: [{ x: 116, y: 424 }, { x: 174, y: 424 }, { x: 144, y: 426 }]
      },
      {
        id: 'npc_prom_beihai_photo', skin: 7, x: 188, y: 412, dir: 'up', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 188, y: 412 }]
      },
      {
        id: 'npc_prom_cw_west', skin: 4, x: 202, y: 422, dir: 'down', speed: 34, pauseTime: 1.4,
        waypoints: [{ x: 202, y: 422 }, { x: 202, y: 478 }, { x: 248, y: 480 }, { x: 202, y: 478 }]
      },
      {
        id: 'npc_prom_shichahai1', skin: 11, x: 274, y: 414, dir: 'up', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 274, y: 414 }]
      },
      {
        id: 'npc_prom_shichahai2', skin: 5, x: 332, y: 426, dir: 'right', speed: 28, pauseTime: 2.0,
        traits: ['umbrella'], waypoints: [{ x: 332, y: 426 }, { x: 404, y: 426 }, { x: 368, y: 424 }]
      },
      {
        id: 'npc_prom_jinshui_photo', skin: 1, x: 432, y: 412, dir: 'up', speed: 0, pauseTime: 4.6,
        traits: ['photographer'], waypoints: [{ x: 432, y: 412 }]
      },
      {
        id: 'npc_prom_cw_qianmen', skin: 14, x: 476, y: 420, dir: 'down', speed: 32, pauseTime: 1.6,
        waypoints: [{ x: 476, y: 420 }, { x: 476, y: 496 }, { x: 496, y: 496 }, { x: 476, y: 496 }]
      },
      {
        id: 'npc_prom_tiananmen_photo', skin: 10, x: 522, y: 412, dir: 'up', speed: 0, pauseTime: 4.8,
        traits: ['photographer'], waypoints: [{ x: 522, y: 412 }]
      },
      {
        id: 'npc_prom_axis_walk', skin: 2, x: 564, y: 426, dir: 'right', speed: 32, pauseTime: 1.9,
        waypoints: [{ x: 564, y: 426 }, { x: 660, y: 426 }, { x: 612, y: 424 }]
      },
      {
        id: 'npc_prom_cw_east', skin: 13, x: 680, y: 422, dir: 'down', speed: 34, pauseTime: 1.5,
        waypoints: [{ x: 680, y: 422 }, { x: 680, y: 496 }, { x: 724, y: 496 }, { x: 680, y: 496 }]
      },
      {
        id: 'npc_prom_olympic_photo', skin: 6, x: 744, y: 412, dir: 'up', speed: 0, pauseTime: 4.4,
        traits: ['photographer'], waypoints: [{ x: 744, y: 412 }]
      },
      {
        id: 'npc_prom_tiantan_walk', skin: 8, x: 822, y: 426, dir: 'right', speed: 30, pauseTime: 2.1,
        waypoints: [{ x: 822, y: 426 }, { x: 944, y: 426 }, { x: 882, y: 424 }]
      },
      {
        id: 'npc_prom_cbd_photo', skin: 14, x: 1054, y: 412, dir: 'up', speed: 0, pauseTime: 4.6,
        traits: ['photographer'], waypoints: [{ x: 1054, y: 412 }]
      },

      // --- 2. Nanluoguxiang Hutong (12 NPCs) ---
      {
        id: 'npc_ht_gate_elder', skin: 11, x: 96, y: 536, dir: 'up', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 96, y: 536 }]
      },
      {
        id: 'npc_ht_gate_photo', skin: 1, x: 136, y: 540, dir: 'up', speed: 0, pauseTime: 4.4,
        traits: ['photographer'], waypoints: [{ x: 136, y: 540 }]
      },
      {
        id: 'npc_ht_siheyuan_walk1', skin: 14, x: 54, y: 548, dir: 'right', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 54, y: 548 }, { x: 158, y: 548 }, { x: 110, y: 576 }]
      },
      {
        id: 'npc_ht_siheyuan_umb', skin: 5, x: 42, y: 580, dir: 'right', speed: 24, pauseTime: 2.6,
        traits: ['umbrella'], waypoints: [{ x: 42, y: 580 }, { x: 142, y: 582 }, { x: 76, y: 562 }]
      },
      {
        id: 'npc_ht_duck_chef', skin: 12, x: 256, y: 532, dir: 'down', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 256, y: 532 }]
      },
      {
        id: 'npc_ht_duck_guest1', skin: 2, x: 230, y: 542, dir: 'up', speed: 0, pauseTime: 4.2,
        waypoints: [{ x: 230, y: 542 }]
      },
      {
        id: 'npc_ht_duck_guest2', skin: 13, x: 282, y: 544, dir: 'left', speed: 26, pauseTime: 2.4,
        waypoints: [{ x: 282, y: 544 }, { x: 224, y: 568 }, { x: 288, y: 576 }]
      },
      {
        id: 'npc_ht_lane_walk1', skin: 10, x: 196, y: 492, dir: 'down', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 196, y: 492 }, { x: 196, y: 532 }, { x: 218, y: 568 }]
      },
      {
        id: 'npc_ht_lane_walk2', skin: 7, x: 312, y: 494, dir: 'down', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 312, y: 494 }, { x: 312, y: 578 }, { x: 348, y: 540 }]
      },
      {
        id: 'npc_ht_lane_photo', skin: 1, x: 344, y: 504, dir: 'left', speed: 26, pauseTime: 2.5,
        traits: ['photographer'], waypoints: [{ x: 344, y: 504 }, { x: 344, y: 580 }, { x: 306, y: 556 }]
      },
      {
        id: 'npc_ht_mid_stroll1', skin: 3, x: 148, y: 574, dir: 'right', speed: 30, pauseTime: 1.9,
        waypoints: [{ x: 148, y: 574 }, { x: 264, y: 574 }, { x: 214, y: 554 }]
      },
      {
        id: 'npc_ht_mid_stroll2', skin: 11, x: 28, y: 532, dir: 'down', speed: 24, pauseTime: 2.6,
        waypoints: [{ x: 28, y: 532 }, { x: 28, y: 582 }, { x: 64, y: 562 }]
      },

      // --- 3. Hutong Tea & Courtyard Lane (8 NPCs) ---
      {
        id: 'npc_tea_master', skin: 11, x: 140, y: 650, dir: 'up', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 140, y: 650 }]
      },
      {
        id: 'npc_tea_patron1', skin: 14, x: 102, y: 654, dir: 'right', speed: 24, pauseTime: 2.6,
        waypoints: [{ x: 102, y: 654 }, { x: 102, y: 684 }, { x: 158, y: 684 }]
      },
      {
        id: 'npc_tea_patron2', skin: 2, x: 180, y: 648, dir: 'left', speed: 26, pauseTime: 2.4,
        waypoints: [{ x: 180, y: 648 }, { x: 184, y: 678 }, { x: 136, y: 672 }]
      },
      {
        id: 'npc_tea_west_elder', skin: 10, x: 44, y: 616, dir: 'down', speed: 24, pauseTime: 2.8,
        waypoints: [{ x: 44, y: 616 }, { x: 44, y: 682 }, { x: 96, y: 676 }]
      },
      {
        id: 'npc_tea_north_umb', skin: 8, x: 68, y: 598, dir: 'right', speed: 26, pauseTime: 2.4,
        traits: ['umbrella'], waypoints: [{ x: 68, y: 598 }, { x: 204, y: 598 }, { x: 204, y: 636 }, { x: 204, y: 598 }]
      },
      {
        id: 'npc_tea_east_walk1', skin: 6, x: 222, y: 622, dir: 'right', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 222, y: 622 }, { x: 318, y: 622 }, { x: 274, y: 678 }]
      },
      {
        id: 'npc_tea_east_photo', skin: 1, x: 264, y: 668, dir: 'up', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 264, y: 668 }]
      },
      {
        id: 'npc_tea_link_walk', skin: 13, x: 332, y: 614, dir: 'down', speed: 32, pauseTime: 1.8,
        waypoints: [{ x: 332, y: 614 }, { x: 332, y: 684 }, { x: 376, y: 654 }]
      },

      // --- 4. Qianmen Imperial Axis (14 NPCs) ---
      {
        id: 'npc_qm_scholar1', skin: 10, x: 482, y: 526, dir: 'down', speed: 0, pauseTime: 4.6,
        waypoints: [{ x: 482, y: 526 }]
      },
      {
        id: 'npc_qm_photo1', skin: 1, x: 514, y: 532, dir: 'up', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 514, y: 532 }]
      },
      {
        id: 'npc_qm_paifang_umb', skin: 5, x: 440, y: 532, dir: 'right', speed: 28, pauseTime: 2.2,
        traits: ['umbrella'], waypoints: [{ x: 440, y: 532 }, { x: 552, y: 532 }, { x: 496, y: 534 }]
      },
      {
        id: 'npc_qm_tram_wait1', skin: 14, x: 472, y: 562, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 472, y: 562 }]
      },
      {
        id: 'npc_qm_tram_wait2', skin: 11, x: 526, y: 562, dir: 'up', speed: 0, pauseTime: 4.4,
        waypoints: [{ x: 526, y: 562 }]
      },
      {
        id: 'npc_qm_tram_wait3', skin: 7, x: 560, y: 534, dir: 'down', speed: 24, pauseTime: 2.5,
        waypoints: [{ x: 560, y: 534 }, { x: 614, y: 534 }, { x: 588, y: 532 }]
      },
      {
        id: 'npc_qm_west_stroll1', skin: 2, x: 384, y: 532, dir: 'right', speed: 30, pauseTime: 2.1,
        waypoints: [{ x: 384, y: 532 }, { x: 438, y: 534 }, { x: 412, y: 574 }]
      },
      {
        id: 'npc_qm_west_stroll2', skin: 4, x: 392, y: 576, dir: 'right', speed: 32, pauseTime: 1.9,
        waypoints: [{ x: 392, y: 576 }, { x: 504, y: 576 }, { x: 444, y: 564 }]
      },
      {
        id: 'npc_qm_busker', skin: 13, x: 616, y: 572, dir: 'down', speed: 0, pauseTime: 5.0,
        traits: ['busker'], waypoints: [{ x: 616, y: 572 }]
      },
      {
        id: 'npc_qm_busker_fan', skin: 3, x: 602, y: 586, dir: 'up', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 602, y: 586 }]
      },
      {
        id: 'npc_qm_east_walk1', skin: 14, x: 668, y: 502, dir: 'down', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 668, y: 502 }, { x: 668, y: 578 }, { x: 742, y: 578 }]
      },
      {
        id: 'npc_qm_east_walk2', skin: 8, x: 718, y: 492, dir: 'right', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 718, y: 492 }, { x: 794, y: 492 }, { x: 756, y: 532 }]
      },
      {
        id: 'npc_qm_east_walk3', skin: 12, x: 754, y: 566, dir: 'right', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 754, y: 566 }, { x: 814, y: 566 }, { x: 786, y: 528 }]
      },
      {
        id: 'npc_qm_east_photo', skin: 1, x: 796, y: 518, dir: 'up', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 796, y: 518 }]
      },

      // --- 5. Lao She & Peking Opera Square (10 NPCs) ---
      {
        id: 'npc_op_performer1', skin: 9, x: 676, y: 656, dir: 'down', speed: 0, pauseTime: 5.0,
        waypoints: [{ x: 676, y: 656 }]
      },
      {
        id: 'npc_op_performer2', skin: 9, x: 710, y: 656, dir: 'left', speed: 22, pauseTime: 2.8,
        waypoints: [{ x: 710, y: 656 }, { x: 742, y: 656 }, { x: 726, y: 682 }]
      },
      {
        id: 'npc_op_fan1', skin: 11, x: 662, y: 678, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 662, y: 678 }]
      },
      {
        id: 'npc_op_fan2', skin: 14, x: 694, y: 682, dir: 'up', speed: 0, pauseTime: 4.6,
        waypoints: [{ x: 694, y: 682 }]
      },
      {
        id: 'npc_op_photo', skin: 1, x: 744, y: 676, dir: 'left', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 744, y: 676 }]
      },
      {
        id: 'npc_op_west_tea1', skin: 10, x: 422, y: 626, dir: 'right', speed: 28, pauseTime: 2.3,
        waypoints: [{ x: 422, y: 626 }, { x: 526, y: 626 }, { x: 472, y: 676 }]
      },
      {
        id: 'npc_op_west_tea2', skin: 2, x: 544, y: 662, dir: 'right', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 544, y: 662 }, { x: 616, y: 662 }, { x: 580, y: 616 }]
      },
      {
        id: 'npc_op_umb', skin: 5, x: 486, y: 678, dir: 'left', speed: 26, pauseTime: 2.4,
        traits: ['umbrella'], waypoints: [{ x: 486, y: 678 }, { x: 396, y: 678 }, { x: 444, y: 644 }]
      },
      {
        id: 'npc_op_east_stroll1', skin: 13, x: 764, y: 612, dir: 'down', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 764, y: 612 }, { x: 764, y: 682 }, { x: 808, y: 648 }]
      },
      {
        id: 'npc_op_east_stroll2', skin: 6, x: 804, y: 680, dir: 'right', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 804, y: 680 }, { x: 838, y: 680 }, { x: 804, y: 642 }]
      },

      // --- 6. Sanlitun Taikoo Li (7 NPCs) ---
      {
        id: 'npc_slt_trendy1', skin: 13, x: 912, y: 540, dir: 'up', speed: 0, pauseTime: 4.5,
        waypoints: [{ x: 912, y: 540 }]
      },
      {
        id: 'npc_slt_photo', skin: 1, x: 948, y: 544, dir: 'up', speed: 0, pauseTime: 4.8,
        traits: ['photographer'], waypoints: [{ x: 948, y: 544 }]
      },
      {
        id: 'npc_slt_busker', skin: 14, x: 1036, y: 534, dir: 'down', speed: 0, pauseTime: 5.0,
        traits: ['busker'], waypoints: [{ x: 1036, y: 534 }]
      },
      {
        id: 'npc_slt_shopper1', skin: 13, x: 846, y: 504, dir: 'down', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 846, y: 504 }, { x: 846, y: 568 }, { x: 938, y: 568 }]
      },
      {
        id: 'npc_slt_shopper2', skin: 5, x: 984, y: 492, dir: 'right', speed: 32, pauseTime: 1.9,
        waypoints: [{ x: 984, y: 492 }, { x: 1128, y: 492 }, { x: 1066, y: 562 }]
      },
      {
        id: 'npc_slt_umb', skin: 8, x: 1094, y: 564, dir: 'right', speed: 26, pauseTime: 2.4,
        traits: ['umbrella'], waypoints: [{ x: 1094, y: 564 }, { x: 1152, y: 544 }, { x: 1052, y: 552 }]
      },
      {
        id: 'npc_slt_24h_guest', skin: 14, x: 1198, y: 544, dir: 'up', speed: 26, pauseTime: 2.5,
        waypoints: [{ x: 1198, y: 544 }, { x: 1240, y: 544 }, { x: 1168, y: 568 }]
      },

      // --- 7. Gui Street Food Market (7 NPCs) ---
      {
        id: 'npc_gui_hotpot1', skin: 13, x: 1004, y: 656, dir: 'up', speed: 0, pauseTime: 4.8,
        waypoints: [{ x: 1004, y: 656 }]
      },
      {
        id: 'npc_gui_hotpot2', skin: 14, x: 1038, y: 654, dir: 'right', speed: 26, pauseTime: 2.4,
        waypoints: [{ x: 1038, y: 654 }, { x: 1076, y: 654 }, { x: 1054, y: 682 }]
      },
      {
        id: 'npc_gui_zhajiang1', skin: 12, x: 1138, y: 656, dir: 'up', speed: 0, pauseTime: 4.6,
        waypoints: [{ x: 1138, y: 656 }]
      },
      {
        id: 'npc_gui_zhajiang_photo', skin: 11, x: 1172, y: 658, dir: 'up', speed: 0, pauseTime: 4.5,
        traits: ['photographer'], waypoints: [{ x: 1172, y: 658 }]
      },
      {
        id: 'npc_gui_stroll1', skin: 2, x: 882, y: 662, dir: 'right', speed: 30, pauseTime: 2.0,
        waypoints: [{ x: 882, y: 662 }, { x: 976, y: 662 }, { x: 932, y: 688 }]
      },
      {
        id: 'npc_gui_stroll2', skin: 7, x: 1196, y: 654, dir: 'right', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 1196, y: 654 }, { x: 1244, y: 654 }, { x: 1222, y: 684 }]
      },
      {
        id: 'npc_gui_alley_walk', skin: 3, x: 984, y: 594, dir: 'right', speed: 28, pauseTime: 2.2,
        waypoints: [{ x: 984, y: 594 }, { x: 1076, y: 594 }, { x: 1076, y: 646 }, { x: 1076, y: 594 }]
      }
    ],

    // Declarative Zero-GC Live Effects (compiled once by PixelCity.EffectsKit)
    effects: {
      outline: '#1a1310',

      // Chang'an Avenue two-way traffic headlight & taillight streams (y = 446..468)
      trafficLanes: [
        { ax: 1272, ay: 449, bx: 8,    by: 449, count: 7, speed: 0.090, col: '#fce39d', w: 2, h: 1 },
        { ax: 1272, ay: 452, bx: 8,    by: 452, count: 6, speed: 0.082, col: '#e05c48', w: 2, h: 1 },
        { ax: 8,    ay: 461, bx: 1272, by: 461, count: 7, speed: 0.088, col: '#fce39d', w: 2, h: 1 },
        { ax: 8,    ay: 464, bx: 1272, by: 464, count: 6, speed: 0.078, col: '#e05c48', w: 2, h: 1 },
        { ax: 958,  ay: 298, bx: 990,  by: 396, count: 3, speed: 0.125, col: '#fce39d', w: 2, h: 1 },
        { ax: 994,  ay: 396, bx: 962,  by: 298, count: 3, speed: 0.115, col: '#e05c48', w: 2, h: 1 }
      ],

      // Qianmen Dangdang Tram (y = 548) & Chang'an Avenue Beijing Buses (y = 456) + Taxis
      pathVehicles: [
        {
          style: 'tram',
          count: 1,
          duration: 24,
          phaseOffset: 0.08,
          stopWindow: [0.22, 0.34],
          stopAt: 0.28,
          useSegmentSampling: false,
          points: [[376, 548], [816, 548]],
          color: '#9e2a24',
          colorSecondary: '#f2e2be',
          windowColor: '#fae09e'
        },
        {
          style: 'tram',
          count: 1,
          duration: 26,
          phaseOffset: 0.22,
          reverse: true,
          stopWindow: [0.22, 0.34],
          stopAt: 0.28,
          useSegmentSampling: false,
          points: [[376, 548], [816, 548]],
          color: '#235c3d',
          colorSecondary: '#f2e2be',
          windowColor: '#fae09e'
        },
        {
          style: 'bus',
          compact: true,
          count: 1,
          duration: 24,
          phaseOffset: 0.14,
          stopWindow: [0.36, 0.44],
          stopAt: 0.40,
          useSegmentSampling: false,
          points: [[0, 456], [1280, 456]],
          color: '#b82e24',
          roofHighlight: '#e05a4d',
          lowerShade: '#7a1c15',
          roofPodColor: '#f2e6cf',
          roofPodHighlight: '#fff9eb',
          badgeLetter: 'B',
          badgeBg: '#f5f0e4',
          plateColor: '#e6b842',
          windowColor: '#fae09e',
          windshieldColor: '#8ec2c4',
          headlightColor: '#fff8de'
        },
        {
          style: 'bus',
          compact: true,
          count: 1,
          duration: 26,
          phaseOffset: 0.62,
          reverse: true,
          useSegmentSampling: false,
          points: [[0, 456], [1280, 456]],
          color: '#32638c',
          roofHighlight: '#5089b8',
          lowerShade: '#1d3e5c',
          roofPodColor: '#ebe4d5',
          roofPodHighlight: '#fffbf0',
          badgeLetter: 'B',
          badgeBg: '#f5f0e4',
          plateColor: '#e6b842',
          windowColor: '#fae09e',
          windshieldColor: '#8ec2c4',
          headlightColor: '#fff8de'
        },
        {
          style: 'car',
          count: 2,
          speed: 0.058,
          phaseOffset: 0.25,
          useSegmentSampling: false,
          points: [[0, 463], [1280, 463]],
          colors: ['#c94238', '#e0a94f'],
          headlightColor: '#fff2b2'
        },
        {
          style: 'car',
          count: 2,
          speed: 0.064,
          phaseOffset: 0.72,
          reverse: true,
          useSegmentSampling: false,
          points: [[0, 451], [1280, 451]],
          colors: ['#386fa4', '#d9d0be'],
          headlightColor: '#fff2b2'
        }
      ],

      // Distant Pedestrian Flows: Tiananmen North Quay, Jinshui Bridges & Open North Promenades
      crowdStreams: [
        {
          layer: 'behind',
          scale: 'mini',
          axis: 'x',
          count: 42,
          minX: 294,
          maxX: 644,
          baseY: 292,
          spreadY: 2,
          seed: 7,
          minSpeed: 6,
          speedStep: 2.2,
          speedBuckets: 5,
          coats: ['#e8c468', '#d9483b', '#6cb0ad', '#f2e4c4', '#c97892', '#8eb56c']
        },
        {
          layer: 'behind',
          scale: 'mini',
          axis: 'y',
          count: 20,
          xPositions: [427, 445, 468, 491, 509],
          minY: 316,
          maxY: 392,
          seed: 19,
          minSpeed: 5,
          speedStep: 1.8,
          speedBuckets: 4,
          coats: ['#ffe2a3', '#d9483b', '#6cb0ad', '#f2e4c4', '#e8c468']
        },
        {
          layer: 'behind',
          scale: 'mini',
          axis: 'x',
          count: 10,
          minX: 654,
          maxX: 786,
          baseY: 288,
          spreadY: 2,
          seed: 31,
          minSpeed: 6,
          speedStep: 2.0,
          speedBuckets: 4,
          coats: ['#e8c468', '#d9483b', '#6cb0ad', '#f2e4c4', '#8eb56c']
        },
        {
          layer: 'behind',
          scale: 'mini',
          axis: 'x',
          count: 18,
          minX: 1004,
          maxX: 1250,
          baseY: 288,
          spreadY: 2,
          seed: 43,
          minSpeed: 6,
          speedStep: 2.2,
          speedBuckets: 5,
          coats: ['#e8c468', '#d9483b', '#6cb0ad', '#f2e4c4', '#c99e63']
        }
      ],

      // Shichahai & Golden Moat watercraft (strictly inside open bays between Yinding, Jinshui & Tonghui bridges)
      watercraft: [
        { type: 'duckBoat',    x: 82,   y: 356, dir: 1,  speed: 3.4, minX: 24,   maxX: 170,  col: '#f7f0dc', shadeCol: '#cfc4ab', accentCol: '#e06a3b', riderCol: '#c94238', riderCol2: '#5eb0b5' },
        { type: 'duckBoat',    x: 312,  y: 358, dir: -1, speed: 3.2, minX: 236,  maxX: 404,  col: '#fae08c', shadeCol: '#d6ae4b', accentCol: '#d95830', riderCol: '#32638c', riderCol2: '#f2e0c2' },
        { type: 'gondola',     x: 640,  y: 320, dir: 1,  speed: 6.0, minX: 532,  maxX: 938,  col: '#8c2822', accentCol: '#e8b84b' },
        { type: 'gondola',     x: 1120, y: 356, dir: -1, speed: 5.8, minX: 1008, maxX: 1248, col: '#9e2a24', accentCol: '#ffe08f' },
        { type: 'kayak',       x: 290,  y: 382, dir: 1,  speed: 5.2, minX: 238,  maxX: 404,  col: '#d9483b', riderCol: '#ffd25c' },
        { type: 'paddleboard', x: 780,  y: 382, dir: -1, speed: 3.8, minX: 534,  maxX: 936,  col: '#5eb0b5', riderCol: '#f2e0c2' },
        { type: 'yacht',       x: 1080, y: 320, dir: 1,  speed: 4.2, minX: 1008, maxX: 1244, col: '#ebe4d8', accentCol: '#d9483b' }
      ],

      // Warm Hwadeng Palace Lamps (y=406), Hutong lanterns, Qianmen & Gui Street glow
      flickerLights: [
        // Chang'an Hwadeng Palace Lamps along y = 406
        { x: 76,   y: 406, w: 16, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 3.8, phase: 0.0 },
        { x: 168,  y: 406, w: 16, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 3.8, phase: 1.2 },
        { x: 280,  y: 406, w: 16, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 3.8, phase: 2.4 },
        { x: 392,  y: 406, w: 16, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 3.8, phase: 3.6 },
        { x: 544,  y: 406, w: 16, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 3.8, phase: 4.8 },
        { x: 648,  y: 406, w: 16, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 3.8, phase: 6.0 },
        { x: 780,  y: 406, w: 16, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 3.8, phase: 7.2 },
        { x: 904,  y: 406, w: 16, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 3.8, phase: 8.4 },
        { x: 1036, y: 406, w: 16, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 3.8, phase: 9.6 },
        { x: 1172, y: 406, w: 16, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 3.8, phase: 10.8 },

        // Nanluoguxiang Hutong & Siheyuan lanterns
        { x: 96,   y: 504, w: 14, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 4.2, phase: 0.4, col: '#ff8a5c' },
        { x: 122,  y: 504, w: 14, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 4.2, phase: 1.8, col: '#ff8a5c' },
        { x: 248,  y: 508, w: 16, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 4.0, phase: 3.2 },
        { x: 140,  y: 626, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 4.6 },

        // Qianmen Paifang & Lao She / Peking Opera Square lights
        { x: 472,  y: 492, w: 16, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 4.1, phase: 0.9, col: '#ff9666' },
        { x: 520,  y: 492, w: 16, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 4.1, phase: 2.3, col: '#ff9666' },
        { x: 690,  y: 626, w: 16, h: 14, baseAlpha: 0.22, amp: 0.08, speed: 4.0, phase: 3.7 },
        { x: 416,  y: 626, w: 14, h: 12, baseAlpha: 0.20, amp: 0.07, speed: 3.9, phase: 5.1 },

        // Sanlitun & Gui Street fiery red lanterns
        { x: 924,  y: 506, w: 18, h: 14, baseAlpha: 0.20, amp: 0.07, speed: 4.0, phase: 1.5, col: '#8ef0ec' },
        { x: 1198, y: 514, w: 14, h: 12, baseAlpha: 0.22, amp: 0.08, speed: 4.0, phase: 2.9 },
        { x: 908,  y: 620, w: 18, h: 14, baseAlpha: 0.24, amp: 0.09, speed: 4.4, phase: 0.6, col: '#ff7a52' },
        { x: 1018, y: 622, w: 18, h: 14, baseAlpha: 0.25, amp: 0.09, speed: 4.5, phase: 2.1, col: '#ff9c5c' },
        { x: 1144, y: 622, w: 18, h: 14, baseAlpha: 0.24, amp: 0.09, speed: 4.3, phase: 3.8, col: '#ff9c5c' }
      ],

      // Aviation & Skyline Beacons (China Zun, CCTV, Olympic Tower, China World III)
      beacons: [
        { x: 1017, y: 54,  speed: 3.4, phase: 0.0, coreSize: 4, glowSize: 10 },
        { x: 1114, y: 126, speed: 3.1, phase: 1.1, coreSize: 3, glowSize: 8 },
        { x: 804,  y: 130, speed: 3.3, phase: 2.2, coreSize: 3, glowSize: 9 },
        { x: 942,  y: 94,  speed: 2.9, phase: 3.3, coreSize: 3, glowSize: 8 }
      ],

      // Guomao CBD Animated LED Media Facades (China Zun & CCTV Loop)
      mediaFacades: [
        {
          cx: 1017,
          topY: 56,
          baseY: 256,
          topHalfW: 11,
          bottomHalfW: 20,
          bandStep: 9,
          bandH: 3,
          speed: 5.0,
          waveSpeed: 38,
          mainAlpha: 0.28,
          hiAlpha: 0.48,
          reflectionY: 310,
          reflectionW: 28
        },
        {
          cx: 1114,
          topY: 128,
          baseY: 258,
          topHalfW: 22,
          bottomHalfW: 28,
          bandStep: 10,
          bandH: 2,
          speed: 4.6,
          waveSpeed: 34,
          mainAlpha: 0.24,
          hiAlpha: 0.42,
          reflectionY: 314,
          reflectionW: 34
        }
      ],

      // Autumn Festival Dusk Fireworks across open northern sky
      fireworks: [
        { cx: 112,  cy: 72,  offset: 0.00, col: '#ff5c4a', mid: '#ffd966', inner: '#ffffff', maxR: 40, glowCol: '#ff7456', launchY: 298, reflectionY: 312 },
        { cx: 344,  cy: 84,  offset: 0.70, col: '#ffb84d', mid: '#ffe88a', inner: '#ffffff', maxR: 42, glowCol: '#ffc966', launchY: 298, reflectionY: 320 },
        { cx: 564,  cy: 68,  offset: 1.40, col: '#ff5ea8', mid: '#80f5ee', inner: '#fff7d6', maxR: 44, glowCol: '#ff7eb8', launchY: 298, reflectionY: 314 },
        { cx: 688,  cy: 92,  offset: 2.10, col: '#38dfd4', mid: '#ffe66d', inner: '#ffffff', maxR: 42, glowCol: '#54e8dc', launchY: 298, reflectionY: 324 },
        { cx: 882,  cy: 74,  offset: 2.80, col: '#ff6452', mid: '#ffe078', inner: '#ffffff', maxR: 44, glowCol: '#ff7460', launchY: 298, reflectionY: 316 },
        { cx: 1212, cy: 86,  offset: 3.50, col: '#ffe047', mid: '#ff7066', inner: '#ffffff', maxR: 40, glowCol: '#ffe060', launchY: 298, reflectionY: 322 }
      ],

      // Sky-writing Fireworks over the central dusk sky
      wordFireworks: {
        cx: 640,
        cy: 48,
        launchY: 298,
        duration: 7.4,
        scale: 4,
        charGap: 7,
        lineStep: 28,
        spaceWidth: 12,
        shows: [
          { lines: ['WELCOME TO', 'BEIJING'], main: '#ffe66d', edge: '#6e2314', hi: '#ffffff', halo: '#ff7a52' },
          { lines: ['AUTUMN IN', 'BEIJING'],  main: '#ff8a6b', edge: '#5e1a36', hi: '#fff5e6', halo: '#ffd25c' }
        ]
      },

      // High-altitude Air China corridor cruiser
      plane: { x: 160, y: 18, speed: 12.0, dir: 1, tailCol: '#c93c30', stripeCol: '#f2c85c' },

      // Golden Ginkgo Autumn Petals drifting across Beijing
      weather: {
        type: 'petals',
        colors: ['#ffd25c', '#f2aa38', '#e67e28', '#ffe38a'],
        count: 40,
        speed: 0.85,
        wind: 22
      }
    }
  };

  PixelCity.registerWorld('beijing', {
    id: 'beijing',
    name: 'Beijing',
    country: 'China',
    title: 'Forbidden City, Great Wall & Hutong Panorama',
    defaultZoneName: 'Qianmen Imperial Axis',
    theme: { '--ui-accent': '#d9483b' },
    config: MAP_CONFIG,
    buildSprites: null,
    renderBackdrop: null,
    renderBehindEntities: null,
    renderAboveEntities: null
  });
})(window);
