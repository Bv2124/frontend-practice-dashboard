# Push notifications with Expo Notifications

You must add "order shipped" push notifications to an Expo app. The backend team asks: "What do you need from us, what does the app send us, and how does a tap on the notification open the right order screen?"

**Your task:** describe the end-to-end flow and the client code.

## What a good answer covers
- **Permissions**: asking at the right moment, handling denied, Android notification channel.
- Getting the token with `getExpoPushTokenAsync` (needs a physical device and the EAS project id), and sending it to the **backend**, which stores it per user / device.
- The delivery chain: **backend -> Expo push service -> FCM (Android) / APNs (iOS) -> device**.
- **Foreground handler** (`setNotificationHandler`) and **response listener** for taps / navigation (including app launched from a killed state).
- **Tickets and receipts**, invalid token cleanup.
- Why **simulators cannot receive remote pushes** (iOS simulator has no APNs registration; use a physical device or a local notification / simulated payload).
- Draw the sequence.
