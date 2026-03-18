import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { correctSize } from '../../utils';
import { colors } from '../../utils/colors';
import FastImage from 'react-native-fast-image';
import { images } from '../../assets/images';
import BlueTick from '../../assets/svg/Profile/BlueTick';
import { Fonts } from '../../assets/fonts';
import StartIcon from '../../assets/svg/Profile/StartIcon';
import MapPin from '../../assets/svg/common/MapPin';
import InstagramIcon from '../../assets/svg/socialIcons/InstagramIcon';
import Badge from '../common/Badge';
import InfoSquareCard from './InfoSquareCard';
import CameraIcon from '../../assets/svg/common/CameraIcon';
const UserInfo = () => {
  return (
    <View >
      <View style={styles.profileImageContainer}>
        <FastImage
          source={images.dummyPic}
          resizeMode={FastImage.resizeMode.contain}
          style={styles.profileImage}
        />

        <View style={styles.camera}>
            <CameraIcon width={11} height={11} color={colors.darkgray_1}/>
        </View>
      </View>
      <View style={styles.nameRow}>
        <Text style={styles.name}>Sarah Al-Mansouri</Text>
        <BlueTick />
      </View>

      <Text style={styles.talent}>Fashion Model · @sarah.model</Text>

      <View style={styles.ratingRow}>
        <View style={styles.ratingStars}>
          <StartIcon color={colors.primary} />
          <StartIcon color={colors.primary} />
          <StartIcon color={colors.primary} />
          <StartIcon color={colors.primary} />
          <StartIcon />
        </View>
        <Text style={styles.rating}>4.9</Text>
        <Text style={styles.reviews}>(87 reviews)</Text>
      </View>

      <View style={styles.personalRow}>
        <View style={styles.socialRow}>
          <MapPin />
          <Text style={styles.socailText}>Dubai, UAE</Text>
        </View>
        <View style={styles.socialRow}>
          <InstagramIcon />
          <Text style={styles.socailText}>followers</Text>
        </View>
      </View>

      <View style={styles.badgeRow}>
        <Badge
          title="Editorial"
          containerStyle={styles.badge}
          textStyle={styles.badgeText}
        />
        <Badge
          title="Sportswear"
          containerStyle={styles.badge}
          textStyle={styles.badgeText}
        />
        <Badge
          title="Modest Fashion"
          containerStyle={styles.badge}
          textStyle={styles.badgeText}
        />
        <Badge
          title="Commercial"
          containerStyle={styles.badge}
          textStyle={styles.badgeText}
        />
        <Badge
          title="Runway"
          containerStyle={styles.badge}
          textStyle={styles.badgeText}
        />
      </View>

      <View style={styles.infoRow}>
         <InfoSquareCard
          icon="🎬"
          value="23"
          label="Jobs Done"
          bgColor={colors.lightBlue_2}
        />
         <InfoSquareCard
          icon="⭐"
          value="4.9"
          label="Avg Rating"
          bgColor={colors.yellow_4}
        />
          <InfoSquareCard
          icon="💰"
          value="AED NaNK"
          label="Total Earned"
          bgColor={colors.green_1}
        />
      </View>
    </View>
  );
};

export default UserInfo;
const styles = StyleSheet.create({
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(8),
      marginBottom:correctSize(5)
  },
  ratingStars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(3.5),
  },
  rating: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray,
  },
  reviews: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  profileImageContainer: {
    width: correctSize(80),
    height: correctSize(80),
    borderRadius: 16,
    borderWidth: 3.4,
    borderColor: colors.white,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.1,
    shadowRadius: 15,

    elevation: 6,
    marginTop: correctSize(-40),
    marginBottom:correctSize(15.8),
    position:"relative"
  },
  profileImage: {
    flex: 1,
    borderRadius:16
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(8),
    marginBottom:correctSize(5)
},
name: {
    fontFamily: Fonts.InriaSerif_Bold,
    fontSize: 20,
    color: colors.darkgray_1,
},
talent: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_4,
    marginBottom:correctSize(5)
},
socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(4),
    marginBottom:correctSize(5)
  },
  socailText: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_4,
  },
  personalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(9),
  },
  badge: {
    backgroundColor: colors.white_1,
  },
  badgeText: {
    color: colors.darkgray,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: correctSize(6),
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: correctSize(8),
    marginVertical:correctSize(16)
  },
  camera:{
    width:correctSize(24),
    height:correctSize(24),
    borderRadius:100,
    borderWidth:1,
    borderColor:colors.white,
    backgroundColor:colors.primary,
    alignItems:"center",
    justifyContent:"center",
    position:"absolute",
    bottom:correctSize(-12),
    right:correctSize(-12)
  }
});
