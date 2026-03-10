import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type TabScreenProps = {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
};

export default function TabScreen({
  title,
  actionLabel,
  onActionPress,
}: TabScreenProps): React.JSX.Element {
  const showAction = Boolean(actionLabel && onActionPress);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {showAction ? (
        <Pressable onPress={onActionPress} style={styles.button}>
          <Text style={styles.buttonText}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    gap: 16,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  button: {
    backgroundColor: '#172033',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});
