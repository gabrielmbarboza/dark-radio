# Dark Radio

Heavy rock live-stream radio, 24/7. A single React Native codebase (Expo SDK 57 + Expo Router) for Android, iOS and web.

## Features

- One-tap play/pause of the live stream, with loading and error states
- Now playing: current track with album cover (iTunes Search), plus the 10 most recent tracks
- Daily schedule with broadcaster photos and a "Now" highlight (Brasília time)
- Languages: English, Portuguese (BR) and Spanish. Follows the system language, with an in-app selector (About tab)
- Animated sound wave while playing
- Dark gothic UI with gradient background and splash screen
- Three tabs: **Player**, **Schedule** and **About**
- Background-ready audio mode via `expo-audio`

## Stack

Expo 57 · Expo Router · React Native 0.86 · React 19 · TypeScript · i18next · Jest + Testing Library

## Data sources

All from the official Dark Radio site ([darkradio.com.br](https://www.darkradio.com.br/)):

- Stream: `servidor32-3.brlogic.com:8130/live`
- Now playing: the station's status API (polled every 15 s)
- Schedule: parsed from the HTML of `/programacao/<day>/`. If the site markup changes, update `parseSchedule` in `lib/darkradio.ts`
- Album covers: iTunes Search API (only the track title is sent). Some tracks may have no cover or a wrong one

## Getting started

The app uses native modules, so it needs a development build (Expo Go is not enough):

```bash
npm install
npm run android   # or: npm run ios
```

For the browser, use `npm run web`.

## Testing

```bash
npm test
```

Tests use `jest-expo` and `@testing-library/react-native`. This project follows TDD, see [CLAUDE.md](CLAUDE.md).

## Project structure

- `app/` screens and layouts (file-based routing); `app/(tabs)/` holds Player, Schedule and About
- `components/` shared UI (`GothicBackground`, `SoundWave`)
- `hooks/` playback, audio mode and now-playing logic (`useRadioStream`, `useAudioMode`, `useNowPlaying`)
- `lib/` Dark Radio data helpers (`darkradio.ts`) and i18n setup (`i18n.ts`)
- `locales/` translation files (`en`, `pt`, `es`)
- `__tests__/` unit and component tests, next to the code they cover

## License

See [LICENSE](LICENSE).
