# Test Scenario: Sheet Centering Insets (iOS)

## Details

**Description:** A floating sheet is centered on the window it is presented
in. Where part of the window is taken, for example by a system bar along one
side, its content area is not centered in the window, and a sheet centered on
the window is not centered over that content. With `sheetCenteringInsets` set,
the sheet centers itself over the region of the window the insets leave, as
`UISheetPresentationController.sourceView` describes. The sheet keeps its
detents, grabber, dimming, and swipe to dismiss.

**OS test creation version:** iOS 27.2

## E2E test

TBD: Planned, but will be implemented separately.

## Prerequisites

- iOS simulator or device where a form sheet floats: an iPad in full screen,
  or any device whose window has a regular horizontal size class.
- For the compact-width check, an iPhone held upright.

## Steps - Regular Width

1. Open the test. The switch for `sheetCenteringInsets` is off.

- [ ] No region is drawn on the screen.

2. Tap "Open sheet".

- [ ] The sheet opens as a floating card at its lower detent, centered on the
      window.

3. Drag the grabber up to the larger detent, then down past the lower detent.

- [ ] The sheet moves between its detents and is dismissed by the drag, as a
      sheet without the prop is.

4. Turn the switch on. A tinted region is drawn from the leading edge to 240
   points short of the trailing edge, with a line down its middle.

5. Tap "Open sheet".

- [ ] The sheet opens centered over the tinted region: the line runs down the
      middle of the sheet, and the sheet is 120 points closer to the leading
      edge than in step 2.
- [ ] The area around the sheet is dimmed as in step 2.

6. Drag the grabber between the detents, then drag the sheet down to dismiss
   it.

- [ ] The sheet keeps its place over the region at both detents, and is
      dismissed by the drag.

7. Open the sheet again, and turn the switch inside the sheet off, then on.

- [ ] The sheet moves to the window's center when the switch is turned off,
      and back over the region when it is turned on, without being dismissed.

8. Rotate the device while the sheet is open over the region.

- [ ] The sheet stays centered over the region, which keeps its 240-point
      trailing inset.

## Steps - Compact Width

1. Open the test on an iPhone held upright, turn the switch on, and tap "Open
   sheet".

- [ ] The sheet is attached to the bottom edge and spans the width of the
      window, as without the prop.
