import React, { useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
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
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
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
  stripGestureTaps,
  onStripGestureTap,
  itemPresses,
  paddedItemPresses,
}: {
  translucent: boolean;
  setTranslucent: (value: boolean) => void;
  passesTouchesThroughBackground: boolean;
  setPassesTouchesThroughBackground: (value: boolean) => void;
  stripPresses: number;
  onStripPress: () => void;
  stripGestureTaps: number;
  onStripGestureTap: () => void;
  itemPresses: number;
  paddedItemPresses: number;
}) {
  const insets = useSafeAreaInsets();
  const [scrollOffset, setScrollOffset] = useState(0);
  const stripTap = Gesture.Tap().runOnJS(true).onStart(onStripGestureTap);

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
        <GestureDetector gesture={stripTap}>
          <View collapsable={false}>
            <PressableWithFeedback
              testID="header-background-strip"
              onPress={onStripPress}
              style={styles.strip}
            />
          </View>
        </GestureDetector>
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
        <Text testID="strip-gesture-tap-count">{`Strip gesture taps: ${stripGestureTaps}`}</Text>
        <Text testID="item-press-count">{`Item presses: ${itemPresses}`}</Text>
        <Text testID="padded-item-press-count">{`Padded item presses: ${paddedItemPresses}`}</Text>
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
  const [stripGestureTaps, setStripGestureTaps] = useState(0);
  const [itemPresses, setItemPresses] = useState(0);
  const [paddedItemPresses, setPaddedItemPresses] = useState(0);

  return (
    <GestureHandlerRootView style={styles.stack}>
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
                  <Pressable
                    testID="header-padded-item"
                    onPress={() => setPaddedItemPresses(count => count + 1)}
                    style={styles.paddedItem}>
                    <Text>Padded</Text>
                  </Pressable>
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
              stripGestureTaps={stripGestureTaps}
              onStripGestureTap={() => setStripGestureTaps(count => count + 1)}
              itemPresses={itemPresses}
              paddedItemPresses={paddedItemPresses}
            />
          </ScreenStackItem>
        </ScreenStack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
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
  paddedItem: {
    paddingHorizontal: 24,
    paddingVertical: 8,
  },
});

export default createScenario(
  TestStackV4HeaderPassesTouchesThroughBackground,
  scenarioDescription,
);
