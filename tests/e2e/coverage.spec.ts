import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('sticky：CSS sticky 滚动后贴合圆角', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');

  const scroller = page.locator('#app .demo-scroll');
  const content = scroller.locator('.u-sticky__content');
  await expect(scroller).toBeVisible();
  await expect(content).not.toHaveClass(/is-stuck/);

  await scroller.evaluate((element) => {
    element.scrollTop = 120;
  });
  await expect(content).toHaveClass(/is-stuck/);
  await expect
    .poll(() => content.evaluate((element) => getComputedStyle(element).borderTopLeftRadius))
    .not.toBe('0px');
  await captureStep(page, testInfo, '02-radius', {
    selector: '#app .u-sticky__content',
    kind: 'after',
  });
  expect(errors).toEqual([]);
});

test('sticky：fixed 容器跟随、首尾圆角与窗口尺寸变化', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');

  const fixed = page.locator('#fixed');
  const scroller = fixed.locator('.demo-scroll');
  const content = scroller.locator('.u-sticky__content').first();
  await expect(content).not.toHaveClass(/is-stuck/);
  await expect(content).toHaveCSS('position', 'static');

  await scroller.evaluate((element) => {
    element.scrollTop = 60;
  });
  await expect(content).toHaveClass(/is-stuck/);
  await expect
    .poll(() => content.evaluate((element) => getComputedStyle(element).position))
    .toBe('fixed');
  await expect
    .poll(() => content.evaluate((element) => getComputedStyle(element).clipPath))
    .toContain('round');
  await expect(scroller.locator('.demo-header.is-stuck').first()).toBeVisible();

  await scroller.evaluate((element) => {
    element.scrollTop = element.scrollHeight - element.clientHeight;
  });
  await expect(content).toHaveClass(/is-stuck/);
  await expect
    .poll(() => content.evaluate((element) => getComputedStyle(element).position))
    .toBe('fixed');

  const viewport = page.viewportSize();
  if (!viewport) throw new Error('缺少视口尺寸');
  await page.setViewportSize({ width: 320, height: viewport.height });
  await expect.poll(() => page.evaluate(() => window.innerWidth)).toBe(320);
  await expect
    .poll(() => content.evaluate((element) => getComputedStyle(element).position))
    .toBe('fixed');
  await page.setViewportSize(viewport);
  await fixed.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '03-fixed', {
    selector: '#fixed .demo-scroll',
    kind: 'after',
  });
  expect(errors).toEqual([]);
});

test('sticky：target 选择器与多标题吸顶', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');

  const scroller = page.locator('#target #demo-sticky-scroll');
  await expect(scroller).toBeVisible();
  await scroller.evaluate((element) => {
    element.scrollTop = 120;
  });
  const stuckContent = page.locator('#target .u-sticky__content.is-stuck');
  await expect(stuckContent).not.toHaveCount(0);
  await expect
    .poll(() => stuckContent.first().evaluate((element) => getComputedStyle(element).position))
    .toBe('sticky');
  await page.locator('#target').scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '04-target', {
    selector: '#target .demo-scroll',
    kind: 'after',
  });
  expect(errors).toEqual([]);
});

test('sticky：fixed 视口模式、四角圆角与窗口 resize', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');

  const viewportContent = page.locator('#coverage-viewport .u-sticky__content');
  await expect(viewportContent).not.toHaveClass(/is-stuck/);
  await expect(viewportContent).toHaveCSS('position', 'static');

  await page.evaluate(() => {
    const sentinel = document.querySelector('#coverage-viewport .u-sticky__sentinel');
    if (!sentinel) throw new Error('缺少粘性哨兵');
    const top = sentinel.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top + 120);
  });
  await expect(viewportContent).toHaveClass(/is-stuck/);
  await expect
    .poll(() => viewportContent.evaluate((element) => getComputedStyle(element).position))
    .toBe('fixed');
  await expect
    .poll(() => viewportContent.evaluate((element) => element.getBoundingClientRect().width))
    .toBeGreaterThan(0);

  const viewport = page.viewportSize();
  if (!viewport) throw new Error('缺少视口尺寸');
  await page.setViewportSize({ width: 300, height: viewport.height });
  await expect.poll(() => page.evaluate(() => window.innerWidth)).toBe(300);
  await expect
    .poll(() => viewportContent.evaluate((element) => getComputedStyle(element).position))
    .toBe('fixed');
  await page.setViewportSize(viewport);
  await captureStep(page, testInfo, '05-viewport', {
    selector: '#coverage-viewport .u-sticky__content',
    kind: 'after',
  });

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(viewportContent).not.toHaveClass(/is-stuck/);
  await expect
    .poll(() => viewportContent.evaluate((element) => getComputedStyle(element).position))
    .not.toBe('fixed');

  const radiusContent = page.locator('#coverage-radius .u-sticky__content');
  await expect(radiusContent).toHaveClass(/is-stuck/);
  await expect
    .poll(() => radiusContent.evaluate((element) => getComputedStyle(element).position))
    .toBe('fixed');
  await expect
    .poll(() => radiusContent.evaluate((element) => getComputedStyle(element).clipPath))
    .toContain('round');
  await page.locator('#coverage-radius').scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '06-radius', {
    selector: '#coverage-radius',
    kind: 'after',
  });

  const bottomRadiusContent = page.locator('#coverage-radius-bottom .u-sticky__content');
  await expect(bottomRadiusContent).toHaveClass(/is-stuck/);
  await expect
    .poll(() => bottomRadiusContent.evaluate((element) => getComputedStyle(element).position))
    .toBe('fixed');
  await expect
    .poll(() => bottomRadiusContent.evaluate((element) => getComputedStyle(element).clipPath))
    .toContain('round');
  await page.locator('#coverage-radius-bottom').scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '07-radius-bottom', {
    selector: '#coverage-radius-bottom',
    kind: 'after',
  });
  expect(errors).toEqual([]);
});

test('sticky：模式/目标/禁用切换与卸载', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');

  const section = page.locator('#sticky-coverage');
  const content = section.locator('#cov-target-a .u-sticky__content');
  await section.scrollIntoViewIfNeeded();
  await expect(content).toHaveClass(/is-stuck/);
  await expect
    .poll(() => content.evaluate((element) => getComputedStyle(element).position))
    .toBe('fixed');
  await expect(section.locator('.coverage-change-log')).toContainText('stuck');
  const initialTransform = await content.evaluate((element) => getComputedStyle(element).transform);

  await section.locator('#cov-toggle-target').click();
  await expect
    .poll(() => content.evaluate((element) => getComputedStyle(element).transform))
    .not.toBe(initialTransform);
  await expect(content).toHaveClass(/is-stuck/);

  await section.locator('#cov-toggle-mode').click();
  await expect(content).toHaveCSS('position', 'sticky');
  await section.locator('#cov-toggle-mode').click();
  await expect
    .poll(() => content.evaluate((element) => getComputedStyle(element).position))
    .toBe('fixed');

  await section.locator('#cov-toggle-disabled').click();
  await expect(content).not.toHaveClass(/is-stuck/);
  await expect(content).toHaveCSS('position', 'static');
  await section.locator('#cov-toggle-disabled').click();
  await expect(content).toHaveClass(/is-stuck/);
  await expect
    .poll(() => content.evaluate((element) => getComputedStyle(element).position))
    .toBe('fixed');

  await section.locator('#cov-target-a').scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '07-reactive', {
    selector: '#cov-target-a .u-sticky__content',
    kind: 'after',
  });

  await section.locator('#cov-toggle-mounted').click();
  await expect(section.locator('#cov-target-a .u-sticky')).toHaveCount(0);
  expect(errors).toEqual([]);
});
