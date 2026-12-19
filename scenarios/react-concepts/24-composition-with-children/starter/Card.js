// TODO 1: replace the fixed props with slots:
//   Card({ header, footer, children })
// header renders in a <header>, children in a <div className="body">, footer in a <footer>.
// Render a section only if the slot was provided.
export default function Card({ title, text, buttonLabel }) {
  return (
    <section className="card">
      <h3>{title}</h3>
      <p>{text}</p>
      {buttonLabel && <button>{buttonLabel}</button>}
    </section>
  );
}
