import {
  SHEET_CENTERING_INSETS_UNSET,
  resolveSheetCenteringInsets,
} from '../sheet';

describe('resolveSheetCenteringInsets', () => {
  it('leaves the placement to the system when the insets are not set', () => {
    expect(resolveSheetCenteringInsets(undefined)).toEqual(
      SHEET_CENTERING_INSETS_UNSET,
    );
  });

  it('passes every given edge through', () => {
    expect(
      resolveSheetCenteringInsets({ top: 1, right: 84, bottom: 34, left: 2 }),
    ).toEqual({ top: 1, right: 84, bottom: 34, left: 2 });
  });

  it('counts an edge that is left out as zero', () => {
    expect(resolveSheetCenteringInsets({ right: 84 })).toEqual({
      top: 0,
      right: 84,
      bottom: 0,
      left: 0,
    });
  });

  it('centers over the whole window when every edge is zero', () => {
    expect(resolveSheetCenteringInsets({})).toEqual({
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
    });
  });

  it.each([
    ['a negative edge', { left: -1 }],
    ['an edge that is not a number', { top: Number.NaN }],
  ])('rejects %s in development', (_, insets) => {
    expect(() => resolveSheetCenteringInsets(insets)).toThrow(
      "[RNScreens] Provided value of 'sheetCenteringInsets' prop has an edge that is not a non-negative number.",
    );
  });

  it('leaves the placement to the system for an invalid edge in production', () => {
    const globalWithDev = global as unknown as { __DEV__: boolean };
    const wasDev = globalWithDev.__DEV__;
    globalWithDev.__DEV__ = false;
    try {
      expect(resolveSheetCenteringInsets({ right: -84 })).toEqual(
        SHEET_CENTERING_INSETS_UNSET,
      );
    } finally {
      globalWithDev.__DEV__ = wasDev;
    }
  });
});
