import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import ShieldIcon from '../../assets/svg/common/ShieldIcon';
import { correctSize } from '../../utils';
import { Fonts } from '../../assets/fonts';
import { colors } from '../../utils/colors';

const IdVerificationCard = () => {
  return (
    <View style={styles.container}>
      <ShieldIcon />
      <View style={styles.content}>
        <Text style={styles.title}>ID Verification</Text>
        <Text style={styles.mainText}>
          Upload your Emirates ID or Passport to get a Castly Verified badge.
          Verified talent receive{' '}
          <Text style={styles.bold}>2X more bookings.</Text>
        </Text>

        <Text style={styles.uploadId}>Upload ID (optional now)</Text>
      </View>
    </View>
  );
};

export default IdVerificationCard;
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: correctSize(12),
    backgroundColor: colors.lightBlue_7,
    borderWidth: 1,
    borderColor: colors.lightBlue_6,
    padding: correctSize(16.7),
    borderRadius: 16,
    alignItems: 'flex-start',
    marginBottom:correctSize(16)
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Bold,
    color: colors.blue_8,
    marginBottom: correctSize(4),
  },
  mainText: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.blue_1,
    lineHeight: correctSize(20),
    flex: 1,
  },
  bold: {
    fontFamily: Fonts.Inter_Bold,
  },
  uploadId: {
    fontFamily: Fonts.Inter_Regular,
    fontSize: 11,
    color: colors.white,
    backgroundColor: colors.blue_7,
    borderRadius: 100,
    paddingHorizontal: correctSize(14),
    paddingVertical: correctSize(6),
    textAlign: 'center',
    alignSelf: 'flex-start',
    marginTop: correctSize(8),
  },
});
