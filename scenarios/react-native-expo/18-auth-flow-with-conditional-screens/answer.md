# Auth flow with conditional screens

**In a mobile app the signed-in and signed-out experiences are different sets of screens, chosen from one piece of auth state.** Signed out you only have Login; signed in you get the tabs. Screens that are not in the tree cannot be reached, so there is nothing to hide.

## Analogy
A **building with a lobby and a staff floor**. Before badging in you only exist in the lobby (Login): the elevator to the other floors is not even connected. After badging in the lobby is replaced by the floors (tabs). Badging out sends you back to the lobby and the floors vanish.

## Key points
- One source of truth: `session` (`null` or `{ token, ... }`). Everything else is derived from it.
- Render by state: `session ? <Tabs /> : <Login />`. No flags like `isLoginVisible`.
- `signIn` is async: `submitting` state, `try/catch` for the error message, `finally` to reset.
- Tabs (a bottom tab bar) are a second tiny navigator: `tab` state chooses the visible screen. Tabs usually contain their own stacks.
- Sign out clears the session AND resets the signed-in UI state, so the next user does not see the old tab.
- Never store the token in plain `AsyncStorage` for production: use **`expo-secure-store`** (Keychain on iOS, Keystore on Android). On app start read it, show a splash/loading state until restored, then set `session`.
- Real patterns:
  - **React Navigation**: inside one navigator, define the screens conditionally: `{isSignedIn ? (<><Stack.Screen name="Home" .../></>) : (<Stack.Screen name="SignIn" .../>)}`. When `isSignedIn` flips, React Navigation removes the old screens and shows the right ones (with a nice transition) and the back gesture can never return to a protected screen. Tabs are `@react-navigation/bottom-tabs`.
  - **Expo Router**: a root `app/_layout.tsx` provides the auth context and either `<Redirect href="/login" />` from a protected `(app)` group layout, or the newer `<Stack.Protected guard={isSignedIn}>` around the screens. Tabs are `app/(tabs)/_layout.tsx` with `<Tabs />`.
- Real auth also validates the token on the server; hiding screens is UX, the API must still enforce access.

## What to say in the interview
"I keep a single `session` in state, `null` when signed out. The root component renders Login when it is null and the tab layout otherwise, so protected screens simply do not exist for a signed-out user. Sign in is async with a submitting flag and error handling, and sign out sets the session to null and resets tab state. In a real Expo app I'd store the token in `expo-secure-store`, restore it behind a splash screen, and use Expo Router protected routes or conditional screens in React Navigation. The server still enforces authorisation."

## Common mistakes
- Rendering all screens and hiding them (the user can still navigate to them, or the back gesture returns to them).
- Several booleans (`isLoggedIn`, `showLogin`, `hasToken`) that drift apart.
- Not handling the failure path or double submits.
- Keeping the old tab or form state after sign out.
- Storing tokens in AsyncStorage, or logging them.
- Flashing the Login screen on start while the stored session is still being read.
- Trusting the client: hiding a screen is not authorisation.

## Syntax cheat sheet
```jsx
const [session, setSession] = useState(null);

async function handleSignIn(email, password) {
  setSubmitting(true);
  try {
    setSession(await signIn(email, password));   // { token, email }
    setError("");
  } catch {
    setError("Invalid credentials");
  } finally {
    setSubmitting(false);
  }
}

return session === null
  ? <LoginScreen onSignIn={handleSignIn} error={error} submitting={submitting} />
  : <TabsLayout session={session} onSignOut={() => setSession(null)} />;
```
Why: one state decides which world the user lives in.

## Common follow-up questions
- Where do you keep the token, and how do you restore it? (`expo-secure-store`, splash screen until loaded)
- How do you refresh an expired token? (interceptor, refresh token, sign out on 401)
- How would you add an onboarding flow? (a third state, e.g. `hasSeenOnboarding`)
- How does deep linking work for a protected screen? (remember the target, redirect after sign in)
