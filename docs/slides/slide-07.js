// slide-07.js - 示例演示3：文案优化模式
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'content',
  index: 7,
  title: '示例：文案优化模式'
};

function createSlide(pres, theme) {
  const slide = pres.addSlide();
  slide.background = { color: theme.bg };
  
  // 顶部标签
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.5, y: 0.2, w: 1.5, h: 0.35,
    fill: { color: theme.accent },
    rectRadius: 0.15
  });
  slide.addText("示例演示", {
    x: 0.5, y: 0.2, w: 1.5, h: 0.35,
    fontSize: 12, fontFace: "Microsoft YaHei",
    color: "FFFFFF",
    align: "center", valign: "middle"
  });
  
  // 标题
  slide.addText("文案优化模式：STAR 叙事框架", {
    x: 0.5, y: 0.65, w: 9, h: 0.6,
    fontSize: 28, fontFace: "Microsoft YaHei",
    color: theme.primary, bold: true
  });
  
  // STAR框架说明
  slide.addText("STAR 叙事框架", {
    x: 0.5, y: 1.2, w: 2, h: 0.35,
    fontSize: 14, fontFace: "Microsoft YaHei",
    color: theme.accent, bold: true
  });
  
  const starItems = [
    { label: "S", title: "Situation", desc: "项目背景" },
    { label: "T", title: "Task", desc: "角色与挑战" },
    { label: "A", title: "Action", desc: "具体行动" },
    { label: "R", title: "Result", desc: "量化成果" }
  ];
  
  starItems.forEach((item, i) => {
    const x = 0.5 + i * 2.35;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: x, y: 1.55, w: 2.2, h: 0.6,
      fill: { color: theme.accent },
      rectRadius: 0.08
    });
    slide.addText(item.label, {
      x: x + 0.1, y: 1.6, w: 0.4, h: 0.5,
      fontSize: 20, fontFace: "Arial",
      color: "FFFFFF", bold: true,
      valign: "middle"
    });
    slide.addText(item.title + " · " + item.desc, {
      x: x + 0.5, y: 1.6, w: 1.6, h: 0.5,
      fontSize: 11, fontFace: "Microsoft YaHei",
      color: "FFFFFF",
      valign: "middle"
    });
  });
  
  // 左侧：原始文案
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.5, y: 2.3, w: 4.3, h: 2.6,
    fill: { color: "FFFFFF" },
    rectRadius: 0.1,
    shadow: { type: 'outer', blur: 6, offset: 2, angle: 45, opacity: 0.08 }
  });
  
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.7, y: 2.4, w: 1.2, h: 0.3,
    fill: { color: theme.secondary },
    rectRadius: 0.1
  });
  slide.addText("原始文案", {
    x: 0.7, y: 2.4, w: 1.2, h: 0.3,
    fontSize: 10, fontFace: "Microsoft YaHei",
    color: "FFFFFF",
    align: "center", valign: "middle"
  });
  
  slide.addText("\"我做了一款APP的UI设计，\n主要包括界面布局和图标设计，\n还有配色方案的确定。\"", {
    x: 0.7, y: 2.85, w: 4, h: 1.8,
    fontSize: 13, fontFace: "Microsoft YaHei",
    color: theme.primary
  });
  
  // 箭头
  slide.addText("→", {
    x: 4.5, y: 3.4, w: 0.6, h: 0.5,
    fontSize: 32, fontFace: "Arial",
    color: theme.accent, bold: true,
    align: "center", valign: "middle"
  });
  
  // 右侧：优化后
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 5.2, y: 2.3, w: 4.3, h: 2.6,
    fill: { color: theme.accent, transparency: 10 },
    rectRadius: 0.1
  });
  
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 5.4, y: 2.4, w: 1.5, h: 0.3,
    fill: { color: theme.accent },
    rectRadius: 0.1
  });
  slide.addText("✨ 优化后", {
    x: 5.4, y: 2.4, w: 1.5, h: 0.3,
    fontSize: 10, fontFace: "Microsoft YaHei",
    color: "FFFFFF",
    align: "center", valign: "middle"
  });
  
  slide.addText("【S背景】在XX公司负责一款\n金融类APP的完整UI设计\n\n【T挑战】需要在3周内完成\n从0到1的设计交付\n\n【A行动】通过用户调研确定\n信息架构，设计了200+组件库\n\n【R成果】上线后用户留存率\n提升35%，获App Store推荐", {
    x: 5.4, y: 2.8, w: 4, h: 2.0,
    fontSize: 11, fontFace: "Microsoft YaHei",
    color: theme.primary
  });
  
  // 底部关键词
  slide.addText("📌 植入关键词建议：用户体验设计 | 信息架构 | 组件库设计 | 交互设计 | 数据可视化", {
    x: 0.5, y: 5.05, w: 9, h: 0.35,
    fontSize: 11, fontFace: "Microsoft YaHei",
    color: theme.secondary
  });
  
  // 页码
  slide.addShape(pres.shapes.OVAL, {
    x: 9.3, y: 5.1, w: 0.4, h: 0.4,
    fill: { color: theme.accent }
  });
  slide.addText("7", {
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
  pres.writeFile({ fileName: "slide-07-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
