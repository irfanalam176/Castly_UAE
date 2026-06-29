// FilterSheet.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import ActionSheet, {
  ActionSheetRef,
  ScrollView,
} from 'react-native-actions-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { correctSize } from '../../../utils';
import { colors } from '../../../utils/colors';
import { Fonts } from '../../../assets/fonts';
import CrossIcon from '../../vectorIcons/CrossIcon';
import CustomButton from '../../common/CustomButton';
import CustomSwitch from '../../common/CustomSwitch';
import FilterBadge from '../../common/FilterBadge';
import CheveronDown from '../../../assets/svg/kyc/CheveronDown';
import { useGetCategoriesQuery } from '../../../services/signupApi';
import AppText from '../../common/AppText';

// ─── Types ───────────────────────────────────────────────────────────────────

type Props = {
  sheetRef: React.RefObject<ActionSheetRef | null>;
  onApply?: (filters: FilterParams) => void;
};

/** Shape that maps directly to the API query params */
export type FilterParams = {
  sortBy: string | null;
  sortOrder: 'asc' | 'desc';
  minPay: number | null;
  maxPay: number | null;
  category: string[];
  specialty: string[]; // was jobTypes — maps to API `specialty`
  durationRanges: string[]; // was durations
  urgent: boolean; // was escrowOnly
  verifiedOnly: boolean;
};

/** Internal UI state — kept separate so labels stay readable */
type FilterState = {
  sortBy: string;
  payRange: string; // UI label only; mapped to minPay/maxPay on apply
  category: string[];
  specialty: string[];
  durationRanges: string[];
  urgent: boolean;
  verifiedOnly: boolean;
};

// ─── Constants ───────────────────────────────────────────────────────────────

const SORT_OPTIONS = [
  {
    value: 'best_match',
    label: 'Best Match',
    sub: 'AI-ranked for your profile',
  },
  {
    value: 'highest_pay',
    label: 'Highest Pay',
    sub: 'Total payout, high to low',
  },
  {
    value: 'lowest_pay',
    label: 'Lowest Pay',
    sub: 'Entry-friendly rates first',
  },
  {
    value: 'deadline_soon',
    label: 'Deadline Soon',
    sub: 'Closes soonest first',
  },
  { value: 'newest_first', label: 'Newest First', sub: 'Most recently posted' },
];

/** Each entry maps a UI label → { minPay, maxPay } sent to the API.
 *  null means "no restriction" (omit the param / send null). */
const PAY_RANGES: { label: string; min: number | null; max: number | null }[] =
  [
    { label: 'Any', min: null, max: null },
    { label: '< 2K', min: null, max: 2000 },
    { label: '2K – 5K', min: 2000, max: 5000 },
    { label: '5K – 10K', min: 5000, max: 10000 },
    { label: '10K+', min: 10000, max: null },
  ];

/** Maps to the API `specialty` param */
const SPECIALTY_OPTIONS = [
  'Photo Shoot',
  'Video Shoot',
  'Content Creation',
  'Live Event',
  'Campaign',
];

/** Maps to the API `durationRanges` param — values match backend enum */
const DURATION_OPTIONS: { label: string; value: string }[] = [
  { label: '1 Day', value: '1-3' },
  { label: '2–3 Days', value: '1-3' },
  { label: '4–7 Days', value: '4-7' },
  { label: '1 Week+', value: '8+' },
];

const DEFAULT_FILTERS: FilterState = {
  sortBy: 'best_match',
  payRange: 'Any',
  category: [],
  specialty: [],
  durationRanges: [],
  urgent: false,
  verifiedOnly: false,
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

const toApiCategory = (name: string): string =>
  name.trim().toUpperCase().replace(/\s+/g, '_');

/** Convert the UI FilterState into the API FilterParams shape */
const toApiParams = (filters: FilterState): FilterParams => {
  const range = PAY_RANGES.find(r => r.label === filters.payRange);
  return {
    sortBy: filters.sortBy || null,
    sortOrder: 'desc',
    minPay: range?.min ?? null,
    maxPay: range?.max ?? null,
    category: filters.category.map(toApiCategory),
    specialty: filters.specialty,
    durationRanges: filters.durationRanges.map(
      label => DURATION_OPTIONS.find(d => d.label === label)?.value ?? label,
    ),
    urgent: filters.urgent,
    verifiedOnly: filters.verifiedOnly,
  };
};

// ─── Sub-components ──────────────────────────────────────────────────────────

const SectionHeader = ({
  title,
  expanded,
  onToggle,
}: {
  title: string;
  expanded: boolean;
  onToggle: () => void;
}) => (
  <TouchableOpacity
    style={sectionStyles.header}
    onPress={onToggle}
    activeOpacity={0.7}
  >
    <AppText style={sectionStyles.title}>{title}</AppText>
    <AppText style={sectionStyles.chevron}>
      {expanded ? (
        <CheveronDown
          style={{ transform: [{ rotate: '180deg' }] }}
          color={colors.black}
        />
      ) : (
        <CheveronDown color={colors.black} />
      )}
    </AppText>
  </TouchableOpacity>
);

const sectionStyles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: correctSize(16),
    borderBottomWidth: 1,
    borderBottomColor: colors.white_1,
  },
  title: {
    fontSize: 15,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
  chevron: {
    fontSize: 14,
    color: colors.gray_3,
  },
});

const TagChip = ({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) => (
  <FilterBadge
    item={{ label }}
    onPress={onPress}
    style={{
      borderColor: selected ? colors.darkgray_1 : colors.gray,
      backgroundColor: selected ? colors.darkgray_1 : colors.white,
    }}
    labelStyle={{
      fontSize: 13,
      fontFamily: selected ? Fonts.Inter_SemiBold : Fonts.Inter_Regular,
      color: selected ? colors.primary : colors.darkgray_1,
    }}
  />
);

// ─── Main Component ───────────────────────────────────────────────────────────

const FilterSheet = ({ sheetRef, onApply }: Props) => {
  const { data: categoriesData } = useGetCategoriesQuery({
    page: 1,
    pageSize: 50,
  });

  const insets = useSafeAreaInsets();
  const bottomInset =
    Platform.OS === 'android' ? correctSize(48) : insets.bottom;

  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [expanded, setExpanded] = useState({
    sortBy: true,
    payRange: true,
    category: true,
    specialty: true,
    duration: true,
    options: true,
  });

  const toggle = (section: keyof typeof expanded) => {
    setExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const toggleChip = (
    key: keyof Pick<FilterState, 'category' | 'specialty' | 'durationRanges'>,
    value: string,
  ) => {
    setFilters(prev => {
      const arr = prev[key] as string[];
      return {
        ...prev,
        [key]: arr.includes(value)
          ? arr.filter(v => v !== value)
          : [...arr, value],
      };
    });
  };

  const selectedRange = PAY_RANGES.find(r => r.label === filters.payRange);

  const handleReset = () => setFilters(DEFAULT_FILTERS);

  const handleApply = () => {
    onApply?.(toApiParams(filters));
    sheetRef.current?.hide();
  };

  return (
    <ActionSheet
      ref={sheetRef}
      gestureEnabled={false}
      keyboardHandlerEnabled={false}
      containerStyle={[
        styles.sheet,
        { height: correctSize(700) + bottomInset },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <AppText style={styles.headerTitle}>Filters</AppText>
        <TouchableOpacity
          style={styles.closeBtn}
          onPress={() => sheetRef.current?.hide()}
        >
          <CrossIcon fillColor={colors.darkgray_1} width={12} height={12} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingBottom: Math.max(
              bottomInset + correctSize(80),
              correctSize(100),
            ),
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Sort By ── */}
        <SectionHeader
          title="Sort By"
          expanded={expanded.sortBy}
          onToggle={() => toggle('sortBy')}
        />
        {expanded.sortBy && (
          <View style={styles.section}>
            {SORT_OPTIONS.map(opt => {
              const isSelected = filters.sortBy === opt.value;
              return (
                <TouchableOpacity
                  key={opt.value}
                  style={[
                    styles.radioRow,
                    isSelected && styles.radioRowSelected,
                  ]}
                  onPress={() =>
                    setFilters(prev => ({ ...prev, sortBy: opt.value }))
                  }
                  activeOpacity={0.7}
                >
                  <View style={styles.radioInfo}>
                    <AppText style={styles.radioLabel}>{opt.label}</AppText>
                    <AppText style={styles.radioSub}>{opt.sub}</AppText>
                  </View>
                  <View
                    style={[styles.radio, isSelected && styles.radioActive]}
                  >
                    {isSelected && <View style={styles.radioInner} />}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* ── Pay Range ── */}
        <SectionHeader
          title="Pay Range"
          expanded={expanded.payRange}
          onToggle={() => toggle('payRange')}
        />
        {expanded.payRange && (
          <View style={styles.section}>
            <View style={styles.chipRow}>
              {PAY_RANGES.map(range => (
                <TagChip
                  key={range.label}
                  label={range.label}
                  selected={filters.payRange === range.label}
                  onPress={() =>
                    setFilters(prev => ({ ...prev, payRange: range.label }))
                  }
                />
              ))}
            </View>
            <View style={styles.payMinMax}>
              <View>
                <AppText style={styles.payMinMaxLabel}>MIN</AppText>
                <AppText style={styles.payMinMaxValue}>
                  {selectedRange?.min != null
                    ? selectedRange.min.toLocaleString()
                    : 'Any'}
                </AppText>
              </View>
              <AppText style={styles.payTo}>to</AppText>
              <View style={{ alignItems: 'flex-end' }}>
                <AppText style={styles.payMinMaxLabel}>MAX</AppText>
                <AppText style={styles.payMinMaxValue}>
                  {selectedRange?.max != null
                    ? selectedRange.max.toLocaleString()
                    : 'Any'}
                </AppText>
              </View>
            </View>
          </View>
        )}

        {/* ── Category ── */}
        <SectionHeader
          title="Category"
          expanded={expanded.category}
          onToggle={() => toggle('category')}
        />
        {expanded.category && (
          <View style={styles.section}>
            <View style={styles.chipRow}>
              {categoriesData?.data.map((cat: any) => (
                <TagChip
                  key={cat?.id}
                  label={cat?.categoryName}
                  selected={filters.category.includes(cat?.categoryName)}
                  onPress={() => toggleChip('category', cat?.categoryName)}
                />
              ))}
            </View>
          </View>
        )}

        {/* ── Job Type → specialty ── */}
        <SectionHeader
          title="Job Type"
          expanded={expanded.specialty}
          onToggle={() => toggle('specialty')}
        />
        {expanded.specialty && (
          <View style={styles.section}>
            <View style={styles.chipRow}>
              {SPECIALTY_OPTIONS.map(type => (
                <TagChip
                  key={type}
                  label={type}
                  selected={filters.specialty.includes(type)}
                  onPress={() => toggleChip('specialty', type)}
                />
              ))}
            </View>
          </View>
        )}

        {/* ── Duration → durationRanges ── */}
        <SectionHeader
          title="Duration"
          expanded={expanded.duration}
          onToggle={() => toggle('duration')}
        />
        {expanded.duration && (
          <View style={styles.section}>
            <View style={styles.chipRow}>
              {DURATION_OPTIONS.map(dur => (
                <TagChip
                  key={dur.label}
                  label={dur.label}
                  selected={filters.durationRanges.includes(dur.label)}
                  onPress={() => toggleChip('durationRanges', dur.label)}
                />
              ))}
            </View>
          </View>
        )}

        {/* ── Options ── */}
        <SectionHeader
          title="Options"
          expanded={expanded.options}
          onToggle={() => toggle('options')}
        />
        {expanded.options && (
          <View style={styles.section}>
            {/* urgent (was escrowOnly) */}
            <View style={styles.switchRow}>
              <View style={styles.switchInfo}>
                <AppText style={styles.switchLabel}>Urgent Jobs Only</AppText>
                <AppText style={styles.switchSub}>
                  Only show jobs marked as urgent by the brand
                </AppText>
              </View>
              <CustomSwitch
                value={filters.urgent}
                onValueChange={(val: any) =>
                  setFilters(prev => ({ ...prev, urgent: val }))
                }
              />
            </View>
            <View style={styles.divider} />
            <View style={styles.switchRow}>
              <View style={styles.switchInfo}>
                <AppText style={styles.switchLabel}>Verified Brands Only</AppText>
                <AppText style={styles.switchSub}>
                  Filter to Castly-verified brand accounts
                </AppText>
              </View>
              <CustomSwitch
                value={filters.verifiedOnly}
                onValueChange={(val: any) =>
                  setFilters(prev => ({ ...prev, verifiedOnly: val }))
                }
              />
            </View>
          </View>
        )}
      </ScrollView>

      {/* Footer */}
      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(bottomInset, correctSize(16)) },
        ]}
      >
        <CustomButton
          title="Reset"
          style={styles.resetBtn}
          textStyle={styles.resetBtnText}
          onPress={handleReset}
        />
        <CustomButton
          title="Show Results"
          style={styles.applyBtn}
          textStyle={styles.applyBtnText}
          onPress={handleApply}
        />
      </View>
    </ActionSheet>
  );
};

export default FilterSheet;

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: correctSize(24),
    borderTopRightRadius: correctSize(24),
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
  headerTitle: {
    fontSize: 18,
    fontFamily: Fonts.InriaSerif_Bold,
    color: colors.darkgray_1,
  },
  closeBtn: {
    width: correctSize(36),
    height: correctSize(36),
    borderRadius: 99,
    backgroundColor: colors.white_1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: correctSize(20),
  },
  section: {
    paddingVertical: correctSize(14),
    borderBottomWidth: 1,
    borderBottomColor: colors.white_1,
  },

  // Radio rows
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: correctSize(12),
    paddingHorizontal: correctSize(12),
    borderRadius: correctSize(12),
    marginBottom: correctSize(4),
  },
  radioRowSelected: {
    backgroundColor: colors.lightBlue_5,
  },
  radioInfo: { flex: 1 },
  radioLabel: {
    fontSize: 14,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
  },
  radioSub: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    marginTop: 2,
  },
  radio: {
    width: correctSize(22),
    height: correctSize(22),
    borderRadius: 99,
    borderWidth: 1.5,
    borderColor: colors.gray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: {
    borderColor: colors.darkgray_1,
    backgroundColor: colors.darkgray_1,
  },
  radioInner: {
    width: correctSize(8),
    height: correctSize(8),
    borderRadius: 99,
    backgroundColor: colors.primary,
  },

  // Chips
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: correctSize(8),
  },

  // Pay range
  payMinMax: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: correctSize(16),
    paddingHorizontal: correctSize(4),
  },
  payMinMaxLabel: {
    fontSize: 10,
    fontFamily: Fonts.Inter_Bold,
    color: colors.gray_3,
    letterSpacing: 0.5,
  },
  payMinMaxValue: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
  payTo: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },

  // Switch rows
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: correctSize(12),
    paddingVertical: correctSize(8),
  },
  switchInfo: { flex: 1 },
  switchLabel: {
    fontSize: 14,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
  },
  switchSub: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    marginTop: 2,
    lineHeight: correctSize(16),
  },
  divider: {
    height: 1,
    backgroundColor: colors.white_1,
  },

  // Footer
  footer: {
    flexDirection: 'row',
    gap: correctSize(10),
    paddingHorizontal: correctSize(20),
    paddingTop: correctSize(14),
    borderTopWidth: 1,
    borderTopColor: colors.white_1,
    backgroundColor: colors.white,
  },
  resetBtn: {
    flex: 1,
    backgroundColor: colors.white_1,
    borderRadius: correctSize(14),
  },
  resetBtnText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
  },
  applyBtn: {
    flex: 2,
    backgroundColor: colors.primary,
    borderRadius: correctSize(14),
  },
  applyBtnText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
});
