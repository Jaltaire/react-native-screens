import type { ScenarioDescription } from '@apps/tests/shared/helpers';

export const scenarioDescription: ScenarioDescription = {
  name: 'Sheet Centering Insets (iOS)',
  key: 'test-stack-v4-sheet-centering-insets-ios',
  details:
    'A floating sheet with `sheetCenteringInsets` centers itself over the region of the window ' +
    'that the insets leave, instead of over the whole window.',
  platforms: ['ios'],
  e2eCoverage: 'tbd',
  smokeTest: false,
};
