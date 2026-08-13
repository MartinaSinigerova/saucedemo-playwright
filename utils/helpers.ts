import { Page } from '@playwright/test';

export async function removeAds(page: Page) {
  await page.evaluate(() => {
    document
      .querySelectorAll('.ads, .popup, .modal, iframe')
      .forEach(el => el.remove());
  });
}