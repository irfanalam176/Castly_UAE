// CurrencyRegion.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { correctSize } from '../../../../utils';
import { colors } from '../../../../utils/colors';
import { Fonts } from '../../../../assets/fonts';
import GlobeIcon from '../../../../assets/svg/applications/GlobeIcon';
import InfoIcon from '../../../../assets/svg/common/InfoIcon';
import CheckIcon from '../../../../assets/svg/applications/CheckIcon';
import AppText from '../../../common/AppText';

type Currency = {
  id: string;
  flag: string;
  name: string;
  code: string;
  available: boolean;
};

const CURRENCIES: Currency[] = [
  { id: '1', flag: '🇦🇪', name: 'UAE Dirham', code: 'AED', available: true },
  { id: '2', flag: '🇸🇦', name: 'Saudi Riyal', code: 'SAR', available: false },
  { id: '3', flag: '🇶🇦', name: 'Qatari Riyal', code: 'QAR', available: false },
  { id: '4', flag: '🇰🇼', name: 'Kuwaiti Dinar', code: 'KWD', available: false },
];

const CurrencyRegion = () => {
  return (
    <View style={styles.wrapper}>
      {/* Market Banner */}
      <View style={styles.marketBanner}>
        <View style={styles.marketIconBox}>
          <GlobeIcon width={16} height={16} color={colors.primary} />
        </View>
        <View>
          <AppText style={styles.marketTitle}>UAE & GCC Market</AppText>
          <AppText style={styles.marketSub}>
            All payouts are processed in AED via MamoPay
          </AppText>
        </View>
      </View>

      {/* Currency Section */}
      <AppText style={styles.sectionLabel}>CURRENCY</AppText>

      <View style={styles.list}>
        {CURRENCIES.map((currency, index) => {
          const isLast = index === CURRENCIES.length - 1;
          return (
            <View key={currency.id}>
              <View style={styles.row}>
                <AppText style={styles.flag}>{currency.flag}</AppText>
                <View style={styles.currencyInfo}>
                  <AppText style={styles.currencyName}>
                    {currency.name} ({currency.code})
                  </AppText>
                  {!currency.available && (
                    <AppText style={styles.comingSoon}>Coming soon</AppText>
                  )}
                </View>
                {currency.available ? (
                  <CheckIcon color={colors.darkgray_1}/>
                ) : (
                  <View style={styles.soonBadge}>
                    <AppText style={styles.soonText}>Soon</AppText>
                  </View>
                )}
              </View>
              {!isLast && <View style={styles.divider} />}
            </View>
          );
        })}
      </View>

      {/* Info Banner */}
      <View style={styles.infoBanner}>
        <InfoIcon color={colors.darkBrown}/>
        <AppText style={styles.infoBannerText}>
          Multi-currency payouts (SAR, QAR) are planned for Q3 2026. Currently
          all payouts are in AED only.
        </AppText>
      </View>
    </View>
  );
};

export default CurrencyRegion;

const styles = StyleSheet.create({
  wrapper: {
    gap: correctSize(14),
  },

  // Market Banner
  marketBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(12),
    backgroundColor: colors.darkgray_1,
    borderRadius: correctSize(16),
    padding: correctSize(16),
  },
  marketIconBox: {
    
  },
  marketTitle: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Bold,
    color: colors.primary,
    marginBottom: correctSize(2),
  },
  marketSub: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },

  // Section Label
  sectionLabel: {
    fontSize: 11,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.gray_4,
    letterSpacing: 1,
  },

  // Currency List
  list: {
    backgroundColor: colors.white,
    borderRadius: correctSize(16),
    borderWidth: 1,
    borderColor: colors.white_1,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: correctSize(16),
    paddingVertical: correctSize(14),
    gap: correctSize(12),
  },
  flag: {
    fontSize: 24,
  },
  currencyInfo: {
    flex: 1,
    gap: correctSize(2),
  },
  currencyName: {
    fontSize: 13,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
  },
  comingSoon: {
    fontSize: 10,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  checkmark: {
    fontSize: 16,
    color: colors.darkgray_1,
    fontFamily: Fonts.Inter_Bold,
  },
  soonBadge: {
    backgroundColor: colors.lightBlue_5,
    borderRadius: correctSize(99),
    paddingHorizontal: correctSize(10),
    paddingVertical: correctSize(2),
    borderWidth: 1,
    borderColor: colors.white_1,
  },
  soonText: {
    fontSize: 11,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.gray_3,
  },
  divider: {
    height: 1,
    backgroundColor: colors.white_1,
    marginHorizontal: correctSize(16),
  },

  // Info Banner
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: correctSize(10),
    backgroundColor: colors.yellow_4,
    borderRadius: correctSize(14),
    borderWidth: 1,
    borderColor: colors.yellow_5,
    padding: correctSize(14),
  },
  infoBannerText: {
    flex: 1,
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkBrown,
    lineHeight: correctSize(18),
  },
});