import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { signIn } from "./auth";

/**
 * WHAT:  An auth flow with conditional screens: signed out = only Login exists,
 *        signed in = a two-tab layout (Home / Profile), sign out = back to Login.
 * WHY:   Every real app has this. Interviewers want to hear that ONE auth state chooses the
 *        screen tree, and how it maps to React Navigation / Expo Router.
 * HOW:
 *   1. `session` state: null (signed out) or { token, email } (signed in).
 *   2. handleSignIn awaits the fake signIn, sets session, or sets an error message.
 *   3. The root renders LoginScreen or TabsLayout from `session`.
 *   4. TabsLayout has its own `tab` state; sign out clears session and resets the tab.
 * EDGE CASES: failed sign in, double submit while pending, stale tab after sign out.
 */
export default function AuthApp() {
  // STEP 1: one source of truth. The token lives in memory here (in a real app: expo-secure-store).
  // Analogy: the badge. No badge = you only exist in the lobby.
  const [session, setSession] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [tab, setTab] = useState("Home");

  // STEP 2: async sign in with try / catch / finally.
  async function handleSignIn(email, password) {
    if (submitting) return; // COMMON MISTAKE: allowing double submits
    setSubmitting(true);
    setError("");
    try {
      setSession(await signIn(email, password));
    } catch {
      setError("Invalid credentials");
    } finally {
      setSubmitting(false);
    }
  }

  // STEP 3: sign out resets the session AND the UI state of the signed-in area.
  // COMMON MISTAKE: leaving `tab` as "Profile", so the next user lands on someone else's tab.
  function handleSignOut() {
    setSession(null);
    setTab("Home");
  }

  // STEP 4: conditional screens. The signed-out user has NO Home or Profile in the tree.
  // INTERVIEW TIP: React Navigation does this by conditionally defining Stack.Screen entries;
  // Expo Router uses protected routes (Stack.Protected / redirect in a group layout).
  if (session === null) {
    return <LoginScreen onSignIn={handleSignIn} error={error} submitting={submitting} />;
  }
  return <TabsLayout session={session} tab={tab} onTab={setTab} onSignOut={handleSignOut} />;
}

// The login form keeps its own input state: nobody else needs the half typed password.
function LoginScreen({ onSignIn, error, submitting }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <View style={styles.screen}>
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
      {/* secureTextEntry hides the characters; RN's TextInput uses onChangeText (a string). */}
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Pressable accessibilityRole="button" style={styles.button} onPress={() => onSignIn(email, password)}>
        <Text>{submitting ? "Signing in..." : "Sign in"}</Text>
      </Pressable>
    </View>
  );
}

// STEP 5: a tiny tab navigator: `tab` state picks the visible screen, the bar switches it.
// Real apps use @react-navigation/bottom-tabs or Expo Router's <Tabs />, usually one stack per tab.
function TabsLayout({ session, tab, onTab, onSignOut }) {
  return (
    <View style={styles.screen}>
      {tab === "Home" ? (
        <Text>{`Welcome, ${session.email}`}</Text>
      ) : (
        <View>
          <Text>{`Profile: ${session.email}`}</Text>
          <Pressable accessibilityRole="button" style={styles.button} onPress={onSignOut}>
            <Text>Sign out</Text>
          </Pressable>
        </View>
      )}
      <View style={styles.tabBar}>
        {["Home", "Profile"].map((name) => (
          <Pressable
            key={name}
            accessibilityRole="tab"
            accessibilityState={{ selected: tab === name }}
            style={styles.tab}
            onPress={() => onTab(name)}
          >
            <Text>{name}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 16 },
  input: { borderWidth: 1, borderColor: "#999", padding: 8, marginBottom: 8 },
  button: { padding: 10, borderWidth: 1, borderColor: "#333" },
  error: { color: "#b00020", marginBottom: 8 },
  tabBar: { flexDirection: "row", borderTopWidth: 1, borderColor: "#ccc", marginTop: 16 },
  tab: { flex: 1, padding: 12, alignItems: "center" },
});
