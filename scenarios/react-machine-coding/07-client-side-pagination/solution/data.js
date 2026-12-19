// 47 employees, generated once. 47 is deliberately NOT a multiple of 5, 10 or 20,
// so the last page is partial (a classic edge case).
const DEPARTMENTS = ["Engineering", "Design", "Sales", "Support"];

export const EMPLOYEES = Array.from({ length: 47 }, (_, index) => ({
  id: index + 1,
  name: `Employee ${index + 1}`,
  department: DEPARTMENTS[index % DEPARTMENTS.length],
}));

export const PAGE_SIZES = [5, 10, 20];
