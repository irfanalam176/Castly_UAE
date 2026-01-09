import { StyleSheet } from "react-native";
import { colors } from "../../../utils/colors";

export const styles = StyleSheet.create({
  body:{
    paddingHorizontal:24
  },
  selectedSkillContainer:{
    padding:18,
    borderWidth:1,
    borderColor: colors.lightBlue_3,
    borderRadius:12,
    flexDirection:'row',
    justifyContent:'space-between',
  },
  headingContainer:{
    flexDirection:'row',
    marginBottom:16,
    alignItems:'center',
  },
  headerIconWrapper:{
    width:40,
    height:40,
    backgroundColor: colors.gray_3rgb,
    alignItems:'center',
    justifyContent:'center',
    borderRadius:12
  },
  subItemRow: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 12, 
  marginBottom: 32,
},
  subItem:{
    paddingHorizontal:22,
    paddingVertical:18,
    borderWidth:1,
    borderColor: colors.gray,
    borderRadius:50,
    flexDirection:'row',
    alignItems:'center'
  },
    logoHeaderContainer:{
        marginTop:20
    },
  bottomContainer:{
    backgroundColor: colors.lightBlue_1
  },
  guideLines:{
    marginTop:12,
  },
  skillsIcon:{
    height: 40,
    width:40,
    backgroundColor: colors.lightBlue_3,
    borderRadius:50,
    alignItems:'center',
    justifyContent:'center'
  },
  skillsWrapper:{
    flexDirection:'row'
  },
  skillsTextContainer:{
    marginStart:12
  }
})