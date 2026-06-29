// HelpSupport.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { correctSize } from '../../../../utils';
import { colors } from '../../../../utils/colors';
import { Fonts } from '../../../../assets/fonts';
import Collapsible from 'react-native-collapsible';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import ChatIcon from '../../../../assets/svg/tabs/ChatIcon';
import EmailIcon from '../../../../assets/svg/common/EmailIcon';
import PhoneIcon from '../../../../assets/svg/common/PhoneIcon';
import FileIcon from '../../../../assets/svg/common/FileIcon';
import CheveronDown from '../../../../assets/svg/kyc/CheveronDown';
import AppText from '../../../common/AppText';

// ─── Types ────────────────────────────────────────────────────────────────────

type ContactCard = {
  id: string;
  icon: React.ReactNode;
  label: string;
  sub: string;
  bg: string;
  iconBg: string;
};

type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const CONTACT_CARDS: ContactCard[] = [
  {
    id: 'chat',
    icon: <ChatIcon width={12} height={12} color={colors.blue_5} />,
    label: 'Live Chat',
    sub: 'Avg reply: 5 min',
    bg: colors.lightBlue_2,
    iconBg: colors.lightBlue_12,
  },
  {
    id: 'email',
    icon: <EmailIcon width={12} height={12} color={colors.sky_blue_1} />,
    label: 'Email Support',
    sub: 'support@castly.app',
    bg: colors.sky_blue_2,
    iconBg: colors.sky_blue_3,
  },
  {
    id: 'whatsapp',
    icon: <PhoneIcon width={12} height={12} color={colors.green_5} />,
    label: 'WhatsApp',
    sub: '+971 4 XXX XXXX',
    bg: colors.green_1,
    iconBg: colors.lighGreen_5,
  },
  {
    id: 'help',
    icon: <FileIcon width={12} height={12} color={colors.purple_5} />,
    label: 'Help Centre',
    sub: 'Browse articles',
    bg: colors.lightBlue_4,
    iconBg: colors.purple_9,
  },
];

const FAQ_ITEMS: FAQItem[] = [
  {
    id: '1',
    question: 'When will I get paid?',
    answer: `Funds are released from escrow within 72 hours of shoot completion and reach your bank in 3–14 business days.`,
  },
  {
    id: '2',
    question: 'What if the brand cancels?',
    answer: `File a dispute within 72 hours. Castly will review and release your escrow if the cancellation was the brand's fault.`,
  },
  {
    id: '3',
    question: 'Can I change my IBAN after booking?',
    answer: `Yes — update it in Payout Settings. The new IBAN will be used for the next payout cycle.`,
  },
  {
    id: '4',
    question: 'What is the Castly 10% fee for?',
    answer: `Platform operations, escrow protection, dispute resolution, AI matching, and our Trust & Safety team.`,
  },
];

// ─── FAQ Accordion Item ───────────────────────────────────────────────────────

const FAQAccordion = ({ item }: { item: FAQItem }) => {
  const [collapsed, setCollapsed] = useState(true);
  const rotation = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const toggle = () => {
    const isCollapsed = !collapsed;
    rotation.value = withTiming(isCollapsed ? 0 : 180, { duration: 250 });
    setCollapsed(isCollapsed);
  };

  return (
    <View style={faqStyles.container}>
      <TouchableOpacity
        style={faqStyles.header}
        onPress={toggle}
        activeOpacity={0.7}
      >
        <AppText style={faqStyles.question}>{item.question}</AppText>
        <Animated.View style={animatedStyle}>
          <CheveronDown color={colors.gray_3} />
        </Animated.View>
      </TouchableOpacity>

      <Collapsible collapsed={collapsed}>
        <AppText style={faqStyles.answer}>{item.answer}</AppText>
      </Collapsible>
    </View>
  );
};

const faqStyles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    borderBottomColor: colors.white_1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: correctSize(16),
    paddingHorizontal: correctSize(16),
    gap: correctSize(12),
  },
  question: {
    flex: 1,
    fontSize: 13,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
  },
  answer: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_4,
    lineHeight: correctSize(20),
    paddingHorizontal: correctSize(16),
    paddingBottom: correctSize(16),
  },
});

// ─── Main Component ───────────────────────────────────────────────────────────

const HelpSupport = () => {
  return (
    <View style={styles.wrapper}>
      {/* Contact Cards Grid */}
      <View style={styles.grid}>
        {CONTACT_CARDS.map(card => (
          <TouchableOpacity
            key={card.id}
            style={[styles.contactCard, { backgroundColor: card.bg }]}
            activeOpacity={0.7}
            onPress={() => console.log('Contact:', card.id)}
          >
            <View
              style={[styles.contactIcon, { backgroundColor: card.iconBg }]}
            >
              {card.icon}
            </View>
            <AppText style={styles.contactLabel}>{card.label}</AppText>
            <AppText style={styles.contactSub}>{card.sub}</AppText>
          </TouchableOpacity>
        ))}
      </View>

      {/* FAQ Section */}
      <AppText style={styles.sectionLabel}>FAQ</AppText>

      <View style={styles.faqCard}>
        {FAQ_ITEMS.map(item => (
          <FAQAccordion key={item.id} item={item} />
        ))}
      </View>
    </View>
  );
};

export default HelpSupport;

const styles = StyleSheet.create({
  wrapper: {
    gap: correctSize(14),
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: correctSize(10),
  },
  contactCard: {
    width: '48%',
    borderRadius: correctSize(14),
    padding: correctSize(14),
    gap: correctSize(6),
  },
  contactIcon: {
    width: correctSize(32),
    height: correctSize(32),
    borderRadius: correctSize(14),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: correctSize(4),
  },
  contactLabel: {
    fontSize: 13,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray_1,
  },
  contactSub: {
    fontSize: 10,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
  },
  sectionLabel: {
    fontSize: 11,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.gray_4,
    letterSpacing: 1,
  },
  faqCard: {
    backgroundColor: colors.white,
    borderRadius: correctSize(16),
    borderWidth: 1,
    borderColor: colors.white_1,
    overflow: 'hidden',
  },
});
