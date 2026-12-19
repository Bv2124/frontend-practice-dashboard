// A "heavy" page. In a real app this might import a charting library (100 KB+).
console.log("module: Reports evaluated");

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const SALES = [30, 55, 42, 80, 66, 95];

export default function Reports() {
  return (
    <section>
      <h2>Sales report</h2>
      <div className="bars">
        {SALES.map((value, i) => (
          <span key={MONTHS[i]} style={{ height: `${value}%` }} title={`${MONTHS[i]}: ${value}`} />
        ))}
      </div>
      <p className="muted">{MONTHS.join(" | ")}</p>
    </section>
  );
}
