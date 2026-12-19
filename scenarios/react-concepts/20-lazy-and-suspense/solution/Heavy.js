// Pretend this file is big (a chart library, a rich text editor...).
// Because it is a separate module, a bundler can put it in its own chunk.
console.log("2. Heavy module evaluated");

const data = [30, 80, 45, 95, 60];

export default function Heavy() {
  return (
    <div>
      <h3>Revenue chart</h3>
      <div className="row" style={{ alignItems: "flex-end", height: 100 }}>
        {data.map((v, i) => (
          <div key={i} style={{ width: 28, height: v, background: "#6672ff" }} title={String(v)} />
        ))}
      </div>
    </div>
  );
}
