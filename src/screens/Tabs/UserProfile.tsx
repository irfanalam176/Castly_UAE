import { View, Text, StyleSheet, ScrollView } from 'react-native';
import React, { useState } from 'react';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import { correctSize } from '../../utils';
import Banner from '../../components/profile/Banner';
import UserInfo from '../../components/profile/UserInfo';
import ProfileTabs, { Tab } from '../../components/profile/ProfileTabs';
import { colors } from '../../utils/colors';
import PortfolioTab from '../../components/profile/portfolio/PortfolioTab';
import MyStatsTab from '../../components/profile/myStats/MyStatsTab';
import SettingsTab from '../../components/profile/settings/SettingsTab';
import { SlideLeftFade, SlideUpFade } from '../../components/Animation';

const STAGGER = 150;

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState<Tab>('Portfolio');

  const renderTab = () => {
    switch (activeTab) {
      case 'Portfolio':
        return <PortfolioTab />;
      case 'My Stats':
        return <MyStatsTab />;
      case 'Settings':
        return <SettingsTab />;
    }
  };

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.content}>

          <Banner />

        <View style={styles.body}>

          {/* 2 — User Info */}
          <SlideLeftFade delay={STAGGER * 2}>
            <UserInfo />
          </SlideLeftFade>

   
            <ProfileTabs activeTab={activeTab} onTabChange={setActiveTab} />

          {/* 4 — Tab Content */}
          <View style={styles.tabContent}>
            {renderTab()}
          </View>

        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

export default UserProfile;

const styles = StyleSheet.create({
  content: {
    backgroundColor: colors.lightBlue_5,
    paddingBottom: correctSize(10),
  },
  body: {
    paddingHorizontal: correctSize(24),
  },
  tabContent: {
    marginTop: correctSize(16),
  },
});