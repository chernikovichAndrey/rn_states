import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MainPage } from '@/modules';
import { commonStyles } from '@/core';

export default function Index() {
  return (
    <SafeAreaView style={commonStyles.container}>
      <MainPage />
    </SafeAreaView>
  );
}
