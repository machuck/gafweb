const puppeteer = require('puppeteer');

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runSimpleE2ETests() {
  console.log('🧪 Simple E2E Tests - Desktop & Mobile\n');
  
  const browser = await puppeteer.launch({ 
    headless: false,
    slowMo: 100
  });

  // DESKTOP TEST
  console.log('📊 DESKTOP TESTS:');
  console.log('-'.repeat(30));
  
  const desktop = await browser.newPage();
  await desktop.setViewport({ width: 1920, height: 1080 });
  
  try {
    await desktop.goto('http://localhost:3001', { waitUntil: 'networkidle2' });
    
    // Check title immediate render
    const titleExists = await desktop.$('h1');
    console.log(`✅ Title renders: ${titleExists ? 'YES' : 'NO'}`);
    
    // Check mission section alignment
    await desktop.evaluate(() => {
      const mission = document.querySelector('#mission');
      if (mission) mission.scrollIntoView();
    });
    await sleep(1000);
    
    const missionAlign = await desktop.evaluate(() => {
      const missionDiv = document.querySelector('#mission .max-w-4xl');
      return missionDiv ? window.getComputedStyle(missionDiv).textAlign : 'not-found';
    });
    console.log(`✅ Mission alignment: ${missionAlign}`);
    
    // Check Virtual Exhibition button
    const virtualBtn = await desktop.$('a[href*="netlify.app"]');
    if (virtualBtn) {
      const btnBox = await virtualBtn.boundingBox();
      console.log(`✅ Virtual button: ${Math.round(btnBox.width)}x${Math.round(btnBox.height)}px`);
    }
    
    // Check Get Involved section
    await desktop.evaluate(() => {
      const getInvolved = document.querySelector('#get-involved');
      if (getInvolved) getInvolved.scrollIntoView();
    });
    await sleep(1000);
    
    const involveCards = await desktop.evaluate(() => {
      const icons = Array.from(document.querySelectorAll('#get-involved .text-4xl')); 
      return icons.map(icon => icon.textContent.trim());
    });
    console.log(`✅ Get Involved icons: ${involveCards.join(', ')}`);
    console.log(`✅ Icons unique: ${involveCards[1] !== involveCards[2] ? 'YES' : 'NO'}`);
    
    await desktop.screenshot({ path: 'e2e-desktop.png' });
    console.log('📸 Desktop screenshot saved');
    
  } catch (error) {
    console.error('❌ Desktop error:', error.message);
  }
  
  // MOBILE TEST
  console.log('\n📱 MOBILE TESTS:');
  console.log('-'.repeat(30));
  
  const mobile = await browser.newPage();
  await mobile.setViewport({ width: 390, height: 844, isMobile: true });
  
  const errors = [];
  mobile.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  
  try {
    await mobile.goto('http://localhost:3001', { waitUntil: 'networkidle2' });
    
    // Check title immediate render
    const mobileTitleExists = await mobile.$('h1');
    console.log(`✅ Title renders: ${mobileTitleExists ? 'YES' : 'NO'}`);
    
    // Check horizontal scroll
    const scrollCheck = await mobile.evaluate(() => ({
      bodyWidth: document.body.scrollWidth,
      viewportWidth: window.innerWidth
    }));
    const hasHorizontalScroll = scrollCheck.bodyWidth > scrollCheck.viewportWidth;
    console.log(`📏 Horizontal scroll: ${hasHorizontalScroll ? '❌ YES' : '✅ NO'} (${scrollCheck.bodyWidth}px vs ${scrollCheck.viewportWidth}px)`);
    
    // Check mobile menu button
    const menuBtn = await mobile.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('[menu]'));
      if (!btn) return null;
      const rect = btn.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    });
    if (menuBtn) {
      console.log(`✅ Menu button: ${Math.round(menuBtn.width)}x${Math.round(menuBtn.height)}px (touch-friendly: ${menuBtn.height >= 44 ? 'YES' : 'NO'})`);
    }
    
    // Check Virtual Exhibition button
    const mobileVirtualBtn = await mobile.$('a[href*="netlify.app"]');
    if (mobileVirtualBtn) {
      const btnBox = await mobileVirtualBtn.boundingBox();
      console.log(`✅ Virtual button: ${Math.round(btnBox.width)}x${Math.round(btnBox.height)}px (touch-friendly: ${btnBox.height >= 44 ? 'YES' : 'NO'})`);
    }
    
    // Test Get Involved section visibility
    await mobile.evaluate(() => {
      document.querySelector('#get-involved')?.scrollIntoView();
    });
    await sleep(1000);
    
    const involveVisible = await mobile.evaluate(() => {
      const section = document.querySelector('#get-involved');
      if (!section) return false;
      const rect = section.getBoundingClientRect();
      return rect.height > 100;
    });
    console.log(`✅ Get Involved visible: ${involveVisible ? 'YES' : 'NO'}`);
    
    // Test Ready to Get Started section
    const readyVisible = await mobile.evaluate(() => {
      const heading = Array.from(document.querySelectorAll('h3')).find(h => h.textContent.includes('Ready to Get Started'));
      if (!heading) return false;
      const rect = heading.getBoundingClientRect();
      return rect.height > 0;
    });
    console.log(`✅ Ready to Get Started: ${readyVisible ? 'YES' : 'NO'}`);
    
    // Test Stay Connected section
    const stayVisible = await mobile.evaluate(() => {
      const heading = Array.from(document.querySelectorAll('h3')).find(h => h.textContent.includes('Stay Connected'));
      if (!heading) return false;
      const rect = heading.getBoundingClientRect();
      return rect.height > 0;
    });
    console.log(`✅ Stay Connected: ${stayVisible ? 'YES' : 'NO'}`);
    
    // Console errors
    console.log(`⚠️  Console errors: ${errors.length === 0 ? '✅ NONE' : '❌ ' + errors.length}`);
    if (errors.length > 0) {
      console.log('   First error:', errors[0].substring(0, 80) + '...');
    }
    
    await mobile.screenshot({ path: 'e2e-mobile.png' });
    console.log('📸 Mobile screenshot saved');
    
  } catch (error) {
    console.error('❌ Mobile error:', error.message);
  }
  
  await browser.close();
  
  console.log('\n✅ E2E Tests Complete!');
  console.log('📸 Screenshots: e2e-desktop.png, e2e-mobile.png');
}

runSimpleE2ETests().catch(console.error);