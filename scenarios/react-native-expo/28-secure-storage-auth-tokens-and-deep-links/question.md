# Secure storage, auth tokens and deep links

Your Expo app signs users in with an access token and a refresh token. A teammate stores both in `AsyncStorage`, refreshes the token in every failed request separately, and wants "Sign in with Google" plus email links that open the app.

**Your task:** design the token storage, the refresh strategy, and the OAuth / deep link flow, and explain the security reasoning.

## What a good answer covers
- `AsyncStorage` vs `expo-secure-store` (Keychain / Keystore) vs keeping things in memory; what to store where.
- **Access vs refresh token**: lifetimes, where each lives, what happens on logout.
- **Refresh on 401** with a **single in-flight refresh** shared by concurrent requests, and what to do when refresh fails.
- **Deep links**: custom scheme vs **universal links / app links**, `expo-linking`, handling a link cold start vs while running.
- **OAuth with `expo-auth-session`** using the authorization code flow with **PKCE** and the system browser.
- Rotating / revoking tokens and not logging secrets.
