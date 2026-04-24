// FilterSheet.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import ActionSheet, { ActionSheetRef } from 'react-native-actions-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { correctSize } from '../../../utils';
import { colors } from '../../../utils/colors';
import { Fonts } from '../../../assets/fonts';
import CrossIcon from '../../vectorIcons/CrossIcon';
import CustomButton from '../../common/CustomButton';
import CustomSwitch from '../../common/CustomSwitch';
import FilterBadge from '../../common/FilterBadge';
import CheveronDown from '../../../assets/svg/kyc/CheveronDown';

// ─── Types ───────────────────────────────────────────────────────────────────

type Props = {
  sheetRef: React.RefObject<ActionSheetRef | null>;
  onApply?: (filters: FilterState) => void;
};

type FilterState = {
  sortBy: string;
  payRange: string;
  minPay: number;
  maxPay: number;
  categories: string[];
  jobTypes: string[];
  durations: string[];
  perks: string[];
  escrowOnly: boolean;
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
  { value: 'newest', label: 'Newest First', sub: 'Most recently posted' },
];

const PAY_RANGES = ['Any', '< 2K', '2K – 5K', '5K – 10K', '10K+'];

const CATEGORIES = [
  'Modeling',
  'Influencer',
  'Runway',
  'Brand Ambassador',
  'Fitness',
  'Commercial',
];

const JOB_TYPES = [
  'Photo Shoot',
  'Video Shoot',
  'Content Creation',
  'Live Event',
  'Campaign',
];

const DURATIONS = ['1 Day', '2–3 Days', '4–7 Days', '1 Week+'];

const PERKS = [
  'Wardrobe Provided',
  'Hair & Makeup',
  'Catering',
  'Transport',
  'Brand Gifting',
  'BTS Photos',
];

const DEFAULT_FILTERS: FilterState = {
  sortBy: 'best_match',
  payRange: 'Any',
  minPay: 0,
  maxPay: 0,
  categories: [],
  jobTypes: [],
  durations: [],
  perks: [],
  escrowOnly: false,
  verifiedOnly: false,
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
    <Text style={sectionStyles.title}>{title}</Text>
    <Text style={sectionStyles.chevron}>
      {expanded ? (
        <CheveronDown
          style={{ transform: [{ rotate: '180deg' }] }}
          color={colors.black}
        />
      ) : (
        <CheveronDown color={colors.black} />
      )}
    </Text>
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
  const insets = useSafeAreaInsets();
  const bottomInset =
    Platform.OS === 'android' ? correctSize(48) : insets.bottom;

  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [expanded, setExpanded] = useState({
    sortBy: true,
    payRange: true,
    category: true,
    jobType: true,
    duration: true,
    perks: true,
    options: true,
  });

  const toggle = (section: keyof typeof expanded) => {
    setExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const toggleChip = (
    key: keyof Pick<
      FilterState,
      'categories' | 'jobTypes' | 'durations' | 'perks'
    >,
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

  const handleReset = () => setFilters(DEFAULT_FILTERS);

  const handleApply = () => {
    onApply?.(filters);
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
        <Text style={styles.headerTitle}>Filters</Text>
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
                    <Text style={styles.radioLabel}>{opt.label}</Text>
                    <Text style={styles.radioSub}>{opt.sub}</Text>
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
                  key={range}
                  label={range}
                  selected={filters.payRange === range}
                  onPress={() =>
                    setFilters(prev => ({ ...prev, payRange: range }))
                  }
                />
              ))}
            </View>
            <View style={styles.payMinMax}>
              <View>
                <Text style={styles.payMinMaxLabel}>MIN</Text>
                <Text style={styles.payMinMaxValue}>Any</Text>
              </View>
              <Text style={styles.payTo}>to</Text>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.payMinMaxLabel}>MAX</Text>
                <Text style={styles.payMinMaxValue}>Any</Text>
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
              {CATEGORIES.map(cat => (
                <TagChip
                  key={cat}
                  label={cat}
                  selected={filters.categories.includes(cat)}
                  onPress={() => toggleChip('categories', cat)}
                />
              ))}
            </View>
          </View>
        )}

        {/* ── Job Type ── */}
        <SectionHeader
          title="Job Type"
          expanded={expanded.jobType}
          onToggle={() => toggle('jobType')}
        />
        {expanded.jobType && (
          <View style={styles.section}>
            <View style={styles.chipRow}>
              {JOB_TYPES.map(type => (
                <TagChip
                  key={type}
                  label={type}
                  selected={filters.jobTypes.includes(type)}
                  onPress={() => toggleChip('jobTypes', type)}
                />
              ))}
            </View>
          </View>
        )}

        {/* ── Duration ── */}
        <SectionHeader
          title="Duration"
          expanded={expanded.duration}
          onToggle={() => toggle('duration')}
        />
        {expanded.duration && (
          <View style={styles.section}>
            <View style={styles.chipRow}>
              {DURATIONS.map(dur => (
                <TagChip
                  key={dur}
                  label={dur}
                  selected={filters.durations.includes(dur)}
                  onPress={() => toggleChip('durations', dur)}
                />
              ))}
            </View>
          </View>
        )}

        {/* ── Perks Included ── */}
        <SectionHeader
          title="Perks Included"
          expanded={expanded.perks}
          onToggle={() => toggle('perks')}
        />
        {expanded.perks && (
          <View style={styles.section}>
            <View style={styles.chipRow}>
              {PERKS.map(perk => (
                <TagChip
                  key={perk}
                  label={perk}
                  selected={filters.perks.includes(perk)}
                  onPress={() => toggleChip('perks', perk)}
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
            <View style={styles.switchRow}>
              <View style={styles.switchInfo}>
                <Text style={styles.switchLabel}>Escrow Protected Only</Text>
                <Text style={styles.switchSub}>
                  Only show jobs with payment guaranteed via Castly Escrow
                </Text>
              </View>
              <CustomSwitch
                value={filters.escrowOnly}
                onValueChange={(val: any) =>
                  setFilters(prev => ({ ...prev, escrowOnly: val }))
                }
              />
            </View>
            <View style={styles.divider} />
            <View style={styles.switchRow}>
              <View style={styles.switchInfo}>
                <Text style={styles.switchLabel}>Verified Brands Only</Text>
                <Text style={styles.switchSub}>
                  Filter to Castly-verified brand accounts
                </Text>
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
