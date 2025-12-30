import { StyleSheet } from "react-native";
import { colors } from "../../utils/colors";

export const styles = StyleSheet.create({
  body: {
    paddingHorizontal: 24
  },
  logoHeaderContainer: {
    marginTop: 20
  },
  lineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginVertical: 24,
  },
  line: {
    height: 1,
    borderWidth: 1,
    borderColor: colors.gray,
    flex: 1
  },
  signUpContainer: {
    paddingTop: 21,
    borderTopWidth: 1,
    borderColor: colors.gray
  },
  numberContainer:{
    flexDirection:'row'
  },
  numberFormat:{
    height:56,
    alignItems:'center',
    justifyContent:'center',
    paddingHorizontal:20,
    borderWidth:2,
    borderColor: colors.gray,
    borderRadius:12,
    marginEnd:10
  }
})