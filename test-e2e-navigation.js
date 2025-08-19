const puppeteer = require('puppeteer');

async function testNavigationAndContent() {
  console.log('🧪 Starting E2E Navigation and Content Tests...\n');
  
  const browser = await puppeteer.launch({ 
    headless: false,
    slowMo: 100
  });

  // Test Desktop View
  console.log('📊 Testing Desktop View...');
  const desktopPage = await browser.newPage();
  await desktopPage.setViewport({ width: 1920, height: 1080 });
  
  try {
    await desktopPage.goto('http://localhost:3001', { waitUntil: 'networkidle2' });
    console.log('✅ Desktop page loaded');
    
    // Check navigation items exist
    const navItems = await desktopPage.$$eval('button', buttons => 
      buttons.map(btn => btn.textContent).filter(text => text.includes('['))
    );
    console.log('📍 Desktop Navigation items:', navItems);
    
    // Test Mission link
    const missionButton = await desktopPage.$('button:has-text("[mission]")');
    if (missionButton) {
      await missionButton.click();
      await desktopPage.waitForTimeout(1000);
      
      // Check if scrolled to mission section
      const missionSection = await desktopPage.$('#mission');
      if (missionSection) {
        const isVisible = await missionSection.isIntersectingViewport();
        console.log(`✅ Mission section ${isVisible ? 'visible' : 'not visible'} after click`);
        
        // Check mission alignment
        const missionAlignment = await desktopPage.$eval('#mission', el => {
          const computedStyle = window.getComputedStyle(el);
          return computedStyle.textAlign || 'not set';
        });
        console.log(`📐 Mission section alignment: ${missionAlignment}`);
      }
    }
    
    // Test About link
    await desktopPage.evaluate(() => window.scrollTo(0, 0));
    const aboutButton = await desktopPage.$('button:has-text("[about]")');
    if (aboutButton) {
      await aboutButton.click();
      await desktopPage.waitForTimeout(1000);
      
      const aboutSection = await desktopPage.$('#about');
      if (aboutSection) {
        const isVisible = await aboutSection.isIntersectingViewport();
        console.log(`✅ About section ${isVisible ? 'visible' : 'not visible'} on desktop`);
      }
    }
    
  } catch (error) {
    console.error('❌ Desktop test error:', error.message);
  }
  
  // Test Mobile View
  console.log('\n📱 Testing Mobile View...');
  const mobilePage = await browser.newPage();
  await mobilePage.setViewport({ 
    width: 390, 
    height: 844, 
    isMobile: true, 
    hasTouch: true 
  });
  
  try {
    await mobilePage.goto('http://localhost:3001', { waitUntil: 'networkidle2' });
    console.log('✅ Mobile page loaded');
    
    // Check for hydration errors
    const consoleMessages = [];
    mobilePage.on('console', msg => {
      if (msg.type() === 'error') {
        consoleMessages.push(msg.text());
      }
    });
    
    // Open mobile menu
    const menuButton = await mobilePage.$('button:has-text("[menu]")');
    if (menuButton) {
      await menuButton.click();
      await mobilePage.waitForTimeout(500);
      console.log('✅ Mobile menu opened');
      
      // Check mobile menu items
      const mobileNavItems = await mobilePage.$$eval('button', buttons => 
        buttons.map(btn => btn.textContent).filter(text => text.includes('['))
      );
      console.log('📍 Mobile Navigation items:', mobileNavItems);
      
      // Test Mission in mobile menu
      const mobileMissionButton = await mobilePage.$('button:has-text("[mission]")');
      if (mobileMissionButton) {
        await mobileMissionButton.click();
        await mobilePage.waitForTimeout(1000);
        
        const missionSection = await mobilePage.$('#mission');
        if (missionSection) {
          const isVisible = await missionSection.isIntersectingViewport();
          console.log(`✅ Mission section ${isVisible ? 'visible' : 'not visible'} on mobile`);
        }
      }
      
      // Re-open menu and test About
      await menuButton.click();
      await mobilePage.waitForTimeout(500);
      
      const mobileAboutButton = await mobilePage.$('button:has-text("[about]")');
      if (mobileAboutButton) {
        await mobileAboutButton.click();
        await mobilePage.waitForTimeout(1000);
        
        // Check if about content is visible
        const aboutContent = await mobilePage.evaluate(() => {
          const aboutSection = document.querySelector('#about');
          if (!aboutSection) return 'Section not found';
          
          const rect = aboutSection.getBoundingClientRect();
          const textContent = aboutSection.textContent || '';
          
          return {
            visible: rect.height > 0,
            hasContent: textContent.length > 50,
            contentPreview: textContent.substring(0, 100),
            height: rect.height
          };
        });
        
        console.log('📄 About section on mobile:', aboutContent);
        
        if (!aboutContent.hasContent) {
          console.error('❌ ISSUE: About section has no content on mobile!');
        }
      }
    }
    
    // Check for console errors
    if (consoleMessages.length > 0) {
      console.error('❌ Console errors detected:');
      consoleMessages.forEach(msg => console.error('  -', msg.substring(0, 100)));
    }
    
    // Take screenshots for visual inspection
    await mobilePage.screenshot({ path: 'mobile-about-issue.png', fullPage: true });
    console.log('📸 Screenshot saved: mobile-about-issue.png');
    
  } catch (error) {
    console.error('❌ Mobile test error:', error.message);
  }
  
  await browser.close();
  console.log('\n✅ E2E tests complete!');
}

// Run tests
testNavigationAndContent().catch(console.error);