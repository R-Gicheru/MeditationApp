// FILE 9 OF 9: SETTINGS SCREEN   (Tasks 24, 25, 27, 28)
import React, { useEffect, useState } from 'react';
import { Screen, Header, Title, Body, Button, ToggleRow } from '../ui/kit';
import { useApp } from '../ui/theme';
import { getSettings, saveSettings } from '../services/storage';
import { turnOnReminders, turnOffReminders, sendTestNotification } from '../services/notifications';

export default function SettingsScreen({ navigation }) {
  const { dark, setDark } = useApp(); // dark is true or false. setDark(true) switches the whole app to dark mode.

  // STEP 1. Add state for reminders (starts as false) and message (starts as '').
  const [reminders, setReminders] = useState(false);
  const [message, setMessage] = useState('');

  // STEP 2. When the screen opens, read getSettings(). If settings exist, set reminders from settings.reminders.
  useEffect(() => {
    getSettings().then((settings) => { if (settings) setReminders(!!settings.reminders); });
  }, []);

  // STEP 3. Dark mode switch: setDark(value), then saveSettings({ dark: value, reminders }).
  async function handleDark(value) {
    setDark(value);
    await saveSettings({ dark: value, reminders });
  }

  // STEP 4. Reminders switch:
  //   a) If value is true, call turnOnReminders(). If it returns false, set a message saying
  //      notifications are blocked, and return.
  //   b) If value is false, call turnOffReminders().
  //   c) Set reminders to value, then saveSettings({ dark, reminders: value }).
  async function handleReminders(value) {
    if (value) {
      const allowed = await turnOnReminders();
      if (!allowed) {
        setMessage('Notifications are blocked. Allow them in your settings and try again.');
        return;
      }
    } else {
      await turnOffReminders();
    }
    setReminders(value);
    setMessage(value ? 'Daily reminder set for 19:30.' : 'Daily reminder turned off.');
    await saveSettings({ dark, reminders: value });
  }

  // STEP 5. Test button: call sendTestNotification(). Set a message saying whether it was sent or blocked.
  async function handleTest() {
    const sent = await sendTestNotification();
    setMessage(sent ? 'Test sent. It will appear in about two seconds.' : 'Notifications are blocked, so the test was not sent.');
  }

  return (
    <Screen>
      <Header title="Settings" onBack={() => navigation.goBack()} />
      <Title>Appearance</Title>
      <ToggleRow label="Dark mode" value={dark} onChange={handleDark} />
      <Title>Notifications</Title>
      <ToggleRow label="Daily reminder" value={reminders} onChange={handleReminders} />
      <Button label="Send test notification" onPress={handleTest} />
      {message ? <Body>{message}</Body> : null}
    </Screen>
  );
}
