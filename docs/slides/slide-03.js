// slide-03.js - 功能概览
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'content',
  index: 3,
  title: '四大功能模式'
};

function createSlide(pres, theme) {
  const slide = pres.addSlide();
  slide.background = { color: theme.bg };
  
  // 顶部装饰
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 10, h: 0.08,
    fill: { color: theme.accent }
  });
  
  // 标题
  slide.addText("四大功能模式", {
    x: 0.5, y: 0.3, w: 9, h: 0.7,
    fontSize: 32, fontFace: "Microsoft YaHei",
    color: theme.primary, bold: true
  });
  
  // 四个功能卡片
  const features = [
    { 
      icon: "🔍", 
      title: "诊断模式", 
      desc: "分析现有作品集，输出1-10分评分报告和优先级改进建议",
      keywords: "分析 | 诊断 | 评分"
    },
    { 
      icon: "🌐", 
      title: "网站生成", 
      desc: "收集信息后生成完整的静态作品集网站，支持三种专业风格",
      keywords: "生成 | 网站 | HTML"
    },
    { 
      icon: "✍️", 
      title: "文案优化", 
      desc: "使用STAR叙事框架重构作品描述，植入专业设计关键词",
      keywords: "优化 | 文案 | STAR"
    },
    { 
      icon: "📊", 
      title: "竞品分析", 
      desc: "分析优秀作品集，提炼值得学习的设计点和启发",
      keywords: "分析 | 参考 | 学习"
    }
  ];
  
  features.forEach((feat, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.5 + col * 4.7;
    const y = 1.2 + row * 2.1;
    
    // 卡片背景
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: x, y: y, w: 4.4, h: 1.9,
      fill: { color: "FFFFFF" },
      rectRadius: 0.1,
      shadow: { type: 'outer', blur: 8, offset: 2, angle: 45, opacity: 0.1 }
    });
    
    // 左侧色条
    slide.addShape(pres.shapes.RECTANGLE, {
      x: x, y: y, w: 0.08, h: 1.9,
      fill: { color: theme.accent }
    });
    
    // 图标
    slide.addText(feat.icon, {
      x: x + 0.2, y: y + 0.15, w: 0.6, h: 0.6,
      fontSize: 28, align: "center", valign: "middle"
    });
    
    // 标题
    slide.addText(feat.title, {
      x: x + 0.8, y: y + 0.2, w: 3.4, h: 0.45,
      fontSize: 18, fontFace: "Microsoft YaHei",
      color: theme.primary, bold: true
    });
    
    // 描述
    slide.addText(feat.desc, {
      x: x + 0.2, y: y + 0.75, w: 4, h: 0.7,
      fontSize: 12, fontFace: "Microsoft YaHei",
      color: theme.secondary
    });
    
    // 关键词标签
    slide.addText(feat.keywords, {
      x: x + 0.2, y: y + 1.45, w: 4, h: 0.3,
      fontSize: 10, fontFace: "Microsoft YaHei",
      color: theme.accent
    });
  });
  
  // 页码
  slide.addShape(pres.shapes.OVAL, {
    x: 9.3, y: 5.1, w: 0.4, h: 0.4,
    fill: { color: theme.accent }
  });
  slide.addText("3", {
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
  pres.writeFile({ fileName: "slide-03-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
