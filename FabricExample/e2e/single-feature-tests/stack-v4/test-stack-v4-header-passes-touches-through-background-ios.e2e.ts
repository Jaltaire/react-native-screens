import { device, expect, element, by } from 'detox';
import { describeIfiOS, selectSingleFeatureTestsScreen } from '../../e2e-utils';

const BETWEEN_LEADING_EDGE_AND_TITLE = { x: 40, y: 22 };

async function tapStripInTheBarsRow() {
  await element(by.id('header-background-strip')).tap(
    BETWEEN_LEADING_EDGE_AND_TITLE,
  );
}

describeIfiOS('Stack v4 header passes touches through its background', () => {
  beforeAll(async () => {
    await device.reloadReactNative();
    await selectSingleFeatureTestsScreen(
      'Stack v4',
      'test-stack-v4-header-passes-touches-through-background-ios',
    );
  });

  it('the bar takes a touch on its background by default', async () => {
    await expect(
      element(by.id('passes-touches-through-background-switch')),
    ).toHaveLabel('passesTouchesThroughBackground: false');

    await tapStripInTheBarsRow();

    await expect(element(by.id('strip-press-count'))).toHaveText(
      'Strip presses: 0',
    );
  });

  it('the content beneath the bar gets a touch on its background once enabled', async () => {
    await element(by.id('passes-touches-through-background-switch')).tap();
    await expect(
      element(by.id('passes-touches-through-background-switch')),
    ).toHaveLabel('passesTouchesThroughBackground: true');

    await tapStripInTheBarsRow();

    await expect(element(by.id('strip-press-count'))).toHaveText(
      'Strip presses: 1',
    );
  });

  it("the bar's items keep their touches", async () => {
    await element(by.id('header-item')).tap();

    await expect(element(by.id('item-press-count'))).toHaveText(
      'Item presses: 1',
    );
    await expect(element(by.id('strip-press-count'))).toHaveText(
      'Strip presses: 1',
    );
  });
});
