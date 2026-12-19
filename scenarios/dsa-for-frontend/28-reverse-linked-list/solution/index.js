/**
 * WHAT:  Reverse a singly linked list in place (iterative and recursive).
 * WHY:   The classic pointer question. It shows if you can manipulate
 *        references without losing part of the data structure.
 * HOW:
 *   1. Brute force: copy values to an array, rebuild the list reversed
 *      (O(n) extra space, and it creates new nodes).
 *   2. Better: walk once with prev / curr / next and flip each pointer.
 *   3. After the loop prev is the new head.
 *   4. Recursive: reverse the tail first, then hook the head on the end.
 * EDGE CASES: empty list, single node, two nodes, long list.
 * COMPLEXITY: iterative O(n) time, O(1) space. recursive O(n) time, O(n) stack.
 */
import assert from "node:assert";

class ListNode {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

// Helper: build a list from an array. fromArray([1, 2, 3]) is 1 -> 2 -> 3.
function fromArray(values) {
  let head = null;
  // Build from the back so every new node can point at the list built so far.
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
  // STEP 1: prev is the already reversed part (starts empty). curr is the node to fix.
  // Analogy: people in a line letting go of the one in front and grabbing the one behind.
  let prev = null;
  let curr = head;

  while (curr !== null) {
    // STEP 2: save the rest of the list BEFORE we break the link.
    // COMMON MISTAKE: writing curr.next = prev first loses the remaining nodes.
    const next = curr.next;

    // STEP 3: flip the pointer to look backwards.
    curr.next = prev;

    // STEP 4: advance both references by one node.
    prev = curr;
    curr = next;
  }

  // STEP 5: curr fell off the end, so prev is the last node we visited: the new head.
  // INTERVIEW TIP: an empty list returns null here without any special case.
  return prev;
}

function reverseListRecursive(head) {
  // Base case: nothing to reverse for an empty list or a single node.
  if (head === null || head.next === null) return head;

  // Reverse everything after head. `newHead` is the old tail.
  const newHead = reverseListRecursive(head.next);

  // head.next is now the LAST node of the reversed rest: hook head after it.
  head.next.next = head;
  // COMMON MISTAKE: forgetting this line leaves a two node cycle.
  head.next = null;

  return newHead;
}

// ---------- demo and checks ----------
const show = (label, head) => console.log(label, JSON.stringify(toArray(head)));
show("1. reverse 1-2-3-4:", reverseList(fromArray([1, 2, 3, 4])));
show("2. reverse 1-2:", reverseList(fromArray([1, 2])));
show("3. reverse single:", reverseList(fromArray([7])));
show("4. reverse empty:", reverseList(null));
show("5. recursive 1-2-3:", reverseListRecursive(fromArray([1, 2, 3])));

assert.deepStrictEqual(toArray(reverseList(fromArray([1, 2, 3, 4]))), [4, 3, 2, 1]);
assert.deepStrictEqual(toArray(reverseList(fromArray([1, 2]))), [2, 1]);
assert.deepStrictEqual(toArray(reverseList(fromArray([7]))), [7]);
assert.strictEqual(reverseList(null), null);
assert.deepStrictEqual(toArray(reverseList(fromArray([1, 1, 2, 2, 3]))), [3, 2, 2, 1, 1]);
assert.deepStrictEqual(toArray(reverseList(fromArray([-1, 0, "a"]))), ["a", 0, -1]);

assert.deepStrictEqual(toArray(reverseListRecursive(fromArray([1, 2, 3, 4]))), [4, 3, 2, 1]);
assert.deepStrictEqual(toArray(reverseListRecursive(fromArray([5]))), [5]);
assert.strictEqual(reverseListRecursive(null), null);

// It must reuse the same nodes: the old head becomes the new tail.
const original = fromArray([1, 2, 3]);
const reversed = reverseList(original);
assert.strictEqual(reversed.value, 3);
assert.strictEqual(original.value, 1);
assert.strictEqual(original.next, null); // old head is the tail now, no cycle

// Reversing twice gives the original order back (long list).
const values = Array.from({ length: 5000 }, (_, i) => i);
assert.deepStrictEqual(toArray(reverseList(reverseList(fromArray(values)))), values);

console.log("6. all checks passed");
