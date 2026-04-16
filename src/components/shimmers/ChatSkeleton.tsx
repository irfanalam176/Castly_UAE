import { View, StyleSheet } from 'react-native'
import React from 'react'
import { correctSize } from '../../utils'
import { colors } from '../../utils/colors'

const ChatSkeleton = () => {
  return (
    <View style={styles.container}>

      <View style={styles.row}>
        <View style={[styles.message, { width: correctSize(200) }]}>
          <View style={styles.line}/>
        </View>
      </View>

      <View style={[styles.row, styles.right]}>
        <View style={[styles.message, styles.brand, { width: correctSize(140) }]}>
          <View style={styles.line}/>
        </View>
      </View>

      <View style={styles.row}>
        <View style={[styles.message, { width: correctSize(170) }]}>
          <View style={styles.line}/>
        </View>
      </View>

      <View style={[styles.row, styles.right]}>
        <View style={[styles.message, styles.brand, { width: correctSize(120) }]}>
          <View style={styles.line}/>
        </View>
      </View>

      <View style={styles.row}>
        <View style={[styles.message, { width: correctSize(210) }]}>
          <View style={styles.line}/>
        </View>
      </View>

      <View style={[styles.row, styles.right]}>
        <View style={[styles.message, styles.brand, { width: correctSize(150) }]}>
          <View style={styles.line}/>
        </View>
      </View>

    </View>
  )
}

export default ChatSkeleton

const styles = StyleSheet.create({
  container:{
    padding: correctSize(16)
  },

  row:{
    marginBottom: correctSize(12)
  },

  right:{
    alignItems:"flex-end"
  },

  message:{
    height: correctSize(40),
    backgroundColor: colors.gray_3rgb,
    borderRadius: correctSize(18),
    justifyContent:"center",
    paddingHorizontal: correctSize(14)
  },

  brand:{
    backgroundColor: colors.gray_3rgb
  },

  line:{
    height: correctSize(12),
    width: "80%",
    backgroundColor: colors.white,
    borderRadius: correctSize(10)
  }
})