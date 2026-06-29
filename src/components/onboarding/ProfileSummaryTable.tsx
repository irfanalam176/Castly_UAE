import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { Fonts } from '../../assets/fonts';
import { colors } from '../../utils/colors';
import { correctSize } from '../../utils';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/stores/store';
import AppText from '../common/AppText';

const ProfileSummaryTable = () => {
  const o = useSelector((state: RootState) => state.onboarding);

  return (
    <View style={styles.container}>
      <AppText style={styles.title}>Profile Summary</AppText>

      <View style={styles.row}>
        <AppText style={styles.label}>Name</AppText>
        <AppText style={styles.value}>{o.fullName || '—'}</AppText>
      </View>

      <View style={styles.row}>
        <AppText style={styles.label}>Category</AppText>
        <AppText style={styles.value}>{o.talent || '—'}</AppText>
      </View>

      <View style={styles.row}>
        <AppText style={styles.label}>Location</AppText>
        <AppText style={styles.value}>{o.location || '—'}</AppText>
      </View>

      <View style={styles.row}>
        <AppText style={styles.label}>Height</AppText>
        <AppText style={styles.value}>{o.height ? `${o.height} cm` : '—'}</AppText>
      </View>

      <View style={styles.row}>
        <AppText style={styles.label}>Photos</AppText>
        <AppText style={styles.value}>
          {o.portfolioImages.length} portfolio, {o.imageUrl ? 1 : 0} avatar
        </AppText>
      </View>

      <View style={styles.row}>
        <AppText style={styles.label}>Avail</AppText>
        <AppText style={styles.value}>
          {o.availability.length > 0 ? `${o.availability.length} days/week` : '—'}
        </AppText>
      </View>
    </View>
  );
};

export default ProfileSummaryTable;

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.white_1,
    padding: correctSize(16.7),
  },
  title: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: correctSize(12.6),
  },
  label: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  value: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Medium,
    color: colors.darkgray,
  },
});