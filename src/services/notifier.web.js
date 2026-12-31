// READY-MADE: same four functions as notifier.js, for when the app runs in a browser.
// Browser reminders only fire while the page is open.
let timers = [];
// requireInteraction keeps the pop-up on screen until the user closes it.
const show = (title, body) => new Notification(title, { body, requireInteraction: true });

export async function askPermission() {
  if (typeof Notification === 'undefined') return false;
  return (await Notification.requestPermission()) === 'granted';
}

export async function showAfter(seconds, title, body) {
  timers.push(setTimeout(() => show(title, body), seconds * 1000));
}

export async function showDaily(hour, minute, title, body) {
  const next = new Date();
  next.setHours(hour, minute, 0, 0);
  if (next <= new Date()) next.setDate(next.getDate() + 1);
  timers.push(setTimeout(() => { show(title, body); showDaily(hour, minute, title, body); }, next - new Date()));
}

export async function cancelAll() {
  timers.forEach(clearTimeout);
  timers = [];
}
