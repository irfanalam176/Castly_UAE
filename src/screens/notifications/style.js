import { StyleSheet } from 'react-native';
import { colors } from '../../utils/colors';

export const styles = StyleSheet.create({
  content: {
    backgroundColor:colors.lightBlue_5 ,
    paddingHorizontal: 20,
  },
  rating:{
    flexDirection:"row",
    alignItems:"center",
    marginBottom:12
  },
  filterContainer:{
    borderBottomWidth:1,
    borderBottomColor: colors.gray,
    paddingBottom:21,
    paddingHorizontal:10
  },
  dateText:{
    width:"100%",
    textAlign:"center",
    marginBottom:12
  }
});
