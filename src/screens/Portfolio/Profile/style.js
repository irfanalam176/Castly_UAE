import { StyleSheet } from "react-native";
import { colors } from "../../../utils/colors";

export const styles = StyleSheet.create({
  body:{
    paddingHorizontal:24
  },
  genderContainer:{
    flexDirection:'row'
  },
  IconContainer:{
    flex:1,
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    paddingHorizontal:20,
    paddingVertical:16,
    borderWidth:2,
    borderColor: colors.gray,
    borderRadius:12
  },
    logoHeaderContainer:{
        marginTop:20
    },
  bottomContainer:{
    backgroundColor: colors.lightBlue_1
  }
})