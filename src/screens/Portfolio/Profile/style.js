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
        // shadowColor: colors.black,
        // shadowOffset: {
        //     width: 0,
        //     height: 2,
        // },
        // shadowOpacity: 0.25,
        // shadowRadius: 3.84,
        // elevation: 5,
    },
    dateContainer:{
      flexDirection:'row'
    }
})
