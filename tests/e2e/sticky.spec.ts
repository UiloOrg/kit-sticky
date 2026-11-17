import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('sticky：滚动容器内吸顶', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  const scroller = page.locator('.demo-scroll');
  await expect(scroller).toBeVisible();
  await captureStep(page, testInfo, '01-entry');

  await scroller.evaluate((element) => {
    element.scrollTop = 120;
  });
  const header = page.locator('.demo-header');
  await expect(header).toBeVisible();
  const box = await header.boundingBox();
  const containerBox = await scroller.boundingBox();
  expect(Math.round((box?.y ?? 0) - (containerBox?.y ?? 0))).toBeLessThanOrEqual(1);
  await captureStep(page, testInfo, '02-result');
  expect(errors).toEqual([]);
});
