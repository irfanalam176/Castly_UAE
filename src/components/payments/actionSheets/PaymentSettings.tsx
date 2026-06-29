import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import ActionSheet, { ActionSheetRef } from 'react-native-actions-sheet';
import { correctSize } from '../../../utils';
import { colors } from '../../../utils/colors';
import { Fonts } from '../../../assets/fonts';
import CrossIcon from '../../vectorIcons/CrossIcon';
import NotificationsCard from '../paymentSettings/NotificationsCard';
import AccountCard from '../AccountCard';
import ClockIcon from '../../../assets/svg/Home/ClockIcon';
import FileIcon from '../../../assets/svg/common/FileIcon';
import ShieldIcon from '../../../assets/svg/common/ShieldIcon';
import GlobeIcon from '../../../assets/svg/applications/GlobeIcon';
import LockIcon from '../../../assets/svg/common/LockIcon';
import HelpIcon from '../../../assets/svg/common/HelpIcon';
import WarningIcons from '../../../assets/svg/common/WarningIcons';
import PayoutSchedule from './paymentSettings/PayoutSchedule';
import BackIcon from '../../../assets/svg/Home/BackIcon';
import TaxInvoices from './paymentSettings/TaxInvoices';
import DisputeHistory from './paymentSettings/DisputeHistory';
import CurrencyRegion from './paymentSettings/CurrencyRegion';
import PrivacyData from './paymentSettings/PrivacyData';
import HelpSupport from './paymentSettings/HelpSupport';
import ReportIssue from './paymentSettings/ReportIssue';
import AppText from '../../common/AppText';

type ActiveScreen =
  | 'home'
  | 'payout'
  | 'tax'
  | 'dispute'
  | 'currency'
  | 'privacy'
  | 'help'
  | 'report';

const SCREEN_TITLES: Record<ActiveScreen, string> = {
  home: 'Payment Settings',
  payout: 'Payout Schedule',
  tax: 'Tax Invoices',
  dispute: 'Dispute History',
  currency: 'Currency & Region',
  privacy: 'Privacy & Data',
  help: 'Help & Support',
  report: 'Report an Issue',
};

interface Props {
  settingModalRef: React.RefObject<ActionSheetRef | null>;
}

const PaymentSettings = ({ settingModalRef }: Props) => {
  const [settings, setSettings] = useState<{ [key: string]: boolean }>({
    paymentAlerts: true,
    bookingNotifications: true,
    messageNotifications: true,
    autoWithdraw: false,
    weeklySummary: true,
  });

  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('home');

  const toggleSwitch = (key: string) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleClose = () => {
    setActiveScreen('home');
    settingModalRef.current?.hide();
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case 'payout':
        return <PayoutSchedule />;
      case 'tax':
        return <TaxInvoices />;
      case 'dispute':
        return <DisputeHistory />;
      case 'currency':
        return <CurrencyRegion />;  
      case 'privacy':
        return <PrivacyData />;  
      case 'help':
        return <HelpSupport />; 
      case 'report':
        return <ReportIssue />;   
      default:
        return null;
    }
  };

  return (
    <ActionSheet
      ref={settingModalRef}
      containerStyle={styles.actionSheet}
      keyboardHandlerEnabled={false}
      gestureEnabled={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          {activeScreen !== 'home' && (
            <TouchableOpacity
              style={styles.iconContainer}
              onPress={() => setActiveScreen('home')}
            >
              <BackIcon />
            </TouchableOpacity>
          )}
          <View>
            <AppText style={styles.title}>{SCREEN_TITLES[activeScreen]}</AppText>
            {activeScreen === 'home' && (
              <AppText style={styles.smText}>Notifications & preferences</AppText>
            )}
          </View>
        </View>
        <TouchableOpacity style={styles.iconContainer} onPress={handleClose}>
          <CrossIcon fillColor={colors.gray_4} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.body}>
          {activeScreen === 'home' ? (
            <>
              <NotificationsCard settings={settings} onToggle={toggleSwitch} />
              <AccountCard
                items={[
                  {
                    key: 'payout',
                    icon: <ClockIcon width={14} height={14} color={colors.darkgray} />,
                    label: 'Payout Schedule',
                    description: '14 business days after shoot',
                    onPress: () => setActiveScreen('payout'),
                  },
                  {
                    key: 'tax',
                    icon: <FileIcon width={14} height={14} color={colors.darkgray} />,
                    label: 'Tax Invoices',
                    description: 'Download past invoices',
                    onPress: () => setActiveScreen('tax'),
                  },
                  {
                    key: 'dispute',
                    icon: <ShieldIcon width={14} height={14} color={colors.darkgray} />,
                    label: 'Dispute History',
                    description: 'View past disputes & outcomes',
                    onPress: () => setActiveScreen('dispute'),
                  },
                  {
                    key: 'currency',
                    icon: <GlobeIcon width={14} height={14} color={colors.darkgray} />,
                    label: 'Currency & Region',
                    description: 'AED · UAE',
                    onPress: () => setActiveScreen('currency'),
                  },
                  {
                    key: 'privacy',
                    icon: <LockIcon />,
                    label: 'Privacy & Data',
                    description: 'Manage your data',
                    onPress: () => setActiveScreen('privacy'),
                  },
                  {
                    key: 'help',
                    icon: <HelpIcon />,
                    label: 'Help & Support',
                    description: 'Chat with Castly support',
                    onPress: () => setActiveScreen('help'),
                  },
                  {
                    key: 'report',
                    icon: <WarningIcons width={14} height={14} color={colors.darkgray} />,
                    label: 'Report an Issue',
                    description: 'Something wrong? Let us know',
                    onPress: () => setActiveScreen('report'),
                  },
                ]}
              />
            </>
          ) : (
            renderScreen()
          )}
        </View>
      </ScrollView>
    </ActionSheet>
  );
};

export default PaymentSettings;

const styles = StyleSheet.create({
  actionSheet: { height: correctSize(700) },
  body: {
    paddingHorizontal: correctSize(20),
    paddingBottom: correctSize(120),
    paddingTop: correctSize(20),
    gap: correctSize(16),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: correctSize(20),
    paddingVertical: correctSize(18),
    borderBottomWidth: 1,
    borderBottomColor: colors.white_1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(10),
    flex: 1,
  },
  iconContainer: {
    width: correctSize(36),
    height: correctSize(36),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 99,
    backgroundColor: colors.white_1,
  },
  title: {
    fontSize: 16,
    fontFamily: Fonts.InriaSerif_Bold,
    color: colors.darkgray_1,
    lineHeight: correctSize(24),
  },
  smText: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
}); 