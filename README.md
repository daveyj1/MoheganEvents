# Mohegan Sun Events

A React Native showcase app built with [Expo](https://expo.dev) (SDK 58, TypeScript, Expo Router). It shows upcoming events and promotions in a two-column grid, using a local snapshot (`events.json`) that mirrors the website's API response.

## Try it on your phone

1. Install **Expo Go** from the [App Store](https://apps.apple.com/app/expo-go/id982107779) or [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent).
2. Scan the QR code the presenter shares:
   - **iPhone:** use the Camera app.
   - **Android:** use the scanner in Expo Go.

If it says the project is incompatible, update Expo Go from the store. The app needs the version that supports SDK 58.

## Running it yourself

You need Node.js (20 or newer) and the Expo Go app on your phone.

```bash
git clone <repo-url> mohegansun
cd mohegansun
npm install
npm start
```

Scan the QR code in the terminal with your phone. Your phone and computer must be on the same Wi-Fi.

- **Different network, VPN, or a video call:** run `npm run tunnel` instead. It works from anywhere.
- **Simulator:** press `i` (iOS, macOS only) or `a` (Android) in the terminal.

## Presenting to a group

There are two ways to get the app onto everyone's phones.

**Option 1: live from your computer (no account needed)**

```bash
npm run tunnel
```

Share the QR code (on screen or in the call chat). Everyone scans it with Expo Go. It works only while your computer is running the server.

**Option 2: a link that keeps working (free Expo account)**

```bash
npm install -g eas-cli
eas login
eas init                # one time: links the project to your Expo account
eas update:configure    # one time
eas update --branch preview --message "Showcase build"
```

This publishes the app to Expo's servers. Open the project on [expo.dev](https://expo.dev) to get a QR code and link that anyone can open in Expo Go, even when your computer is off. Run the last command again after making changes.

## Project structure

```
src/
  app/                  Screens (Expo Router: every file here is a route)
    _layout.tsx         Root layout: the Stack navigator and header
    index.tsx           Home screen: loads events and shows the grid
  components/
    EventTile.tsx       One event card
  constants/
    theme.ts            Colors and text styles
  data/
    events.ts           Event type + getEvents() (reads events.json)
  utils/
    formatDate.ts       "2026-12-06T20:00:00" -> "Sunday December 6"
    formatTime.ts       "2026-12-06T20:00:00" -> "8:00pm"
events.json             Event data snapshot
app.json                Expo app config
eas.json                EAS settings (for sharing via EAS Update)
```

## Scripts

| Script              | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm start`         | Start the dev server                          |
| `npm run tunnel`    | Start the dev server, reachable from anywhere |
| `npm run lint`      | Check the code with ESLint                    |
| `npm run typecheck` | Check TypeScript types                        |

## Troubleshooting

- **"Project is incompatible with this version of Expo Go":** update Expo Go from the store.
- **QR code won't connect:** use `npm run tunnel`.
- **Old version showing:** shake the phone and tap **Reload**, or run `npx expo start --clear`.
