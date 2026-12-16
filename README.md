# Liquid TG

A Windows desktop Telegram client with a dark Liquid Glass interface.

## Current status
- [x] Electron desktop shell
- [x] Liquid Glass-inspired chat-list UI
- [x] TDLib Node.js wrapper and prebuilt Windows native library
- [x] TDLib client bootstrap module
- [ ] Telegram sign-in and synchronization
- [ ] Real conversations and media
- [ ] Settings, themes and notifications

TDLib is included in the Windows build. The app does not connect to Telegram yet: the sign-in flow and settings screen still need to be implemented.

## Telegram API credentials
1. Open https://my.telegram.org and sign in.
2. Create an application to get your API ID and API Hash.
3. Keep the API Hash private. Do not commit credentials to GitHub.

The TDLib bootstrap is in `electron/telegram.cjs`. It exports `createTelegramClient({ apiId, apiHash, databaseDirectory })`.

## Run locally
```bash
npm install
npm start
```

## Build Windows installer
```bash
npm run dist -- --publish never
```

The GitHub Actions workflow builds a Windows installer on each push to the default branch.
