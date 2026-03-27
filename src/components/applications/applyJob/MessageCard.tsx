import { View, Text, StyleSheet, TextInput } from 'react-native';
import React from 'react';
import { colors } from '../../../utils/colors';
import { Fonts } from '../../../assets/fonts';
import { correctSize } from '../../../utils';

const MessageCard = () => {
  const MAX = 400;
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Message to Nike Middle East</Text>
        <Text style={styles.description}>
          This message goes directly to the brand's casting team.
        </Text>
      </View>

      <View style={styles.inputSection}>
        <TextInput
          multiline
          style={styles.textArea}
          placeholder={`Introduce yourself and explain why you're perfect for this role...`}
          placeholderTextColor={colors.gray_5}
        />

        <View style={styles.countRow}>
          <Text style={styles.count}>0 / {MAX}</Text>

          <View style={styles.progressBar}>
            <View style={[styles.progress]} />
          </View>
        </View>
      </View>
    </View>
  );
};

export default MessageCard;
const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.white_1,
    backgroundColor: colors.white,
  },
  title: {
    fontSize: 14,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
  },
  description: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_4,
    lineHeight: correctSize(18),
    marginTop: correctSize(5),
  },
  header: {
    padding: correctSize(16),
    borderBottomColor: colors.lightBlue_5,
    borderBottomWidth: 1,
  },
  textArea: {
    height: correctSize(148),
    textAlignVertical: 'top',
  },
  inputSection: {
    padding: correctSize(16),
  },
  count: {
    fontSize: 11,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  progressBar: {
    width: correctSize(112),
    height: correctSize(6),
    borderRadius: 100,
    backgroundColor: colors.gray,
    overflow: 'hidden',
  },
  progress: {
    height: correctSize(6),
    backgroundColor: colors.primary,
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopColor:colors.lightBlue_5,
    borderTopWidth:1,
    paddingTop:correctSize(10)
  },
});
