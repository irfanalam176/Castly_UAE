import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native'
import React from 'react'
import { Fonts } from '../../assets/fonts'
import { colors } from '../../utils/colors'
import { correctSize } from '../../utils'
import PlusIcon from '../../assets/svg/common/PlusIcon'

interface AddButtonProps {
  uri?: string | null
  onPress?: () => void
  onRemove?: () => void
}

const AddButton = ({ uri, onPress, onRemove }: AddButtonProps) => {
  if (uri) {
    return (
      <View style={styles.previewWrapper}>
        <Image source={{ uri }} style={styles.previewImage} />
        <TouchableOpacity
          style={styles.removeBtn}
          onPress={onRemove}
          hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
        >
          <Text style={styles.removeBtnText}>✕</Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <TouchableOpacity style={styles.button} activeOpacity={0.8} onPress={onPress}>
      <PlusIcon width={12} height={12} color={colors.gray_3} />
      <Text style={styles.text}>Add</Text>
    </TouchableOpacity>
  )
}

export default AddButton

const THUMB = correctSize(112.5)

const styles = StyleSheet.create({
  button: {
    width: THUMB,
    height: THUMB,
    borderRadius: 14,
    borderStyle: 'dashed',
    borderWidth: 1.4,
    borderColor: colors.gray_5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 9,
    fontFamily: Fonts.Inter_Medium,
    color: colors.gray_3,
    marginTop: correctSize(5),
  },
  previewWrapper: {
    width: THUMB,
    height: THUMB,
  },
  previewImage: {
    width: THUMB,
    height: THUMB,
    borderRadius: 14,
  },
  removeBtn: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.darkgray_1,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  removeBtnText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '600',
    lineHeight: 13,
  },
})