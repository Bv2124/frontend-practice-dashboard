# Auth flow with conditional screens

Finish `AuthApp.jsx`: the classic mobile **auth flow**. When the user is signed out ONLY the Login screen exists; after a successful sign in a two-tab layout (**Home** and **Profile**) appears; signing out takes them back to Login. The fake backend is `auth.js` (given) and the tests in `AuthApp.test.jsx` mock it.

| State | What exists on screen |
|---|---|
| signed out (`session === null`) | `LoginScreen` only: `Email` and `Password` inputs, a `Sign in` button; **no** tabs, no Home, no Profile |
| signing in | the button reads `Signing in...` |
| sign in fails | the text `Invalid credentials` and still only Login |
| signed in | tab bar with two tabs (`accessibilityRole="tab"`): `Home` (selected first) and `Profile`; Home shows `Welcome, <email>` |
| Profile tab | shows `Profile: <email>` and a `Sign out` button |
| `Sign out` | back to Login; the next sign in starts on the Home tab again |

`signIn(email, password)` resolves `{ token, email }` or rejects. The token lives in the `session` state.

## Syntax you need (React Native)

```jsx
const [session, setSession] = useState(null);   // null = signed out

if (session === null) return <LoginScreen onSignIn={handleSignIn} error={error} />;
return <TabsLayout session={session} onSignOut={() => setSession(null)} />;

<TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
<Pressable accessibilityRole="tab" onPress={() => setTab("Profile")}><Text>Profile</Text></Pressable>
```

React Native specifics: `TextInput` takes `secureTextEntry` for passwords and `onChangeText` (a string), not `onChange`. Screens are components swapped by state, not URLs. The big idea is **conditional screens**: the signed-out user does not get a screen hidden by CSS, it simply is not in the tree, so there is nothing to protect. In real apps this is done with React Navigation (define different screens per auth state) or Expo Router (protected routes). See `answer.md`.

## How it is checked

- signed out: the Login form exists and the tab layout does not
- a successful sign in calls `signIn(email, password)` and shows the tabs with Home first
- a failed sign in shows `Invalid credentials` and stays on Login
- the Profile tab shows the user's email
- `Sign out` returns to Login and resets the tab
- the button shows `Signing in...` while the request is pending
