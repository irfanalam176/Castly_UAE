/**
 * WelcomeScreen
 */
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Dimensions,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  StatusBar,
  Linking,
} from 'react-native';
import ScreenWrapper from '../components/layout/ScreenWrapper';
import { images } from '../assets/images';
import RightArrowIcon from '../assets/svg/common/RightArrowIcon';
import { Fonts } from '../assets/fonts';
import { colors } from '../utils/colors';
import { correctSize } from '../utils';
import { stackRoutes } from '../navigation/screenIds';
import { useNavigation } from '@react-navigation/native';
import { SlideUpFade } from '../components/Animation';
import { useDispatch } from 'react-redux';
import { resetOnboarding } from '../redux/reducers/onboardingSlice';
import FastImage from 'react-native-fast-image';
import AppText from '../components/common/AppText';

const { height: SCREEN_HEIGHT, width: SCREEN_WIDTH } = Dimensions.get('window');

const STAGGER = 150;

export default function WelcomeScreen() {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  function goToOnoboardint() {

    dispatch(resetOnboarding());
    navigation.navigate(stackRoutes.SignUp)
  }

  function openTerms(){
    Linking.openURL('https://castly.co/terms')
  }

  function openPrivacyPolicy(){
    Linking.openURL('https://castly.co/privacy')
  }

  return (
    <View style={styles.mainContainer}>
       <StatusBar
              backgroundColor={colors.white}
              barStyle='light-content'
              translucent={true}
            />
      <ImageBackground
        source={images.welcomeBg}
        style={styles.bg}
        imageStyle={styles.bgImage}
        resizeMode="cover"
      >
        <TouchableOpacity onPress={() => navigation.navigate(stackRoutes.TabNavigator)} style={styles.skipBtn} hitSlop={10}>
              <AppText style={styles.skip}>Skip</AppText>
            </TouchableOpacity>
        <ScrollView
          contentContainerStyle={[styles.scroll]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
            
          </View> */}
          <View style={styles.heroSpacer} /> 

        <SlideUpFade delay={STAGGER * 1}>
            <FastImage source={images.logoWhite} resizeMode={FastImage.resizeMode.contain} style={styles.logo}/>
          </SlideUpFade>

          {/* 1 — Headline */}
          <SlideUpFade delay={STAGGER * 2}>
            <AppText style={styles.headline}>
              Your next shoot {'\n'}
              <AppText style={styles.headlineAccent}>starts here.</AppText>
            </AppText>
          </SlideUpFade>
     

          {/* 2 — Body */}
          <SlideUpFade delay={STAGGER * 3}>
            <AppText style={styles.body}>
              Join 12,000+ verified talent across the UAE & GCC booking premium
              brand campaigns.
            </AppText>
          </SlideUpFade>

          {/* 3 — CTA Button */}
          <SlideUpFade delay={STAGGER * 4}>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.cta}
              onPress={() => goToOnoboardint()}
            >
              <View style={styles.ctaTextWrap}>
                <AppText style={styles.ctaTitle}>Create a Talent Account</AppText>
                <AppText style={styles.ctaSub}>Join as talent, get booked</AppText>
              </View>
              <View style={styles.ctaIconPlaceholder}>
                <RightArrowIcon />
              </View>
            </TouchableOpacity>
          </SlideUpFade>

          {/* 4 — Sign In Row */}
          <SlideUpFade delay={STAGGER * 5}>
            <View style={styles.signInRow}>
              <AppText style={styles.signInPrompt}>Already have an account? </AppText>
              <Pressable
                style={({ pressed }) => [pressed && { opacity: 0.7 }]}
                hitSlop={10}
                onPress={() => navigation.navigate(stackRoutes.Login)}
              >
                <AppText style={styles.signInLink}>Sign In</AppText>
              </Pressable>
            </View>
          </SlideUpFade>

          {/* 5 — Legal */}
          <SlideUpFade delay={STAGGER * 6}>
            <AppText style={styles.legal}>
              By continuing, you agree to Castly's{' '}
              <AppText style={styles.terms} onPress={openTerms}>Terms of Service </AppText > and{' '}
              <AppText style={styles.terms} onPress={openPrivacyPolicy}>Privacy Policy</AppText>
            </AppText>
          </SlideUpFade>

        </ScrollView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer:{
    flex:1,
    backgroundColor:colors.darkgray_1
  },
  bg: {
    flex: 1,
    padding: correctSize(24),
  },
  bgImage: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    resizeMode: 'cover',
    top: 0,
    left: 0,
  },
  heroSpacer: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
  },
  logo:{
    width:correctSize(145),
    height:correctSize(33),
    marginBottom:correctSize(28)
  },
  headline: {
    fontFamily: Fonts.InriaSerif_Bold,
    color: colors.white,
    fontSize: 30,
  },
  headlineAccent: {
    color: colors.primary,
  },
  body: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    lineHeight: correctSize(22.75),
    marginTop: correctSize(8),
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.primary,
    padding: correctSize(20),
    borderRadius: 16,
    marginTop: correctSize(66.28),
    marginBottom: correctSize(40.44),
  },
  ctaTextWrap: {
    flex: 1,
  },
  ctaTitle: {
    fontFamily: Fonts.Inter_Black,
    fontSize: 15,
    color: colors.darkgray_1,
    lineHeight: correctSize(22),
  },
  ctaSub: {
    color: 'rgba(0, 0, 0, 0.50)',
    fontFamily: Fonts.Inter_Medium,
  },
  ctaIconPlaceholder: {
    width: correctSize(36),
    height: correctSize(36),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: colors.darkgray_1,
  },
  signInRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom:correctSize(20)
  },
  signInPrompt: {
    fontSize: 14,
    color: colors.gray_3,
    fontFamily: Fonts.Inter_Medium,
    textAlign: 'center',
  },
  signInLink: {
    color: colors.primary,
  },
  legal: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_1,
    textAlign: 'center',
  },
  terms: {
    color: colors.gray_4,
  },
  skipBtn: {
  alignSelf: 'flex-end',
  zIndex: 10,
  paddingTop: correctSize(40),
  paddingRight:correctSize(20)
},
  skip:{
    color:colors.primary,
    fontFamily:Fonts.Inter_Medium,
    fontSize:18
  }
});