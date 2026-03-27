import { View, Text, StyleSheet, TextInput } from 'react-native';
import React from 'react';
import { correctSize } from '../../../../utils';
import { colors } from '../../../../utils/colors';
import { Fonts } from '../../../../assets/fonts';
import PhoneIcon from '../../../../assets/svg/common/PhoneIcon';
import EmailIcon from '../../../../assets/svg/common/EmailIcon';
import RulerIcon from '../../../../assets/svg/Profile/RulerIcon';
import WeightIcon from '../../../../assets/svg/common/WeightIcon';
import FileIcon from '../../../../assets/svg/common/FileIcon';

const ApplicationDetails = () => {
  const fields = [
    { label: 'Phone Number', placeholder: '+971 50 123 4567', icon: <PhoneIcon /> },
    { label: 'Email Address', placeholder: 'sarah@castly.app',icon:<EmailIcon/> },
    { label: 'Height (cm)', placeholder: '178',icon:<RulerIcon color={colors.gray_3}/> },
    { label: 'Weight (kg)', placeholder: '60' , icon:<WeightIcon/>},
    { label: 'Shoe Size (EU)', placeholder: '39' , icon:<FileIcon/>},
    { label: 'Clothing Size', placeholder: 'S (EU 36)', icon:<FileIcon/> },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Application Details</Text>

      {fields.map((field, index) => (
        <View key={index} style={[styles.inputContainer,index==fields.length-1&&styles.lastInput]}>
          {field.icon && field.icon}

          <View style={{ flex: 1 }}>
            <Text style={styles.label}>{field.label}</Text>
            <TextInput
              placeholder={field.placeholder}
              placeholderTextColor={colors.gray_5}
              style={styles.input}
              keyboardType={
                field.label.includes('Phone') || field.label.includes('Height') || field.label.includes('Weight') || field.label.includes('Shoe') 
                  ? 'numeric'
                  : 'default'
              }
            />
          </View>
        </View>
      ))}
    </View>
  );
};

export default ApplicationDetails;

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    padding: correctSize(16),
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.white_1,
    marginBottom: correctSize(14),
  },
  title: {
    fontSize: 11,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.gray_4,
    textTransform: 'uppercase',
    marginBottom: correctSize(12),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(12),
    borderBottomWidth: 1,
    borderBottomColor: colors.lightBlue_7,
    paddingVertical: correctSize(16),
  },
  label: {
    fontSize: 10,
    fontFamily: Fonts.Inter_Medium,
    color: colors.gray_3,
    marginBottom: correctSize(4),
  },
  input: {
    fontSize: 13,
    fontFamily: Fonts.Inter_Medium,
    paddingVertical: 0,
    paddingLeft: 0,
    lineHeight: 16,
    includeFontPadding: false, // Android fix
    textAlignVertical: 'center',
  },
  lastInput:{
    borderBottomWidth:0,
    paddingBottom:0
  }
});