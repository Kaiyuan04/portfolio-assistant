// slide-04.js - 设计风格
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'content',
  index: 4,
  title: '三种设计风格'
};

function createSlide(pres, theme) {
  const slide = pres.addSlide();
  slide.background = { color: theme.bg };
  
  // 标题
  slide.addText("三种专业设计风格", {
    x: 0.5, y: 0.3, w: 9, h: 0.7,
    fontSize: 32, fontFace: "Microsoft YaHei",
    color: theme.primary, bold: true
  });
  
  // 三种风格
  const styles = [
    {
      name: "Notion",
      tag: "温暖极简",
      colors: ["#FFFFFF", "#F5F5F5", "#1a1a1a", "#E8B4B8", "#FFEEEE"],
      desc: "衬线字体 · 大量留白 · 柔和阴影",
      suitable: "品牌设计 · 插画 · 创意工作者"
    },
    {
      name: "Figma",
      tag: "活力多彩",
      colors: ["#FFFFFF", "#6366F1", "#8B5CF6", "#EC4899", "#F472B6"],
      desc: "多彩渐变 · 现代无衬线 · 大图展示",
      suitable: "UI设计 · 产品设计 · 技术作品"
    },
    {
      name: "Linear",
      tag: "深色锋锐 ⭐",
      colors: ["#0A0A0B", "#6366F1", "#8B5CF6", "#06B6D4", "#1A1A1A"],
      desc: "深色背景 · 极细边框 · 外发光效果",
      suitable: "高级设计师 · 技术型作品 · 神秘感"
    }
  ];
  
  styles.forEach((style, i) => {
    const x = 0.5 + i * 3.15;
    
    // 卡片背景
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: x, y: 1.1, w: 3, h: 4.2,
      fill: { color: "FFFFFF" },
      rectRadius: 0.15,
      shadow: { type: 'outer', blur: 10, offset: 3, angle: 45, opacity: 0.12 }
    });
    
    // 风格预览区域
    slide.addShape(pres.shapes.RECTANGLE, {
      x: x, y: 1.1, w: 3, h: 1.5,
      fill: { color: style.colors[0] }
    });
    
    // 预览色块
    style.colors.forEach((color, j) => {
      slide.addShape(pres.shapes.RECTANGLE, {
        x: x + 0.2 + j * 0.55, y: 1.3, w: 0.45, h: 0.9,
        fill: { color: color }
      });
    });
    
    // 风格名称
    slide.addText(style.name, {
      x: x, y: 2.7, w: 3, h: 0.5,
      fontSize: 22, fontFace: "Arial",
      color: theme.primary, bold: true,
      align: "center"
    });
    
    // 标签
    slide.addText(style.tag, {
      x: x, y: 3.15, w: 3, h: 0.35,
      fontSize: 14, fontFace: "Microsoft YaHei",
      color: theme.accent,
      align: "center"
    });
    
    // 描述
    slide.addText(style.desc, {
      x: x + 0.15, y: 3.6, w: 2.7, h: 0.8,
      fontSize: 11, fontFace: "Microsoft YaHei",
      color: theme.secondary,
      align: "center"
    });
    
    // 适用场景
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: x + 0.15, y: 4.5, w: 2.7, h: 0.6,
      fill: { color: theme.bg },
      rectRadius: 0.08
    });
    slide.addText(style.suitable, {
      x: x + 0.15, y: 4.5, w: 2.7, h: 0.6,
      fontSize: 10, fontFace: "Microsoft YaHei",
      color: theme.primary,
      align: "center", valign: "middle"
    });
  });
  
  // 页码
  slide.addShape(pres.shapes.OVAL, {
    x: 9.3, y: 5.1, w: 0.4, h: 0.4,
    fill: { color: theme.accent }
  });
  slide.addText("4", {
    x: 9.3, y: 5.1, w: 0.4, h: 0.4,
    fontSize: 12, fontFace: "Arial",
    color: "FFFFFF", bold: true,
    align: "center", valign: "middle"
  });

  return slide;
}

if (require.main === module) {
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_16x9';
  const theme = {
    primary: "0A0A0B",
    secondary: "6366F1",
    accent: "8B5CF6",
    light: "C4B5FD",
    bg: "F8FAFC"
  };
  createSlide(pres, theme);
  pres.writeFile({ fileName: "slide-04-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
