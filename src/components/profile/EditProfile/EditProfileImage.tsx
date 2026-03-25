import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'
import FastImage from 'react-native-fast-image'
import { images } from '../../../assets/images'
import { correctSize } from '../../../utils'
import { colors } from '../../../utils/colors'
import CameraIcon from '../../../assets/svg/common/CameraIcon'
import { ROUTES } from '../../../services/routes'

interface EditProfileImageProps{
  image?:string | null
}
const EditProfileImage = ({image}:EditProfileImageProps) => {
  return (
    <View style={styles.profileImageContainer}>
        <FastImage
          source={{uri:`${ROUTES.MEDIA_URL}${image}`}}
          resizeMode={FastImage.resizeMode.cover}
          style={styles.profileImage}
        />
         <View style={styles.overlay} />
        <CameraIcon width={16} height={16} color={colors.white} style={styles.cameraIcon}/>
      </View>
  )
}

export default EditProfileImage
const styles = StyleSheet.create({
  profileImageContainer: {
    width: correctSize(80),
    height: correctSize(80),
    borderRadius: 16,
    borderWidth: 3.4,
    borderColor: colors.white,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.1,
    shadowRadius: 15,

    elevation: 6,
    marginTop: correctSize(-40),
    marginBottom:correctSize(15.8),
    position:"relative",
    overflow:"hidden"
  },
    profileImage: {
    flex: 1,
    borderRadius:16
  },
  cameraIcon:{
    position:"absolute",
    left:"50%",
    top:"50%",
     transform: [{ translateX: correctSize(-8) }, { translateY: correctSize(-8) }],
  },
    overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
})