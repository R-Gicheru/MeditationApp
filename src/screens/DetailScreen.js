// FILE 7 OF 9: DETAIL SCREEN   (Tasks 13, 15, 18)
import React, { useEffect, useState } from 'react';
import { Screen, Header, Title, Body, Card, IconButton } from '../ui/kit';
import { SESSIONS } from '../data/sessions';
import { getFavourites, toggleFavourite } from '../services/storage';

export default function DetailScreen({ route, navigation }) {
  // STEP 1. Find the chosen session: use SESSIONS.find() to match route.params.id.
  const session = SESSIONS.find((x) => x.id === route.params.id);

  // STEP 2. Add state called saved, starting as false.
  const [saved, setSaved] = useState(false);

  // STEP 3. When the screen opens, get the favourites and set saved to true if this session's id is in the list.
  useEffect(() => {
    getFavourites().then((ids) => setSaved(ids.includes(session.id)));
  }, []);

  // STEP 4. When the heart is tapped, call toggleFavourite(id) with await, then update saved from the list it returns.
  async function handleHeart() {
    const ids = await toggleFavourite(session.id);
    setSaved(ids.includes(session.id));
  }

  return (
    <Screen>
      <Header title="Session" onBack={() => navigation.goBack()} />
      <Title>{session.title}</Title>
      <Body>{`${session.minutes} min · ${session.level}`}</Body>
      <Body>{session.about}</Body>
      <IconButton name={saved ? 'heart' : 'heart-outline'} label="Favourite" onPress={handleHeart} />
      {session.steps.map((step, i) => (
        <Card key={step} title={`Step ${i + 1}`} subtitle={step} />
      ))}
    </Screen>
  );
}
