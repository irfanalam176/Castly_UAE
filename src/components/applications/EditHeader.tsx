import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { Fonts } from '../../assets/fonts';
import { colors } from '../../utils/colors';
import { correctSize } from '../../utils';
import AppText from '../common/AppText';

interface EditHeaderProps{
    title?:string;
    onEditPress?:()=>void;
}

const EditHeader = ({title,onEditPress}:EditHeaderProps) => {
  return (
    <View style={styles.editHeader}>
      <AppText style={styles.subHeading}>{title}</AppText>
      <TouchableOpacity onPress={onEditPress}>
        <AppText style={styles.editText}>Edit</AppText>
      </TouchableOpacity>
    </View>
  );
};

export default EditHeader;
const styles = StyleSheet.create({
     subHeading: {
    fontSize: 14,
    fontFamily: Fonts.InriaSerif_Bold,
    color: colors.darkgray_1,
  },
    editHeader:{
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"space-between",
    marginBottom:correctSize(12),
    marginTop:correctSize(10)
  },
  editText:{
    color:colors.purple,
    fontSize:14,
    fontFamily:Fonts.Inter_Medium
  }
})
