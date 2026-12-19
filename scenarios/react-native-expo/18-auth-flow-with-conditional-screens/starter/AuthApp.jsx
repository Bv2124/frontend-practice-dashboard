import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { signIn } from "./auth";

// Fill in the TODOs. The tests in AuthApp.test.jsx are the spec.
export default function AuthApp() {
  // `session` is null when signed out, { token, email } when signed in.
  const [session, setSession] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [tab, setTab] = useState("Home");

  // TODO 1: make this async. Inside try/catch/finally:
  //   setSubmitting(true); setError("");
  //   setSession(await signIn(email, password));     // success: tabs appear
  //   catch -> setError("Invalid credentials");        finally -> setSubmitting(false)
  const handleSignIn = (email, password) => {
    void signIn;
    void setSession;
    void setError;
    void setSubmitting;
    void email;
    void password;
  };

  // TODO 2: sign out clears the session AND resets the tab: setSession(null); setTab("Home").
  const handleSignOut = () => {
    void setTab;
  };

  // TODO 3: when `session` is not null render <TabsLayout .../> instead of the login screen.
  //         (<TabsLayout session={session} tab={tab} onTab={setTab} onSignOut={handleSignOut} />)
  void TabsLayout;
  void handleSignOut;
  void tab;
  return <LoginScreen onSignIn={handleSignIn} error={error} submitting={submitting} />;
}

function LoginScreen({ onSignIn, error, submitting }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <View style={styles.screen}>
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {/* TODO 4: show "Signing in..." instead of "Sign in" while `submitting` is true. */}
      <Pressable accessibilityRole="button" style={styles.button} onPress={() => onSignIn(email, password)}>
        <Text>Sign in</Text>
      </Pressable>
    </View>
  );
}

function TabsLayout({ session, tab, onTab, onSignOut }) {
  return (
    <View style={styles.screen}>
      {/* TODO 5: show <Text>{`Welcome, ${session.email}`}</Text> on the Home tab and the Profile
                  screen (<Text>{`Profile: ...`}</Text> + a Sign out button) on the Profile tab. */}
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
      <Pressable accessibilityRole="button" onPress={onSignOut} style={styles.hidden}>
        <Text>Sign out</Text>
      </Pressable>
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
  hidden: { display: "none" },
});
