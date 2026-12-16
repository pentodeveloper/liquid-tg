# Liquid TG

A Windows desktop Telegram client concept with a dark Liquid Glass interface.

## Current status
- [x] Electron desktop shell
- [x] Liquid Glass-inspired chat-list UI
- [ ] Telegram sign-in and synchronization (TDLib integration)
- [ ] Real conversations and media
- [ ] Settings, themes and notifications

The current build is a visual prototype. It does **not** connect to Telegram yet.

## Run locally
```bash
npm install
npm start
```

## Build Windows installer
```bash
npm run dist
```

The GitHub Actions workflow builds a Windows installer on each push to the default branch.
