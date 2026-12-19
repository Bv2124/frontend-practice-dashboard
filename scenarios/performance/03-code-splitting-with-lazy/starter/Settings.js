// Another page. It uses a NAMED export (not default), which matters for React.lazy.
console.log("module: Settings evaluated");

export function Settings() {
  return (
    <section>
      <h2>Settings</h2>
      <label>
        <input type="checkbox" defaultChecked /> Email notifications
      </label>
      <p className="muted">Pretend this page also pulls in a big form library.</p>
    </section>
  );
}
