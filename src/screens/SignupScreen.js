// FILE 4 OF 9: SIGN-UP SCREEN   (Tasks 5, 6, 7)
import React, { useState } from 'react';
import { Screen, Header, Title, Field, Button, LinkText, ErrorText } from '../ui/kit';
import { saveUser, setLoggedIn } from '../services/storage';

export default function SignupScreen({ navigation }) {
  // STEP 1. Add state for username, email, password and error. All start as '' (cheat sheet, part C).
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // STEP 2. Runs when the user taps Sign Up:
  //   a) If any of the three fields is empty, set an error message and return.
  //   b) If the email has no '@', set an error message and return.
  //   c) If the password is shorter than 6 characters, set an error message and return.
  //   d) Save the user with saveUser({ username, email, password }), then setLoggedIn(true). Use await.
  //   e) Go to the home screen: navigation.replace('Home')
  async function handleSignup() {
    if (!username.trim() || !email.trim() || !password) {
      setError('Please fill in every box.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Your password needs at least 6 characters.');
      return;
    }
    await saveUser({ username: username.trim(), email: email.trim(), password });
    await setLoggedIn(true);
    navigation.replace('Home');
  }

  return (
    <Screen>
      <Header title="MeditationApp" />
      <Title>Create your account</Title>
      <Field label="Username" value={username} onChangeText={setUsername} />
      <Field label="Email" value={email} onChangeText={setEmail} />
      <Field label="Password" value={password} onChangeText={setPassword} secret />
      <ErrorText>{error}</ErrorText>
      <Button label="Sign Up" onPress={handleSignup} />
      <LinkText label="Already have an account? Log in" onPress={() => navigation.navigate('Login')} />
    </Screen>
  );
}
