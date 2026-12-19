/**
 * WHAT:  Walks through the classic Date traps using fixed UTC dates.
 * WHY:   Date bugs are common in real code and make good "predict it" questions.
 * HOW:
 *   1. Build dates from components with Date.UTC, never from "now".
 *   2. Read them with UTC getters and toISOString (time zone independent).
 *   3. Show rollover, mutation, equality and invalid dates.
 * EDGE CASES: zero based months, leap years, invalid dates, two digit years.
 */

// STEP 1: January 31st, 2024, 12:00 UTC. Month index 0 means January.
const d = new Date(Date.UTC(2024, 0, 31, 12, 0, 0));
console.log("1.", d.toISOString());
// COMMON MISTAKE: expecting 1 for January.
console.log("2.", d.getUTCMonth());
// getUTCDay: 0 is Sunday, so 3 is Wednesday.
console.log("3.", d.getUTCDay(), d.getUTCFullYear(), d.getUTCDate());

// STEP 2: rollover. February 31st does not exist.
// 2024 is a leap year: Feb has 29 days, so day 31 becomes March 2nd.
const e = new Date(d);
e.setUTCMonth(1);
console.log("4.", e.toISOString());

// Month 12 does not exist: it rolls into January of the next year.
console.log("5.", new Date(Date.UTC(2023, 12, 1)).toISOString());
// Day 0 means "the day before the 1st": the last day of the previous month.
console.log("6.", new Date(Date.UTC(2024, 2, 0)).getUTCDate());

// STEP 3: dates are mutable and assigned by reference.
const a = new Date(Date.UTC(2020, 0, 1));
const b = a;
b.setUTCFullYear(2021);
// INTERVIEW TIP: copy with new Date(a) before mutating (especially in React state).
console.log("7.", a.toISOString());

// STEP 4: equality. Two objects are never ===, even with the same time.
const x = new Date(0);
const y = new Date(0);
console.log("8.", x === y, x == y, +x === +y, x.getTime() === y.getTime());

// STEP 5: subtraction uses timestamps (milliseconds).
console.log("9.", new Date(5000) - new Date(2000));

// STEP 6: an invalid date does not throw. It is a Date holding NaN.
const bad = new Date("not a date");
console.log("10.", bad.getTime(), String(bad), isNaN(bad));

// STEP 7: Date.UTC maps years 0 to 99 to 1900 to 1999.
console.log("11.", new Date(Date.UTC(99, 0, 1)).getUTCFullYear());

// STEP 8: a date-only ISO string is read as UTC midnight (safe and fixed).
console.log("12.", new Date("2024-03-10").toISOString());
