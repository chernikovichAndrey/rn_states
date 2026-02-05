import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/core';
import { StateDetails, string } from '@/shared';

type CountyItemProps = {
  item: StateDetails;
};

export const CountyItem: React.FC<CountyItemProps> = ({ item }: CountyItemProps) => {
  return (
    <View style={styles.countyItem}>
      <Text style={styles.countyName}>{item.county}</Text>
      <Text style={styles.countyPopulation}>
        {string.population + ': ' + item.population.toLocaleString()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  countyItem: {
    padding: 8,
    backgroundColor: colors.white,
    marginVertical: 2,
    marginRight: 4,
    borderRadius: 8,
    ...colors.shadow,
  },
  countyName: {
    fontSize: 12,
    color: colors.mainText,
  },
  countyPopulation: {
    fontSize: 12,
    color: colors.secondText,
  },
});
