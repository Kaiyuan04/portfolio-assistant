// slide-02.js - 目录页
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'toc',
  index: 2,
  title: '目录'
};

function createSlide(pres, theme) {
  const slide = pres.addSlide();
  slide.background = { color: theme.bg };
  
  // 左侧装饰条
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 0.15, h: 5.625,
    fill: { color: theme.accent }
  });
  
  // 标题
  slide.addText("目录", {
    x: 0.5, y: 0.4, w: 3, h: 0.8,
    fontSize: 36, fontFace: "Microsoft YaHei",
    color: theme.primary, bold: true
  });
  
  slide.addText("CONTENTS", {
    x: 0.5, y: 1.0, w: 3, h: 0.4,
    fontSize: 14, fontFace: "Arial",
    color: theme.secondary
  });
  
  // 目录项
  const tocItems = [
    { num: "01", title: "功能概览", desc: "四大功能模式介绍" },
    { num: "02", title: "设计风格", desc: "三种专业视觉风格" },
    { num: "03", title: "示例演示", desc: "自问自答使用示例" },
    { num: "04", title: "快速上手", desc: "立即开始使用" }
  ];
  
  tocItems.forEach((item, i) => {
    const y = 1.8 + i * 0.9;
    
    // 序号圆圈
    slide.addShape(pres.shapes.OVAL, {
      x: 0.8, y: y, w: 0.5, h: 0.5,
      fill: { color: theme.accent }
    });
    slide.addText(item.num, {
      x: 0.8, y: y, w: 0.5, h: 0.5,
      fontSize: 14, fontFace: "Arial",
      color: "FFFFFF", bold: true,
      align: "center", valign: "middle"
    });
    
    // 标题和描述
    slide.addText(item.title, {
      x: 1.5, y: y, w: 4, h: 0.35,
      fontSize: 20, fontFace: "Microsoft YaHei",
      color: theme.primary, bold: true
    });
    slide.addText(item.desc, {
      x: 1.5, y: y + 0.35, w: 4, h: 0.3,
      fontSize: 12, fontFace: "Microsoft YaHei",
      color: theme.secondary
    });
  });
  
  // 右侧装饰
  slide.addShape(pres.shapes.OVAL, {
    x: 7, y: 1.5, w: 3, h: 3,
    fill: { color: theme.light, transparency: 50 }
  });
  
  // 页码
  slide.addShape(pres.shapes.OVAL, {
    x: 9.3, y: 5.1, w: 0.4, h: 0.4,
    fill: { color: theme.accent }
  });
  slide.addText("2", {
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
  pres.writeFile({ fileName: "slide-02-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
