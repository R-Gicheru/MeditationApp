// READY-MADE: app shell and navigation. You don't need to change this file.
import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppContext, LIGHT, DARK } from './src/ui/theme';
import { Loading } from './src/ui/kit';
import { isLoggedIn, getSettings } from './src/services/storage';
import SignupScreen from './src/screens/SignupScreen';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import FavouritesScreen from './src/screens/FavouritesScreen';
import SettingsMenuScreen from './src/screens/SettingsMenuScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [ready, setReady] = useState(false);
  const [startScreen, setStartScreen] = useState('Login');
  const [dark, setDark] = useState(false);
  const colors = dark ? DARK : LIGHT;

  useEffect(() => {
    (async () => {
      const settings = await getSettings();
      if (settings?.dark) setDark(true);
      if (await isLoggedIn()) setStartScreen('Home');
      setReady(true);
    })();
  }, []);

  return (
    <SafeAreaProvider>
      <AppContext.Provider value={{ colors, dark, setDark }}>
        <StatusBar style={dark ? 'light' : 'dark'} />
        {!ready ? <Loading /> : (
          <NavigationContainer documentTitle={{ formatter: () => 'MeditationApp' }}>
            <Stack.Navigator initialRouteName={startScreen} screenOptions={{ headerShown: false }}>
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen name="Signup" component={SignupScreen} />
              <Stack.Screen name="Home" component={HomeScreen} />
              <Stack.Screen name="Detail" component={DetailScreen} />
              <Stack.Screen name="Favourites" component={FavouritesScreen} />
              <Stack.Screen name="SettingsMenu" component={SettingsMenuScreen} />
              <Stack.Screen name="Settings" component={SettingsScreen} />
            </Stack.Navigator>
          </NavigationContainer>
        )}
      </AppContext.Provider>
    </SafeAreaProvider>
  );
}
