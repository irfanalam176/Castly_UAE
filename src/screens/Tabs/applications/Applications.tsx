import React, { useState } from 'react';
import { View, StyleSheet, Dimensions, Text } from 'react-native';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import ScreenWrapper from '../../../components/layout/ScreenWrapper';
import ApplicationHeader from '../../../components/applications/ApplicationHeader';
import Pending from './Pending';

import { colors } from '../../../utils/colors';
import Shortlisted from './Shortlisted';
import { correctSize } from '../../../utils';

const PendingRoute = () => (
  <View style={styles.tabContainer}>
    <Pending />
  </View>
);

const ShortlistedRoute = () => (
  <View style={styles.tabContainer}>
    <Shortlisted/>
  </View>
);

const ConfirmedRoute = () => (
  <View style={styles.tabContainer}>
    <Text>Confirm Applications</Text>
  </View>
);

const initialLayout = { width: Dimensions.get('window').width };

const Applications = () => {
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'pending', title: 'Pending' },
    { key: 'shortlisted', title: 'Shortlisted' },
    { key: 'confirmed', title: 'Confirmed' },
  ]);

  const renderScene = SceneMap({
    pending: PendingRoute,
    shortlisted: ShortlistedRoute,
    confirmed: ConfirmedRoute,
  });

  const renderTabBar = (props: any) => (
    <TabBar
      {...props}
      indicatorStyle={{ backgroundColor: colors.purple }}
      style={{ backgroundColor: colors.white }}
      activeColor={colors.purple}
      inactiveColor={colors.gray_4}
    />
  );

  return (
    <ScreenWrapper>
      <ApplicationHeader />

      <TabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={initialLayout}
        renderTabBar={renderTabBar}
      />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    padding: correctSize(24),
    backgroundColor: colors.lightBlue_5,
    paddingBottom:correctSize(0),
    flex:1
  },
});

export default Applications;
