# JSX basics: expressions, className, fragments

Finish `Profile.jsx`. The data is ready; you write the JSX. The tests in `Profile.test.jsx` are given: press **Run tests** and make them all go green.

| Part | Requirement |
|---|---|
| Name | an `<h2>` showing `user.name` |
| Avatar | an `<img>` with `src` = `user.avatar` and `alt` = `user.name` |
| Skills line | a `<p>` that reads `Skills: 3` (the number comes from `user.skills.length`) |
| Styling hooks | the avatar + name live in a `<header>` with `className="profile-card"`; the skills `<p>` has `className="skills"` |
| No extra wrapper | the component returns a fragment, so the page gets the `<header>` and the `<p>` directly (no wrapping `<div>`) |

## Syntax you need

Curly braces run JavaScript inside JSX:

```jsx
const pet = { name: "Milo", toys: ["ball", "rope"] };
<p>{pet.name} has {pet.toys.length} toys</p>
```

`class` is a JavaScript word, so JSX uses `className`. Tags without children close themselves:

```jsx
<section className="card">
  <img src={pet.photo} alt={pet.name} />
</section>
```

A component returns one thing. A fragment groups siblings without adding a DOM node:

```jsx
return (
  <>
    <h1>Title</h1>
    <p>Text</p>
  </>
);
```

## How it is checked

- the name is in an `h2`
- the image has the right `src` and `alt`
- the skills text is `Skills: 3`
- the `profile-card` / `skills` classes exist and your source uses `className`, not `class`
- the component renders two top level elements (a fragment, not a wrapper div)
