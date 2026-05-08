const {test, expect}=require('@playwright/test');

test("testcase1",async ({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
const userName= page.locator("#username");
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log (await page.title());
await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
await userName.fill("rahulshettyacademy");
await page.locator(".form-control").nth(1).fill("Learning@830$3mK2");
await page.locator("#terms").click();
await page.locator("[type='submit']").click();
console.log(await page.locator(".card h4 a").nth(0).textContent());
console.log(await page.locator(".card h4 a").allTextContents());

});

// test("testcase google",async ({browser,page})=>
// {
// await page.goto("https://www.google.com/");
// console.log (await page.title());
// await expect(page).toHaveTitle("Google");
// });

test("testcase2",async ({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await page.locator("[type='submit']").click();
console.log(await page.locator("[style*=display]").textContent());
await expect(page.locator('[style*=display]')).toHaveText('Empty username/password.');
});

test("testcase3",async ({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
const userEmail = `first.last.${Date.now()}@yopmail.com`;
console.log (userEmail);
const password = "Qwerty@123";
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await page.locator(".text-reset").click();
await page.locator("#firstName").fill("first");
await page.locator("#lastName").fill("last");
await page.locator("#userEmail").fill(userEmail);
await page.locator("#userMobile").fill("1111111111");
await page.locator("#userPassword").fill(password);
await page.locator("#confirmPassword").fill(password);
await page.locator(".ng-untouched.ng-pristine.ng-invalid").click();
await page.locator("#login").click();
await page.locator(".btn.btn-primary").click();
await page.locator("#userEmail").fill(userEmail);
await page.locator("#userPassword").fill(password);
await page.locator("#login").click();
await page.waitForLoadState("networkidle");
console.log(await page.locator("div b").first().textContent());
console.log(await page.locator("div b").allTextContents());



// await page.locator("[type='submit']").click();
// console.log(await page.locator("[style*=display]").textContent());
// await expect(page.locator('[style*=display]')).toHaveText('Empty username/password.');
});

test.only("testcase4",async ({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
const userName= page.locator("#username");
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log (await page.title());
await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
await userName.fill("rahulshettyacademy");
await page.locator(".form-control").nth(1).fill("Learning@830$3mK2");
await page.locator(".checkmark").last().click();
await page.locator("#okayBtn").click();
const dropdown = await page.locator("select.form-control");
dropdown.selectOption("Consultant");
await page.locator("#terms").click();
await page.locator("[type='submit']").click();

console.log(await page.locator(".card h4 a").nth(0).textContent());
console.log(await page.locator(".card h4 a").allTextContents());

});