import { StyleSheet } from "react-native";
import { colors } from "../../../utils/colors";

export const styles = StyleSheet.create({
  body: {
    paddingHorizontal: 24
  },
  logoHeaderContainer: {
    marginTop: 20
  },
  bottomContainer: {
    backgroundColor: colors.lightBlue_1
  },
  requiredPhotoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 24
  },
  uploadPhotoContainer: {
    padding: 22,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.gray
  },
  headerContainer: {
    marginBottom: 16,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  uploadContainer: {
    backgroundColor: colors.lightBlue_5,
    borderWidth: 2,
    borderStyle: 'dotted',
    borderColor: colors.gray_5,
    borderRadius: 12,
    padding: 26,
  },
  uploadBtnContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  uploadIconContainer: {
    height: 56,
    width: 56,
    backgroundColor: colors.white,
    borderWidth: 2,
    borderRadius: 50,
    borderColor: colors.gray,
    marginBottom: 13,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center'
  },
  guidelinesContainer: {
    padding: 22,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.gray,
    marginVertical: 24
  },
  guideLineHeader: {
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  guideLines: {
    flexDirection: 'row',
    marginTop: 12,
    alignItems: 'center',
  },
  iconContainer: {
    height: 40,
    width: 40,
    borderRadius: 50,
    backgroundColor: colors.green_1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  headerIconContainer: {
    flexDirection: 'row'
  },
  headerIcon: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center'
  },
  headerText: {
    marginStart: 12
  },
  astericContainer: {
    height: 24,
    width: 24,
    backgroundColor: colors.red,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center'
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  progressBarBackground: {
    height: 6,
    width: '100%',
    backgroundColor: colors.gray,
    borderRadius: 10,
    overflow: 'hidden',
  },

  progressBarFill: {
    height: '100%',
    backgroundColor: colors.green,
    borderRadius: 10,
  },
  progress: {
    marginBottom: 12
  },
  selectedMediaContainer: {
    marginVertical: 10
  },
  mediaInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.gray,
    padding: 8,
    borderRadius: 8,
    marginBottom: 10,
  },
  iconContainer:{
    width:'10%',
    alignItems:'center',
    justifyContent:'center',
  }
})