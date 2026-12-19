// A deliberately slow component: each row burns ~0.4 ms (busy loop) to simulate heavy work.
const ITEMS = Array.from({ length: 300 }, (_, i) => `Item ${i + 1}`);

function SlowItem({ text }) {
  const start = performance.now();
  while (performance.now() - start < 0.4) {
    // do nothing: pretend this row is expensive
  }
  return <li>{text}</li>;
}

// TODO (Part A, step 3): wrap this component in React.memo(...) when you export it.
export default function SlowList({ query }) {
  console.log("1. SlowList renders for:", JSON.stringify(query));
  const items = ITEMS.filter((item) => item.toLowerCase().includes(query.toLowerCase()));
  return (
    <ul style={{ maxHeight: 160, overflow: "auto" }}>
      {items.map((item) => (
        <SlowItem key={item} text={item} />
      ))}
    </ul>
  );
}
