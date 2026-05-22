# Figma 风格设计系统

## 设计理念

Figma 的设计风格代表了现代、活力、专业的设计工具美学。它充满色彩却不杂乱，专业却不冷漠，充满动感和创造力。

**核心关键词：** 活力、多彩、现代、专业、动感激趣

---

## 色彩系统

### 主色调

| 用途 | 色值 | 说明 |
|------|------|------|
| 主色 | `#1ABCFE` | Figma 蓝 |
| 次要色 | `#0ACF83` | 清新绿 |
| 强调色 1 | `#FF7262` | 珊瑚红 |
| 强调色 2 | `#A259FF` | 活力紫 |
| 强调色 3 | `#F24E1E` | 热情橙 |
| 强调色 4 | `#FFAB00` | 明快黄 |
| 深色背景 | `#1E1E1E` | 深灰背景 |
| 浅色背景 | `#FFFFFF` | 纯白背景 |

### 渐变色（标志性）

```css
/* Figma 标志性的多彩渐变 */
.figma-gradient {
  background: linear-gradient(
    135deg,
    #F24E1E 0%,
    #A259FF 25%,
    #0ACF83 50%,
    #FF7262 75%,
    #1ABCFE 100%
  );
}

/* 局部渐变 */
.section-gradient {
  background: linear-gradient(180deg, #1ABCFE 0%, #A259FF 100%);
}
```

### 功能色

| 用途 | 色值 | 说明 |
|------|------|------|
| 成功 | `#0ACF83` | Figma 绿 |
| 警告 | `#FFAB00` | 明快黄 |
| 错误 | `#F24E1E` | 热情红 |
| 信息 | `#1ABCFE` | 科技蓝 |

---

## 字体系统

### 字体选择

| 类型 | 字体 | 备用字体 | 用途 |
|------|------|----------|------|
| 标题 | Inter | -apple-system, sans-serif | 所有标题 |
| 正文 | Inter | -apple-system, sans-serif | 正文内容 |
| 代码 | JetBrains Mono | 'Fira Code', monospace | 代码展示 |

### 字体比例

```css
/* 基于 1.25 比例，与 Notion 相同但更粗 */
--font-size-h1: 3rem;      /* 48px - 英雄标题 */
--font-size-h2: 2.25rem;   /* 36px - 章节标题 */
--font-size-h3: 1.5rem;    /* 24px - 小标题 */
--font-size-h4: 1.125rem;  /* 18px - 卡片标题 */
--font-size-body: 1rem;    /* 16px - 正文 */
--font-size-small: 0.875rem;/* 14px - 注释 */

/* 字重更粗 */
--font-weight-bold: 700;
--font-weight-semibold: 600;
--font-weight-medium: 500;
```

---

## 排版规范

### 间距系统

```css
/* 8px 基础单位 */
--space-xs: 4px;
--space-sm: 8px;
--space-md: 16px;
--space-lg: 24px;
--space-xl: 32px;
--space-2xl: 48px;
--space-3xl: 64px;
--space-4xl: 96px;

/* 网格系统 */
--grid-columns: 12;
--grid-gap: 24px;
--container-max: 1200px;
```

### 布局特点

1. **网格化布局**：使用 12 栏网格系统
2. **大图展示**：作品图片占更大比例
3. **色彩点缀**：渐变色作为装饰元素
4. **行高紧凑**：正文 1.4-1.6，标题 1.1-1.3

---

## 视觉效果

### 阴影

```css
/* 更明显的阴影，营造立体感 */
.card-shadow {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

/* 彩色阴影 */
.colorful-shadow {
  box-shadow: 0 8px 24px rgba(26, 188, 254, 0.3);
}

/* 悬停时的阴影 */
.card-shadow-hover {
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
}
```

### 圆角

```css
/* 更大的圆角，现代感 */
--radius-sm: 6px;
--radius-md: 12px;
--radius-lg: 20px;
--radius-xl: 32px;
```

### 边框

```css
/* 使用渐变边框 */
.gradient-border {
  border: 2px solid transparent;
  background: linear-gradient(#fff, #fff) padding-box,
              var(--gradient) border-box;
}
```

---

## 交互效果

### 过渡动画

```css
/* 更快、更动感 */
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
```

### 悬停效果

```css
/* 卡片悬停 - 上浮 + 阴影 */
.card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 40px rgba(26, 188, 254, 0.2);
}

/* 按钮悬停 - 颜色变化 + 微微放大 */
button:hover {
  transform: scale(1.05);
  background: var(--primary-color);
}
```

### 特殊动画

```css
/* 渐变流动效果 */
@keyframes gradientFlow {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.animated-gradient {
  background-size: 200% 200%;
  animation: gradientFlow 4s ease infinite;
}
```

---

## 组件清单

### 1. 导航栏

```html
<nav class="figma-nav">
  <div class="nav-logo">
    <span class="logo-icon">◈</span>
    <span>姓名</span>
  </div>
  <div class="nav-links">
    <a href="#works">作品</a>
    <a href="#about">关于</a>
    <a href="#contact" class="nav-cta">联系我</a>
  </div>
</nav>
```

### 2. 英雄区域

```html
<section class="hero">
  <div class="hero-content">
    <h1>你好，我是<span class="gradient-text">设计师</span></h1>
    <p class="hero-subtitle">专注 UI/UX 设计，创造美好体验</p>
    <div class="hero-cta">
      <button class="btn-primary">查看作品</button>
      <button class="btn-secondary">下载简历</button>
    </div>
  </div>
  <div class="hero-visual">
    <!-- 装饰性渐变图形 -->
  </div>
</section>
```

### 3. 作品卡片

```html
<div class="work-card">
  <div class="work-image">
    <img src="..." alt="作品名称">
    <div class="work-overlay">
      <span class="view-btn">查看详情</span>
    </div>
  </div>
  <div class="work-info">
    <span class="work-category" style="--cat-color: #1ABCFE">UI设计</span>
    <h3>作品名称</h3>
    <p class="work-desc">简短描述...</p>
    <div class="work-tags">
      <span>Figma</span>
      <span>交互设计</span>
    </div>
  </div>
</div>
```

### 4. 技能展示

```html
<div class="skills-section">
  <h2>专业技能</h2>
  <div class="skill-tags">
    <span class="skill-tag" style="--tag-color: #1ABCFE">Figma</span>
    <span class="skill-tag" style="--tag-color: #A259FF">Sketch</span>
    <span class="skill-tag" style="--tag-color: #0ACF83">Principle</span>
  </div>
</div>
```

### 5. 联系方式

```html
<div class="contact-section">
  <h2>开始合作</h2>
  <a href="mailto:email@example.com" class="contact-btn">
    <span>📧</span> 发送邮件
  </a>
  <div class="social-links">
    <a href="#" class="social-link">Dribbble</a>
    <a href="#" class="social-link">Behance</a>
    <a href="#" class="social-link">LinkedIn</a>
  </div>
</div>
```

---

## 动画规范

| 动画类型 | 时长 | 缓动函数 | 用途 |
|----------|------|----------|------|
| 微交互 | 150-200ms | ease-out | 按钮、标签 |
| 页面过渡 | 300-400ms | cubic-bezier(0.4, 0, 0.2, 1) | 区块切换 |
| 入场动画 | 400-600ms | ease-out | 元素出现 |
| 渐变流动 | 3-5s | linear | 背景装饰 |

---

## 设计检查清单

- [ ] 有足够的视觉冲击力和活力
- [ ] 渐变色使用得当，不过度
- [ ] 网格布局整齐专业
- [ ] 动画流畅有动感
- [ ] 深色和浅色搭配平衡
- [ ] 移动端适配良好

---

## 参考案例

1. **Figma 官方主页** - https://figma.com
2. **Stripe 作品集** - 简约但精致
3. **Linear 官方主页** - 深色系现代设计
4. **Framer 作品集** - 动效丰富