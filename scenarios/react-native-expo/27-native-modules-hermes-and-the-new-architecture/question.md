# Native modules, Hermes and the New Architecture

An interviewer asks: "React Native runs JavaScript, but the screen shows real native views. How does that work, what changed with the New Architecture, and when would you write a native module?"

**Your task:** explain the threading model, the old bridge versus JSI, Fabric and TurboModules, what Hermes does, and how you would add native functionality in an Expo project.

## What a good answer covers
- The threads: **JS thread**, **UI (main) thread**, and background threads; why blocking the JS thread causes jank.
- The **old architecture**: async bridge, JSON serialisation, batching.
- The **New Architecture** (default in current Expo / React Native): **JSI**, **Fabric** (renderer), **TurboModules** (native modules), **Codegen**.
- **Hermes**: bytecode compiled at build time, faster startup and lower memory.
- When you need a custom native module, and how the **Expo Modules API** helps.
- Implications for libraries and for your own code (for example, avoid heavy work on the JS thread).
