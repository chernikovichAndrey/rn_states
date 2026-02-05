import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/core';
import React from 'react';

type ListEmptyProps = {
  message: string;
};

export const ListEmpty: React.FC<ListEmptyProps> = ({ message }: ListEmptyProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.emptyText}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 32,
  },
  emptyText: {
    fontSize: 14,
    color: colors.secondText,
  },
});
