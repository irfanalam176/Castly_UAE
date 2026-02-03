import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import Icons from '../vectorIcons/Icons';
import CustomButton from '../comman/CustomButton';
import HelpDotted from '../vectorIcons/HelpDotted';
import { correctSize } from '../../utils';

const Banner = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <HelpDotted />
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>AI Powered</Text>
        </View>
      </View>
      <Text style={styles.title}>5 Perfect Matches for You!</Text>
      <Text style={styles.descripton}>
        Based on your profile, skills, and preferences
      </Text>

      <View style={styles.circleRight} />
      <View style={styles.circleLeft} />

      <View style={styles.buttonContainer}>
         <CustomButton
        title="View Matches"
        style={styles.button}
        textStyle={styles.buttonText}
      />
      </View>
    </View>
  );
};

export default Banner;

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.darkgray_1,
    borderRadius: 16,
    padding: correctSize(20),
    position: 'relative',
    overflow:"hidden"
  },
  circleRight: {
    position: 'absolute',
    width: 128,
    height: 128,
    borderRadius: 200,
    backgroundColor: colors.white_3,
    top: -32,
    right: -32,
    zIndex:0
  },
  circleLeft: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 200,
    backgroundColor: colors.white_3,
    bottom: -32,
    left: -32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontFamily: Fonts.InriaSerif_Bold,
    fontSize: 18,
    color: colors.primary,
    marginTop:correctSize(12),
    marginBottom:correctSize(4)
  },
  descripton: {
    fontFamily: Fonts.Inter_Regular,
    fontSize: 14,
    color: colors.primary_1,
    marginBottom: correctSize(21),
  },
  iconContainer: {
    backgroundColor: colors.white_3,
    padding: correctSize(11),
    borderRadius: 12,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    borderRadius: 50,
    backgroundColor: colors.white_3,
    padding: correctSize(13),
    position:"relative",
    zIndex:99
  },
  badgeText: {
    fontFamily: Fonts.Inter_SemiBold,
    fontSize: 12,
    color: colors.white,
  },
  buttonContainer: {
    flexDirection: 'row',
  },
   button: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.black,
    textAlign: 'center',
  },
});
