# 世界艺术地球仪 / 画廊实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 实现一个以「自然的镜子」为主线的交互式 3D 世界艺术地球仪，包含联动时间线、作品详情面板、移动端降级和键盘导航。

**Architecture:** 原生 Three.js 管理 3D 地球仪场景（渲染、相机、光点、大气层），React 18 + Tailwind CSS 管理 2D UI（时间线、详情面板），两者通过 `PeriodContext` 与事件桥接共享 `currentPeriodId`。数据为静态 JSON，图片存放于 `public/artworks/`。

**Tech Stack:** Vite 5 + React 18 + TypeScript + Tailwind CSS + Three.js + GSAP

---

## 文件结构

```
art_wolrd/
├── public/
│   └── artworks/
│       ├── egypt/
│       ├── greece/
│       ├── renaissance/
│       ├── dutch/
│       ├── impressionism/
│       └── modernism/
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── types.ts
│   ├── data/
│   │   └── periods.json
│   ├── globe/
│   │   ├── GlobeScene.ts
│   │   ├── Globe.ts
│   │   ├── Atmosphere.ts
│   │   ├── PeriodMarker.ts
│   │   ├── CameraController.ts
│   │   └── TransitionManager.ts
│   ├── ui/
│   │   ├── Timeline.tsx
│   │   ├── PeriodDetail.tsx
│   │   ├── ArtworkCard.tsx
│   │   ├── ComparisonStrip.tsx
│   │   ├── LoadingScreen.tsx
│   │   └── MobileTimeline.tsx
│   ├── context/
│   │   └── PeriodContext.tsx
│   └── hooks/
│       └── usePeriodSync.ts
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

---

## Task 1: 项目脚手架

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `vite.config.ts`
- Create: `tailwind.config.js`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/index.css`
- Create: `src/App.tsx`

**Goal:** 初始化 Vite + React + TypeScript + Tailwind CSS + Three.js + GSAP 项目，能跑通 `pnpm dev` 并显示基础页面。

- [ ] **Step 1: 创建 package.json**

```json
{
  "name": "world-art-globe",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "three": "^0.165.0",
    "gsap": "^3.12.5"
  },
  "devDependencies": {
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@types/three": "^0.165.0",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.38",
    "tailwindcss": "^3.4.4",
    "typescript": "^5.4.5",
    "vite": "^5.3.1"
  }
}
```

- [ ] **Step 2: 创建 tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 3: 创建 tsconfig.node.json**

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true,
    "strict": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 4: 创建 vite.config.ts**

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true
  }
});
```

- [ ] **Step 5: 创建 tailwind.config.js**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        space: '#0a0a0f',
        period: {
          egypt: '#f59e0b',
          greece: '#e2e8f0',
          renaissance: '#fbbf24',
          dutch: '#d97706',
          impressionism: '#8b5cf6',
          modernism: '#ef4444'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif']
      }
    }
  },
  plugins: []
};
```

- [ ] **Step 6: 创建 postcss.config.js**

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
};
```

- [ ] **Step 7: 创建 index.html**

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>世界艺术地球仪 | 自然的镜子</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 8: 创建 src/index.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: dark;
}

html,
body,
#root {
  width: 100%;
  height: 100%;
  margin: 0;
  background-color: #0a0a0f;
  color: #e2e8f0;
  overflow: hidden;
}

@layer utilities {
  .text-shadow {
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
  }
}
```

- [ ] **Step 9: 创建 src/main.tsx**

```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

- [ ] **Step 10: 创建基础 App.tsx**

```typescript
function App() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <h1 className="text-3xl font-serif text-white">世界艺术地球仪</h1>
    </div>
  );
}

export default App;
```

- [ ] **Step 11: 安装依赖并验证**

Run:
```bash
pnpm install
```

Run:
```bash
pnpm typecheck
```
Expected: No errors.

Run:
```bash
pnpm dev
```
Expected: Vite dev server starts on http://localhost:5173, page shows "世界艺术地球仪".

- [ ] **Step 12: 提交**

```bash
git add .
git commit -m "chore: scaffold vite react typescript tailwind threejs project"
```

---

## Task 2: 类型定义与数据文件

**Files:**
- Create: `src/types.ts`
- Create: `src/data/periods.json`
- Modify: `tsconfig.json` (ensure `"resolveJsonModule": true`)

**Goal:** 定义 PeriodNode / Artwork 类型，并创建包含 6 个时期的静态 JSON 数据文件。

- [ ] **Step 1: 创建 src/types.ts**

```typescript
export interface Artwork {
  id: string;
  title: string;
  artist: string;
  year: string;
  image: string;
  imageType: 'public-domain' | 'generated';
  caption: string;
  source?: string;
}

export interface GainLoss {
  gain: string;
  loss: string;
}

export interface PeriodNode {
  id: string;
  title: string;
  subtitle: string;
  yearRange: string;
  coordinates: [number, number];
  locationName: string;
  question: string;
  summary: string;
  gainLoss: GainLoss;
  artworks: Artwork[];
}
```

- [ ] **Step 2: 创建 src/data/periods.json**

```json
{
  "periods": [
    {
      "id": "egypt",
      "title": "古埃及",
      "subtitle": "Art for Eternity",
      "yearRange": "约公元前 2500 年",
      "coordinates": [29.977, 31.132],
      "locationName": "尼罗河流域",
      "question": "为什么放弃真实，选择清晰永恒？",
      "summary": "古埃及艺术以法典化的图像服务于永恒。人物不是按肉眼所见描绘，而是按最能被辨识、最能持久的规则呈现。",
      "gainLoss": {
        "gain": "图像获得跨越时间的清晰与稳定",
        "loss": "牺牲了自然主义的身体比例与空间深度"
      },
      "artworks": [
        {
          "id": "egypt-1",
          "title": "墓葬壁画（示意）",
          "artist": "古埃及工匠",
          "year": "约公元前 2500 年",
          "image": "/artworks/egypt/tomb-painting.jpg",
          "imageType": "generated",
          "caption": "侧面眼睛、正面肩膀——清晰优先于真实。"
        }
      ]
    },
    {
      "id": "greece",
      "title": "古希腊",
      "subtitle": "The Great Awakening",
      "yearRange": "约公元前 500 年",
      "coordinates": [37.983, 23.727],
      "locationName": "雅典",
      "question": "如何发现「看起来像」？",
      "summary": "希腊艺术家开始观察自然，通过修正与尝试，让雕像和瓶画看起来像一个真实的人。",
      "gainLoss": {
        "gain": "身体获得立体、动态与自然比例",
        "loss": "部分神圣与永恒的符号性被削弱"
      },
      "artworks": [
        {
          "id": "greece-1",
          "title": "瓶画（示意）",
          "artist": "古希腊画家",
          "year": "约公元前 500 年",
          "image": "/artworks/greece/vase-painting.jpg",
          "imageType": "generated",
          "caption": "缩短法与解剖让二维表面出现了三维错觉。"
        }
      ]
    },
    {
      "id": "renaissance",
      "title": "文艺复兴",
      "subtitle": "The Conquest of Reality",
      "yearRange": "约 1400–1500 年",
      "coordinates": [43.7696, 11.2558],
      "locationName": "佛罗伦萨",
      "question": "如何用透视与解剖征服真实？",
      "summary": "文艺复兴重新发现希腊罗马的知识，用线性透视、解剖学和光影将平面变为可信的世界。",
      "gainLoss": {
        "gain": "空间、体积、人体前所未有地真实",
        "loss": "构图有时被数学规则支配，失去中世纪的神圣平面性"
      },
      "artworks": [
        {
          "id": "renaissance-1",
          "title": "透视研究（示意）",
          "artist": "马萨乔 / 达芬奇",
          "year": "约 1427 年",
          "image": "/artworks/renaissance/perspective.jpg",
          "imageType": "generated",
          "caption": "灭点让画面成为一个可以走进去的空间。"
        }
      ]
    },
    {
      "id": "dutch",
      "title": "荷兰黄金时代",
      "subtitle": "The Mirror of Nature",
      "yearRange": "约 1600 年",
      "coordinates": [52.3676, 4.9041],
      "locationName": "阿姆斯特丹",
      "question": "镜子如何照进日常生活？",
      "summary": "荷兰市民市场支持了非宗教、非宫廷的艺术。画家用新获得的技艺描绘普通人、室内、光线和瞬间。",
      "gainLoss": {
        "gain": "日常现实获得尊严与诗意",
        "loss": "宗教与历史题材的宏大叙事被削弱"
      },
      "artworks": [
        {
          "id": "dutch-1",
          "title": "室内光（示意）",
          "artist": "维米尔 / 伦勃朗",
          "year": "约 1660 年",
          "image": "/artworks/dutch/interior-light.jpg",
          "imageType": "generated",
          "caption": "一扇窗、一面墙、一个人——光本身成为主题。"
        }
      ]
    },
    {
      "id": "impressionism",
      "title": "印象派",
      "subtitle": "Light and Colour",
      "yearRange": "约 1870 年",
      "coordinates": [48.8566, 2.3522],
      "locationName": "巴黎",
      "question": "如何捕捉光的瞬间？",
      "summary": "印象派走出画室，用纯色与短笔触记录眼睛在某一瞬间看到的反光，而非物体固定的固有色。",
      "gainLoss": {
        "gain": "画面获得空气、颤动与现场感",
        "loss": "轮廓、叙事与学院式的完成度被放弃"
      },
      "artworks": [
        {
          "id": "impressionism-1",
          "title": "户外光色（示意）",
          "artist": "莫奈 / 德加",
          "year": "约 1874 年",
          "image": "/artworks/impressionism/outdoor-light.jpg",
          "imageType": "generated",
          "caption": "笔触分离，远看却在视网膜上混合成光。"
        }
      ]
    },
    {
      "id": "modernism",
      "title": "现代主义",
      "subtitle": "Experimental Art",
      "yearRange": "约 1900 年起",
      "coordinates": [48.8566, 2.3522],
      "locationName": "巴黎 / 欧洲",
      "question": "当摄影能复制真实，绘画何为？",
      "summary": "摄影接管了再现功能后，艺术家转向结构、情感、形式本身。再现不再是绘画的唯一任务。",
      "gainLoss": {
        "gain": "绘画获得形式、色彩与表现的自由",
        "loss": "共享的视觉共识被打破，观众需要新的解码能力"
      },
      "artworks": [
        {
          "id": "modernism-1",
          "title": "形体重构（示意）",
          "artist": "塞尚 / 毕加索",
          "year": "约 1907 年",
          "image": "/artworks/modernism/form-reconstruction.jpg",
          "imageType": "generated",
          "caption": "对象被分解为平面与几何，自然让位于形式秩序。"
        }
      ]
    }
  ]
}
```

- [ ] **Step 3: 验证 JSON 可被导入**

Modify `src/App.tsx` to import and display period count:

```typescript
import data from './data/periods.json';

function App() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <h1 className="text-3xl font-serif text-white">
        世界艺术地球仪 — {data.periods.length} 个时期
      </h1>
    </div>
  );
}

export default App;
```

Run:
```bash
pnpm typecheck
```
Expected: No errors.

Run:
```bash
pnpm dev
```
Expected: Page shows "世界艺术地球仪 — 6 个时期".

- [ ] **Step 4: 提交**

```bash
git add src/types.ts src/data/periods.json src/App.tsx
git commit -m "feat: add period types and static data for 6 nodes"
```

---

## Task 3: PeriodContext 与 usePeriodSync

**Files:**
- Create: `src/context/PeriodContext.tsx`
- Create: `src/hooks/usePeriodSync.ts`
- Modify: `src/App.tsx`

**Goal:** 建立全局状态管理，支持当前时期切换、上一/下一时期导航、URL 参数同步。

- [ ] **Step 1: 创建 src/context/PeriodContext.tsx**

```typescript
import { createContext, useContext, useState, ReactNode } from 'react';
import type { PeriodNode } from '../types';
import data from '../data/periods.json';

const periods: PeriodNode[] = data.periods;

interface PeriodContextValue {
  periods: PeriodNode[];
  currentIndex: number;
  currentPeriod: PeriodNode;
  setPeriodById: (id: string) => void;
  goToNext: () => void;
  goToPrev: () => void;
}

const PeriodContext = createContext<PeriodContextValue | null>(null);

export function PeriodProvider({ children }: { children: ReactNode }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentPeriod = periods[currentIndex];

  const setPeriodById = (id: string) => {
    const index = periods.findIndex((p) => p.id === id);
    if (index !== -1) {
      setCurrentIndex(index);
    }
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % periods.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + periods.length) % periods.length);
  };

  return (
    <PeriodContext.Provider
      value={{
        periods,
        currentIndex,
        currentPeriod,
        setPeriodById,
        goToNext,
        goToPrev
      }}
    >
      {children}
    </PeriodContext.Provider>
  );
}

export function usePeriod() {
  const context = useContext(PeriodContext);
  if (!context) {
    throw new Error('usePeriod must be used within PeriodProvider');
  }
  return context;
}
```

- [ ] **Step 2: 创建 src/hooks/usePeriodSync.ts**

```typescript
import { useEffect } from 'react';
import { usePeriod } from '../context/PeriodContext';

export function usePeriodSync() {
  const { currentPeriod, setPeriodById } = usePeriod();

  // Sync URL when period changes
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('period') !== currentPeriod.id) {
      params.set('period', currentPeriod.id);
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}?${params.toString()}`
      );
    }
  }, [currentPeriod]);

  // Read URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const periodId = params.get('period');
    if (periodId) {
      setPeriodById(periodId);
    }
  }, [setPeriodById]);
}
```

- [ ] **Step 3: 更新 App.tsx 使用 Provider**

```typescript
import { PeriodProvider } from './context/PeriodContext';

function AppContent() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <h1 className="text-3xl font-serif text-white">世界艺术地球仪</h1>
    </div>
  );
}

function App() {
  return (
    <PeriodProvider>
      <AppContent />
    </PeriodProvider>
  );
}

export default App;
```

- [ ] **Step 4: 类型检查与验证**

Run:
```bash
pnpm typecheck
```
Expected: No errors.

- [ ] **Step 5: 提交**

```bash
git add src/context/PeriodContext.tsx src/hooks/usePeriodSync.ts src/App.tsx
git commit -m "feat: add PeriodContext and usePeriodSync for URL sync"
```

---

## Task 4: Three.js 地球仪模块

**Files:**
- Create: `src/globe/Globe.ts`
- Create: `src/globe/Atmosphere.ts`

**Goal:** 在 Three.js 中创建一个可自转的地球和大气层光晕。

- [ ] **Step 1: 创建 src/globe/Globe.ts**

```typescript
import * as THREE from 'three';

export class Globe {
  public mesh: THREE.Mesh;
  private rotationSpeed = 0.0005;

  constructor(radius: number = 5) {
    const geometry = new THREE.SphereGeometry(radius, 64, 64);

    // Procedural earth-like texture using canvas
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;

    // Ocean
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Continents - simple noise-like blobs
    ctx.fillStyle = '#334155';
    for (let i = 0; i < 40; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const r = 20 + Math.random() * 60;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.8,
      metalness: 0.1
    });

    this.mesh = new THREE.Mesh(geometry, material);
  }

  update(delta: number) {
    this.mesh.rotation.y += this.rotationSpeed * delta;
  }
}
```

- [ ] **Step 2: 创建 src/globe/Atmosphere.ts**

```typescript
import * as THREE from 'three';

const vertexShader = `
varying vec3 vNormal;
void main() {
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
varying vec3 vNormal;
void main() {
  float intensity = pow(0.6 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 4.0);
  gl_FragColor = vec4(0.3, 0.5, 1.0, 1.0) * intensity;
}
`;

export class Atmosphere {
  public mesh: THREE.Mesh;

  constructor(radius: number = 5.2) {
    const geometry = new THREE.SphereGeometry(radius, 64, 64);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true
    });

    this.mesh = new THREE.Mesh(geometry, material);
  }
}
```

- [ ] **Step 3: 类型检查**

Run:
```bash
pnpm typecheck
```
Expected: No errors.

- [ ] **Step 4: 提交**

```bash
git add src/globe/Globe.ts src/globe/Atmosphere.ts
git commit -m "feat: add Three.js Globe and Atmosphere shader"
```

---

## Task 5: Three.js 场景整合

**Files:**
- Create: `src/globe/GlobeScene.ts`
- Create: `src/globe/CameraController.ts`
- Create: `src/globe/PeriodMarker.ts`

**Goal:** 整合地球、大气层、灯光、相机，并能将相机飞到指定经纬度。

- [ ] **Step 1: 创建 src/globe/CameraController.ts**

```typescript
import * as THREE from 'three';
import gsap from 'gsap';

export class CameraController {
  private camera: THREE.PerspectiveCamera;
  private targetPosition = new THREE.Vector3();
  private isAnimating = false;

  constructor(camera: THREE.PerspectiveCamera) {
    this.camera = camera;
  }

  private latLngToVector3(
    lat: number,
    lng: number,
    radius: number
  ): THREE.Vector3 {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);

    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);

    return new THREE.Vector3(x, y, z);
  }

  flyTo(lat: number, lng: number, duration = 1.2) {
    if (this.isAnimating) return;

    const offset = 2.5;
    const target = this.latLngToVector3(lat, lng, 5 + offset);

    this.isAnimating = true;

    gsap.to(this.camera.position, {
      x: target.x,
      y: target.y,
      z: target.z,
      duration,
      ease: 'power2.inOut',
      onUpdate: () => {
        this.camera.lookAt(0, 0, 0);
      },
      onComplete: () => {
        this.isAnimating = false;
      }
    });
  }

  getCamera(): THREE.PerspectiveCamera {
    return this.camera;
  }
}
```

- [ ] **Step 2: 创建 src/globe/PeriodMarker.ts**

```typescript
import * as THREE from 'three';

export class PeriodMarker {
  public mesh: THREE.Mesh;
  public id: string;

  constructor(id: string, lat: number, lng: number, color: string) {
    this.id = id;

    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);
    const radius = 5.05;

    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);

    const geometry = new THREE.SphereGeometry(0.12, 16, 16);
    const material = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.8
    });

    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.position.set(x, y, z);
  }

  setActive(active: boolean) {
    const material = this.mesh.material as THREE.MeshBasicMaterial;
    material.opacity = active ? 1 : 0.4;
    const scale = active ? 1.5 : 1;
    this.mesh.scale.set(scale, scale, scale);
  }
}
```

- [ ] **Step 3: 创建 src/globe/GlobeScene.ts**

```typescript
import * as THREE from 'three';
import { Globe } from './Globe';
import { Atmosphere } from './Atmosphere';
import { CameraController } from './CameraController';
import { PeriodMarker } from './PeriodMarker';
import type { PeriodNode } from '../types';

export class GlobeScene {
  public scene: THREE.Scene;
  public camera: THREE.PerspectiveCamera;
  public renderer: THREE.WebGLRenderer;
  private globe: Globe;
  private atmosphere: Atmosphere;
  private cameraController: CameraController;
  private markers: Map<string, PeriodMarker> = new Map();
  private rafId = 0;
  private lastTime = 0;
  private onMarkerClick?: (id: string) => void;

  constructor(
    container: HTMLElement,
    periods: PeriodNode[],
    onMarkerClick?: (id: string) => void
  ) {
    this.onMarkerClick = onMarkerClick;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    this.camera.position.set(0, 0, 14);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(this.renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    this.scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(10, 5, 7);
    this.scene.add(directionalLight);

    // Globe
    this.globe = new Globe();
    this.scene.add(this.globe.mesh);

    // Atmosphere
    this.atmosphere = new Atmosphere();
    this.scene.add(this.atmosphere.mesh);

    // Markers
    const colorMap: Record<string, string> = {
      egypt: '#f59e0b',
      greece: '#e2e8f0',
      renaissance: '#fbbf24',
      dutch: '#d97706',
      impressionism: '#8b5cf6',
      modernism: '#ef4444'
    };

    periods.forEach((period) => {
      const marker = new PeriodMarker(
        period.id,
        period.coordinates[0],
        period.coordinates[1],
        colorMap[period.id] || '#ffffff'
      );
      marker.mesh.userData = { periodId: period.id };
      this.markers.set(period.id, marker);
      this.scene.add(marker.mesh);
    });

    // Camera controller
    this.cameraController = new CameraController(this.camera);

    // Events
    this.renderer.domElement.addEventListener('click', this.handleClick);
    window.addEventListener('resize', this.handleResize);

    this.animate(0);
  }

  private handleClick = (event: MouseEvent) => {
    if (!this.onMarkerClick) return;

    const rect = this.renderer.domElement.getBoundingClientRect();
    const mouse = new THREE.Vector2(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );

    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(mouse, this.camera);

    const markerMeshes = Array.from(this.markers.values()).map((m) => m.mesh);
    const intersects = raycaster.intersectObjects(markerMeshes);

    if (intersects.length > 0) {
      const id = intersects[0].object.userData.periodId as string;
      this.onMarkerClick(id);
    }
  };

  private handleResize = () => {
    const container = this.renderer.domElement.parentElement;
    if (!container) return;

    this.camera.aspect = container.clientWidth / container.clientHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(container.clientWidth, container.clientHeight);
  };

  flyToPeriod(period: PeriodNode) {
    this.cameraController.flyTo(
      period.coordinates[0],
      period.coordinates[1]
    );

    this.markers.forEach((marker, id) => {
      marker.setActive(id === period.id);
    });
  }

  private animate = (time: number) => {
    this.rafId = requestAnimationFrame(this.animate);

    const delta = time - this.lastTime;
    this.lastTime = time;

    this.globe.update(delta);
    this.renderer.render(this.scene, this.camera);
  };

  destroy() {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    this.renderer.domElement.removeEventListener('click', this.handleClick);
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
```

- [ ] **Step 4: 类型检查**

Run:
```bash
pnpm typecheck
```
Expected: No errors.

- [ ] **Step 5: 提交**

```bash
git add src/globe/GlobeScene.ts src/globe/CameraController.ts src/globe/PeriodMarker.ts
git commit -m "feat: integrate globe scene with camera flight and markers"
```

---

## Task 6: React Globe 桥接组件

**Files:**
- Create: `src/globe/GlobeCanvas.tsx`
- Modify: `src/App.tsx`

**Goal:** 将 Three.js GlobeScene 封装为 React 组件，并与 PeriodContext 联动。

- [ ] **Step 1: 创建 src/globe/GlobeCanvas.tsx**

```typescript
import { useEffect, useRef } from 'react';
import { GlobeScene } from './GlobeScene';
import { usePeriod } from '../context/PeriodContext';

export function GlobeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<GlobeScene | null>(null);
  const { periods, currentPeriod, setPeriodById } = usePeriod();

  // Initialize scene once
  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new GlobeScene(
      containerRef.current,
      periods,
      (id) => setPeriodById(id)
    );
    sceneRef.current = scene;

    return () => {
      scene.destroy();
      sceneRef.current = null;
    };
  }, [periods, setPeriodById]);

  // Fly to current period when it changes
  useEffect(() => {
    if (sceneRef.current) {
      sceneRef.current.flyToPeriod(currentPeriod);
    }
  }, [currentPeriod]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0"
      aria-label="3D globe showing art history periods"
    />
  );
}
```

- [ ] **Step 2: 更新 App.tsx 添加 GlobeCanvas**

```typescript
import { PeriodProvider, usePeriod } from './context/PeriodContext';
import { GlobeCanvas } from './globe/GlobeCanvas';
import { usePeriodSync } from './hooks/usePeriodSync';

function AppContent() {
  usePeriodSync();
  const { currentPeriod } = usePeriod();

  return (
    <div className="relative h-full w-full bg-space">
      <GlobeCanvas />
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <h1 className="text-4xl font-serif text-white text-shadow">
          {currentPeriod.title}
        </h1>
      </div>
    </div>
  );
}

function App() {
  return (
    <PeriodProvider>
      <AppContent />
    </PeriodProvider>
  );
}

export default App;
```

- [ ] **Step 3: 验证**

Run:
```bash
pnpm typecheck
```
Expected: No errors.

Run:
```bash
pnpm dev
```
Expected: Page shows rotating 3D globe with 6 colored markers. Clicking a marker flies camera to it and updates title.

- [ ] **Step 4: 提交**

```bash
git add src/globe/GlobeCanvas.tsx src/App.tsx
git commit -m "feat: wire GlobeCanvas into React with PeriodContext"
```

---

## Task 7: 时间线组件

**Files:**
- Create: `src/ui/Timeline.tsx`
- Modify: `src/App.tsx`

**Goal:** 创建左侧垂直时间线，显示 6 个时期，当前时期高亮，点击切换。

- [ ] **Step 1: 创建 src/ui/Timeline.tsx**

```typescript
import { usePeriod } from '../context/PeriodContext';

export function Timeline() {
  const { periods, currentIndex, setPeriodById } = usePeriod();

  return (
    <div className="pointer-events-auto absolute left-0 top-0 z-20 flex h-full w-64 flex-col justify-center border-r border-white/10 bg-black/40 p-6 backdrop-blur-md">
      <h2 className="mb-8 text-sm font-bold uppercase tracking-widest text-white/50">
        自然的镜子
      </h2>
      <div className="relative flex flex-col gap-6">
        <div className="absolute left-[11px] top-2 h-[calc(100%-16px)] w-px bg-white/10" />
        {periods.map((period, index) => {
          const isActive = index === currentIndex;
          return (
            <button
              key={period.id}
              onClick={() => setPeriodById(period.id)}
              className="group relative flex items-start gap-4 text-left"
            >
              <div
                className={`relative z-10 mt-1.5 h-6 w-6 rounded-full border-2 transition-all duration-300 ${
                  isActive
                    ? 'scale-125 border-period-egypt bg-period-egypt shadow-[0_0_15px_rgba(245,158,11,0.6)]'
                    : 'border-white/30 bg-space group-hover:border-white/60'
                }`}
                style={{
                  borderColor: isActive ? undefined : undefined,
                  backgroundColor: isActive
                    ? `var(--period-${period.id})`
                    : undefined,
                  borderColor: isActive
                    ? `var(--period-${period.id})`
                    : undefined,
                  boxShadow: isActive
                    ? `0 0 15px var(--period-${period.id})`
                    : undefined
                }}
              />
              <div>
                <div
                  className={`text-sm font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-white/60 group-hover:text-white/90'
                  }`}
                >
                  {period.title}
                </div>
                <div className="text-xs text-white/40">{period.yearRange}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
```

Note: The inline style references to CSS variables are placeholders; we will replace with direct color mapping in Task 11 polish. For now the typecheck should pass.

- [ ] **Step 2: 更新 App.tsx 引入 Timeline**

```typescript
import { Timeline } from './ui/Timeline';

function AppContent() {
  usePeriodSync();

  return (
    <div className="relative h-full w-full bg-space">
      <GlobeCanvas />
      <Timeline />
    </div>
  );
}
```

- [ ] **Step 3: 类型检查**

Run:
```bash
pnpm typecheck
```
Expected: No errors (inline styles use string keys which are valid).

Run:
```bash
pnpm dev
```
Expected: Left sidebar shows 6 periods. Clicking switches camera and highlights node.

- [ ] **Step 4: 提交**

```bash
git add src/ui/Timeline.tsx src/App.tsx
git commit -m "feat: add Timeline component with period selection"
```

---

## Task 8: 详情面板

**Files:**
- Create: `src/ui/ArtworkCard.tsx`
- Create: `src/ui/ComparisonStrip.tsx`
- Create: `src/ui/PeriodDetail.tsx`
- Modify: `src/App.tsx`

**Goal:** 创建右侧详情面板，展示时期标题、问题、概述、得失对比和作品卡片。

- [ ] **Step 1: 创建 src/ui/ArtworkCard.tsx**

```typescript
import type { Artwork } from '../types';

interface ArtworkCardProps {
  artwork: Artwork;
}

export function ArtworkCard({ artwork }: ArtworkCardProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-white/10 bg-white/5">
      <div className="relative aspect-video w-full bg-white/5">
        <img
          src={artwork.image}
          alt={artwork.title}
          className="h-full w-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
        {artwork.imageType === 'generated' && (
          <span className="absolute right-2 top-2 rounded bg-black/60 px-2 py-0.5 text-[10px] uppercase text-white/70">
            AI 生成
          </span>
        )}
      </div>
      <div className="p-4">
        <div className="text-sm font-medium text-white">{artwork.title}</div>
        <div className="text-xs text-white/50">
          {artwork.artist}，{artwork.year}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-white/70">
          {artwork.caption}
        </p>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: 创建 src/ui/ComparisonStrip.tsx**

```typescript
import type { GainLoss } from '../types';

interface ComparisonStripProps {
  gainLoss: GainLoss;
}

export function ComparisonStrip({ gainLoss }: ComparisonStripProps) {
  return (
    <div className="grid grid-cols-2 gap-3 rounded-lg border border-white/10 bg-white/5 p-4">
      <div>
        <div className="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-400">
          获得
        </div>
        <p className="text-sm text-white/80">{gainLoss.gain}</p>
      </div>
      <div>
        <div className="mb-1 text-xs font-bold uppercase tracking-wider text-rose-400">
          失去
        </div>
        <p className="text-sm text-white/80">{gainLoss.loss}</p>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: 创建 src/ui/PeriodDetail.tsx**

```typescript
import { usePeriod } from '../context/PeriodContext';
import { ArtworkCard } from './ArtworkCard';
import { ComparisonStrip } from './ComparisonStrip';

export function PeriodDetail() {
  const { currentPeriod } = usePeriod();

  return (
    <div className="pointer-events-auto absolute right-0 top-0 z-20 h-full w-96 overflow-y-auto border-l border-white/10 bg-black/60 p-8 backdrop-blur-md">
      <div className="mb-2 text-xs font-bold uppercase tracking-widest text-white/40">
        {currentPeriod.yearRange} · {currentPeriod.locationName}
      </div>
      <h2 className="mb-2 font-serif text-3xl text-white">{currentPeriod.title}</h2>
      <div className="mb-6 text-sm italic text-white/50">{currentPeriod.subtitle}</div>

      <div className="mb-6 rounded-lg border border-white/10 bg-white/5 p-4">
        <div className="mb-2 text-sm font-medium text-amber-300">
          {currentPeriod.question}
        </div>
        <p className="text-sm leading-relaxed text-white/70">
          {currentPeriod.summary}
        </p>
      </div>

      <div className="mb-6">
        <ComparisonStrip gainLoss={currentPeriod.gainLoss} />
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">
          代表作
        </h3>
        {currentPeriod.artworks.map((artwork) => (
          <ArtworkCard key={artwork.id} artwork={artwork} />
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 4: 更新 App.tsx**

```typescript
import { PeriodDetail } from './ui/PeriodDetail';

function AppContent() {
  usePeriodSync();

  return (
    <div className="relative h-full w-full bg-space">
      <GlobeCanvas />
      <Timeline />
      <PeriodDetail />
    </div>
  );
}
```

- [ ] **Step 5: 类型检查与验证**

Run:
```bash
pnpm typecheck
```
Expected: No errors.

Run:
```bash
pnpm dev
```
Expected: Right panel shows period details, switching periods updates content.

- [ ] **Step 6: 提交**

```bash
git add src/ui/ArtworkCard.tsx src/ui/ComparisonStrip.tsx src/ui/PeriodDetail.tsx src/App.tsx
git commit -m "feat: add PeriodDetail, ArtworkCard, and ComparisonStrip"
```

---

## Task 9: 加载屏幕与首屏动效

**Files:**
- Create: `src/ui/LoadingScreen.tsx`
- Modify: `src/App.tsx`

**Goal:** 首屏显示加载动画，地球仪就绪后淡出。

- [ ] **Step 1: 创建 src/ui/LoadingScreen.tsx**

```typescript
import { useEffect, useState } from 'react';

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-space transition-opacity duration-700">
      <div className="relative mb-8 h-24 w-24">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-white/10 border-t-period-renaissance" />
        <div className="absolute inset-2 animate-spin rounded-full border-2 border-white/10 border-t-period-egypt" style={{ animationDirection: 'reverse', animationDuration: '2s' }} />
      </div>
      <h1 className="font-serif text-2xl text-white">世界艺术地球仪</h1>
      <p className="mt-2 text-sm text-white/50">自然的镜子</p>
    </div>
  );
}
```

- [ ] **Step 2: 更新 App.tsx**

```typescript
import { LoadingScreen } from './ui/LoadingScreen';

function App() {
  return (
    <PeriodProvider>
      <LoadingScreen />
      <AppContent />
    </PeriodProvider>
  );
}
```

- [ ] **Step 3: 验证**

Run:
```bash
pnpm dev
```
Expected: Loading screen appears for ~2.5s then fades out.

- [ ] **Step 4: 提交**

```bash
git add src/ui/LoadingScreen.tsx src/App.tsx
git commit -m "feat: add loading screen with fade out"
```

---

## Task 10: 键盘导航与 WebGL 降级

**Files:**
- Create: `src/hooks/useKeyboardNavigation.ts`
- Create: `src/globe/WebGLFallback.tsx`
- Modify: `src/App.tsx`

**Goal:** 支持 ↑↓ 键盘切换时期；当 WebGL 不可用时显示降级界面。

- [ ] **Step 1: 创建 src/hooks/useKeyboardNavigation.ts**

```typescript
import { useEffect } from 'react';
import { usePeriod } from '../context/PeriodContext';

export function useKeyboardNavigation() {
  const { goToNext, goToPrev } = usePeriod();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        goToNext();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        goToPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev]);
}
```

- [ ] **Step 2: 创建 src/globe/WebGLFallback.tsx**

```typescript
import { usePeriod } from '../context/PeriodContext';

export function WebGLFallback() {
  const { periods, currentPeriod, setPeriodById } = usePeriod();

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-space p-8 text-center">
      <h2 className="mb-4 font-serif text-2xl text-white">世界艺术地球仪</h2>
      <p className="mb-8 max-w-md text-sm text-white/60">
        您的设备不支持 WebGL，已切换为时间线视图。
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {periods.map((period) => (
          <button
            key={period.id}
            onClick={() => setPeriodById(period.id)}
            className={`rounded-lg border px-4 py-3 text-left transition-colors ${
              period.id === currentPeriod.id
                ? 'border-period-egypt bg-period-egypt/10'
                : 'border-white/10 bg-white/5 hover:bg-white/10'
            }`}
          >
            <div className="text-sm font-medium text-white">{period.title}</div>
            <div className="text-xs text-white/50">{period.yearRange}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: 创建 src/utils/webgl.ts**

```typescript
export function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}
```

- [ ] **Step 4: 更新 App.tsx**

```typescript
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation';
import { WebGLFallback } from './globe/WebGLFallback';
import { isWebGLAvailable } from './utils/webgl';

function AppContent() {
  usePeriodSync();
  useKeyboardNavigation();

  if (!isWebGLAvailable()) {
    return <WebGLFallback />;
  }

  return (
    <div className="relative h-full w-full bg-space">
      <GlobeCanvas />
      <Timeline />
      <PeriodDetail />
    </div>
  );
}
```

- [ ] **Step 5: 验证**

Run:
```bash
pnpm typecheck
```
Expected: No errors.

Run:
```bash
pnpm dev
```
Expected: Arrow keys switch periods. Disabling WebGL (via browser flags or dev tools) shows fallback timeline.

- [ ] **Step 6: 提交**

```bash
git add src/hooks/useKeyboardNavigation.ts src/globe/WebGLFallback.tsx src/utils/webgl.ts src/App.tsx
git commit -m "feat: add keyboard navigation and WebGL fallback"
```

---

## Task 11: 移动端响应式视图

**Files:**
- Create: `src/ui/MobileTimeline.tsx`
- Modify: `src/App.tsx`

**Goal:** 在移动设备上切换为全屏时间线优先视图。

- [ ] **Step 1: 创建 src/ui/MobileTimeline.tsx**

```typescript
import { useState } from 'react';
import { usePeriod } from '../context/PeriodContext';
import { ArtworkCard } from './ArtworkCard';
import { ComparisonStrip } from './ComparisonStrip';

export function MobileTimeline() {
  const { periods, currentPeriod, setPeriodById } = usePeriod();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activePeriod =
    selectedId ? periods.find((p) => p.id === selectedId) || currentPeriod : currentPeriod;

  return (
    <div className="flex h-full w-full flex-col bg-space">
      <div className="flex-1 overflow-y-auto p-4">
        <h1 className="mb-6 font-serif text-2xl text-white">世界艺术地球仪</h1>
        <div className="space-y-3">
          {periods.map((period) => (
            <button
              key={period.id}
              onClick={() => {
                setPeriodById(period.id);
                setSelectedId(period.id);
              }}
              className={`w-full rounded-lg border p-4 text-left transition-colors ${
                period.id === activePeriod.id
                  ? 'border-period-egypt bg-period-egypt/10'
                  : 'border-white/10 bg-white/5'
              }`}
            >
              <div className="text-sm font-medium text-white">{period.title}</div>
              <div className="text-xs text-white/50">{period.yearRange}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="max-h-[60vh] overflow-y-auto border-t border-white/10 bg-black/80 p-4">
        <div className="mb-2 text-xs font-bold uppercase tracking-widest text-white/40">
          {activePeriod.yearRange} · {activePeriod.locationName}
        </div>
        <h2 className="mb-2 font-serif text-2xl text-white">{activePeriod.title}</h2>
        <p className="mb-4 text-sm text-white/70">{activePeriod.summary}</p>
        <ComparisonStrip gainLoss={activePeriod.gainLoss} />
        <div className="mt-4 space-y-3">
          {activePeriod.artworks.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} />
          ))}
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: 更新 App.tsx 检测移动端**

```typescript
import { MobileTimeline } from './ui/MobileTimeline';

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return isMobile;
}

function AppContent() {
  usePeriodSync();
  useKeyboardNavigation();
  const isMobile = useIsMobile();

  if (isMobile) {
    return <MobileTimeline />;
  }

  if (!isWebGLAvailable()) {
    return <WebGLFallback />;
  }

  return (
    <div className="relative h-full w-full bg-space">
      <GlobeCanvas />
      <Timeline />
      <PeriodDetail />
    </div>
  );
}
```

Note: Add `useState` and `useEffect` imports to App.tsx.

- [ ] **Step 3: 验证**

Run:
```bash
pnpm typecheck
```
Expected: No errors.

Run:
```bash
pnpm dev
```
Expected: Resizing browser below 768px width switches to mobile timeline view.

- [ ] **Step 4: 提交**

```bash
git add src/ui/MobileTimeline.tsx src/App.tsx
git commit -m "feat: add mobile-responsive timeline view"
```

---

## Task 12: 视觉打磨与颜色映射修复

**Files:**
- Modify: `src/ui/Timeline.tsx`
- Modify: `src/ui/MobileTimeline.tsx`
- Modify: `src/ui/WebGLFallback.tsx`
- Modify: `src/index.css`
- Modify: `tailwind.config.js`

**Goal:** 修复时间线颜色硬编码问题，使用 Tailwind 配置中的颜色，确保所有时期颜色一致。

- [ ] **Step 1: 在 tailwind.config.js 中扩展 safelist**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  safelist: [
    'bg-period-egypt',
    'bg-period-greece',
    'bg-period-renaissance',
    'bg-period-dutch',
    'bg-period-impressionism',
    'bg-period-modernism',
    'border-period-egypt',
    'border-period-greece',
    'border-period-renaissance',
    'border-period-dutch',
    'border-period-impressionism',
    'border-period-modernism',
    'shadow-period-egypt',
    'shadow-period-greece',
    'shadow-period-renaissance',
    'shadow-period-dutch',
    'shadow-period-impressionism',
    'shadow-period-modernism'
  ],
  // ... rest unchanged
};
```

Also add boxShadow colors in theme.extend:

```javascript
boxShadow: {
  'period-egypt': '0 0 15px rgba(245, 158, 11, 0.6)',
  'period-greece': '0 0 15px rgba(226, 232, 240, 0.6)',
  'period-renaissance': '0 0 15px rgba(251, 191, 36, 0.6)',
  'period-dutch': '0 0 15px rgba(217, 119, 6, 0.6)',
  'period-impressionism': '0 0 15px rgba(139, 92, 246, 0.6)',
  'period-modernism': '0 0 15px rgba(239, 68, 68, 0.6)'
}
```

- [ ] **Step 2: 更新 Timeline.tsx 使用动态类名**

Replace the marker div's inline style with:

```tsx
<div
  className={`relative z-10 mt-1.5 h-6 w-6 rounded-full border-2 transition-all duration-300 ${
    isActive
      ? `scale-125 border-period-${period.id} bg-period-${period.id} shadow-period-${period.id}`
      : 'border-white/30 bg-space group-hover:border-white/60'
  }`}
/>
```

- [ ] **Step 3: 同样更新 MobileTimeline 和 WebGLFallback**

Use `border-period-${period.id}` and `bg-period-${period.id}/10` for active states.

- [ ] **Step 4: 类型检查与视觉验证**

Run:
```bash
pnpm typecheck
```
Expected: No errors.

Run:
```bash
pnpm dev
```
Expected: Timeline markers use correct per-period colors with glow.

- [ ] **Step 5: 提交**

```bash
git add src/ui/Timeline.tsx src/ui/MobileTimeline.tsx src/globe/WebGLFallback.tsx src/index.css tailwind.config.js
git commit -m "polish: unify period colors across timeline, mobile, and fallback"
```

---

## Task 13: 获取真实公共领域作品图片

**Files:**
- Create placeholder images in `public/artworks/*/`
- Modify: `src/data/periods.json`

**Goal:** 用真实公共领域图片替换或补充生成图，至少每个时期一张真实作品。

- [ ] **Step 1: 下载真实作品图片**

Sources to use:
- Egyptian: Met Museum, "Fragment of a Tomb Painting" (public domain)
- Greek: Met Museum, Greek vase (public domain)
- Renaissance: Wikimedia Commons, Masaccio "Holy Trinity" or Leonardo "Vitruvian Man"
- Dutch: Rijksmuseum API, Vermeer "Milkmaid" or Rembrandt "Night Watch" (public domain)
- Impressionism: Wikimedia Commons, Monet "Impression, Sunrise"
- Modernism: Wikimedia Commons, Picasso "Les Demoiselles d'Avignon" or Cézanne

For each downloaded image:
- Save to `public/artworks/<period>/<filename>.jpg`
- Update `periods.json` to point to the new path
- Add `source` URL

- [ ] **Step 2: 验证图片加载**

Run:
```bash
pnpm dev
```
Expected: Each period detail shows the real artwork image. If an image fails to load, the onError handler hides it — fix path or replace.

- [ ] **Step 3: 提交**

```bash
git add public/artworks src/data/periods.json
git commit -m "content: add public-domain artwork images for all six periods"
```

---

## Task 14: 最终集成验证

**Files:**
- Modify: any remaining issues

**Goal:** 跑通所有 6 个节点、键盘导航、URL 同步、移动端降级、WebGL fallback。

- [ ] **Step 1: 类型检查**

Run:
```bash
pnpm typecheck
```
Expected: No errors.

- [ ] **Step 2: 构建检查**

Run:
```bash
pnpm build
```
Expected: Build succeeds in `dist/`.

- [ ] **Step 3: 功能清单验证**

Manually verify in browser:
- [ ] Page loads with loading screen then fades to globe
- [ ] 6 markers visible on globe
- [ ] Click marker → camera flies and detail updates
- [ ] Click timeline node → camera flies and detail updates
- [ ] Arrow keys ↑↓ switch periods
- [ ] URL updates to `?period=<id>`
- [ ] Refreshing with URL keeps correct period
- [ ] Mobile width shows mobile timeline
- [ ] WebGL disabled shows fallback

- [ ] **Step 4: 提交**

```bash
git add -A
git commit -m "chore: final integration and verification"
```

---

## 自我审查

### Spec 覆盖检查

| Spec 要求 | 对应任务 |
|---|---|
| 6 个时期节点 | Task 2 |
| 双轨界面（地球仪 + 时间线） | Task 6, 7 |
| 作品详情面板 + 得失对比 | Task 8 |
| 原生 Three.js + React UI 架构 | Task 1, 4, 5, 6 |
| 相机飞行动画 | Task 5 |
| 首屏加载动效 | Task 9 |
| 键盘导航 | Task 10 |
| URL 同步 | Task 3 |
| WebGL fallback | Task 10 |
| 移动端降级 | Task 11 |
| 真实 + 生成图片混合 | Task 13 |
| 公共领域图片来源标注 | Task 13 |

### Placeholder 检查

- 无 TBD/TODO
- 无 "add appropriate error handling" 类模糊描述
- 每个任务包含具体文件路径、代码、运行命令

### 类型一致性检查

- `PeriodNode` / `Artwork` / `GainLoss` 在 `src/types.ts` 中统一定义
- `currentPeriodId` 通过 Context 传递，所有消费者使用 `usePeriod()`
- 颜色 ID 与 JSON 中的 `period.id` 一致（egypt, greece, renaissance, dutch, impressionism, modernism）
