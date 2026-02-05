import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/core';
import { string } from '@/shared';
import { useStatesStore } from '../store';

export const PopulationMatch = () => {
  const { selectedState, stateDetails } = useStatesStore();

  const countiesSum = stateDetails!.reduce((sum, county) => sum + (county.population || 0), 0);
  const matches = countiesSum === selectedState!.population;
  const diff = countiesSum - selectedState!.population;

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Ionicons
        name={matches ? 'checkmark-circle' : 'alert-circle'}
        size={18}
        color={matches ? colors.success : colors.warning}
      />
      <Text style={[styles.matchText, matches ? styles.matchSuccess : styles.matchWarning]}>
        {matches ? string.populationsEqual : `${string.difference}: ${diff.toLocaleString()}`}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  matchText: {
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
    flexShrink: 1,
  },
  matchSuccess: {
    color: colors.success,
  },
  matchWarning: {
    color: colors.warning,
  },
});
