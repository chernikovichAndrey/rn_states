import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '@/core';
import { Loader, showErrorAlert } from '@/shared';
import { FilterBar, StatesList, StateDetails } from '@modules/main/components';
import { useStatesStore } from '../store';

export const MainPage: React.FC = () => {
  const { getStates, isStatesLoading, errorMessage, clearError } = useStatesStore();

  useEffect(() => {
    getStates();
  }, [getStates]);

  useEffect(() => {
    if (errorMessage) {
      showErrorAlert(errorMessage, clearError);
    }
  }, [errorMessage]);

  if (isStatesLoading) return <Loader />;

  return (
    <View style={styles.container}>
      <FilterBar />
      <View style={styles.content}>
        <View style={styles.listSection}>
          <StatesList />
        </View>
        <View style={styles.listSection}>
          <StatesList isFilterList={true} />
        </View>
        <View style={styles.detailsSection}>
          <StateDetails />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    flex: 1,
    paddingHorizontal: 6,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
  },
  listSection: {
    flex: 0.5,
  },
  detailsSection: {
    flex: 0.8,
  },
});
