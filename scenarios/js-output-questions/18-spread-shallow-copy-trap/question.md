# Spread shallow copy trap

What does this program print? Write your prediction first, then press **Run**.

```js
const original = {
  name: "Ada",
  address: { city: "Paris" },
  tags: ["a"],
};

const copy = { ...original };
copy.name = "Bob";
copy.address.city = "Rome";
copy.tags.push("b");

console.log("1. name:", original.name);
console.log("2. city:", original.address.city);
console.log("3. tags:", original.tags.join(","));
console.log("4. same address object?", copy.address === original.address);

const people = [{ age: 20 }];
const people2 = [...people];
people2[0].age = 99;
console.log("5. array of objects:", people[0].age);

const deep = structuredClone(original);
deep.address.city = "Oslo";
console.log("6. after deep clone edit:", original.address.city, "| deep:", deep.address.city);

const updated = { ...original, address: { ...original.address, city: "Berlin" } };
console.log("7. updated:", updated.address.city, "| original:", original.address.city);
console.log("8. tags still shared?", updated.tags === original.tags);

const lossy = JSON.parse(JSON.stringify({ keep: 1, drop: undefined, fn() {}, date: new Date(0) }));
console.log("9. JSON clone:", Object.keys(lossy).join(","), "|", typeof lossy.date);
```

Predict each line. Which values on `original` changed after editing `copy`, and why? How would you really copy it?
