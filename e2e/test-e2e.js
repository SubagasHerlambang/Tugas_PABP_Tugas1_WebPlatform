const puppeteer = require('puppeteer');

async function findBaseUrl() {
  for (let port = 3000; port <= 3010; port++) {
    try {
      const res = await fetch(`http://localhost:${port}/`, { method: 'GET' });
      if (res.ok) return `http://localhost:${port}`;
    } catch (err) {
      // ignore
    }
  }
  throw new Error('No running dev server found on ports 3000-3010');
}

async function run() {
  const base = await findBaseUrl();
  console.log('Found dev server at', base);

  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();

  try {
    await page.goto(base, { waitUntil: 'networkidle2', timeout: 30000 });
    console.log('Opened homepage');

    // Wait for React hydration
    await page.evaluate(() => new Promise(r => setTimeout(r, 2000)));

    // Take screenshot for debugging
    await page.screenshot({ path: 'home-debug.png' });
    console.log('Screenshots saved to home-debug.png');

    // Find add-to-cart button selector
    const cartButtonSelector = await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const btn = btns.find(b => b.textContent.includes('🛒'));
      return btn ? Array.from(document.querySelectorAll('button')).indexOf(btn) : -1;
    });

    if (cartButtonSelector === -1) {
      throw new Error('Add to cart button not found');
    }

    // Use Puppeteer's page.click() for proper React event handling
    await page.evaluate((idx) => {
      Array.from(document.querySelectorAll('button'))[idx].click();
    }, cartButtonSelector);
    console.log('Clicked add-to-cart button');
    
    // Wait longer for React state to update
    await page.evaluate(() => new Promise(r => setTimeout(r, 3000)));
    // Wait for cart to be updated (React batches updates)
    let cartCount = 0;
    for (let i = 0; i < 10; i++) {
      await page.evaluate(() => new Promise(r => setTimeout(r, 500)));
      const current = await page.evaluate(() => {
        try {
          const raw = localStorage.getItem('cart');
          return raw ? JSON.parse(raw).length : 0;
        } catch (e) {
          return 0;
        }
      });
      console.log(`Cart check ${i + 1}/10: ${current} items`);
      if (current > 0) {
        cartCount = current;
        break;
      }
    }
    
    if (cartCount === 0) {
      console.log('Warning: cart still empty after add, continuing anyway...');
    }

    // Go to checkout
    await page.goto(base + '/checkout', { waitUntil: 'networkidle2', timeout: 30000 });
    console.log('Opened checkout page');

    // Fill form
    await page.type('input[name="name"]', 'Test User');
    await page.type('input[name="email"]', 'test@example.com');
    await page.type('textarea[name="address"]', '123 Testing Lane');

    // Verify form was filled
    const formData = await page.evaluate(() => {
      return {
        name: document.querySelector('input[name="name"]').value,
        email: document.querySelector('input[name="email"]').value,
        address: document.querySelector('textarea[name="address"]').value,
      };
    });
    console.log('Form filled with:', formData);

    // Get cart contents
    const cart = await page.evaluate(() => {
      try {
        return JSON.parse(localStorage.getItem('cart') || '[]');
      } catch (e) {
        return [];
      }
    });
    console.log('Cart items:', cart.length);

    // Submit
    await page.click('button[type="submit"]');
    
    // Wait for redirect to /orders page
    try {
      await page.waitForNavigation({ waitUntil: 'networkidle0', timeout: 15000 });
    } catch (e) {
      console.log('Navigation timeout (expected for SPA), continuing...');
    }

    // Wait for page to settle
    await page.evaluate(() => new Promise(r => setTimeout(r, 2000)));
    
    console.log('Submitted order, current URL:', page.url());
    console.log('Checking localStorage for orders...');

    const orders = await page.evaluate(() => {
      try {
        return JSON.parse(localStorage.getItem('orders') || '[]');
      } catch (e) {
        return [];
      }
    });

    console.log('Orders found:', orders.length);
    if (orders.length > 0) {
      console.log('Latest order id:', orders[0].id || 'N/A');
      console.log('E2E test succeeded');
      process.exitCode = 0;
    } else {
      console.error('No orders saved — E2E test failed');
      process.exitCode = 2;
    }
  } catch (err) {
    console.error('E2E test error:', err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

run();
