// // MessageInput.tsx
// import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
// import React, { useState } from 'react';
// import { correctSize } from '../../utils';
// import { colors } from '../../utils/colors';
// import { Fonts } from '../../assets/fonts';
// import ShineIcon from '../../assets/svg/Profile/ShineIcon';
// import FilePinIcon from '../../assets/svg/chat/FilePinIcon';
// import SendArrowIcon from '../../assets/svg/chat/SendArrowIcon';
// import EmojiIcon from '../../assets/svg/chat/EmojiIcon';

// type Props = {
//   onSend: (text: string) => void
//   disabled?:boolean
// }

// const MessageInput = ({ onSend, disabled}: Props) => {
//   const [text, setText] = useState('')

//   const handleSend = () => {
//     if (!text.trim()) return
//     onSend(text.trim())
//     setText('')
//   }

//   return (
//     <View style={styles.container}>
//       <TouchableOpacity style={styles.iconBtn}>
//         <EmojiIcon/>
//       </TouchableOpacity>

//       <TextInput
//         style={styles.input}
//         placeholder="Type a message..."
//         placeholderTextColor={colors.gray_3}
//         value={text}
//         onChangeText={setText}
//         multiline
//         scrollEnabled={false}
//       />

//       <TouchableOpacity style={styles.iconBtn}>
//         <ShineIcon color={colors.gray_3}/>
//       </TouchableOpacity>

//       <TouchableOpacity style={styles.iconBtn}>
//         <FilePinIcon/>
//       </TouchableOpacity>

//       <TouchableOpacity
//         style={[styles.sendBtn, text.trim() && styles.sendBtnActive]}
//         onPress={handleSend}
//         disabled={!text.trim() || disabled}
//       >
//         <SendArrowIcon/>
//       </TouchableOpacity>
//     </View>
//   )
// }

// export default MessageInput

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: correctSize(12),
//     paddingVertical: correctSize(10),
//     backgroundColor: colors.white,
//     borderTopWidth: 1,
//     borderTopColor: colors.white_1,
//     gap: correctSize(4),
//   },
//   iconBtn: {
//     width: correctSize(32),
//     height: correctSize(32),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   iconText: {
//     fontSize: 20,
//   },
//   input: {
//     flex: 1,
//     fontSize: 14,
//     fontFamily: Fonts.Inter_Regular,
//     color: colors.darkgray_1,
//     paddingHorizontal: correctSize(4),
//     maxHeight: correctSize(100),
//   },
//   sendBtn: {
//     width: correctSize(32),
//     height: correctSize(32),
//     borderRadius: 99,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: colors.white_1,
//   },
//   sendBtnActive: {
//     backgroundColor: colors.darkgray_1,
//   },
//   sendIcon: {
//     fontSize: 14,
//     color: colors.white,
//   },
// })

import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { correctSize } from '../../utils';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import ShineIcon from '../../assets/svg/Profile/ShineIcon';
import FilePinIcon from '../../assets/svg/chat/FilePinIcon';
import SendArrowIcon from '../../assets/svg/chat/SendArrowIcon';
import EmojiIcon from '../../assets/svg/chat/EmojiIcon';
import { EmojiPopup } from 'react-native-emoji-popup';
import CrossIcon from '../vectorIcons/CrossIcon';
type Props = {
  onSend: (text: string) => void;
  onChangeText?: (text: string) => void; // forwarded to ChatScreen for typing emit
  disabled?: boolean;
};

const MessageInput = ({ onSend, onChangeText, disabled }: Props) => {
  const [text, setText] = useState('');
  const handleChange = (val: string) => {
    setText(val);
    onChangeText?.(val);
  };

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text.trim());
    setText('');
  };

  const handleEmojiSelected = (selectedEmoji: string) => {
  const next = text + selectedEmoji; 
  setText(next);
  onChangeText?.(next);
};

const CloseButton = ({ close }: { close: () => void }) => (
  <TouchableOpacity style={styles.emojiCrossBtn} onPress={close}>
    <CrossIcon fillColor={colors.gray_3} />
  </TouchableOpacity>
);

  return (
    <View style={styles.container}>
      <EmojiPopup onEmojiSelected={handleEmojiSelected} closeButton={CloseButton}>
        <EmojiIcon />
      </EmojiPopup>

      <TextInput
        style={styles.input}
        placeholder="Type a message..."
        placeholderTextColor={colors.gray_3}
        value={text}
        onChangeText={handleChange}
        multiline
        scrollEnabled={false}
      />

      <TouchableOpacity style={styles.iconBtn}>
        <ShineIcon color={colors.gray_3} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.iconBtn}>
        <FilePinIcon />
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.sendBtn, text.trim() && styles.sendBtnActive]}
        onPress={handleSend}
        disabled={!text.trim() || disabled}
      >
        <SendArrowIcon />
      </TouchableOpacity>
    </View>
  );
};
 
export default MessageInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: correctSize(12),
    paddingVertical: correctSize(10),
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.white_1,
    gap: correctSize(4),
  },
  iconBtn: {
    width: correctSize(32),
    height: correctSize(32),
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkgray_1,
    paddingHorizontal: correctSize(4),
    maxHeight: correctSize(100),
  },
  sendBtn: {
    width: correctSize(32),
    height: correctSize(32),
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white_1,
  },
  sendBtnActive: {
    backgroundColor: colors.darkgray_1,
  },
  emojiCrossBtn:{
    width:correctSize(30),
    height:correctSize(30),
    borderRadius:100,
    alignItems:"center",
    justifyContent:"center",
    backgroundColor:colors.white_1,
    alignSelf:"flex-end",
    marginRight:correctSize(16)
  }
});