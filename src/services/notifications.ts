import notifee, {
  AndroidImportance,
  AndroidVisibility,
  AuthorizationStatus,
} from '@notifee/react-native';

const CHANNEL_ID = 'messages';

let channelReady = false;

export const createNotificationChannel = async () => {
  if (channelReady) return;
  await notifee.createChannel({
    id: CHANNEL_ID,
    name: 'Messages',
    importance: AndroidImportance.HIGH,
    visibility: AndroidVisibility.PUBLIC,
    vibration: true,
    sound: 'default',
  });
  channelReady = true;
};

export const requestNotificationPermission = async () => {
  const settings = await notifee.requestPermission();
  return settings.authorizationStatus >= AuthorizationStatus.AUTHORIZED;
};

export const displayMessageNotification = async ({
  title,
  body,
  conversationId,
}: {
  title: string;
  body: string;
  conversationId: string;
}) => {
  // Ensure channel exists before displaying
  await createNotificationChannel();

  await notifee.displayNotification({
    title,
    body,
    data: { conversationId },
    android: {
      channelId: CHANNEL_ID,
      importance: AndroidImportance.HIGH,
      pressAction: { id: 'default' },
      showTimestamp: true,
      smallIcon: '@mipmap/ic_launcher',
    },
    ios: {
      sound: 'default',
      foregroundPresentationOptions: {
        alert: true,
        sound: true,
        badge: true,
      },
    },
  });
};