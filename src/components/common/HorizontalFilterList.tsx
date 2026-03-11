import React from 'react';
import { ScrollView, StyleSheet, ViewStyle } from 'react-native';
FilterBadge
import { colors } from '../../utils/colors'; 
import FilterBadge from './FilterBadge';
import { Fonts } from '../../assets/fonts';

interface FilterItem {
  id: number;
  label: string;
  icon?: React.ReactNode;
}

interface HorizontalFilterListProps {
  items: FilterItem[];
  selectedId: number | null;
  onSelectItem: (id: number) => void;
  containerStyle?: ViewStyle;
}

export const HorizontalFilterList: React.FC<HorizontalFilterListProps> = ({
  items,
  selectedId,
  onSelectItem,
  containerStyle,
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
    >
      {items.map((item) => (
        <FilterBadge
          key={item.id}
          item={item}
          lableSize={14}
          lableColor={selectedId === item.id ? colors.black : colors.gray_1}
          fontFamily={
            selectedId === item.id
              ? Fonts.Inter_SemiBold
              : Fonts.Inter_Medium
          }
          bgColor={selectedId === item.id ? colors.primary : ''}
          onPress={() => onSelectItem(item.id)}
        />
      ))}
    </ScrollView>
  );
};

