import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
  SharedValue,
} from 'react-native-reanimated';
import { colors } from '../../utils/colors';
import { correctSize } from '../../utils';
import { btmContainer } from '../../utils/layout';
import ScreenWrapper from '../../components/layout/ScreenWrapper';

// ─── Single shimmer bone ──────────────────────────────────────────────────────

type BoneProps = {
  width: number | string;
  height: number;
  borderRadius?: number;
  style?: object;
  opacity: SharedValue<number>;
};

function SkeletonBone({ width, height, borderRadius = 8, style, opacity }: BoneProps) {
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: colors.gray,
        },
        animatedStyle,
        style,
      ]}
    />
  );
}

// ─── Main skeleton ────────────────────────────────────────────────────────────

export default function UploadPhotoSkeleton() {
  const opacity = useSharedValue(0.35);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.75, { duration: 900, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.35, { duration: 900, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
      false,
    );
  }, []);

  const b = (
    w: number | string,
    h: number,
    opts?: { borderRadius?: number; style?: object },
  ) => (
    <SkeletonBone
      width={w}
      height={h}
      borderRadius={opts?.borderRadius}
      style={opts?.style}
      opacity={opacity}
    />
  );

  return (
    <ScreenWrapper>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
      >
        <View style={styles.body}>

          {/* ── Logo / back row ─────────────────────────────────────────── */}
          <View style={styles.row}>
            {b(32, 32, { borderRadius: 50 })}
            {b(80, 20, { borderRadius: 6 })}
          </View>

          {/* ── Main heading ────────────────────────────────────────────── */}
          {b('70%', 34, { borderRadius: 6, style: { marginTop: correctSize(48), marginBottom: correctSize(8) } })}

          {/* ── Sub-heading (2 lines) ────────────────────────────────────── */}
          {b('100%', 14, { borderRadius: 4, style: { marginBottom: correctSize(6) } })}
          {b('55%', 14, { borderRadius: 4, style: { marginBottom: correctSize(32) } })}

          {/* ── Info banner ─────────────────────────────────────────────── */}
          {b('100%', 64, { borderRadius: 12, style: { marginBottom: correctSize(32) } })}

          {/* ── "Required Photos" label + badge ────────────────────────── */}
          <View style={[styles.row, { marginBottom: correctSize(24) }]}>
            {b('40%', 20, { borderRadius: 4 })}
            {b(90, 28, { borderRadius: 20 })}
          </View>

          {/* ── Upload card ─────────────────────────────────────────────── */}
          <View style={styles.uploadCard}>
            {/* Card header row */}
            <View style={[styles.row, { marginBottom: correctSize(16) }]}>
              <View style={styles.iconRow}>
                {b(44, 44, { borderRadius: 50 })}
                <View style={{ marginLeft: correctSize(12) }}>
                  {b(90, 14, { borderRadius: 4, style: { marginBottom: 6 } })}
                  {b(130, 12, { borderRadius: 4 })}
                </View>
              </View>
              {b(24, 24, { borderRadius: 50 })}
            </View>

            {/* Drop zone */}
            <View style={styles.dropZone}>
              {b(56, 56, {
                borderRadius: 50,
                style: { alignSelf: 'center', marginBottom: correctSize(13) },
              })}
              {b(120, 14, {
                borderRadius: 4,
                style: { alignSelf: 'center', marginBottom: 6 },
              })}
              {b(150, 12, {
                borderRadius: 4,
                style: { alignSelf: 'center', marginBottom: correctSize(20) },
              })}
              <View style={styles.btnRow}>
                {b('48%', 44, { borderRadius: 12 })}
                {b('48%', 44, { borderRadius: 12 })}
              </View>
            </View>
          </View>

          {/* ── Guidelines card ─────────────────────────────────────────── */}
          <View style={styles.guidelinesCard}>
            <View style={[styles.row, { marginBottom: correctSize(16) }]}>
              {b(40, 40, { borderRadius: 50 })}
              {b(120, 16, { borderRadius: 4, style: { marginLeft: correctSize(12), flex: 1 } })}
            </View>
            {[...Array(4)].map((_, i) => (
              <View key={i} style={styles.guideRow}>
                {b(16, 16, { borderRadius: 50 })}
                {b('80%', 14, { borderRadius: 4, style: { marginLeft: correctSize(12) } })}
              </View>
            ))}
          </View>

        </View>

        {/* ── Bottom bar ──────────────────────────────────────────────────── */}
        <View style={btmContainer.bottomContainer}>
          <View style={[styles.row, { marginBottom: 4 }]}>
            {b(100, 12, { borderRadius: 4 })}
            {b(32, 12, { borderRadius: 4 })}
          </View>
          {b('100%', 6, { borderRadius: 10, style: { marginBottom: correctSize(12) } })}
          {b('100%', 52, { borderRadius: 12 })}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    marginTop: correctSize(20),
  },
  body: {
    paddingHorizontal: correctSize(24),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  uploadCard: {
    padding: correctSize(22),
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.gray,
    marginBottom: correctSize(24),
  },
  dropZone: {
    backgroundColor: colors.lightBlue_5,
    borderRadius: 12,
    padding: correctSize(26),
  },
  btnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  guidelinesCard: {
    padding: correctSize(22),
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.gray,
    marginBottom: correctSize(24),
  },
  guideRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: correctSize(12),
  },
});