import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { correctSize } from '../../utils';
import { Fonts } from '../../assets/fonts';
import { colors } from '../../utils/colors';
import { useSelector } from 'react-redux';
import { selectProfile } from '../../redux/reducers/profileSlice';
import AppText from '../common/AppText';


const TalentInfoTable = () => {
  const profile = useSelector(selectProfile);
  return (
    <View style={styles.container}>

      <View style={styles.row}>
        <AppText style={styles.label}>Talent Name</AppText>
        <AppText style={styles.value}>{profile?.name}</AppText>
      </View>

      <View style={styles.row}>
        <AppText style={styles.label}>Category</AppText>
        <AppText style={styles.value}>{profile?.category}</AppText>
      </View>

      <View style={styles.row}>
        <AppText style={styles.label}>Location</AppText>
        <AppText style={styles.value}>{profile?.location}</AppText>
      </View>

      <View style={styles.row}>
        <AppText style={styles.label}>Profile Status</AppText>
        <AppText style={styles.value}>{profile?.castlyVerified ? 'Live · Being matched now ⚡' : 'Not verified'}</AppText>
      </View>

    </View>
  );
};

export default TalentInfoTable;
const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderColor: 'rgba(255, 255, 255, 0.10)',
    borderWidth: 1,
    borderRadius: 16,
    padding: correctSize(16.7),
    paddingBottom: correctSize(8),
    marginTop: correctSize(26),
    marginBottom: correctSize(20),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: correctSize(8)
  },
  label: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  value: {
    fontSize: 12,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.white,
  },
});
