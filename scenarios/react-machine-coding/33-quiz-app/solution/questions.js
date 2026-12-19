// Quiz data. `correct` is the INDEX of the right option.
export const questions = [
  {
    text: "Which hook stores state in a function component?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    correct: 1,
  },
  {
    text: "What must a list item in React have?",
    options: ["A class", "An id attribute", "A stable key", "A ref"],
    correct: 2,
  },
  {
    text: "When does useEffect with an empty dependency array run?",
    options: ["Every render", "Once after the first render", "Never", "Before render"],
    correct: 1,
  },
  {
    text: "Which method returns a NEW array with transformed items?",
    options: ["forEach", "push", "map", "splice"],
    correct: 2,
  },
  {
    text: "What does JSX compile to?",
    options: ["HTML strings", "React.createElement calls", "CSS", "Web components"],
    correct: 1,
  },
];
