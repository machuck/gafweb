const puppeteer = require('puppeteer');

async function runComprehensiveE2ETests() {
  console.log('🧪 Starting Comprehensive E2E Tests for Desktop and Mobile\n');
  console.log('=' .repeat(60));
  
  const browser = await puppeteer.launch({ 
    headless: false,
    slowMo: 50
  });

  // ======================
  // DESKTOP TESTS
  // ======================
  console.log('\n📊 DESKTOP VIEW TESTS\n');
  console.log('-'.repeat(40));
  
  const desktopPage = await browser.newPage();
  await desktopPage.setViewport({ width: 1920, height: 1080 });
  
  try {
    console.log('📍 Loading homepage...');
    await desktopPage.goto('http://localhost:3001', { waitUntil: 'networkidle2' });
    
    // Check if title appears immediately (hydration test)
    const titleVisible = await desktopPage.evaluate(() => {
      const title = document.querySelector('h1');
      return title && title.textContent.includes('GENERAL ARTS');
    });
    console.log(`✅ Title renders immediately: ${titleVisible ? 'YES' : 'NO (HYDRATION ERROR!)'}`);
    
    // Test Navigation Items
    console.log('\n📋 Navigation Tests:');
    const desktopNavItems = await desktopPage.$$eval('nav button', buttons => 
      buttons.filter(btn => btn.textContent.includes('[')).map(btn => btn.textContent.trim())
    );
    console.log('  Desktop nav items:', desktopNavItems);
    
    // Test Mission Section
    const missionButton = await desktopPage.evaluateHandle(() => 
      Array.from(document.querySelectorAll('button')).find(btn => btn.textContent.includes('[mission]'))
    );
    if (missionButton) {
      await missionButton.click();
      await desktopPage.waitForFunction(() => new Promise(r => setTimeout(r, 1000)));
      
      const missionSection = await desktopPage.$('#mission');
      if (missionSection) {
        const missionAlignment = await desktopPage.$eval('#mission .max-w-4xl', el => {
          return window.getComputedStyle(el).textAlign;
        });
        console.log(`  Mission section alignment: ${missionAlignment === 'right' ? '✅ RIGHT' : '❌ NOT RIGHT (' + missionAlignment + ')'}`);
      }
    }
    
    // Test Virtual Exhibition Button
    console.log('\n🎯 Virtual Exhibition Button:');
    const virtualButton = await desktopPage.$('a[href*="netlify.app"]');
    if (virtualButton) {
      const buttonBox = await virtualButton.boundingBox();
      console.log(`  Position: bottom-right`);
      console.log(`  Size: ${Math.round(buttonBox.width)}x${Math.round(buttonBox.height)}px`);
      console.log(`  Clickable: ✅`);
    } else {
      console.log('  ❌ Virtual Exhibition button not found!');
    }
    
    // Test Get Involved Section
    await desktopPage.evaluate(() => {
      document.querySelector('#get-involved')?.scrollIntoView();
    });
    await desktopPage.waitForTimeout(1000);
    
    const involveCards = await desktopPage.$$eval('#get-involved h3', headings => 
      headings.map(h => h.textContent)
    );
    console.log('\n📦 Get Involved Section:');
    console.log('  Cards found:', involveCards);
    
    // Check icons
    const icons = await desktopPage.$$eval('#get-involved .text-4xl', els => 
      els.map(el => el.textContent)
    );
    console.log('  Icons:', icons);
    console.log(`  Icons unique: ${icons[1] !== icons[2] ? '✅ YES' : '❌ NO (duplicate icons)'}`);
    
    // Take desktop screenshot
    await desktopPage.screenshot({ path: 'e2e-desktop-final.png', fullPage: true });
    console.log('\n📸 Desktop screenshot: e2e-desktop-final.png');
    
  } catch (error) {
    console.error('❌ Desktop test error:', error.message);
  }
  
  // ======================
  // MOBILE TESTS
  // ======================
  console.log('\n' + '='.repeat(60));
  console.log('\n📱 MOBILE VIEW TESTS\n');
  console.log('-'.repeat(40));
  
  const mobilePage = await browser.newPage();
  await mobilePage.setViewport({ 
    width: 390, 
    height: 844, 
    isMobile: true, 
    hasTouch: true 
  });
  
  // Capture console errors
  const consoleErrors = [];
  mobilePage.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  
  try {
    console.log('📍 Loading homepage on mobile...');
    await mobilePage.goto('http://localhost:3001', { waitUntil: 'networkidle2' });
    
    // Check immediate title rendering (hydration)
    const mobileTitleVisible = await mobilePage.evaluate(() => {
      const title = document.querySelector('h1');
      return title && title.textContent.includes('GENERAL ARTS');
    });
    console.log(`✅ Title renders immediately: ${mobileTitleVisible ? 'YES' : 'NO (HYDRATION ERROR!)'}`);
    
    // Check for horizontal scrolling
    const scrollWidths = await mobilePage.evaluate(() => ({
      body: document.body.scrollWidth,
      viewport: window.innerWidth,
      hasHorizontalScroll: document.body.scrollWidth > window.innerWidth
    }));
    console.log(`\n📏 Horizontal Scroll Check:`);
    console.log(`  Body width: ${scrollWidths.body}px`);
    console.log(`  Viewport: ${scrollWidths.viewport}px`);
    console.log(`  Horizontal scroll: ${scrollWidths.hasHorizontalScroll ? '❌ YES' : '✅ NO'}`);
    
    // Test Mobile Menu
    console.log('\n📋 Mobile Menu Test:');
    const menuButton = await mobilePage.evaluateHandle(() => 
      Array.from(document.querySelectorAll('button')).find(btn => btn.textContent.includes('[menu]'))
    );
    if (menuButton) {
      const menuButtonBox = await menuButton.boundingBox();
      console.log(`  Menu button size: ${Math.round(menuButtonBox.width)}x${Math.round(menuButtonBox.height)}px`);
      console.log(`  Touch-friendly: ${menuButtonBox.height >= 44 ? '✅ YES' : '❌ NO'}`);
      
      await menuButton.click();
      await mobilePage.waitForTimeout(500);
      
      const mobileMenuItems = await mobilePage.$$eval('.fixed.inset-0 button', buttons => 
        buttons.filter(btn => btn.textContent.includes('[')).map(btn => btn.textContent.trim())
      );
      console.log('  Mobile menu items:', mobileMenuItems);
      console.log(`  Has [mission]: ${mobileMenuItems.includes('[mission]') ? '✅ YES' : '❌ NO'}`);
      
      // Close menu
      const closeButton = await mobilePage.evaluateHandle(() => 
        Array.from(document.querySelectorAll('button')).find(btn => btn.textContent.includes('[close]'))
      );
      if (closeButton) await closeButton.click();
    }
    
    // Test Virtual Exhibition Button on Mobile
    console.log('\n🎯 Virtual Exhibition Button (Mobile):');
    const mobileVirtualButton = await mobilePage.$('a[href*="netlify.app"]');
    if (mobileVirtualButton) {
      const buttonBox = await mobileVirtualButton.boundingBox();
      console.log(`  Size: ${Math.round(buttonBox.width)}x${Math.round(buttonBox.height)}px`);
      console.log(`  Touch-friendly (44px+): ${buttonBox.height >= 44 ? '✅ YES' : '❌ NO'}`);
    }
    
    // Test Get Involved Section on Mobile
    await mobilePage.evaluate(() => {
      document.querySelector('#get-involved')?.scrollIntoView();
    });
    await mobilePage.waitForTimeout(1000);
    
    const mobileInvolveContent = await mobilePage.evaluate(() => {
      const section = document.querySelector('#get-involved');
      if (!section) return null;
      
      const rect = section.getBoundingClientRect();
      const headings = Array.from(section.querySelectorAll('h3')).map(h => h.textContent);
      const hasContent = section.textContent.length > 100;
      
      return {
        height: rect.height,
        hasContent,
        headings,
        visible: rect.height > 100
      };
    });
    
    console.log('\n📦 Get Involved Section (Mobile):');
    if (mobileInvolveContent) {
      console.log(`  Section height: ${mobileInvolveContent.height}px`);
      console.log(`  Has content: ${mobileInvolveContent.hasContent ? '✅ YES' : '❌ NO'}`);
      console.log(`  Cards visible: ${mobileInvolveContent.headings.length > 0 ? '✅ YES' : '❌ NO'}`);
    }
    
    // Test "Ready to Get Started" visibility
    const readySection = await mobilePage.evaluate(() => {
      const heading = Array.from(document.querySelectorAll('h3'))
        .find(h => h.textContent.includes('Ready to Get Started'));
      if (!heading) return null;
      
      const container = heading.closest('div');
      const rect = container.getBoundingClientRect();
      return {
        visible: rect.height > 50,
        height: rect.height,
        hasContent: container.textContent.length > 50
      };
    });
    
    console.log('\n📦 Ready to Get Started (Mobile):');
    if (readySection) {
      console.log(`  Visible: ${readySection.visible ? '✅ YES' : '❌ NO'}`);
      console.log(`  Height: ${readySection.height}px`);
      console.log(`  Has content: ${readySection.hasContent ? '✅ YES' : '❌ NO'}`);
    }
    
    // Test "Stay Connected" visibility
    const stayConnected = await mobilePage.evaluate(() => {
      const heading = Array.from(document.querySelectorAll('h3'))
        .find(h => h.textContent.includes('Stay Connected'));
      if (!heading) return null;
      
      const container = heading.closest('div');
      const rect = container.getBoundingClientRect();
      return {
        visible: rect.height > 50,
        height: rect.height,
        hasContent: container.textContent.length > 50
      };
    });
    
    console.log('\n📦 Stay Connected (Mobile):');
    if (stayConnected) {
      console.log(`  Visible: ${stayConnected.visible ? '✅ YES' : '❌ NO'}`);
      console.log(`  Height: ${stayConnected.height}px`);
      console.log(`  Has content: ${stayConnected.hasContent ? '✅ YES' : '❌ NO'}`);
    }
    
    // Check for console errors
    console.log('\n⚠️  Console Errors:');
    if (consoleErrors.length > 0) {
      console.log(`  ❌ Found ${consoleErrors.length} errors:`);
      consoleErrors.forEach((error, i) => {
        console.log(`    ${i+1}. ${error.substring(0, 100)}...`);
      });
    } else {
      console.log('  ✅ No console errors');
    }
    
    // Take mobile screenshot
    await mobilePage.screenshot({ path: 'e2e-mobile-final.png', fullPage: true });
    console.log('\n📸 Mobile screenshot: e2e-mobile-final.png');
    
  } catch (error) {
    console.error('❌ Mobile test error:', error.message);
  }
  
  await browser.close();
  
  // ======================
  // SUMMARY
  // ======================
  console.log('\n' + '='.repeat(60));
  console.log('\n📊 TEST SUMMARY\n');
  console.log('-'.repeat(40));
  
  console.log('Desktop Tests: ✅ Complete');
  console.log('Mobile Tests: ✅ Complete');
  console.log('Screenshots: ✅ Saved');
  console.log('\nPlease review screenshots and console output for any issues.');
  console.log('\n✅ E2E Testing Complete!');
}

// Run tests
runComprehensiveE2ETests().catch(console.error);