/**
 * WHAT:  Two higher-order components (withLoading, withAuth) and a compose helper.
 * WHY:   HOCs are the classic reuse pattern and the "decorator" answer in React
 *        interviews. They also reveal whether you know why hooks replaced most of them.
 * HOW:
 *   1. A HOC is a function: component in, NEW component out.
 *   2. The new component decides what to render and forwards the other props.
 *   3. displayName keeps DevTools readable ("withAuth(withLoading(Dashboard))").
 *   4. compose applies several HOCs without nesting calls by hand.
 * EDGE CASES: lost props, leaked HOC-only props, HOC created inside render (remount),
 *             lost refs and statics.
 */
import { useAuth } from "./AuthContext";

// Helper: readable name for React DevTools.
function nameOf(Component) {
  return Component.displayName || Component.name || "Component";
}

// STEP 1: withLoading. Decorator analogy: a phone case that adds a "loading" screen.
export function withLoading(Wrapped) {
  function WithLoading({ isLoading, ...rest }) {
    // `isLoading` is taken out of the props on purpose: Wrapped does not need it.
    if (isLoading) return <p className="muted">Loading...</p>;
    // COMMON MISTAKE: forgetting {...rest} so the wrapped component loses its props.
    return <Wrapped {...rest} />;
  }
  WithLoading.displayName = `withLoading(${nameOf(Wrapped)})`;
  return WithLoading;
}

// STEP 2: withAuth. The HOC reads context itself, so callers do not pass `user`.
export function withAuth(Wrapped) {
  function WithAuth(props) {
    const { user } = useAuth(); // hooks are fine inside the NEW component
    if (!user) return <p className="error">Please log in</p>;
    // INTERVIEW TIP: injecting a prop is the main "power" of a HOC.
    return <Wrapped {...props} user={user} />;
  }
  WithAuth.displayName = `withAuth(${nameOf(Wrapped)})`;
  return WithAuth;
}

// STEP 3: compose(a, b)(C) === a(b(C)). The LAST HOC wraps the component first.
// With compose(withAuth, withLoading), withAuth is the outer layer and runs first.
export function compose(...hocs) {
  return (Component) => hocs.reduceRight((acc, hoc) => hoc(acc), Component);
}
