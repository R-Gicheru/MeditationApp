// FILE 6 OF 9: HOME SCREEN   (Tasks 11, 12, 14, 20, 22)
import React, { useEffect, useState } from 'react';
import { Screen, Header, Title, Body, Card, Button } from '../ui/kit';
import { SESSIONS } from '../data/sessions';
import { fetchQuote } from '../services/api';

export default function HomeScreen({ navigation }) {
  // STEP 1. Add state for quote (starts as null) and quoteError (starts as '').
  const [quote, setQuote] = useState(null);
  const [quoteError, setQuoteError] = useState('');

  // STEP 2. Load a quote: call fetchQuote() inside try, and save it in state. In catch, set quoteError.
  async function loadQuote() {
    try {
      setQuote(await fetchQuote());
      setQuoteError('');
    } catch (e) {
      setQuoteError('Could not load a quote. Check your connection and try again.');
    }
  }

  // STEP 3. Run loadQuote() once when the screen opens (cheat sheet, part D).
  useEffect(() => { loadQuote(); }, []);

  return (
    <Screen>
      <Header title="MeditationApp" onMenu={() => navigation.navigate('SettingsMenu')} />

      <Title>Quote of the day</Title>
      {quoteError ? <Body>{quoteError}</Body> : null}
      {quote ? <Card title={quote.quote} subtitle={quote.author} /> : null}
      <Button label="New quote" onPress={loadQuote} />

      <Title>Sessions</Title>
      {SESSIONS.map((x) => (
        <Card key={x.id} title={x.title} subtitle={`${x.minutes} min`} onPress={() => navigation.navigate('Detail', { id: x.id })} />
      ))}
      <Button label="My favourites" onPress={() => navigation.navigate('Favourites')} />
    </Screen>
  );
}
