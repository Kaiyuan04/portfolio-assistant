# Linear 风格设计系统

## 设计理念

Linear 设计风格是 2025 年最流行的设计趋势之一。它以暗色背景为基础，结合渐变、模糊、动态流光、极细描边、微噪点、外发光等视觉元素，并辅以流畅克制的微动效。

**核心关键词：** 锋锐、高级、克制、未来感、专业

这种风格追求一种"神秘的高级感"，让人感觉这是一个来自未来的设计工具，而不是一个普通的作品集网站。

---

## 色彩系统

### 主色调

| 用途 | 色值 | 说明 |
|------|------|------|
| 深色背景 | `#0A0A0B` | 近黑，略带暖调 |
| 次深色背景 | `#1A1A1A` | 卡片背景 |
| 边框色 | `rgba(255,255,255,0.06)` | 极细描边 |
| 主强调色 | `#6366F1` | Indigo 紫 |
| 次强调色 | `#818CF8` | 浅紫 |
| 渐变起点 | `#8B5CF6` | 紫色 |
| 渐变中点 | `#3B82F6` | 蓝色 |
| 渐变终点 | `#06B6D4` | 青色 |

### 标志性渐变

```css
/* Linear 标志性的紫→蓝→青渐变 */
.linear-gradient {
  background: linear-gradient(
    135deg,
    #8B5CF6 0%,
    #3B82F6 50%,
    #06B6D4 100%
  );
  background-size: 200% 200%;
  animation: gradientShift 8s ease infinite;
}

@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}
```

### 功能色

| 用途 | 色值 | 说明 |
|------|------|------|
| 成功 | `#10B981` | 翡翠绿 |
| 警告 | `#F59E0B` | 琥珀黄 |
| 错误 | `#EF4444` | 亮红 |
| 信息 | `#3B82F6` | 科技蓝 |

### 发光效果

```css
/* 紫色外发光 */
.glow-purple {
  box-shadow: 
    0 0 20px rgba(139, 92, 246, 0.3),
    0 0 40px rgba(139, 92, 246, 0.1);
}

/* 蓝色外发光 */
.glow-blue {
  box-shadow: 
    0 0 20px rgba(59, 130, 246, 0.3),
    0 0 40px rgba(59, 130, 246, 0.1);
}
```

---

## 字体系统

### 字体选择

| 类型 | 字体 | 备用字体 | 用途 |
|------|------|----------|------|
| 标题 | Inter | -apple-system, sans-serif | 所有标题，字重 700-800 |
| 正文 | Inter | -apple-system, sans-serif | 正文内容，字重 400 |
| 代码 | JetBrains Mono | 'Fira Code', monospace | 代码、技术标签 |

### 字体比例

```css
/* 使用 1.25 比例，但字号更大更醒目 */
--font-size-h1: 3.5rem;    /* 56px - 英雄标题 */
--font-size-h2: 2.5rem;     /* 40px - 章节标题 */
--font-size-h3: 1.5rem;     /* 24px - 小标题 */
--font-size-h4: 1.125rem;   /* 18px - 卡片标题 */
--font-size-body: 1rem;     /* 16px - 正文 */
--font-size-small: 0.875rem; /* 14px - 注释 */
--font-size-tiny: 0.75rem;   /* 12px - 标签 */

/* 字重更粗，更醒目 */
--font-weight-bold: 800;
--font-weight-semibold: 600;
--font-weight-medium: 500;
--font-weight-regular: 400;

/* 紧凑的行高 */
--line-height-tight: 1.1;
--line-height-normal: 1.4;
```

---

## 排版规范

### 间距系统

```css
/* 8px 基础单位，但间距更大 */
--space-xs: 4px;
--space-sm: 8px;
--space-md: 16px;
--space-lg: 24px;
--space-xl: 32px;
--space-2xl: 48px;
--space-3xl: 72px;
--space-4xl: 96px;
--space-5xl: 128px;
```

### 布局特点

1. **大留白**：英雄区域占满视口，内容区域居中
2. **极细边框**：1px 半透明边框代替阴影
3. **网格宽松**：12 栏网格，间距 24-32px
4. **视觉焦点**：渐变和大字体制造焦点

---

## 视觉效果

### 边框

```css
/* Linear 标志性的极细边框 */
.element {
  border: 1px solid rgba(255, 255, 255, 0.06);
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(12px);
}
```

### 圆角

```css
/* 圆角较小，更锐利 */
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-xl: 16px;
```

### 噪点纹理

```css
/* 微噪点增加质感 */
.noise-texture::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  opacity: 0.03;
  pointer-events: none;
}
```

### 背景渐变光效

```css
/* 大面积渐变光效背景 */
.hero-bg {
  background: 
    radial-gradient(ellipse 80% 50% at 50% -20%, rgba(139, 92, 246, 0.15), transparent),
    radial-gradient(ellipse 60% 40% at 80% 50%, rgba(59, 130, 246, 0.1), transparent),
    var(--bg-dark);
}
```

---

## 交互效果

### 过渡动画

```css
/* Linear 标志性的缓动函数 */
.transition-linear {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.transition-smooth {
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
```

### 悬停效果

```css
/* 边框发光效果 */
.card:hover {
  border-color: rgba(139, 92, 246, 0.3);
  box-shadow: 0 0 30px rgba(139, 92, 246, 0.2);
}

/* 文字颜色渐变 */
.text-hover:hover {
  background: linear-gradient(90deg, #8B5CF6, #3B82F6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

### 特殊动画

```css
/* 呼吸光效 */
@keyframes breathe {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}

/* 打字机效果 */
@keyframes typing {
  from { width: 0; }
  to { width: 100%; }
}
```

---

## 组件清单

### 1. 导航栏

```html
<nav class="linear-nav">
  <div class="nav-logo">
    <span class="logo-mark">◈</span>
    <span class="logo-text">姓名</span>
  </div>
  <div class="nav-links">
    <a href="#works">作品</a>
    <a href="#about">关于</a>
    <a href="#contact" class="nav-cta">
      <span>联系我</span>
      <svg width="12" height="12" viewBox="0 0 12 12">
        <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" fill="none"/>
      </svg>
    </a>
  </div>
</nav>
```

### 2. 英雄区域

```html
<section class="hero">
  <div class="hero-bg-glow"></div>
  <div class="hero-content">
    <h1>你好，我是<span class="gradient-text">设计师</span></h1>
    <p class="hero-subtitle">专注产品设计，创造卓越体验</p>
    <div class="hero-cta">
      <button class="btn-primary">
        <span>查看作品</span>
        <svg width="16" height="16" viewBox="0 0 16 16">
          <path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" fill="none"/>
        </svg>
      </button>
      <button class="btn-secondary">下载简历</button>
    </div>
  </div>
  <div class="hero-decoration">
    <!-- 渐变光效装饰 -->
  </div>
</section>
```

### 3. 作品卡片

```html
<div class="work-card">
  <div class="work-image">
    <img src="..." alt="作品名称">
    <div class="work-overlay">
      <span class="view-icon">◈</span>
    </div>
  </div>
  <div class="work-info">
    <span class="work-category">UI设计</span>
    <h3>作品名称</h3>
    <p class="work-desc">简短描述...</p>
  </div>
</div>
```

### 4. 关于区域

```html
<section id="about" class="about-section">
  <div class="about-card">
    <div class="about-avatar"></div>
    <div class="about-text">
      <h2>关于我</h2>
      <p>个人简介...</p>
      <div class="about-links">
        <a href="#">Behance</a>
        <a href="#">Dribbble</a>
        <a href="#">LinkedIn</a>
      </div>
    </div>
  </div>
</section>
```

### 5. 联系方式

```html
<section id="contact" class="contact-section">
  <h2>开始合作</h2>
  <p class="contact-subtitle">有项目想法？联系我吧</p>
  <a href="mailto:email@example.com" class="contact-btn">
    <span>email@example.com</span>
    <svg width="16" height="16" viewBox="0 0 16 16">
      <path d="M1 8h14M8 1l7 7-7 7" stroke="currentColor" fill="none"/>
    </svg>
  </a>
</section>
```

---

## 动画规范

| 动画类型 | 时长 | 缓动函数 | 用途 |
|----------|------|----------|------|
| 微交互 | 150-200ms | cubic-bezier(0.16, 1, 0.3, 1) | 按钮、标签 |
| 页面过渡 | 300-400ms | cubic-bezier(0.16, 1, 0.3, 1) | 区块切换 |
| 入场动画 | 500-800ms | cubic-bezier(0.16, 1, 0.3, 1) | 元素出现 |
| 渐变流动 | 6-10s | linear | 背景装饰 |
| 光效呼吸 | 3-5s | ease-in-out | 发光元素 |

---

## 设计检查清单

- [ ] 深色背景营造高级感
- [ ] 渐变色使用克制但醒目
- [ ] 极细边框营造精致感
- [ ] 发光效果增加层次
- [ ] 动画流畅且有克制
- [ ] 噪点纹理增加质感
- [ ] 移动端适配良好

---

## 参考案例

1. **Linear 官方主页** - https://linear.app
2. **Vercel 主页** - 深色+渐变设计
3. **Raycast 主页** - 极简+动效
4. **Framer 主页** - 深色系现代设计