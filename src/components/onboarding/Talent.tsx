import { View, Text, StyleSheet, FlatList } from 'react-native';
import React, { useState } from 'react';
import { colors } from '../../utils/colors';
import { correctSize } from '../../utils';
import TalentCard from './atoms/TalentCard';

const TALENTS = [
  { id: 1, title: 'Fashion Model', emoji: '👗' },
  { id: 2, title: 'Fitness Model', emoji: '💪' },
  { id: 3, title: 'Brand Ambassador', emoji: '🌟' },
  { id: 4, title: 'Content Creator', emoji: '📱' },
  { id: 5, title: 'Actor', emoji: '🎬' },
  { id: 6, title: 'Commercial', emoji: '📺' },
  { id: 7, title: 'Runway Model', emoji: '👠' },
  { id: 8, title: 'Presenter / Host', emoji: '🎤' },
]

const Talent = () => {
  const [selectedId, setSelectedId] = useState<number | null>(null)

  return (
    <FlatList
      data={TALENTS}
      keyExtractor={(item) => item.id.toString()}
      numColumns={2}
      scrollEnabled={false}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <TalentCard
          title={item.title}
          image={item.emoji}
          selected={selectedId === item.id}
          onPress={() => setSelectedId(item.id)}
        />
      )}
    />
  );
};

export default Talent;

const styles = StyleSheet.create({
  list: {
    gap: correctSize(8),
  },
  row: {
    gap: correctSize(8),
  },
});