/**
 * WHAT:  hasCycle(head) and findCycleStart(head) using Floyd's tortoise and hare.
 * WHY:   Tests pointer reasoning and whether you can beat an O(n) memory
 *        solution (a Set of visited nodes) with O(1) memory.
 * HOW:
 *   1. Brute force: store each visited node in a Set; seeing one twice = cycle.
 *   2. Better: slow moves 1 step, fast moves 2 steps.
 *   3. If there is a cycle, fast catches slow inside it. If not, fast hits null.
 *   4. To find the entry node: reset one pointer to head, move both by 1.
 * EDGE CASES: empty list, one node (with and without a self loop), cycle at the
 *             head, cycle at the tail, no cycle.
 * COMPLEXITY: O(n) time, O(1) space.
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

// Brute force version, kept for comparison. O(n) time, O(n) space.
function hasCycleWithSet(head) {
  const seen = new Set();
  for (let node = head; node !== null; node = node.next) {
    if (seen.has(node)) return true; // same node object seen twice
    seen.add(node);
  }
  return false;
}

// Returns the node where slow and fast meet inside the cycle, or null.
function meetingPoint(head) {
  // STEP 1: both pointers start at the head.
  // Analogy: two runners; on a circular track the fast one laps the slow one.
  let slow = head;
  let fast = head;

  // STEP 2: fast needs two nodes ahead of it. Check BOTH before moving.
  // COMMON MISTAKE: `while (fast.next.next)` crashes on short lists.
  while (fast !== null && fast.next !== null) {
    slow = slow.next; // 1 step
    fast = fast.next.next; // 2 steps

    // STEP 3: they can only be at the same node if the path loops.
    // INTERVIEW TIP: compare node references (===), never the values.
    if (slow === fast) return slow;
  }

  // fast reached the end of the list: there is no cycle.
  return null;
}

function hasCycle(head) {
  return meetingPoint(head) !== null;
}

function findCycleStart(head) {
  const meet = meetingPoint(head);
  if (meet === null) return null;

  // STEP 4: distance from head to the cycle start equals the distance from the
  // meeting point to the cycle start (going around). So walk both by 1.
  let fromHead = head;
  let fromMeet = meet;
  while (fromHead !== fromMeet) {
    fromHead = fromHead.next;
    fromMeet = fromMeet.next;
  }
  return fromHead;
}

// ---------- demo and checks ----------
const cyclic = fromArrayWithCycle([3, 2, 0, -4], 1);
console.log("1. cycle back to index 1:", hasCycle(cyclic));
console.log("2. two nodes, back to head:", hasCycle(fromArrayWithCycle([1, 2], 0)));
console.log("3. self loop:", hasCycle(fromArrayWithCycle([1], 0)));
console.log("4. no cycle:", hasCycle(fromArray([1, 2, 3])));
console.log("5. empty:", hasCycle(null));
const start = findCycleStart(cyclic);
console.log("6. cycle starts at value:", start ? start.value : start);
console.log("7. no cycle start:", findCycleStart(fromArray([1, 2, 3])));

assert.strictEqual(hasCycle(cyclic), true);
assert.strictEqual(hasCycle(fromArrayWithCycle([1, 2], 0)), true);
assert.strictEqual(hasCycle(fromArrayWithCycle([1], 0)), true);
assert.strictEqual(hasCycle(fromArrayWithCycle([1, 2, 3, 4, 5], 4)), true); // cycle only at the tail
assert.strictEqual(hasCycle(fromArray([1, 2, 3])), false);
assert.strictEqual(hasCycle(fromArray([1])), false);
assert.strictEqual(hasCycle(null), false);

// Same values on different nodes is NOT a cycle.
assert.strictEqual(hasCycle(fromArray([1, 1, 1, 1])), false);

// findCycleStart returns the exact node (reference), not just an equal value.
assert.strictEqual(findCycleStart(cyclic), cyclic.next);
const headCycle = fromArrayWithCycle([1, 2], 0);
assert.strictEqual(findCycleStart(headCycle), headCycle);
const selfLoop = fromArrayWithCycle([9], 0);
assert.strictEqual(findCycleStart(selfLoop), selfLoop);
assert.strictEqual(findCycleStart(fromArray([1, 2, 3])), null);
assert.strictEqual(findCycleStart(null), null);

// Large lists: Floyd must agree with the Set based version.
const values = Array.from({ length: 20000 }, (_, i) => i);
for (const pos of [-1, 0, 1, 9999, 19999]) {
  const list = fromArrayWithCycle(values, pos);
  assert.strictEqual(hasCycle(list), pos !== -1);
  assert.strictEqual(hasCycle(list), hasCycleWithSet(list));
  if (pos !== -1) {
    let expected = list;
    for (let i = 0; i < pos; i++) expected = expected.next;
    assert.strictEqual(findCycleStart(list), expected);
  }
}

console.log("8. all checks passed");
