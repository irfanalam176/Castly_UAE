import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import ActionSheet, { ActionSheetRef } from 'react-native-actions-sheet';
import { correctSize } from '../../../utils';
import { colors } from '../../../utils/colors';
import { Fonts } from '../../../assets/fonts';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import CrossIcon from '../../vectorIcons/CrossIcon';
import CustomButton from '../../common/CustomButton';
import AddSocialMediaCard from './AddSocialMediaCard';

import InstagramIcon from '../../../assets/svg/socialIcons/InstagramIcon';
import TikTokIcon from '../../../assets/svg/socialIcons/TikTokIcon';
import PinterestIcon from '../../../assets/svg/socialIcons/PinterestIcon';
import TwitterIcon from '../../../assets/svg/socialIcons/TwitterIcon';
import RedditIcon from '../../../assets/svg/socialIcons/RedditIcon';
import { SlideLeftFade } from '../../Animation';
import ShieldIcon from '../../../assets/svg/common/ShieldIcon';

interface Props {
  actionSheetRef: React.RefObject<ActionSheetRef | null>;
}

const ICON_SIZE = { width: 18, height: 18 };
const STAGGER = 150;

const AddAccountActionSheet = ({ actionSheetRef }: Props) => {
  return (
    <ActionSheet
      ref={actionSheetRef}
      containerStyle={styles.actionSheet}
      keyboardHandlerEnabled={false}
      gestureEnabled={false}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Social Media</Text>
          <Text style={styles.smText}>
            Connect your accounts to boost visibility
          </Text>
        </View>
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => actionSheetRef.current?.hide()}
        >
          <CrossIcon fillColor={colors.gray_4} />
        </TouchableOpacity>
      </View>

      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        bottomOffset={20}
      >
        <View style={styles.body}>
          <SlideLeftFade delay={STAGGER * 1}>
            <AddSocialMediaCard
              platform="instagram"
              icon={<InstagramIcon {...ICON_SIZE} color={colors.white} />}
              handle="instagram"
              connected={true}
              followers={10}
              verified={true}
            />
          </SlideLeftFade>
          <SlideLeftFade delay={STAGGER * 2}>
            <AddSocialMediaCard
              platform="tiktok"
              icon={<TikTokIcon {...ICON_SIZE} color={colors.white} />}
              handle="tiktok"
            />
          </SlideLeftFade>
          <SlideLeftFade delay={STAGGER * 3}>
            <AddSocialMediaCard
              platform="pinterest"
              icon={<PinterestIcon {...ICON_SIZE} color={colors.white} />}
              handle="pinterest"
            />
          </SlideLeftFade>
          <SlideLeftFade delay={STAGGER * 4}>
            <AddSocialMediaCard
              platform="twitter"
              icon={<TwitterIcon {...ICON_SIZE} color={colors.white} />}
              handle="X (Twitter)"
            />
          </SlideLeftFade>
          <SlideLeftFade delay={STAGGER * 5}>
            <AddSocialMediaCard
              platform="reddit"
              icon={<RedditIcon {...ICON_SIZE} color={colors.white} />}
              handle="reddit"
            />
          </SlideLeftFade>

          <SlideLeftFade delay={STAGGER * 6}>
            <View style={styles.infoBanner}>
              <View style={styles.titleRow}>
                <ShieldIcon width={14} height={14} />
                <Text style={styles.infoTitle}>Why connect social media?</Text>
              </View>
              <Text style={styles.points}>
                · Brands can verify your reach and audience
              </Text>
              <Text style={styles.points}>
                · Get matched to influencer-based campaigns
              </Text>
              <Text style={styles.points}>
                · Higher profile visibility in search
              </Text>
            </View>
          </SlideLeftFade>
        </View>
      </KeyboardAwareScrollView>

      {/* Fixed button — absolutely positioned at bottom, outside scroll */}
      <View style={styles.footer}>
        <CustomButton
          style={[styles.saveBtn, styles.footerBtn]}
          textStyle={[styles.saveBtnText, styles.footerBtnText]}
          title="Save Changes"
        />
      </View>
    </ActionSheet>
  );
};

export default AddAccountActionSheet;

const styles = StyleSheet.create({
  actionSheet: {
    height: correctSize(700),
  },
  body: {
    paddingHorizontal: correctSize(20),
    paddingBottom: correctSize(120), 
    paddingTop: correctSize(20),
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
  iconContainer: {
    width: correctSize(36),
    height: correctSize(36),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 99,
    backgroundColor: colors.white_1,
  },
  footer: {
    position: 'absolute',   // key: lifts it out of flow
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: correctSize(20),
    paddingTop: correctSize(12),
    paddingBottom: correctSize(60),
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.white_1,
  },
  footerBtn: {
    paddingVertical: correctSize(16),
    borderRadius: 16,
  },
  saveBtnText: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Bold,
    color: colors.primary,
  },
  footerBtnText: {
    fontSize: 15,
  },
  title: {
    fontSize: 16,
    fontFamily: Fonts.InriaSerif_Bold,
    color: colors.darkgray_1,
    lineHeight: correctSize(24),
  },
  smText: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  saveBtn: {
    paddingHorizontal: correctSize(16),
    paddingVertical: correctSize(7),
    backgroundColor: colors.darkgray_1,
    borderRadius: 99,
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(5),
  },
  infoBanner: {
    backgroundColor: colors.lightBlue_7,
    borderWidth: 1,
    borderColor: colors.lightBlue_6,
    borderRadius: 14,
    padding: correctSize(12.5),
    marginBottom: correctSize(20),
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(5),
    marginBottom: correctSize(5),
  },
  infoTitle: {
    fontSize: 12,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.blue_8,
  },
  points: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkgray,
    lineHeight: correctSize(18),
  },
});