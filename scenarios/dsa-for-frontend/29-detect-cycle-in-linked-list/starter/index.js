/**
 * Detect a cycle in a linked list with two pointers (Floyd's algorithm).
 * Read question.md for the rules. The demo at the bottom prints results.
 */

class ListNode {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

// Helper: build a list from an array. fromArray([1, 2, 3]) is 1 -> 2 -> 3.
function fromArray(values) {
  let head = null;
  for (let i = values.length - 1; i >= 0; i--) {
    head = new ListNode(values[i], head);
  }
  return head;
}

// Helper: like fromArray, but the last node links back to the node at index `pos`.
function fromArrayWithCycle(values, pos) {
  const head = fromArray(values);
  if (head === null || pos < 0) return head;
  let tail = head;
  let target = head;
  for (let i = 0; i < pos; i++) target = target.next;
  while (tail.next !== null) tail = tail.next;
  tail.next = target;
  return head;
}

function hasCycle(head) {
  // TODO: slow and fast both start at head.
  // TODO: while fast and fast.next exist: slow moves 1 step, fast moves 2 steps.
  // TODO: if slow === fast return true. If the loop ends, return false.
  return undefined;
}

function findCycleStart(head) {
  // TODO: find the meeting point like in hasCycle.
  // TODO: then move one pointer back to head and advance both by 1 until they meet.
  return undefined;
}

// ---------- demo (do not change) ----------
const cyclic = fromArrayWithCycle([3, 2, 0, -4], 1);
console.log("1. cycle back to index 1 (expect true):", hasCycle(cyclic));
console.log("2. two nodes, back to head (expect true):", hasCycle(fromArrayWithCycle([1, 2], 0)));
console.log("3. self loop (expect true):", hasCycle(fromArrayWithCycle([1], 0)));
console.log("4. no cycle (expect false):", hasCycle(fromArray([1, 2, 3])));
console.log("5. empty (expect false):", hasCycle(null));
const start = findCycleStart(cyclic);
console.log("6. cycle starts at value (expect 2):", start ? start.value : start);
console.log("7. no cycle start (expect null):", findCycleStart(fromArray([1, 2, 3])));
