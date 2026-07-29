const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 375, height: 812, isMobile: true });
  
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1000));
  
  const content = await page.content();
  console.log("HTML length:", content.length);
  const titles = await page.$$eval('h1, h2, h3, h4, span, div, p', els => els.slice(0, 30).map(e => e.textContent?.trim()).filter(Boolean));
  console.log("Some text:", titles.join(' | '));
  
  await browser.close();
})();
