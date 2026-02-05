import { View, Text } from 'react-native';
import React from 'react';
import { string } from '@/shared';
import { colors } from '@/core';

export const EmptyStateDetails: React.FC = () => {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', marginTop: 32 }}>
      <Text style={{ fontSize: 14, color: colors.secondText }}>{string.noSelectedState}</Text>
    </View>
  );
};
