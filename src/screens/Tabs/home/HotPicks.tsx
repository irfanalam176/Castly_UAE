import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Share,
  RefreshControl,
} from 'react-native';
import React, { useCallback, useState, useEffect, useRef } from 'react';
import ScreenWrapper from '../../../components/layout/ScreenWrapper';
import BackIcon from '../../../assets/svg/Home/BackIcon';
import { correctSize } from '../../../utils';
import { colors } from '../../../utils/colors';
import { Fonts } from '../../../assets/fonts';
import Badge from '../../../components/common/Badge';
import ShineIcon from '../../../assets/svg/Profile/ShineIcon';
import { useNavigation } from '@react-navigation/native';
import {
  useGetHotJobsQuery,
  useBookMarkJobMutation,
  useDeleteBookMarkJobMutation,
} from '../../../services/applicationApi';
import JobCard from '../../../components/home/JobCard';
import JobCardSkeleton from '../../../components/shimmers/JobCardSkeleton';
import ReportJobSheet, {
  ReportJobData,
} from '../../../components/home/actionSheets/ReportJobSheet';
import { ActionSheetRef } from 'react-native-actions-sheet';
import { stackRoutes } from '../../../navigation/screenIds';
import { shareJobLink } from '../../../utils/shareJobLink';
import { NavProp } from '../../../navigation/navigationTypes';
import { useAuthGuard } from '../../../hooks/useAuthGuard';
import AuthPromptModal from '../../../components/auth/AuthPromptModal';
import AppText from '../../../components/common/AppText';
import { showToast } from '../../../utils/toast';

const HotPicks = () => {
  const navigation = useNavigation<NavProp>();
  const {
    authModalVisible,
    requireAuth,
    handleLogin,
    handleClose,
  } = useAuthGuard();

  const {
    data: jobResponse,
    isError,
    isLoading,
    refetch,
  } = useGetHotJobsQuery(undefined);

  const [refreshing, setRefreshing] = useState(false);

  const [jobs, setJobs] = useState<any[]>([]);
  const reportSheetRef = useRef<ActionSheetRef>(null);
  const [reportJob, setReportJob] = useState<ReportJobData | null>(null);

  const [bookMarkJob] = useBookMarkJobMutation();
  const [deleteBookMarkJob] = useDeleteBookMarkJobMutation();

  // ─── Sync jobs from query ─────────────────────────────────────────────────
  useEffect(() => {
    if (jobResponse?.data) {
      setJobs(jobResponse.data);
    }
  }, [jobResponse]);

  useEffect(() => {
    if (isError) {
      showToast( 'error',
        'Failed to load hot picks',
        'Please check your connection and try again.',
      );
    }
  }, [isError]);

  // ─── Handlers ────────────────────────────────────────────────────────────
  const handleApplyJob = useCallback(
    (item: any) => {
      navigation.navigate(stackRoutes.ApplicationsDetail as any, {
        id: item.id,
      });
    },
    [navigation],
  );

  const handleReportJob = useCallback(
    (item: any) => {
      requireAuth(() => {
        setReportJob({
          id: item.id,
          title: item.title,
          brandName: item?.brand?.brandName,
        });
        reportSheetRef.current?.show();
      });
    },
    [requireAuth],
  );

  const bookMark = useCallback(
    async (id: string) => {
      const job = jobs.find(j => j.id === id);
      const isBookmarked = job?.isBookmarked ?? false;
      try {
        if (isBookmarked) {
          await deleteBookMarkJob(id).unwrap();
        } else {
          await bookMarkJob(id).unwrap();
        }
        setJobs(prev =>
          prev.map(j =>
            j.id === id ? { ...j, isBookmarked: !isBookmarked } : j,
          ),
        );
      } catch {
       showToast('error',
       isBookmarked
            ? 'Something went wrong while removing your bookmark.'
            : 'Something went wrong while saving your bookmark.',
        );
      }
    },
    [jobs, bookMarkJob, deleteBookMarkJob],
  );

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    const result = await refetch();
    if (result?.data?.data) setJobs(result.data.data);
    setRefreshing(false);
  }, [refetch]);

  // ─── Render helpers ───────────────────────────────────────────────────────
  const keyExtractor = useCallback((item: any) => item.id.toString(), []);

  const renderItem = useCallback(
    ({ item }: { item: any }) => (
      <JobCard
        item={item}
        onBookmark={() => bookMark(item.id)}
        onApply={() => handleApplyJob(item)}
        onPress={() => handleApplyJob(item)}
        onReport={() => handleReportJob(item)}
        onShare={() =>
          Share.share({
            message: `Check out this job: ${shareJobLink}/${item.id}`,
            url: `${shareJobLink}/${item.id}`,
          })
        }
      />
    ),
    [handleApplyJob, handleReportJob, bookMark],
  );

  const skeletons = Array.from({ length: 5 }).map((_, i) => (
    <JobCardSkeleton key={i} />
  ));

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <ScreenWrapper backgroundColor={colors.lightBlue_5}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => navigation.goBack()}
        >
          <BackIcon color={colors.white} />
        </TouchableOpacity>

        <View>
          <AppText style={styles.heading}>🔥 Hot Picks</AppText>
          <AppText style={styles.description}>
            {isLoading ? '...' : `${jobs.length} high-match jobs for you`}
          </AppText>
        </View>
      </View>

      {/* Sort info */}
      <View style={styles.infoHeader}>
        <AppText style={styles.sortByText}>Sorted by:</AppText>
        <Badge
          title=" Match %"
          leftIcon={<ShineIcon width={9} height={9} color={colors.primary} />}
          containerStyle={styles.badge}
          textStyle={styles.badgeText}
        />
      </View>

      {/* Job list */}
      {isLoading ? (
        <View style={styles.listContent}>{skeletons}</View>
      ) : (
        <FlatList
          data={jobs}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={[colors.primary]}
              tintColor={colors.primary}
              progressBackgroundColor={colors.darkgray_1}
            />
          }
          ListEmptyComponent={
            <AppText style={styles.emptyText}>
              No hot picks available right now.
            </AppText>
          }
        />
      )}
      <ReportJobSheet
        sheetRef={reportSheetRef}
        job={reportJob}
        onClose={() => setReportJob(null)}
      />
      <AuthPromptModal
        visible={authModalVisible}
        onClose={handleClose}
        onLogin={handleLogin}
      />
    </ScreenWrapper>
  );
};

export default HotPicks;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(12),
    backgroundColor: colors.darkgray_1,
    padding: correctSize(16),
  },
  iconContainer: {
    width: correctSize(36),
    height: correctSize(36),
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white_rgb6,
  },
  heading: {
    fontSize: 22,
    fontFamily: Fonts.InriaSerif_Bold,
    color: colors.white,
  },
  description: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_4,
    marginTop: correctSize(5),
  },
  badge: {
    backgroundColor: colors.darkgray_1,
  },
  badgeText: {
    fontSize: 10,
    fontFamily: Fonts.Inter_Bold,
    color: colors.primary,
  },
  sortByText: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Medium,
    color: colors.gray_3,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(5),
    paddingVertical: correctSize(12),
    paddingHorizontal: correctSize(16),
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBlockColor: colors.white_1,
  },
  listContent: {
    paddingBottom: correctSize(20),
    paddingHorizontal: correctSize(24),
    paddingTop: correctSize(8),
  },
  emptyText: {
    textAlign: 'center',
    color: colors.gray_3,
    fontFamily: Fonts.Inter_Regular,
    fontSize: 13,
    paddingVertical: correctSize(24),
  },
});
