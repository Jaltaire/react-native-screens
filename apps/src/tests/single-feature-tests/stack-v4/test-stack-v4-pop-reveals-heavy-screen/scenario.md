# Test Scenario: Pop Reveals Heavy Screen

## Details

**Description:** While an opaque screen covers another, the stack detaches
the covered screen. Android discards the display lists of a detached view
hierarchy, and the render thread frees the textures of bitmaps that no
display list draws any more. A pop re-adds the covered screen, so the first
frame after it records the whole hierarchy again and uploads its bitmaps
again. For a screen with many views and large bitmaps, that frame can last
longer than the popped screen's exit animation. The stack draws the revealed
screen beneath the popped one first, and starts the exit animation only
afterward, so the exit plays in full.

**OS test creation version:** Android 16 (API 36)

## E2E test

None. The fault is in the motion of the exit animation, which a screen
recording shows and a Detox assertion does not.

## Prerequisites

- An Android device. A mid-range phone shows the fault most clearly, and a
  release build is needed, because a debug build is too slow to judge.
- A screen recording: `adb shell screenrecord --time-limit 20 /sdcard/pop.mp4`.

## Steps

1. Open the test. The screen shows two buttons above four large photos and a
   grid of 600 tiles.
2. Tap `Push Opaque Screen`. An orange screen is pushed with the default
   animation. Tap `Go Back`.
  - [ ] The orange screen leaves with its exit animation over every frame of
    the recording. It never stays still and then disappears in one frame.
3. Tap `Present Full Screen Modal`. The orange screen slides up from the
   bottom. Tap `Go Back`.
  - [ ] The orange screen slides down over every frame of the recording, and
    the grid and photos are drawn beneath it as it moves.
4. Scroll the grid, and repeat steps 2 and 3.
  - [ ] The result is the same.
