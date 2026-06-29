import React, { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { BarChart } from "react-native-gifted-charts";
import { colors } from "../../utils/colors";
import { correctSize } from "../../utils";
import StockArrow from "../../assets/svg/payments/StockArrow";
import { Fonts } from "../../assets/fonts";
import AppText from "../common/AppText";

interface ColumnChartProps {
  month?: string;
  year?: number;       
  totalAed?: number;   
  bookingsCount?: number; 
}
interface Item{
  item?:ColumnChartProps[]
}
const ColumnChart = ({item}:Item) => {

  
  const data = useMemo(() => {
    if (!item || item.length === 0) return [];

    return item.map((entry) => ({
      value: Number(entry.totalAed) || 0,
      label: entry.month ?? "",
    }));
  }, [item]);

  return (
    <View style={styles.container}>
     <View style={styles.header}>
      <View >
       <AppText style={styles.title}>
        Monthly Earnings
      </AppText>
      <AppText style={styles.subHeading}>
        Net payout after Castly fees
      </AppText>
     </View>
     {/* <View style={styles.row}>
      <StockArrow/>
      <AppText style={styles.calcuation}>+35% Dec</AppText>
     </View> */}
     </View>
      <BarChart
        data={data}
        barWidth={30}
        spacing={20}
        barBorderTopLeftRadius={5}
        barBorderTopRightRadius={5}
        hideRules
        xAxisThickness={0}
        yAxisThickness={0}
        yAxisTextStyle={{ color: colors.gray_3 }}
        xAxisLabelTextStyle={{color: colors.gray_3 }}
        frontColor={colors.primary}
        isAnimated={true}
      />
    </View>
  );
};

export default ColumnChart;
const styles = StyleSheet.create({
    container:{
      backgroundColor:colors.white,
      borderRadius:correctSize(16),
      borderWidth:1,
      borderColor:colors.white_1,
      padding:correctSize(16),
      marginBottom:correctSize(16)
    },
    header:{
      flexDirection:"row",
      justifyContent:"space-between",
      marginBottom:correctSize(16)
    },
    title:{
      fontSize:14,
      fontFamily:Fonts.Inter_Bold,
      color:colors.darkgray_1
    },
    subHeading:{
      fontSize:11,
      fontFamily:Fonts.Inter_Regular,
      color:colors.gray_3
    },
    row:{
      flexDirection:"row",
      alignItems:"center",
      gap:correctSize(5)
    },
    calcuation:{
      fontSize:12,
      fontFamily:Fonts.Inter_Regular,
      color:colors.green_5
    },

})