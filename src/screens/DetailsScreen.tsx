import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../navigation/types';

type DetailsScreenProps = NativeStackScreenProps<RootStackParamList, 'Details'>;

export default function DetailsScreen({ route }: DetailsScreenProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Details</Text>
      <Text style={styles.subtitle}>Opened from: {route.params.openedFrom}</Text>
      {route.params.url ? <Text style={styles.url}>URL: {route.params.url}</Text> : null}
      <Text style={styles.timestamp}>At: {route.params.at}</Text>
      <Text style={styles.hint}>Back goes to Tab 3 after deeplink reset.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 8,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 15,
  },
  url: {
    color: '#334155',
    fontSize: 12,
    textAlign: 'center',
  },
  timestamp: {
    color: '#64748b',
    fontSize: 12,
  },
  hint: {
    marginTop: 12,
    textAlign: 'center',
    color: '#0f172a',
    fontSize: 13,
    fontWeight: '600',
  },
});
