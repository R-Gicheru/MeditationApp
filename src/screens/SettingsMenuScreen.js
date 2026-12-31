// FILE 8 OF 9: SETTINGS MENU   (Tasks 21, 23)
import React from 'react';
import { Screen, Header, Card } from '../ui/kit';
import { setLoggedIn } from '../services/storage';

export default function SettingsMenuScreen({ navigation }) {
  // STEP 1. Log out: setLoggedIn(false) with await, then
  //         navigation.reset({ index: 0, routes: [{ name: 'Login' }] })
  async function handleLogout() {
    await setLoggedIn(false);
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  }

  return (
    <Screen>
      <Header title="Settings menu" onBack={() => navigation.goBack()} />
      <Card title="Appearance" subtitle="Switch between light and dark" onPress={() => navigation.navigate('Settings')} />
      <Card title="Notifications" subtitle="Daily reminder and test message" onPress={() => navigation.navigate('Settings')} />
      <Card title="Favourites" subtitle="Sessions you have saved" onPress={() => navigation.navigate('Favourites')} />
      <Card title="Home" subtitle="Quote of the day and all sessions" onPress={() => navigation.navigate('Home')} />
      <Card title="Log out" subtitle="Go back to the login screen" onPress={handleLogout} />
    </Screen>
  );
}
