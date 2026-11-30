# Test Scenario: Header Passes Touches Through Background (iOS)

## Details

**Description:** UIKit's navigation bar takes every touch inside its frame, also
where nothing is drawn, so content rendered beneath a translucent header cannot
be pressed in the bar's row. With `passesTouchesThroughBackground` set on a
translucent header, a touch on the bar's background goes to the screen's
content beneath the bar, while the bar's buttons, a custom title view, and the
search bar keep their touches.

**OS test creation version:** iOS 27.2

## E2E test

`FabricExample/e2e/single-feature-tests/stack-v4/test-stack-v4-header-passes-touches-through-background-ios.e2e.ts`
covers steps 1 to 5. Step 6 is checked by hand, because Detox has no supported
way to tap the bar's empty area outside an element.

## Prerequisites

- iOS simulator or device.

## Steps

1. Open the test. The header is translucent, and a striped strip is drawn
   beneath the bar's row, behind the bar.
2. With `passesTouchesThroughBackground: false` (default), tap the strip
   between the leading edge and the title.
  - [ ] `Strip presses` stays at `0`.
3. Tap the header's `Item` button.
  - [ ] `Item presses` goes up by one.
4. Toggle `passesTouchesThroughBackground` to `true`, and tap the strip
   between the leading edge and the title again.
  - [ ] `Strip presses` goes up by one.
5. Tap the header's `Item` button.
  - [ ] `Item presses` goes up by one, and `Strip presses` does not change.
6. Toggle `translucent` to `false`. The strip moves below the opaque bar.
   Tap the bar between the leading edge and the title.
  - [ ] `Strip presses` does not change.
