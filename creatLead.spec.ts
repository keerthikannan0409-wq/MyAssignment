import test from '@playwright/test'

test('Creat Lead', async({page})=>{
await page.goto("http://leaftaps.com/opentaps/control/main")
await page.locator("#username").fill("Demosalesmanager")
await page.locator("#password").fill("crmsfa")
await page.locator(".decorativeSubmit").click()
await page.waitForTimeout(5000)
await page.locator(`text='CRM/SFA'`).click()
//await page.locator("#button").click()
//await page.locator( a[href='/crmsfa/control/leadsMain'])
await page.locator(`text='Leads'`).click()
await page.waitForTimeout(5000)
await page.waitForLoadState('domcontentloaded')
await page.locator(`text='Create Lead'`).first().click()
await page.locator("#createLeadForm_companyName").fill("Amazon")
await page.locator("#createLeadForm_firstName").fill("Keerthana")
await page.locator("#createLeadForm_lastName").fill("Amulraj")
await page.locator("#createLeadForm_personalTitle").fill("Mrs")
await page.locator("#createLeadForm_generalProfTitle").fill("Lead 1")
await page.locator("#createLeadForm_annualRevenue").fill("232134")
await page.locator("#createLeadForm_departmentName").fill("Testing")
await page.locator("#createLeadForm_primaryPhoneNumber").fill("87878787878")
await page.locator(".smallSubmit").click()
})

/*

await page.waitForTimeout(12000)
await page.waitForLoadState('domcontentloaded')
const title = await page.title()
console.log(title)
//await page.waitForTimeout(5000)
await page.locator(".slds-icon-waffle").click()
}) */