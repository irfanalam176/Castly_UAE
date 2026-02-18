import { View, Text, FlatList, StyleSheet } from 'react-native';
import React, { useEffect } from 'react';
import ApplicationCard from '../../../components/applications/ApplicationCard';
import { applicationsList } from '../../../utils/array';
import { useNavigation } from '@react-navigation/native';
import screenIds from '../../../navigation/screenIds';
import { useGetAppliedProjectsQuery } from '../../../services/applicationApi';
import ScreenWrapper from '../../../components/layout/ScreenWrapper';
import LottieAnimate from '../../../components/Animation/Lottie';
import { workInProgressLottie } from '../../../assets/lottieFiles';
import { font } from '../../../utils/font';
import { colors } from '../../../utils/colors';
import { AnimatedWrapper } from '../../../components/Animation';
import { useDispatch } from 'react-redux';
import { setPendingCount } from '../../../redux/reducers/applicationSlice';

const ShortListed = () => {
  const params = {
    page: 1,
    limit: 20,
    status: 'SHORTLISTED',
  };
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();

  const {
    isLoading,
    isError,
    data: jobResponse,
  } = useGetAppliedProjectsQuery(params);

  const items = jobResponse?.data?.items ?? [];
  useEffect(() => {
    if (!isLoading && !isError && jobResponse) {
      dispatch(setPendingCount(jobResponse?.data?.total ?? items.length));
    }
  }, [isLoading, isError, jobResponse]);

  if (isLoading) {
    return (
      <ScreenWrapper>
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
          <LottieAnimate
            customStyle={{ width: '80%', height: '80%' }}
            lottiePath={workInProgressLottie}
          />
          <Text style={{ ...font(16, 700), color: colors.gray_1 }}>
            Loading Application...
          </Text>
        </View>
      </ScreenWrapper>
    );
  }

  if (isError) {
    return <Text>Something went wrong</Text>;
  }

  return (
    <FlatList
      data={items}
      renderItem={({ item }) => (
        <AnimatedWrapper>
          <ApplicationCard
            item={item}
            onPress={() =>
              navigation.navigate(screenIds.stack.ApplicationsDetail)
            }
          />
        </AnimatedWrapper>
      )}
      keyExtractor={item => item.id.toString()}
      ListEmptyComponent={<Text>No applications found</Text>}
    />
  );
};

export default ShortListed;
