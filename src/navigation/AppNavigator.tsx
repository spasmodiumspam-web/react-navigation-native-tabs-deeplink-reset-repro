import React from 'react';
import {
  createNavigationContainerRef,
  type InitialState,
  NavigationContainer,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  createNativeBottomTabNavigator,
  type NativeBottomTabIcon,
} from '@react-navigation/bottom-tabs/unstable';
import { Linking } from 'react-native';

import DetailsScreen from '../screens/DetailsScreen';
import TabScreen from '../screens/TabScreen';
import type { RootStackParamList, RootTabParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createNativeBottomTabNavigator<RootTabParamList>();

const tabOneIcon = require('../assets/tab-icons/tab-one.png');
const tabTwoIcon = require('../assets/tab-icons/tab-two.png');
const tabThreeIcon = require('../assets/tab-icons/tab-three.png');

const navigationRef = createNavigationContainerRef<RootStackParamList>();
const TAB3_DETAILS_DEEPLINK = 'buggednav://tab3/details';
const normalizedDeepLinkTarget = normalizeDeepLink(TAB3_DETAILS_DEEPLINK);

function normalizeDeepLink(url: string): string {
  return url.trim().toLowerCase().replace(/[?#].*$/, '').replace(/\/+$/, '');
}

function isTab3DetailsDeepLink(url: string): boolean {
  return normalizeDeepLink(url) === normalizedDeepLinkTarget;
}

function buildDeepLinkResetState(url: string): InitialState {
  return {
    index: 1,
    routes: [
      {
        name: 'Tabs',
        state: {
          index: 2,
          routes: [
            { name: 'TabOne' },
            { name: 'TabTwo' },
            { name: 'TabThree' },
          ],
        },
      },
      {
        name: 'Details',
        params: {
          openedFrom: 'deeplink',
          url,
          at: new Date().toISOString(),
        },
      },
    ],
  };
}

type NativeIconConfig = {
  focusedSource: number;
  idleSource: number;
};

function createFakeNativeIcon(config: NativeIconConfig) {
  return ({ focused }: { focused: boolean }): NativeBottomTabIcon => {
    return {
      type: 'image',
      source: focused ? config.focusedSource : config.idleSource,
      tinted: true,
    };
  };
}

function TabsNavigator(): React.JSX.Element {
  const navigateToDetails = React.useCallback(() => {
    if (!navigationRef.isReady()) {
      return;
    }

    navigationRef.navigate('Details', {
      openedFrom: 'manual',
      at: new Date().toISOString(),
    });
  }, []);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: '#000000' },
        tabBarActiveTintColor: '#ffffff',
        tabBarInactiveTintColor: '#9ca3af',
      }}>
      <Tab.Screen
        name="TabOne"
        options={{
          title: 'Tab 1',
          tabBarIcon: createFakeNativeIcon({
            focusedSource: tabOneIcon,
            idleSource: tabOneIcon,
          }),
        }}>
        {() => <TabScreen title="Tab 1" />}
      </Tab.Screen>
      <Tab.Screen
        name="TabTwo"
        options={{
          title: 'Tab 2',
          tabBarIcon: createFakeNativeIcon({
            focusedSource: tabTwoIcon,
            idleSource: tabTwoIcon,
          }),
        }}>
        {() => <TabScreen title="Tab 2" />}
      </Tab.Screen>
      <Tab.Screen
        name="TabThree"
        options={{
          title: 'Tab 3',
          tabBarIcon: createFakeNativeIcon({
            focusedSource: tabThreeIcon,
            idleSource: tabThreeIcon,
          }),
        }}>
        {() => (
          <TabScreen
            title="Tab 3"
            actionLabel="Navigate to Details"
            onActionPress={navigateToDetails}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function AppNavigator(): React.JSX.Element {
  const pendingUrlRef = React.useRef<string | null>(null);

  const rebuildHistoryForDeepLink = React.useCallback((url: string) => {
    if (!navigationRef.isReady()) {
      pendingUrlRef.current = url;
      return;
    }

    navigationRef.resetRoot(buildDeepLinkResetState(url));
  }, []);

  const handleIncomingUrl = React.useCallback(
    (url: string) => {
      if (isTab3DetailsDeepLink(url)) {
        rebuildHistoryForDeepLink(url);
      }
    },
    [rebuildHistoryForDeepLink],
  );

  React.useEffect(() => {
    let isMounted = true;

    const loadInitialUrl = async () => {
      const initialUrl = await Linking.getInitialURL();
      if (isMounted && initialUrl) {
        handleIncomingUrl(initialUrl);
      }
    };

    void loadInitialUrl();

    const subscription = Linking.addEventListener('url', ({ url }) => {
      handleIncomingUrl(url);
    });

    return () => {
      isMounted = false;
      subscription.remove();
    };
  }, [handleIncomingUrl]);

  return (
    <NavigationContainer
      ref={navigationRef}
      onReady={() => {
        if (pendingUrlRef.current) {
          const pendingUrl = pendingUrlRef.current;
          pendingUrlRef.current = null;
          rebuildHistoryForDeepLink(pendingUrl);
        }
      }}>
      <Stack.Navigator>
        <Stack.Screen
          name="Tabs"
          component={TabsNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={{ title: 'Details' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
