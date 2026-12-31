# MeditationApp

A small meditation app built with React Native and Expo for the Mobile App Development Capstone Project.

Features: sign-up and login, a list of sessions, session details, favourites saved on the device, a quote of the day from an online API, a settings menu, dark mode and reminder notifications.

- User stories: [MeditationApp_user_stories.md](MeditationApp_user_stories.md)
- Screens: `src/screens`
- Storage, API and notifications: `src/services`
- Screenshots: `evidence`

The navigation shell, styled components (`src/ui`), notification adapter (`src/services/notifier*.js`), Favourites screen and sample data were set up with help from an AI assistant.

## Run it

```
npm install
npx expo start --web
```

Quotes come from [DummyJSON](https://dummyjson.com/docs/quotes).
