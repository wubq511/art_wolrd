# 世界艺术地球仪 / 画廊设计文档

**日期**：2026-07-07  
**主题**：自然的镜子——写实主义的胜利与危机  
**状态**：已通过头脑风暴，待实现计划  

---

## 1. 项目概述

以 E. H. Gombrich《艺术的故事》为灵感，构建一个交互式 Web 应用。首版聚焦单一主线：

> **「自然的镜子：写实主义的胜利与危机」**

通过 3D 地球仪与联动时间线的双轨界面，展示艺术史中「图像如何追求真实、又如何放弃真实」的关键转折。

### 1.1 核心体验

- 用户打开页面，看到暗色背景中的 3D 地球仪
- 地球仪上分布着 6 个文明/时期的光点标记
- 左侧时间线列出相同时期，与地球仪实时联动
- 点击任一标记或时间线节点，相机飞到对应地点，右侧滑出详情面板
- 详情面板展示该时期代表作、Gombrich 式解读、与上一时期的「得失对比」

---

## 2. 范围与内容

### 2.1 首版节点

| 时期 | 地理中心 | 核心问题 | 代表作方向 |
|---|---|---|---|
| 古埃及 | 尼罗河流域（约 30°N, 31°E） | 为什么放弃真实，选择清晰永恒？ | 墓葬壁画、浮雕 |
| 古希腊 | 雅典（约 38°N, 24°E） | 如何发现「看起来像」？ | 瓶画、雕塑 |
| 文艺复兴 | 佛罗伦萨（约 43°N, 11°E） | 如何用透视与解剖征服真实？ | 马萨乔、达芬奇 |
| 荷兰黄金时代 | 阿姆斯特丹（约 52°N, 5°E） | 镜子如何照进日常生活？ | 维米尔、伦勃朗 |
| 印象派 | 巴黎（约 49°N, 2°E） | 如何捕捉光的瞬间？ | 莫奈、德加 |
| 现代主义 | 巴黎/欧洲（约 49°N, 2°E） | 当摄影能复制真实，绘画何为？ | 塞尚、毕加索 |

### 2.2 每个节点的数据字段

```typescript
interface PeriodNode {
  id: string;              // e.g. "renaissance"
  title: string;           // 中文时期名
  subtitle: string;        // 英文或副标题
  yearRange: string;       // e.g. "约公元前 2500 年"
  coordinates: [lat, lng]; // 地理坐标
  locationName: string;    // 地点名称
  question: string;        // Gombrich 式核心问题
  summary: string;         // 时期概述
  gainLoss: {              // 与上一节点的得失对比
    gain: string;
    loss: string;
  };
  artworks: Artwork[];
}

interface Artwork {
  id: string;
  title: string;
  artist: string;
  year: string;
  image: string;           // public/artworks/ 下路径
  imageType: "public-domain" | "generated";
  caption: string;         // Gombrich 式解读
  source?: string;         // 博物馆/来源链接
}
```

### 2.3 图片策略

- **真实作品**：从 Met Museum、Rijksmuseum、Wikimedia Commons 等公共领域资源获取
- **氛围/过渡图**：AI 生成，风格统一，标注为生成图
- 所有图片存放于 `public/artworks/`，按时期分子目录
- 首屏关键图片预加载，其余懒加载

---

## 3. 技术架构

### 3.1 技术栈

| 层级 | 技术 |
|---|---|
| 构建工具 | Vite 5 + TypeScript |
| UI 框架 | React 18 |
| 样式 | Tailwind CSS |
| 3D 渲染 | 原生 Three.js |
| 动画 | GSAP（相机飞行、标记脉冲）、CSS transitions（UI 面板） |
| 状态管理 | React Context |

### 3.2 架构决策

采用 **原生 Three.js + React UI 覆盖层** 的混合架构：

- 3D 场景由一个独立的 vanilla TypeScript 模块管理，获得最大的渲染控制和动画精度
- React 只负责时间线、详情面板等 2D UI
- 两者通过 `currentPeriodId` 和事件总线桥接

此决策牺牲了部分开发速度，换取更高的视觉上限，符合「视觉和交互效果优先」的目标。

### 3.3 组件边界

**3D 层（vanilla Three.js）**

- `GlobeScene.ts` — renderer、camera、scene、光照、大气 shader 的生命周期管理
- `Globe.ts` — 地球 mesh、纹理、自转逻辑
- `PeriodMarker.ts` — 时期光点，含 hover 放大、脉冲动画、点击事件
- `CameraController.ts` — 相机从当前位置插值飞行到目标标记
- `TransitionManager.ts` — 场景切换时的淡入淡出、粒子过渡
- `Atmosphere.ts` — 地球大气散射光晕（自定义 shader）

**UI 层（React）**

- `App` — 布局外壳，管理 `currentPeriodId`
- `Timeline` — 垂直时间轨道，当前节点高亮，支持点击
- `PeriodDetail` — 右侧详情面板，展示标题、解读、作品画廊、得失对比
- `ArtworkCard` — 作品卡片
- `ComparisonStrip` — 当前节点与上一节点的对比条
- `LoadingScreen` — 首屏加载动画
- `MobileTimeline` — 移动端全屏时间线视图

**桥接层**

- `PeriodContext` — React Context，提供 `currentPeriodId` 和 `setPeriodId`
- `GlobeEventBridge` — 将 Three.js 标记点击事件转发到 React Context

---

## 4. 数据流

```
用户点击 Timeline 节点
        │
        ▼
React Context: currentPeriodId 更新
        │
        ├──────► GlobeScene 监听变化
        │              │
        │              ▼
        │      CameraController 飞行到目标 PeriodMarker
        │      PeriodMarker 高亮，其他标记变暗
        │
        └──────► PeriodDetail 重新渲染
                       │
                       ▼
              展示该时期作品、解读、得失对比

用户点击 Globe 上的 PeriodMarker
        │
        ▼
GlobeEventBridge 触发 setPeriodId
        │
        ▼
React Context 更新，Timeline 滚动到对应节点
```

### 4.1 URL 同步

- URL 参数 `?period=renaissance` 同步当前节点
- 页面加载时读取 URL，定位到对应时期
- 未知 `period` 参数回退到第一个节点

### 4.2 键盘导航

- `↑` / `↓`：切换到上一/下一时期
- 切换时触发与点击时间线相同的数据流

---

## 5. 视觉与交互设计

### 5.1 整体风格

- 暗色博物馆/天文馆氛围
- 背景色：`#0a0a0f`
- 地球：深蓝灰底图 + 暖色大陆轮廓
- 字体：中文无衬线 + 英文衬线（标题）

### 5.2 颜色编码

| 时期 | 标记色 |
|---|---|
| 古埃及 | 琥珀 `#f59e0b` |
| 古希腊 | 大理石白 `#e2e8f0` |
| 文艺复兴 | 金 `#fbbf24` |
| 荷兰黄金时代 | 暖琥珀 `#d97706` |
| 印象派 | 紫蓝 `#8b5cf6` |
| 现代主义 | 红 `#ef4444` |

### 5.3 动效规范

| 交互 | 动画 | 时长 |
|---|---|---|
| 首屏加载 | 地球从暗处旋转显现 | 2.5s |
| 切换时期 | 相机飞行到目标标记 | 1.2s，ease-in-out |
| 详情面板 | 旧面板淡出，新面板淡入 | 0.4s |
| 标记 idle | 缓慢呼吸脉冲 | 2s 循环 |
| 标记 hover | 放大 1.3 倍 + 光晕增强 | 0.2s |

---

## 6. 错误处理与降级

### 6.1 WebGL 不可用

- 检测 WebGL 支持失败时，显示静态 SVG 世界地图
- 时间线和详情面板仍可正常使用

### 6.2 图片加载失败

- 显示占位色块 + 作品标题与年代
- 不影响页面其他功能

### 6.3 移动端

- 视口宽度 < 768px 时，自动切换为「全屏时间线滑动」视图
- 点击时期卡片进入该时期的作品页
- 3D 地球仪降级为顶部装饰性小地球或静态图

### 6.4 未知 URL 参数

- 解析失败时回退到第一个节点（古埃及）

---

## 7. 验证与测试

### 7.1 开发期验证

- `pnpm dev` 本地跑通 6 个节点的切换
- 检查每个节点的：图片、文案、坐标、相机落点
- 手动测试：鼠标点击、键盘导航、URL 同步、移动端降级

### 7.2 性能目标

- 首屏加载时间 < 3s（本地开发环境）
- 时期切换时帧率保持 60fps
- 地球纹理尺寸不超过 4096×2048

### 7.3 内容准确性

- 每个节点的解读需基于 `gombrich-story-of-art` skill 对应章节
- 不添加书中没有的主观发挥

---

## 8. 风险与假设

| 风险 | 应对 |
|---|---|
| 真实作品版权 | 仅使用明确公共领域或开放授权图片，标注来源 |
| 移动端双轨布局复杂 | 移动端单独设计时间线优先视图 |
| 高清资源加载慢 | 懒加载 + 纹理压缩 + loading 动画 |
| Three.js 学习曲线 | 拆分独立模块，逐步验证 |

---

## 9. 后续扩展（不在首版范围）

- 增加更多主线（光的历史、赞助人、身体图像等）
- 增加缩放查看单件作品的高清模式
- 增加语音解说或背景 ambient 音
- 增加分享当前时期/作品的卡片生成
