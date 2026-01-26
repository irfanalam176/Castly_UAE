import { View, Text, Switch, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { colors } from '../../utils/colors';
import { correctSize } from '../../utils';
import { Fonts } from '../../assets/fonts';

interface OptionsProps {
  id?: number;
  label?: string;
}
interface OptionsCardProps {
  title?: string;
  options?: OptionsProps[];
}
const OptionsCard = ({ title, options }: OptionsCardProps) => {
  const [values, setValues] = useState<Record<number, boolean>>({});

  return (
    <View style={styles.container}>
      <View style={styles.titleHeader}>
        <Text style={styles.heading}>{title}</Text>
      </View>

      {options?.map(item => (
        <View style={styles.row} key={item.id}>
          <Text style={styles.label}>{item.label}</Text>
          <Switch
            value={!!values[item.id!]}
            onValueChange={val =>
              setValues(prev => ({ ...prev, [item.id!]: val }))
            }
            thumbColor={colors.white}
            trackColor={{ false: colors.gray, true: colors.primary }}
          />
        </View>
      ))}


    </View>
  );
};

export default OptionsCard;
const styles = StyleSheet.create({
  container: {
    padding: correctSize(21),
    borderRadius: 16,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.white_1,

    elevation: 1,

    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    marginVertical:correctSize(16)
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: correctSize(14),
  },
  label: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Medium,
    color: colors.darkgray,
  },
  heading: {
    fontSize: 18,
    fontFamily: Fonts.InriaSerif_Bold,
    color: colors.darkgray_1,
  },
  titleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    // marginTop: correctSize(30),
    marginBottom: correctSize(12),
  },
});
