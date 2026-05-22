// slide-06.js - 示例演示2：网站生成模式
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'content',
  index: 6,
  title: '示例：网站生成模式'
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
  slide.addText("网站生成模式：完整流程", {
    x: 0.5, y: 0.65, w: 9, h: 0.6,
    fontSize: 28, fontFace: "Microsoft YaHei",
    color: theme.primary, bold: true
  });
  
  // 流程步骤
  const steps = [
    { 
      num: "1", 
      title: "选择风格", 
      content: "\"我想做一个作品集网站\"",
      result: "请选择：1.Notion 2.Figma 3.Linear"
    },
    { 
      num: "2", 
      title: "收集信息", 
      content: "姓名、简介、作品列表...",
      result: "引导用户填写：姓名、角色、作品详情"
    },
    { 
      num: "3", 
      title: "生成网站", 
      content: "填充模板 → 生成静态文件",
      result: "HTML/CSS/JS 完整网站"
    },
    { 
      num: "4", 
      title: "交付部署", 
      content: "GitHub Pages / Vercel",
      result: "提供部署指南和预览链接"
    }
  ];
  
  steps.forEach((step, i) => {
    const y = 1.35 + i * 1.0;
    
    // 步骤卡片
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: 0.5, y: y, w: 9, h: 0.9,
      fill: { color: "FFFFFF" },
      rectRadius: 0.1,
      shadow: { type: 'outer', blur: 4, offset: 1, angle: 45, opacity: 0.06 }
    });
    
    // 序号
    slide.addShape(pres.shapes.OVAL, {
      x: 0.7, y: y + 0.2, w: 0.5, h: 0.5,
      fill: { color: theme.accent }
    });
    slide.addText(step.num, {
      x: 0.7, y: y + 0.2, w: 0.5, h: 0.5,
      fontSize: 16, fontFace: "Arial",
      color: "FFFFFF", bold: true,
      align: "center", valign: "middle"
    });
    
    // 标题
    slide.addText(step.title, {
      x: 1.4, y: y + 0.15, w: 1.5, h: 0.35,
      fontSize: 16, fontFace: "Microsoft YaHei",
      color: theme.primary, bold: true
    });
    
    // 用户输入/系统响应
    slide.addText(step.content, {
      x: 1.4, y: y + 0.5, w: 3.5, h: 0.35,
      fontSize: 11, fontFace: "Microsoft YaHei",
      color: theme.secondary
    });
    
    // 分隔线
    slide.addShape(pres.shapes.LINE, {
      x: 5.2, y: y + 0.2, w: 0, h: 0.5,
      line: { color: theme.light, width: 1 }
    });
    
    // 结果
    slide.addText(step.result, {
      x: 5.4, y: y + 0.2, w: 3.9, h: 0.5,
      fontSize: 12, fontFace: "Microsoft YaHei",
      color: theme.accent,
      valign: "middle"
    });
  });
  
  // 底部提示
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.5, y: 5.0, w: 9, h: 0.45,
    fill: { color: theme.accent, transparency: 15 },
    rectRadius: 0.08
  });
  slide.addText("✨ 生成的网站支持响应式布局，适配桌面端/平板/手机", {
    x: 0.5, y: 5.0, w: 9, h: 0.45,
    fontSize: 12, fontFace: "Microsoft YaHei",
    color: theme.accent,
    align: "center", valign: "middle"
  });
  
  // 页码
  slide.addShape(pres.shapes.OVAL, {
    x: 9.3, y: 5.1, w: 0.4, h: 0.4,
    fill: { color: theme.accent }
  });
  slide.addText("6", {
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
  pres.writeFile({ fileName: "slide-06-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
