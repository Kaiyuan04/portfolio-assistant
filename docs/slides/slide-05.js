// slide-05.js - 示例演示1：诊断模式
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'content',
  index: 5,
  title: '示例：诊断模式'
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
  slide.addText("诊断模式：自问自答示例", {
    x: 0.5, y: 0.65, w: 9, h: 0.6,
    fontSize: 28, fontFace: "Microsoft YaHei",
    color: theme.primary, bold: true
  });
  
  // 左侧：问题
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.5, y: 1.4, w: 4.3, h: 1.3,
    fill: { color: "FFFFFF" },
    rectRadius: 0.1,
    shadow: { type: 'outer', blur: 6, offset: 2, angle: 45, opacity: 0.08 }
  });
  
  slide.addText("💬 用户提问", {
    x: 0.7, y: 1.5, w: 4, h: 0.35,
    fontSize: 14, fontFace: "Microsoft YaHei",
    color: theme.accent, bold: true
  });
  
  slide.addText("\"帮我分析一下我的作品集：\nhttps://example.com/portfolio\"", {
    x: 0.7, y: 1.9, w: 4, h: 0.7,
    fontSize: 13, fontFace: "Microsoft YaHei",
    color: theme.primary
  });
  
  // 右侧：回答
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 5.2, y: 1.4, w: 4.3, h: 1.3,
    fill: { color: theme.accent, transparency: 10 },
    rectRadius: 0.1
  });
  
  slide.addText("🤖 AI 回答", {
    x: 5.4, y: 1.5, w: 4, h: 0.35,
    fontSize: 14, fontFace: "Microsoft YaHei",
    color: theme.accent, bold: true
  });
  
  slide.addText("收到！正在分析您的作品集...\n评估中：叙事结构、视觉层次、作品质量", {
    x: 5.4, y: 1.9, w: 4, h: 0.7,
    fontSize: 13, fontFace: "Microsoft YaHei",
    color: theme.primary
  });
  
  // 诊断报告输出
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.5, y: 2.85, w: 9, h: 2.5,
    fill: { color: "FFFFFF" },
    rectRadius: 0.1,
    shadow: { type: 'outer', blur: 8, offset: 3, angle: 45, opacity: 0.1 }
  });
  
  slide.addText("📋 诊断报告输出", {
    x: 0.7, y: 2.95, w: 8.5, h: 0.4,
    fontSize: 14, fontFace: "Microsoft YaHei",
    color: theme.accent, bold: true
  });
  
  // 评分
  slide.addText("综合评分", {
    x: 0.7, y: 3.35, w: 1.2, h: 0.35,
    fontSize: 11, fontFace: "Microsoft YaHei",
    color: theme.secondary
  });
  slide.addText("7.2 / 10", {
    x: 1.9, y: 3.3, w: 1.5, h: 0.45,
    fontSize: 22, fontFace: "Arial",
    color: theme.accent, bold: true
  });
  
  // 维度评分
  const scores = [
    { label: "叙事结构", score: "7.5" },
    { label: "视觉层次", score: "6.5" },
    { label: "作品质量", score: "7.5" },
    { label: "差异化", score: "8.0" }
  ];
  
  scores.forEach((s, i) => {
    const x = 0.7 + i * 2.2;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: x, y: 3.85, w: 2, h: 0.7,
      fill: { color: theme.bg },
      rectRadius: 0.08
    });
    slide.addText(s.label, {
      x: x, y: 3.88, w: 2, h: 0.3,
      fontSize: 10, fontFace: "Microsoft YaHei",
      color: theme.secondary,
      align: "center"
    });
    slide.addText(s.score + "/10", {
      x: x, y: 4.15, w: 2, h: 0.35,
      fontSize: 16, fontFace: "Arial",
      color: theme.primary, bold: true,
      align: "center"
    });
  });
  
  // 改进建议
  slide.addText("💡 改进建议：", {
    x: 0.7, y: 4.7, w: 8.5, h: 0.3,
    fontSize: 11, fontFace: "Microsoft YaHei",
    color: theme.primary, bold: true
  });
  slide.addText("P0: 添加高质量作品封面图  |  P1: 加入项目挑战描述  |  P2: 考虑添加暗色主题", {
    x: 0.7, y: 4.95, w: 8.5, h: 0.3,
    fontSize: 10, fontFace: "Microsoft YaHei",
    color: theme.secondary
  });
  
  // 页码
  slide.addShape(pres.shapes.OVAL, {
    x: 9.3, y: 5.1, w: 0.4, h: 0.4,
    fill: { color: theme.accent }
  });
  slide.addText("5", {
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
  pres.writeFile({ fileName: "slide-05-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
