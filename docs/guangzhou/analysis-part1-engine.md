# Pixel City 架构与核心引擎深度拆解（Part 1：核心引擎篇）

> 本文档对应广州（`guangzhou`）城市世界包开发的前置技术拆解，聚焦 **共享引擎层（`index.html`、`engine/*.js`、`engine/style.css`）** 的系统边界、Zero-GC 内存模型、离线全景烘焙管线、实体深度排序与多城市热切换生命周期。生成套件（`engine/kits/`、`engine/effects-kit.js`）、世界包实例与 QA 流水线请参阅同目录 `analysis-part2-kits-and-worlds.md`。

---

## 1. 总体系统架构与职责边界

### 1.1 城市无关引擎与按需懒加载城市包

`Pixel City` 采用严格的**两层隔离设计**：所有通用运行时、几何绘制、字体/建筑/地形/植被生成套件、特效引擎以及 HUD 壳层全部收敛于城市无关的 `engine/` 与 [`index.html`](file:///home/antigravity/pixel-city/index.html) 中；各城市独有的地图配置、自定义精灵、多 Pass 静态全景与 signature 动态特效则封装在 [`worlds/manifest.js`](file:///home/antigravity/pixel-city/worlds/manifest.js) 索引下的 `worlds/<city>/` 目录中，并在启动或切换时按需注入 `<script>` 标签加载。

```mermaid
flowchart LR
    subgraph Shell["共享壳层与引擎 (City-Agnostic)"]
        HTML["index.html\n(HUD 壳层与脚本入口)"]
        CSS["engine/style.css\n(720p 16-bit 设计令牌)"]
        CORE["engine/core.js\n(PixelCity / Math / Color / Path / Sound / Input)"]
        DRAW["engine/draw-utils.js\n(像素几何与抖动原语)"]
        COMP["engine/composer.js\n(SceneComposer & RegionMask)"]
        KITS["engine/kits/* + effects-kit.js\n(5 大绘制套件与特效引擎)"]
        WORLD["engine/world.js\n(Collision / Camera / Dialogue / SpriteAtlas)"]
        ENT["engine/entities.js\n(EntityFactory / Traits / EntityPool)"]
        REND["engine/renderer.js\n(MapBackdrop / Renderer / Game / Lazy Loader)"]
    end

    subgraph Catalog["轻量目录"]
        MAN["worlds/manifest.js\n(城市 ID / 名称 / 脚本清单)"]
    end

    subgraph Pack["按需懒加载城市世界包 (worlds/city_slug/)"]
        CFG["map-config.js\n(theme / palette / regions / walkableZones / colliders / landmarks / npcSpawns / effects)"]
        SPR["sprites.js\n(world.buildSprites / createEntities)"]
        BDP["backdrop.js 或 backdrop-pass1..3.js\n(SceneComposer.defineBackdrop)"]
        EFF["effects.js\n(renderBehindEntities / renderAboveEntities)"]
    end

    HTML --> CSS
    HTML --> CORE --> DRAW --> COMP --> KITS --> WORLD --> ENT --> REND
    HTML --> MAN
    REND -. "PixelCity.switchWorld(id)\n按需串行注入 script 标签" .-> Pack
    MAN --> REND
    CFG --> SPR --> BDP --> EFF
```

[`index.html`](file:///home/antigravity/pixel-city/index.html#L113-L127) 按严格的依赖拓扑同步加载共享引擎与轻量城市目录（`worlds/manifest.js`），使首屏加载开销保持 $O(1)$：

| 加载阶段 | 文件路径 | 核心产出与依赖前提 |
| --- | --- | --- |
| 1. 样式与外壳 | [`index.html`](file:///home/antigravity/pixel-city/index.html#L14-L109), [`engine/style.css`](file:///home/antigravity/pixel-city/engine/style.css#L1-L509) | 建立固定 720p 16:9 视口、`#top-hud-bar`、`#game-canvas`、`#dialogue-box` 与移动端触控层 |
| 2. 基础核心层 | [`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L1-L451), [`engine/draw-utils.js`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L1-L134) | 初始化 `window.PixelCity` 命名空间、向量池、色彩 LUT、路径插值、Web Audio、输入管理与像素绘制原语 |
| 3. 合成编排层 | [`engine/composer.js`](file:///home/antigravity/pixel-city/engine/composer.js#L1-L263) | 提供 `RegionMask` 空间排除注册表与 `SceneComposer`（Layer × Pass）管线 |
| 4. 套件与特效层 | `engine/kits/*.js`, `engine/effects-kit.js` | 注册 5 套程序化像素生成套件及声明式 Zero-GC 特效运行器 |
| 5. 世界与实体层 | [`engine/world.js`](file:///home/antigravity/pixel-city/engine/world.js#L1-L532), [`engine/entities.js`](file:///home/antigravity/pixel-city/engine/entities.js#L1-L516) | 建立碰撞系统、摄像机、打字机对话盒、`SpriteAtlas` 图集打包器、实体工厂与 `EntityPool` |
| 6. 渲染与引导层 | [`engine/renderer.js`](file:///home/antigravity/pixel-city/engine/renderer.js#L1-L728) | 驱动 `MapBackdrop` 缓存、60 FPS `Game.loop`、隔离的 `?dev=1` 调试面板与 `window.load` 启动入口 |
| 7. 世界目录层 | [`worlds/manifest.js`](file:///home/antigravity/pixel-city/worlds/manifest.js#L12-L91) | 调用 [`PixelCity.registerManifest`](file:///home/antigravity/pixel-city/engine/core.js#L17-L35) 登记各城市的元数据与脚本队列 |

> [!NOTE]
> 在 [`engine/renderer.js`](file:///home/antigravity/pixel-city/engine/renderer.js#L391) 中仍保留了 `document.getElementById('hud-zone-name')` 与 [`_syncHUD()`](file:///home/antigravity/pixel-city/engine/renderer.js#L563-L570)（在 `this.elZone` 存在时仅当区域字符串变化才更新 DOM），但当前 [`index.html`](file:///home/antigravity/pixel-city/index.html#L19-L64) 的极简顶栏已移除区域徽章以保持纯用户探索视角（[`engine/style.css`](file:///home/antigravity/pixel-city/engine/style.css#L209-L230) 仍保留 `.zone-panel` 样式），`_syncHUD()` 的空值保护确保不会报错。

### 1.2 16-Bit 像素 UI 规范、720p 视口与多城市主题覆盖

[`index.html`](file:///home/antigravity/pixel-city/index.html#L17-L110) 与 [`engine/style.css`](file:///home/antigravity/pixel-city/engine/style.css#L7-L509) 共同确立了硬朗的 16-bit 复古美学约束：

1. **三栏外部顶栏（`#top-hud-bar`）**：
   - 采用 `grid-template-columns: 1fr auto 1fr`（[`engine/style.css`](file:///home/antigravity/pixel-city/engine/style.css#L78-L87)）。
   - **左栏（`.hud-top-left`）**：城市下拉选择器 `#hud-city-select`（[`index.html`](file:///home/antigravity/pixel-city/index.html#L20-L25)），由 [`_syncCitySelector()`](file:///home/antigravity/pixel-city/engine/renderer.js#L515-L537) 自动格式化为大写的 `CITY, COUNTRY`（单城市时自动禁用下拉并隐藏三角箭头 `.is-single`）。
   - **中栏（`.hud-title`）**：零外部字体依赖的 `54×8` 像素内联 SVG 标题（放大 4.5 倍至 `243×36`，`shape-rendering="crispEdges"` + `image-rendering: pixelated`，9 种颜色分层 path，[`index.html`](file:///home/antigravity/pixel-city/index.html#L27-L58)）。
   - **右栏（`.hud-top-right`）**：`GUIDE`（切换底部按键提示 `#hud-hints`）与 `HIDE` / `SHOW`（向 `#game-shell` 切换 `.ui-hidden` 隐藏所有 `.hud-hideable` 元素，进入纯净画作模式，[`engine/style.css`](file:///home/antigravity/pixel-city/engine/style.css#L494-L508)）。
2. **严格 720p（`1280×720`）1:1 像素视口**：
   - `:root` 定义 `--screen-max-w: 1280px`、`--screen-max-h: 720px` 与自适应宽度 `--screen-fit-w: min(1280px, calc(100vw - 16px), calc((100vh - 60px) * 1.777778))`（[`engine/style.css`](file:///home/antigravity/pixel-city/engine/style.css#L19-L21)）。
   - `.viewport-frame` 锁定 `aspect-ratio: 16 / 9`，外框采用双层硬边框（`border: 2px solid var(--ui-border-inner); outline: 2px solid var(--ui-border-outer)`，[`engine/style.css`](file:///home/antigravity/pixel-city/engine/style.css#L105-L116)）。
   - `#game-canvas` 启用全浏览器前缀的 `image-rendering: pixelated / crisp-edges`（[`engine/style.css`](file:///home/antigravity/pixel-city/engine/style.css#L119-L128)），防止浏览器缩放插值模糊。
3. **零圆角、零模糊与阶梯动画**：
   - 全局通配符 `*` 强制 `border-radius: 0 !important; box-shadow: none !important; text-shadow: none !important;`（[`engine/style.css`](file:///home/antigravity/pixel-city/engine/style.css#L24-L31)）。
   - 按钮悬停过渡使用离散 `steps(2)`（`0.08s steps(2)`，[`engine/style.css`](file:///home/antigravity/pixel-city/engine/style.css#L263)），对话盒指示箭头使用 `@keyframes pixel-blink`（`0.65s steps(2, start) infinite`，[`engine/style.css`](file:///home/antigravity/pixel-city/engine/style.css#L386-L395)）。
4. **自适应触控与多城市 CSS Custom Properties 主题覆盖**：
   - 在 `@media (hover: none) and (pointer: coarse), (max-width: 720px)` 下自动隐藏键盘提示 `.hud-bottom-left`，显示左下方向键 `.dpad` 与右下 `RUN` / `ACT` 按钮（`.touch-controls`），并将 `#dialogue-box` 上抬至 `bottom: 114px` 避免遮挡操作区（[`engine/style.css`](file:///home/antigravity/pixel-city/engine/style.css#L457-L467)）。
   - 默认暖暮色令牌（`--bg-void: #14100d`、`--ui-bg: #211914`、`--ui-border-inner: #b89364`、`--ui-accent: #df9a57` 等，[`engine/style.css`](file:///home/antigravity/pixel-city/engine/style.css#L7-L18)）可在每个城市 `worldPack.theme` 中按需覆写；切换城市时，[`applyWorldTheme(theme)`](file:///home/antigravity/pixel-city/engine/renderer.js#L591-L605) 会先通过 `_appliedThemeKeys` 清除上一城市注入的 CSS 属性，再写入新城市属性，确保主题状态零污染。

---

## 2. `engine/core.js` 与 `engine/draw-utils.js`：Zero-GC 基础设施与像素原语

### 2.1 IIFE 模块化与单全局命名空间

所有引擎文件均包裹在 `(function (global) { 'use strict'; ... })(window);` IIFE 闭包中，仅暴露唯一全局对象 `window.PixelCity`（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L5-L15)）：
- `PixelCity.Worlds`：使用 `Object.create(null)` 创建的纯净字典，避免原型链污染。
- `PixelCity.registerWorld(id, worldPack)`：将城市世界包挂载至 `PixelCity.Worlds[id]`。
- `PixelCity.registerManifest(entries)`：向 `PixelCity.Manifest` 幂等写入或覆写目录条目（按 `entry.id` 去重）。

### 2.2 `MathUtils`：向量池与确定性几何/哈希函数

[`MathUtils`](file:///home/antigravity/pixel-city/engine/core.js#L37-L80) 为 60 FPS 主循环提供零堆分配的数学支撑：
- **静态暂存向量与矩形池**：预分配 `_vecA`、`_vecB`、`_vecC`（`{ x: 0, y: 0 }`）与 `_box`（`{ x: 0, y: 0, w: 0, h: 0 }`），在输入向量计算（[`InputManager.getMoveVector`](file:///home/antigravity/pixel-city/engine/core.js#L422-L438)）与路径采样（[`PathUtils.sample`](file:///home/antigravity/pixel-city/engine/core.js#L159-L202)）中直接就地覆写字段返回，避免每帧产生临时对象。
- **核心算法**：
  - `pointInPolygon(px, py, poly)`（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L57-L69)）：射线奇偶交叉法判定点是否在多边形内，分母使用 `(yj - yi) || 0.0001` 防止水平边除零。
  - `aabbOverlap(ax, ay, aw, ah, bx, by, bw, bh)`（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L71-L73)）：开区间轴对齐包围盒碰撞检测。
  - `hash2D(x, y)`（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L75-L79)）：基于 `Math.imul` 与位移异或雪崩的纯整数 2D 确定性伪随机哈希，输出 `[0, 1]` 浮点数，用于离线绘制中的可控纹理抖动与星点散布（保证跨刷新画面 100% 一致）。

### 2.3 `ColorUtils`：色相 LUT 与零动态字符串透明度混合

在 Canvas 2D 高频循环中拼接 `'rgba(r,g,b,' + alpha.toFixed(2) + ')'` 或 `'hsla(...)'` 会产生大量短生命周期字符串，引发频繁 GC 卡顿。[`ColorUtils`](file:///home/antigravity/pixel-city/engine/core.js#L87-L136) 从根源上消除动态颜色字符串：
- **`hslToHex(h, s, l)` 与 `buildHueLUT(steps, sat, light)`**：在初始化阶段将 HSL 色相环量化预编译为固定 `#rrggbb` 十六进制字符串数组。模块启动时即预生成两张 64 级色相表：
  - `ColorUtils.HUE_LUT_64`（饱和度 82%、亮度 72%，[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L135)）
  - `ColorUtils.HUE_LUT_BRIGHT_64`（饱和度 92%、亮度 82%，[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L136)）
  运行时仅需整数按位掩码 `lut[idx & 63]` 即可实现霓虹/媒体幕墙/烟花色相循环。
- **`fillRectAlpha(ctx, x, y, w, h, hex, alpha)`**（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L125-L132)）：直接复用静态 Hex 颜色并通过暂存并恢复 `ctx.globalAlpha` 绘制半透明矩形，实现真正的零字符串拼接。

### 2.4 `PathUtils`：弧长重参数化编译与 Zero-GC 二分采样

[`PathUtils`](file:///home/antigravity/pixel-city/engine/core.js#L138-L232) 为车辆、船只、缆车与行人流提供匀速折线插值：
- **启动期预编译 `compile(pts)`**：计算每段长度 `segLens[i]`、累计弧长前缀和 `cumLens[i]` 以及总长度 `totalLen`。
- **运行时采样 `sample(compiled, t, outVec)`**（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L159-L202)）：
  - 将归一化进度 `t ∈ [0, 1]` 映射为目标弧长 `target = ct * compiled.totalLen`。
  - 在有序数组 `cumLens` 上执行二分查找（`(lo + hi) >> 1`），以 $O(\log N)$ 定位当前线段，再线性插值并直接写入调用方传入的 `outVec`（或默认 `MathUtils._vecC`），全程 **0 分配**。
- **等段采样 `sampleBySegment(compiled, t, outVec)`**（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L204-L231)）：忽略段长差异，直接按 `t * (n - 1)` 均分折线段索引，适合定点数均匀分布的轨迹。

### 2.5 `InputManager` 与 `SoundEngine`

1. **`InputManager`**（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L289-L443)）：
   - **键盘与防粘滞**：`keydown` 屏蔽方向键与空格默认页面滚动，利用 `!this.keys[code]` 实现单次按下边沿触发（`Space`/`KeyE` 交互、`H` 隐藏 UI，以及 `?dev=1` 下才会绑定生效的 `D`/`1`/`2`/`3`/`0`/`R`/`[`/`]`）；`window.blur` 自动清空所有按键状态防止切屏粘滞。
   - **触控 D-Pad 映射**：在 `init()` 中遍历 `.dpad-btn` 的 `data-dir`，将 `pointerdown`/`up`/`leave`/`cancel` 直接映射写入 `keys.ArrowUp/Down/Left/Right`；`#touch-sprint` 映射至 `ShiftLeft`；`#touch-interact` 直接触发 `onInteract()`，使触屏与键鼠共用一套移动状态机。
   - **等距感移动向量 `getMoveVector(outVec)`**（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L422-L438)）：对角线输入先乘 `0.70710678`（$1/\sqrt{2}$），再对垂直分量额外乘以 `0.78` 的俯视透视压缩系数，使斜向行走视觉速度与 2.5D 地表透视比例协调，并将结果写入 `outVec`。
   - **世界坐标拾取 `_updateMouseCoords`**（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L413-L420)）：通过 `Camera.x + normX * Camera.viewW` 将屏幕鼠标映射为整像素地图坐标。
2. **`SoundEngine`**（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L234-L287)）：
   - **手势解锁**：在首次 `keydown`、`click` 或触控 `pointerdown` 时调用 `SoundEngine.unlock()` 延迟创建并恢复 `AudioContext`。
   - **零闭包时间轴调度 `playToneAt(freq, dur, type, vol, delaySec)`**（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L257-L274)）：直接使用 Web Audio 原生时钟 `start = ctx.currentTime + (delaySec || 0)` 调度 `OscillatorNode` 与 `GainNode`（指数包络衰减至 `0.0001`），无需 `setTimeout` 闭包即可编排 `interact()` 双音阶提示音（523.25Hz → +0.055s 659.25Hz），另有打字机 `blip()`、界面 `click()` 与脚步 `step()` 合成音效。

### 2.6 `DrawUtils`：像素对齐几何体与 Bayer 风格有序抖动

[`engine/draw-utils.js`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L10-L130) 封装了避免抗锯齿模糊、严格贴合像素网格的底层绘图方法：

| API | 核心实现逻辑 | 典型用途 |
| --- | --- | --- |
| [`fillPoly`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L11-L18) / [`clipPoly`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L92-L102) | 基于 `[x, y]` 顶点数组填充或执行带 `save()/restore()` 的多边形裁剪区绘制 | 不规则广场地面、河流多边形内水纹裁剪 |
| [`fillPixelDisc`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L39-L49) / [`fillPixelEllipse`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L51-L60) | 以 `dy += 2` 扫描线步进，按 $\sqrt{r^2 - dy^2}$ 计算水平跨度并用 `fillRect(..., span * 2, 2)` 绘制 2px 粗颗粒像素圆/椭圆 | 树冠团簇、大型像素轮廓、日晕基底 |
| [`fillPixelDisc1px`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L62-L74) | 以 `dy += 1`、1px 高矩形扫描绘制精细圆盘 | 路灯光晕、微缩灯笼与高亮中心 |
| [`drawDitherSeam`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L76-L90) | 以 `y += 2, x += 4` 步进，计算垂直占比 `density = (y - y0) / h`，当满足 `(((x >> 2) + (y >> 1)) & 1) === 0`（2×4 错位棋盘格奇偶掩码）或 `density > thresh`（默认 `0.62`）时填充 `2×2` 像素块 | 道路与草地接缝、山体与水面交界、天空色带渐变过渡 |
| [`drawMountainRidge`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L118-L129) | 三重谐波叠加（`sin(x*freq)` + `0.45*cos(x*freq*1.8)` + `0.18*sin(x*freq*3.1)`），按 2px 竖条从山脊线向下填充至 `bottomY` | 远景层叠山峦轮廓 |

---

## 3. `engine/composer.js`：3-Pass / 8-Layer 离线烘焙管线与 `RegionMask`

### 3.1 `RegionMask`：多边形与矩形空间排除表

在大型全景城市绘制中，程序化散布算法（如随机树林、灌木、地面杂草或岩石碎屑）必须避开水域、主干道、桥梁、广场和核心建筑占位。[`RegionMask.create()`](file:///home/antigravity/pixel-city/engine/composer.js#L21-L110) 提供了轻量级空间索引：
- **空间注册**：
  - `addPoly(tag, polygon)`（[`engine/composer.js`](file:///home/antigravity/pixel-city/engine/composer.js#L31-L55)）：注册任意多边形时自动预先扫描算出 AABB 极值（`minX`, `minY`, `maxX`, `maxY`）。
  - `addRect(tag, x, y, w, h)`（[`engine/composer.js`](file:///home/antigravity/pixel-city/engine/composer.js#L57-L72)）：直接注册轴对齐矩形。
- **两级裁剪查询 `_hitRegion`**（[`engine/composer.js`](file:///home/antigravity/pixel-city/engine/composer.js#L11-L19)）：先以 AABB 边界做 $O(1)$ 宽相位剔除（Broad-phase），命中后再对多边形执行 `MathUtils.pointInPolygon`。
- **语义过滤**：`hasTagAt(x, y, tag)` 与 `isBlocked(x, y, tags)` 支持传空（命中任意区域即阻挡）、单标签字符串（如 `'water'`）或标签数组（如 `['water', 'road', 'plaza', 'landmark']`）。同时在 [`SceneComposer.execute`](file:///home/antigravity/pixel-city/engine/composer.js#L152-L170) 启动时会**自动导入** `cfg.regions` 中声明的所有静态区域。

### 3.2 `SceneComposer`：Layer × Pass 静态全景烘焙管线

[`SceneComposer`](file:///home/antigravity/pixel-city/engine/composer.js#L113-L258) 将复杂城市背景解耦为“**阶段（Pass）× 深度图层（Layer）× 注册顺序（Order）**”的二维正交编排模型，并在城市初始化时一次性离线绘制到 [`MapBackdrop.canvas`](file:///home/antigravity/pixel-city/engine/renderer.js#L20-L87) 中。

```mermaid
flowchart TD
    CFG["cfg.regions & world._backdropSetups"] --> INIT["SceneComposer.execute(world, ctx, opts)"]
    INIT --> MASK["清空并重构 RegionMask\n(自动注册 cfg.regions 多边形/矩形)"]
    INIT --> COLLECT["执行所有 setupFn(composer, cfg, kits)\n收集 pass / layer 步骤列表"]
    COLLECT --> FILTER{"opts.maxPass > 0 ?\n(?dev=1 数字键 1/2/3 调试)"}
    FILTER -- 是 --> SUB["过滤 steps[i].pass <= maxPass"]
    FILTER -- 否 --> ALL["保留全部 Pass 步骤"]
    SUB --> SORT
    ALL --> SORT["确定性三键排序\n1. pass 升序 -> 2. layer 升序 -> 3. order 升序"]
    SORT --> EXEC["逐 step 复位\nimageSmoothingEnabled=false, globalAlpha=1\n执行 step.fn(ctx, mask, cfg, kits)"]
    EXEC --> OUT["输出烘焙完的静态全景 Canvas\n并缓存 world._lastRegionMask 供调试可视"]
```

#### 8 个标准深度语义图层（`SceneComposer.LAYERS`）

定义于 [`engine/composer.js`](file:///home/antigravity/pixel-city/engine/composer.js#L114-L123)，各层预留间隔为 10，便于城市包插入自定义中间子层（如 `L3_DISTRICTS + 5`）：

| 层常量 | 数值 | 语义职责 | 典型 Pass 归属 |
| --- | --- | --- | --- |
| `L0_SKY` | `0` | 天空色带、日落/夜景辉光、星辰、像素云层 | Pass 1 |
| `L1_HORIZON` | `10` | 远景山脉轮廓、远景天际线剪影、雾气带 | Pass 1 |
| `L2_WATER_TERRAIN` | `20` | 海湾/江河/湖泊底色、倒影、岸壁、台地与陡崖 | Pass 1 |
| `L3_DISTRICTS` | `30` | 中景与近景城市建筑群、街区块、社区屋顶 | Pass 2 |
| `L4_ROADS_PLAZAS` | `40` | 等距或透视广场地砖、阶梯、道路、斑马线、跨水大桥与护栏 | Pass 2 |
| `L5_LANDMARKS` | `50` | 城市核心地标建筑、古建宫门、观景塔、标志性摩天楼 | Pass 2 |
| `L6_FOLIAGE_LIGHTING` | `60` | 受 `RegionMask` 约束散落的 7 种植被群、路灯柱与环境光晕 | Pass 3 |
| `L7_MICRO_DETAIL` | `70` | 3×5 微型像素招牌、摊位、长椅、围栏、路面井盖与斑驳纹理 | Pass 3 |

#### 多文件 `defineBackdrop` 与 `maxPass` 开发期检视

- **多文件支持**：[`SceneComposer.defineBackdrop(worldId, setupFn)`](file:///home/antigravity/pixel-city/engine/composer.js#L125-L144) 会将 `setupFn` 推入数组 `world._backdropSetups`（去重后按加载顺序保留），因此广州世界包既可以采用单文件 `backdrop.js`，也可以按 `backdrop-pass1.js`、`backdrop-pass2.js`、`backdrop-pass3.js` 拆分大文件，所有步骤在 `execute()` 时都会汇聚并按 `(pass, layer, order)` 统一重排。
- **Pass 隔离与热重载预览**：在 `?dev=1` 模式下，按键盘 `1`、`2`、`3`、`0`（或 URL 参数 `?maxPass=1`）会触发 [`InputManager.onDevPassKey`](file:///home/antigravity/pixel-city/engine/renderer.js#L469-L474)，更新 `Game.devMaxPass` 并即时重绘 `MapBackdrop.renderProceduralMap(maxPass)`，方便逐 Pass 核查山体遮挡、建筑布局与植被细节而无需刷新页面。

---

## 4. `engine/world.js`、`engine/entities.js` 与 `engine/renderer.js`：运行时系统与城市热切换

### 4.1 `SpriteAtlas`：单表图集打包与 `0×0` 显式内存释放

[`SpriteAtlas`](file:///home/antigravity/pixel-city/engine/world.js#L237-L525) 采用高度紧凑的离屏 Canvas 图集策略来控制浏览器光栅内存上限：

1. **永久复用的全局基础图集 `baseSheet`（`256×240`）**（[`engine/world.js`](file:///home/antigravity/pixel-city/engine/world.js#L340-L352)）：
   - **第 0～8 行（`sy = s * 24`，共 `216px` 高）**：将 9 套内置角色外观（0 号主角 + 1～8 号多风格游客/行人皮肤）按 **4 方向（`down`, `up`, `left`, `right`）× 4 帧（`STEP_SEQ = [0, 1, 0, 2]`）** 打包，每帧 `16×24`（`4 × 4 × 16 = 256px` 宽）。
   - **第 9 行（`sy = 216`，共 `24px` 高）**：打包共享半透明椭圆形脚底阴影（`0, 216, 14×6`）与两帧弹跳 `'!'` 交互气泡（`16, 216, 14×17` 与 `32, 216, 14×17`）。
   - `baseSheet` 在首次启动时生成一次，跨城市切换全程常驻复用，不重复分配。
2. **城市扩展皮肤表 `extraSheet`（`256 × extraSkins.length * 24`）**（[`engine/world.js`](file:///home/antigravity/pixel-city/engine/world.js#L354-L361)）：
   - 当城市 `cfg.extraSkins` 配置了本地特色服饰（如地方工装、校服、传统服饰等）时，仅追加分配 **1 张** 辅助图集，角色索引 `>= 9` 时自动路由至 `extraSheet`（[`drawCharacter`](file:///home/antigravity/pixel-city/engine/world.js#L479-L506)）。
3. **显式内存释放 `disposeWorld()` 与重入安全**（[`engine/world.js`](file:///home/antigravity/pixel-city/engine/world.js#L304-L338)）：
   - 每次切换城市前，`_activateLoadedWorld` 调用 `SpriteAtlas.disposeWorld()`，遍历 `this.props`、`this.worldSprites` 以及 `this.extraSheet`，对所有城市级离屏 `<canvas>` 执行 `c.width = 0; c.height = 0;`（[`_disposeCanvas`](file:///home/antigravity/pixel-city/engine/world.js#L304-L309)），迫使浏览器立刻释放 GPU/光栅表面缓冲区，随后清空字典并置空 `extraSheet`。
   - **重入安全契约**：当切回曾经访问过的城市时，`SpriteAtlas.init()` 会重新调用 `activeWorld.buildSprites(this, cfg)`。因此城市包内若有模块级缓存 Canvas（例如自定义路灯、船只、塔楼缓存），在每次 `buildSprites` 中必须重新创建或检查 `canvas.width > 0 && canvas.height > 0`，否则 `drawImage` 会因已被置零而抛出 `InvalidStateError`。

### 4.2 `CollisionSystem`、`Camera` 与 `DialogueSystem`

- **`CollisionSystem`**（[`engine/world.js`](file:///home/antigravity/pixel-city/engine/world.js#L15-L75)）：
  - `isPointWalkable(x, y)`：依次校验三层约束——① 地图内边距（`x ∈ [10, width-10]`，`y ∈ [14, height-6]`）；② 至少位于 `cfg.walkableZones` 某一多边形内部（`pointInPolygon`）；③ 角色脚底 `8×6` 碰撞盒（`[x - 4, y - 3, 8, 6]`）不与任何 `cfg.colliders` 矩形相交。
  - `moveWithSlide(entity, dx, dy)`：优先尝试对角线全步长 `(nx, ny)`；若受阻，则分别降级测试纯水平 `(nx, y)` 与纯垂直 `(x, ny)` 滑动，确保玩家与 NPC 贴墙移动时不卡死。
- **`Camera`**（[`engine/world.js`](file:///home/antigravity/pixel-city/engine/world.js#L77-L132)）：
  - 根据 `cfg.zoomLevels` 与 `cfg.defaultZoomIndex` 计算裁剪视口尺寸 `viewW = cfg.width / zoom`、`viewH = cfg.height / zoom`。
  - `follow(tx, ty, dt)` 使用帧率无关指数平滑阻尼 `factor = 1 - Math.exp(-8.5 * dt)` 追踪玩家，并由 `_clamp()` 限制在 `[0, width - viewW]` 与 `[0, height - viewH]` 内。
- **`DialogueSystem`**（[`engine/world.js`](file:///home/antigravity/pixel-city/engine/world.js#L134-L232)）：
  - 以 `charsPerSec = 48` 驱动打字机逐字展开，每 3 字符播放一次 `SoundEngine.blip()`；点击对话窗或按 `Space`/`E` 时若当前页未打完则立即补全整页，已打完则翻至下一页或关闭。对话开启期间（`DialogueSystem.active === true`），玩家停止移动响应并复位至站立帧（[`engine/entities.js`](file:///home/antigravity/pixel-city/engine/entities.js#L135-L139)）。

### 4.3 `EntityFactory`、可插拔 `Trait`、透视缩放与 Zero-GC `EntityPool`

[`engine/entities.js`](file:///home/antigravity/pixel-city/engine/entities.js#L1-L516) 统一管理场景中的动态角色与载具：

1. **Y 轴透视深度缩放 `perspective`**（[`EntityFactory.getPerspectiveScale(y)`](file:///home/antigravity/pixel-city/engine/entities.js#L35-L47)）：
   - 当城市配置 `cfg.perspective = { minY, maxY, minScale, maxScale }` 时，引擎根据实体足部坐标 `y` 在 `[minY, maxY]` 区间内的归一化深度 $t = \text{clamp}(\frac{y - \text{minY}}{\text{maxY} - \text{minY}}, 0, 1)$，线性插值计算缩放系数 $s = \text{lerp}(\text{minScale}, \text{maxScale}, t)$（未配置时恒返回 `1`）。
   - 该缩放系数**同时作用于视觉与物理**：不仅等比例缩放影子、人物精灵、Trait 附件与 `'!'` 气泡坐标，还等比例缩放玩家与 NPC 的移动速度（[`createPlayer`](file:///home/antigravity/pixel-city/engine/entities.js#L143-L144)、[`createNPC`](file:///home/antigravity/pixel-city/engine/entities.js#L212-L213)），使远景行人步速与近景比例严丝合缝。
2. **可插拔 NPC 特性注册表（`Trait` Registry）**（[`engine/entities.js`](file:///home/antigravity/pixel-city/engine/entities.js#L30-L72), [`#L341-L425`](file:///home/antigravity/pixel-city/engine/entities.js#L341-L425)）：
   - 支持城市通过 `EntityFactory.registerTrait(name, { init, update, render })` 扩展行为，并在 `npcSpawns` 中通过 `traits: [...]`（或兼容字段 `cameraFlash` / `isBusker`）挂载。引擎内置 3 种通用 Trait：
     - **`photographer`**：随机冷却 `2.5~6.5s`，待机帧（`animFrame === 0`）触发持续 `0.16s` 的十字星闪光灯效（随朝向偏移 `±10 * scale`）。
     - **`busker`**：胸前绘制像素木吉他，并在头顶周期性升起正弦摆动的黄色音符。
     - **`umbrella`**：根据 `ent.umbrellaColor` 或按肤色/坐标取模选用 6 套 `UMBRELLA_PALETTE` 配色，绘制随步行帧上下起伏（`bob`）的阶梯像素伞盖与伞柄。
3. **内置实体与自定义实体扩展**：
   - `createNPC`：沿 `waypoints` 循环巡逻，遇阻（`!moved`）自动跳过当前路点并等待 `0.8s` 防止卡死。
   - `createCableCar`：以余弦缓动 `0.5 - 0.5 * cos(phase * 2π)` 往返两点，并动态更新 `yBase = y + 34` 参与前后遮挡排序。
   - `createFerry` / `createBird`：分别负责带尾流的水面渡轮与跨天际环绕飞鸟（鸟群在渲染管线中被置于实体排序之前）。
   - `activeWorld.createEntities(EntityFactory, cfg)`：城市包可注入任意带 `yBase`、`update(dt, elapsed)`、`render(ctx)` 接口的自定义实体（如珠江游船、有轨电车、缆车或静态前景遮挡件）。
4. **`EntityPool` 与 Zero-GC 原地插入排序**：
   - [`EntityPool.sortByY()`](file:///home/antigravity/pixel-city/engine/entities.js#L499-L510) 对 `ySortList` 按 `yBase` 升序执行**原地插入排序（In-place Insertion Sort）**实现画家算法（Painter's Algorithm）。由于相邻两帧间绝大部分实体 `yBase` 顺序几乎不变，插入排序接近 $O(N)$ 最优复杂度，且不创建任何排序比较器闭包或中间数组，严守 Zero-GC 铁律。

### 4.4 `Renderer.render` 双缓冲 60 FPS 主循环

[`Renderer`](file:///home/antigravity/pixel-city/engine/renderer.js#L89-L314) 与 [`Game`](file:///home/antigravity/pixel-city/engine/renderer.js#L342-L589) 驱动全静态零分配渲染循环：

- **双缓冲与整型钳位**：所有逐像素合成先绘制到全图尺寸的单例 `bufferCanvas`（`alpha: false`，禁用平滑），最后通过 `dctx.drawImage(bufferCanvas, Math.round(Camera.x), Math.round(Camera.y), Math.round(Camera.viewW), Math.round(Camera.viewH), 0, 0, displayCanvas.width, displayCanvas.height)` 整数裁剪映射至 `1280×720` 显示画布。
- **单帧时间步长与闭环复用**：[`Game.loop(now)`](file:///home/antigravity/pixel-city/engine/renderer.js#L572-L588) 将 `dt` 钳位在 `[0.001, 0.05]` 秒区间防止后台切屏导致的物理穿模；`requestAnimationFrame` 直接复用预先绑定的 `this._boundLoop`，避免每帧创建箭头函数。

单帧渲染管线顺序（[`Renderer.render`](file:///home/antigravity/pixel-city/engine/renderer.js#L138-L211)）如下：
1. **底层静态全景**：`bctx.drawImage(MapBackdrop.canvas, 0, 0)`（整图 1 次 Blit）。
2. **背景动态层**（非自定义底图时）：`EntityPool.ferries` → `EffectsKit.renderBehind(...)` → `activeWorld.renderBehindEntities(...)`；随后绘制 `EntityPool.birds`。
3. **Y 轴排序实体层**：`EntityPool.sortByY()` 后依次绘制 `EntityPool.ySortList`（涵盖玩家、NPC、前景道具、缆车及城市自定义实体）。
4. **前景大气特效层**：`EffectsKit.renderAbove(...)` → `activeWorld.renderAboveEntities(...)`，强制恢复 `bctx.globalAlpha = 1`。
5. **交互提示层**：若存在 `nearbyLandmark` 且未打开对话盒，则在主角头顶按 `3.5 Hz` 闪烁绘制 `'!'` 气泡（`SpriteAtlas.drawBubble`）。
6. **隔离开发检视层（仅 `?dev=1`）**：叠加参考图透明度对比（`devRefImage`）与 `_renderDebugOverlay`（100px 坐标标尺、青色 `RegionMask`、绿色 `walkableZones`、红色 `colliders`、黄色 `landmarks` 半径、白色主角点与青色鼠标十字准星）。
7. **摄像机裁剪上屏**：从 `bufferCanvas` 缩放至 `displayCanvas`。

### 4.5 令牌防护的 `PixelCity.switchWorld` 懒加载与生命周期

[`engine/renderer.js`](file:///home/antigravity/pixel-city/engine/renderer.js#L607-L726) 实现了抗并发竞态的城市加载与切换机制：

```mermaid
sequenceDiagram
    participant U as 用户 / URL(?city=)
    participant SW as PixelCity.switchWorld(id)
    participant LW as PixelCity.loadWorld(id)
    participant DOM as document script 标签
    participant ACT as _activateLoadedWorld(pack)
    participant GAME as SpriteAtlas / EntityPool / Game

    U->>SW: 请求切换至目标城市 worldId
    SW->>SW: token = ++_switchToken (递增全局切换令牌)
    SW->>LW: loadWorld(worldId)
    alt 已加载至 PixelCity.Worlds
        LW-->>SW: Promise.resolve(pack)
    else 正在加载 (_loadingWorlds[id])
        LW-->>SW: 复用进行中的 Promise
    else 首次加载 (查 worlds/manifest.js)
        loop 按 scripts 顺序串行加载
            LW->>DOM: _loadScript(src) [async=false]
            DOM-->>LW: onload (缓存至 _loadedScripts)
        end
        LW-->>SW: 返回已注册的 pack
    end

    SW->>SW: 竞态检查: token === _switchToken ?
    alt 已被后续更快切换覆盖 (token !== _switchToken)
        SW-->>U: 静默丢弃过期激活，直接返回
    else 为最新切换请求
        SW->>ACT: _activateLoadedWorld(pack)
        ACT->>GAME: cancelAnimationFrame(Game.rafId)
        ACT->>GAME: SpriteAtlas.disposeWorld() [canvas 置 0x0]
        ACT->>GAME: EntityPool.dispose() & _preparedEffects = null
        ACT->>ACT: PixelCity.activeWorld = pack
        ACT->>ACT: applyWorldTheme(pack.theme) & 更新 document.title
        ACT->>GAME: Game.init() (重建图集/烘焙全景/创建实体/准备特效/启动 RAF)
    end
```

- **串行有序加载**：[`_loadScript(src)`](file:///home/antigravity/pixel-city/engine/renderer.js#L611-L628) 缓存脚本 Promise 并设置 `script.async = false`，确保 `map-config.js` → `sprites.js` → `backdrop*.js` → `effects.js` 严格按序求值；加载失败时自动清理 `_loadedScripts[src]` 以允许重试。
- **并发防重入**：`_loadingWorlds[worldId]` 对同一城市的重复请求进行 Promise 去重。
- **单调令牌防竞态**：[`PixelCity.switchWorld`](file:///home/antigravity/pixel-city/engine/renderer.js#L698-L704) 在异步加载前后比对闭包捕获的局部 `token` 与模块全局 `_switchToken`；若用户在慢速网络下快速连续切换 `A → B → C`，即使 `A` 或 `B` 后到达，也会因令牌过期被安全抛弃，绝不发生画面闪回或内存泄漏。

---

## 5. 基线 QA 环境与验证结果

在当前环境完成仓库克隆、`ffmpeg` 安装及广州目录脚手架创建（`worlds/guangzhou/`、`docs/guangzhou/`）后，于仓库根目录执行了 `seoul` 基线自动化 QA：

```bash
python3 tools/qa-city.py seoul --skip-switch --out /tmp/seoul-baseline-qa
```

- **执行状态**：退出码 `0`（`PASSED: All automated syntax, geometry, visual-motion, and switch-lifecycle checks passed.`）。
- **几何与实体统计**：`Geometry: 1280x720 | walkableZones=15 | colliders=24 | landmarks=15 | npcs=76 | spawnOK=True`。
- **确定性动态帧差**：`Live Motion Delta: t0->t3=4.7758 | t3->t6=4.5586`（Playwright + Canvas 确定性步进工作正常）。
- **输出产物**：已生成 `/tmp/seoul-baseline-qa/{full.png, quad_nw.png, quad_ne.png, quad_sw.png, quad_se.png, motion_t0.png, motion_t3.png, motion_t6.png}`。
- **已知非阻塞告警**：`[WARN] NPC spawns overlapping colliders (3): npc#4 (616,524), npc#17 (918,428), npc#45 (822,432)`（后续构建广州 `map-config.js` 时应避免 NPC 出生点落入碰撞框）。
