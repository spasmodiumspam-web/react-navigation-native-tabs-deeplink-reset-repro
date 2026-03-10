import type { NavigatorScreenParams } from '@react-navigation/native';

export type RootTabParamList = {
  TabOne: undefined;
  TabTwo: undefined;
  TabThree: undefined;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<RootTabParamList> | undefined;
  Details: {
    openedFrom: 'deeplink' | 'manual';
    url?: string;
    at: string;
  };
};
