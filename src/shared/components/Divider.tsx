import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '@/core';

type DividerProps = {
  isHorizontal?: boolean;
};

export const Divider: React.FC<DividerProps> = ({ isHorizontal = true }: DividerProps) => {
  return <View style={[styles.divider, isHorizontal ? styles.horizontal : styles.vertical]} />;
};

const styles = StyleSheet.create({
  divider: {
    backgroundColor: colors.border,
  },
  horizontal: {
    height: 1,
    width: '90%',
    marginHorizontal: '5%',
  },
  vertical: {
    width: 1,
    height: '100%',
  },
});
