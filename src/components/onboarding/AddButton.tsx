import { View, Text, TouchableOpacity, StyleSheet, Image, Modal } from 'react-native'
import React, { useState } from 'react'
import Video from 'react-native-video'
import { Fonts } from '../../assets/fonts'
import { colors } from '../../utils/colors'
import { correctSize } from '../../utils'
import PlusIcon from '../../assets/svg/common/PlusIcon'
import PlayIcon from '../../assets/svg/common/PlayIcon'

interface AddButtonProps {
  uri?: string | null
  onPress?: () => void
  onRemove?: () => void
  isVideo?: boolean
}

const AddButton = ({ uri, onPress, onRemove, isVideo }: AddButtonProps) => {
  const [modalVisible, setModalVisible] = useState(false)

  if (uri) {
    return (
      <>
        <View style={styles.previewWrapper}>
          {isVideo ? (
            <Video
              source={{ uri }}
              style={styles.previewImage}
              paused
              resizeMode="cover"
              muted
            />
          ) : (
            <Image source={{ uri }} style={styles.previewImage} />
          )}

          {isVideo && (
            <TouchableOpacity
              style={styles.videoBadge}
              onPress={() => setModalVisible(true)}
              activeOpacity={0.8}
            >
              <PlayIcon width={20} height={20} />
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.removeBtn}
            onPress={onRemove}
            hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
          >
            <Text style={styles.removeBtnText}>✕</Text>
          </TouchableOpacity>
        </View>

        {/* ── Video Player Modal ── */}
        <Modal
          visible={modalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalContent}>
              <Video
                source={{ uri }}
                style={styles.fullVideo}
                resizeMode="contain"
                controls
                paused={false}
              />
              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setModalVisible(false)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Text style={styles.closeBtnText}>✕</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </>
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
    overflow: 'hidden',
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
    color: colors.white,
    fontSize: 9,
    fontWeight: '600',
    lineHeight: 13,
  },
  videoBadge: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.25)',
    borderRadius: 14,
    zIndex: 5,
  },
  // ── Modal ──
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalContent: {
    width: '90%',
    aspectRatio: 16 / 9,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: colors.black,
  },
  fullVideo: {
    width: '100%',
    height: '100%',
  },
  closeBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 20,
  },
  closeBtnText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 15,
  },
})