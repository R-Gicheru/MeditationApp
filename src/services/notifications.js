// FILE 3 OF 9: NOTIFICATIONS   (Tasks 26, 27, 28)
import { askPermission, showAfter, showDaily, cancelAll } from './notifier';

// STEP 1. Turn on the daily reminder.
//   a) Ask for permission: askPermission() gives true or false (use await).
//   b) If it is false, return false.
//   c) Cancel old reminders with cancelAll(), so there are never two.
//   d) Call showDaily(hour, minute, title, message). Pick your own time and wording.
//   e) Return true.
export async function turnOnReminders() {
  const allowed = await askPermission();
  if (!allowed) return false;
  await cancelAll();
  await showDaily(19, 30, 'Time to meditate', 'Take five quiet minutes for yourself.');
  return true;
}

// STEP 2. Turn reminders off with cancelAll().
export async function turnOffReminders() {
  await cancelAll();
}

// STEP 3. Send a test: ask permission as above, then call showAfter(2, title, message) and return true.
export async function sendTestNotification() {
  const allowed = await askPermission();
  if (!allowed) return false;
  await showAfter(2, 'Test reminder', 'Notifications are working. Take a slow breath.');
  return true;
}
