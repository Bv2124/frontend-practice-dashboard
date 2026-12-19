# Push notifications with Expo Notifications

**A push notification is a message your backend asks a push service to deliver to a specific device token.** The app only gets permission and a token, sends the token to your server, and reacts when a notification arrives or is tapped; Expo's push service forwards to Google's FCM or Apple's APNs.

## Analogy
Think of **the postal service**. The token is the **device's postal address**. Your backend writes the letter and hands it to Expo's sorting office, which forwards it to the national carrier (FCM or APNs), who knows how to reach that phone. A **receipt** is the "delivered / address no longer exists" slip that comes back later.

## Key points

**The flow**

```mermaid
sequenceDiagram
  participant App as Mobile app
  participant OS as OS (permission)
  participant BE as Your backend
  participant EX as Expo push service
  participant PN as FCM / APNs
  App->>OS: request notification permission
  OS-->>App: granted
  App->>EX: getExpoPushTokenAsync(projectId)
  EX-->>App: ExponentPushToken[...]
  App->>BE: POST /devices with token + user id
  BE->>BE: store token for the user
  Note over BE: later: order shipped
  BE->>EX: send message(s) to the token
  EX-->>BE: ticket ids
  EX->>PN: forward to FCM or APNs
  PN->>App: deliver notification
  BE->>EX: later: get receipts for the tickets
  EX-->>BE: ok, or DeviceNotRegistered
  BE->>BE: delete invalid tokens
```

**Client: permission and token**

```ts
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import Constants from "expo-constants";
import { Platform } from "react-native";

export async function registerForPush(): Promise<string | null> {
  if (!Device.isDevice) return null;                    // simulators cannot get a real push token

  if (Platform.OS === "android") {                      // Android 8+ needs a channel
    await Notifications.setNotificationChannelAsync("default", {
      name: "Default",
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }

  let { status } = await Notifications.getPermissionsAsync();
  if (status !== "granted") {
    ({ status } = await Notifications.requestPermissionsAsync());
  }
  if (status !== "granted") return null;                // user said no: do not nag

  const projectId = Constants.expoConfig?.extra?.eas?.projectId;
  const { data } = await Notifications.getExpoPushTokenAsync({ projectId });
  return data;                                          // send this to your backend
}
```

- Ask when it makes sense ("Notify me when my order ships"), not on the first launch. On iOS you only get one system prompt; if denied, send the user to settings.
- Tokens change (reinstall, restore): re-register on launch and let the backend upsert per user and device.
- `expo-notifications` needs a **development build** for remote push on current SDKs, not Expo Go.

**Client: showing in the foreground and handling taps**

```tsx
import { useEffect } from "react";
import * as Notifications from "expo-notifications";
import { router } from "expo-router";

// by default a notification received while the app is open is NOT shown
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export function useNotificationNavigation() {
  useEffect(() => {
    // tap while app is running or in background
    const sub = Notifications.addNotificationResponseReceivedListener((response) => {
      const orderId = response.notification.request.content.data?.orderId;
      if (typeof orderId === "string") router.push(`/orders/${orderId}`);
    });
    // app was launched (from killed) by tapping a notification
    const last = Notifications.getLastNotificationResponse();
    const initialId = last?.notification.request.content.data?.orderId;
    if (typeof initialId === "string") router.push(`/orders/${initialId}`);
    return () => sub.remove();
  }, []);
}
```

The payload carries only an **id** in `data`; the screen loads the order itself. Also guard the route so a tap while signed out goes to login first.

**Server: send and check receipts** (conceptual; Expo's HTTP API or `expo-server-sdk`)

```ts
const messages = tokens.map((to) => ({
  to,
  title: "Order shipped",
  body: "Your order #1042 is on its way",
  data: { orderId: "1042" },
}));
// POST to Expo push endpoint -> returns a ticket per message
// later, ask for receipts for the ticket ids
// receipt status "error" with details.error === "DeviceNotRegistered" -> delete that token
```

| Concept | Meaning |
|---|---|
| Ticket | Immediate reply: "accepted for delivery" (or an error) |
| Receipt | Later: delivered to FCM/APNs, or failed (for example `DeviceNotRegistered`) |
| Local notification | Scheduled by the app itself (`scheduleNotificationAsync`), no server or push service |
| Remote push | Sent by a server through Expo / FCM / APNs |

**Why simulators cannot receive remote pushes**
- iOS Simulator cannot register with APNs for a device token, so there is no real token to target. Android emulators may receive FCM pushes with Google Play services, but treat a **physical device** as the reliable test.
- Test the UI flow without the network using **local notifications**, or on a simulator by dragging a `.apns` payload file in Xcode tooling; test real delivery on a real device with a development build.

## What to say in the interview
"The app asks for permission at a sensible moment, then calls `getExpoPushTokenAsync` with the EAS project id on a physical device and posts the token to our backend, which stores it per user and device. When something happens the backend sends a message to Expo's push service, which forwards it to FCM or APNs. I set a notification handler so foreground notifications are shown, and a response listener, plus the last notification response for cold starts, that navigates to the right screen using an id in `data`. The backend later reads receipts and deletes tokens that report `DeviceNotRegistered`. Simulators cannot get a real push token, so I test on a device and use local notifications for UI work."

## Common mistakes
- Requesting permission on first launch with no context, then being permanently denied.
- Forgetting the Android notification channel, so nothing shows on Android 8+.
- Not handling foreground (the default is to show nothing while the app is open).
- Only handling taps while the app is running and missing the launched-from-killed case.
- Never reading receipts, so the database fills with dead tokens.
- Putting large or sensitive data in the payload instead of an id.

## Common follow-up questions
- How do you let users choose notification categories and respect those preferences server-side?
- How would you send to thousands of devices (batching, rate limits)?
- What is the difference between Expo push tokens and raw FCM / APNs device tokens?
- How do you handle silent / data-only notifications and background tasks?
- How do you test notification handling in unit tests?
