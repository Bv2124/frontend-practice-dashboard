/**
 * WHAT:  usePagination({ totalItems, pageSize, initialPage, siblingCount })
 *        returns the current page, the slice bounds, navigation helpers and a
 *        list of page buttons with "..." gaps.
 * WHY:   A very common UI. It tests derived state, clamping, off-by-one care
 *        and a small algorithm (the ellipsis range).
 * HOW:
 *   1. Keep ONLY the page number in state.
 *   2. Derive totalPages, the clamped page, startIndex and endIndex.
 *   3. Navigation helpers clamp the target page.
 *   4. buildPageNumbers shows first, last, current and its siblings.
 * EDGE CASES: 0 items, page beyond the end after the list shrinks, page size
 *             change, very few pages (no gaps), first/last page boundaries.
 * COMPLEXITY: O(siblingCount) to build the buttons, O(1) for everything else.
 */
import { useState } from "react";

// Marker used in `pageNumbers` for a gap in the page buttons.
export const DOTS = "...";

// range(3, 6) -> [3, 4, 5, 6]
function range(from, to) {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

// STEP 1: the page buttons.
// INTERVIEW TIP: always render the same NUMBER of slots (siblingCount * 2 + 5),
// otherwise the pager changes width and jumps while you click through pages.
function buildPageNumbers(page, totalPages, siblingCount) {
  const slots = siblingCount * 2 + 5; // first + last + current + 2 gaps + siblings

  // Few pages: there is no room for gaps, so show everything.
  if (totalPages <= slots) {
    return range(1, totalPages);
  }

  const left = Math.max(page - siblingCount, 1);
  const right = Math.min(page + siblingCount, totalPages);

  // A gap only makes sense if it hides at least one page.
  const showLeftDots = left > 2;
  const showRightDots = right < totalPages - 1;

  // Near the start: 1 2 3 4 5 ... last
  if (!showLeftDots && showRightDots) {
    return [...range(1, 3 + 2 * siblingCount), DOTS, totalPages];
  }
  // Near the end: 1 ... n-4 n-3 n-2 n-1 n
  if (showLeftDots && !showRightDots) {
    return [1, DOTS, ...range(totalPages - (2 + 2 * siblingCount), totalPages)];
  }
  // In the middle: 1 ... 9 10 11 ... last
  return [1, DOTS, ...range(left, right), DOTS, totalPages];
}

export default function usePagination({ totalItems, pageSize = 10, initialPage = 1, siblingCount = 1 }) {
  // STEP 2: the only state is the page the user asked for.
  // COMMON MISTAKE: also storing totalPages / startIndex in state. They would
  // go stale as soon as totalItems or pageSize change.
  const [pageState, setPageState] = useState(initialPage);

  // STEP 3: derived values.
  // Math.max(1, ...) avoids "page 1 of 0" when the list is empty.
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  // Clamp on READ. If a filter shrinks the list, we never show page 7 of 3.
  // This needs no effect and no extra render.
  const page = Math.min(Math.max(pageState, 1), totalPages);

  // Slice bounds. endIndex is exclusive, so items.slice(startIndex, endIndex) works.
  // COMMON MISTAKE: off-by-one. Pages are 1-based, array indexes are 0-based.
  const startIndex = (page - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalItems);

  // STEP 4: navigation. Everything goes through setPage, which clamps.
  function setPage(n) {
    setPageState(Math.min(Math.max(Math.trunc(Number(n)) || 1, 1), totalPages));
  }
  // Use `page` (the clamped one) as the base, not the raw state.
  function next() {
    setPage(page + 1);
  }
  function prev() {
    setPage(page - 1);
  }
  function first() {
    setPage(1);
  }
  function last() {
    setPage(totalPages);
  }

  return {
    page,
    totalPages,
    pageSize,
    startIndex,
    endIndex,
    hasNext: page < totalPages,
    hasPrev: page > 1,
    setPage,
    next,
    prev,
    first,
    last,
    pageNumbers: buildPageNumbers(page, totalPages, siblingCount),
  };
}
