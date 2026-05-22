# Notion 风格设计系统

## 设计理念

Notion 的设计风格代表了一种温暖、人性化的极简主义。它追求的不是冷冰冰的"高冷"设计，而是让用户感到舒适、自在的"家的感觉"。

**核心关键词：** 温暖、柔和、有质感、有人情味

---

## 色彩系统

### 主色调

| 用途 | 色值 | 说明 |
|------|------|------|
| 主色 | `#FFFFFF` | 温暖的暖白色背景 |
| 次要色 | `#F7F6F3` | 微妙的米色调 |
| 强调色 | `#E8B4B8` | 柔和的玫瑰粉 |
| 深强调 | `#37352F` | 温暖的深灰色文字 |

### 功能色

| 用途 | 色值 | 说明 |
|------|------|------|
| 成功 | `#4CAF50` | 柔和的绿色 |
| 警告 | `#FF9800` | 温暖的橙色 |
| 错误 | `#E57373` | 柔和的红色 |
| 信息 | `#64B5F6` | 天空蓝 |

### 渐变（可选）

```css
/* 柔和的暖色渐变 */
background: linear-gradient(135deg, #FDF6F3 0%, #F5E6E0 100%);

/* 玫瑰金渐变 */
background: linear-gradient(135deg, #E8B4B8 0%, #F0D9DB 100%);
```

---

## 字体系统

### 字体选择

| 类型 | 字体 | 备用字体 | 用途 |
|------|------|----------|------|
| 标题 | Georgia | 'Times New Roman', serif | 大标题、章节名 |
| 副标题 | Merriweather | 'Georgia', serif | 副标题、强调 |
| 正文 | -apple-system, BlinkMacSystemFont | 'Segoe UI', sans-serif | 正文内容 |
| 强调 | Courier New | 'Courier', monospace | 代码、引言 |

### 字体比例

```css
/* 基于 1.25 比例 */
--font-size-h1: 2.441rem;  /* 39px - 主标题 */
--font-size-h2: 1.953rem;  /* 31px - 章节标题 */
--font-size-h3: 1.563rem;  /* 25px - 小标题 */
--font-size-h4: 1.25rem;   /* 20px - 卡片标题 */
--font-size-body: 1rem;    /* 16px - 正文 */
--font-size-small: 0.8rem; /* 13px - 注释 */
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
```

### 布局特点

1. **大量留白**：内容区域占页面不超过 70%
2. **卡片式设计**：使用微妙的边框和阴影
3. **左对齐优先**：营造杂志感
4. **行高舒适**：正文 1.6-1.8，标题 1.2-1.4

---

## 视觉效果

### 阴影

```css
/* 微妙的纸张感阴影 */
.card-shadow {
  box-shadow: 
    0 1px 2px rgba(0, 0, 0, 0.04),
    0 4px 8px rgba(0, 0, 0, 0.04);
}

/* 悬停时的阴影 */
.card-shadow-hover {
  box-shadow: 
    0 2px 4px rgba(0, 0, 0, 0.06),
    0 8px 16px rgba(0, 0, 0, 0.06);
}
```

### 圆角

```css
/* 柔和的小圆角 */
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
```

### 边框

```css
/* 几乎不可见的细边框 */
border: 1px solid rgba(55, 53, 47, 0.09);
```

---

## 交互效果

### 过渡动画

```css
/* 柔和、不突兀 */
transition: all 0.2s ease;
```

### 悬停效果

```css
/* 卡片悬停 */
.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.08);
}

/* 按钮悬停 */
button:hover {
  background-color: rgba(55, 53, 47, 0.05);
}
```

---

## 组件清单

### 1. 导航栏

```html
<nav class="notion-nav">
  <div class="nav-logo">姓名</div>
  <div class="nav-links">
    <a href="#about">关于</a>
    <a href="#works">作品</a>
    <a href="#contact">联系</a>
  </div>
</nav>
```

### 2. 作品卡片

```html
<div class="work-card">
  <div class="work-image">
    <img src="..." alt="作品名称">
  </div>
  <div class="work-info">
    <h3>作品名称</h3>
    <p class="work-category">品牌设计</p>
    <p class="work-desc">简短描述...</p>
  </div>
</div>
```

### 3. 关于区域

```html
<section id="about" class="about-section">
  <div class="about-photo"></div>
  <div class="about-text">
    <h2>关于我</h2>
    <p>个人简介...</p>
  </div>
</section>
```

### 4. 联系方式

```html
<div class="contact-section">
  <a href="mailto:email@example.com" class="contact-btn">发送邮件</a>
  <a href="https://dribbble.com/..." class="contact-link">Dribbble</a>
</div>
```

---

## 设计检查清单

- [ ] 整体感觉温暖而非冷漠
- [ ] 有足够的留白和呼吸感
- [ ] 字体层次清晰，衬线字体用于标题
- [ ] 阴影微妙，不喧宾夺主
- [ ] 交互平滑自然
- [ ] 移动端适配良好

---

## 参考案例

1. **Notion 官方主页** - https://notion.so
2. **Readymag 作品集** - 大量使用衬线字体和留白
3. **Cargo 作品集平台** - 简约但有质感