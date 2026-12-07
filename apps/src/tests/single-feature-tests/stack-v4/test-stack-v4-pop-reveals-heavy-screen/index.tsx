import React from 'react';
import {
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import {
  createNativeStackNavigator,
  type NativeStackScreenProps,
} from '@react-navigation/native-stack';
import { createScenario } from '@apps/tests/shared/helpers';
import { scenarioDescription } from './scenario-description';

type Routes = {
  Heavy: undefined;
  Pushed: undefined;
  FullScreenModal: undefined;
};

const Stack = createNativeStackNavigator<Routes>();

const TILE_COUNT = 600;
const IMAGE_HEIGHTS = [420, 640, 860, 1080];
const TILE_COLORS = ['#ffd6a5', '#caffbf', '#9bf6ff', '#bdb2ff', '#ffc6ff'];

function Tile({ index }: { index: number }) {
  return (
    <View
      style={[
        styles.tile,
        { backgroundColor: TILE_COLORS[index % TILE_COLORS.length] },
      ]}>
      <Text style={styles.tileTitle}>{`Tile ${index + 1}`}</Text>
      <Text style={styles.tileDetail}>{`Row ${
        Math.floor(index / 4) + 1
      }`}</Text>
    </View>
  );
}

function Heavy({ navigation }: NativeStackScreenProps<Routes, 'Heavy'>) {
  return (
    <ScrollView
      testID="heavy-screen-scroll"
      style={styles.heavy}
      contentContainerStyle={styles.heavyContent}>
      <Text>
        Push the opaque screen or present it as a full screen modal, then go
        back. The opaque screen must slide out over its whole exit animation,
        with no frame where it holds still and then disappears at once.
      </Text>
      <Button
        testID="pop-reveals-heavy-screen-push"
        title="Push Opaque Screen"
        onPress={() => navigation.navigate('Pushed')}
      />
      <Button
        testID="pop-reveals-heavy-screen-present"
        title="Present Full Screen Modal"
        onPress={() => navigation.navigate('FullScreenModal')}
      />
      {IMAGE_HEIGHTS.map(height => (
        <Image
          key={height}
          source={require('@assets/trees.jpg')}
          style={[styles.image, { height }]}
          resizeMode="cover"
        />
      ))}
      <View style={styles.tiles}>
        {Array.from({ length: TILE_COUNT }, (_, index) => (
          <Tile key={index} index={index} />
        ))}
      </View>
    </ScrollView>
  );
}

function Opaque({ navigation }: { navigation: { goBack: () => void } }) {
  return (
    <View style={styles.opaque}>
      <Text style={styles.opaqueText}>OPAQUE SCREEN</Text>
      <Button
        testID="pop-reveals-heavy-screen-back"
        title="Go Back"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

function TestStackV4PopRevealsHeavyScreen() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Heavy" component={Heavy} />
        <Stack.Screen name="Pushed" component={Opaque} />
        <Stack.Screen
          name="FullScreenModal"
          component={Opaque}
          options={{
            presentation: 'fullScreenModal',
            animation: 'slide_from_bottom',
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  heavy: {
    flex: 1,
    backgroundColor: 'white',
  },
  heavyContent: {
    gap: 16,
    padding: 16,
  },
  image: {
    width: '100%',
  },
  tiles: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tile: {
    width: '23%',
    padding: 8,
    borderRadius: 8,
  },
  tileTitle: {
    fontWeight: '700',
  },
  tileDetail: {
    fontSize: 12,
  },
  opaque: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
    backgroundColor: '#ff8c00',
  },
  opaqueText: {
    fontSize: 32,
    fontWeight: '700',
  },
});

export default createScenario(
  TestStackV4PopRevealsHeavyScreen,
  scenarioDescription,
);
