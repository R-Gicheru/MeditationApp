// READY-MADE: talks to the phone's notification system. Used by notifications.js.
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
});

// Returns true if the user allows notifications.
export async function askPermission() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('reminders', { name: 'Reminders', importance: Notifications.AndroidImportance.DEFAULT });
  }
  const { granted } = await Notifications.requestPermissionsAsync();
  return granted;
}

// Shows one notification after the given number of seconds.
export async function showAfter(seconds, title, body) {
  return Notifications.scheduleNotificationAsync({
    content: { title, body },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds, channelId: 'reminders' },
  });
}

// Shows a notification every day at the given hour and minute.
export async function showDaily(hour, minute, title, body) {
  return Notifications.scheduleNotificationAsync({
    content: { title, body },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour, minute, channelId: 'reminders' },
  });
}

export async function cancelAll() {
  return Notifications.cancelAllScheduledNotificationsAsync();
}
