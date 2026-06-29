import { View, Text, StyleSheet, TextInput } from 'react-native';
import React from 'react';
import RulerIcon from '../../../assets/svg/Profile/RulerIcon';
import { correctSize } from '../../../utils';
import { Fonts } from '../../../assets/fonts';
import { colors } from '../../../utils/colors';
import AppText from '../../common/AppText';

type Props = {
  height: string; setHeight: (v: string) => void;
  weight: string; setWeight: (v: string) => void;
  bust: string; setBust: (v: string) => void;
  waist: string; setWaist: (v: string) => void;
  hips: string; setHips: (v: string) => void;
  shoeSize: string; setShoeSize: (v: string) => void;
  clothingSize: string; setClothingSize: (v: string) => void;
  experience: string; setExperience: (v: string) => void;
};

type FieldKey = 'height' | 'weight' | 'bust' | 'waist' | 'hips' | 'shoeSize' | 'clothingSize' | 'experience';

type Field = {
  label: string;
  key: FieldKey;
  placeholder: string;
  keyboardType: 'numeric' | 'default';
};
const fields: Field[] = [
  { label: 'Height',     key: 'height',       placeholder: 'e.g. 178 cm',    keyboardType: 'numeric' },
  { label: 'Weight',     key: 'weight',       placeholder: 'e.g. 60 kg',     keyboardType: 'numeric' },
  { label: 'Bust',       key: 'bust',         placeholder: 'e.g. 86 cm',     keyboardType: 'numeric' },
  { label: 'Waist',      key: 'waist',        placeholder: 'e.g. 62 cm',     keyboardType: 'numeric' },
  { label: 'Hips',       key: 'hips',         placeholder: 'e.g. 90 cm',     keyboardType: 'numeric' },
  { label: 'Shoe',       key: 'shoeSize',     placeholder: 'e.g. EU 39',     keyboardType: 'numeric' },
  { label: 'Clothing',   key: 'clothingSize', placeholder: 'e.g. S / EU 36', keyboardType: 'default' },
  { label: 'Experience', key: 'experience',   placeholder: '4 years',         keyboardType: 'default' },
];

const setterMap: Record<string, keyof Props> = {
  height: 'setHeight',
  weight: 'setWeight',
  bust: 'setBust',
  waist: 'setWaist',
  hips: 'setHips',
  shoeSize: 'setShoeSize',
  clothingSize: 'setClothingSize',
  experience: 'setExperience',
};

const EditMeasurments = (props: Props) => {
  const rows: (typeof fields)[] = [];
  for (let i = 0; i < fields.length; i += 2) {
    rows.push(fields.slice(i, i + 2));
  }

  return (
    <View>
      <View style={styles.header}>
        <RulerIcon />
        <AppText style={styles.title}>Measurements</AppText>
      </View>

      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map(field => (
            <View key={field.key} style={styles.col}>
              <View style={styles.inputContainer}>
                <AppText style={styles.inputLabel}>{field.label}</AppText>
                <TextInput
                  style={styles.inputStyle}
                  placeholder={field.placeholder}
                  placeholderTextColor={colors.gray_7}
                  value={props[field.key] as string}
                  onChangeText={v => (props[setterMap[field.key]] as (v: string) => void)(v)}
                  keyboardType={field.keyboardType} 
                  allowFontScaling={false}
  maxFontSizeMultiplier={1}
                />
              </View>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
};

export default EditMeasurments;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(8),
    marginBottom: correctSize(16),
  },
  title: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
  row: {
    flexDirection: 'row',
    gap: correctSize(12),
    marginBottom: correctSize(16),
  },
  col: { flex: 1 },
  inputStyle: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
  },
  inputContainer: {
    borderRadius: 14,
    backgroundColor: colors.lightBlue_5,
    padding: correctSize(12),
  },
  inputLabel: {
    fontSize: 10,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.gray_3,
  },
});