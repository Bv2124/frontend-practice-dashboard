# Lifting state up

Two inputs, **Celsius** and **Fahrenheit**, must always show the same temperature. Typing in one updates the other.

## Requirements
1. Keep `TemperatureInput` as a reusable, **controlled** component (props: `scale`, `value`, `onChange`). It must not have its own state.
2. `App` owns the state. Store only what the user typed (`value`) and which scale it came from (`scale`).
3. Derive the other input's value during render with `convert(...)` (provided). Round to 2 decimals. Empty or invalid input gives an empty string.
4. Show a verdict below: `Water boils` if the temperature is 100 C or more, otherwise `Water does not boil`.

## Expected behaviour
| Type | Celsius shows | Fahrenheit shows | Verdict |
|---|---|---|---|
| `100` in Celsius | `100` | `212` | Water boils |
| `32` in Fahrenheit | `0` | `32` | Water does not boil |
| clear Celsius | empty | empty | Water does not boil |
| `abc` in Celsius | `abc` stays as typed | empty | Water does not boil |

> The only truth lives in one place. Everything else is calculated.
