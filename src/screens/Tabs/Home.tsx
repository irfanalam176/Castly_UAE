import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Text,
  Image,
  ScrollView,
  Button,
  ActivityIndicator,
} from 'react-native';
import { colors } from '../../utils/colors';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import HomeHeader from '../../components/home/HomeHeader';
import QuickActions from '../../components/home/QuickActions';
import JobCard from '../../components/home/JobCard';
import { useSelector } from 'react-redux';
import { ROUTES } from '../../services/routes';
import CustomButton from '../../components/comman/CustomButton';
import { Fonts } from '../../assets/fonts';
import { font } from '../../utils/font';
import { correctSize } from '../../utils';
import { AnimatedWrapper } from '../../components/Animation';
import Banner from '../../components/home/Banner';
import { recomendedJobs } from '../../utils/array';
import { HorizontalFilterList } from '../../components/comman/HorizontalFilterList';
import ActionSheet, { ActionSheetRef } from 'react-native-actions-sheet';
import ApplyJobActionSheet from '../../components/applyJob/ApplyJobActionSheet';
import { useGetAllJobsQuery } from '../../services/applicationApi';
import { useNavigation } from '@react-navigation/native';
import { stackRoutes } from '../../navigation/screenIds';

const Home = () => {
  const navigation = useNavigation<any>();
  const actionSheetRef = useRef<ActionSheetRef>(null);
  const params = {
    page: 1,
    limit: 20,
    // q: 'design',
    status: 'ACTIVE',
    // budgetType: 'FIXED',
    isPublished: true,
    // sort: 'newest',
  };
  const { isLoading, data: jobResponse } = useGetAllJobsQuery(params);

  const allJobsData = jobResponse?.data?.items;
  const [selectedId, setSelectedId] = useState(recomendedJobs[0].id);
  const [selectedJob, setSelectedJob] = useState(null);
  // SELECTORS
  const { userData } = useSelector((state: any) => state.user);
  // REFS
  const scrollRef = useRef<ScrollView>(null);

  const userImage = useMemo(() => {
    if (userData?.imageUrl) return userData.imageUrl;
    const headshot = userData?.media?.find((m: any) => m.type === 'HEADSHOT');
    return headshot ? `${ROUTES.MEDIA_URL}${headshot.url}` : null;
  }, [userData]);

  const handleSearch = (text: string) => {
    console.log('Search:', text);
  };

  function handleNotificationPress() {
    navigation.navigate(stackRoutes.Notifications);
  }

  function handleProfilePress() {
    navigation.navigate(stackRoutes.UserProfile);
  }

  function handleQuickActions(path: string) {
    navigation.navigate(path);
  }

  const renderHeader = () => (
    <>
      <HomeHeader
        userName={userData?.name?.split(' ')[0] || 'User'}
        userImage={userImage}
        notificationCount={1}
        onSearch={handleSearch}
        onFilterPress={() => console.log('Filter Pressed')}
        onNotificationPress={() => handleNotificationPress()}
        onProfilePress={() => handleProfilePress()}
      />
    </>
  );

  const renderListHeader = () => (
    <View style={styles.listHeader}>
      <Text style={styles.listHeaderText}>Recommended for You</Text>
      <Text style={styles.listHeaderSubText}>See All</Text>
    </View>
  );

  const handleApplyJob = (item: any) => {
    setSelectedJob(item);
    requestAnimationFrame(() => {
      actionSheetRef.current?.show();
    });
  };

  return (
    <ScreenWrapper>
      <ApplyJobActionSheet ref={actionSheetRef} selectedJob={selectedJob} />

      {/* <ActionSheet ref={actionSheetRef}>
        <View style={{ padding: 20 }}>
          <Text style={{ fontSize: 18, marginBottom: 10 }}>
            Hello from Action Sheet 👋
          </Text>

          <Button
            title="Close"
            onPress={() => actionSheetRef.current?.hide()}
          />
        </View>
      </ActionSheet> */}

      <View>
        {renderHeader()}
        <ScrollView ref={scrollRef} contentContainerStyle={styles.container}>
          <View style={styles.quickActions}>
            <QuickActions
              onQuickActionPress={(route: string) => {
                handleQuickActions(route);
              }}
            />
          </View>
          {/* MATCHING CARD - TO DO CHANGE IT TO PROPER COMOPONENT IN FUTURE */}
          <AnimatedWrapper style={styles.matchingCard}>
            <Banner />
          </AnimatedWrapper>

          <View style={styles.filterBadgeContainer}>
            <HorizontalFilterList
              items={recomendedJobs}
              selectedId={selectedId}
              onSelectItem={setSelectedId}
            />
          </View>

          {isLoading ? (
            <ActivityIndicator color={colors.primary} size={30} />
          ) : (
            <FlatList
              data={allJobsData}
              keyExtractor={item => item.id.toString()}
              renderItem={({ item, index }) => (
                <JobCard
                  item={item}
                  index={index}
                  onBookmark={() => console.log('Bookmark', item.id)}
                  onPress={() => {
                    handleApplyJob(item);
                  }}
                  onShare={() => console.log('Share', item.id)}
                />
              )}
              ListHeaderComponent={() => renderListHeader()}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.listContent}
              ListFooterComponent={() => (
                <View style={{ paddingHorizontal: correctSize(20) }}>
                  <CustomButton
                    title="Load More Jobs"
                    onPress={() => console.log('Load More Jobs')}
                    style={styles.button}
                    textStyle={styles.buttonText}
                  />
                </View>
              )}
            />
          )}
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: correctSize(120),
    paddingHorizontal: correctSize(24),
  },
  container: {
    flexGrow: 1,
    paddingBottom: correctSize(170),
    backgroundColor: colors.lightBlue_5,
  },
  listHeader: {
    paddingVertical: correctSize(16),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  listHeaderText: {
    ...font(20, 700, 'InriaSerif'),
    color: colors.black,
  },
  listHeaderSubText: {
    ...font(14, 600, 'Inter'),
    color: colors.gray_1,
  },
  matchingCard: {
    marginTop: correctSize(6),
    paddingHorizontal: correctSize(24),
    backgroundColor: colors.lightBlue_5,
  },
  quickActions: {
    paddingHorizontal: correctSize(24),
  },
  matchingCardImage: {
    width: '100%',
  },
  filterBadgeContainer: {
    paddingTop: correctSize(16),
    paddingHorizontal: correctSize(24),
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
});

export default Home;
