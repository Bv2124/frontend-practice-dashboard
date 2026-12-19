/**
 * WHAT:  A hand written error boundary (class component) with a fallback and reset.
 * WHY:   Interviewers ask what error boundaries are, what they cannot catch, and why
 *        they must be classes. Writing one proves you know the lifecycle.
 * HOW:
 *   1. getDerivedStateFromError runs during render and stores the error in state.
 *   2. componentDidCatch runs after commit: use it for logging and monitoring.
 *   3. render shows the fallback when state.error is set, else the children.
 *   4. reset() clears the error so the children try to render again.
 * EDGE CASES: fallback must not throw, reset without fixing the cause loops,
 *             errors in event handlers and async code are NOT caught.
 */
import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { error: null };

  // STEP 1: render-phase hook. Must be static and pure: return the new state only.
  // Analogy: the fuse trips (state changes) so the circuit shows a "tripped" light.
  static getDerivedStateFromError(error) {
    return { error };
  }

  // STEP 2: commit-phase hook. Side effects are allowed here.
  // INTERVIEW TIP: this is where you call Sentry.captureException(error, info).
  componentDidCatch(error, info) {
    console.log("1. caught:", error.message);
    console.log("2. component stack:", info.componentStack);
  }

  // STEP 3: reset. Arrow function so `this` is bound when passed as onClick.
  reset = () => {
    this.setState({ error: null });
    this.props.onReset?.();
  };

  render() {
    // STEP 4: fallback UI.
    if (this.state.error) {
      return (
        <div role="alert" className="error">
          <p>Something went wrong: {this.state.error.message}</p>
          {/* COMMON MISTAKE: resetting while the bad state is still set (crash=true)
              would crash again at once. That is why onReset also fixes the parent state. */}
          <button onClick={this.reset}>Try again</button>
        </div>
      );
    }
    return this.props.children;
  }
}
