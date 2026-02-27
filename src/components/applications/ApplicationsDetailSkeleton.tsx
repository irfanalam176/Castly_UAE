import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
  Easing,
} from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

// ─── Shimmer Base ────────────────────────────────────────────────────────────

interface SkeletonBoxProps {
  width?: number | `${number}%`;
  height: number;
  borderRadius?: number;
  style?: object;
  progress: SharedValue<number>;
}

const SkeletonBox: React.FC<SkeletonBoxProps> = ({
  width: w = '100%',
  height,
  borderRadius = 8,
  style,
  progress,
}) => {
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0.4, 1]),
  }));

  return (
    <Animated.View
      style={[
        {
          width: w,
          height,
          borderRadius,
          backgroundColor: '#E8EDF2',
          overflow: 'hidden',
        },
        animatedStyle,
        style,
      ]}
    />
  );
};

// ─── Row helper ──────────────────────────────────────────────────────────────

const Row = ({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: object;
}) => <View style={[{ flexDirection: 'row', alignItems: 'center' }, style]}>{children}</View>;

// ─── Section Blocks ──────────────────────────────────────────────────────────

const TimelineRowSkeleton = ({ p }: { p: SharedValue<number> }) => (
  <Row style={{ justifyContent: 'space-between', marginBottom: 20 }}>
    {[0, 1, 2, 3].map(i => (
      <View key={i} style={{ alignItems: 'center', flex: 1 }}>
        <SkeletonBox width={36} height={36} borderRadius={18} progress={p} />
        <SkeletonBox
          width={60}
          height={10}
          borderRadius={5}
          progress={p}
          style={{ marginTop: 6 }}
        />
        {i < 3 && (
          <View
            style={{
              position: 'absolute',
              top: 18,
              left: '60%',
              width: '80%',
              height: 2,
              backgroundColor: '#E8EDF2',
            }}
          />
        )}
      </View>
    ))}
  </Row>
);

const InfoBannerSkeleton = ({ p }: { p: SharedValue<number> }) => (
  <View style={styles.infoBanner}>
    <SkeletonBox width={40} height={40} borderRadius={20} progress={p} />
    <View style={{ flex: 1, marginLeft: 12, gap: 8 }}>
      <SkeletonBox width="70%" height={13} progress={p} />
      <SkeletonBox width="90%" height={10} progress={p} />
    </View>
  </View>
);

const JobHeaderSkeleton = ({ p }: { p: SharedValue<number> }) => (
  <View style={{ marginBottom: 16 }}>
    <Row style={{ gap: 12 }}>
      <SkeletonBox width={48} height={48} borderRadius={12} progress={p} />
      <View style={{ flex: 1, gap: 8 }}>
        <SkeletonBox width="55%" height={14} progress={p} />
        <SkeletonBox width="40%" height={11} progress={p} />
      </View>
    </Row>
    <Row style={{ marginTop: 12, gap: 8 }}>
      <SkeletonBox width={60} height={11} progress={p} />
      <SkeletonBox width={80} height={11} progress={p} />
    </Row>
  </View>
);

const JobBadgesSkeleton = ({ p }: { p: SharedValue<number> }) => (
  <View style={styles.badgesGrid}>
    {[0, 1, 2, 3].map(i => (
      <View key={i} style={styles.badge}>
        <SkeletonBox width={24} height={24} borderRadius={12} progress={p} />
        <View style={{ gap: 6, marginTop: 8 }}>
          <SkeletonBox width={60} height={10} progress={p} />
          <SkeletonBox width={80} height={12} progress={p} />
        </View>
      </View>
    ))}
  </View>
);

const RoleDescriptionSkeleton = ({ p }: { p: SharedValue<number> }) => (
  <View style={{ gap: 8 }}>
    <SkeletonBox width="35%" height={13} progress={p} style={{ marginBottom: 4 }} />
    <SkeletonBox width="100%" height={11} progress={p} />
    <SkeletonBox width="95%" height={11} progress={p} />
    <SkeletonBox width="80%" height={11} progress={p} />
    {[0, 1, 2].map(i => (
      <Row key={i} style={{ gap: 8, marginTop: 4 }}>
        <SkeletonBox width={20} height={20} borderRadius={10} progress={p} />
        <SkeletonBox width="75%" height={11} progress={p} />
      </Row>
    ))}
    <Row style={{ justifyContent: 'space-between', marginTop: 16 }}>
      <SkeletonBox width={70} height={11} progress={p} />
      <SkeletonBox width={130} height={11} progress={p} />
    </Row>
  </View>
);

const PaymentBannerSkeleton = ({ p }: { p: SharedValue<number> }) => (
  <View style={{ gap: 12 }}>
    <Row style={{ gap: 10 }}>
      <SkeletonBox width={36} height={36} borderRadius={18} progress={p} />
      <View style={{ gap: 6 }}>
        <SkeletonBox width={120} height={12} progress={p} />
        <SkeletonBox width={90} height={10} progress={p} />
      </View>
    </Row>
    <SkeletonBox width="100%" height={52} borderRadius={10} progress={p} />
  </View>
);

const AboutBrandSkeleton = ({ p }: { p: SharedValue<number> }) => (
  <View>
    <SkeletonBox width={120} height={14} progress={p} style={{ marginBottom: 16 }} />
    <Row style={{ gap: 12 }}>
      <SkeletonBox width={52} height={52} borderRadius={14} progress={p} />
      <View style={{ flex: 1, gap: 8 }}>
        <SkeletonBox width="50%" height={13} progress={p} />
        <Row style={{ gap: 8 }}>
          <SkeletonBox width={50} height={10} progress={p} />
          <SkeletonBox width={70} height={10} progress={p} />
        </Row>
      </View>
      <SkeletonBox width={80} height={32} borderRadius={8} progress={p} />
    </Row>
  </View>
);

const TimelineCardSkeleton = ({ p }: { p: SharedValue<number> }) => (
  <View>
    <SkeletonBox width={160} height={14} progress={p} style={{ marginBottom: 16 }} />
    {[0, 1, 2, 3].map(i => (
      <Row key={i} style={{ gap: 12, marginBottom: 20, alignItems: 'flex-start' }}>
        <View style={{ alignItems: 'center' }}>
          <SkeletonBox width={32} height={32} borderRadius={16} progress={p} />
          {i < 3 && (
            <View
              style={{
                width: 2,
                height: 28,
                backgroundColor: '#E8EDF2',
                marginTop: 4,
              }}
            />
          )}
        </View>
        <View style={{ flex: 1, gap: 6, paddingTop: 4 }}>
          <SkeletonBox width="50%" height={12} progress={p} />
          <SkeletonBox width="70%" height={10} progress={p} />
        </View>
        <SkeletonBox width={65} height={10} progress={p} style={{ marginTop: 6 }} />
      </Row>
    ))}
  </View>
);

const FooterSkeleton = ({ p }: { p: SharedValue<number> }) => (
  <Row style={{ gap: 12 }}>
    <SkeletonBox
      width={width - 48 - 56 - 24}
      height={56}
      borderRadius={12}
      progress={p}
    />
    <SkeletonBox width={56} height={56} borderRadius={12} progress={p} />
  </Row>
);

// ─── Main Skeleton ────────────────────────────────────────────────────────────

const ApplicationsDetailSkeleton: React.FC = () => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, {
        duration: 900,
        easing: Easing.inOut(Easing.sin),
      }),
      -1,
      true,
    );
  }, []);

  return (
    <View style={styles.wrapper}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Timeline Row */}
        <View style={styles.section}>
          <TimelineRowSkeleton p={progress} />
          <InfoBannerSkeleton p={progress} />
        </View>

        {/* Job Header + Badges + Role */}
        <View style={styles.section}>
          <JobHeaderSkeleton p={progress} />
          <JobBadgesSkeleton p={progress} />
          <RoleDescriptionSkeleton p={progress} />
        </View>

        {/* Payment */}
        <View style={styles.section}>
          <PaymentBannerSkeleton p={progress} />
        </View>

        {/* About Brand */}
        <View style={styles.section}>
          <AboutBrandSkeleton p={progress} />
        </View>

        {/* Timeline Card */}
        <View style={styles.section}>
          <TimelineCardSkeleton p={progress} />
        </View>

        {/* Footer */}
        <View style={[styles.section, { flexDirection: 'row' }]}>
          <FooterSkeleton p={progress} />
        </View>
      </ScrollView>
    </View>
  );
};

export default ApplicationsDetailSkeleton;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#F0F4F8',
  },
  section: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    marginBottom: 8,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D6E8F7',
    borderRadius: 12,
    padding: 14,
    backgroundColor: '#EEF6FD',
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginVertical: 24,
  },
  badge: {
    width: (width - 48 - 16) / 2,
    backgroundColor: '#F5F8FB',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E8EDF2',
  },
});