import React, { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { ScreenStack, ScreenStackItem } from 'react-native-screens';
import { SettingsSwitch } from '@apps/shared';
import { createScenario } from '@apps/tests/shared/helpers';
import { scenarioDescription } from './scenario-description';

const REGION_RIGHT_INSET = 240;

function Region({ inset }: { inset: number }) {
  return (
    <View
      pointerEvents="none"
      style={[styles.region, { right: inset }]}
      testID="centering-region">
      <View style={styles.regionCenter} />
    </View>
  );
}

function Content({
  centered,
  setCentered,
  onOpen,
}: {
  centered: boolean;
  setCentered: (value: boolean) => void;
  onOpen: () => void;
}) {
  return (
    <View style={styles.screen}>
      {centered && <Region inset={REGION_RIGHT_INSET} />}
      <View style={styles.controls}>
        <SettingsSwitch
          testID="sheet-centering-insets-switch"
          label={`sheetCenteringInsets: { right: ${REGION_RIGHT_INSET} }`}
          value={centered}
          onValueChange={setCentered}
        />
        <Button testID="open-sheet" title="Open sheet" onPress={onOpen} />
      </View>
    </View>
  );
}

function SheetContent({
  centered,
  setCentered,
}: {
  centered: boolean;
  setCentered: (value: boolean) => void;
}) {
  return (
    <View style={styles.sheet}>
      <Text>
        {centered ? 'Centered over the region' : 'Placed by the system'}
      </Text>
      <SettingsSwitch
        testID="sheet-centering-insets-switch-in-sheet"
        label="sheetCenteringInsets"
        value={centered}
        onValueChange={setCentered}
      />
    </View>
  );
}

function TestStackV4SheetCenteringInsetsIOS() {
  const [centered, setCentered] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const sheetCenteringInsets = centered
    ? { right: REGION_RIGHT_INSET }
    : undefined;

  return (
    <ScreenStack style={styles.stack}>
      <ScreenStackItem
        screenId="screen"
        headerConfig={{ title: 'Sheet Centering Insets' }}>
        <Content
          centered={centered}
          setCentered={setCentered}
          onOpen={() => setIsSheetOpen(true)}
        />
      </ScreenStackItem>
      {isSheetOpen && (
        <ScreenStackItem
          screenId="sheet"
          stackPresentation="formSheet"
          sheetAllowedDetents={[0.5, 1.0]}
          sheetGrabberVisible
          sheetCenteringInsets={sheetCenteringInsets}
          onDismissed={() => setIsSheetOpen(false)}>
          <SheetContent centered={centered} setCentered={setCentered} />
        </ScreenStackItem>
      )}
    </ScreenStack>
  );
}

const styles = StyleSheet.create({
  stack: {
    flex: 1,
  },
  screen: {
    flex: 1,
    backgroundColor: 'white',
  },
  region: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(30, 144, 255, 0.15)',
    alignItems: 'center',
  },
  regionCenter: {
    width: 2,
    height: '100%',
    backgroundColor: 'rgba(30, 144, 255, 0.8)',
  },
  controls: {
    gap: 8,
    padding: 16,
  },
  sheet: {
    flex: 1,
    gap: 8,
    padding: 16,
    backgroundColor: 'white',
  },
});

export default createScenario(
  TestStackV4SheetCenteringInsetsIOS,
  scenarioDescription,
);
