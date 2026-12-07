import type { ScenarioGroup } from '@apps/tests/shared/helpers';
import TestStackV4Orientation from './stack-v4-orientation';
import TestStackV4HeaderPassesTouchesThroughBackground from './test-stack-v4-header-passes-touches-through-background';
import TestStackV4PopRevealsHeavyScreen from './test-stack-v4-pop-reveals-heavy-screen';
import TestStackV4SheetCenteringInsetsIOS from './test-stack-v4-sheet-centering-insets-ios';

export { default as TestStackV4Orientation } from './stack-v4-orientation';
export { default as TestStackV4HeaderPassesTouchesThroughBackground } from './test-stack-v4-header-passes-touches-through-background';
export { default as TestStackV4PopRevealsHeavyScreen } from './test-stack-v4-pop-reveals-heavy-screen';
export { default as TestStackV4SheetCenteringInsetsIOS } from './test-stack-v4-sheet-centering-insets-ios';

const scenarios = {
  TestStackV4Orientation,
  TestStackV4HeaderPassesTouchesThroughBackground,
  TestStackV4PopRevealsHeavyScreen,
  TestStackV4SheetCenteringInsetsIOS,
};

const StackV4ScenarioGroup: ScenarioGroup<keyof typeof scenarios> = {
  name: 'Stack v4',
  details: 'Single feature tests for Stack v4',
  scenarios,
};

export default StackV4ScenarioGroup;
