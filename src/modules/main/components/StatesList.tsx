import React, { useMemo } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { ListEmpty, State, string } from '@/shared';
import { useStatesStore } from '../store';
import { StateItem } from '@modules/main/components/StateItem';
import { commonStyles } from '@/core';

type StatesListProps = {
  isFilterList?: boolean;
};

export const StatesList: React.FC<StatesListProps> = ({
  isFilterList = false,
}: StatesListProps) => {
  const { states, filterText, highlightedStates, selectState, toggleHighlight } = useStatesStore();

  const filteredStates = useMemo(() => {
    if (!filterText) {
      return states;
    }
    const searchText = filterText.toLowerCase();
    return states.filter(state => state.state.toLowerCase().includes(searchText));
  }, [states, filterText]);

  const handleSingleTap = (state: State) => {
    selectState(state);
  };

  const handleDoubleTap = (stateName: string) => {
    toggleHighlight(stateName);
  };

  const renderItem = ({ item }: { item: State }) => (
    <StateItem
      state={item}
      isHighlighted={highlightedStates.has(item.state)}
      onSingleTap={handleSingleTap}
      onDoubleTap={handleDoubleTap}
    />
  );

  return (
    <FlatList
      data={isFilterList ? filteredStates : states}
      showsVerticalScrollIndicator={false}
      renderItem={renderItem}
      keyExtractor={item => item.state}
      style={commonStyles.container}
      contentContainerStyle={styles.contentContainer}
      ListEmptyComponent={() => <ListEmpty message={string.noStates} />}
    />
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    flexGrow: 1,
    paddingBottom: 16,
  },
});
