import { View, Text, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import { correctSize } from '../../utils';
import Banner from '../../components/profile/Banner';
import UserInfo from '../../components/profile/UserInfo';
import ProfileTabs, { Tab } from '../../components/profile/ProfileTabs';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';

const PortfolioTab = () => (
  <View>
    <Text style={tabStyles.text}>Portfolio content goes here</Text>
  </View>
);

const MyStatsTab = () => (
  <View>
    <Text style={tabStyles.text}>My Stats content goes here</Text>
  </View>
);

const SettingsTab = () => (
  <View>
    <Text style={tabStyles.text}>Settings content goes here</Text>
  </View>
);

const tabStyles = StyleSheet.create({
  text: {
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkgray,
    fontSize: 14,
  },
});

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState<Tab>('Portfolio');

  const renderTab = () => {
    switch (activeTab) {
      case 'Portfolio': return <PortfolioTab />;
      case 'My Stats':  return <MyStatsTab />;
      case 'Settings':  return <SettingsTab />;
    }
  };

  return (
    <ScreenWrapper>
      <Banner />
      <View style={styles.body}>
        <UserInfo />
        <ProfileTabs activeTab={activeTab} onTabChange={setActiveTab} />
        <View style={styles.tabContent}>
          {renderTab()}
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default UserProfile;

const styles = StyleSheet.create({
  body: {
    paddingHorizontal: correctSize(24),
  },
  tabContent: {
    marginTop: correctSize(16),
  },
});