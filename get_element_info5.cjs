const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 375, height: 812, isMobile: true });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle2', timeout: 30000 });
  
  // Login
  const loginBtns = await page.$$('button');
  for (const btn of loginBtns) {
    const text = await page.evaluate(el => el.textContent, btn);
    if (text.includes('Accéder')) {
      await btn.click();
      await new Promise(r => setTimeout(r, 1000));
      break;
    }
  }

  // Click on "Classes"
  const menus = await page.$$('button');
  for (const menu of menus) {
    const text = await page.evaluate(el => el.textContent, menu);
    if (text.includes('Classes')) {
      await menu.click();
      await new Promise(r => setTimeout(r, 1000));
      break;
    }
  }
  
  // Click on "Seconde C1" to open the class and show the inputs
  const classCards = await page.$$('h3');
  for (const card of classCards) {
    const text = await page.evaluate(el => el.textContent, card);
    if (text.includes('Seconde C1')) {
      await card.click();
      await new Promise(r => setTimeout(r, 1000));
      break;
    }
  }

  const selectors = [
    'div#root:nth-of-type(1) > div:nth-of-type(1) > main:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(1) > div:nth-of-type(1)'
  ];

  for (const sel of selectors) {
    try {
      const info = await page.$eval(sel, el => ({
        tagName: el.tagName,
        className: el.className,
        textContent: el.textContent,
        outerHTML: el.outerHTML
      }));
      console.log(`Selector ${sel}:\n`, info);
    } catch (e) {
      console.log(`Selector ${sel} NOT FOUND`);
    }
  }
  
  await browser.close();
})();
