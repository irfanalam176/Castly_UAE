import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { colors } from '../../../utils/colors';
import { correctSize } from '../../../utils';
import { Fonts } from '../../../assets/fonts';
import ShieldIcon from '../../../assets/svg/common/ShieldIcon';
import BlueTick from '../../../assets/svg/Profile/BlueTick';
import Badge from '../../common/Badge';
import AppText from '../../common/AppText';

const TrustAndVerification = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ShieldIcon />
        <AppText style={styles.title}>Trust & Verification</AppText>
      </View>

      <View style={styles.row}>
        <AppText style={styles.label}>Emirates ID</AppText>
        <View style={styles.verified}>
          <BlueTick width={12} height={12} color={colors.green_5} />
          <AppText style={styles.verifyText}>Verified</AppText>
        </View>
      </View>
      <View style={styles.row}>
        <AppText style={styles.label}>UAE Phone Number</AppText>
           <View style={styles.verified}>
          <BlueTick width={12} height={12} color={colors.green_5} />
          <AppText style={styles.verifyText}>Verified</AppText>
        </View>
      </View>
      <View style={styles.row}>
        <AppText style={styles.label}>Castly Identity Check</AppText>
           <View style={styles.verified}>
          <BlueTick width={12} height={12} color={colors.green_5} />
          <AppText style={styles.verifyText}>Verified</AppText>
        </View>
      </View>
      <View style={styles.row}>
        <AppText style={styles.label}>Instagram Verified</AppText>
           <View style={styles.verified}>
          <BlueTick width={12} height={12} color={colors.green_5} />
          <AppText style={styles.verifyText}>Verified</AppText>
        </View>
      </View>
      <View style={styles.row}>
        <AppText style={styles.label}>TikTok Connected</AppText>
        <Badge title='Connect' containerStyle={styles.badge} textStyle={styles.badgeText}/>
      </View>
      <View style={styles.row}>
        <AppText style={styles.label}>Bank Account Linked</AppText>
           <View style={styles.verified}>
          <BlueTick width={12} height={12} color={colors.green_5} />
          <AppText style={styles.verifyText}>Verified</AppText>
        </View>
      </View>
    </View>
  );
};

export default TrustAndVerification;
const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 0.7,
    borderColor: colors.white_1,
    backgroundColor: colors.white,
    marginBottom: correctSize(16),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(8),
    padding: correctSize(16),
  },
  title: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: correctSize(16),
    borderTopColor: colors.lightBlue_5,
    borderTopWidth: 0.7,
  },
  label: {
    fontFamily: Fonts.Inter_Regular,
    fontSize: 13,
    color: colors.gray_4,
  },
  verified: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(5),
  },
  verifyText: {
    fontSize: 11,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.green_5,
  },
  badge:{
    backgroundColor:colors.lightBlue_2
  },
  badgeText:{
    fontSize:11,
    color:colors.blue_5,
    fontFamily:Fonts.Inter_SemiBold
  }
});
