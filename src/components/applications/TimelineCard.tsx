import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import CheckIcon from '../../assets/svg/applications/CheckIcon';
import { Fonts } from '../../assets/fonts';
import { colors } from '../../utils/colors';
import { correctSize } from '../../utils';

interface TimelineCardProps {
  title?: string;
  description?: string;
  time?: string;
  isShortlisted?: boolean;
  icon?: React.ReactNode;
  id?: number;
}

const TimelineCard = ({
  id,
  title,
  description,
  time,
  icon,
  isShortlisted = false,
}: TimelineCardProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.leftContainer}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: isShortlisted ? colors.gray_1 : colors.gray },
          ]}
        >
          {icon}
        </View>
        {id != 3 && (
          <View
            style={[
              styles.line,
              {
                backgroundColor: isShortlisted
                  ? colors.lightBlue_10
                  : colors.gray,
              },
            ]}
          />
        )}
      </View>

      <View style={styles.details}>
        <Text style={styles.mainHeading}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        <Text style={[styles.description, styles.time]}>{time}</Text>
      </View>
    </View>
  );
};

export default TimelineCard;

const styles = StyleSheet.create({
  mainHeading: {
    fontSize: 14,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
    marginBottom: correctSize(5),
  },
  description: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_1,
    lineHeight: 16,
  },
  time: {
    color: colors.gray_4,
    marginTop: correctSize(14),
  },
  container: {
    flexDirection: 'row',
    marginTop: correctSize(16),
  },
  details: {
    width: '80%',
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: {
    width: 2,
    flexGrow: 1,
    marginTop: correctSize(8),
  },
  leftContainer: {
    alignItems: 'center',
    marginRight: correctSize(16),
  },
});
