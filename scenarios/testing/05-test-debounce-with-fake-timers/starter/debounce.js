// debounce(fn, delay): run `fn` only after `delay` ms have passed with no new call.
// The returned function also has a .cancel() method.
export function debounce(fn, delay) {
  let timerId;

  function debounced(...args) {
    // Every new call throws away the pending one and starts the countdown again.
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      timerId = undefined;
      fn.apply(this, args); // use the LAST arguments
    }, delay);
  }

  debounced.cancel = () => {
    clearTimeout(timerId);
    timerId = undefined;
  };

  return debounced;
}
