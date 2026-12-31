// READY-MADE: lists the favourites saved by your storage.js functions.
import React, { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Screen, Header, Card, Body } from '../ui/kit';
import { SESSIONS } from '../data/sessions';
import { getFavourites } from '../services/storage';

export default function FavouritesScreen({ navigation }) {
  const [ids, setIds] = useState([]);
  useFocusEffect(useCallback(() => { getFavourites().then((saved) => setIds(saved || [])); }, []));
  const saved = SESSIONS.filter((x) => ids.includes(x.id));
  return (
    <Screen>
      <Header title="Favourites" onBack={() => navigation.goBack()} />
      {saved.length === 0 ? <Body>No favourites yet. Open a session and tap the heart.</Body> : null}
      {saved.map((x) => (
        <Card key={x.id} title={x.title} subtitle={`${x.minutes} min`} onPress={() => navigation.navigate('Detail', { id: x.id })} />
      ))}
    </Screen>
  );
}
