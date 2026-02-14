 import test, { chromium, webkit } from '@playwright/test';

test('redBus & Flipkart',async()=>{
    const browser1 = await chromium.launch({channel:'msedge', headless:false})
    const context1 = await browser1.newContext()
    const page1 = await context1.newPage()
    await page1.goto('https://www.redbus.in')
    await page1.waitForTimeout(5000)
    const title1= await page1.title()
    console.log(title1)
    const url1 = page1.url()
    console.log(url1)
    
    const browser2 = await webkit.launch({headless:false})
    const context2 = await browser2.newContext()
    const page2 = await context2.newPage()
    await page2.goto('https://www.flipkart.com')
    await page2.waitForTimeout(5000)
    const title2 = await page2.title()
    console.log(title2)
    const url2 = page2.url()
    console.log(url2)
}) 

    