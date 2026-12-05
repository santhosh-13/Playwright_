import { test, expect } from '../fixtures';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Cart (SCRUM-2)', () => {
  test('TC10 add item updates cart badge', async ({ loginPage, page,inventoryPage}) => {
    await loginPage.login(process.env.APP_USER!, process.env.APP_PASS!);
    //const inventory = new InventoryPage(page);
    await inventoryPage.addToCart('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('TC11 remove item clears cart badge', async ({ loginPage, page,inventoryPage}) => {
    await loginPage.login(process.env.APP_USER!, process.env.APP_PASS!);
    //const inventory = new InventoryPage(page);
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.removeFromCart('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('TC12 sorting', async ({ loginPage, page ,inventoryPage}) => {
    await loginPage.login(process.env.APP_USER!, process.env.APP_PASS!);
    await inventoryPage.sortpage('lohi')


    




  })
});
