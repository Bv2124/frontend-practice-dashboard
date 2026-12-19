import { Component } from "react";

// A class component is the ONLY way to write an error boundary.
export default class ErrorBoundary extends Component {
  state = { error: null };

  // TODO 1: add `static getDerivedStateFromError(error)` that returns { error }
  // so the next render shows the fallback.

  // TODO 2: add componentDidCatch(error, info) and console.log the error message
  // and info.componentStack (this is where you would call a monitoring service).

  // TODO 3: add a reset() method that sets state back to { error: null }
  // and also calls this.props.onReset?.().

  render() {
    // TODO 4: if this.state.error is set, return the fallback UI:
    // the message in a role="alert" box and a "Try again" button that calls reset.
    return this.props.children;
  }
}
