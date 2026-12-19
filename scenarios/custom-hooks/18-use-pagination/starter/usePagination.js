import { useState } from "react";

// Marker used in `pageNumbers` for a gap in the page buttons.
export const DOTS = "...";

/**
 * usePagination({ totalItems, pageSize = 10, initialPage = 1, siblingCount = 1 })
 *   -> { page, totalPages, pageSize, startIndex, endIndex, hasNext, hasPrev,
 *        setPage, next, prev, first, last, pageNumbers }
 *
 * Right now it always says "page 1 of 1" so the demo lists show one page.
 */

// A helper: range(3, 6) -> [3, 4, 5, 6]
function range(from, to) {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

// TODO 4: build the page buttons.
// - slots = siblingCount * 2 + 5 (first, last, current, two gaps, siblings)
// - if totalPages <= slots, return range(1, totalPages)
// - otherwise decide whether a gap is needed on the left and/or on the right
//   and return e.g. [1, DOTS, ...range(left, right), DOTS, totalPages].
function buildPageNumbers(page, totalPages, siblingCount) {
  return range(1, totalPages);
}

export default function usePagination({ totalItems, pageSize = 10, initialPage = 1, siblingCount = 1 }) {
  // The ONLY real state is the page number.
  const [pageState, setPageState] = useState(initialPage);

  // TODO 1: derive totalPages = Math.max(1, Math.ceil(totalItems / pageSize)).
  const totalPages = 1;

  // TODO 2: clamp pageState into 1..totalPages.
  const page = 1;

  // TODO 3: derive startIndex and endIndex (end is exclusive and never above totalItems).
  const startIndex = 0;
  const endIndex = Math.min(pageSize, totalItems);

  // TODO 5: implement setPage (clamped), next, prev, first and last.
  function setPage(n) {}
  function next() {}
  function prev() {}
  function first() {}
  function last() {}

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
