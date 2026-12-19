import React from "react";

// TODO: replace `any` with a real interface for the props.
// Hint: label is required, variant is "primary" | "danger" (optional).
function Button(props: any) {
  const { label, variant = "primary", disabled, onClick } = props;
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

// TODO: type the props. Hint: children is React.ReactNode, count is optional.
function Badge(props: any) {
  return (
    <span style={{ background: "#e5e7eb", padding: "2px 8px", borderRadius: 999 }}>
      {props.children}
      {props.count !== undefined && ` (${props.count})`}
    </span>
  );
}

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui", padding: 24 }}>
      <h2>Typed props</h2>
      <Button label="Save" onClick={() => console.log("1. save clicked")} />
      <Button label="Delete" variant="danger" onClick={() => console.log("2. delete clicked")} />
      <p>
        <Badge count={3}>Inbox</Badge>
      </p>
    </div>
  );
}
