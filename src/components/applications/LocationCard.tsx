import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import BuildingIcon from '../../assets/svg/applications/BuildingIcon';
import { correctSize } from '../../utils';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import CustomButton from '../comman/CustomButton';
import MapIcon from '../../assets/svg/applications/MapIcon';

interface LocationCardProps {
  location?: string;
  locationDetail?: string;
  onPress?: () => void;
}

const LocationCard = ({
  location,
  locationDetail,
  onPress,
}: LocationCardProps) => {
  return (
    <View>
      <View>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <BuildingIcon color={colors.darkgray} width={12} height={16} />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.location}>{location}</Text>
            <Text style={styles.locationDetail}>{locationDetail}</Text>
          </View>
        </View>
        <CustomButton
          title="View on Map"
          icon={<MapIcon />}
          onPress={onPress}
          style={styles.mapButton}
          textStyle={styles.mapButtonText}
        />
      </View>
    </View>
  );
};

export default LocationCard;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
  },
  iconContainer: {
    width: correctSize(40),
    height: correctSize(40),
    borderRadius: 8,
    backgroundColor: colors.white_1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: correctSize(12),
  },
  location: {
    fontSize: 14,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
    marginBottom: correctSize(5),
  },
  locationDetail: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_1,
  },
  mapButton: {
    backgroundColor: colors.lightBlue_5,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.gray,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row', // icon + text
    paddingVertical: correctSize(14),
    paddingHorizontal: 16,
    marginBottom: correctSize(16),
    marginTop: correctSize(12),
  },
  mapButtonText: {
    fontFamily: Fonts.Inter_SemiBold,
    fontSize: 14,
    color: colors.black,
    textTransform: 'capitalize',
    textAlign: 'center',
  },
});
