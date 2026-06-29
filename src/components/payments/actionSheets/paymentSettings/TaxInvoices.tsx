// TaxInvoices.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { correctSize } from '../../../../utils';
import { colors } from '../../../../utils/colors';
import { Fonts } from '../../../../assets/fonts';
import CustomButton from '../../../common/CustomButton';
import DownloadIcon from '../../../../assets/svg/chat/DownloadIcon';
import InfoIcon from '../../../../assets/svg/common/InfoIcon';
import AppText from '../../../common/AppText';

type Invoice = {
  id: string;
  jobTitle: string;
  brandName: string;
  date: string;
  amount: number;
  invoiceNumber: string;
};

const INVOICES: Invoice[] = [
  {
    id: '1',
    jobTitle: 'ZARA Winter Campaign',
    brandName: 'Zara UAE',
    date: 'Dec 15, 2024',
    amount: 2700,
    invoiceNumber: 'INV-2024-012',
  },
  {
    id: '2',
    jobTitle: 'Nike AW24 Shoot',
    brandName: 'Nike MENA',
    date: 'Nov 3, 2024',
    amount: 4050,
    invoiceNumber: 'INV-2024-009',
  },
  {
    id: '3',
    jobTitle: 'Splash Modeling',
    brandName: 'Splash',
    date: 'Sep 22, 2024',
    amount: 1620,
    invoiceNumber: 'INV-2024-007',
  },
  {
    id: '4',
    jobTitle: 'MAC Cosmetics',
    brandName: 'MAC UAE',
    date: 'Jul 14, 2024',
    amount: 2025,
    invoiceNumber: 'INV-2024-004',
  },
];

const TaxInvoices = () => {
  const handleDownload = (invoice: Invoice) => {
    console.log('Download PDF:', invoice.invoiceNumber);
  };

  const handleDownloadAll = () => {
    console.log('Download all invoices as ZIP');
  };

  return (
    <View style={styles.wrapper}>
      {/* Info Banner */}
      <View style={styles.infoBanner}>
        <InfoIcon/>
        <AppText style={styles.infoBannerText}>
          UAE has 0% personal income tax. Castly auto-generates VAT-compliant
          invoices for your records.
        </AppText>
      </View>

      {/* Invoice List */}
      <View style={styles.list}>
        {INVOICES.map((invoice, index) => {
          const isLast = index === INVOICES.length - 1;
          return (
            <View key={invoice.id}>
              <View style={styles.invoiceRow}>
                <View style={styles.invoiceInfo}>
                  <AppText style={styles.jobTitle}>{invoice.jobTitle}</AppText>
                  <AppText style={styles.meta}>
                    {invoice.brandName} · {invoice.date}
                  </AppText>
                  <AppText style={styles.invoiceNumber}>
                    {invoice.invoiceNumber}
                  </AppText>
                </View>
                <View style={styles.invoiceRight}>
                  <AppText style={styles.amount}>
                    AED {invoice.amount.toLocaleString()}
                  </AppText>
                  <TouchableOpacity
                    style={styles.downloadBtn}
                    onPress={() => handleDownload(invoice)}
                    activeOpacity={0.7}
                  >
                    <DownloadIcon width={10} height={10}/>
                    <AppText style={styles.downloadText}>Download PDF</AppText>
                  </TouchableOpacity>
                </View>
              </View>
              {!isLast && <View style={styles.divider} />}
            </View>
          );
        })}
      </View>

      {/* Download All Button */}
      <CustomButton
        title="Download All Invoices (ZIP)"
        style={styles.downloadAllBtn}
        textStyle={styles.downloadAllText}
        onPress={handleDownloadAll}
      />
    </View>
  );
};

export default TaxInvoices;

const styles = StyleSheet.create({
  wrapper: {
    gap: correctSize(16),
  },

  // Info Banner
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: correctSize(10),
    backgroundColor: colors.lightBlue_7,
    borderRadius: correctSize(14),
    borderWidth: 1,
    borderColor: colors.lightBlue_6,
    padding: correctSize(14),
  },
  infoBannerText: {
    flex: 1,
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.blue_3,
    lineHeight: correctSize(18),
  },

  // List
  list: {
    backgroundColor: colors.white,
    borderRadius: correctSize(16),
    borderWidth: 1,
    borderColor: colors.white_1,
    overflow: 'hidden',
  },
  invoiceRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: correctSize(16),
    paddingVertical: correctSize(14),
    gap: correctSize(12),
  },
  invoiceInfo: {
    flex: 1,
    gap: correctSize(3),
  },
  jobTitle: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
  meta: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  invoiceNumber: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    marginTop: correctSize(2),
  },
  invoiceRight: {
    alignItems: 'flex-end',
    justifyContent:"space-between",
    gap: correctSize(8),
  },
  amount: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.green_5,
  },
  downloadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(4),
    backgroundColor: colors.lightBlue_5,
    borderRadius: correctSize(100),
    paddingHorizontal: correctSize(10),
    paddingVertical: correctSize(3),
    borderWidth: 1,
    borderColor: colors.white_1,
  },
  downloadIcon: {
    fontSize: 11,
    color: colors.darkgray_1,
  },
  downloadText: {
    fontSize: 11,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
  },
  divider: {
    height: 1,
    backgroundColor: colors.white_1,
    marginHorizontal: correctSize(16),
  },

  // Download All
  downloadAllBtn: {
    backgroundColor: colors.darkgray_1,
    borderRadius: correctSize(14),
  },
  downloadAllText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.primary,
  },
});