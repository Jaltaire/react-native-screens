import type { ScenarioDescription } from '@apps/tests/shared/helpers';

export const scenarioDescription: ScenarioDescription = {
  name: 'Header Passes Touches Through Background (iOS)',
  key: 'test-stack-v4-header-passes-touches-through-background-ios',
  details:
    'A translucent header with `passesTouchesThroughBackground` lets a touch on the ' +
    "navigation bar's background reach the content beneath it, while its items keep their touches.",
  platforms: ['ios'],
  e2eCoverage: 'incomplete',
  smokeTest: false,
};
