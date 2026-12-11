# Pixel City 源码深度拆解与广州版（Guangzhou Edition）架构全书

> 本文档为 **Pixel City** 仓库源码深度解析与 **广州版（`guangzhou`）世界包** 完整工程交付手册，分为三大部分：
> - **第一部分**：共享核心引擎层（[`index.html`](file:///home/antigravity/pixel-city/index.html)、[`engine/style.css`](file:///home/antigravity/pixel-city/engine/style.css)、`engine/*.js`）架构、Zero-GC 内存模型与多城市热切换生命周期。
> - **第二部分**：五大程序化像素绘制套件（`engine/kits/*.js`）、声明式特效引擎（[`engine/effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js)）、典型世界包范式对比（`seoul` vs `bang-bao` & `niagara`）与无头 QA 录制管线（`tools/*.py`）。
> - **第三部分**：**Pixel City 广州版（Guangzhou Edition）** 12 街区空间矩阵、15 处地标坐标与可步行连通拓扑、自定义精灵与 Zero-GC 珠江特效实现，以及 3 轮 QA 与 6 轴验收性能数据全表。

---

## 目录

1. [第一部分：Pixel City 核心引擎架构深度拆解](#第一部分pixel-city-核心引擎架构深度拆解)
2. [第二部分：五大通用像素绘制套件、世界包范式与无头 QA 流水线](#第二部分五大通用像素绘制套件世界包范式与无头-qa-流水线)
3. [第三部分：Pixel City 广州版（Guangzhou Edition）架构设计与实现拆解](#第三部分pixel-city-广州版guangzhou-edition架构设计与实现拆解)

---

# 第一部分：Pixel City 核心引擎架构深度拆解

> 对应共享引擎层（`index.html`、`engine/*.js`、`engine/style.css`）的系统边界、Zero-GC 内存模型、离线全景烘焙管线、实体深度排序与多城市热切换生命周期。

## 1.1 总体系统架构与职责边界

### 1.1.1 城市无关引擎与按需懒加载城市包

`Pixel City` 采用严格的**两层隔离设计**：所有通用运行时、几何绘制、字体/建筑/地形/植被生成套件、特效引擎以及 HUD 壳层全部收敛于城市无关的 `engine/` 与 [`index.html`](file:///home/antigravity/pixel-city/index.html) 中；各城市独有的地图配置、自定义精灵、多 Pass 静态全景与标志性动态特效则封装在 [`worlds/manifest.js`](file:///home/antigravity/pixel-city/worlds/manifest.js) 索引下的 `worlds/<city>/` 目录中，并在启动或切换时按需注入 `<script>` 标签加载。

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
| 4. 套件与特效层 | `engine/kits/*.js`, [`engine/effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js) | 注册 5 套程序化像素生成套件及声明式 Zero-GC 特效运行器 |
| 5. 世界与实体层 | [`engine/world.js`](file:///home/antigravity/pixel-city/engine/world.js#L1-L532), [`engine/entities.js`](file:///home/antigravity/pixel-city/engine/entities.js#L1-L516) | 建立碰撞系统、摄像机、打字机对话盒、`SpriteAtlas` 图集打包器、实体工厂与 `EntityPool` |
| 6. 渲染与引导层 | [`engine/renderer.js`](file:///home/antigravity/pixel-city/engine/renderer.js#L1-L728) | 驱动 `MapBackdrop` 缓存、60 FPS `Game.loop`、隔离的 `?dev=1` 调试面板与 `window.load` 启动入口 |
| 7. 世界目录层 | [`worlds/manifest.js`](file:///home/antigravity/pixel-city/worlds/manifest.js#L12-L105) | 调用 [`PixelCity.registerManifest`](file:///home/antigravity/pixel-city/engine/core.js#L17-L35) 登记各城市的元数据与脚本队列 |

> [!NOTE]
> 在 [`engine/renderer.js`](file:///home/antigravity/pixel-city/engine/renderer.js#L391) 中仍保留了 `document.getElementById('hud-zone-name')` 与 [`_syncHUD()`](file:///home/antigravity/pixel-city/engine/renderer.js#L563-L570)（在 `this.elZone` 存在时仅当区域字符串变化才更新 DOM），而当前 [`index.html`](file:///home/antigravity/pixel-city/index.html#L19-L64) 的极简顶栏已移除区域徽章以保持纯用户探索视角（[`engine/style.css`](file:///home/antigravity/pixel-city/engine/style.css#L209-L230) 仍保留 `.zone-panel` 样式），`_syncHUD()` 的空值保护确保不会报错。

### 1.1.2 16-Bit 像素 UI 规范、720p 视口与多城市主题覆盖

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

## 1.2 `engine/core.js` 与 `engine/draw-utils.js`：Zero-GC 基础设施与像素原语

### 1.2.1 IIFE 模块化与单全局命名空间

所有引擎文件均包裹在 `(function (global) { 'use strict'; ... })(window);` IIFE 闭包中，仅暴露唯一全局对象 `window.PixelCity`（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L5-L15)）：
- `PixelCity.Worlds`：使用 `Object.create(null)` 创建的纯净字典，避免原型链污染。
- `PixelCity.registerWorld(id, worldPack)`：将城市世界包挂载至 `PixelCity.Worlds[id]`。
- `PixelCity.registerManifest(entries)`：向 `PixelCity.Manifest` 幂等写入或覆写目录条目（按 `entry.id` 去重）。

### 1.2.2 `MathUtils`：向量池与确定性几何/哈希函数

[`MathUtils`](file:///home/antigravity/pixel-city/engine/core.js#L37-L80) 为 60 FPS 主循环提供零堆分配的数学支撑：
- **静态暂存向量与矩形池**：预分配 `_vecA`、`_vecB`、`_vecC`（`{ x: 0, y: 0 }`）与 `_box`（`{ x: 0, y: 0, w: 0, h: 0 }`），在输入向量计算（[`InputManager.getMoveVector`](file:///home/antigravity/pixel-city/engine/core.js#L422-L438)）与路径采样（[`PathUtils.sample`](file:///home/antigravity/pixel-city/engine/core.js#L159-L202)）中直接就地覆写字段返回，避免每帧产生临时对象。
- **核心算法**：
  - `pointInPolygon(px, py, poly)`（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L57-L69)）：射线奇偶交叉法判定点是否在多边形内，分母使用 `(yj - yi) || 0.0001` 防止水平边除零。
  - `aabbOverlap(ax, ay, aw, ah, bx, by, bw, bh)`（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L71-L73)）：开区间轴对齐包围盒碰撞检测。
  - `hash2D(x, y)`（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L75-L79)）：基于 `Math.imul` 与位移异或雪崩的纯整数 2D 确定性伪随机哈希，输出 `[0, 1]` 浮点数，用于离线绘制中的可控纹理抖动与星点散布（保证跨刷新画面 100% 一致）。

### 1.2.3 `ColorUtils`：色相 LUT 与零动态字符串透明度混合

在 Canvas 2D 高频循环中拼接 `'rgba(r,g,b,' + alpha.toFixed(2) + ')'` 或 `'hsla(...)'` 会产生大量短生命周期字符串，引发频繁 GC 卡顿。[`ColorUtils`](file:///home/antigravity/pixel-city/engine/core.js#L87-L136) 从根源上消除动态颜色字符串：
- **`hslToHex(h, s, l)` 与 `buildHueLUT(steps, sat, light)`**：在初始化阶段将 HSL 色相环量化预编译为固定 `#rrggbb` 十六进制字符串数组。模块启动时即预生成两张 64 级色相表：
  - `ColorUtils.HUE_LUT_64`（饱和度 82%、亮度 72%，[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L135)）
  - `ColorUtils.HUE_LUT_BRIGHT_64`（饱和度 92%、亮度 82%，[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L136)）
  运行时仅需整数按位掩码 `lut[idx & 63]` 即可实现霓虹/媒体幕墙/烟花色相循环。
- **`fillRectAlpha(ctx, x, y, w, h, hex, alpha)`**（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L125-L132)）：直接复用静态 Hex 颜色并通过暂存并恢复 `ctx.globalAlpha` 绘制半透明矩形，实现真正的零字符串拼接。

### 1.2.4 `PathUtils`：弧长重参数化编译与 Zero-GC 二分采样

[`PathUtils`](file:///home/antigravity/pixel-city/engine/core.js#L138-L232) 为车辆、船只、缆车与行人流提供匀速折线插值：
- **启动期预编译 `compile(pts)`**：计算每段长度 `segLens[i]`、累计弧长前缀和 `cumLens[i]` 以及总长度 `totalLen`。
- **运行时采样 `sample(compiled, t, outVec)`**（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L159-L202)）：
  - 将归一化进度 `t ∈ [0, 1]` 映射为目标弧长 `target = ct * compiled.totalLen`。
  - 在有序数组 `cumLens` 上执行二分查找（`(lo + hi) >> 1`），以 $O(\log N)$ 定位当前线段，再线性插值并直接写入调用方传入的 `outVec`（或默认 `MathUtils._vecC`），全程 **0 分配**。
- **等段采样 `sampleBySegment(compiled, t, outVec)`**（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L204-L231)）：忽略段长差异，直接按 `t * (n - 1)` 均分折线段索引，适合定点数均匀分布的轨迹。

### 1.2.5 `InputManager` 与 `SoundEngine`

1. **`InputManager`**（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L289-L443)）：
   - **键盘与防粘滞**：`keydown` 屏蔽方向键与空格默认页面滚动，利用 `!this.keys[code]` 实现单次按下边沿触发（`Space`/`KeyE` 交互、`H` 隐藏 UI，以及 `?dev=1` 下才会绑定生效的 `D`/`1`/`2`/`3`/`0`/`R`/`[`/`]`）；`window.blur` 自动清空所有按键状态防止切屏粘滞。
   - **触控 D-Pad 映射**：在 `init()` 中遍历 `.dpad-btn` 的 `data-dir`，将 `pointerdown`/`up`/`leave`/`cancel` 直接映射写入 `keys.ArrowUp/Down/Left/Right`；`#touch-sprint` 映射至 `ShiftLeft`；`#touch-interact` 直接触发 `onInteract()`，使触屏与键鼠共用一套移动状态机。
   - **等距感移动向量 `getMoveVector(outVec)`**（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L422-L438)）：对角线输入先乘 `0.70710678`（$1/\sqrt{2}$），再对垂直分量额外乘以 `0.78` 的俯视透视压缩系数，使斜向行走视觉速度与 2.5D 地表透视比例协调，并将结果写入 `outVec`。
   - **世界坐标拾取 `_updateMouseCoords`**（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L413-L420)）：通过 `Camera.x + normX * Camera.viewW` 将屏幕鼠标映射为整像素地图坐标。
2. **`SoundEngine`**（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L234-L287)）：
   - **手势解锁**：在首次 `keydown`、`click` 或触控 `pointerdown` 时调用 `SoundEngine.unlock()` 延迟创建并恢复 `AudioContext`。
   - **零闭包时间轴调度 `playToneAt(freq, dur, type, vol, delaySec)`**（[`engine/core.js`](file:///home/antigravity/pixel-city/engine/core.js#L257-L274)）：直接使用 Web Audio 原生时钟 `start = ctx.currentTime + (delaySec || 0)` 调度 `OscillatorNode` 与 `GainNode`（指数包络衰减至 `0.0001`），无需 `setTimeout` 闭包即可编排 `interact()` 双音阶提示音（523.25Hz → +0.055s 659.25Hz），另有打字机 `blip()`、界面 `click()` 与脚步 `step()` 合成音效。

### 1.2.6 `DrawUtils`：像素对齐几何体与 Bayer 风格有序抖动

[`engine/draw-utils.js`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L10-L130) 封装了避免抗锯齿模糊、严格贴合像素网格的底层绘图方法：

| API | 核心实现逻辑 | 典型用途 |
| --- | --- | --- |
| [`fillPoly`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L11-L18) / [`clipPoly`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L92-L102) | 基于 `[x, y]` 顶点数组填充或执行带 `save()/restore()` 的多边形裁剪区绘制 | 不规则广场地面、河流多边形内水纹裁剪 |
| [`fillPixelDisc`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L39-L49) / [`fillPixelEllipse`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L51-L60) | 以 `dy += 2` 扫描线步进，按 $\sqrt{r^2 - dy^2}$ 计算水平跨度并用 `fillRect(..., span * 2, 2)` 绘制 2px 粗颗粒像素圆/椭圆 | 树冠团簇、大型像素轮廓、日晕基底 |
| [`fillPixelDisc1px`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L62-L74) | 以 `dy += 1`、1px 高矩形扫描绘制精细圆盘 | 路灯光晕、微缩灯笼与高亮中心 |
| [`drawDitherSeam`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L76-L90) | 以 `y += 2, x += 4` 步进，计算垂直占比 `density = (y - y0) / h`，当满足 `(((x >> 2) + (y >> 1)) & 1) === 0`（2×4 错位棋盘格奇偶掩码）或 `density > thresh`（默认 `0.62`）时填充 `2×2` 像素块 | 道路与草地接缝、山体与水面交界、天空色带渐变过渡 |
| [`drawMountainRidge`](file:///home/antigravity/pixel-city/engine/draw-utils.js#L118-L129) | 三重谐波叠加（`sin(x*freq)` + `0.45*cos(x*freq*1.8)` + `0.18*sin(x*freq*3.1)`），按 2px 竖条从山脊线向下填充至 `bottomY` | 远景层叠山峦轮廓 |

---

## 1.3 `engine/composer.js`：3-Pass / 8-Layer 离线烘焙管线与 `RegionMask`

### 1.3.1 `RegionMask`：多边形与矩形空间排除表

在大型全景城市绘制中，程序化散布算法（如随机树林、灌木、地面杂草或岩石碎屑）必须避开水域、主干道、桥梁、广场和核心建筑占位。[`RegionMask.create()`](file:///home/antigravity/pixel-city/engine/composer.js#L21-L110) 提供了轻量级空间索引：
- **空间注册**：
  - `addPoly(tag, polygon)`（[`engine/composer.js`](file:///home/antigravity/pixel-city/engine/composer.js#L31-L55)）：注册任意多边形时自动预先扫描算出 AABB 极值（`minX`, `minY`, `maxX`, `maxY`）。
  - `addRect(tag, x, y, w, h)`（[`engine/composer.js`](file:///home/antigravity/pixel-city/engine/composer.js#L57-L72)）：直接注册轴对齐矩形。
- **两级裁剪查询 `_hitRegion`**（[`engine/composer.js`](file:///home/antigravity/pixel-city/engine/composer.js#L11-L19)）：先以 AABB 边界做 $O(1)$ 宽相位剔除（Broad-phase），命中后再对多边形执行 `MathUtils.pointInPolygon`。
- **语义过滤**：`hasTagAt(x, y, tag)` 与 `isBlocked(x, y, tags)` 支持传空（命中任意区域即阻挡）、单标签字符串（如 `'water'`）或标签数组（如 `['water', 'road', 'plaza', 'landmark']`）。同时在 [`SceneComposer.execute`](file:///home/antigravity/pixel-city/engine/composer.js#L152-L170) 启动时会**自动导入** `cfg.regions` 中声明的所有静态区域。

### 1.3.2 `SceneComposer`：Layer × Pass 静态全景烘焙管线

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

8 个标准深度语义图层（[`SceneComposer.LAYERS`](file:///home/antigravity/pixel-city/engine/composer.js#L114-L123)）预留间隔为 10，便于城市包插入自定义中间子层（如 `L3_DISTRICTS + 5`）：

| 层常量 | 数值 | 语义职责 | 典型 Pass 归属 |
| --- | --- | --- | --- |
| `L0_SKY` | `0` | 天空色带、日落/夜景辉光、星辰、像素云层 | Pass 1 |
| `L1_HORIZON` | `10` | 远景山脉轮廓、远景天际线剪影、雾气带 | Pass 1 |
| `L2_WATER_TERRAIN` | `20` | 海湾/江河/湖泊底色、倒影、岸壁、台地与陡崖 | Pass 1 |
| `L3_DISTRICTS` | `30` | 中景与近景城市建筑群、街区块、社区屋顶 | Pass 2 |
| `L4_ROADS_PLAZAS` | `40` | 等距或透视广场地砖、阶梯、道路、斑马线、跨水大桥与护栏 | Pass 2 |
| `L5_LANDMARKS` | `50` | 城市核心地标建筑、古建宫门、观景塔、标志性摩天楼 | Pass 2 |
| `L6_FOLIAGE_LIGHTING` | `60` | 受 `RegionMask` 约束散落的植被群、路灯柱与环境光晕 | Pass 3 |
| `L7_MICRO_DETAIL` | `70` | 3×5 微型像素招牌、摊位、长椅、围栏、路面井盖与斑驳纹理 | Pass 3 |

- **多文件支持**：[`SceneComposer.defineBackdrop(worldId, setupFn)`](file:///home/antigravity/pixel-city/engine/composer.js#L125-L144) 会将 `setupFn` 推入数组 `world._backdropSetups`（去重后按加载顺序保留），因此广州世界包按 `backdrop-pass1.js`、`backdrop-pass2.js`、`backdrop-pass3.js` 拆分大文件，所有步骤在 `execute()` 时汇聚并按 `(pass, layer, order)` 统一重排。
- **Pass 隔离与热重载预览**：在 `?dev=1` 模式下，按键盘 `1`、`2`、`3`、`0`（或 URL 参数 `?maxPass=1`）会触发 [`InputManager.onDevPassKey`](file:///home/antigravity/pixel-city/engine/renderer.js#L469-L474)，更新 `Game.devMaxPass` 并即时重绘 `MapBackdrop.renderProceduralMap(maxPass)`。

---

## 1.4 `engine/world.js`、`engine/entities.js` 与 `engine/renderer.js`：运行时系统与城市热切换

### 1.4.1 `SpriteAtlas`：单表图集打包与 `0×0` 显式内存释放

[`SpriteAtlas`](file:///home/antigravity/pixel-city/engine/world.js#L237-L525) 采用高度紧凑的离屏 Canvas 图集策略来控制浏览器光栅内存上限：

1. **永久复用的全局基础图集 `baseSheet`（`256×240`）**（[`engine/world.js`](file:///home/antigravity/pixel-city/engine/world.js#L340-L352)）：
   - **第 0～8 行（`sy = s * 24`，共 `216px` 高）**：将 9 套内置角色外观（0 号主角 + 1～8 号多风格游客/行人皮肤）按 **4 方向（`down`, `up`, `left`, `right`）× 4 帧（`STEP_SEQ = [0, 1, 0, 2]`）** 打包，每帧 `16×24`（`4 × 4 × 16 = 256px` 宽）。
   - **第 9 行（`sy = 216`，共 `24px` 高）**：打包共享半透明椭圆形脚底阴影（`0, 216, 14×6`）与两帧弹跳 `'!'` 交互气泡（`16, 216, 14×17` 与 `32, 216, 14×17`）。
   - `baseSheet` 在首次启动时生成一次，跨城市切换全程常驻复用，不重复分配。
2. **城市扩展皮肤表 `extraSheet`（`256 × extraSkins.length * 24`）**（[`engine/world.js`](file:///home/antigravity/pixel-city/engine/world.js#L354-L361)）：
   - 当城市 `cfg.extraSkins` 配置了本地特色服饰时，仅追加分配 **1 张** 辅助图集，角色索引 `>= 9` 时自动路由至 `extraSheet`（[`drawCharacter`](file:///home/antigravity/pixel-city/engine/world.js#L479-L506)）。
3. **显式内存释放 `disposeWorld()` 与重入安全**（[`engine/world.js`](file:///home/antigravity/pixel-city/engine/world.js#L304-L338)）：
   - 每次切换城市前，`_activateLoadedWorld` 调用 `SpriteAtlas.disposeWorld()`，遍历 `this.props`、`this.worldSprites` 以及 `this.extraSheet`，对所有城市级离屏 `<canvas>` 执行 `c.width = 0; c.height = 0;`（[`_disposeCanvas`](file:///home/antigravity/pixel-city/engine/world.js#L304-L309)），迫使浏览器立刻释放 GPU/光栅表面缓冲区，随后清空字典并置空 `extraSheet`。
   - **重入安全契约**：当切回曾经访问过的城市时，`SpriteAtlas.init()` 会重新调用 `activeWorld.buildSprites(this, cfg)`。因此城市包在每次 `buildSprites` 中必须重新创建并挂载所有 `props`/`worldSprites`，否则 `drawImage` 会因已被置零而抛出 `InvalidStateError`。

### 1.4.2 `CollisionSystem`、`Camera` 与 `DialogueSystem`

- **`CollisionSystem`**（[`engine/world.js`](file:///home/antigravity/pixel-city/engine/world.js#L15-L75)）：
  - `isPointWalkable(x, y)`：依次校验三层约束——① 地图内边距（`x ∈ [10, width-10]`，`y ∈ [14, height-6]`）；② 至少位于 `cfg.walkableZones` 某一多边形内部（`pointInPolygon`）；③ 角色脚底 `8×6` 碰撞盒（`[x - 4, y - 3, 8, 6]`）不与任何 `cfg.colliders` 矩形相交。
  - `moveWithSlide(entity, dx, dy)`：优先尝试对角线全步长 `(nx, ny)`；若受阻，则分别降级测试纯水平 `(nx, y)` 与纯垂直 `(x, ny)` 滑动，确保玩家与 NPC 贴墙移动时不卡死。
- **`Camera`**（[`engine/world.js`](file:///home/antigravity/pixel-city/engine/world.js#L77-L132)）：
  - 根据 `cfg.zoomLevels` 与 `cfg.defaultZoomIndex` 计算裁剪视口尺寸 `viewW = cfg.width / zoom`、`viewH = cfg.height / zoom`。
  - `follow(tx, ty, dt)` 使用帧率无关指数平滑阻尼 `factor = 1 - Math.exp(-8.5 * dt)` 追踪玩家，并由 `_clamp()` 限制在 `[0, width - viewW]` 与 `[0, height - viewH]` 内。
- **`DialogueSystem`**（[`engine/world.js`](file:///home/antigravity/pixel-city/engine/world.js#L134-L232)）：
  - 以 `charsPerSec = 48` 驱动打字机逐字展开，每 3 字符播放一次 `SoundEngine.blip()`；点击对话窗或按 `Space`/`E` 时若当前页未打完则立即补全整页，已打完则翻至下一页或关闭。对话开启期间（`DialogueSystem.active === true`），玩家停止移动响应并复位至站立帧（[`engine/entities.js`](file:///home/antigravity/pixel-city/engine/entities.js#L135-L139)）。

### 1.4.3 `EntityFactory`、可插拔 `Trait`、透视缩放与 Zero-GC `EntityPool`

[`engine/entities.js`](file:///home/antigravity/pixel-city/engine/entities.js#L1-L516) 统一管理场景中的动态角色与载具：

1. **Y 轴透视深度缩放 `perspective`**（[`EntityFactory.getPerspectiveScale(y)`](file:///home/antigravity/pixel-city/engine/entities.js#L35-L47)）：
   - 当城市配置 `cfg.perspective = { minY, maxY, minScale, maxScale }` 时，引擎根据实体足部坐标 `y` 在 `[minY, maxY]` 区间内的归一化深度 $t = \text{clamp}(\frac{y - \text{minY}}{\text{maxY} - \text{minY}}, 0, 1)$，线性插值计算缩放系数 $s = \text{lerp}(\text{minScale}, \text{maxScale}, t)$（未配置时恒返回 `1`）。
   - 该缩放系数**同时作用于视觉与物理**：不仅等比例缩放影子、人物精灵、Trait 附件与 `'!'` 气泡坐标，还等比例缩放玩家与 NPC 的移动速度（[`createPlayer`](file:///home/antigravity/pixel-city/engine/entities.js#L143-L144)、[`createNPC`](file:///home/antigravity/pixel-city/engine/entities.js#L212-L213)），使远景行人步速与近景比例严丝合缝。
2. **可插拔 NPC 特性注册表（`Trait` Registry）**（[`engine/entities.js`](file:///home/antigravity/pixel-city/engine/entities.js#L30-L72), [`#L341-L425`](file:///home/antigravity/pixel-city/engine/entities.js#L341-L425)）：
   - **`photographer`**：随机冷却 `2.5~6.5s`，待机帧（`animFrame === 0`）触发持续 `0.16s` 的十字星闪光灯效（随朝向偏移 `±10 * scale`）。
   - **`busker`**：胸前绘制像素木吉他，并在头顶周期性升起正弦摆动的黄色音符。
   - **`umbrella`**：根据 `ent.umbrellaColor` 或按肤色/坐标取模选用 6 套 `UMBRELLA_PALETTE` 配色，绘制随步行帧上下起伏（`bob`）的阶梯像素伞盖与伞柄。
3. **`EntityPool` 与 Zero-GC 原地插入排序**：
   - [`EntityPool.sortByY()`](file:///home/antigravity/pixel-city/engine/entities.js#L499-L510) 对 `ySortList` 按 `yBase` 升序执行**原地插入排序（In-place Insertion Sort）**实现画家算法（Painter's Algorithm）。由于相邻两帧间绝大部分实体 `yBase` 顺序几乎不变，插入排序接近 $O(N)$ 最优复杂度，且不创建任何排序比较器闭包或中间数组，严守 Zero-GC 铁律。

### 1.4.4 `Renderer.render` 双缓冲 60 FPS 主循环与令牌防护懒加载

[`Renderer`](file:///home/antigravity/pixel-city/engine/renderer.js#L89-L314) 与 [`Game`](file:///home/antigravity/pixel-city/engine/renderer.js#L342-L589) 驱动全静态零分配渲染循环：
- **双缓冲与整型钳位**：所有逐像素合成先绘制到全图尺寸的单例 `bufferCanvas`（`alpha: false`，禁用平滑），最后通过 `dctx.drawImage(bufferCanvas, Math.round(Camera.x), Math.round(Camera.y), Math.round(Camera.viewW), Math.round(Camera.viewH), 0, 0, displayCanvas.width, displayCanvas.height)` 整数裁剪映射至 `1280×720` 显示画布。
- **单帧渲染管线顺序**（[`Renderer.render`](file:///home/antigravity/pixel-city/engine/renderer.js#L138-L211)）：`MapBackdrop.canvas` → `EntityPool.ferries` → `EffectsKit.renderBehind(...)` → `activeWorld.renderBehindEntities(...)` → `EntityPool.birds` → `EntityPool.sortByY()` 绘制全部 Y 排序实体 → `EffectsKit.renderAbove(...)` → `activeWorld.renderAboveEntities(...)` → `'!'` 交互气泡 → `?dev=1` 隔离检视层 → 摄像机裁剪上屏。
- **令牌防护的 `PixelCity.switchWorld` 懒加载与生命周期**（[`engine/renderer.js`](file:///home/antigravity/pixel-city/engine/renderer.js#L607-L726)）：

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

---

# 第二部分：五大通用像素绘制套件、世界包范式与无头 QA 流水线

> 系统拆解 `engine/kits/` 五大通用程序化像素绘制套件、[`engine/effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js)、代表性世界包范式差异与两大跨城市生命周期铁律，以及 `tools/*.py` 无头自动化 QA 与媒体录制流水线。

## 2.1 五大通用程序化像素绘制套件（`engine/kits/`）

共享渲染套件在 [`index.html`](file:///home/antigravity/pixel-city/index.html#L116-L120) 中按顺序挂载到 `window.PixelCity`，并由 [`SceneComposer.execute`](file:///home/antigravity/pixel-city/engine/composer.js#L172-L182) 自动打包为 `kits` 参数注入每一个静态背景 Pass 中。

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

| 套件 | 文件位置 | 核心 API 与工程特性 |
| --- | --- | --- |
| **`PixelFont`** | [`pixel-font.js`](file:///home/antigravity/pixel-city/engine/kits/pixel-font.js#L73-L175) | 5 行大写字模 `GLYPHS`（`A-Z`, `0-9`, `@`, `*` 等），支持 `measureWidth`、`drawGlyph`（双 Pass 1px 外描边）、`drawText` 与 `customGlyphs`；与 [`ArchKit.drawMicroText`](file:///home/antigravity/pixel-city/engine/kits/arch-kit.js#L12-L74)（`3×5` 门头小字）分工互补 |
| **`SkyWaterKit`** | [`sky-water-kit.js`](file:///home/antigravity/pixel-city/engine/kits/sky-water-kit.js#L25-L265) | `drawSkyBands`（含 Bayer 接缝抖动）、`drawCelestialGlow`、`drawStars`（哈希十字星芒）、`drawClouds`（4 瓣积云）、`drawWaterBody`、`drawWaterReflection`（2px 步进收窄倒影）、`drawWaterfrontEmbankment` |
| **`TerrainKit`** | [`terrain-kit.js`](file:///home/antigravity/pixel-city/engine/kits/terrain-kit.js#L14-L521) | `drawMountainLayers`、`drawGraniteCliff`、`drawRetainingWall`、`drawPavedPlaza`（`isometric`/`orthogonal`/`cobble`/`none` + `onClipped` 回调）、`drawParapetStairs`、`drawRoadPath`、`drawRailing`、`drawFortressWall`、`scatterGroundDetails`（受 `RegionMask` + `guardFn` 约束） |
| **`ArchKit`** | [`arch-kit.js`](file:///home/antigravity/pixel-city/engine/kits/arch-kit.js#L91-L1165) | 统一 3/4 等轴立体（正面受光 + 右侧 22%~25% 阴面 + 1px 暗框）：`drawDistantSkyline`（支持多色调 `palettes` 轮换）、4-Pass `drawCommercialBuilding`、`drawResidentialHouse`、`drawApartmentBlock`、`drawBridge`（`girder`/`arch`/`truss`/`suspension`）、`drawStreetStall`、`drawBench`、`drawStreetlampPost`（`vintage`/`stoneLantern`/`modern`） |
| **`FoliageKit`** | [`foliage-kit.js`](file:///home/antigravity/pixel-city/engine/kits/foliage-kit.js#L33-L551) | `drawConifer`、`drawCypress`、`drawMapleTree`、`drawGinkgoTree`、`drawBroadleaf`（6 变体）、`drawPine`、`drawPalm`、`drawRoadsideTree`、`scatterCluster`（注意 `scatterCluster` 仅显式分派 `conifer`/`pine`/`palm`/`cherry`/`autumn`/`olive`/`green`/`roadside`，定制树种需手动 Y 排序分派） |

---

## 2.2 `engine/effects-kit.js`：严格 Zero-GC 声明式实时特效引擎

[`EffectsKit`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L425-L1775) 让城市包只需在 `map-config.js` 的 `effects` 字段中声明数据结构，即可驱动 **12 类并发实时动画**，在世界初始化期通过 `EffectsKit.prepare(cfg.effects)` 预编译折线弧长表与三角查找表（`Float32Array` 预计算 `COS16/SIN16`、`COS12/SIN12`、`COS8/SIN8`、`COS10/SIN10`、`COS20/SIN20`），复用单一暂存向量 `_pt = { x: 0, y: 0 }` 与位掩码字体 `BUS_BADGE_GLYPHS`，在 60 FPS 主循环中保证 **0 堆分配、0 动态颜色字符串**：

| 效果键名 (`cfg.effects.*`) | 渲染层级 | 核心配置能力与视觉特征 | 源码位置 |
| --- | --- | --- | --- |
| `trafficLanes` | `behind` | 直线高架/远景车灯流（`ax,ay -> bx,by`, `count`, `speed`, `col`, `w,h`） | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L615-L633) |
| `pathVehicles` | `behind` | 沿多段折线行驶的 `bus`（含 `compact: true` 32×18px 型号、`badgeLetter`、`stopWindow`/`stopAt` 到站亮灯）、`shuttle`、`tram`（带受电弓）、`car` | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L107-L423), [`L635-L697`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L635-L697) |
| `crowdStreams` | `behind` / `above` | 双向自动巡游行人流（`axis: 'x'|'y'`，`scale: 'mini'|'small'|'medium'`，支持 `staticPoints`） | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L699-L766) |
| `watercraft` | `behind` | 8 种水面与滨水移动体：`yacht`、`duckBoat`、`kayak`、`paddleboard`、`windsurf`、`jetSki`、`ferry`、`cyclist` | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L768-L1095) |
| `flickerLights` | `above` | 双层柔和微闪灯光矩形（不受 `isCustomMap` 隐藏） | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1097-L1140) |
| `beacons` | `above` | 塔尖航空障碍闪烁红灯（正弦阈值触发外光晕与核心） | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1142-L1168) |
| `mediaFacades` | `above` | 地标摩天楼阶梯脉冲灯带、顶部光晕与水面阶梯倒影（由 `HUE_LUT_64` 驱动） | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1170-L1229) |
| `fireworks` | `behind` | 升空拖尾火箭 → 三层菊花环爆裂 + 柳絮火星 + 十字闪光 + 水面倒影 | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1231-L1364) |
| `wordFireworks` | `behind` | 基于 `PixelFont` 的空中文字烟花轮播 | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1366-L1467) |
| `plane` | `behind` | 高空巡航民航客机（公用 [`drawDetailedAirliner`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1476-L1617) 含起落架、频闪灯与双发尾迹） | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1476-L1646) |
| `driftingSprites` | `behind` / `above` | 对 `atlas.worldSprites[spriteKey]` 执行正弦往复漂浮 | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1648-L1663) |
| `weather` | `above` | 全屏确定性粒子天气：`'rain'` / `'snow'` / `'petals'` / `'mist'` / `'fireflies'` | [`effects-kit.js`](file:///home/antigravity/pixel-city/engine/effects-kit.js#L1665-L1772) |

---

## 2.3 代表性城市世界包对比与两大生命周期铁律

| 维度 | `worlds/seoul/`（高密度都市套件混合型） | `worlds/bang-bao/`（多文件热带海湾有机型） | `worlds/niagara/`（多文件自然奇观分层型） |
| --- | --- | --- | --- |
| **脚本组织** | 单文件 [`backdrop.js`](file:///home/antigravity/pixel-city/worlds/seoul/backdrop.js)（5039 行） | 拆分三 Pass：[`backdrop-pass1..3.js`](file:///home/antigravity/pixel-city/worlds/bang-bao/backdrop-pass3.js) | 拆分三 Pass：[`backdrop-pass1..3.js`](file:///home/antigravity/pixel-city/worlds/niagara/backdrop-pass3.js) |
| **Pass 命名规范** | 单文件闭包，无全局 Pass 键 | **`PixelCity.CityPasses.bangBaoPass1/2`** | `CityPasses.pass1/2`（有跨包覆盖隐患，广州版已严格规避） |
| **可行走区 / 地标 / NPC** | 15 区 / 24 碰撞 / 15 地标 / 76 NPC / 25 前景道具 | 4 区 / 5 碰撞 / 12 地标 / 50 NPC / 0 前景道具 | 2 区 / 10 碰撞 / 12 地标 / 28 NPC / 0 前景道具 |
| **套件与自绘比重** | 深度融合 `SkyWaterKit`/`TerrainKit`/`ArchKit`/`FoliageKit` 与 14 个自绘区 | 全量自定义 `makeRng` 有机像素簇 + `PixelFont` 牌匾 | 全量自定义 `makeRng` + 离线柔边雾团/彩虹 + `PixelFont` 牌匾 |

**跨城市切换必须遵守的两大铁律**：
1. **铁律一：`SpriteAtlas.disposeWorld()` `0×0` 画布重入安全**：切换城市时 [`SpriteAtlas.disposeWorld()`](file:///home/antigravity/pixel-city/engine/world.js#L311-L323) 会将全部城市级离屏 `<canvas>` 宽高置零。所有 `atlas.props`、`atlas.worldSprites`（及可选 `extraSheet`）必须在 [`world.buildSprites(atlas, cfg)`](file:///home/antigravity/pixel-city/engine/world.js#L335-L337) 每次被调用时从头重新创建，并在每次 `ctx.drawImage(sprite, ...)` 前守卫 `sprite && sprite.width > 0 && sprite.height > 0`。
2. **铁律二：`PixelCity.activeWorld === world` 事件守卫与禁挂独立 `load`**：懒加载世界包禁止挂载 `window.addEventListener('load', ...)`；若注册任何全局事件监听器，必须在首行判断 `if (PixelCity.activeWorld !== world) return;`。

---

## 2.4 无头确定性 QA 与多媒体录制流水线（`tools/*.py`）

- **[`tools/_city_runner.py`](file:///home/antigravity/pixel-city/tools/_city_runner.py#L1-L158)**：通过取消原生 `requestAnimationFrame` 并注入 `window.__stepFrame(1/30)` 实现完全消除 CPU 波动的确定性步进与 `bufferCanvas` 无损截图。
- **[`tools/qa-city.py`](file:///home/antigravity/pixel-city/tools/qa-city.py#L1-L475)**：执行五重自动门禁——① `node --check` 语法检查；② `effects.js` Zero-GC 正则与生命周期审计（注：该脚本仅默认扫描单文件 `backdrop.js`，拆分式世界包需额外执行全目录 `rg` 审查）；③ 无头 Playwright 几何与可达性校验（`spawnWalkable`、15 地标全连通、NPC 碰撞盒检测）；④ `t=0s/3s/6s` 运动差分 `motion_delta` 与 `2×` 四象限高清裁剪（`quad_nw/ne/sw/se.png`）；⑤ 9 次跨城市正常与 80ms 极速切换回归测试。
- **[`tools/capture-media.py`](file:///home/antigravity/pixel-city/tools/capture-media.py#L45-L176)**：经 3s（90 帧 `30fps`）预热后，调用 `ffmpeg` 生成 `1280×720` 无损 PNG、240 帧 `12fps`（20s）Bayer 抖动调色板 GIF 与 750 帧 `30fps`（25s）`libx264` High Profile MP4。

---

# 第三部分：Pixel City 广州版（Guangzhou Edition）架构设计与实现拆解

> 广州版（`id: 'guangzhou'`）采用 **“珠江黄金暮色（Golden Dusk over the Pearl River）”** 视觉母题，统一从右上方太阳 `(980, 92)` 投射暖金色侧逆光，全域遵循整型坐标、`#1a1310` 暗暖描边、零 `createLinearGradient` / `createRadialGradient` / `shadowBlur` / 动态 `rgba()` 铁律，并作为 [`worlds/manifest.js`](file:///home/antigravity/pixel-city/worlds/manifest.js#L13-L26) 首位默认启动城市接入主工程。

## 3.1 世界包模块划分与体量统计

广州世界包采用三段式 Pass 拆分架构，累计 **`7,836` 行** 纯净模块化 JavaScript 代码（含 `manifest.js` 注册共 `7,942` 行），在 [`worlds/manifest.js`](file:///home/antigravity/pixel-city/worlds/manifest.js#L13-L26) 中按严格的求值依赖顺序串行懒加载：

| 加载序号 | 模块文件路径 | 代码行数 | 字节数 | 核心职责与导出接口 |
| --- | --- | ---: | ---: | --- |
| 0 | [`worlds/manifest.js`](file:///home/antigravity/pixel-city/worlds/manifest.js#L13-L26) | 106 | 3,458 | 登记 `'guangzhou'` 为首位默认城市（`Guangzhou`, `China`）并声明 6 个 `?v=1.0.0` 脚本队列 |
| 1 | [`worlds/guangzhou/map-config.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/map-config.js#L1-L1092) | 1,091 | 46,230 | 定义 `MAP_CONFIG`：黄金暮色调色板、12 个 `regions`、7 个 `walkableZones`、16 个 `colliders`、9 个 `foregroundProps`、3 只街猫、15 处 `landmarks`、6 套广府扩展皮肤、75 名 NPC 与 `effects` 声明式配置；注册 `PixelCity.Worlds.guangzhou` |
| 2 | [`worlds/guangzhou/sprites.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/sprites.js#L1-L1287) | 1,286 | 41,730 | 实现 `world.buildSprites(atlas, cfg)`，每次切入均从头构建 9 个 Y 排序 `atlas.props` 与 3 个移动 `atlas.worldSprites` |
| 3 | [`worlds/guangzhou/backdrop-pass1.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/backdrop-pass1.js#L1-L817) | 817 | 33,565 | 注册 `PixelCity.CityPasses.guangzhouPass1`：天空 Bayer 色带与日晕、白云/越秀山脉、北岸花城广场/沿江路、珠江水体与海心沙岛、南岸全覆盖台地基底与 18 个 `RegionMask` 排除区 |
| 4 | [`worlds/guangzhou/backdrop-pass2.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/backdrop-pass2.js#L1-L2649) | 2,649 | 108,258 | 注册 `PixelCity.CityPasses.guangzhouPass2`：多色调天际线、15+ 座手绘广府与现代地标建筑、三座跨珠江大桥（解放/海心/猎德）、广州塔双曲面格栅与受 `RegionMask` 约束的榕树/木棉/棕榈混交林 |
| 5 | [`worlds/guangzhou/backdrop-pass3.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/backdrop-pass3.js#L1-L1385) | 1,384 | 53,536 | 挂载 `SceneComposer.defineBackdrop('guangzhou', ...)`，绘制广场石砖、花城/江畔倒影、海珠有轨电车钢轨与架空线、千年古道玻璃坑、珠江夜排档 4 摊位、双球路灯与 24 处高对比双字体铭牌 |
| 6 | [`worlds/guangzhou/effects.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/effects.js#L1-L610) | 609 | 25,455 | 实现 Zero-GC `world.renderBehindEntities` 与 `world.renderAboveEntities`：广州塔彩虹腰身灯带与气泡摩天轮、海心沙帆幕、广州圆脉动、珠江画舫船与龙舟、白云索道缆车、爬升客机、粤剧彩灯水袖、茶楼锅气、琶醍舞台 EQ 与 3 只动态街猫 |

---

## 3.2 12 街区空间矩阵（4×3 全画幅零死角布局）与 3-Pass 协同烘焙

### 3.2.1 4×3 空间分区矩阵与垂直深度带

为严格满足 Playbook **“100% 画幅零死角（Zero Dead Zones）”** 准则，广州版将 `1280×720` 全景精准切分为 **3 条垂直深度带 × 4 条水平地理柱**（共计 12 个命名功能区）：

| 垂直带 / 水平柱 | West 柱 (`x = 0..325`)<br/>西关老城 & 越秀沙面 | Center-West 柱 (`x = 325..554`)<br/>中轴水运 & 北京路文化区 | Center-East 柱 (`x = 554..835`)<br/>新中轴 CBD & 广州塔核心 | East 柱 (`x = 835..1280`)<br/>琶醍文创 & 琶洲夜排档 |
| --- | --- | --- | --- | --- |
| **Band 1: 天际与北山线**<br/>(`y = 0..216`) | 白云山多层次苍翠山脊、**五羊石雕** `(64,184)`、5 层红绿琉璃**镇海楼** `(118,152)`、八角蓝瓦**中山纪念堂** `(238,178)`、**白云索道** `(140,198)↔(312,118)` | 跨屏 `WELCOME TO CANTON` 文字烟花 `(392,50)`、远景高低错落雾化天际线、高空巡航民航客机 `(180,22)` | **天河体育中心**白钢碗罩 `(595,178)`、**中信广场**双银塔尖 `(653/674,96)`、天河 CBD 集群、**广州塔顶塔冠与红白桅杆** `(686,32..118)` | `(980,92)` 黄金暮光日晕、白云机场爬升客机 `(760→1290)`、东翼天际线剪影与**猎德大桥贝壳主塔顶** `(920,148)` |
| **Band 2: 北岸城廓与珠江面**<br/>(`y = 216..406`) | **沙面岛** 4 栋粉彩欧式拱廊洋房与大榕树、**粤海关大钟楼** `(168,224)`、双尖顶**石室圣心大教堂** `(242,196)`、中段滨水商住组团与**三拱解放桥** `(235→205)` | **广州大剧院**双“砾石”切面建筑 `(434,248)`、菱形斜交网架 **IFC 西塔** `(492..546, topY=98)`、**水上巴士码头** `(338,394)`、珠江夜游双层画舫船 `(y=336)` | **花城广场**绿色中轴与文化翼馆、**CTF 东塔**错落退台 `(672..728, topY=84)`、朱红漆盒**广东省博物馆** `(764,246)`、**海心沙岛** 4 帆柱与**海心步行桥** `(608→636)` | 琶洲高楼群、波浪银顶**广交会展馆** `(980..1150)`、双环贝壳**猎德大桥** `(905→948)`、中空金铜钱币**广州圆大厦** `(1192,198)`、传统彩绘**岭南龙舟** `(y=374)` |
| **Band 3: 南岸滨江步道与活态街区**<br/>(`y = 406..720`) | 滨江花岗岩散步道 `(y=410..424)`、**海珠有轨电车草坪线 (THZ1)**、**永庆坊西关骑楼群**（满洲窗 + 拱廊）、**粤剧戏台** `(84,454)`、镬耳墙**陈家祠** `(64..240)` 与石鼓广场 | 岭南木棉小公园与八角莲花亭 `(435,516)`、金顶红柱**大佛寺** `(344..414)`、**北京路千年古道**地下玻璃考古坑 `(422,636)` 与石板步行街 | **广州塔“小蛮腰”主塔身与广场基座** `(652..720, 474..506)`、斜铺等距广场与罗盘徽章、旅游信息亭 `(562,472)`、**饮茶茶居亭** `(524,588)`、**复古冰室 & 凉茶铺** `(704..790)` | **珠江琶醍** 4 座麦芽筒仓与红砖啤酒厂 `(842..952)`、**Live 音乐舞台** `(978..1050)`、集装箱精酿吧、24H 便利店、**广州夜排档**（煲仔饭/云吞面/烧腊/糖水 4 大档口 + 彩伞圆桌） |

```mermaid
flowchart TB
    subgraph P1["Pass 1: guangzhouPass1 (backdrop-pass1.js)"]
        P1A["1. 4阶暮色天空 + Bayer抖动接缝 + (980,92)日晕 + 积云"]
        P1B["2. 白云山/越秀山脉 + 北岸花城绿轴 + 沿江路"]
        P1C["3. 珠江剪切水体(y=290..406) + 海心沙菱形岛 + 东西石岸堤"]
        P1D["4. 南岸散步道(410..424) / 电车草坪(425..450) / 滨江大道(452..471) / 7区基底"]
        P1E["5. 18个 RegionMask 注册(water / haixinsha / bridge×3 / road / tramway / plaza / building)"]
    end

    subgraph P2["Pass 2: guangzhouPass2 (backdrop-pass2.js)"]
        P2A["1. 1280px多色调远景天际线 (ArchKit.drawDistantSkyline)"]
        P2B["2. 白云越秀地标 + 天河CBD + 沙面/海关/圣心/大剧院/IFC/CTF/博物馆/广交会/广州圆"]
        P2C["3. 三座跨江大桥(解放桥/海心桥/猎德桥) + 水面高光倒影"]
        P2D["4. 南岸古建与文创(永庆坊骑楼/陈家祠/大佛寺/琶醍筒仓/Live舞台) + 广州塔(686,478->32)"]
        P2E["5. RegionMask 严格过滤的 Y 排序混合林(垂须榕树 + 开花红木棉 + 棕榈/松/针叶)"]
    end

    subgraph P3["Pass 3: guangzhouPass3 & SceneComposer (backdrop-pass3.js)"]
        P3A["1. 北岸地标河面倒影 + 广州圆镂空金环倒影"]
        P3B["2. 等距/正交/弹石广场铺装 + 广州塔罗盘徽章 + 千年古道三朝砖层玻璃坑"]
        P3C["3. 江畔石护栏(y=409) + 双轨钢轨(436/442) + 架空接触网杆 + 斑马线"]
        P3D["4. 夜排档4档口(红塑料凳/红灯笼串/花伞圆桌) + 21路灯/石灯笼/长椅 + 24处双字体招牌"]
    end

    P1 --> P2 --> P3
```

### 3.2.2 关键广府建筑的定制像素算法剖析

1. **广州塔“小蛮腰”（[`drawCantonTower`](file:///home/antigravity/pixel-city/worlds/guangzhou/backdrop-pass2.js#L1791-L1949)）**：
   - 放弃任何近似多边形堆叠，直接采用双曲面数学轮廓函数 `towerHalfW(y)`：以腰部 `waistY = 235`（`hw = 10px`）为极小值，向上至倾斜观景环 `topDeckY = 112`（`hw = 21px`）与向下至广场基座 `pedTopY = 478`（`hw = 28px`）均按平方根抛物线 $\sqrt{100 + k \cdot u^2}$ 连续张开；随后以 `numStrands = 12`、双向扭转角 `totalTwist = 1.68` 弧度分前后两遍（`passLayer = 0` 暗背层、`passLayer = 1` 向光高光层）绘制 24 根交错钢柱，使中部中央电梯核周围透出真实暮色天空与北岸建筑。
2. **猎德大桥“海天贝壳”（[`drawPearlRiverBridges`](file:///home/antigravity/pixel-city/worlds/guangzhou/backdrop-pass2.js#L1701-L1785)）**：
   - 主桥面自 `(905, 284)` 斜跨至 `(948, 412)`；水中现筑独立横向承台桩基（`pylonBaseY = 350`）承接双侧呈 $\sin(u^{0.78} \pi)$ 展开的乳白双叶贝壳主拱（拱顶 `(920, 148)`），再连出对称斜拉索扇面与江面波光倒影。
3. **广州圆大厦“铜钱双环”（[`drawNorthBankDistricts`](file:///home/antigravity/pixel-city/worlds/guangzhou/backdrop-pass2.js#L1461-L1567)）**：
   - 在 `(1192, 198)` 处以逐行扫描圆环精确抠出中间圆孔，内孔填充真实的远景天空色带与山脉颜色（而非死黑块），并在 Pass 3（[`drawPearlRiverReflections`](file:///home/antigravity/pixel-city/worlds/guangzhou/backdrop-pass3.js#L163-L183)）与 `effects.js` 中分别绘出中空“8”字形金色江面倒影。
4. **陈家祠“三进石湾脊”（[`drawYongqingAndChenClan`](file:///home/antigravity/pixel-city/worlds/guangzhou/backdrop-pass2.js#L2054-L2198)）**：
   - 青砖勾缝配花岗岩台基、左右护院双级**镬耳山墙**、孔雀蓝绿琉璃筒瓦顶，以及屋脊上方红/金/翠/青五彩 **石湾公仔微缩脊饰**；前院由 Pass 3（[`drawChenClanAndYongqingPaving`](file:///home/antigravity/pixel-city/worlds/guangzhou/backdrop-pass3.js#L450-L531)）补齐对称青石鼓墩（抱鼓石）与绿瓦矮墙。
5. **木棉与垂须榕树混交林（[`drawBanyanTree`](file:///home/antigravity/pixel-city/worlds/guangzhou/backdrop-pass2.js#L117-L195)、[`drawKapokTree`](file:///home/antigravity/pixel-city/worlds/guangzhou/backdrop-pass2.js#L197-L273)）**：
   - 专门为广州手绘了带悬挂气生根的岭南老榕树与高枝傲放橙红花簇（`#e6523e` / `#ff7a52`）的广州市花木棉树，配合 `FoliageKit` 的棕榈、松、针叶与阔叶树统一按 `y` 坐标排序后经过 `RegionMask` 排除过滤，保证零树木侵入江水、路面或开放广场。

---

## 3.3 15 处地标坐标、7 大可行走区连通拓扑与 75 名 NPC 体系

### 3.3.1 可行走区连通拓扑与碰撞隔离

广州版在 [`worlds/guangzhou/map-config.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/map-config.js#L189-L260) 中构建了 **7 个互锁微重叠的 `walkableZones` 多边形** 与 **16 个硬边界 `colliders`**，玩家出生点 [`spawn: { x: 618, y: 512, dir: 'down' }`](file:///home/antigravity/pixel-city/worlds/guangzhou/map-config.js#L132) 位于广州塔西侧广场开阔地，经 Node VM 网格连通性验证可从出生点 BFS 抵达全部 **`19,244` 个可行走像素节点** 及全数 **15 处交互地标**：

```mermaid
flowchart LR
    Z1["1. south_bank_promenade\n珠江滨江散步道\n[22..1258, 414..480]"]
    Z2["2. yongqing_fang\n永庆坊西关骑楼巷\n[18..332, 472..588]"]
    Z3["3. chen_clan_forecourt\n陈家祠石板前庭\n[18..338, 578..708]"]
    Z4["4. canton_tower_plaza\n广州塔观景广场\n[456..808, 470..598]\n(玩家出生点 618,512)"]
    Z5["5. beijing_road_yum_cha\n北京路步行街 & 饮茶园\n[316..812, 582..708]"]
    Z6["6. party_pier\n珠江琶醍文创木栈道\n[792..1262, 472..608]"]
    Z7["7. night_dai_pai_dong\n广州夜排档美食广场\n[792..1262, 592..708]"]

    Z1 <-->|"x=22..332 骑楼街口"| Z2
    Z1 <-->|"x=456..808 广州塔北阶"| Z4
    Z1 <-->|"x=792..1258 琶醍码头"| Z6
    Z2 <-->|"y=578..588 衔接"| Z3
    Z3 <-->|"x=316..338 连廊"| Z5
    Z4 <-->|"y=582..598 双石阶"| Z5
    Z4 <-->|"x=792..808 林荫石径"| Z6
    Z5 <-->|"x=792..812 石板接缝"| Z7
    Z6 <-->|"y=592..608 栈道台阶"| Z7
```

- **透视缩放配置**：[`perspective: { minY: 414, maxY: 706, minScale: 0.82, maxScale: 1.06 }`](file:///home/antigravity/pixel-city/worlds/guangzhou/map-config.js#L134)，滨江远端行人自动缩至 82%，南端食肆近景行人自然放大至 106%。
- **16 个碰撞体（`colliders`）**：覆盖西关西/中/东三段骑楼（`qilou_west/mid/east_col`）、粤剧戏台、陈家祠主殿、大佛寺、千年古道玻璃坑、饮茶亭、广州塔基座（`652, 474, 68, 32`）、冰室与凉茶铺、琶醍筒仓、Live 舞台、水上巴士亭、信息亭、琶醍精酿吧与 24H 便利店，且与出生点、15 处地标及 75 名 NPC 零交叠。

### 3.3.2 15 处交互地标坐标与文化叙事全表

| # | 地标 ID (`id`) | 名称 (`name`) | 触发坐标 `(x, y)` | 半径 | 所属街区与双页叙事亮点 |
| :-: | --- | --- | :---: | :-: | --- |
| 1 | `baiyun_zhenhai` | Baiyun Mountain & Zhenhai Tower Overlook | `(96, 420)` | 44 | 远眺白云山雾霭、五层红墙镇海楼与五羊石雕传说 |
| 2 | `shamian_customs` | Shamian Island & Canton Customs House | `(204, 420)` | 44 | 沙面大榕树拱廊洋房、1916 粤海关钟楼、圣心大教堂与解放桥 |
| 3 | `water_bus_pier` | Pearl River Water Bus Pier | `(342, 448)` | 42 | 珠江水上巴士码头、渡轮航线与暮色游船龙舟 |
| 4 | `haizhu_tram` | Haizhu Kapok Tramway (THZ1) | `(512, 448)` | 42 | 最美木棉草坪有轨电车海珠 1 号线（THZ1） |
| 5 | `canton_tower` | Canton Tower ("Xiao Man Yao") | `(686, 518)` | 44 | 600 米“小蛮腰”双曲面钢构夜景彩虹 LED 与塔顶摩天轮气泡舱 |
| 6 | `yongqing_opera` | Yongqing Fang Qilou & Opera Stage | `(118, 540)` | 46 | 永庆坊骑楼遮阳避雨柱廊、满洲窗花与粤剧高胡水袖 |
| 7 | `chen_clan_hall` | Chen Clan Ancestral Hall | `(160, 636)` | 48 | 1894 岭南民间建筑明珠：镬耳山墙、琉璃瓦顶与石湾陶塑脊饰 |
| 8 | `beijing_road_dafo` | Dafo Temple & Beijing Road Millennium Walk | `(448, 676)` | 44 | 玻璃下唐宋明十一方千年古道砖层与大佛寺金顶红廊 |
| 9 | `yum_cha_pavilion` | Yum Cha Tea Pavilion | `(558, 670)` | 44 | “一盅两件”广式早茶：虾饺、烧卖、蛋挞与叉烧包蒸笼热气 |
| 10 | `bing_sutt_herb_tea` | Bing Sutt & Herb Tea Corner | `(746, 666)` | 44 | 怀旧马赛克冰室（奶茶红豆冰菠萝包）与铜葫芦凉茶铺 |
| 11 | `zhujiang_flower_city` | Zhujiang New Town & Flower City Square | `(544, 420)` | 42 | 花城广场绿轴、广州大剧院、广东省博物馆与东西双塔（IFC/CTF） |
| 12 | `haixin_bridge_haixinsha` | Haixin Bridge & Haixinsha Island | `(636, 420)` | 40 | 古琴粤剧水袖灵感海心步行桥与海心沙四帆 LED 广场 |
| 13 | `liede_canton_fair` | Liede Bridge, Pazhou & Guangzhou Circle | `(948, 420)` | 44 | 198 米贝壳拱猎德大桥、琶洲广交会波浪展馆与金色广州圆 |
| 14 | `party_pier_brewery` | Party Pier Craft Brewery & Live Stage | `(964, 546)` | 46 | 原珠江啤酒厂麦芽筒仓改建的琶醍精酿码头与露天音乐舞台 |
| 15 | `night_dai_pai_dong` | Canton Night Dai Pai Dong | `(1080, 656)` | 46 | 烈火猛炒“镬气”夜市：煲仔饭、竹升云吞面、烧鹅与姜撞奶 |

### 3.3.3 6 套广府扩展皮肤与 75 名 NPC 分布

- **`GUANGZHOU_EXTRA_SKINS`**（[`map-config.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/map-config.js#L13-L44)）：扩展索引 `9..14`，依次为 **9 号粤剧戏装艺人（红金戏袍与头饰）、10 号岭南茶师（素麻唐装）、11 号木棉街拍客（赤陶工装）、12 号琶醍酒客、13 号西关骑楼店主（戴竹编凉帽）、14 号电车通勤客**。
- **75 名动态 NPC**（[`map-config.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/map-config.js#L451-L765)）：分布于滨江散步道（14 人）、广州塔广场（14 人，含街头吉他手 `busker` 与双人合影闪光灯 `photographer`）、永庆坊（10 人，含登台武生花旦）、陈家祠前庭（8 人）、北京路与饮茶园（14 人）、琶醍舞台与精酿吧（8 人）及广州夜排档（7 人），均绑定多点折线巡游与 `photographer` / `busker` / `umbrella` Trait，**全部经自动化与 2× 视觉检查确认 0 碰撞重叠、0 踩草坪/车道**。

---

## 3.4 自定义前景精灵（`sprites.js`）与 Zero-GC 珠江特效（`effects.js` + `cfg.effects`）

### 3.4.1 `sprites.js`：9 个 Y 排序前景建筑道具与 3 个移动载体

[`worlds/guangzhou/sprites.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/sprites.js#L20-L1285) 严格在 `world.buildSprites(atlas, cfg)` 内使用 `atlas.createOffscreen(w, h)` **现场重绘**全部离屏画布，确保跨城市切换执行 `SpriteAtlas.disposeWorld()` 将旧画布归零后切回广州无任何 `0×0` 空洞或 `InvalidStateError`：

| 类别 | 键名 (`atlas.*`) | 尺寸 | 场景定位与视觉细节 | 源码位置 |
| --- | --- | :-: | --- | --- |
| `props` | `waterBusPier` | `64×46` | 孔雀蓝琉璃顶水上巴士码头：木栈道桩基、售票亭（带红白救生圈）、电子航线屏与 `PIER` 牌匾 (`x:338, y:394, yBase:438`) | [`sprites.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/sprites.js#L20-L169) |
| `props` | `operaStageCanopy` | `68×68` | 粤剧双层红金雕花戏台：石台阶、地灯、绣金凤屏风、同台演出的花旦（水袖）与武生（雉鸡翎）及 `OPERA` 金匾 (`yBase:522`) | [`sprites.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/sprites.js#L171-L352) |
| `props` | `qilouPillarGate` | `38×42` | 永庆坊骑楼拱廊过街门楼：奶油色双立柱、壁灯、巴洛克山花与青/绿/红/黄四色**满洲窗** (`yBase:520`) | [`sprites.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/sprites.js#L354-L442) |
| `props` | `cantonKiosk` | `42×38` | 广州塔广场旅游服务亭：原木竖条台面、广州塔模型手办柜、宣传架与 `INFO` LED 标牌 (`yBase:508`) | [`sprites.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/sprites.js#L444-L524) |
| `props` | `yumChaPavilion` | `66×64` | 饮茶两层蓝琉璃庭院茶居：卷起金竹帘、红纸灯笼、青瓷茶壶与精确对准 `(548, 616)` 蒸气坐标的竹蒸笼 (`yBase:652`) | [`sprites.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/sprites.js#L526-L683) |
| `props` | `miniStoreBingSutt` | `42×42` | 广式复古冰室：薄荷绿与奶黄马赛克砖墙、红卡座与菠萝油橱窗、红青双色霓虹 `BING` (`yBase:646`) | [`sprites.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/sprites.js#L685-L777) |
| `props` | `miniStoreHerbTea` | `42×42` | 传统凉茶铺：绿琉璃瓦檐、百子药柜、双尊亮泽**大铜葫芦凉茶鼎**、白瓷碗与 `HERB` 金字黑匾 (`yBase:646`) | [`sprites.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/sprites.js#L779-L875) |
| `props` | `partyPierBar` | `56×40` | 琶醍波纹钢板集装箱精酿吧：屋顶串灯、彩瓶酒架、不锈钢酒头塔、`BAR` 牌匾与三张吧台高脚凳 (`yBase:544`) | [`sprites.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/sprites.js#L877-L970) |
| `props` | `miniStore24H` | `42×40` | 24 小时便利店：青橙条纹雨棚、自动玻璃滑门、发光冷饮柜与 `24H` 门头 (`yBase:542`) | [`sprites.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/sprites.js#L972-L1053) |
| `worldSprites` | `baiyunCableCar` | `30×28` | 白云山观光缆车：顶置滑轮小车、翡翠绿弧顶、全景明窗与内透游客剪影 | [`sprites.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/sprites.js#L1055-L1112) |
| `worldSprites` | `pearlNightFerry` | `76×28` | 珠江夜游双层画舫船：红金岭南亭阁顶冠、青红双色霓虹船舷灯带与船首金灯笼 | [`sprites.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/sprites.js#L1114-L1184) |
| `worldSprites` | `dragonBoat` | `64×20` | 传统彩绘龙舟：翘首绿鬃红龙头、金鳞船身、中舱红罗伞与大鼓及 6 名分着红/黄/青背心的划手 | [`sprites.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/sprites.js#L1186-L1266) |

### 3.4.2 声明式 `cfg.effects` 与定制 Zero-GC 珠江动效（`effects.js`）

广州版同时调度 **10 类 `EffectsKit` 声明式系统** 与 **10 组 `effects.js` 定制特效函数**（全文件经静动态审计为 **0 个 `rgba()`/`hsla()` 拼接、0 个运行期数组/对象/闭包分配**）：

1. **`EffectsKit` 声明式特效（[`map-config.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/map-config.js#L768-L1075)）**：
   - `trafficLanes`（10 组对向车灯：沿江西路、花城大道、解放桥与猎德桥双向车流）。
   - `pathVehicles`（2 组 3 列车海珠有轨电车沿 `y=438, 441` 往返并在站台驻留亮灯；`G`/`B` 紧凑型双色观光巴士及 4 辆轿车沿 `y=462..466` 流畅通行）。
   - `crowdStreams`（5 组微缩人流：沿江北岸、花城广场中轴、海心沙及严格约束在桥面内侧的海心桥 `[619, 622, 625]` 与解放桥 `[218, 222]` 行人流）。
   - `watercraft`（8 艘珍珠江船舶：渡轮、游艇、皮划艇与桨板，区间精准避让桥墩）。
   - `flickerLights`（26 盏江畔双球灯、骑楼灯笼、广场灯与夜排档灯）、`beacons`（5 座塔尖航空灯：`686,32` 广州塔、`519,98` IFC、`700,84` CTF、`674,96` 中信、`920,148` 猎德）。
   - `mediaFacades`（IFC 西塔与 CTF 东塔同步联动彩虹幕墙脉冲与江面倒影）、`fireworks`（8 组珠江夜景烟花）、`wordFireworks`（`WELCOME TO CANTON` 与 `HELLO GUANGZHOU` 双幕空中文字烟花轮播）以及高空 `plane` 巡航机。
2. **`effects.js` 定制珠江与岭南活态特效（[`worlds/guangzhou/effects.js`](file:///home/antigravity/pixel-city/worlds/guangzhou/effects.js#L79-L609)）**：
   - **背景实体前层（`renderBehindEntities`）**：
     - `_renderCantonTowerAndRiver`（[`L81-L162`](file:///home/antigravity/pixel-city/worlds/guangzhou/effects.js#L81-L162)）：使用 `cantonTowerHalfWidth(y)` 与 `ColorUtils.HUE_LUT_BRIGHT_64` 向上波浪扫描广州塔 `y=120..474` 彩虹灯带 + 双螺旋白色高亮节点、倾斜顶冠旋转信标环、**2 只缓缓绕行顶冠的玻璃气泡舱（Bubble Tram）**，以及江面 `y=308..400` 随波摇曳的彩色塔影。
     - `_renderHaixinshaAndCircle`（[`L165-L234`](file:///home/antigravity/pixel-city/worlds/guangzhou/effects.js#L165-L234)）：精准贴合海心沙 4 根倾斜帆柱 `[581, 611, 641, 667]` 的垂直跑马灯，以及利用模块级 `Float32Array` 三角表 `GZ_CIRCLE_COS/SIN` 驱动的广州圆金环旋转高光与中空“8”字水波倒影。
     - `_renderPearlRiverBoats`（[`L237-L316`](file:///home/antigravity/pixel-city/worlds/guangzhou/effects.js#L237-L316)）：驱动 `pearlNightFerry`（`y=336` 向左巡航+尾浪倒影）与 `dragonBoat`（`y=374` 向右竞渡+6 桨同步入水白色浪花）。
     - `_renderBaiyunCableway`（[`L319-L336`](file:///home/antigravity/pixel-city/worlds/guangzhou/effects.js#L319-L336)）：以 Zero-GC `MathUtils.lerp` 驱动两台 `baiyunCableCar` 沿 `(140,198) ↔ (312,118)` 对向缓动往返。
     - `_renderBaiyunAirliner`（[`L339-L369`](file:///home/antigravity/pixel-city/worlds/guangzhou/effects.js#L339-L369)）：复用 `EffectsKit.drawDetailedAirliner` 渲染自白云机场起飞爬升的红蓝航线涂装客机（俯仰角 `-0.16 rad` + 起落架收起 + 频闪 + 双发凝结尾迹）。
   - **前景实体后层（`renderAboveEntities`）**：
     - `_renderOperaStageLive`（[`L372-L420`](file:///home/antigravity/pixel-city/worlds/guangzhou/effects.js#L372-L420)）：粤剧戏台摇曳红灯笼、飘动朱红水袖与暖黄舞台脚灯。
     - `_renderCulinarySteam`（[`L423-L451`](file:///home/antigravity/pixel-city/worlds/guangzhou/effects.js#L423-L451)）：饮茶亭笼屉 `(548,616)` 与夜排档双炒锅 `(1020,622)`、`(1140,622)` 升腾的乳白热气与闪动镬气火苗。
     - `_renderPartyPierLive`（[`L454-L506`](file:///home/antigravity/pixel-city/worlds/guangzhou/effects.js#L454-L506)）：双束摇摆聚光灯、6 柱动态跳动音乐均衡器与台下 9 根摇摆荧光棒。
     - `_renderWarmStorefrontSpills`（[`L509-L531`](file:///home/antigravity/pixel-city/worlds/guangzhou/effects.js#L509-L531)）与 `_renderLingnanCats`（[`L534-L586`](file:///home/antigravity/pixel-city/worlds/guangzhou/effects.js#L534-L586)）：`ColorUtils.fillRectAlpha` 店铺门口暖光溢散，以及分布于西关巷、饮茶庭院与夜排档的 3 只会眨眼摇尾的广府街猫。

### 3.4.3 24 处双字体清晰城市铭牌（`backdrop-pass3.js`）

Pass 3（[`drawCitySignage`](file:///home/antigravity/pixel-city/worlds/guangzhou/backdrop-pass3.js#L1247-L1339)）联合 `sprites.js` 内建牌匾在深色镶边底板上布置了 **24 处高对比、去重且互不遮挡的城市标志文字**：
- **北岸天际线**：`IFC`、`CTF`、`CITIC`、`CANTON FAIR`
- **江畔与电车**：`WATER BUS`、`PIER`（码头屋顶）、`CANTON TOWER` + `THZ1`、`PARTY PIER` + `THZ1`
- **西关与陈家祠**：`OPERA`（戏台顶）、`XIGUAN`、`TAOTAOJU`、`DIM SUM`、`CHEN CLAN`
- **中轴商业与饮茶**：`CANTON TOWER`（塔基铭牌）、`INFO`（服务亭）、`DAFO`、`ANCIENT RD`、`TEA`（茶居顶）、`YUM CHA`、`BING SUTT`（`BING`）、`HERB TEA`（`HERB`）
- **琶醍与夜排档**：`PEARL BREW`、`LIVE`、`PARTY PIER`（`BAR`）、`24H`（便利店顶）、`CLAYPOT`、`WONTON`、`ROAST`、`SWEET`

---

## 3.5 3 轮 QA 迭代记录、6 轴验收评分与官方媒体产物

### 3.5.1 三轮 QA 迭代修复闭环

| QA 轮次 | 检查目标与方法 | 发现的实体/空间/视觉瑕疵 | 协同修复方案与责任归属 |
| :---: | --- | --- | --- |
| **Round 1 & 2**<br/>全景与 2× 四象限精查 | 运行 `tools/qa-city.py guangzhou`，全量静态正则扫描 `worlds/guangzhou/*.js`，并用视觉逐一审阅 `full.png` 与 2× 放大 `quad_nw/ne/sw/se.png`、`motion_t0/t3/t6.png` | 1. **南岸步道过窄导致 NPC 踩草坪与穿行机动车道**：8 名 `south_bank_promenade` NPC 站在 `y=426..430` 绿草与电车轨上或横走 `y=454` 车行道。<br/>2. **广州塔基座侵占滨江主干道**：基座位于 `y=444..482` 阻断 `y=452..471` 公路，`G`/`B` 公交车从 `CANTON TOWER` 招牌上碾过。<br/>3. **永庆坊骑楼缺碰撞盒致 NPC 悬空上墙**：4 名 NPC 站在二楼骑楼墙面与花窗上。<br/>4. **陈家祠后巷大片未铺砖暗块**：`YONGQING_ALLEY_POLY` 挖空矩形过大露平色底板。<br/>5. **海心沙/桥面/标志碰撞与重复**：`mediaFacades[2]` 横跨花城树木、桥面 `crowdStreams` 走入江水、`WELCOME TO CANTON` 压住白云山脊、`CITIC` 碰广州塔顶冠，且 `PIER`/`OPERA`/`24H` 重复。 | • `@gz-pass1`：花岗岩散步道拓至 `y=410..424`、电车草坪移至 `425..450`、打通 `452..471` 连续公路并南移塔基垫层。<br/>• `@gz-pass2`：广州塔基座南移至 `y=474..506`（`pedTopY=478`）、中信广场左移至 `x0=644`、电车木棉树移入 `y=429` 草肩。<br/>• `@gz-pass3`：护栏升至 `y=409`、路灯升至 `413`、修补陈家祠后巷弹石铺装、去除 3 处重复招牌并新增 `ANCIENT RD`、重排琶醍长椅。<br/>• `@gz-config`：补齐 3 个西关骑楼碰撞盒并迁出 4 名 NPC 至 `y>=532`；全部步道 NPC 迁至 `y=420` 铺装/站台与斑马线垂直穿行；移除海心沙宽条 `mediaFacade` 并收窄 CTF 幕墙与双桥人流；抬高文字烟花至 `cy=50`。<br/>• `@gz-live`：将广州塔彩虹灯带向下延伸至 `y=474` 贴合新塔基并居中对齐海心沙 4 帆柱。 |
| **Round 3**<br/>终验与回归压测 | 重新运行完整 `python3 tools/qa-city.py guangzhou --out /tmp/guangzhou-qa`（不跳过城市切换），逐帧比对 `full.png`、`quad_*` 与 `motion_t0/t3/t6.png` | **0 个阻塞问题、0 条告警**：骑楼外墙与江面行人彻底清除、公交电车于广州塔开放网架前流畅穿过、陈家祠石板严丝合缝、全部招牌唯一清晰。 | **正式通过验收，准予生成官方展示媒体**。 |

### 3.5.2 自动化运行指标与 6 轴 Playbook 验收评分

```text
=== Pixel City QA: guangzhou ===
Geometry: 1280x720 | walkableZones=7 | colliders=16 | landmarks=15 | npcs=75 | spawnOK=True
Live Motion Delta: t0->t3=4.2365 | t3->t6=3.9777
Switch Regression: Tested 9 switches with busan
PASSED: All automated syntax, geometry, visual-motion, and switch-lifecycle checks passed.
```

| 验收维度 | 量化指标 / Playbook 轴 | 最终验收结果与得分 |
| --- | --- | --- |
| **语法与静态 Zero-GC 卫生** | `node --check` + 全目录 `rg` 扫描 | `0` 语法错误、`0` `createLinearGradient`/`createRadialGradient`/`shadowBlur`/`rgba()`/`hsla()`/`#000000`/`window.load` |
| **几何连通与碰撞精度** | 出生点 / 15 地标 / 75 NPC | `spawnOK = True`、**15/15** 地标全连通（BFS `19,244` 节点）、**0/75** NPC 重叠 `16` 个碰撞体 |
| **动态帧差与热切换回归** | `motion_t0→t3→t6` + 9 次切换 | `t0→t3 = 4.2365`、`t3→t6 = 3.9777`；`guangzhou ↔ busan` 5 次常规 + 4 次 `80ms` 极速切换 **0 报错** |
| **轴 1：Zero Dead Zones** | 4×3 街区矩阵全覆盖 | **5.0 / 5.0** — 12 街区全画幅满铺，无一空置草坪或空白填色 |
| **轴 2：Hero Silhouette Recognition** | 15+ 定制地标剪影辨识度 | **5.0 / 5.0** — 广州塔、猎德桥、广州圆、IFC/CTF、大剧院、镇海楼、五羊、陈家祠、骑楼一目了然 |
| **轴 3：Color & Lighting Cohesion** | 统一“珠江黄金暮色”主光温 | **4.9 / 5.0** — 统一 `(980,92)` 右上日落受光、`#1a1310` 描边与 Bayer 色带协调 |
| **轴 4：Depth & Grounding** | 纵深层次与接地投影 | **4.9 / 5.0** — 天际/山脊/江岸/步道/电车/大道/广场台地分明，零悬浮道具与错位穿模 |
| **轴 5：Living World Motion** | 并发实时动态系统 | **5.0 / 5.0** — 20+ 组声明式与定制动效同步流畅运行，Y 排序遮挡精准 |
| **轴 6：Zero-Defect Runtime & Lifecycle** | 自动化 QA 与重入安全 | **5.0 / 5.0** — `qa-city.py` 退出码 `0`，零告警零错误通过全部回归 |

### 3.5.3 官方展示媒体产物规格（`assets/guangzhou/`）

通过 `python3 tools/capture-media.py guangzhou` 在确定性 `30fps`（预热 90 帧）下输出，并经 `ffprobe` 与 `ffmpeg -v error -f null -` 全帧解码校验无误：

| 产物文件路径 | 分辨率 / 帧率 / 时长 | 文件大小（Bytes） | 编码与用途 |
| --- | --- | ---: | --- |
| [`assets/guangzhou/pixel-city-guangzhou.png`](file:///home/antigravity/pixel-city/assets/guangzhou/pixel-city-guangzhou.png) | `1280×720` · 单帧 | `335,310` | 16-bit 原生无损静帧封面，嵌入 [`README.md`](file:///home/antigravity/pixel-city/README.md#L39-L45) 首页首张城市卡片 |
| [`assets/guangzhou/pixel-city-guangzhou.gif`](file:///home/antigravity/pixel-city/assets/guangzhou/pixel-city-guangzhou.gif) | `1280×720` · `12fps` · `20.0s` (`240f`) | `5,396,090` | `palettegen(diff)` + Bayer 抖动调色板动态循环预览 GIF |
| [`assets/guangzhou/pixel-city-guangzhou-25s.mp4`](file:///home/antigravity/pixel-city/assets/guangzhou/pixel-city-guangzhou-25s.mp4) | `1280×720` · `30fps` · `25.0s` (`750f`) | `8,124,275` | `libx264` High Profile (`yuv420p`, `CRF 16`, `+faststart`) 720p 官方展示视频 |
