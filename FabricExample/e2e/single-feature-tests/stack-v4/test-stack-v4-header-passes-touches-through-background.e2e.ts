import { device, expect, element, by } from 'detox';
import {
  getElementAttributes,
  selectSingleFeatureTestsScreen,
} from '../../e2e-utils';

const isAndroid = device.getPlatform() === 'android';
const itIfAndroid = isAndroid ? it : it.skip;

const BETWEEN_LEADING_EDGE_AND_TITLE = { x: 40, y: 22 };
const IN_THE_LEADING_PADDING = { x: 8, y: 17 };

async function forceTapByIdiOS(id: string, point?: { x: number; y: number }) {
  const { x, y, width, height } = (
    await getElementAttributes({ by: 'id', value: id })
  ).frame;
  await device.tap({
    x: Math.round(x + (point?.x ?? width / 2)),
    y: Math.round(y + (point?.y ?? height / 2)),
  });
}

async function tapStripOnTheBarsBackground() {
  if (isAndroid) {
    await element(by.id('header-background-strip')).tap();
  } else {
    await forceTapByIdiOS(
      'header-background-strip',
      BETWEEN_LEADING_EDGE_AND_TITLE,
    );
  }
}

async function tapHeaderItem() {
  if (isAndroid) {
    await element(by.id('header-item')).tap();
  } else {
    await forceTapByIdiOS('header-item');
  }
}

async function tapPaddedItemInItsPadding() {
  if (isAndroid) {
    await element(by.id('header-padded-item')).tap(IN_THE_LEADING_PADDING);
  } else {
    await forceTapByIdiOS('header-padded-item', IN_THE_LEADING_PADDING);
  }
}

async function expectStripGestureTaps(count: number) {
  await expect(element(by.id('strip-gesture-tap-count'))).toHaveText(
    `Strip gesture taps: ${count}`,
  );
}

async function dragStripUpInTheBarsRow() {
  await element(by.id('header-background-scroll')).swipe(
    'up',
    'slow',
    0.5,
    0.5,
    0.75,
  );
}

describe('Stack v4 header passes touches through its background', () => {
  beforeAll(async () => {
    await device.reloadReactNative();
    await selectSingleFeatureTestsScreen(
      'Stack v4',
      'test-stack-v4-header-passes-touches-through-background',
    );
  });

  it('the bar takes a touch on its background by default', async () => {
    await expect(
      element(by.id('passes-touches-through-background-switch')),
    ).toHaveLabel('passesTouchesThroughBackground: false');

    await tapStripOnTheBarsBackground();

    await expect(element(by.id('strip-press-count'))).toHaveText(
      'Strip presses: 0',
    );
    await expectStripGestureTaps(0);
  });

  itIfAndroid('the bar takes a drag on its background by default', async () => {
    await dragStripUpInTheBarsRow();

    await expect(element(by.id('strip-scroll-offset'))).toHaveText(
      'Strip scroll offset: 0',
    );
  });

  it('the content beneath the bar gets a touch on its background once enabled', async () => {
    await element(by.id('passes-touches-through-background-switch')).tap();
    await expect(
      element(by.id('passes-touches-through-background-switch')),
    ).toHaveLabel('passesTouchesThroughBackground: true');

    await tapStripOnTheBarsBackground();

    await expect(element(by.id('strip-press-count'))).toHaveText(
      'Strip presses: 1',
    );
    await expectStripGestureTaps(1);
  });

  it("the bar's items keep their touches", async () => {
    await tapHeaderItem();

    await expect(element(by.id('item-press-count'))).toHaveText(
      'Item presses: 1',
    );
    await expect(element(by.id('strip-press-count'))).toHaveText(
      'Strip presses: 1',
    );
    await expectStripGestureTaps(1);
  });

  it("the bar's items keep their touches where they draw nothing", async () => {
    await tapPaddedItemInItsPadding();

    await expect(element(by.id('padded-item-press-count'))).toHaveText(
      'Padded item presses: 1',
    );
    await expect(element(by.id('strip-press-count'))).toHaveText(
      'Strip presses: 1',
    );
    await expectStripGestureTaps(1);
  });

  itIfAndroid("the toolbar's title keeps its touches", async () => {
    await element(by.text('Title')).tap();

    await expect(element(by.id('strip-press-count'))).toHaveText(
      'Strip presses: 1',
    );
    await expectStripGestureTaps(1);
  });

  itIfAndroid(
    'the content beneath the bar gets a drag on its background once enabled',
    async () => {
      await dragStripUpInTheBarsRow();

      await expect(element(by.id('strip-scroll-offset'))).not.toHaveText(
        'Strip scroll offset: 0',
      );
      await expect(element(by.id('strip-press-count'))).toHaveText(
        'Strip presses: 1',
      );
    },
  );
});
