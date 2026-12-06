# Test Scenario: Header Passes Touches Through Background

## Details

**Description:** A native header takes every touch inside its frame, also
where nothing is drawn: UIKit's navigation bar on iOS, and the toolbar on
Android. Content rendered beneath a translucent header therefore cannot be
pressed or dragged in the header's row. With `passesTouchesThroughBackground`
set on a translucent header, a touch on the header's background goes to the
screen's content beneath it. On iOS, the bar's buttons, a custom title view,
and the search bar keep their touches, while a plain text title lets them
through. On Android, the toolbar's children keep their touches: its navigation
button, title, menu, and search bar, and the header's left, center, and right
views.

**OS test creation version:** iOS 27.2, Android 15 (API 35)

## E2E test

`FabricExample/e2e/single-feature-tests/stack-v4/test-stack-v4-header-passes-touches-through-background.e2e.ts`
covers steps 1 to 8 on Android, and steps 1, 2, 4, 5, and 6 on iOS. On iOS,
steps 3 and 8 are checked by hand, because a swipe synthesized by Detox does
not reach the content through the bar, while a real touch does. Step 9 is
checked by hand on both platforms, because Detox has no supported way to tap
the bar's empty area outside an element.

## Prerequisites

- iOS simulator or device, or Android emulator or device.

## Steps

1. Open the test. The header is translucent, and a striped strip is drawn
   beneath the header's row, behind the header. The strip is a pressable
   inside a react-native-gesture-handler tap, and sits in a scroll view as
   tall as the row. The header's right side holds two items: `Item`, with a
   background, and `Padded`, a pressable with no background and wide padding
   around its label.
2. With `passesTouchesThroughBackground: false` (default), tap the strip on
   the header's background: between the leading edge and the title on iOS,
   and between the title and the `Item` button on Android.
  - [ ] `Strip presses` and `Strip gesture taps` stay at `0`.
3. Drag the strip upward on the header's background.
  - [ ] `Strip scroll offset` stays at `0`.
4. Toggle `passesTouchesThroughBackground` to `true`, and tap the strip on the
   header's background again.
  - [ ] `Strip presses` and `Strip gesture taps` go up by one.
5. Tap the header's `Item` button.
  - [ ] `Item presses` goes up by one, and `Strip presses` and
    `Strip gesture taps` do not change.
6. Tap the header's `Padded` item in its padding, left of its label.
  - [ ] `Padded item presses` goes up by one, and `Strip presses` and
    `Strip gesture taps` do not change.
7. On Android, tap the header's title.
  - [ ] `Strip presses` and `Strip gesture taps` do not change.
8. Drag the strip upward on the header's background.
  - [ ] `Strip scroll offset` goes above `0`, and `Strip presses` does not
    change.
9. Toggle `translucent` to `false`. The strip moves below the opaque header.
   Tap the header on its background.
  - [ ] `Strip presses` and `Strip gesture taps` do not change.
