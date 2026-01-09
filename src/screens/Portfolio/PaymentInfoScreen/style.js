import { StyleSheet } from "react-native";
import { colors } from "../../../utils/colors";

export const styles = StyleSheet.create({
  body: {
    paddingHorizontal: 24
  },
  logoHeaderContainer: {
    marginTop: 20
  },
  dropdown: {
    height: 56,
    borderColor: colors.gray,
    borderWidth: 1,
    borderRadius: 12,
    paddingRight: 20,
    paddingLeft: 12,
    paddingVertical: 12,
    backgroundColor: colors.white,
    marginBottom:24
    // shadowColor: colors.black,
    // shadowOffset: {
    //     width: 0,
    //     height: 2,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    // elevation: 5,
  },
  termContainer:{
    flexDirection:'row',
    marginBottom:10
  },
  rightContainer:{
    width:'95%'
  },
  leftContainer:{width:'5%',}
})