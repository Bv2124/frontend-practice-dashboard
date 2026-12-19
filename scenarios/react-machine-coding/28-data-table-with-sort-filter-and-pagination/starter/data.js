// 47 deterministic employee rows (no randomness, so the table is the same on every load).
const FIRST = ["Ava", "Ben", "Chloe", "Dev", "Elena", "Farid", "Grace", "Hiro", "Isla", "Jon"];
const LAST = ["Nguyen", "Patel", "Garcia", "Kim", "Rossi"];
const DEPARTMENTS = ["Engineering", "Design", "Sales", "Support"];
const ROLES = {
  Engineering: ["Frontend Engineer", "Backend Engineer", "QA Engineer"],
  Design: ["Product Designer", "UX Researcher"],
  Sales: ["Account Executive", "Sales Manager"],
  Support: ["Support Agent", "Support Lead"],
};

const pad = (n) => String(n).padStart(2, "0");

export const DEPARTMENT_OPTIONS = DEPARTMENTS;

export const ROWS = Array.from({ length: 47 }, (_, i) => {
  const department = DEPARTMENTS[(i * 3 + Math.floor(i / 4)) % DEPARTMENTS.length];
  const roles = ROLES[department];
  return {
    id: i + 1,
    name: `${FIRST[i % FIRST.length]} ${LAST[(i * 3 + Math.floor(i / 10)) % LAST.length]}`,
    role: roles[i % roles.length],
    department,
    salary: 48000 + ((i * 7919) % 60) * 1000,
    joined: `${2018 + (i % 7)}-${pad(1 + ((i * 5) % 12))}-${pad(1 + ((i * 11) % 28))}`,
  };
});
