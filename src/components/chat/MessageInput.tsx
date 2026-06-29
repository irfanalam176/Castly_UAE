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

import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import React, { useState, useRef } from 'react';
import { correctSize } from '../../utils';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import ShineIcon from '../../assets/svg/Profile/ShineIcon';
import FilePinIcon from '../../assets/svg/chat/FilePinIcon';
import SendArrowIcon from '../../assets/svg/chat/SendArrowIcon';
import EmojiIcon from '../../assets/svg/chat/EmojiIcon';
import { EmojiPopup } from 'react-native-emoji-popup';
import CrossIcon from '../vectorIcons/CrossIcon';
import ActionSheet, { ActionSheetRef, ScrollView } from 'react-native-actions-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from '../common/AppText';
type Props = {
  onSend: (text: string) => void;
  onChangeText?: (text: string) => void; // forwarded to ChatScreen for typing emit
  disabled?: boolean;
};

const quickMessages = [
  "I'm interested in this position.",
  'Can you share more details about the job?',
  'Thanks for your interest in the role.',
  'What is your expected salary?',
  'Is this role still open?',
  'We would like to schedule an interview.',
  'Do you offer remote work options?',
  "I'm available for an interview anytime.",
  'Can you share your experience?',
  'When is the interview scheduled?',
  'I have relevant experience for this role.',
  'Please confirm your availability.',
  'Looking forward to your response.',
  'Can you complete a short task?',
  'What are the working hours?',
  'We reviewed your profile and want to proceed.',
  'I have submitted my application.',
  'When can you join if selected?',
  'Is there any test or assignment?',
  'We will get back to you soon.',
];
const MessageInput = ({ onSend, onChangeText, disabled }: Props) => {
  const [text, setText] = useState('');
  const actionSheetRef = useRef<ActionSheetRef>(null);
  const insets = useSafeAreaInsets();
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

  const openSheet = () => {
    actionSheetRef.current?.show();
  };
  const closeSheet = () => {
    actionSheetRef.current?.hide();
  };

  const handleQuickMessage = (msg: string) => {
    const next = text ? text + ' ' + msg : msg;
    setText(next);
    onChangeText?.(next);
  };

  const CloseButton = ({ close }: { close: () => void }) => (
    <TouchableOpacity style={styles.emojiCrossBtn} onPress={close}>
      <CrossIcon fillColor={colors.gray_3} />
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, {
      paddingBottom: insets.bottom
    }]}>
      {/* <EmojiPopup
        onEmojiSelected={handleEmojiSelected}
        closeButton={CloseButton}
      >
        <EmojiIcon />
      </EmojiPopup> */}

      <TextInput
        style={styles.input}
        placeholder="Type a message..."
        placeholderTextColor={colors.gray_3}
        value={text}
        onChangeText={handleChange}
        multiline
        allowFontScaling={false}
  maxFontSizeMultiplier={1}
      />

      {/* <TouchableOpacity style={styles.iconBtn} onPress={openSheet}>
        <ShineIcon color={colors.gray_3} />
      </TouchableOpacity> */}
      {/* TODO: FUTURE IMPLEMENTATION */}
      {/* 
      <TouchableOpacity style={styles.iconBtn}>
        <FilePinIcon />
      </TouchableOpacity> */}

      <TouchableOpacity
        style={[styles.sendBtn, text.trim() && styles.sendBtnActive]}
        onPress={handleSend}
        disabled={!text.trim() || disabled}
      >
        <SendArrowIcon />
      </TouchableOpacity>

      <ActionSheet
        ref={actionSheetRef}
        containerStyle={styles.sheetContainer}
        indicatorStyle={styles.indicator}
        gestureEnabled={false}
      >
        <ScrollView contentContainerStyle={styles.quickMsgsScrollView}>
          {quickMessages.map((msg, index) => (
            <TouchableOpacity
              key={index}
              style={styles.sheetItem}
              onPress={() => {
                handleQuickMessage(msg);
                closeSheet();
              }}
            >
              <AppText style={styles.sheetText}>{msg}</AppText>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </ActionSheet>
    </View>
  );
};

export default MessageInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: correctSize(16),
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
  emojiCrossBtn: {
    width: correctSize(30),
    height: correctSize(30),
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white_1,
    alignSelf: 'flex-end',
    marginRight: correctSize(16),
  },



  sheetContainer: {
    borderTopLeftRadius: correctSize(18),
    borderTopRightRadius: correctSize(18),
    height: correctSize(500)
  },

  indicator: {
    width: correctSize(40),
    height: correctSize(4),
    backgroundColor: colors.white_1,
  },

  sheetItem: {
    paddingVertical: correctSize(14),
    paddingHorizontal: correctSize(16),
    borderBottomWidth: 1,
    borderBottomColor: colors.white_1,
  },

  sheetText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Regular,
    color: colors.darkgray_1,
  },
  quickMsgsScrollView: {
    paddingBottom: correctSize(50)
  }
});
