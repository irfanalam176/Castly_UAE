import { Dimensions, StyleSheet } from "react-native";
import { colors } from "../../../utils/colors";
const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
     body:{
    paddingHorizontal:24
  },
  logoHeaderContainer:{
        marginTop:20
    },
    mediaInfoContainer:{
      flexDirection:'row',
      justifyContent:'space-between',
      padding:22,
      borderWidth:1,
      borderColor:colors.gray,
      borderRadius:12
    },
    uploadContainer:{
    backgroundColor: colors.white,
    borderWidth:2,
    borderStyle:'dotted',
    borderColor: colors.blue_4,
    borderRadius:12,
    paddingVertical:6,
    marginBottom:24
  },
  uploadBtnContainer:{
    flexDirection:'row',
    justifyContent:'space-between',
    marginVertical:24
  },
  uploadIconContainer:{
    height:56,
    width:56,
    backgroundColor: colors.gray_3rgb,
    borderWidth:2,
    borderRadius:50,
    borderColor: colors.gray,
    marginBottom:13,
    alignItems:'center',
    justifyContent:'center',
    alignSelf:'center'
  },
  buttonContainer:{
    flexDirection:'row',
    justifyContent:'space-between'
  },
  photoIcon:{
    paddingHorizontal:12,
    paddingVertical:10,
    backgroundColor: colors.lightBlue_3,
    borderRadius:12,
    marginEnd:12
  },
  photoContainer:{
    flexDirection:'row'
  },
  countContainer:{
    flexDirection:'row'
  },
  mediaItem: {
    width: width / 3 - 20,
    height: width / 3 - 20,
    marginRight: 10,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mediaImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  videoContainer: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.black,
    justifyContent: 'center',
    alignItems: 'center',
  },

})