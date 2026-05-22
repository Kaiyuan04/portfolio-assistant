// slide-08.js - 总结页：快速上手
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'summary',
  index: 8,
  title: '快速上手'
};

function createSlide(pres, theme) {
  const slide = pres.addSlide();
  
  // 深色背景
  slide.background = { color: theme.primary };
  
  // 装饰光效
  slide.addShape(pres.shapes.OVAL, {
    x: -2, y: -2, w: 6, h: 6,
    fill: { color: theme.accent, transparency: 80 }
  });
  slide.addShape(pres.shapes.OVAL, {
    x: 7, y: 2, w: 5, h: 5,
    fill: { color: theme.secondary, transparency: 75 }
  });
  
  // 标题
  slide.addText("立即开始使用", {
    x: 0.5, y: 0.5, w: 9, h: 0.8,
    fontSize: 36, fontFace: "Microsoft YaHei",
    color: "FFFFFF", bold: true
  });
  
  slide.addText("QUICK START", {
    x: 0.5, y: 1.2, w: 9, h: 0.4,
    fontSize: 14, fontFace: "Arial",
    color: theme.light
  });
  
  // 使用方式卡片
  const cards = [
    {
      title: "📋 安装 Skill",
      steps: ["1. 下载 portfolio-assistant 文件夹", "2. 解压到 ~/.codebuddy/skills/", "3. 重启 CodeBuddy 即可使用"]
    },
    {
      title: "💬 对我说",
      steps: ["\"帮我分析作品集\"", "\"做一个 Linear 风格网站\"", "\"优化这段描述\""]
    }
  ];
  
  cards.forEach((card, i) => {
    const x = 0.5 + i * 4.7;
    
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: x, y: 1.9, w: 4.4, h: 2.2,
      fill: { color: "FFFFFF", transparency: 10 },
      rectRadius: 0.15
    });
    
    slide.addText(card.title, {
      x: x + 0.3, y: 2.1, w: 4, h: 0.5,
      fontSize: 18, fontFace: "Microsoft YaHei",
      color: "FFFFFF", bold: true
    });
    
    card.steps.forEach((step, j) => {
      slide.addText(step, {
        x: x + 0.3, y: 2.6 + j * 0.45, w: 4, h: 0.4,
        fontSize: 13, fontFace: "Microsoft YaHei",
        color: theme.light
      });
    });
  });
  
  // 文件位置
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.5, y: 4.3, w: 9, h: 0.6,
    fill: { color: theme.accent, transparency: 70 },
    rectRadius: 0.1
  });
  slide.addText("📁 文件位置：D:/codebuddy-skills/portfolio-assistant/", {
    x: 0.5, y: 4.3, w: 9, h: 0.6,
    fontSize: 14, fontFace: "Microsoft YaHei",
    color: "FFFFFF",
    align: "center", valign: "middle"
  });
  
  // 功能标签
  slide.addText("🔍 诊断  ·  🌐 生成  ·  ✍️ 优化  ·  📊 分析", {
    x: 0.5, y: 5.05, w: 9, h: 0.35,
    fontSize: 14, fontFace: "Microsoft YaHei",
    color: theme.light,
    align: "center"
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
  pres.writeFile({ fileName: "slide-08-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
