// components/home/JobCardSkeleton.tsx
import React, { useEffect } from 'react';
import { DimensionValue, StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { correctSize } from '../../utils';
import { colors } from '../../utils/colors';

// Single definition outside — used by StyleSheet.create below
const box = (width: DimensionValue, height: number, radius = 6) => ({
  width,
  height: correctSize(height),
  borderRadius: correctSize(radius),
  backgroundColor: colors.gray,
});

const JobCardSkeleton = () => {
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 900 }),
        withTiming(0.4, { duration: 900 }),
      ),
      -1, // infinite
      false,
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.card, animatedStyle]}>
      {/* Top row: avatar + title block */}
      <View style={styles.row}>
        <View style={styles.avatar} />
        <View style={styles.titleBlock}>
          <View style={styles.titleLine} />
          <View style={styles.subtitleLine} />
        </View>
      </View>

      {/* Tag pills */}
      <View style={styles.tagsRow}>
        <View style={styles.tag} />
        <View style={styles.tag} />
        <View style={styles.tagShort} />
      </View>

      {/* Description lines */}
      <View style={styles.descLine} />
      <View style={[styles.descLine, { width: '70%' }]} />

      {/* Bottom row: price + button */}
      <View style={styles.bottomRow}>
        <View style={styles.priceLine} />
        <View style={styles.applyBtn} />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: correctSize(16),
    padding: correctSize(16),
    marginBottom: correctSize(12),
    gap: correctSize(12),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(12),
  },
  avatar: {
    ...box(48, 48, 24),
  },
  titleBlock: {
    flex: 1,
    gap: correctSize(6),
  },
  titleLine: {
    ...box('70%', 14),
  },
  subtitleLine: {
    ...box('45%', 10),
  },
  tagsRow: {
    flexDirection: 'row',
    gap: correctSize(8),
  },
  tag: {
    ...box(72, 24, 20),
  },
  tagShort: {
    ...box(50, 24, 20),
  },
  descLine: {
    ...box('100%', 10),
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: correctSize(4),
  },
  priceLine: {
    ...box('30%', 14),
  },
  applyBtn: {
    ...box(90, 34, 10),
  },
});

export default JobCardSkeleton;