# Data table with sort, filter and pagination

Build an employee table. The 47 rows are in `data.js`: `id`, `name`, `role`, `department`, `salary` (number) and `joined` (`YYYY-MM-DD`). `DEPARTMENT_OPTIONS` lists the departments.

## Requirements
1. Columns: **Name**, **Role**, **Department**, **Salary** (shown as `$75,000`, right aligned) and **Joined**.
2. **Filter**: a search box matching name **or** role (case-insensitive) and a department select (`All departments` plus each department). Both must match.
3. **Sort**: clicking a column header cycles `ascending`, `descending`, then back to the original order. Show an arrow (`▲` / `▼`) on the sorted column and set `aria-sort` on the `<th>`. Numbers (salary) sort numerically, text alphabetically.
4. **Pagination**: a page size select (`5`, `10`, `20`, default `10`), **Previous** / **Next** buttons, `Page X of Y` and `Showing A-B of N`. Buttons are disabled at the ends.
5. Any change to the filter, the sort or the page size goes back to page 1. The current page can never be past the last page.
6. When nothing matches show one row spanning all columns: `No matching rows`, and `Page 1 of 1`, `Showing 0 of 0`.
7. The source `ROWS` array must never be mutated or reordered.

## Acceptance checklist
- [ ] First load: 10 rows, `Page 1 of 5`, `Showing 1-10 of 47`, original order.
- [ ] Click **Name**: alphabetical, then click again: reverse, again: back to the original order.
- [ ] Click **Salary**: lowest first (numeric, not text) with an arrow on the header.
- [ ] Go to page 3, then type in the search box: you are back on page 1.
- [ ] Choose a department: the total and page count shrink to match.
- [ ] Page size `5` shows 5 rows and `Page 1 of 10`.
- [ ] **Previous** is disabled on page 1 and **Next** on the last page.
- [ ] A search such as `zzz` shows `No matching rows`.
- [ ] Combining search + department + sort + page works together.
