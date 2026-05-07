import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Platform,
  Pressable,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { correctSize } from '../../../utils';
import { colors } from '../../../utils/colors';
import { Fonts } from '../../../assets/fonts';
import CrossIcon from '../../vectorIcons/CrossIcon';
import NotificationItem from '../NotificationItem';
import {
  useDeleteAllNotificationMutation,
  useDeleteNotificationMutation,
  useGetAllNotificationsQuery,
  useReadAllNotificationMutation,
  useReadNotificationMutation,
} from '../../../services/notificationsApi';
import StartIcon from '../../../assets/svg/Profile/StartIcon';
import ShieldIcon from '../../../assets/svg/common/ShieldIcon';
import CheckCircleIcon from '../../../assets/svg/common/CheckCircleIcon';
import BellIcon from '../../../assets/svg/common/BellIcon';
import { formatTime } from '../../../utils/formatTime';
import Toast from 'react-native-toast-message';

const { height } = Dimensions.get('window');

// ─── Type matching the API response ──────────────────────
type NotificationType =
  | 'REMINDER'
  | 'SHORTLISTED'
  | 'BOOKED'
  | 'PAYMENT_RELEASED'
  | 'PAYMENT_LOCKED';

type ApiNotification = {
  id: string;
  talentId: string;
  type: NotificationType;
  title: string;
  body: string;
  read: boolean;
  data: Record<string, string>;
  createdAt: string;
};

// ─── Map API type → icon & colors ────────────────────────
const NOTIFICATION_META: Record<
  NotificationType,
  { icon: React.ReactNode; iconBg: string }
> = {
  REMINDER: {
    icon: <BellIcon width={15} height={15} color={colors.orange_4} />,
    iconBg: colors.light_red2,
  },
  SHORTLISTED: {
    icon: <StartIcon width={15} height={15} color={colors.orange_4} />,
    iconBg: colors.yellow_4,
  },
  BOOKED: {
    icon: (
      <CheckCircleIcon
        width={15}
        height={15}
        color={colors.white}
        fill={colors.green_5}
      />
    ),
    iconBg: colors.green_1,
  },
  PAYMENT_RELEASED: {
    icon: <ShieldIcon width={15} height={15} color={colors.purple_8} />,
    iconBg: colors.purple_7,
  },
  PAYMENT_LOCKED: {
    icon: <ShieldIcon width={15} height={15} color={colors.purple_8} />,
    iconBg: colors.purple_7,
  },
};

type Props = {
  visible: boolean;
  onClose: () => void;
};

const NotificationModal = ({ visible, onClose }: Props) => {
  const insets = useSafeAreaInsets();
  const translateY = useSharedValue(-height);
  const backdropOpacity = useSharedValue(0);
  const [isMounted, setIsMounted] = useState(false);
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  const { data, isLoading } = useGetAllNotificationsQuery(undefined, {
    skip: !visible,
  });
  const [deleteNotification] = useDeleteNotificationMutation();
  const [readNotification] = useReadNotificationMutation();
  const [readAllNotification] = useReadAllNotificationMutation();
  const [deleteAllNotification] = useDeleteAllNotificationMutation()
  const notifications: ApiNotification[] = (data ?? []).filter(
    (n: ApiNotification) => !dismissed.has(n.id),
  );

  // ─── Mount / unmount around animation ────────────────────
  useEffect(() => {
    if (visible) {
      setIsMounted(true);
      translateY.value = withTiming(0, { duration: 280 });
      backdropOpacity.value = withTiming(1, { duration: 250 });
    } else {
      translateY.value = withTiming(-height, { duration: 220 });
      backdropOpacity.value = withTiming(0, { duration: 200 }, () => {
        runOnJS(setIsMounted)(false);
      });
    }
  }, [visible]);

  // ─── Animated styles ─────────────────────────────────────
  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  // ─── Swipe to close ──────────────────────────────────────
  const panGesture = Gesture.Pan()
    .onUpdate(e => {
      if (e.translationY < 0) translateY.value = e.translationY;
    })
    .onEnd(e => {
      if (e.translationY < -80) {
        translateY.value = withTiming(-height, { duration: 200 }, () =>
          runOnJS(onClose)(),
        );
        backdropOpacity.value = withTiming(0, { duration: 200 });
      } else {
        translateY.value = withTiming(0, { duration: 200 });
      }
    });

  const handleDismiss = async (id: string) => {
    setDismissed(prev => new Set(prev).add(id));
    try {
      await deleteNotification(id).unwrap();
    } catch (error) {
      console.error('Error deleting notification:', error);
      Toast.show({
        type: 'error',
        text1: 'Failed to delete notification',
        text2: 'Please try again later.',
      });
      setDismissed(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

 const handleDeleteAll = async () => {
  const previousDismissed = new Set(dismissed);

  const allIds = notifications.map(n => n.id);
  setDismissed(new Set([...dismissed, ...allIds]));

  try {
    await deleteAllNotification(undefined).unwrap();
  } catch (error) {
    console.error('Error deleting all notifications:', error);

    Toast.show({
      type: 'error',
      text1: 'Failed to clear notifications',
      text2: 'Please try again later.',
    });

    setDismissed(previousDismissed);
  }
};

  const handleRead = async (id: string) => {
    try {
      await readNotification(id).unwrap();
    } catch (error) {
      console.error('Error reading notification:', error);
      Toast.show({
        type: 'error',
        text1: 'Failed to read notification',
        text2: 'Please try again later.',
      });
    }
  };
  const handleReadAll = async () => {
    try {
      await readAllNotification(undefined).unwrap();
    } catch (error) {
      console.error('Error reading all notifications:', error);
      Toast.show({
        type: 'error',
        text1: 'Failed to read notifications',
        text2: 'Please try again later.',
      });
    }
  };

  if (!isMounted) return null;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      {/* Backdrop */}
      <Animated.View style={[styles.backdrop, backdropStyle]}>
        <Pressable style={{ flex: 1 }} onPress={onClose} />
      </Animated.View>

      {/* Sheet */}
      <GestureDetector gesture={panGesture}>
        <Animated.View
          style={[
            styles.container,
            sheetStyle,
            {
              paddingTop:
                Platform.OS === 'android' ? correctSize(20) : insets.top,
            },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <BellIcon width={18} height={18}/>
            <Text style={styles.headerTitle}>Notifications</Text>
            </View>

            <View style={styles.headerRight}>
              <TouchableOpacity onPress={handleReadAll}>
                <Text style={styles.markAllRead}>Mark all Read</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                <CrossIcon
                  fillColor={colors.darkgray_1}
                  width={12}
                  height={12}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Content */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={
              !isLoading && notifications.length === 0 && styles.emptyContainer
            }
          >
            {isLoading ? (
              <ActivityIndicator
                style={styles.loader}
                color={colors.primary}
                size="large"
              />
            ) : notifications.length === 0 ? (
              <View style={styles.emptyState}>
                <BellIcon width={40} height={40} color={colors.gray_5}/>
                <Text style={styles.emptyTitle}>All caught up!</Text>
                <Text style={styles.emptyText}>No notifications yet</Text>
              </View>
            ) : (
              notifications.map((item: ApiNotification) => {
                const meta =
                  NOTIFICATION_META[item.type] ?? NOTIFICATION_META.REMINDER;
                return (
                  <NotificationItem
                    key={item.id}
                    item={{
                      id: item.id,
                      icon: meta.icon,
                      iconBg: meta.iconBg,
                      title: item.title,
                      description: item.body,
                      time: formatTime(item.createdAt),
                      isUnread: !item.read,
                    }}
                    onRead={handleRead}
                    onDismiss={handleDismiss}
                  />
                );
              })
            )}  
          </ScrollView>
          <TouchableOpacity onPress={handleDeleteAll} activeOpacity={0.7}>
            <Text style={styles.clearAll}>Clear All Notifications</Text>
          </TouchableOpacity>
        </Animated.View>
      </GestureDetector>
    </View>
  );
};

export default NotificationModal;

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#00000050',
  },
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    borderBottomLeftRadius: correctSize(20),
    borderBottomRightRadius: correctSize(20),
    maxHeight: '100%',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: correctSize(20),
    paddingBottom: correctSize(16),
    borderBottomWidth: 1,
    borderBottomColor: colors.white_1,
  },
  headerTitle: {
    fontSize: 17,
    fontFamily: Fonts.InriaSerif_Bold,
    color: colors.darkgray_1,
  },
  closeBtn: {
    width: correctSize(32),
    height: correctSize(32),
    borderRadius: 99,
    backgroundColor: colors.white_1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loader: {
    paddingVertical: correctSize(40),
  },
  emptyContainer: {
    flex: 1,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: correctSize(40),
  },
  emptyIcon: {
    fontSize: 32,
  },
  emptyText: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Regular,
    color: colors.gray_3,
    marginTop: correctSize(8),
  },
  emptyTitle:{
    fontSize:16,
    fontFamily: Fonts.Inter_SemiBold,
    color: colors.darkgray,
    marginTop: correctSize(12),
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(16),
  },
  headerLeft:{
    flexDirection: 'row',
    alignItems: 'center',
    gap: correctSize(8),
  },
  clearAll: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Medium,
    color: colors.gray_3,
    paddingVertical: correctSize(16),
    textAlign: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.white_1,
  },
  markAllRead: {
    fontSize: 12,
    fontFamily: Fonts.Inter_Medium,
    color: colors.blue_5,
  },
});
