// compile.js - 编译所有幻灯片为最终PPTX
const pptxgen = require('pptxgenjs');
const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';

// Linear 风格配色主题
const theme = {
  primary: "0A0A0B",    // 深色背景
  secondary: "6366F1",  // 紫色
  accent: "8B5CF6",     // 紫蓝渐变
  light: "C4B5FD",      // 浅紫色
  bg: "F8FAFC"          // 浅色背景
};

// 编译所有幻灯片
const slideCount = 8;
for (let i = 1; i <= slideCount; i++) {
  const num = String(i).padStart(2, '0');
  const slideModule = require(`./slide-${num}.js`);
  slideModule.createSlide(pres, theme);
  console.log(`✓ Slide ${num} added`);
}

// 输出文件
pres.writeFile({ fileName: './output/portfolio-assistant-intro.pptx' })
  .then(() => {
    console.log('\n✅ PPT 生成成功！');
    console.log('📁 输出路径：./output/portfolio-assistant-intro.pptx');
  })
  .catch(err => {
    console.error('❌ 生成失败：', err);
  });
