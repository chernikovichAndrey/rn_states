import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { DoublePressable, State, string } from '@/shared';
import { colors } from '@/core';

interface StateItemProps {
  state: State;
  isHighlighted: boolean;
  onSingleTap: (state: State) => void;
  onDoubleTap: (stateName: string) => void;
}

export const StateItem: React.FC<StateItemProps> = ({
  state,
  isHighlighted,
  onSingleTap,
  onDoubleTap,
}) => {
  const onTap = () => {
    onSingleTap(state);
  };

  const onDoublePress = () => {
    onDoubleTap(state.state);
  };

  return (
    <DoublePressable
      style={[styles.container, isHighlighted && styles.highlighted]}
      onPress={onTap}
      onDoublePress={onDoublePress}
    >
      <View style={styles.content}>
        <Text style={styles.stateName}>{state.state}</Text>
        <Text style={styles.infoText}>
          {string.population + ': ' + state.population.toLocaleString()}
        </Text>
        <Text style={styles.infoText}>
          {string.counties + ': ' + state.counties.toLocaleString()}
        </Text>
      </View>
    </DoublePressable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    padding: 6,
    marginVertical: 2,
    marginRight: 4,
    borderRadius: 8,
    ...colors.shadow,
  },
  highlighted: {
    backgroundColor: colors.highlightedBackground,
  },
  content: {
    flex: 1,
  },
  stateName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.mainText,
    marginBottom: 4,
  },
  infoText: {
    fontSize: 12,
    color: colors.secondText,
  },
});
