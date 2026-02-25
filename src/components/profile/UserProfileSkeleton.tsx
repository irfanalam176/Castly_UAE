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
import { correctSize } from '../../utils';

const { width } = Dimensions.get('window');

// ─── Shimmer Base ──────────────────────────────────────────────────────────────
const ShimmerBox = ({
  width: w,
  height: h,
  borderRadius = 8,
  style,
}: {
  width?: number | string;
  height: number;
  borderRadius?: number;
  style?: any;
}) => {
  const shimmer = useSharedValue(0);

  useEffect(() => {
    shimmer.value = withRepeat(
      withTiming(1, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(shimmer.value, [0, 1], [0.4, 0.85]),
  }));

  return (
    <Animated.View
      style={[
        {
          width: w,
          height: h,
          borderRadius,
          backgroundColor: '#E2E8F0',
        },
        animatedStyle,
        style,
      ]}
    />
  );
};

// ─── User Info Card ────────────────────────────────────────────────────────────
const UserInfoCardSkeleton = () => (
  <View style={styles.userInfoCard}>
    {/* Avatar */}
    <View style={styles.avatarContainer}>
      <ShimmerBox width={90} height={90} borderRadius={100} />
      <ShimmerBox
        width={28}
        height={28}
        borderRadius={100}
        style={styles.editBadge}
      />
    </View>
    {/* Name + role */}
    <View style={styles.userInfoText}>
      <ShimmerBox width={140} height={20} borderRadius={6} style={{ marginBottom: 8 }} />
      <ShimmerBox width={80} height={14} borderRadius={6} style={{ marginBottom: 10 }} />
      {/* Stars */}
      <View style={styles.row}>
        {[1, 2, 3, 4, 5].map(i => (
          <ShimmerBox key={i} width={14} height={14} borderRadius={4} style={{ marginRight: 4 }} />
        ))}
        <ShimmerBox width={60} height={13} borderRadius={6} style={{ marginLeft: 4 }} />
      </View>
    </View>
  </View>
);

// ─── Detail Card ───────────────────────────────────────────────────────────────
const DetailCardSkeleton = ({ children, height = 80 }: { children?: React.ReactNode; height?: number }) => (
  <View style={styles.detailCard}>
    {/* Header */}
    <View style={styles.detailCardHeader}>
      <View style={styles.row}>
        <ShimmerBox width={40} height={40} borderRadius={12} style={{ marginRight: 12 }} />
        <View>
          <ShimmerBox width={120} height={16} borderRadius={6} style={{ marginBottom: 6 }} />
          <ShimmerBox width={160} height={12} borderRadius={6} />
        </View>
      </View>
      <ShimmerBox width={28} height={28} borderRadius={8} />
    </View>
    {/* Content */}
    {children ?? <ShimmerBox width="100%" height={height} borderRadius={12} style={{ marginTop: 12 }} />}
  </View>
);

// ─── Photos Block ──────────────────────────────────────────────────────────────
const PhotosSkeleton = () => (
  <DetailCardSkeleton>
    <View style={[styles.row, { marginTop: 12, gap: 8 }]}>
      {[1, 2, 3].map(i => (
        <ShimmerBox key={i} height={70} borderRadius={12} style={{ flex: 1 }} />
      ))}
      <ShimmerBox height={70} borderRadius={12} style={{ flex: 1 }} />
    </View>
  </DetailCardSkeleton>
);

// ─── Bio Block ─────────────────────────────────────────────────────────────────
const BioSkeleton = () => (
  <DetailCardSkeleton>
    <View style={[styles.bioBox, { marginTop: 12 }]}>
      {[1, 2, 3].map(i => (
        <ShimmerBox
          key={i}
          width={i === 3 ? '60%' : '100%'}
          height={13}
          borderRadius={6}
          style={{ marginBottom: 8 }}
        />
      ))}
    </View>
  </DetailCardSkeleton>
);

// ─── Skills Block ──────────────────────────────────────────────────────────────
const SkillsSkeleton = () => (
  <View style={styles.detailCard}>
    <View style={styles.detailCardHeader}>
      <ShimmerBox width={100} height={18} borderRadius={6} />
      <ShimmerBox width={28} height={28} borderRadius={8} />
    </View>
    <View style={[styles.row, { flexWrap: 'wrap', gap: 8, marginTop: 12 }]}>
      {[80, 100, 70, 90, 60, 110].map((w, i) => (
        <ShimmerBox key={i} width={w} height={32} borderRadius={100} />
      ))}
    </View>
  </View>
);

// ─── Measurements Block ────────────────────────────────────────────────────────
const MeasurementsSkeleton = () => (
  <DetailCardSkeleton>
    <View style={{ marginTop: 12 }}>
      {[0, 1].map(row => (
        <View key={row} style={[styles.row, { gap: 8, marginBottom: 8 }]}>
          {[1, 2, 3].map(col => (
            <View key={col} style={[styles.measureBadge]}>
              <ShimmerBox width={50} height={12} borderRadius={4} style={{ marginBottom: 6 }} />
              <ShimmerBox width={60} height={16} borderRadius={4} />
            </View>
          ))}
        </View>
      ))}
    </View>
  </DetailCardSkeleton>
);

// ─── Bank Details Block ────────────────────────────────────────────────────────
const BankSkeleton = () => (
  <DetailCardSkeleton>
    <View style={[styles.bankCard, { marginTop: 12 }]}>
      <ShimmerBox width={44} height={44} borderRadius={12} style={{ marginRight: 12 }} />
      <View>
        <ShimmerBox width={120} height={16} borderRadius={6} style={{ marginBottom: 6 }} />
        <ShimmerBox width={160} height={13} borderRadius={6} />
      </View>
    </View>
    <ShimmerBox width="100%" height={44} borderRadius={12} style={{ marginTop: 10 }} />
  </DetailCardSkeleton>
);

// ─── KYC Block ────────────────────────────────────────────────────────────────
const KycSkeleton = () => (
  <DetailCardSkeleton>
    <View style={[styles.kycCard, { marginTop: 12 }]}>
      <View style={[styles.row, { marginBottom: 12 }]}>
        <ShimmerBox width={40} height={40} borderRadius={100} style={{ marginRight: 12 }} />
        <View>
          <ShimmerBox width={130} height={16} borderRadius={6} style={{ marginBottom: 6 }} />
          <ShimmerBox width={200} height={12} borderRadius={6} style={{ marginBottom: 4 }} />
          <ShimmerBox width={120} height={12} borderRadius={6} />
        </View>
      </View>
      <ShimmerBox width="100%" height={1} borderRadius={1} style={{ marginVertical: 10 }} />
      <ShimmerBox width="100%" height={40} borderRadius={10} />
    </View>
  </DetailCardSkeleton>
);

// ─── Profile Option Row ────────────────────────────────────────────────────────
const ProfileOptionSkeleton = () => (
  <View style={styles.optionRow}>
    <View style={styles.row}>
      <ShimmerBox width={44} height={44} borderRadius={12} style={{ marginRight: 12 }} />
      <View>
        <ShimmerBox width={110} height={16} borderRadius={6} style={{ marginBottom: 6 }} />
        <ShimmerBox width={140} height={12} borderRadius={6} />
      </View>
    </View>
    <ShimmerBox width={20} height={20} borderRadius={6} />
  </View>
);

// ─── Logout Row ───────────────────────────────────────────────────────────────
const LogoutSkeleton = () => (
  <View style={[styles.optionRow, { backgroundColor: '#FFF1F1' }]}>
    <View style={styles.row}>
      <ShimmerBox width={44} height={44} borderRadius={12} style={{ marginRight: 12, backgroundColor: '#FECACA' }} />
      <ShimmerBox width={70} height={16} borderRadius={6} />
    </View>
    <ShimmerBox width={20} height={20} borderRadius={6} />
  </View>
);

// ─── Main Skeleton ─────────────────────────────────────────────────────────────
const UserProfileSkeleton = () => {
  return (
    <ScrollView
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* User Info */}
      <UserInfoCardSkeleton />

      <View style={{ marginTop: correctSize(16) }} />

      {/* Photos & Portfolio */}
      <PhotosSkeleton />

      {/* Bio */}
      <BioSkeleton />

      {/* Skills */}
      <SkillsSkeleton />

      {/* Measurements */}
      <MeasurementsSkeleton />

      {/* Bank Details */}
      <BankSkeleton />

      {/* KYC */}
      <KycSkeleton />

      {/* Options */}
      <View style={styles.optionsContainer}>
        <ProfileOptionSkeleton />
        <ProfileOptionSkeleton />
        <ProfileOptionSkeleton />
      </View>

      {/* Logout */}
      <View style={styles.logoutContainer}>
        <LogoutSkeleton />
      </View>
    </ScrollView>
  );
};

export default UserProfileSkeleton;

const styles = StyleSheet.create({
  content: {
    marginTop: correctSize(12),
    paddingHorizontal: correctSize(24),
    paddingBottom: correctSize(50),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // User Info Card
  userInfoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: correctSize(16),
  },
  avatarContainer: {
    position: 'relative',
    marginRight: correctSize(16),
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  userInfoText: {
    flex: 1,
  },

  // Detail Card
  detailCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: correctSize(16),
    marginBottom: correctSize(12),
  },
  detailCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  // Bio
  bioBox: {
    backgroundColor: '#F0F4F8',
    padding: correctSize(16),
    borderRadius: correctSize(12),
  },

  // Measurements
  measureBadge: {
    flex: 1,
    backgroundColor: '#F0F4F8',
    borderRadius: 12,
    padding: correctSize(12),
  },

  // Bank
  bankCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F4F8',
    padding: correctSize(12),
    borderRadius: 12,
  },

  // KYC
  kycCard: {
    backgroundColor: '#F0F4F8',
    padding: correctSize(12),
    borderRadius: 12,
  },

  // Options
  optionsContainer: {
    marginTop: correctSize(16),
    gap: correctSize(5),
  },
  logoutContainer: {
    marginTop: correctSize(20),
    marginBottom: correctSize(40),
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: correctSize(12),
  },
});