# Expo vs bare React Native: Expo Go vs development builds

You join a team that started a mobile app with `npx create-expo-app` and tested it only in **Expo Go**. This week the app needs a payments SDK that ships native code. A colleague says: "Expo cannot do that, we have to eject and go back to bare React Native."

**Your task:** explain the Expo workflows, why Expo Go stops working, and what you would do instead.

## What a good answer covers
- The difference between **Expo Go**, a **development build**, and a **production build**.
- Managed vs bare workflow today, and what **prebuild / Continuous Native Generation (CNG)** changed.
- What **config plugins** are and how they replace hand edits to `ios/` and `android/`.
- What Expo Go cannot do (arbitrary native modules, custom native config, some push and deep link setups).
- When going fully bare is justified (it is rare), and why "eject" is mostly an outdated word.
- A short recommendation for this team, with the commands.
