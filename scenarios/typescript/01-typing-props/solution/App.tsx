/**
 * WHAT:  Two small components (Button, Badge) with fully typed props.
 * WHY:   "Type the props" is the first TypeScript + React question in most interviews.
 * HOW:
 *   1. Describe the props with an interface.
 *   2. Mark optional props with `?` and use literal unions for variants.
 *   3. Type `children` as React.ReactNode.
 *   4. Give defaults while destructuring.
 * EDGE CASES: count = 0 (falsy but valid), missing variant (default), no children.
 */
import React from "react";

// STEP 1: an interface is the "order form" for the component.
interface ButtonProps {
  label: string; // required
  onClick: () => void; // required, takes no arguments
  variant?: "primary" | "danger"; // optional; only these two strings are allowed
  disabled?: boolean; // optional
}

// INTERVIEW TIP: say "literal union" instead of "string". It gives autocomplete
// and turns <Button variant="blue" /> into a compile error.
function Button({ label, onClick, variant = "primary", disabled = false }: ButtonProps) {
  // STEP 2: defaults live in the destructuring, so `variant` is never undefined inside.
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: "8px 16px",
        marginRight: 8,
        border: 0,
        borderRadius: 6,
        color: "white",
        background: variant === "danger" ? "#dc2626" : "#2563eb",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      {label}
    </button>
  );
}

interface BadgeProps {
  // ReactNode = anything React can render: string, number, element, array, null.
  children: React.ReactNode;
  count?: number;
}

function Badge({ children, count }: BadgeProps) {
  return (
    <span style={{ background: "#e5e7eb", padding: "2px 8px", borderRadius: 999 }}>
      {children}
      {/* COMMON MISTAKE: `count && ...` would render a stray "0". Compare with undefined. */}
      {count !== undefined && ` (${count})`}
    </span>
  );
}

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui", padding: 24 }}>
      <h2>Typed props</h2>
      <Button label="Save" onClick={() => console.log("1. save clicked")} />
      <Button label="Delete" variant="danger" onClick={() => console.log("2. delete clicked")} />
      {/* <Button label="Oops" variant="blue" onClick={() => {}} />  <- type error: "blue" is not allowed */}
      <p>
        <Badge count={3}>Inbox</Badge>
      </p>
    </div>
  );
}
