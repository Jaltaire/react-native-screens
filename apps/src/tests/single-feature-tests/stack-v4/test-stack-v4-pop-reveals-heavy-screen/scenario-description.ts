import type { ScenarioDescription } from '@apps/tests/shared/helpers';

export const scenarioDescription: ScenarioDescription = {
  name: 'Pop Reveals Heavy Screen',
  key: 'test-stack-v4-pop-reveals-heavy-screen',
  details:
    'An opaque screen popped from above a screen with many views and large ' +
    'bitmaps plays its whole exit animation, instead of holding still and ' +
    'disappearing while the revealed screen is drawn again.',
  platforms: ['android'],
  e2eCoverage: 'tbd',
  smokeTest: false,
};
