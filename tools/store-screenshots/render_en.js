const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const templatePath = path.resolve(__dirname, 'template_en.html');
  const outputDir = path.resolve(__dirname, '../../departments/creative/store-screenshots/en/2026-07-19');
  
  // Ensure output directory exists
  const fs = require('fs');
  fs.mkdirSync(outputDir, { recursive: true });

  const browser = await chromium.launch();
  
  for (let i = 1; i <= 5; i++) {
    const page = await browser.newPage();
    await page.setViewportSize({ width: 1284, height: 2778 });
    await page.goto(`file://${templatePath}?slide=${i}`, { waitUntil: 'networkidle' });
    
    // Wait a bit for images to load
    await page.waitForTimeout(1000);
    
    const outputPath = path.join(outputDir, `pon_en_slide${i}.png`);
    await page.screenshot({
      path: outputPath,
      clip: { x: 0, y: 0, width: 1284, height: 2778 }
    });
    
    console.log(`✅ Slide ${i} saved: ${outputPath}`);
    await page.close();
  }
  
  await browser.close();
  console.log('\n🎉 All 5 English slides generated!');
})();
