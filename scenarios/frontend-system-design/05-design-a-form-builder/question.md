# Design a form builder

Design a **drag and drop form builder** like a survey or sign-up form tool. An admin builds a form by adding fields (short text, number, dropdown, checkbox, date, file upload), configures each field (label, required, options, validation), previews it, and publishes it. End users then open the public link, fill in the form and submit.

You have about 55 minutes.

## Requirements

**Functional**
- Palette of field types; drag to add and reorder fields; click to edit a field in a side panel.
- Per-field settings: label, help text, placeholder, required, validation (min, max, pattern), options.
- Conditional visibility ("show B only if A equals Yes") and multi-page forms.
- Live preview identical to what end users will see.
- Undo and redo, autosave draft, publish a version.
- Renderer: the published form renders from stored configuration and validates before submit.

**Non-functional**
- Forms of up to 200 fields stay responsive while editing.
- The renderer is small and fast (it is the public page).
- Accessible builder (keyboard reordering) and accessible rendered forms.
- Extensible: new field types without rewriting the core.
- Old submissions stay valid when a form changes.

## What to cover

1. The data model (schema) and versioning.
2. Builder architecture and component tree.
3. State management for editing, selection, undo and redo.
4. The renderer, field registry, validation and conditional logic.
5. Drag and drop, including the accessible alternative.
6. API, autosave, and security.
7. Trade-offs.

## Example scenarios

| Situation | Expected behaviour |
|---|---|
| Admin drags "Dropdown" between two fields | The field is inserted at that position and selected for editing |
| Admin presses Ctrl+Z after deleting a field | The field comes back at the same place |
| End user answers "Do you own a car?" with No | The "Car model" field is hidden, its value is not submitted, and it is not validated |
| Required field left empty | Submit is blocked, focus moves to the first error with a clear message |
| A published form is edited and republished | New visitors see version 2; existing submissions still reference version 1 |
