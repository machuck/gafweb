const puppeteer = require('puppeteer');

async function testVirtualExhibitionButton() {
  const browser = await puppeteer.launch({ 
    headless: false, // Show browser window
    slowMo: 100 // Slow down for visibility
  });
  
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    
    console.log('🌐 Navigating to localhost:3000...');
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
    
    console.log('⏳ Waiting for page to load...');
    await page.waitForTimeout(3000);
    
    // Look for the Virtual Exhibition button
    console.log('🔍 Looking for Virtual Exhibition button...');
    
    // Check if button exists
    const buttonExists = await page.$('button:contains("VIRTUAL GALLERY")') !== null;
    console.log('Button found by text selector:', buttonExists);
    
    // Try different selectors
    const buttonByClass = await page.$('button.bg-green-500');
    console.log('Button found by class:', buttonByClass !== null);
    
    // Get all buttons on page
    const allButtons = await page.$$('button');
    console.log('Total buttons on page:', allButtons.length);
    
    // Check button position and visibility
    if (buttonByClass) {
      const buttonBox = await buttonByClass.boundingBox();
      console.log('Button position:', buttonBox);
      
      const isVisible = await buttonByClass.isIntersectingViewport();
      console.log('Button is visible:', isVisible);
      
      // Set up dialog handler
      page.on('dialog', async dialog => {
        console.log('✅ Alert triggered:', dialog.message());
        await dialog.accept();
      });
      
      console.log('🖱️ Clicking Virtual Exhibition button...');
      await buttonByClass.click();
      
      // Wait a moment for potential alert
      await page.waitForTimeout(1000);
      
      console.log('✅ Button click test completed successfully!');
    } else {
      console.log('❌ Virtual Exhibition button not found');
      
      // Take screenshot for debugging
      await page.screenshot({ path: 'debug_no_button.png', fullPage: true });
      console.log('Debug screenshot saved as debug_no_button.png');
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  } finally {
    await browser.close();
  }
}

// Run test
testVirtualExhibitionButton().catch(console.error);