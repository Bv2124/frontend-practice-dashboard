/**
 * Reverse a singly linked list, iteratively and recursively.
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

// Helper: turn a list back into an array so we can print it.
function toArray(head) {
  const result = [];
  for (let node = head; node !== null; node = node.next) {
    result.push(node.value);
  }
  return result;
}

function reverseList(head) {
  // TODO: keep prev = null and curr = head.
  // TODO: loop: save curr.next, point curr.next to prev, move prev and curr forward.
  // TODO: return prev (the new head).
  return head;
}

function reverseListRecursive(head) {
  // TODO: base case: empty list or one node -> return head.
  // TODO: reverse the rest, then make head.next.next = head and head.next = null.
  return head;
}

// ---------- demo (do not change) ----------
const show = (label, head) => console.log(label, JSON.stringify(toArray(head)));
show("1. reverse 1-2-3-4 (expect [4,3,2,1]):", reverseList(fromArray([1, 2, 3, 4])));
show("2. reverse 1-2 (expect [2,1]):", reverseList(fromArray([1, 2])));
show("3. reverse single (expect [7]):", reverseList(fromArray([7])));
show("4. reverse empty (expect []):", reverseList(null));
show("5. recursive 1-2-3 (expect [3,2,1]):", reverseListRecursive(fromArray([1, 2, 3])));
