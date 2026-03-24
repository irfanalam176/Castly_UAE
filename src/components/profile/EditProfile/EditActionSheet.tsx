import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  ScrollView,
} from 'react-native';
import ActionSheet, { ActionSheetRef } from 'react-native-actions-sheet';
import BackIcon from '../../../assets/svg/Home/BackIcon';
import SaveIcon from '../../../assets/svg/common/SaveIcon';
import { correctSize } from '../../../utils';
import { colors } from '../../../utils/colors';
import { Fonts } from '../../../assets/fonts';
import EditBanner from './EditBanner';
import EditProfileImage from './EditProfileImage';
import EditBasicInfo from './EditBasicInfo';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import EditSpeciality from './EditSpeciality';
import EditMeasurments from './EditMeasurments';
import EditSocailMedia from './EditSocailMedia';
import CustomButton from '../../common/CustomButton';
import { SlideLeftFade } from '../../Animation';
interface Props {
  actionSheetRef: React.RefObject<ActionSheetRef | null>;
}

const EditActionSheet = ({ actionSheetRef }: Props) => {
  const STAGGER = 150;
  return (
    <ActionSheet
      ref={actionSheetRef}
      gestureEnabled
      containerStyle={styles.actionSheet}
      keyboardHandlerEnabled={false}
    >
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => actionSheetRef.current?.hide()}
        >
          <BackIcon width={16} height={16} color={colors.darkgray_1} />
        </TouchableOpacity>
        <Text style={styles.title}>Edit Profile</Text>
        <TouchableOpacity style={styles.saveBtn}>
          <SaveIcon />
          <Text style={styles.saveBtnText}>Save</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        bottomOffset={20}
      >
        <EditBanner />
        <View style={styles.body}>
          <EditProfileImage />
          <SlideLeftFade delay={STAGGER * 1}>
            <EditBasicInfo />
          </SlideLeftFade>
          <SlideLeftFade delay={STAGGER * 2}>
            <EditSpeciality />
          </SlideLeftFade>
          <SlideLeftFade delay={STAGGER * 3}>
            <EditMeasurments />
          </SlideLeftFade>
          <SlideLeftFade delay={STAGGER * 4}>
            <EditSocailMedia />
          </SlideLeftFade>
          <SlideLeftFade delay={STAGGER * 5}>
            <CustomButton
              style={[styles.saveBtn, styles.footerBtn]}
              textStyle={[styles.saveBtnText, styles.footerBtnText]}
              title=" Save Changes"
              icon={<SaveIcon width={16} height={16} />}
            />
          </SlideLeftFade>
        </View>
      </KeyboardAwareScrollView>
    </ActionSheet>
  );
};

export default EditActionSheet;

const styles = StyleSheet.create({
  actionSheet: {
    height: correctSize(700),
  },
  body: {
    paddingHorizontal: correctSize(20),
    paddingBottom: correctSize(100),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: correctSize(20),
    paddingVertical: correctSize(18),
  },
  iconContainer: {
    width: correctSize(36),
    height: correctSize(36),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 99,
    backgroundColor: colors.white_1,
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
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
});
