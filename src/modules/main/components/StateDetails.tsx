import React from 'react';
import { Text, View, FlatList, Pressable } from 'react-native';
import { colors } from '@/core';
import { useStatesStore } from '../store';
import { Ionicons } from '@expo/vector-icons';
import { ListEmpty, Loader, string } from '@/shared';
import { styles } from './StateDetails.styles';
import { PopulationMatch } from '@modules/main/components/PopulationMatch';
import { CountyItem } from '@modules/main/components/CountyItem';

export const StateDetails: React.FC = () => {
  const { selectedState, stateDetails, isLoadingDetails, clearSelection } = useStatesStore();

  if (!selectedState) return <ListEmpty message={string.noSelectedState} />;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{selectedState?.state}</Text>
        <Pressable onPress={clearSelection} style={styles.closeButton}>
          <Ionicons name={'close'} size={24} color={colors.black} />
        </Pressable>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>{string.totalPopulation}</Text>
        <Text style={styles.value}>{selectedState?.population.toLocaleString()}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>{string.numberOfCounties}</Text>
        <Text style={styles.value}>{selectedState?.counties}</Text>
      </View>

      {stateDetails && stateDetails.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.label}>{string.populationMatch}</Text>
          <View style={styles.matchIndicator}>
            <PopulationMatch />
          </View>
        </View>
      )}

      <FlatList
        style={styles.content}
        showsVerticalScrollIndicator={false}
        data={stateDetails || []}
        keyExtractor={(item, index) => `${item.county}-${index}`}
        ListEmptyComponent={() => !isLoadingDetails && <ListEmpty message={string.noCounty} />}
        renderItem={({ item }) => <CountyItem item={item} />}
        contentContainerStyle={styles.contentContainer}
      />
      {isLoadingDetails && <Loader />}
    </View>
  );
};
