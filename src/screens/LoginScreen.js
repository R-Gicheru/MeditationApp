// FILE 5 OF 9: LOGIN SCREEN   (Tasks 8, 9, 10)
import React, { useState } from 'react';
import { Screen, Header, Title, Field, Button, LinkText, ErrorText } from '../ui/kit';
import { getUser, setLoggedIn } from '../services/storage';

export default function LoginScreen({ navigation }) {
  // STEP 1. Add state for email, password and error. All start as ''.
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // STEP 2. Runs when the user taps Log In:
  //   a) If either field is empty, set an error message and return.
  //   b) Get the saved user with getUser() (use await).
  //   c) If there is no user, or the email or password doesn't match, set an error message and return.
  //   d) setLoggedIn(true) (use await), then navigation.replace('Home')
  async function handleLogin() {
    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }
    const user = await getUser();
    if (!user || user.email !== email.trim() || user.password !== password) {
      setError('That email or password is not right.');
      return;
    }
    await setLoggedIn(true);
    navigation.replace('Home');
  }

  return (
    <Screen>
      <Header title="MeditationApp" />
      <Title>Welcome back</Title>
      <Field label="Email" value={email} onChangeText={setEmail} />
      <Field label="Password" value={password} onChangeText={setPassword} secret />
      <ErrorText>{error}</ErrorText>
      <Button label="Log In" onPress={handleLogin} />
      <LinkText label="Sign Up" onPress={() => navigation.navigate('Signup')} />
    </Screen>
  );
}
