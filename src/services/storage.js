// FILE 1 OF 9: LOCAL STORAGE   (Tasks 16, 17, 18)
// Each function is empty. Write the code where it says YOUR CODE.
// AsyncStorage only stores text, so objects and lists must be turned into text first (cheat sheet, part A).
import AsyncStorage from '@react-native-async-storage/async-storage';

// STEP 1. Save anything: turn `value` into text and store it under `key`.
async function save(key, value) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

// STEP 2. Read it back: get the text for `key`. If there is none, return null. Otherwise return the original value.
async function read(key) {
  const text = await AsyncStorage.getItem(key);
  return text === null ? null : JSON.parse(text);
}

// STEP 3. Save the new user under the key 'user', and read it back. Use save() and read().
export async function saveUser(user) {
  await save('user', user);
}
export async function getUser() {
  return read('user');
}

// STEP 4. Remember whether someone is logged in (true or false), under the key 'loggedIn'.
export async function setLoggedIn(value) {
  await save('loggedIn', value);
}
export async function isLoggedIn() {
  return (await read('loggedIn')) === true;
}

// STEP 5. Return the list of favourite session ids, saved under 'favourites'. If nothing is saved, return an empty list.
export async function getFavourites() {
  const ids = await read('favourites');
  return ids || [];
}

// STEP 6. Add the id if it isn't in the list, or remove it if it is. Save the new list, then return it.
export async function toggleFavourite(id) {
  const ids = await getFavourites();
  const updated = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  await save('favourites', updated);
  return updated;
}

// STEP 7. Save and read the settings object under 'settings', for example { dark: true, reminders: false }.
export async function saveSettings(settings) {
  await save('settings', settings);
}
export async function getSettings() {
  return read('settings');
}
