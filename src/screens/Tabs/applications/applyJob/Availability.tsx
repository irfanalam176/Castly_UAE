import { View, Text, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { Fonts } from '../../../../assets/fonts';
import { colors } from '../../../../utils/colors';
import { correctSize } from '../../../../utils';
import InfoIcon from '../../../../assets/svg/common/InfoIcon';
import AvailabilityCard from '../../../../components/applications/applyJob/AvailabilityCard';
import MapPin from '../../../../assets/svg/common/MapPin';

const Availability = () => {
  const days = [
    {
      id: 1,
      day: 'Day 1 — Dec 18',
      time: '08:00 AM – 06:00 PM · 10h',
      badge: 'Fitting & Test Shots',
    },
    {
      id: 2,
      day: 'Day 2 — Dec 19',
      time: '09:00 AM – 05:00 PM · 8h',
      badge: 'Main Shoot',
    },
    {
      id: 3,
      day: 'Day 3 — Dec 20',
      time: '10:00 AM – 04:00 PM · 6h',
      badge: 'Wrap Up',
    },
  ];

  const [selectedDays, setSelectedDays] = useState<number[]>([]);

  const toggleDay = (id: number) => {
    setSelectedDays(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const allSelected = selectedDays.length === days.length;

  return (
    <View>
      <Text style={styles.title}>Confirm Availability</Text>
      <Text style={styles.subHeading}>
        Confirm you are available for all shoot days.
      </Text>

      <View style={styles.infoCard}>
        <InfoIcon />
        <Text style={styles.infoText}>
          This job requires availability for{' '}
          <Text style={styles.boldText}>all 3</Text> days. Please confirm you are
          free for each day below.
        </Text>
      </View>

      <View style={{ marginTop: correctSize(16) }}>
        {days.map(item => (
          <AvailabilityCard
            key={item.id}
            checked={selectedDays.includes(item.id)}
            onPress={() => toggleDay(item.id)}
            day={item.day}
            time={item.time}
            badge={item.badge}
          />
        ))}
      </View>

      <View style={styles.locationCard}>
        <Text style={styles.locationTitle}>Location</Text>
        <View style={styles.locationRow}>
            <MapPin color={colors.red}/>
        <Text style={styles.location}>Dubai Mall Fashion Studio, Level 2</Text>
        </View>
      </View>
    </View>
  );
};

export default Availability;

const styles = StyleSheet.create({
  title: {
    fontFamily: Fonts.InriaSerif_Bold,
    fontSize: 20,
    color: colors.darkgray_1,
  },
  subHeading: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    marginBottom: correctSize(16),
  },
  infoCard: {
    flexDirection: 'row',
    gap: correctSize(8),
    backgroundColor: colors.lightBlue_7,
    borderWidth: 1,
    borderColor: colors.lightBlue_6,
    borderRadius: 14,
    padding: correctSize(12),
  },
  infoText: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.blue_8,
    flex: 1,
    lineHeight: correctSize(20),
  },
  boldText: {
    fontFamily: Fonts.Inter_Bold,
  },
  locationCard:{
    padding:correctSize(16.7),
    backgroundColor:colors.white,
    borderWidth:1,
    borderColor:colors.white_1,
    borderRadius:14
  },
  locationTitle:{
    fontSize:11,
    fontFamily:Fonts.Inter_SemiBold,
    color:colors.darkgray
  },
  location:{
    fontSize:13,
    fontFamily:Fonts.Inter_Regular,
    color:colors.gray_4
  },
  locationRow:{
    marginTop:correctSize(5),
    flexDirection:"row",
    alignItems:"center",
    gap:correctSize(10)
  }
});