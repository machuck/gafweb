const puppeteer = require('puppeteer');

async function testMobileExperience() {
  console.log('🔍 Starting Mobile Experience Audit...\n');
  
  // Mobile device configurations
  const devices = [
    {
      name: 'iPhone 13 Pro',
      viewport: { width: 390, height: 844, isMobile: true, hasTouch: true },
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15'
    },
    {
      name: 'Samsung Galaxy S21',
      viewport: { width: 360, height: 800, isMobile: true, hasTouch: true },
      userAgent: 'Mozilla/5.0 (Linux; Android 11; SM-G991B) AppleWebKit/537.36'
    },
    {
      name: 'iPad Air',
      viewport: { width: 820, height: 1180, isMobile: true, hasTouch: true },
      userAgent: 'Mozilla/5.0 (iPad; CPU OS 15_0 like Mac OS X) AppleWebKit/605.1.15'
    }
  ];

  const browser = await puppeteer.launch({ 
    headless: false, // Show browser window
    slowMo: 50
  });

  for (const device of devices) {
    console.log(`📱 Testing on ${device.name}...`);
    
    const page = await browser.newPage();
    await page.setViewport(device.viewport);
    await page.setUserAgent(device.userAgent);
    
    try {
      // Navigate to local site
      await page.goto('http://localhost:3002', { waitUntil: 'networkidle2' });
      
      console.log(`  ✅ Page loaded on ${device.name}`);
      
      // Test 1: Check for horizontal scrolling
      const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
      const viewportWidth = device.viewport.width;
      
      if (bodyWidth > viewportWidth) {
        console.log(`  ⚠️  ISSUE: Horizontal scrolling detected (${bodyWidth}px > ${viewportWidth}px)`);
      } else {
        console.log(`  ✅ No horizontal scrolling`);
      }
      
      // Test 2: Check Virtual Exhibition button
      const virtualButton = await page.$('a[href="https://splendorous-paletas-5c377d.netlify.app/index.html"]');
      if (virtualButton) {
        const buttonBox = await virtualButton.boundingBox();
        const isVisible = await virtualButton.isIntersectingViewport();
        
        if (isVisible && buttonBox.width > 44 && buttonBox.height > 44) {
          console.log(`  ✅ Virtual Exhibition button is touch-friendly (${Math.round(buttonBox.width)}x${Math.round(buttonBox.height)}px)`);
        } else {
          console.log(`  ⚠️  ISSUE: Virtual Exhibition button too small for touch (${Math.round(buttonBox.width)}x${Math.round(buttonBox.height)}px)`);
        }
      } else {
        console.log(`  ❌ ISSUE: Virtual Exhibition button not found`);
      }
      
      // Test 3: Check navigation visibility
      const navigation = await page.$('nav');
      if (navigation) {
        const navVisible = await navigation.isIntersectingViewport();
        console.log(`  ${navVisible ? '✅' : '❌'} Navigation ${navVisible ? 'visible' : 'not visible'}`);
      }
      
      // Test 4: Check text readability (font sizes)
      const smallText = await page.$$eval('*', elements => {
        return elements
          .filter(el => {
            const style = window.getComputedStyle(el);
            const fontSize = parseInt(style.fontSize);
            return fontSize < 14 && el.textContent.trim().length > 10;
          })
          .map(el => ({
            tag: el.tagName,
            fontSize: window.getComputedStyle(el).fontSize,
            text: el.textContent.trim().substring(0, 50)
          }));
      });
      
      if (smallText.length > 0) {
        console.log(`  ⚠️  ISSUE: Found ${smallText.length} elements with text smaller than 14px`);
        smallText.slice(0, 3).forEach(item => {
          console.log(`    - ${item.tag}: ${item.fontSize} - "${item.text}..."`);
        });
      } else {
        console.log(`  ✅ All text is readable size (≥14px)`);
      }
      
      // Test 5: Check performance
      const performanceMetrics = await page.evaluate(() => {
        const perf = performance.getEntriesByType('navigation')[0];
        return {
          loadTime: Math.round(perf.loadEventEnd - perf.loadEventStart),
          domContentLoaded: Math.round(perf.domContentLoadedEventEnd - perf.domContentLoadedEventStart)
        };
      });
      
      console.log(`  📊 Performance: Load ${performanceMetrics.loadTime}ms, DOM ${performanceMetrics.domContentLoaded}ms`);
      
      // Take screenshot for visual inspection
      await page.screenshot({ 
        path: `mobile-test-${device.name.replace(/\s+/g, '-').toLowerCase()}.png`,
        fullPage: true 
      });
      console.log(`  📸 Screenshot saved: mobile-test-${device.name.replace(/\s+/g, '-').toLowerCase()}.png`);
      
    } catch (error) {
      console.log(`  ❌ ERROR on ${device.name}:`, error.message);
    }
    
    await page.close();
    console.log('');
  }
  
  await browser.close();
  console.log('🏁 Mobile audit complete! Check screenshots for visual issues.');
}

// Run the mobile test
testMobileExperience().catch(console.error);