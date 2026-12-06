# Dark Radio

Heavy rock live-stream radio, 24/7. A single React Native codebase (Expo SDK 57 + Expo Router) for Android, iOS and web.

## Features

- One-tap play/pause of the live stream, with loading and error states
- Animated sound wave while playing
- Dark gothic UI with gradient background and splash screen
- Two tabs: **Player** and **About**
- Audio mode configured for playback (`expo-av`)

## Stack

Expo 57 · Expo Router 58 · React Native 0.86 · React 19 · TypeScript · Jest + Testing Library

## Getting started

```bash
npm install
npm start
```

From the Expo CLI menu, open the app in Expo Go, an emulator (`npm run android` / `npm run ios`) or the browser (`npm run web`).

### Running on a physical Android device

1. Enable **Developer options** and **USB debugging** on the phone.
2. Connect it via USB and confirm it shows up: `adb devices`.
3. Run `npm run android`. Expo CLI detects the device and launches the app.

Tested on a Motorola Moto G77.

## Testing

```bash
npm test
```

Tests use `jest-expo` and `@testing-library/react-native`. This project follows TDD, see [CLAUDE.md](CLAUDE.md).

## Project structure

- `app/` screens and layouts (file-based routing); `app/(tabs)/` holds Player and About
- `components/` shared UI (`GothicBackground`, `SoundWave`)
- `hooks/` playback and audio-mode logic (`useRadioStream`, `useAudioMode`)
- `__tests__/` unit and component tests

## License

See [LICENSE](LICENSE).
