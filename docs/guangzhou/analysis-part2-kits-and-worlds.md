# Pixel City 架构与世界包深度拆解（Part 2：绘制套件、世界包实例与 QA 流水线）

> 本文档接续 [`analysis-part1-engine.md`](file:///home/antigravity/pixel-city/docs/guangzhou/analysis-part1-engine.md)，系统拆解 `Pixel City` 的 **五大通用程序化像素绘制套件（`engine/kits/`）**、**严格 Zero-GC 声明式特效引擎（[`engine/effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js)）**、**代表性城市世界包（`worlds/seoul/` vs `worlds/bang-bao/` 与 `worlds/niagara/`）** 的工程范式差异与多城市生命周期铁律，以及 **无头确定性 QA 与多媒体录制流水线（`tools/*.py`）**，为后续构建广州（`guangzhou`）世界包提供可落地的架构基线。

---

## 1. 五大通用程序化像素绘制套件（`engine/kits/`）

共享渲染套件在 [`index.html`](file:///home/antigravity/pixel-city/index.html#L116-L120) 中按顺序挂载到 `window.PixelCity`，并由 [`SceneComposer.execute`](file:///home/antigravity/pixel-city/engine/composer.js#L172-L182) 自动打包为 `kits` 参数注入每一个静态背景 Pass 中，同时 [`PixelFont`](file:///home/antigravity/pixel-city/engine/kits/pixel-font.js#L175) 与 [`EffectsKit`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1775) 也可在运行时动态图层中被 [`effects.js`](file:///home/antigravity/pixel-city/worlds/bang-bao/effects.js#L691-L695) 或 [`sprites.js`](file:///home/antigravity/pixel-city/worlds/seoul/sprites.js#L105-L109) 直接调用。

```mermaid
flowchart TD
    CORE["engine/core.js\n(MathUtils / ColorUtils / PathUtils)"]
    DRAW["engine/draw-utils.js\n(DrawUtils: fillPoly / fillPixelEllipse / drawDitherSeam / clipPoly)"]
    MASK["engine/composer.js\n(RegionMask: water / road / plaza / building)"]

    subgraph Kits["五大通用像素绘制套件 (engine/kits/)"]
        PF["PixelFont\n(pixel-font.js)\n5行点阵字体 + 1px外描边"]
        SW["SkyWaterKit\n(sky-water-kit.js)\n天空色带 / 辉光 / 星点 / 云 / 水体 / 倒影"]
        TR["TerrainKit\n(terrain-kit.js)\n山脊 / 悬崖 / 挡土墙 / 铺装 / 阶梯 / 道路 / 城墙"]
        AR["ArchKit\n(arch-kit.js)\n天际线 / 4-Pass商铺 / 民居 / 公寓 / 桥梁 / 路灯"]
        FL["FoliageKit\n(foliage-kit.js)\n7类树种与 RegionMask 感知的 Y 排序散落"]
    end

    COMP["SceneComposer\n(离线烘焙 1280x720 MapBackdrop)"]
    EFFK["EffectsKit\n(实时 60 FPS Zero-GC 动态特效)"]

    CORE --> SW & TR & AR & FL & EFFK
    DRAW --> SW & TR & AR & FL
    MASK --> TR & FL
    PF --> AR & EFFK
    PF & SW & TR & AR & FL --> COMP
```

### 1.1 `pixel-font.js`：5 行点阵位图字体渲染器

[`PixelFont`](file:///home/antigravity/pixel-city/engine/kits/pixel-font.js#L73-L175) 专为霓虹牌匾、屋顶广告牌、路标、飞艇/摩天轮文字烟花以及旅游景区木质铭牌设计，避免依赖浏览器抗锯齿系统字体而破坏 16-bit 锐利像素网格：

- **内置 5 行大写字模 [`GLYPHS`](file:///home/antigravity/pixel-city/engine/kits/pixel-font.js#L11-L63)**：覆盖 `A-Z`、`0-9`，以及常用符号 `@`（实心像素心形）、`*`（星形）、`!`、`?`、`-`、`/`、`:`、`.`、`&`、`+`、`'`、空格与 `#`。
- **可拓展字形覆盖 [`resolveGlyph`](file:///home/antigravity/pixel-city/engine/kits/pixel-font.js#L65-L71)**：支持传入 `customGlyphs`（例如 [`worlds/seoul/sprites.js`](file:///home/antigravity/pixel-city/worlds/seoul/sprites.js#L100-L109) 为 `SEOUL MY SOUL` 热气球定制心形 `O` 与微笑 `Y`），未命中时自动转大写回退。
- **核心接口**：
  - [`measureWidth(text, scale, charGap, customGlyphs, spaceWidth)`](file:///home/antigravity/pixel-city/engine/kits/pixel-font.js#L81-L99)：精确计算像素总宽度，默认 `scale=1`、`charGap=1`、空格宽 `3 * sc`。
  - [`drawGlyph(ctx, glyphRows, x, y, scale, color, outlineColor)`](file:///home/antigravity/pixel-city/engine/kits/pixel-font.js#L101-L136)：支持双 Pass 绘制——若提供 `outlineColor`，先在每个填充像素周围绘制 `sc + 2` 的 1px 外描边，再填充主体像素。
  - [`drawText(ctx, text, x, y, opts)`](file:///home/antigravity/pixel-city/engine/kits/pixel-font.js#L138-L172)：支持 `scale`、`gap`、`spaceWidth`、`color`、`outlineColor`、`align`（`'left' | 'center' | 'right'`）及 `customGlyphs`。
- **与 `ArchKit` 微型字体的分工**：[`ArchKit.drawMicroText`](file:///home/antigravity/pixel-city/engine/kits/arch-kit.js#L12-L74) 另内置了更窄的 `3×5`（`MICRO_FONT`）字模，专为小型商铺招牌（如宽度仅 20~34px 的门头）服务；而大型牌匾（如 `BANG BAO · KOH CHANG`、`NIAGARA FALLS`）及文字烟花均使用 `PixelFont`。

### 1.2 `sky-water-kit.js`：天空色带、天体辉光、云团与水体反射套件

[`SkyWaterKit`](file:///home/antigravity/pixel-city/engine/kits/sky-water-kit.js#L25-L265) 封装了经典 16-bit 像素画天空与水面的多层绘制方法：

| 方法 | 核心输入参数 | 实现细节与默认值 | 文件位置 |
| --- | --- | --- | --- |
| `drawSkyBands(ctx, width, bands, ditherSeams)` | `bands: [{y, h, col}]`，`ditherSeams: [{x0, w, y, h, col, threshold}]` | 先绘制水平纯色带，再对过渡接缝调用 [`DrawUtils.drawDitherSeam`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L76-L90)（默认 Bayer 阈值 `0.62`）消除渐变带感 | [`sky-water-kit.js`](file:///home/antigravity/pixel-city/engine/kits/sky-water-kit.js#L26-L48) |
| `drawCelestialGlow(ctx, cx, cy, rings)` | `rings: [{rx, ry, col, alpha}]` | 逐环调用 `DrawUtils.fillPixelEllipse` 叠加太阳/月亮的阶梯像素光晕 | [`sky-water-kit.js`](file:///home/antigravity/pixel-city/engine/kits/sky-water-kit.js#L50-L64) |
| `drawStars(ctx, x, y, w, h, count, seed, colors)` | `count`, `seed`（默认 `17`）, `colors` | 基于 `MathUtils.hash2D` 确定性散布 1px 暗星、2×2 亮星与十字星芒（`bright > 0.90`） | [`sky-water-kit.js`](file:///home/antigravity/pixel-city/engine/kits/sky-water-kit.js#L66-L100) |
| `drawClouds(ctx, clouds, palette)` | `clouds: [{x, y, s}]`, `palette` | 基于 4 瓣固定积云轮廓（`CLOUD_LOBES`）绘制阴影底、中灰体、受光面及 `#fffbf0` 顶左高光边缘 | [`sky-water-kit.js`](file:///home/antigravity/pixel-city/engine/kits/sky-water-kit.js#L102-L166) |
| `drawWaterBody(ctx, bands, rippleOpts)` | `bands: [{x, y, w, h, col}]`, `rippleOpts` | 先铺水平深浅水带，再按确定性哈希绘制 `4~19px` 水平波纹，支持 `sparkleMinX..sparkleMaxX` 高光带 | [`sky-water-kit.js`](file:///home/antigravity/pixel-city/engine/kits/sky-water-kit.js#L168-L211) |
| `drawWaterReflection(ctx, x, y, w, h, col, alpha, seed)` | 倒影矩形盒、`col`、`alpha`（默认 `0.36`） | 每 2px 垂直步进，按深度逐步收窄宽度并引入水平错动与间隙，模拟水中建筑/桥梁倒影 | [`sky-water-kit.js`](file:///home/antigravity/pixel-city/engine/kits/sky-water-kit.js#L213-L238) |
| `drawWaterfrontEmbankment(ctx, x, y, w, layers)` | `layers: [{h, col, dashCol, dashStep, dashW, dashH}]` | 自上而下堆叠滨水路堤、防波堤或高架沿江道路（可带中心虚线） | [`sky-water-kit.js`](file:///home/antigravity/pixel-city/engine/kits/sky-water-kit.js#L240-L264) |

> [!TIP]
> [`drawClouds`](file:///home/antigravity/pixel-city/engine/kits/sky-water-kit.js#L102-L166) 假定暖色顶左逆光边缘（`#fffbf0`）与标准 4 瓣对称体型，非常契合日落都市（如 `seoul`）。若是热带正午积雨云或右侧受光的宏伟云塔（如 `bang-bao` 与 `niagara`），世界包可在 Backdrop 中自建多尺度云簇生成器。

### 1.3 `terrain-kit.js`：山地、悬崖、广场、道路、城墙与地面散落

[`TerrainKit`](file:///home/antigravity/pixel-city/engine/kits/terrain-kit.js#L14-L521) 负责构建城市世界的多层次地形基底与人行/车行硬质铺装：

- **远景山脉与花岗岩崖壁**：
  - [`drawMountainLayers`](file:///home/antigravity/pixel-city/engine/kits/terrain-kit.js#L15-L32)：逐层调用 [`DrawUtils.drawMountainRidge`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L118-L129) 叠加不同频率与振幅的远山轮廓。
  - [`drawGraniteCliff`](file:///home/antigravity/pixel-city/engine/kits/terrain-kit.js#L34-L90)：构造斜切岩体轮廓，按 14px 步长生成带左上受光斜角、垂直裂缝暗线与顶部苔藓的岩块。
- **工程挡土墙与城墙**：
  - [`drawRetainingWall`](file:///home/antigravity/pixel-city/engine/kits/terrain-kit.js#L92-L150)：沿 `topPts` 向下延伸指定深度 `depth`，支持通过 `splitIndex` 将转折段切换为阴影色 `shadeCol`，并绘制平行于坡度的灰缝线（`jointStep`）与顶部压顶石（`capCol`）。
  - [`drawFortressWall`](file:///home/antigravity/pixel-city/engine/kits/terrain-kit.js#L414-L472)：沿折线绘制带垛口、箭孔、错缝灰浆块与苔藓的古城墙（如首尔汉阳都城）。
- **广场铺装、阶梯、栏杆与公路**：
  - [`drawPavedPlaza`](file:///home/antigravity/pixel-city/engine/kits/terrain-kit.js#L152-L267)：以多边形裁剪（`DrawUtils.clipPoly`）限定纹理范围，支持 `tileB`/`tileC` 石砖随机跳色与 4 种接缝网格样式（`'isometric'`、`'orthogonal'`、`'cobble'`、`'none'`），并提供 `onClipped(ctx)` 钩子直接在裁剪区内叠加地面罗盘徽章或边界线。
  - [`drawParapetStairs`](file:///home/antigravity/pixel-city/engine/kits/terrain-kit.js#L269-L328)：绘制带左右石质护墙、阶梯踏面亮边与石柱墩的景观台阶；当 `width >= 26` 时自动加绘石板垂直缝，当 `width >= 32` 时自动加设中心铁艺扶手。
  - [`drawRoadPath`](file:///home/antigravity/pixel-city/engine/kits/terrain-kit.js#L330-L361)：4 遍同心圆角路径描边（暗色外轮廓 → 路缘石 → 沥青路面 → 车道内底色），并可选中心虚线（`centerDashCol`）。
  - [`drawRailing`](file:///home/antigravity/pixel-city/engine/kits/terrain-kit.js#L363-L412)：石槛 + 扶手杆 + 立柱，启用 `withOrnaments: true` 时在栏杆间自动密集悬挂彩色装饰锁（如南山爱情锁）。
- **Mask 保护的地面碎石与草丛散落**：
  - [`scatterGroundDetails`](file:///home/antigravity/pixel-city/engine/kits/terrain-kit.js#L474-L520)：在 `bounds` 内按确定性哈希撒布带苔藓的石块（每隔 `boulderEvery` 个）与草簇，通过 `regionMask.isBlocked(gx, gy, blockedTags)`（默认屏蔽 `['water', 'road', 'plaza', 'building']`）和可选 `guardFn` 自动避让水域、道路与建筑底座。

### 1.4 `arch-kit.js`：天际线、4-Pass 商业建筑、民居、桥梁与街道家具

[`ArchKit`](file:///home/antigravity/pixel-city/engine/kits/arch-kit.js#L91-L1165) 是都市密集区的主力构建器，全套件采用一致的 **3/4 等轴立体（正面受光 + 右侧 22%~25% 阴面）** 与外暗轮廓（`outline`）：

1. **[`drawDistantSkyline(ctx, opts)`](file:///home/antigravity/pixel-city/engine/kits/arch-kit.js#L95-L178)**：快速生成远岸剪影建筑群，支持 `palettes` 数组按建筑哈希轮换多色调（如香槟石、暖陶、青灰玻璃等），高度 `h > 22` 且宽度 `w >= 6` 时自动生成退台机电层或尖顶天线，每层自动分布暖黄与冷青窗户点阵。
2. **[`drawCommercialBuilding(ctx, spec)`](file:///home/antigravity/pixel-city/engine/kits/arch-kit.js#L180-L601)**：标准化的 **4-Pass 精细商业建筑生成器**：
   - **Pass 1（形体与女儿墙）**：地面投影、暗色外框、受光正面（`frontW`）+ 阴影侧面（`sideW`）、转角深折缝、带齿饰的屋顶女儿墙。
   - **Pass 2（墙面肌理与立面配饰）**：若 `isGlass` 为假则绘制错缝砖石哈希色块与左侧隅石（quoins）；右侧阴面自动绘制横向楼层线、落水管与侧窗；底部补齐花岗岩基座。
   - **Pass 3（内透光窗格、阳台、雨棚与招牌）**：玻璃幕墙带或带窗楣/窗台与室内吊灯/桌面剪影的格子窗；可选 `balcony` 铁艺花架阳台；1 层高细节橱窗（室内照明、柜台、商品色点、带黄铜把手的玻璃门）；可选双色扇贝条纹雨棚 `awningCols`；带微型射灯的水平招牌 `sign1`（若传入 `label` 且宽度允许，则调用 `drawMicroText` 居中渲染）。
   - **Pass 4（屋顶结构与街头道具）**：按 `pergola`（木架+串灯+绿植）、`rooftopBillboard`（高架灯箱牌）或默认楼梯间+空调外机三种模式封顶；可选门前双侧迷你花盆 `planters` 及悬挂于铁支架上的垂直霓虹灯箱 `sign2`（支持 `bladeSide: 'right'`）。
3. **其余建筑与市政设施**：
   - [`drawResidentialHouse`](file:///home/antigravity/pixel-city/engine/kits/arch-kit.js#L603-L748)：支持 `style: 'flat' | 'gable' | 'mansard' | 'rooftopLights'`（含屋顶露台串灯或蓄水箱/外机）。
   - [`drawApartmentBlock`](file:///home/antigravity/pixel-city/engine/kits/arch-kit.js#L750-L815)：高密度居住塔楼，支持 `isFront` 调整窗格疏密与中心电梯井暗带。
   - [`drawBridge`](file:///home/antigravity/pixel-city/engine/kits/arch-kit.js#L817-L972)：支持 `'girder'`（梁桥）、`'arch'`（拱肋桥）、`'truss'`（钢桁架门式桥，如盘浦大桥中段）与 `'suspension'`（双塔悬索桥，带抛物线主缆与吊索），含桥墩及水下倒影与桥面路灯。
   - [`drawStreetStall`](file:///home/antigravity/pixel-city/engine/kits/arch-kit.js#L974-L1045)、[`drawBench`](file:///home/antigravity/pixel-city/engine/kits/arch-kit.js#L1047-L1086)、[`drawStreetlampPost`](file:///home/antigravity/pixel-city/engine/kits/arch-kit.js#L1088-L1164)（支持 `'vintage'`、`'stoneLantern'` 石灯笼、`'modern'` 现代悬臂路灯）。

### 1.5 `foliage-kit.js`：多树种绘制与 Y 排序树林散落

[`FoliageKit`](file:///home/antigravity/pixel-city/engine/kits/foliage-kit.js#L33-L551) 提供 8 套独立像素化植被画法与基于 `RegionMask` 的自动集群散布器：

| 方法 | 形态与色彩特性 | 适用场景 | 文件位置 |
| --- | --- | --- | --- |
| `drawConifer` | 4 层锯齿状针叶三角形塔冠（无圆球感），左右明暗分半 | 温带山地针叶林 | [`foliage-kit.js`](file:///home/antigravity/pixel-city/engine/kits/foliage-kit.js#L34-L95) |
| `drawCypress` | 细长柱状 tapering 柏树/白杨，支持传入 `BROADLEAF_VARIANTS` | 山坡点缀、公园竖向构图 | [`foliage-kit.js`](file:///home/antigravity/pixel-city/engine/kits/foliage-kit.js#L97-L146) |
| `drawMapleTree` | Y 形分叉树干 + 3 层非对称平展枫叶枝棚（默认 `mapleRed`） | 秋季红枫景观、庭院主景树 | [`foliage-kit.js`](file:///home/antigravity/pixel-city/engine/kits/foliage-kit.js#L149-L198) |
| `drawGinkgoTree` | 笔直树干 + 火焰/泪滴形羽状树冠（默认 `ginkgoYellow`） | 银杏大道、秋色林带 | [`foliage-kit.js`](file:///home/antigravity/pixel-city/engine/kits/foliage-kit.js#L201-L249) |
| `drawBroadleaf` | 3 块错落阶梯式像素叶冠，支持 6 种内置色板：`green`、`olive`、`autumn`、`mapleRed`、`ginkgoYellow`、`cherry`（`auto` 自动混色） | 通用阔叶林、樱花或秋叶群 | [`foliage-kit.js`](file:///home/antigravity/pixel-city/engine/kits/foliage-kit.js#L251-L325) |
| `drawPine` | 微弯赤褐树干 + 3 层扁平锯齿松针华盖 | 东亚山岭赤松 | [`foliage-kit.js`](file:///home/antigravity/pixel-city/engine/kits/foliage-kit.js#L327-L382) |
| `drawPalm` | 6 节弯曲棕榈干 + 5 条抛物线羽叶 + 树冠椰果 | 热带海岸、滨海大道 | [`foliage-kit.js`](file:///home/antigravity/pixel-city/engine/kits/foliage-kit.js#L384-L467) |
| `drawRoadsideTree` | 可选石质树池（`withPit`）的紧凑圆形像素行道树 | 沿街行道树 | [`foliage-kit.js`](file:///home/antigravity/pixel-city/engine/kits/foliage-kit.js#L469-L500) |
| `scatterCluster` | 区域内确定性随机采样，按 `regionMask.isBlocked` + `guardFn` 过滤，按 `cy` 从后往前排序绘制 | 大面积森林自动填充 | [`foliage-kit.js`](file:///home/antigravity/pixel-city/engine/kits/foliage-kit.js#L502-L550) |

> [!IMPORTANT]
> 阅读源码可见一个关键分派细节：[`FoliageKit.scatterCluster`](file:///home/antigravity/pixel-city/engine/kits/foliage-kit.js#L534-L549) 的 `speciesMix` 仅对 `'conifer'`、`'pine'`、`'palm'`、`'cherry' | 'autumn' | 'olive' | 'green'`、`'roadside'` 做了显式分支，其余字符串会回落到 `drawBroadleaf(..., 'auto')`。因此若需要在树林中混用 `drawMapleTree`、`drawGinkgoTree` 与 `drawCypress` 的专属树冠剪影，应采用类似 [`worlds/seoul/backdrop.js`](file:///home/antigravity/pixel-city/worlds/seoul/backdrop.js#L4736-L4847) 的做法，按 Y 坐标预排树表并分派到对应方法。

---

## 2. `engine/effects-kit.js`：严格 Zero-GC 声明式实时特效引擎

[`EffectsKit`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L425-L1775) 让城市包只需在 `map-config.js` 的 `effects` 字段中声明数据结构，即可驱动 **12 类并发实时动画**，全程严格遵循 **Zero-GC**（渲染帧内零数组创建、零对象新建、零动态 `rgba()`/`hsla()` 拼接）。

### 2.1 Zero-GC 架构与帧管线

```mermaid
sequenceDiagram
    participant Game as "Game.init() (renderer.js)"
    participant EK as "EffectsKit"
    participant Core as "PathUtils / ColorUtils"
    participant R as "Renderer.render() (60 FPS)"

    Note over Game,Core: 世界切换 / 启动阶段（允许一次性分配）
    Game->>EK: prepare(cfg.effects)
    EK->>Core: PathUtils.compile(v.points) 预编译弧长表
    EK->>EK: 预计算 crowdStreams / watercraft 跨度 span
    EK-->>Game: 返回 preparedEffects 快照

    Note over R,EK: 运行期主循环（严格 0 堆分配）
    R->>EK: renderBehind(bctx, elapsed, preparedEffects, cfg, SpriteAtlas)
    EK-->>R: watercraft / fireworks / wordFireworks / trafficLanes / pathVehicles / plane / driftingSprites(behind) / crowdStreams(behind)
    Note over R: EntityPool.sortByY() -> 逐实体绘制（主角/NPC/道具/缆车）
    R->>EK: renderAbove(bctx, elapsed, preparedEffects, cfg, SpriteAtlas, isCustomMap)
    EK-->>R: beacons / mediaFacades / crowdStreams(above) / driftingSprites(above) / flickerLights / weather
```

[`engine/effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L12-L60) 采用五项硬核 Zero-GC 技术保证 60 FPS 零 GC 抖动：
1. **模块级预计算三角表**：启动脚本解析时即用 `Float32Array` 预计算 `COS16/SIN16`、`COS12/SIN12`、`COS8/SIN8`、`COS10/SIN10` 与 `COS20/SIN20`（[`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L21-L60)），烟花绽放与光环计算完全不触发 `Math.cos`/`Math.sin` 之外的新数组分配。
2. **复用单一暂存向量 `_pt`**：模块顶层声明 `const _pt = { x: 0, y: 0 }`（[`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L13)），在 [`renderPathVehicles`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L677-L684) 中传入 `PathUtils.sample(compiled, pathT, _pt)` 原地写入。
3. **预编译路径与跨度缓存**：[`EffectsKit.prepare`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L426-L543) 在世界初始化时调用一次 `PathUtils.compile`，并将 `crowdStreams` 的 `span`、`watercraft` 的 `span` 等提前算好存入扁平对象。
4. **复用静态色板与 `ColorUtils`**：默认外套色、车色、花瓣色、萤火虫色均提升为顶层常量（[`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L16-L19)），闪烁灯效使用 [`ColorUtils.fillRectAlpha`](file:///home/antigravity/pixel-city/engine/core.js#L125-L132)，媒体幕墙霓虹换色直接索引 `ColorUtils.HUE_LUT_64` 与 `HUE_LUT_BRIGHT_64`（[`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1173-L1215)）。
5. **位掩码整数化字模**：公交徽章字母 `B`/`G`/`R`/`Y` 编码为 5 字节位掩码整数数组 [`BUS_BADGE_GLYPHS`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L87-L92)，无需字符串切片。

### 2.2 12 类实时声明式特效能力清单

| 效果键名 (`cfg.effects.*`) | 渲染层级 | 核心配置能力与视觉特征 | 源码位置 |
| --- | --- | --- | --- |
| `trafficLanes` | `behind` | 直线高架/远景车灯流（`ax,ay -> bx,by`, `count`, `speed`, `col`, `w,h`） | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L615-L633) |
| `pathVehicles` | `behind` | 沿多段折线行驶的车辆，支持 4 种内置画法：<br>• `bus`：完整 44×23 或紧凑 32×18 城市公交，支持 CNG 顶仓、`badgeLetter`（`B`/`G`/`R`/`Y`）、`reverse` 调头、以及 `stopWindow: [s0, s1]` + `stopAt` 到站驻留开门亮灯与车顶闪烁警示灯<br>• `shuttle` / `tram`（带受电弓与双车灯）/ `car` | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L107-L423), [`L635-L697`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L635-L697) |
| `crowdStreams` | `behind` 或 `above` | 双向自动巡游行人流（`axis: 'x'|'y'`，`scale: 'mini'|'small'|'medium'`，支持 `staticPoints` 站立人群与自定义外套色） | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L699-L766) |
| `watercraft` | `behind` | 8 种水面与滨水移动体：`yacht`、`duckBoat`（天鹅/鸭子脚踏船含双人乘员与水花）、`kayak`（划桨交替动作）、`paddleboard`（立式桨板）、`windsurf`（风帆冲浪）、`jetSki`（摩托艇尾浪）、`ferry`（夜游观光渡轮）、`cyclist`（滨水骑行者） | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L768-L1095) |
| `flickerLights` | `above`（不受 `isCustomMap` 隐藏） | 双层柔和微闪灯光矩形（`baseAlpha`, `amp`, `speed`, `phase`, 可关闭 `innerCol`） | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1097-L1140) |
| `beacons` | `above` | 塔尖航空障碍闪烁红灯（正弦阈值触发外光晕与核心） | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1142-L1168) |
| `mediaFacades` | `above` | 地标塔身/摩天楼阶梯脉冲灯带、顶部光晕与水面阶梯倒影（由 `HUE_LUT_64` 驱动色彩滚动） | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1170-L1229) |
| `fireworks` | `behind` | 上升金色拖尾火箭 → 16 瓣外环（带 2 级彗尾）+ 12 瓣中环 + 8 瓣内蕊 + 坠落柳絮火星 + 爆心十字闪光 + 水面倒影 | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1231-L1364) |
| `wordFireworks` | `behind` | 基于 `PixelFont` 的空中文字烟花轮播（支持多行、椭圆节日星环、描边+闪烁核心、发射点展开动画） | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1366-L1467) |
| `plane` | `behind` | 高空巡航民航客机（`renderDistantPlane` 内调用公用高细节 [`drawDetailedAirliner`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1476-L1617)，含起落架、防撞频闪、航司涂装线与双发凝结尾迹） | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1476-L1646) |
| `driftingSprites` | `behind` 或 `above` | 对 `atlas.worldSprites[spriteKey]` 执行正弦水平往复与垂直漂浮（如 `seoulDal` 热气球） | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1648-L1663) |
| `weather` | `above`（不受 `isCustomMap` 隐藏） | 全屏确定性粒子天气：`'rain'`（斜向雨丝）、`'snow'`（飘摇雪花）、`'petals'`（翻转樱花/木棉花瓣）、`'mist'`（水平飘雾带）、`'fireflies'`（脉动萤火虫光点） | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1665-L1772) |

> [!NOTE]
> 在 [`EffectsKit.renderAbove`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L581-L613) 中，当用户通过本地上传图片替换地图底图（`isCustomMap === true`）时，引擎会自动跳过绑定固定地标坐标的 `beacons`、`mediaFacades`、`crowdStreams` 与 `driftingSprites`，仅保留泛氛围的 `flickerLights` 与 `weather`，防止位置错位。

---

## 3. 代表性城市世界包对比剖析（`seoul` vs `bang-bao` & `niagara`）

### 3.1 架构范式横向对比

| 维度 | `worlds/seoul/`（高密度都市套件混合型） | `worlds/bang-bao/`（多文件热带海湾有机型） | `worlds/niagara/`（多文件自然奇观分层型） |
| --- | --- | --- | --- |
| **脚本组织** | 单文件 [`backdrop.js`](file:///home/antigravity/pixel-city/worlds/seoul/backdrop.js)（5039 行）+ `map-config.js` / `sprites.js` / `effects.js` | 拆分三 Pass：[`backdrop-pass1.js`](file:///home/antigravity/pixel-city/worlds/bang-bao/backdrop-pass1.js) / [`pass2.js`](file:///home/antigravity/pixel-city/worlds/bang-bao/backdrop-pass2.js) / [`pass3.js`](file:///home/antigravity/pixel-city/worlds/bang-bao/backdrop-pass3.js) | 拆分三 Pass：[`backdrop-pass1.js`](file:///home/antigravity/pixel-city/worlds/niagara/backdrop-pass1.js) / [`pass2.js`](file:///home/antigravity/pixel-city/worlds/niagara/backdrop-pass2.js) / [`pass3.js`](file:///home/antigravity/pixel-city/worlds/niagara/backdrop-pass3.js) |
| **SceneComposer 编排** | `composer.pass(1..3)`（[`backdrop.js`](file:///home/antigravity/pixel-city/worlds/seoul/backdrop.js#L4493-L5037)） | `composer.pass(1..3)`，Pass1/2 挂载于 `CityPasses.bangBaoPass1/2`（[`backdrop-pass3.js`](file:///home/antigravity/pixel-city/worlds/bang-bao/backdrop-pass3.js#L1395-L1409)） | `composer.layer('L0_SKY'|'L5_LANDMARKS'|'L6_FOLIAGE_LIGHTING'|'L7_MICRO_DETAIL', passNum)`（[`backdrop-pass3.js`](file:///home/antigravity/pixel-city/worlds/niagara/backdrop-pass3.js#L1243-L1271)） |
| **可行走区 / 碰撞 / 地标** | 15 个联通 `walkableZones` / 24 个 `colliders` / 15 个 `landmarks` / 76 个 `npcSpawns` / 25 个 `foregroundProps` | 4 个联通木栈道+沙滩区 / 5 个 `colliders` / 12 个 `landmarks` / 50 个 `npcSpawns` / 0 个 `foregroundProps` | 2 个观景长廊区 / 10 个 `colliders` / 12 个 `landmarks` / 28 个 `npcSpawns` / 0 个 `foregroundProps` |
| **绘制套件复用策略** | 深度调用 `SkyWaterKit`、`TerrainKit`、`ArchKit`、`FoliageKit` 与 `RegionMask`，叠加 14 个标志性区域函数 | 几乎全量自定义 PRNG（`makeRng`）有机像素簇+水底礁石珊瑚绘制；招牌复用 `PixelFont` | 几乎全量自定义 `makeRng`、柔边径向雾团（`createRadialGradient` 仅用于离线烘焙）与 `destination-in` 彩虹画布；纪念碑牌匾复用 `PixelFont` |
| **人物与精灵体系** | 复用引擎默认 `SKINS[0..8]`；`sprites.js` 制作 `cableCar`、`seoulDal` 及 18 类 `atlas.props` 遮挡道具 | `extraSkins`（索引 `9..17`）在 `sprites.js` 中重绘修长海岛人物表 `atlas.extraSheet`，外加两艘动态巡航船只精灵 | `extraSkins`（索引 `9..14`）在 `sprites.js` 中重绘写实游客表 `atlas.extraSheet`，外加大小两艘“雾中少女号”游船精灵 |
| **动态特效分工** | 绝大部分交通/行人/鸭子船/烟花/灯效/热气球由 `cfg.effects` 驱动；`effects.js` 仅留 6 项首尔独有动效 | `cfg.effects` 仅配灯塔信标与 3 处微闪灯；`effects.js` 绘制日照水波光、鱼群海龟、巡航船+V 浪、木牌坊与海鸥 | `cfg.effects` 仅配 Skylon 塔信标；`effects.js` 绘制瀑布流光、沸腾雾团、水涡纹、双游船+浪花、彩虹脉动与盘旋海鸥 |

### 3.2 高密度都市案例：`worlds/seoul/` 的协同设计

[`worlds/seoul/`](file:///home/antigravity/pixel-city/worlds/seoul/map-config.js) 展示了如何用“核心配置 + 套件批产 + 区域自绘”高效支撑一座含 10 余个片区的 720p 全景都市：
1. **立体空间与交互闭环（[`map-config.js`](file:///home/antigravity/pixel-city/worlds/seoul/map-config.js#L99-L612)）**：
   - 将南山山顶广场、爱之锁露台、N 首尔塔庭院、烽燧台、缆车站、石阶看台、南山大阶梯、01A/01B 公交站台与汉阳都城步道通过 15 个相邻或微重叠的 `walkableZones` 多边形无缝接通（[`map-config.js`](file:///home/antigravity/pixel-city/worlds/seoul/map-config.js#L99-L211)）。
   - 用 11 个带标签的 `regions`（`water`、`plaza`、`road`、`building`，[`map-config.js`](file:///home/antigravity/pixel-city/worlds/seoul/map-config.js#L658-L715)）自动填充 `RegionMask`，确保 `FoliageKit.scatterCluster` 在 Pass 2 自动铺林时绝不把树种到汉江、素月路或明洞街道上（[`backdrop.js`](file:///home/antigravity/pixel-city/worlds/seoul/backdrop.js#L4691-L4853)）。
   - 76 名 NPC 不仅有自由巡游者与定点拍照闪光者（`cameraFlash: true`），还包含总线站台排队人群（12 人）、阶梯看台坐客（7 人）与街头吉他手（`isBusker: true`）。
2. **3-Pass 协同烘焙（[`backdrop.js`](file:///home/antigravity/pixel-city/worlds/seoul/backdrop.js#L4493-L5037)）**：
   - **Pass 1 (`layout-and-masks`)**：调用 `SkyWaterKit` 绘天空、太阳辉光、云团与汉江水纹路堤；调用 `TerrainKit.drawMountainLayers` 绘北汉山脉，再铺南岸土地、素月路/南山循环路（`TerrainKit.drawRoadPath`）与山顶平台挡土墙剪影。
   - **Pass 2 (`structures-and-foliage`)**：调用 14 个精雕自绘模块（如 [`drawNorthBankLandmarks`](file:///home/antigravity/pixel-city/worlds/seoul/backdrop.js#L283) 内部复用 `ArchKit.drawDistantSkyline` 与 `SkyWaterKit.drawWaterReflection` 画出乐天世界塔、63 大厦与 110+ 座远景塔楼；[`drawMyeongdongStructures`](file:///home/antigravity/pixel-city/worlds/seoul/backdrop.js#L2340) 批量调用 `ArchKit.drawCommercialBuilding` / `drawStreetStall`；[`drawHaebangchonAndHyatt`](file:///home/antigravity/pixel-city/worlds/seoul/backdrop.js#L1795) 混用 `ArchKit.drawResidentialHouse` / `drawApartmentBlock`），随后调用 `TerrainKit.drawParapetStairs`、[`drawFullNSeoulTower`](file:///home/antigravity/pixel-city/worlds/seoul/backdrop.js#L4062) 与多种混合秋色树林。
   - **Pass 3 (`micro-details-and-fixtures`)**：利用 `TerrainKit.drawPavedPlaza` + `onClipped` 在八角亭下嵌入大理石罗盘拼花，围绕精准多边形用 `TerrainKit.drawRailing` 装上爱情锁栏杆，再补充长椅（`ArchKit.drawBench`）、缆车钢索、复古与石灯笼路灯（`ArchKit.drawStreetlampPost`）以及汉江夜市场景。
3. **前后端动态融合（[`sprites.js`](file:///home/antigravity/pixel-city/worlds/seoul/sprites.js) & [`effects.js`](file:///home/antigravity/pixel-city/worlds/seoul/effects.js)）**：
   - `sprites.js` 在 `world.buildSprites` 中预渲染了 18 个可 Y 排序遮挡的高细节地面建筑/设施到 `atlas.props`（八角亭、24H 便利店、咖啡/锁/烘焙精品小店、小吃亭、烽燧台、缆车站蓬、太阳伞桌椅、巴士候车亭等），通过 `cfg.foregroundProps`（[`map-config.js`](file:///home/antigravity/pixel-city/worlds/seoul/map-config.js#L242-L268)）与玩家和 NPC 实现自然的遮挡穿行。
   - `effects.js` 仅需专注首尔专属视觉签名：盘浦彩虹喷泉与舞台 EQ、乐天世界游乐设施（Gyro Drop 自由落体、360° 过山车、海盗船摆动）、借用 [`EffectsKit.drawDetailedAirliner`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1476-L1617) 渲染机场起飞攀升客机、烽燧台摇曳火焰烟雾以及小溪波纹与公园猫咪。

### 3.3 拆分式自然/风貌案例：`worlds/bang-bao/` 与 `worlds/niagara/`

当目标场景以**强透视非正交曲线、有机自然地质或复杂光学气氛**为主时（如水上高脚屋渔村、跨国大瀑布与水雾彩虹），`bang-bao` 与 `niagara` 展示了如何优雅突破都市套件的几何限制：
1. **三段式脚本拆分与 `manifest.js` 串行加载**：[`worlds/manifest.js`](file:///home/antigravity/pixel-city/worlds/manifest.js#L50-L90) 按 `map-config.js -> sprites.js -> backdrop-pass1.js -> backdrop-pass2.js -> backdrop-pass3.js -> effects.js` 顺序挂载，保持单文件可控体量，并在 `backdrop-pass3.js` 统一注册 `SceneComposer.defineBackdrop`。
2. **离线重型渐变与有机像素工艺**：
   - 在 **静态离线 Pass** 中适度利用 `createRadialGradient` / `createLinearGradient` + `fillPixelEllipse` 与本地线性同余 PRNG（`makeRng`）：如 `niagara` Pass 1 用柔和椭圆形径向渐变叠出漩涡海沫与深浅涡流（[`niagara/backdrop-pass1.js`](file:///home/antigravity/pixel-city/worlds/niagara/backdrop-pass1.js#L64-L79)），Pass 2 用 48 个重叠柔边径向雾团塑造升腾水雾柱（[`niagara/backdrop-pass2.js`](file:///home/antigravity/pixel-city/worlds/niagara/backdrop-pass2.js#L55-L78), [`L1233-L1261`](file:///home/antigravity/pixel-city/worlds/niagara/backdrop-pass2.js#L1233-L1261)），Pass 3 用离屏 Canvas + `destination-in` 渐变遮罩生成端点自然消融的七色彩虹（[`niagara/backdrop-pass3.js`](file:///home/antigravity/pixel-city/worlds/niagara/backdrop-pass3.js#L69-L131)）。由于全部只执行一次并烘焙进 `MapBackdrop.canvas`，运行时保持 **0 GC**。
   - **前置遮挡的替代方案**：两者均未使用 `cfg.foregroundProps`，而是将需要让行人从下方穿行的跨街牌坊（如 `bang-bao` 的 `"BANG BAO · KOH CHANG"` 木质牌坊）直接放到 [`bang-bao/effects.js`](file:///home/antigravity/pixel-city/worlds/bang-bao/effects.js#L539-L703) 的 `world.renderAboveEntities` 中绘制，确保所有行人自然走入牌坊阴影之下。
3. **定制 `atlas.extraSheet` 人物与船只**：
   - 当城市风貌与引擎默认较宽的冬季风衣人物（[`SpriteAtlas.SKINS[0..8]`](file:///home/antigravity/pixel-city/engine/world.js#L247-L293)）不协调时，可在 `map-config.js` 中定义 `extraSkins`（索引从 `9` 起算），并在 `sprites.js` 的 `world.buildSprites(atlas, cfg)` 中先清零再替换 `atlas.extraSheet`（见 [`bang-bao/sprites.js`](file:///home/antigravity/pixel-city/worlds/bang-bao/sprites.js#L124-L141) 与 [`niagara/sprites.js`](file:///home/antigravity/pixel-city/worlds/niagara/sprites.js#L186-L203)），即可获得修长 2:1 热带游客或写实比例摄影观光客。
4. **`PixelCity.CityPasses` 命名碰撞警示**：
   - 经全仓排查：[`worlds/bang-bao/backdrop-pass1.js`](file:///home/antigravity/pixel-city/worlds/bang-bao/backdrop-pass1.js#L1200) 将函数命名为 `PixelCity.CityPasses.bangBaoPass1`（[`worlds/preikestolen/backdrop-pass1.js`](file:///home/antigravity/pixel-city/worlds/preikestolen/backdrop-pass1.js#L503) 则使用独立命名空间 `PixelCity.PreikestolenPasses.pass1`）；而 [`worlds/niagara/backdrop-pass1.js`](file:///home/antigravity/pixel-city/worlds/niagara/backdrop-pass1.js#L622) 使用了泛用的 `PixelCity.CityPasses.pass1` / `pass2`。
   - 由于 `PixelCity.CityPasses` 是全局共享对象，若多个拆分式世界包均写入通用的 `CityPasses.pass1/pass2`，后加载的城市包会直接覆盖先加载城市的 Pass 函数，导致切回旧城市重绘时画面错乱！**因此后续开发广州或其他多文件世界包时，必须强制使用带城市前缀的唯一键名（如 `PixelCity.CityPasses.guangzhouPass1` / `guangzhouPass2` 或 `PixelCity.GuangzhouPasses`）。**

### 3.4 必须死守的两大跨城市生命周期铁律

在支持 `#hud-city-select` 随时切换的多城市架构下，[`_activateLoadedWorld`](file:///home/antigravity/pixel-city/engine/renderer.js#L630-L645) 会在切换时执行销毁与重建。所有世界包（尤其是 `sprites.js` 与 `effects.js`）必须严格遵守以下两条生命周期铁律：

```mermaid
sequenceDiagram
    participant UI as "HUD City Selector"
    participant Loader as "PixelCity.switchWorld(nextId)"
    participant Atlas as "SpriteAtlas"
    participant World as "world pack (buildSprites / effects)"

    UI->>Loader: 用户从 City A 切往 City B
    Loader->>Loader: cancelAnimationFrame(Game.rafId)
    Loader->>Atlas: SpriteAtlas.disposeWorld()
    Note right of Atlas: 将 props / worldSprites / extraSheet 宽高置 0 释放显存
    Loader->>Loader: EntityPool.dispose() + activeWorld = B
    Loader->>Atlas: SpriteAtlas.init()
    Atlas->>Atlas: 若 B 有 extraSkins，先 _buildExtraSheet()
    Atlas->>World: 调用 B.buildSprites(atlas, cfg)
    Note right of World: 【铁律一】必须在 buildSprites 内现建并挂载（若覆写 extraSheet 须先归零旧画布）
    Loader->>Loader: MapBackdrop.init() -> Game.loop()
    Note over World: 【铁律二】任何 window 全局事件监听器首行须检查 PixelCity.activeWorld === world
```

1. **铁律一：`SpriteAtlas.disposeWorld()` `0×0` 画布重入安全**
   - 切换城市时，[`SpriteAtlas.disposeWorld()`](file:///home/antigravity/pixel-city/engine/world.js#L311-L323) 会遍历 `props`、`worldSprites` 与 `extraSheet`，显式将每个离屏 `HTMLCanvasElement` 的 `width = 0; height = 0;` 并清空引用字典。
   - **禁止**在模块顶层 IIFE 解析期创建并缓存静态 Canvas 后在 `buildSprites` 里直接复用引用；**必须**在 [`world.buildSprites(atlas, cfg)`](file:///home/antigravity/pixel-city/engine/world.js#L335-L337) 每次被调用时**全新创建并赋值**（参考 [`worlds/bang-bao/sprites.js`](file:///home/antigravity/pixel-city/worlds/bang-bao/sprites.js#L361-L368) 与 [`worlds/niagara/sprites.js`](file:///home/antigravity/pixel-city/worlds/niagara/sprites.js#L660-L666)）。否则当切去其他城市再切回本城市时，`ctx.drawImage` 会引用到已被销毁的 `0×0` 画布而消失甚至报错。
   - 此外，因 [`SpriteAtlas.init()`](file:///home/antigravity/pixel-city/engine/world.js#L331-L337) 会先根据 `cfg.extraSkins` 生成默认 `atlas.extraSheet` 再调用 `world.buildSprites`，若世界包要自定义绘制 `atlas.extraSheet`，应先将先前的 `atlas.extraSheet.width = 0; height = 0` 释放掉，避免孤立画布内存驻留。

2. **铁律二：`PixelCity.activeWorld === world` 事件守卫与禁挂独立 `load`**
   - **禁止挂载 `window.addEventListener('load', ...)`**：因为城市世界包是通过 [`_loadScript`](file:///home/antigravity/pixel-city/engine/renderer.js#L611-L628) 在页面 `load` 之后按需动态加载的，独立 `load` 回调永远不会触发（`qa-city.py` 已将其列为静态阻塞报错）。
   - **全局事件守卫与防重绑定**：若某城市（如 [`worlds/napoli/effects.js`](file:///home/antigravity/pixel-city/worlds/napoli/effects.js#L795-L841)）在 `effects.js` 中注册了 `window` 级 `keydown` 快捷键或 DOM 按钮事件，必须使用一次性绑定旗标（防止切回时重复监听），并在回调函数第一行写明 **`if (PixelCity.activeWorld !== world) return;`**（[`napoli/effects.js`](file:///home/antigravity/pixel-city/worlds/napoli/effects.js#L814-L815)），以免在切换至其他城市后仍劫持按键状态。

---

## 4. 无头确定性 QA 与多媒体录制流水线（`tools/*.py`）

Pixel City 内置了一套完全基于 Playwright 无头 Chromium 与 `ffmpeg` 的自动化检验与展示媒体生成工具链，位于 `tools/` 目录：

```mermaid
flowchart LR
    S0["Stage 0（可选）\nqa-city.py {city} --ref {img} --prep-only\n输出 ref_1280x720.png + 80px ref_grid.png"]
    QA1["1. 语法与静态卫生审计\nnode --check + Zero-GC/生命周期正则"]
    QA2["2. 无头浏览器与几何契约\nLocalStaticServer + Playwright\nwalkableZones / colliders / landmarks"]
    QA3["3. 确定性帧步进与视觉产出\nwindow.__stepFrame(1/30)\nfull.png + 4x quad_*.png + t0/t3/t6 运动 delta"]
    QA4["4. 多城市切换压力回归\n#hud-city-select 5次正常+4次80ms极速切换"]
    CAP["capture-media.py {city}\n3s预热 -> PNG / 240帧 12fps GIF / 750帧 30fps MP4"]

    S0 --> QA1 --> QA2 --> QA3 --> QA4 --> CAP
```

### 4.1 `tools/_city_runner.py`：确定性步进器与底层支撑

[`tools/_city_runner.py`](file:///home/antigravity/pixel-city/tools/_city_runner.py#L1-L158) 为上层脚本提供统一浏览器与确定性驱动底座：
- **[`validate_city_slug`](file:///home/antigravity/pixel-city/tools/_city_runner.py#L19-L27)** & **[`LocalStaticServer`](file:///home/antigravity/pixel-city/tools/_city_runner.py#L35-L59)**：校验小写 slug 并启动绑定 `127.0.0.1:0` 随机端口的多线程本地 HTTP 服务。
- **[`open_city_page`](file:///home/antigravity/pixel-city/tools/_city_runner.py#L76-L106)**：绑定 `pageerror`、`console`（`error` 级别）与 `response`（`HTTP >= 400`）监听，加载 `/?city=<city_slug>` 并等待 `PixelCity.activeWorld.id === city_slug` 且 `Renderer.bufferCanvas` 就绪。
- **[`install_deterministic_stepper(page, fps=30, warmup_frames=90)`](file:///home/antigravity/pixel-city/tools/_city_runner.py#L109-L137)**：
  - 关键原理：**先调用 `cancelAnimationFrame(Game.rafId)` 暂停真实浏览器时钟驱动**，排除无头机器 CPU 波动导致的帧率抖动。
  - 在页面全局注入 `window.__stepFrame(stepDt)`，每步按精确固定步长 `1/fps` 依次驱动：`Game.elapsed += d` → `EntityPool.updateAll(d, Game.elapsed)` → `Camera.follow(...)` → `DialogueSystem.update(d)` → `Game._findNearbyLandmark()` → `Game._syncHUD()` → `Renderer.render(...)`，并预跑 `warmupFrames`。
- **[`step_and_capture_png`](file:///home/antigravity/pixel-city/tools/_city_runner.py#L140-L152)**：步进指定帧数后直接导出 `PixelCity.Renderer.bufferCanvas.toDataURL('image/png')` 的原生 `1280×720` 像素无损快照（不受浏览器窗口缩放影响）。

### 4.2 `tools/qa-city.py`：五重自动化质量门禁与参考图对比

[`tools/qa-city.py`](file:///home/antigravity/pixel-city/tools/qa-city.py#L1-L475) 涵盖开发前坐标校准到上线前全量验收的完整闭环：

1. **参考图预处理（`--ref <img_path> --prep-only`）**（[`qa-city.py`](file:///home/antigravity/pixel-city/tools/qa-city.py#L166-L190)）：即使 `worlds/<city>/` 尚未创建，也可先用 Lanczos 裁剪缩放为 `ref_1280x720.png` 并叠加每 80px 带坐标标签的校准网格 `ref_grid.png`。
2. **JS 语法校验**（[`run_syntax_checks`](file:///home/antigravity/pixel-city/tools/qa-city.py#L47-L55)）：对 `worlds/manifest.js` 与 `worlds/<city>/*.js` 批量运行 `node --check`。
3. **静态 Zero-GC 与生命周期审计**（[`run_static_hygiene_audit`](file:///home/antigravity/pixel-city/tools/qa-city.py#L58-L85)）：
   - 对 `effects.js` 检查是否出现动态拼接的 `rgba(` / `hsla(` 字符串（直接失败）、是否存在独立 `window.addEventListener('load', ...)`（直接失败）、是否存在未包含 `activeWorld` 守卫的键盘监听（告警）。
   - 对单文件 `backdrop.js` 检查 `createLinearGradient` / `createRadialGradient` / `shadowBlur` 并给出艺术风格警告。
   > [!IMPORTANT]
   > 注意 [`run_static_hygiene_audit`](file:///home/antigravity/pixel-city/tools/qa-city.py#L77-L83) 目前仅读取 `world_dir / "backdrop.js"`，若采用拆分式 `backdrop-pass1..3.js`，工具不会自动扫描 Pass 文件内的渐变调用；因此在拆分架构下仍需人工自查，绝不可在 `effects.js` 中使用渐变或动态分配。
4. **运行期几何与可达性校验**（[`run_browser_qa`](file:///home/antigravity/pixel-city/tools/qa-city.py#L249-L319)）：
   - 核对是否已在 `worlds/manifest.js` 注册、画布严格 `1280×720`。
   - 校验 `CollisionSystem.isPointWalkable(cfg.spawn.x, cfg.spawn.y)` 为 `true`。
   - 逐一校验所有 `landmarks`：中心点可走，或在 `radius - 4` 圆周 16 个采样点中至少有 1 点可走；否则报 `Unreachable landmarks` 失败。
   - 检查所有 `npcSpawns`（以 `8×6` 脚部 AABB）是否与 `colliders` 重叠并打印警告。
5. **视觉采样、活态运动检测与定量参照对比**（[`qa-city.py`](file:///home/antigravity/pixel-city/tools/qa-city.py#L193-L234), [`L321-L340`](file:///home/antigravity/pixel-city/tools/qa-city.py#L321-L340)）：
   - 经 60 帧预热后在 `t=0s`、`t=3s`（+90 帧）、`t=6s`（+90 帧）抓取 `motion_t0/t3/t6.png`，并生成 2× 最近邻放大的四象限审图（`quad_nw.png`、`quad_ne.png`、`quad_sw.png`、`quad_se.png`）。
   - 计算 `t0→t3` 与 `t3→t6` 的 RGB 均值差异 `motion_delta`，若均低于 `0.02` 则警告场景疑似静止。
   - 若传入 `--ref`，额外产出 `compare_ref_vs_render.png`、`diff_heatmap.png`、`quad_ref_*.png` 并输出 `layout_sim`（160×90 结构相似度）、`rgb_corr`（Pearson RGB 相关性）、`pixel_sim` 与 `MAE`。
6. **多城市切换生命周期压力回归**（[`qa-city.py`](file:///home/antigravity/pixel-city/tools/qa-city.py#L345-L366)）：在另一可用城市与目标城市之间通过 `#hud-city-select` 执行 5 次正常切换（间隔 `0.35s`）+ 4 次快速连续切换（间隔 `0.08s`），确保 `SpriteAtlas.disposeWorld()` 与脚本缓存重入期间 **0 运行时错误、0 HTTP 失败**。

### 4.3 `tools/capture-media.py`：官媒高清 PNG / GIF / MP4 生产

[`tools/capture-media.py`](file:///home/antigravity/pixel-city/tools/capture-media.py#L45-L176) 依赖 `ffmpeg`（已验证安装）与确定性步进器，向 `assets/<city_slug>/` 输出全套标准化展示媒体（先行 3s = 90 帧 `30fps` 预热）：

| 产物文件 (`assets/<city>/`) | 参数规格 | 编码与管线细节 | 源码位置 |
| --- | --- | --- | --- |
| `pixel-city-<city>.png` | `1280×720` 无损 PNG | 取确定性序列代表帧直接写入 | [`capture-media.py`](file:///home/antigravity/pixel-city/tools/capture-media.py#L106-L123) |
| `pixel-city-<city>.gif` | `1280×720` · `12fps` · `20s`（240 帧） | 逐帧写入临时目录后调用 `ffmpeg` 两步编码：`palettegen=stats_mode=diff` → `paletteuse=dither=bayer:bayer_scale=3:diff_mode=rectangle` | [`capture-media.py`](file:///home/antigravity/pixel-city/tools/capture-media.py#L45-L71), [`L110-L124`](file:///home/antigravity/pixel-city/tools/capture-media.py#L110-L124) |
| `pixel-city-<city>-25s.mp4` | `1280×720` · `30fps` · `25s`（750 帧） | 通过 `image2pipe` 实时管道输入 `ffmpeg`，`libx264` High Profile、`yuv420p`、`-crf 16`、`-preset medium`、`-movflags +faststart`、无音轨 `-an` | [`capture-media.py`](file:///home/antigravity/pixel-city/tools/capture-media.py#L125-L165) |

---

## 5. 面向广州（`guangzhou`）世界包的架构落地建议

结合上述套件特性与双范式实践经验，建议广州世界包采用以下标准工程结构：

| 模块 | 推荐方案与关键约束 |
| --- | --- |
| **文件组织** | 在 [`worlds/manifest.js`](file:///home/antigravity/pixel-city/worlds/manifest.js) 中注册 `id: 'guangzhou'`；若背景体量较大（珠江两岸 + 广州塔 + 猎德大桥/海心沙 + 骑楼老街/天河CBD），采用 `map-config.js` -> `sprites.js` -> `backdrop-pass1.js` -> `backdrop-pass2.js` -> `backdrop-pass3.js` -> `effects.js` 拆分形式 |
| **Pass 命名规范** | 严禁使用通用 `CityPasses.pass1/pass2`，统一使用 **`PixelCity.CityPasses.guangzhouPass1`** / **`guangzhouPass2`**，并在 `backdrop-pass3.js` 中注册 `SceneComposer.defineBackdrop('guangzhou', ...)` |
| **Kit 与自绘配合** | • 天空/珠江面/远景天际线/天河商厦/老西关骑楼/海珠桥/江畔道路与广场栏杆优先复用 `SkyWaterKit`、`TerrainKit`、`ArchKit`、`PixelFont` 与 `RegionMask` 自动森林避让<br>• 广州塔（小蛮腰斜交网格腰身与彩虹灯饰）、骑楼满洲窗细节、大剧院或花城广场地标采用独立定制函数（仅在静态 Pass 内允许一次性软光晕）<br>• 若使用木棉/榕树/枫/银杏混合林，注意 `FoliageKit.scatterCluster` 不直接调度 `maple/ginkgo/cypress`，需对特定树种做 Y 排序手动分发 |
| **实时动画与 Zero-GC** | • 珠江游船、有轨电车/公交、沿岸行人流、广州塔 LED 幕墙（`mediaFacades`）与塔顶信标（`beacons`）、江风木棉/微光等全部声明至 `cfg.effects` 交由 `EffectsKit` 驱动<br>• `effects.js` 仅编写广州专属交互/招牌特效（如珠江游船灯影、骑楼灯光），**零动态 `rgba()`、零每帧对象/数组创建**；若绑定快捷键须加 `if (PixelCity.activeWorld !== world) return;` |
| **Sprite 重入安全** | 一切 `props`、`worldSprites` 及可选自定义 `extraSheet`（若覆写前先释放旧画布）必须在 `world.buildSprites(atlas, cfg)` 内现建并挂回 `atlas`，并在上线前通过完整 `python3 tools/qa-city.py guangzhou`（含多城市切换压测）与 `capture-media.py` 验收 |
