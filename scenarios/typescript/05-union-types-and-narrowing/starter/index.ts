interface Fish {
  swim: () => string;
}
interface Bird {
  fly: () => string;
}

// TODO 1: type `id` as `string | number`, then narrow with typeof.
// string: trim + upper-case. number: pad with zeros to 4 digits (String(id).padStart(4, "0")).
function formatId(id: any): string {
  return String(id);
}

// TODO 2: type `value` as `string | string[] | null | undefined` and handle each case.
function describe(value: any): string {
  return "unknown";
}

// TODO 3: type `when` as `Date | number | string`.
// Date -> toISOString(). number -> new Date(ms).toISOString(). string -> unchanged.
function formatWhen(when: any): string {
  return String(when);
}

// TODO 4: type `pet` as `Fish | Bird` and use the `in` operator to pick swim() or fly().
function move(pet: any): string {
  return "not moving";
}

const fish: Fish = { swim: () => "swims" };
const bird: Bird = { fly: () => "flies" };

console.log("1. formatId:", formatId("  ab12 "), formatId(7));
console.log("2. describe:", describe(null), "|", describe("hi"), "|", describe(["a", "b"]));
console.log("3. formatWhen:", formatWhen(0), "|", formatWhen(new Date(86_400_000)), "|", formatWhen("later"));
console.log("4. move:", move(fish), "|", move(bird));

export {};
