# Little Explorer — Kids Learning & Guessing App

A 100% static, offline-first **React Native (Expo)** learning and guessing app for kids (Android, iOS & Web) featuring cute cartoon vector illustrations, **4 crystal-clear neural voices**, and **39 real animal, bird & vehicle sound effects**.

## Live App & Downloads
- **iPhone / Web App (Free Full-Screen PWA):** https://little-explorer.expo.app  
  *(Open in Safari on iPhone → Share → **Add to Home Screen**)*
- **Android Standalone Offline APK:** [`releases/little-explorer-v1.0.0.apk`](releases/little-explorer-v1.0.0.apk)

## Categories (140+ Static Items)
1. **Colors** (10) — Bright smiling color splashes
2. **Numbers** (1–10) — Bold numerals with countable golden stars
3. **Alphabet** (A–Z) — Phonics, example words & interactive spelling tiles
4. **Animals** (24) — Custom vector art + real animal sound effects
5. **Birds** (18) — Custom vector art + real bird calls
6. **Body Parts** (12) — Fun interactive body part cards
7. **Vehicles** (40) — English + Marathi names, real vehicle sounds & 6 group filters (Road, Emergency, Construction, Air, Water, Railway)

## Modes & Audio
- **1. Learn Mode:** Tap cards to hear spoken names, play real sound effects, and switch voices anytime.
- **2. Guess & Select Mode:** Easy (2 cards) or Fun (4 cards), 5-star rounds, **Sound Clue** button, confetti celebration, and gentle retry.
- **4 Offline Neural Voices:** Ana (Cute Kid), Aria (Warm Teacher), Guy (Friendly Dad), Neerja (Indian English).

## Development & Build Commands
```powershell
npm install
npx expo start --web        # Preview in browser
npx expo start              # Preview on phone via Expo Go
npx eas-cli build -p android --profile preview
npx eas-cli build -p ios --profile preview
npx expo export --platform web --output-dir dist && npx eas-cli deploy --prod
```
