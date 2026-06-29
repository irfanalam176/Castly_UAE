import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Text,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
  Share,
  TextInput,
  TouchableOpacity,
  Animated as RNAnimated,
} from 'react-native';
import { colors } from '../../../utils/colors';
import ScreenWrapper from '../../../components/layout/ScreenWrapper';
import HomeHeader from '../../../components/home/HomeHeader';
import JobCard from '../../../components/home/JobCard';
import { ROUTES } from '../../../services/routes';
import CustomButton from '../../../components/common/CustomButton';
import { Fonts } from '../../../assets/fonts';
import { font } from '../../../utils/font';
import { correctSize } from '../../../utils';
import { AnimatedWrapper } from '../../../components/Animation';
import Banner from '../../../components/home/Banner';
import { recomendedJobs } from '../../../utils/array';
import { HorizontalFilterList } from '../../../components/common/HorizontalFilterList';
import {
  useBookMarkJobMutation,
  useDeleteBookMarkJobMutation,
  useGetAllJobsQuery,
  useGetTalentStatesQuery,
} from '../../../services/applicationApi';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { stackRoutes } from '../../../navigation/screenIds';
import JobCardSkeleton from '../../../components/shimmers/JobCardSkeleton';
import { HomeNavProp } from '../../../navigation/navigationTypes';
import { useProfile } from '../../../hooks/useProfile';
import HorizontalJobCard from '../../../components/home/HorizontalJobCard';
import HorizontalJobCardSkeleton from '../../../components/shimmers/HorizontalJobCardSkeleton';
import { shareJobLink } from '../../../utils/shareJobLink';
import Icons from '../../../components/vectorIcons/Icons';
import SliderHorizontalIcon from '../../../assets/svg/Home/SliderHorizontalIcon';
import CrossIcon from '../../../components/vectorIcons/CrossIcon';
import FilterSheet from '../../../components/home/actionSheets/FilterSheet';
import ReportJobSheet, {
  ReportJobData,
} from '../../../components/home/actionSheets/ReportJobSheet';
import { ActionSheetRef } from 'react-native-actions-sheet';
import { useAnnouncementQuery } from '../../../services/publicPlateformApi';
import AnnouncementModal from '../../../components/home/AnnouncementModal';
import NotificationSheet from '../../../components/home/actionSheets/NotificationSheet';
import { useJobFilters } from '../../../hooks/useJobFilters';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/stores/store';
import { useAuthGuard } from '../../../hooks/useAuthGuard';
import AuthPromptModal from '../../../components/auth/AuthPromptModal';
import AppText from '../../../components/common/AppText';
import { showToast } from '../../../utils/toast';
import { useGetBlockedBrandsQuery } from '../../../services/messageApi';

const Home = () => {
  const navigation = useNavigation<HomeNavProp>();

  // ─── Local UI state ──────────────────────────────────────────────────────────
  const [jobs, setJobs] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [announcementVisible, setAnnouncementVisible] = useState(false);
  const filterSheetRef = useRef<ActionSheetRef>(null);
  const reportSheetRef = useRef<ActionSheetRef>(null);
  const [reportJob, setReportJob] = useState<ReportJobData | null>(null);
  const [blockedBrandIds, setBlockedBrandIds] = useState<string[]>([]);

  // Fade-in guard: hides initial layout passes (safe-area inset arrival,
  // async data fill, animation entrance) so the user never sees a jittery frame.
  const screenFade = useRef(new RNAnimated.Value(0)).current;
  const layoutSettled = useRef(false);
  const onScreenLayout = useCallback(() => {
    if (!layoutSettled.current) {
      layoutSettled.current = true;
      RNAnimated.timing(screenFade, {
        toValue: 1,
        duration: 180,
        useNativeDriver: true,
      }).start();
    }
  }, [screenFade]);

  const {
    authModalVisible,
    requireAuth,
    handleLogin,
    handleSignUp,
    handleClose,
  } = useAuthGuard();
  // ─── Filter / query params (all param logic lives here) ─────────────────────
  const {
    search,
    selectedLabel,
    params,
    handleSelectTab,
    handleFiltersApply,
    handleSearchChange,
    handleLoadMore: loadMorePage,
    resetAll,
  } = useJobFilters();

  // ─── Queries ─────────────────────────────────────────────────────────────────
  const {
    isLoading,
    isFetching,
    data: jobResponse,
    refetch,
    isError,
    error,
  } = useGetAllJobsQuery(params);

  const {
    data: states,
    isError: talentError,
    refetch: refetchTalentStates,
  } = useGetTalentStatesQuery();

  const { data: announcement } = useAnnouncementQuery(undefined);

  const [bookMarkJob] = useBookMarkJobMutation();
  const [deleteBookMarkJob] = useDeleteBookMarkJobMutation();
    const {data: blockedBrands, refetch: refetchBlockedBrands } = useGetBlockedBrandsQuery({})

  // ─── Profile ─────────────────────────────────────────────────────────────────
  const { profile } = useProfile();

  const userImage = useMemo(() => {
    if (profile?.avatarUrl) return `${ROUTES.MEDIA_URL}${profile.avatarUrl}`;
    const profileMedia = (
      profile?.media ??
      profile?.portfolioImages ??
      []
    ).find((m: any) => m.type === 'PROFILE');
    return profileMedia ? `${ROUTES.MEDIA_URL}${profileMedia.url}` : null;
  }, [profile]);

  const userName = useMemo(() => profile?.name?.split(' ')[0] || '', [profile]);

  // ─── Derived ─────────────────────────────────────────────────────────────────
  // const horizontalJobs = useMemo(() => jobs.slice(0, 10), [jobs]);
   const filteredJobs = useMemo(() => {
    if (!jobs.length) return [];
    if (blockedBrandIds.length === 0) return jobs;
    
    return jobs.filter((job) => {
      const jobBrandId = job?.brand?.id;
      return !blockedBrandIds.includes(jobBrandId);
    });
  }, [jobs, blockedBrandIds]);

  const horizontalJobs = useMemo(() => filteredJobs.slice(0, 10), [filteredJobs]);
  const hasMore = useMemo(
    () => (jobResponse?.data?.length ?? 0) >= 10,
    [jobResponse],
  );
  const showSkeleton =
    (isLoading || isFetching || refreshing) && jobs.length === 0;

  // ─── Handlers ────────────────────────────────────────────────────────────────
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

  const handleLoadMore = useCallback(() => {
    if (!isFetchingMore && hasMore) {
      setIsFetchingMore(true);
      loadMorePage(isFetchingMore, hasMore);
    }
  }, [isFetchingMore, hasMore, loadMorePage]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    resetAll();
    setJobs([]);
    const [result] = await Promise.all([refetch(), refetchTalentStates()]);
    if (result?.data?.data) setJobs(result.data.data);
    setRefreshing(false);
  }, [refetch, refetchTalentStates, resetAll]);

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

  // ─── Effects ─────────────────────────────────────────────────────────────────
    useFocusEffect(
    useCallback(() => {
      refetchBlockedBrands();
    }, [refetchBlockedBrands])
  );

  useEffect(() => {
    if (announcement?.announcementBanner) setAnnouncementVisible(true);
  }, [announcement]);

  useEffect(() => {
    if (!jobResponse?.data) return;
    if (params.page === 1) {
      setJobs(jobResponse.data);
    } else {
      setJobs(prev => [...prev, ...jobResponse.data]);
      setIsFetchingMore(false);
    }
  }, [jobResponse]);

  useEffect(() => {
    if (isError) {
      const msg = (error as any)?.data?.message;
      showToast( 'error',
        'Failed to load jobs',
          (Array.isArray(msg) ? msg[0] : msg) ??
          'Please check your connection and try again.',
      );
    }
  }, [isError]);

  useEffect(() => {
    if (talentError && profile?.email)
      showToast('error', 'Failed to load profile stats' );
  }, [talentError, profile?.email]);

     useEffect(() => {
    if (blockedBrands && Array.isArray(blockedBrands)) {
      const blockedIds = blockedBrands.map((item: any) => item.brand?.id).filter(Boolean);
      setBlockedBrandIds(blockedIds);
    }
  }, [blockedBrands]);

  // ─── Render helpers ───────────────────────────────────────────────────────────
  const verticalSkeleton = useMemo(
    () => Array.from({ length: 5 }).map((_, i) => <JobCardSkeleton key={i} />),
    [],
  );

  const horizontalSkeleton = useMemo(
    () =>
      Array.from({ length: 4 }).map((_, i) => (
        <HorizontalJobCardSkeleton key={i} />
      )),
    [],
  );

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

  const renderHorizontalItem = useCallback(
    ({ item }: { item: any }) => (
      <HorizontalJobCard
        item={item}
        onBookmark={() => bookMark(item.id)}
        onApply={() => handleApplyJob(item)}
        onPress={() => handleApplyJob(item)}
        onReport={() => handleReportJob(item)}
        onShare={() => console.log('Share', item.id)}
      />
    ),
    [handleApplyJob, handleReportJob, bookMark],
  );

  const ListHeader = useMemo(
    () => (
      <View style={styles.listHeader}>
        <AppText style={styles.listHeaderText}>Recommended for You</AppText>
        <AppText style={[styles.listHeaderSubText, { color: colors.gray_3 }]}>
          {jobResponse?.data.length} Jobs
        </AppText>
      </View>
    ),
    [],
  );

  const ListFooter = useMemo(
    () => (
      <View style={styles.listFooter}>
        {isFetchingMore ? (
          <ActivityIndicator color={colors.primary} size={24} />
        ) : hasMore ? (
          <CustomButton
            title="Load More Jobs"
            onPress={handleLoadMore}
            style={styles.button}
            textStyle={styles.buttonText}
          />
        ): jobs.length > 0 ? (
        <AppText style={styles.noMoreText}>No more jobs</AppText>
      ) : null}
      </View>
    ),
    [isFetchingMore, hasMore, handleLoadMore],
  );

  // ─── Render ───────────────────────────────────────────────────────────────────
  return (
    <ScreenWrapper
      statusBarColor={colors.darkgray_1}
      statusBarStyle="light-content"
      backgroundColor={colors.darkgray_1}
    >
      <RNAnimated.View
        style={{ flex: 1, opacity: screenFade }}
        onLayout={onScreenLayout}
      >
        <ScrollView
          nestedScrollEnabled
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              progressBackgroundColor={colors.darkgray_1}
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={[colors.primary]}
              tintColor={colors.primary}
            />
          }
        >
          <View style={styles.mainContainer}>
            {/* ── Header + Search ── */}
            <HomeHeader
              userName={userName || '••••'}
              userImage={userImage}
              notificationCount={1}
              location={profile?.location}
              states={states}
              onNotificationPress={() => setShowNotifications(true)}
              onProfilePress={() =>
                requireAuth(() => navigation.navigate(stackRoutes.UserProfile))
              }
            >
              <View style={styles.searchContainer}>
                <Icons
                  family="Ionicons"
                  name="search"
                  size={20}
                  color={colors.gray_3}
                  style={styles.searchIcon}
                />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search jobs, brands, categories..."
                  placeholderTextColor={colors.gray_3}
                  onChangeText={handleSearchChange}
                  value={search}
                />
                {search.length > 0 ? (
                  <TouchableOpacity
                    style={styles.filterButton}
                    onPress={() => handleSearchChange('')}
                    activeOpacity={0.8}
                  >
                    <CrossIcon fillColor={colors.darkgray_1} />
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    style={styles.filterButton}
                    onPress={() => filterSheetRef.current?.show()}
                    activeOpacity={0.8}
                  >
                    <SliderHorizontalIcon />
                  </TouchableOpacity>
                )}
              </View>
            </HomeHeader>

            {/* ── Banner ── */}
            <AnimatedWrapper style={styles.matchingCard}>
              <Banner totalMatchingJobs={states?.totalMatchingJobs} />
            </AnimatedWrapper>

            {/* ── Hot Picks ── */}
            <View style={styles.hotPickJobs}>
              <View style={styles.hotPickListHeader}>
                <AppText style={styles.listHeaderText}>Hot Picks</AppText>
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate(stackRoutes.HotPicks);
                  }}
                >
                  <AppText style={styles.listHeaderSubText}>See all</AppText>
                </TouchableOpacity>
              </View>
              {showSkeleton ? (
                <ScrollView
                  horizontal
                  contentContainerStyle={styles.horizontalListContainer}
                >
                  {horizontalSkeleton}
                </ScrollView>
              ) : (
                <FlatList
                  data={horizontalJobs}
                  keyExtractor={keyExtractor}
                  renderItem={renderHorizontalItem}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalListContainer}
                />
              )}
            </View>

            {/* ── Tab Filter ── */}
            <View style={styles.filterBadgeContainer}>
              <HorizontalFilterList
                items={recomendedJobs}
                selectedLabel={selectedLabel}
                onSelectItem={handleSelectTab}
              />
            </View>

            {/* ── Job List ── */}
            <View style={styles.listWrapper}>
              {showSkeleton ? (
                <View style={styles.listContent}>{verticalSkeleton}</View>
              ) : (
                <FlatList
                  data={filteredJobs}
                  keyExtractor={keyExtractor}
                  renderItem={renderItem}
                  ListHeaderComponent={() => ListHeader}
                  ListFooterComponent={() => ListFooter}
                  ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                      <AppText style={styles.emptyTitle}>Currently no jobs available please come back later</AppText>
                    </View>
                  }
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.listContent}
                />
              )}
            </View>
          </View>
        </ScrollView>

        <FilterSheet sheetRef={filterSheetRef} onApply={handleFiltersApply} />
        <ReportJobSheet
          sheetRef={reportSheetRef}
          job={reportJob}
          onClose={() => setReportJob(null)}
        />
        <NotificationSheet
          visible={showNotifications}
          onClose={() => setShowNotifications(false)}
        />
        <AnnouncementModal
          visible={announcementVisible}
          message={announcement?.announcementBanner ?? ''}
          onClose={() => setAnnouncementVisible(false)}
        />
        <AuthPromptModal
          visible={authModalVisible}
          onClose={handleClose}
          onLogin={handleLogin}
        />
      </RNAnimated.View>
    </ScreenWrapper>
  );
};

export default Home;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.lightBlue_5,
  },
  matchingCard: {
    marginVertical: correctSize(16),
    paddingHorizontal: correctSize(16),
    backgroundColor: colors.lightBlue_5,
  },
  hotPickJobs: {
    marginHorizontal: correctSize(16),
    marginTop: correctSize(24),
    borderBottomWidth: 1,
    borderColor: colors.white_1,
  },
  hotPickListHeader: {
    marginBottom: correctSize(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  filterBadgeContainer: {
    paddingVertical: correctSize(12),
    marginHorizontal: correctSize(16),
    borderBottomWidth: 1,
    borderColor: colors.white_1,
  },
  listWrapper: {
    flex: 1,
  },
  listContent: {
    paddingBottom: correctSize(20),
    paddingHorizontal: correctSize(24),
  },
  listHeader: {
    paddingVertical: correctSize(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  listFooter: {
    paddingHorizontal: correctSize(20),
    paddingTop: correctSize(8),
  },
  listHeaderText: {
    fontFamily: Fonts.InriaSerif_Bold,
    color: colors.darkgray_1,
    fontSize: 15,
  },
  listHeaderSubText: {
    ...font(12, 500, 'Inter'),
    color: colors.blue_5,
  },
  horizontalListContainer: {
    gap: correctSize(12),
    paddingBottom: correctSize(12),
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white_rgb,
    borderWidth: 1,
    borderColor: colors.white_rgb1,
    borderRadius: 12,
    paddingHorizontal: correctSize(16),
    height: 56,
    marginVertical: correctSize(16),
  },
  searchIcon: {
    marginRight: correctSize(12),
  },
  searchInput: {
    flex: 1,
    fontFamily: Fonts.Inter_Regular,
    fontSize: 14,
    color: colors.gray_4,
    height: '100%',
  },
  filterButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: correctSize(8),
  },
  button: {
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.gray,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  buttonText: {
    fontFamily: Fonts.Inter_Bold,
    fontSize: 16,
    textTransform: 'none',
    color: colors.black,
    textAlign: 'center',
  },
  noMoreText: {
    textAlign: 'center',
    color: colors.gray_3,
    fontFamily: Fonts.Inter_Regular,
    fontSize: 13,
    paddingVertical: correctSize(12),
  },
  emptyContainer: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  paddingVertical: correctSize(40),
},
emptyTitle: {
  fontFamily: Fonts.Inter_Bold,
  fontSize: 18,
  color: colors.darkgray_1,
  textAlign:"center"
},
emptyDescription: {
  marginTop: 8,
  textAlign: 'center',
  color: colors.gray_3,
  fontFamily: Fonts.Inter_Regular,
  fontSize: 14,
},
});
