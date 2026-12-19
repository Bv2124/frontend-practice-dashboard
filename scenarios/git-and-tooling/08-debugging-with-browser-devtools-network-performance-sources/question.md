# Debugging with browser DevTools (Network, Performance, Sources)

A product list page has three user reports:

1. "After I change the filter, the list sometimes shows results from the **previous** filter."
2. "The page takes ages to show anything on my phone."
3. "Clicking 'Add to cart' freezes the page for a second."

## Task
For each report, describe which DevTools panel you open first, what you look for, and what the likely cause and fix are. Then cover the general toolkit:

- **Network:** filtering, throttling, waterfall, headers, payload, preserve log, copy as cURL, blocking a request, caching.
- **Sources:** breakpoints (line, conditional, logpoint, DOM, XHR/fetch, event listener), stepping, call stack, scope, watch, blackboxing, source maps, pause on exceptions.
- **Performance:** recording, the main thread flame chart, long tasks, layout and paint, Core Web Vitals, CPU throttling.
- Also name the Console, Elements, Application, Lighthouse and Memory panels and when each one helps.

## What a good answer covers
- A method (reproduce, hypothesise, observe, fix, verify) rather than a list of buttons.
- Concrete examples tied to the three reports.
- Real shortcuts and features, not vague "use the debugger".
