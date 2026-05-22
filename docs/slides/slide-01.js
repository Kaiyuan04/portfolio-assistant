// slide-01.js - 封面页
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'cover',
  index: 1,
  title: '作品集助手 Skill'
};

function createSlide(pres, theme) {
  const slide = pres.addSlide();
  
  // 深色背景
  slide.background = { color: theme.primary };
  
  // 渐变装饰 - 右上角光效
  slide.addShape(pres.shapes.OVAL, {
    x: 6, y: -2, w: 6, h: 6,
    fill: { color: theme.accent, transparency: 70 }
  });
  
  slide.addShape(pres.shapes.OVAL, {
    x: 7, y: -1, w: 4, h: 4,
    fill: { color: theme.secondary, transparency: 60 }
  });
  
  // 左下角装饰
  slide.addShape(pres.shapes.OVAL, {
    x: -2, y: 3, w: 5, h: 5,
    fill: { color: theme.secondary, transparency: 80 }
  });
  
  // 主标题
  slide.addText("作品集助手", {
    x: 0.5, y: 1.8, w: 9, h: 1.2,
    fontSize: 56, fontFace: "Microsoft YaHei",
    color: "FFFFFF", bold: true, align: "center"
  });
  
  slide.addText("Portfolio Assistant Skill", {
    x: 0.5, y: 2.9, w: 9, h: 0.6,
    fontSize: 24, fontFace: "Arial",
    color: theme.light, align: "center"
  });
  
  // 副标题
  slide.addText("专为设计师打造的作品集诊断与生成工具", {
    x: 0.5, y: 3.8, w: 9, h: 0.5,
    fontSize: 18, fontFace: "Microsoft YaHei",
    color: theme.accent, align: "center"
  });
  
  // 标签
  slide.addText("🔍 诊断  |  🌐 生成  |  ✍️ 优化  |  📊 分析", {
    x: 0.5, y: 4.5, w: 9, h: 0.4,
    fontSize: 14, fontFace: "Microsoft YaHei",
    color: "FFFFFF", align: "center"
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
  pres.writeFile({ fileName: "slide-01-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
