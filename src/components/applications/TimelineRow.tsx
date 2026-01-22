import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import { timelineRowList } from '../../utils/array';
import { correctSize } from '../../utils';

const TimelineRow = () => {
  return (
    <View style={styles.container}>
      {timelineRowList.map(item => (
        <View key={item.id}>
          <View
            style={[styles.iconContainer, { backgroundColor: item.date!="Pending"?colors.primary:colors.gray }]}
          >
            {item.icon}
          </View>
          <Text
            style={[
              styles.title,
              {
                fontFamily:
                  item.date != 'Pending'
                    ? Fonts.Inter_SemiBold
                    : Fonts.Inter_Medium,
                
                color:  item.date != 'Pending'? colors.darkgray:colors.gray_3
              },
            ]}
          >
            {item?.title}
          </Text>
          <Text style={[styles.time,{
            color:item.date!="Pending"?colors.gray_4:colors.gray_3
          }]}>{item?.date}</Text>
        </View>
      ))}

      <View style={styles.line} />
    </View>
  );
};

export default TimelineRow;

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: correctSize(24),
  },
  line: {
    height: 4,
    backgroundColor: colors.gray,
    width: '100%',
    position: 'absolute',
    left: 0,
    top: 18,
  },
  iconContainer: {
    alignSelf: 'center',
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 100,
    position: 'relative',
    zIndex: 99,
    marginBottom:correctSize(8)
  },
  title: {
    fontSize: 12,
    textAlign: 'center',
  },
  time: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    textAlign: 'center',
  },
});
