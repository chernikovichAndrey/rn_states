import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { colors } from '@/core';
import { string } from '@/shared';
import { useStatesStore } from '../store';

export const FilterBar: React.FC = () => {
  const { filterText, setFilterText } = useStatesStore();

  const handleTextChange = (text: string) => {
    setFilterText(text);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={filterText}
        onChangeText={handleTextChange}
        placeholder={string.filterPlaceholder}
        placeholderTextColor={colors.secondText}
        autoCapitalize={'none'}
        autoCorrect={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    backgroundColor: colors.background,
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: colors.black,
    ...colors.shadow,
    backgroundColor: colors.white,
    borderColor: colors.gray,
  },
});
