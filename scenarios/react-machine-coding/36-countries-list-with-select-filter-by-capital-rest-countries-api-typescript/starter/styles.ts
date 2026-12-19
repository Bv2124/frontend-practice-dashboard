// Styles live in a string because Sandpack's TypeScript template has no CSS module typings.
// App.tsx renders them with <style>{css}</style>.
export const css = `
body { font-family: system-ui, sans-serif; margin: 0; background: #f4f5f7; padding: 24px; }
.card { background: #fff; padding: 20px 24px; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,.08); max-width: 520px; }
h1 { margin: 0 0 12px; font-size: 20px; }
label { font-weight: 600; margin-right: 8px; }
select { padding: 6px 8px; font-size: 15px; border-radius: 6px; border: 1px solid #9ca3af; }
.notice { background: #fef3c7; color: #78350f; padding: 6px 10px; border-radius: 6px; font-size: 14px; margin: 10px 0; }
.count { color: #6b7280; font-size: 14px; margin: 10px 0; }
.list { list-style: none; padding: 0; margin: 0; max-height: 360px; overflow: auto; display: grid; gap: 6px; }
.row { display: flex; align-items: center; gap: 12px; padding: 6px 8px; border: 1px solid #e5e7eb; border-radius: 8px; }
.row img { width: 40px; height: 27px; object-fit: cover; border-radius: 3px; background: #e5e7eb; }
.row strong { display: block; }
.row span { color: #6b7280; font-size: 13px; }
`;
