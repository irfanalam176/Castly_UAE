import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import ScreenWrapper from '../../../components/layout/ScreenWrapper';
import { correctSize } from '../../../utils';
import { Fonts } from '../../../assets/fonts';
import { colors } from '../../../utils/colors';
import MyJobFilters from '../../../components/myJobs/MyJobFilters';
import MyJobCard from '../../../components/myJobs/MyJobCard';

type FilterLabel = 'All' | 'Applied' | '★ Shortlisted' | 'Booked' | 'Done' | 'Passed';

// Map filter label → card status prop
const filterToStatus: Record<FilterLabel, string> = {
  All: 'Applied',
  Applied: 'Applied',
  '★ Shortlisted': 'Shortlisted',
  Booked: 'Booked',
  Done: 'Done',
  Passed: 'Passed',
};

// Demo data — each card has its own status
const jobCards = [
  { id: '1', status: 'Shortlisted' },
  { id: '2', status: 'Booked' },
  { id: '3', status: 'Applied' },
  { id: '4', status: 'Done' },
  { id: '5', status: 'Passed' },
  { id: '6', status: 'Applied' },
];

const filters: FilterLabel[] = ['All', 'Applied', '★ Shortlisted', 'Booked', 'Done', 'Passed'];

const MyJobs = () => {
  const [selectedFilter, setSelectedFilter] = useState<FilterLabel>('All');

  const filteredCards =
    selectedFilter === 'All'
      ? jobCards
      : jobCards.filter((c) => c.status === filterToStatus[selectedFilter]);

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={styles.title}>My Jobs</Text>
        <Text style={styles.totalApplications}>6 applications total</Text>

        <ScrollView
          contentContainerStyle={styles.filters}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {filters.map((label) => (
            <MyJobFilters
              key={label}
              label={label}
              count={
                label === 'All'
                  ? String(jobCards.length)
                  : String(
                      jobCards.filter((c) => c.status === filterToStatus[label]).length,
                    )
              }
              selected={selectedFilter === label}
              onPress={() => setSelectedFilter(label)}
            />
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {filteredCards.length === 0 ? (
          <Text style={styles.emptyText}>No jobs found for this filter.</Text>
        ) : (
          filteredCards.map((card) => (
            <View key={card.id} style={styles.cardWrapper}>
              <MyJobCard status={card.status as any} />
            </View>
          ))
        )}
      </ScrollView>
    </ScreenWrapper>
  );
};

export default MyJobs;

const styles = StyleSheet.create({
  container: {
    padding: correctSize(16),
    backgroundColor: colors.lightBlue_5,
    flexGrow: 1,
  },
  header: {
    padding: correctSize(16),
  },
  title: {
    fontSize: 20,
    fontFamily: Fonts.InriaSerif_Bold,
    color: colors.darkgray_1,
    lineHeight: correctSize(30),
  },
  totalApplications: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  filters: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(6),
    marginTop: correctSize(12),
  },
  cardWrapper: {
    marginBottom: correctSize(12),
  },
  emptyText: {
    textAlign: 'center',
    marginTop: correctSize(40),
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
});