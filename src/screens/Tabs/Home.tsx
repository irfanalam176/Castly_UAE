import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Text,
  Image,
  ScrollView,
} from 'react-native';
import { colors } from '../../utils/colors';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import HomeHeader from '../../components/home/HomeHeader';
import QuickActions from '../../components/home/QuickActions';
import JobCard, { Job } from '../../components/home/JobCard';
import { useSelector } from 'react-redux';
import { ROUTES } from '../../services/routes';
import { DUMMY_JOBS } from '../../utils/dummyData';
import CustomButton from '../../components/comman/CustomButton';
import { Fonts } from '../../assets/fonts';
import { font } from '../../utils/font';
import { images } from '../../assets/images';
import { correctSize } from '../../utils';
import { AnimatedWrapper } from '../../components/Animation';
import Banner from '../../components/home/Banner';
import { recomendedJobs } from '../../utils/array';
import FilterBadge from '../../components/comman/FilterBadge';
import { HorizontalFilterList } from '../../components/comman/HorizontalFilterList';
import { GlobalStyles } from '../../utils/globalStyles';
import ActionSheet, { ActionSheetRef } from "react-native-actions-sheet";
import ApplyJobActionSheet from '../../components/applyJob/ApplyJobActionSheet';
import { useGetAllJobsQuery } from '../../services/applicationAPI';

const Home = () => {
 const actionSheetRef = useRef<ActionSheetRef>(null);
 const params ={
  page: 1,
  limit: 20,
  q: 'design',
  status: 'ACTIVE',
  budgetType: 'FIXED',
  isPublished: true,
  sort: 'newest',
}
 const {isLoading, data: jobResponse} = useGetAllJobsQuery(params)
 const allJobsData = jobResponse?.data?.items
  const [selectedId, setSelectedId] = useState(recomendedJobs[0].id);
  const [selectedJob, setSelectedJob] = useState<string | null>(null)
  // SELECTORS
  const { userData } = useSelector((state: any) => state.user);
  // REFS
  const scrollRef = useRef<ScrollView>(null);

  useEffect(()=> {
    
  },[])

  const userImage = useMemo(() => {
    if (userData?.imageUrl) return userData.imageUrl;
    const headshot = userData?.media?.find((m: any) => m.type === 'HEADSHOT');
    return headshot ? `${ROUTES.MEDIA_URL}${headshot.url}` : null;
  }, [userData]);

  const handleSearch = (text: string) => {
    console.log('Search:', text);
  };

  const renderHeader = () => (
    <>
      <HomeHeader
        userName={userData?.name?.split(' ')[0] || 'User'}
        userImage={userImage}
        notificationCount={1}
        onSearch={handleSearch}
        onFilterPress={() => console.log('Filter Pressed')}
        onNotificationPress={() => console.log('Notification Pressed')}
        onProfilePress={() => console.log('Profile Pressed')}
      />
    </>
  );

  const renderListHeader = () => (
    <View style={styles.listHeader}>
      <Text style={styles.listHeaderText}>Recommended for You</Text>
      <Text style={styles.listHeaderSubText}>See All</Text>
    </View>
  );

  const handleApplyJob = (item: any) =>{
    setSelectedJob(item)
                  actionSheetRef.current?.show()}

  return (
    <ScreenWrapper>
          <ApplyJobActionSheet ref={actionSheetRef} selectedJob={selectedJob}/>
    <View >
      {renderHeader()}
      <ScrollView
        ref={scrollRef}
        // style={{ flex: 1 }}
        contentContainerStyle={styles.container}
      >
        <QuickActions />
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


        <FlatList
          data={allJobsData} //DUMMY_JOBS
          keyExtractor={item => item.id.toString()}
          renderItem={({ item, index }) => (
          
              <JobCard
                item={item}
                index={index}
                onBookmark={() => console.log('Bookmark', item.id)}
                onApply={() =>{
                  handleApplyJob(item)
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
                title={'Load More Jobs'}
                backgroundColor={colors.white}
                borderRadius={12}
                borderWidth={1.5}
                borderColor={colors.gray}
                textTransform={'none'}
                fontFamily={Fonts.Inter_Bold}
                fontSize={16}
                onPress={() => console.log('Load More Jobs')}
              />
            </View>
          )}
        />
      
      </ScrollView>
    </View>
  </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: correctSize(120),
  },
//   cardWrapper: {
//     paddingHorizontal: 24,
//   },
  container: {
    flexGrow: 1,
    paddingBottom:correctSize(100),
    paddingHorizontal:correctSize(24)
  },
  listHeader: {
    // paddingHorizontal: 24,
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
    // marginHorizontal: 20,
    marginTop: correctSize(6),
    backgroundColor: colors.lightBlue_5,
    // paddingHorizontal: 24,
  },
  matchingCardImage: {
    // borderRadius: 12,
    width: '100%',
    // height: '100%',
  },
    filterBadgeContainer: {
        paddingTop:correctSize(16),
        // paddingHorizontal:24,
    }
});

export default Home;
