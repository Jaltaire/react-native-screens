import React, { useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  ScreenStack,
  ScreenStackHeaderRightView,
  ScreenStackItem,
} from 'react-native-screens';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import PressableWithFeedback from '@apps/shared/PressableWithFeedback';
import { SettingsSwitch } from '@apps/shared';
import { createScenario } from '@apps/tests/shared/helpers';
import { scenarioDescription } from './scenario-description';

const BAR_ROW_HEIGHT = 44;

function Content({
  translucent,
  setTranslucent,
  passesTouchesThroughBackground,
  setPassesTouchesThroughBackground,
  stripPresses,
  onStripPress,
  itemPresses,
}: {
  translucent: boolean;
  setTranslucent: (value: boolean) => void;
  passesTouchesThroughBackground: boolean;
  setPassesTouchesThroughBackground: (value: boolean) => void;
  stripPresses: number;
  onStripPress: () => void;
  itemPresses: number;
}) {
  const insets = useSafeAreaInsets();
  const [scrollOffset, setScrollOffset] = useState(0);

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setScrollOffset(Math.round(event.nativeEvent.contentOffset.y));
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        testID="header-background-scroll"
        contentInsetAdjustmentBehavior="never"
        onScroll={onScroll}
        scrollEventThrottle={16}
        style={[
          styles.stripScroll,
          { top: translucent ? insets.top : 0, height: BAR_ROW_HEIGHT },
        ]}
        contentContainerStyle={styles.stripScrollContent}>
        <PressableWithFeedback
          testID="header-background-strip"
          onPress={onStripPress}
          style={styles.strip}
        />
      </ScrollView>
      <View
        pointerEvents="box-none"
        style={[
          styles.controls,
          { paddingTop: insets.top + BAR_ROW_HEIGHT * 2 },
        ]}>
        <SettingsSwitch
          testID="translucent-switch"
          label="translucent"
          value={translucent}
          onValueChange={setTranslucent}
        />
        <SettingsSwitch
          testID="passes-touches-through-background-switch"
          label="passesTouchesThroughBackground"
          value={passesTouchesThroughBackground}
          onValueChange={setPassesTouchesThroughBackground}
        />
        <Text testID="strip-press-count">{`Strip presses: ${stripPresses}`}</Text>
        <Text testID="item-press-count">{`Item presses: ${itemPresses}`}</Text>
        <Text testID="strip-scroll-offset">{`Strip scroll offset: ${scrollOffset}`}</Text>
      </View>
    </View>
  );
}

function TestStackV4HeaderPassesTouchesThroughBackground() {
  const [translucent, setTranslucent] = useState(true);
  const [passesTouchesThroughBackground, setPassesTouchesThroughBackground] =
    useState(false);
  const [stripPresses, setStripPresses] = useState(0);
  const [itemPresses, setItemPresses] = useState(0);

  return (
    <SafeAreaProvider>
      <ScreenStack style={styles.stack}>
        <ScreenStackItem
          screenId="screen"
          headerConfig={{
            title: 'Title',
            translucent,
            passesTouchesThroughBackground,
            children: (
              <ScreenStackHeaderRightView>
                <PressableWithFeedback
                  testID="header-item"
                  onPress={() => setItemPresses(count => count + 1)}>
                  <Text style={styles.item}>Item</Text>
                </PressableWithFeedback>
              </ScreenStackHeaderRightView>
            ),
          }}>
          <Content
            translucent={translucent}
            setTranslucent={setTranslucent}
            passesTouchesThroughBackground={passesTouchesThroughBackground}
            setPassesTouchesThroughBackground={
              setPassesTouchesThroughBackground
            }
            stripPresses={stripPresses}
            onStripPress={() => setStripPresses(count => count + 1)}
            itemPresses={itemPresses}
          />
        </ScreenStackItem>
      </ScreenStack>
    </SafeAreaProvider>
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
  stripScroll: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
  stripScrollContent: {
    height: BAR_ROW_HEIGHT * 3,
  },
  strip: {
    height: BAR_ROW_HEIGHT,
    backgroundColor: 'rgba(30, 144, 255, 0.3)',
  },
  controls: {
    gap: 8,
    paddingHorizontal: 16,
  },
  item: {
    padding: 8,
  },
});

export default createScenario(
  TestStackV4HeaderPassesTouchesThroughBackground,
  scenarioDescription,
);
