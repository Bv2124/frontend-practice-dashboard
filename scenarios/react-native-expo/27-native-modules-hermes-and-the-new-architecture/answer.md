# Native modules, Hermes and the New Architecture

**React Native runs your JavaScript in an engine (Hermes) and uses it to tell native code which real iOS and Android views to create.** The New Architecture replaces the old asynchronous JSON bridge with JSI, so JavaScript and native code can call each other directly and, where needed, synchronously.

## Analogy
The old bridge was **two offices communicating by post**: every request was written as a letter (JSON), posted, and answered later. JSI is **a shared office with an intercom**: JavaScript holds a direct reference to a native object and can call it immediately. Hermes is the **translator who studied the script in advance** (bytecode), so the show starts faster.

## Key points

**Threads (conceptually)**

| Thread | Does | If it is busy |
|---|---|---|
| JS thread | Runs your React code, state, business logic | Taps feel delayed, JS-driven animation stutters |
| UI / main thread | Draws views, handles touch and native animation | Whole screen freezes or drops frames |
| Background threads | Layout, networking, native module work | Usually invisible to the user |

Target is 60 frames per second, about 16 ms per frame. A long loop on the JS thread blocks state updates; heavy work on the UI thread blocks drawing.

```mermaid
flowchart LR
  subgraph Old["Old architecture"]
    J1["JS thread"] -->|"async JSON messages (batched)"| BR["Bridge"]
    BR --> N1["Native / UI thread"]
  end
  subgraph New["New Architecture"]
    J2["JS thread (Hermes)"] <-->|"JSI: direct references"| N2["Native C++ / platform code"]
    N2 --> UI["Fabric renders views"]
  end
```

**Old vs New**

| | Old architecture | New Architecture |
|---|---|---|
| JS to native | Async bridge, JSON serialised | **JSI**: direct calls, no JSON bridge |
| Native modules | Loaded at startup, async only | **TurboModules**: lazy loaded, typed, sync calls possible |
| Renderer | Legacy UI manager | **Fabric**: shared C++ core, can measure and update synchronously |
| Types between JS and native | Hand maintained | **Codegen** generates glue from typed specs |
| React features | Limited | Concurrent features (transitions, Suspense) supported |

In current Expo SDKs the New Architecture is the default, and recent React Native versions no longer support the old one. Libraries need to support it; check the library's docs, and the Expo SDK pins compatible versions via `npx expo install`.

**Hermes**
- The default JS engine for React Native. JavaScript is compiled **at build time to bytecode**, so the app loads precompiled code instead of parsing source at startup.
- Benefits: faster startup (time to interactive), lower memory, smaller bundle on device.
- It supports modern JS but is not a browser: no DOM, no `window`; some `Intl` and other APIs differ, so check before relying on them.
- Tools: Hermes sampling profiler, Chrome DevTools-based debugging of the JS runtime.

**When do you need a custom native module?**

| Need | Try first | Custom native module? |
|---|---|---|
| Camera, location, files, secure storage | Expo SDK module (`expo-camera`, ...) | No |
| Third-party SDK (payments, BLE) | Community library with a config plugin | Only if none exists or it is unmaintained |
| New platform API released last month | Check if a library covers it | Often yes |
| CPU heavy work (image / audio processing) | A library, or a worker-style native implementation | Often yes |
| Existing company native code | Wrap it | Yes |

A custom module is native code you now maintain on two platforms, so exhaust libraries first.

**Expo Modules API** (Swift for iOS, Kotlin for Android, one JS definition)

```swift
// ios/DeviceInfoModule.swift
import ExpoModulesCore

public class DeviceInfoModule: Module {
  public func definition() -> ModuleDefinition {
    Name("DeviceInfo")
    Function("getModel") { () -> String in
      return UIDevice.current.model
    }
    AsyncFunction("getFreeDiskSpace") { () -> Int in
      // heavy work here runs off the JS thread
      return 0
    }
  }
}
```

```ts
// JS side
import { requireNativeModule } from "expo";
const DeviceInfo = requireNativeModule("DeviceInfo");
const model: string = DeviceInfo.getModel();
```

The Expo Modules API gives a small declarative definition, automatic type conversion, and autolinking, instead of hand-writing bridging boilerplate. Because the module has native code, it needs a **development build** (not Expo Go), and a `runtimeVersion` bump for OTA safety.

## What to say in the interview
"JavaScript runs on Hermes on the JS thread; the UI is drawn natively on the main thread. In the old architecture they exchanged async JSON messages over a bridge, which added serialisation cost and latency. The New Architecture, the default now, uses JSI so JS holds direct references to native objects. Fabric is the new renderer, TurboModules are lazy, typed native modules, and Codegen generates the glue. Hermes precompiles JavaScript to bytecode at build time, which improves startup and memory. I would only write a native module when no maintained library covers the need, and in Expo I would use the Expo Modules API, which needs a development build."

## Common mistakes
- Saying React Native "compiles JavaScript to native code". It runs JS in an engine and drives native views.
- Doing heavy computation on the JS thread (large loops, parsing big JSON) and blaming the list.
- Assuming a web library works because it is JavaScript. DOM and Node APIs may not exist on Hermes.
- Writing a custom module for something an Expo module already does.
- Forgetting a native module needs a new build, and breaks older binaries if shipped via OTA without a new runtimeVersion.

## Common follow-up questions
- What is Codegen and what does it generate?
- What is the difference between a synchronous and asynchronous native method, and when is sync a bad idea?
- How do you check whether a library supports the New Architecture?
- How do Reanimated worklets relate to the JS thread / UI thread split?
- What can you inspect with the Hermes profiler?
