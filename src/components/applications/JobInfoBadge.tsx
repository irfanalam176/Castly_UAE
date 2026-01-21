import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import { correctSize } from '../../utils';


interface JobInfoBadgeProps{
    label?:string,
    value?:string,
    icon?:React.ReactNode
}

const JobInfoBadge = ({label,value,icon}:JobInfoBadgeProps) => {
  return (
    <View style={styles.jobInfoBadge}>
      <View style={styles.labelContain}>
        {icon}
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
};

export default JobInfoBadge;
const styles = StyleSheet.create({
    jobInfoBadge:{
        backgroundColor:colors.lightBlue_5,
        borderRadius:12,
        padding:correctSize(16),
        // flexGrow:1,
        width:"47%",
        alignSelf:"flex-start"
    },
    label:{
        fontFamily:Fonts.Inter_Medium,
        fontSize:12
    },
    value:{
        fontFamily:Fonts.Inter_Bold,
        fontSize:14,
        marginTop:5
    },
    labelContain:{
        flexDirection:"row",
        alignItems:"center",
        gap:5
    }
})