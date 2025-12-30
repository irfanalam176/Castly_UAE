import { StyleSheet } from "react-native";
import { colors } from "../../utils/colors";

export const styles = StyleSheet.create({
  body:{
    paddingHorizontal:24
  },
    logoHeaderContainer:{
        marginTop:20
    },
    lineContainer:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    marginHorizontal:20,
    marginTop:17,
    marginBottom:16
  },
  line:{
    height:1,
    borderWidth:1,
    borderColor: colors.gray,
    flex:1
  },
  signUpContainer:{
    backgroundColor: colors.lightBlue_1
  }
})