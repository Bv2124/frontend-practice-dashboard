# Design a form builder

**A form builder is a schema editor plus a schema renderer: the builder produces a JSON description of the form, and a small renderer turns that JSON into accessible, validated UI.** Everything hinges on a good schema, a field registry, and shared validation.

## Analogy
**Lego with an instruction booklet**. The bricks are field types (a registry), the booklet is the JSON schema, the builder is the tool that writes the booklet, and the renderer is the person who follows it to build the model. Anyone can follow the booklet without the builder.

## Data model (schema)

```json
{
  "id": "form_7",
  "version": 3,
  "title": "Vehicle survey",
  "pages": [
    {
      "id": "p1",
      "fields": [
        { "id": "f1", "type": "radio", "label": "Do you own a car?", "required": true,
          "options": [{ "value": "yes", "label": "Yes" }, { "value": "no", "label": "No" }] },
        { "id": "f2", "type": "text", "label": "Car model", "required": true,
          "validation": { "maxLength": 60 },
          "visibleIf": { "field": "f1", "op": "eq", "value": "yes" } }
      ]
    }
  ]
}
```

- **Stable ids** (not array index, not label): answers are keyed by field id, so renaming a label or reordering does not break stored data.
- `type` picks the component; `validation` and `visibleIf` are **data**, not code, so they can be saved, versioned and run on the server too.
- Prefer a normalised shape in memory: `{ fields: { id: Field }, order: { pageId: string[] } }`. Reordering touches one array and updates are O(1).
- Express rules declaratively (`{ "op": "eq" | "neq" | "in" | "gt", ... }`, combinable with `and`/`or`). Never store JavaScript code strings (`eval` is an XSS and security hole).

## Architecture

```mermaid
flowchart LR
  subgraph Builder
    PAL[Palette] -->|drag| CAN[Canvas]
    CAN -->|select| INS[Inspector panel]
    INS -->|patch| ST[Schema store with history]
    CAN -->|reorder| ST
  end
  ST -->|autosave draft| API[Forms API]
  ST --> PRE[Preview renderer]
  API -->|publish version| PUB[Published schema]
  PUB --> REN[Public form renderer]
  REN --> REG[Field registry]
  REN --> VAL[Validation engine]
  REN -->|submit| SUB[Submissions API]
  SUB --> SVAL[Server validation]
```

The preview and the public page use the **same renderer package**, so what admins preview is what users get.

## Builder component tree and state

```
<BuilderPage>
  <Toolbar />               undo, redo, preview, publish, save status
  <FieldPalette />          draggable field types, also keyboard "Add" buttons
  <Canvas>                  sortable list for the current page
    <CanvasField />         renders the real field in "design mode", with handles
  <Inspector />             settings form for the selected field (generated from field metadata)
```

State (one store, for example Zustand or Redux Toolkit):

| State | Notes |
|---|---|
| `schema` | the document being edited, normalised |
| `selectedFieldId` | UI state, not part of undo history |
| `history` | `past[]`, `future[]` |
| `saveStatus` | `saved`, `saving`, `error` |

**Undo and redo**: either store snapshots of `schema` (simple, memory heavy; use structural sharing with Immer so snapshots share unchanged parts) or store inverse **patches** (Immer `produceWithPatches` returns patches and inverse patches). Group rapid typing into one history step with a debounce. Cap history at about 100 entries.

```js
const [next, patches, inverse] = produceWithPatches(schema, (draft) => {
  draft.fields[id].label = "New label";
});
history.past.push({ patches, inverse });
history.future = [];
```

## Field registry (extensibility)

```js
const registry = {
  text:   { Component: TextField,   defaults: { label: "Text" },    settings: textSettings,   validate: validateText },
  select: { Component: SelectField, defaults: { options: [] },      settings: selectSettings, validate: validateSelect },
  date:   { Component: DateField,   defaults: {},                   settings: dateSettings,   validate: validateDate },
};
```

Each entry provides the **renderer component**, **default config**, an **inspector schema** (which settings exist), and a **validator**. Adding "rating" means adding one registry entry. Load heavy fields (rich text, file upload, date picker) lazily with `React.lazy`, so the public renderer bundle stays small.

## Renderer, validation and conditional logic

- The renderer walks the page, skips fields whose `visibleIf` evaluates to false, and renders `registry[type].Component` for the rest.
- Use a form library (react-hook-form) for uncontrolled inputs and performance; build a Zod or JSON-schema validator **from the field config at runtime**.
- Hidden fields are **excluded from validation and from the submitted payload**, and their values are cleared (so no stale answer is submitted).
- Evaluate conditions in a pure function `isVisible(field, answers)`; for dependency chains (A shows B shows C) evaluate in order of dependency, and detect cycles in the builder (reject a rule that creates a loop).
- **Same rules on the server**: share the validation engine as a package (or JSON-schema) and re-validate in the Submissions API. Client validation is a convenience, the server is the authority.
- Multi-page: validate the current page on Next, keep answers across pages, show progress, save partial answers if "save and resume" is required.

```js
function isVisible(rule, answers) {
  if (!rule) return true;
  const v = answers[rule.field];
  switch (rule.op) {
    case "eq": return v === rule.value;
    case "neq": return v !== rule.value;
    case "in": return rule.value.includes(v);
    default: return true;
  }
}
```

## Drag and drop

- Use a library built for it: **dnd-kit** (supports pointer, touch and keyboard sensors) or react-beautiful-dnd successors; native HTML5 DnD is poor on touch and for accessibility.
- Two drop sources: palette to canvas (create a field with defaults and a new id), and canvas reorder.
- **Accessible alternative**: every field has Move up and Move down buttons, and the palette has "Add to form" buttons; keyboard sensor: Space to pick up, arrows to move, Space to drop, with live-region announcements ("Car model moved to position 3 of 8").
- Performance: memoise `CanvasField`, keep drag overlay separate from the list, virtualise only if forms exceed hundreds of fields.

## API, autosave and versioning

```
GET    /api/forms/:id                  current draft
PUT    /api/forms/:id/draft            autosave (debounced 1 s, sends full schema or JSON patch, If-Match: etag)
POST   /api/forms/:id/publish          creates immutable version N
GET    /f/:slug                        latest published schema (cacheable at the CDN, revalidated on publish)
POST   /api/forms/:id/versions/:v/submissions   { answers: { f1: "yes", f2: "Golf" } }
```

- Published versions are **immutable**. Submissions store `formVersion`, so old answers render with the old labels and validation.
- Autosave uses an ETag or revision counter; on conflict (a second tab or user) show "newer version exists" instead of overwriting.
- Save before leaving (`beforeunload`/`pagehide` with `sendBeacon`) and show the save status in the toolbar.
- Security: sanitise labels and help text (render as text, or sanitised rich text); validate file type and size on the server; rate limit and CAPTCHA the public endpoint; CSRF considerations for the submission endpoint; authorise edits per form.

## Accessibility of rendered forms
- Every input has a `<label>` (`htmlFor`), help text and errors linked with `aria-describedby`, `aria-invalid` on errors, `aria-required` or the `required` attribute.
- Group radios and checkboxes in `<fieldset><legend>`.
- On submit failure, show an error summary and move focus to it (or to the first invalid field), with the message text, not only colour.
- When a conditional field appears, do not move focus; make sure it is inserted in DOM order after its trigger.

## Trade-offs

| Decision | Pros | Cons |
|---|---|---|
| JSON schema in a DB | Portable, versionable, server can validate | Need a rule language, limited power |
| Rules as data vs code | Safe, serialisable | Less expressive (custom logic needs an escape hatch such as server-side hooks) |
| Snapshot vs patch history | Snapshots: simple. Patches: compact | Patches need care with ordering |
| Own DnD vs dnd-kit | Control vs accessibility and touch for free | Dependency |
| Controlled vs uncontrolled inputs | Uncontrolled (react-hook-form): fast on big forms | Harder cross-field live logic, solved with `watch` |
| Immutable published versions | Safe for old submissions | Storage growth, migration code |

## Key points
- Form = data (schema); builder edits it, renderer displays it.
- Stable field ids; answers keyed by id.
- Registry maps type to component, defaults, inspector schema and validator.
- Rules (validation, visibility) are declarative data shared with the server.
- History via Immer patches; selection state is not part of history.
- Immutable published versions; submissions link to a version.
- Keyboard accessible drag and drop and accessible rendered forms.

## What to say in the interview
"I would model the form as a versioned JSON schema with stable field ids, a field registry for components, defaults and validators, and declarative rules for visibility and validation. The builder is a store with a canvas, a palette, and an inspector, with undo and redo implemented as Immer patches and autosave of the draft. The public renderer is a separate small package used by both preview and production; it builds validation from the schema, hides conditional fields from both validation and the payload, and the server re-validates with the same engine. Published versions are immutable and each submission stores its version, so edits never corrupt old data. Drag and drop uses dnd-kit with keyboard sensors and button fallbacks."

## Common mistakes
- Keying answers by label or array index.
- Storing rules as executable code strings.
- Validating only on the client.
- Submitting values of hidden conditional fields.
- Editing a published form in place, breaking old submissions.
- Mixing selection state into undo history.
- Mouse-only drag and drop.
- Bundling every field type, including the date picker and rich text, into the public form page.

## Common follow-up questions
- How would you add conditional logic with and/or groups and prevent cycles?
- How would you add real-time collaboration (CRDT or operational transform) on the schema?
- How would you migrate submissions when a field type changes?
- How would you support theming and custom CSS safely?
- How would you test the renderer against a library of schemas?
