import { View, Text, StyleSheet, TextInput } from 'react-native';
import React from 'react';
import RulerIcon from '../../../assets/svg/Profile/RulerIcon';
import { correctSize } from '../../../utils';
import { Fonts } from '../../../assets/fonts';
import { colors } from '../../../utils/colors';
import CustomInput from '../../common/CustomInput';

const EditMeasurments = () => {
  return (
    <View>
      <View style={styles.header}>
        <RulerIcon />
        <Text style={styles.title}>Measurements</Text>
      </View>

      <View style={styles.row}>
        <View style={styles.col}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Height</Text>
            <TextInput
              style={styles.inputStyle}
              placeholder="e.g. 178 cm"
              placeholderTextColor={colors.gray_7}
            />
          </View>
        </View>
        <View style={styles.col}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Weight</Text>
            <TextInput
              style={styles.inputStyle}
              placeholder="e.g. 60 kg"
              placeholderTextColor={colors.gray_7}
            />
          </View>
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.col}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Bust</Text>
            <TextInput
              style={styles.inputStyle}
              placeholder="e.g. 86 cm"
              placeholderTextColor={colors.gray_7}
            />
          </View>
        </View>
        <View style={styles.col}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Waist</Text>
            <TextInput
              style={styles.inputStyle}
              placeholder="e.g. 62 cm"
              placeholderTextColor={colors.gray_7}
            />
          </View>
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.col}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Hips</Text>
            <TextInput
              style={styles.inputStyle}
              placeholder="e.g. 90 cm"
              placeholderTextColor={colors.gray_7}
            />
          </View>
        </View>
        <View style={styles.col}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Shoe</Text>
            <TextInput
              style={styles.inputStyle}
              placeholder="e.g. EU 39"
              placeholderTextColor={colors.gray_7}
            />
          </View>
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.col}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Clothing</Text>
            <TextInput
              style={styles.inputStyle}
              placeholder="e.g. S / EU 36"
              placeholderTextColor={colors.gray_7}
            />
          </View>
        </View>
        <View style={styles.col}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Experience</Text>
            <TextInput
              style={styles.inputStyle}
              placeholder="4 years"
              placeholderTextColor={colors.gray_7}
            />
          </View>
        </View>
      </View>

    </View>
  );
};

export default EditMeasurments;
const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(8),
    marginBottom:correctSize(16)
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
  inputStyle: { fontSize: 13, fontFamily: Fonts.Inter_Bold },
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
