# Design a realtime dashboard

**A realtime dashboard is a snapshot plus a stream of deltas, pushed over SSE or WebSocket, buffered and batched on the client, and rendered at a human-friendly rate.** The core idea is to decouple the rate data arrives from the rate the UI repaints.

## Analogy
A **radio newsroom**. Reporters (the server) call in constantly, but an editor (the batching layer) collects the calls and the presenter (the UI) reads a clean summary every few seconds. If the phone line drops, the editor asks the reporters for what was missed before going on air again.

## Transport choice

| | Polling | Server-Sent Events | WebSocket |
|---|---|---|---|
| Direction | Client asks | Server to client | Both |
| Protocol | HTTP | HTTP, `text/event-stream` | Upgraded TCP |
| Auto reconnect | Not applicable | Built in, `Last-Event-ID` resume | You write it |
| Works through proxies | Always | Mostly (watch buffering) | Sometimes blocked |
| Binary | Yes | Text only | Yes |
| Fit here | Fallback | **Best for one-way metrics** | When the client also sends often |

Choice: **SSE** (or WebSocket if the company already runs a gateway), with long-polling fallback. Commands such as changing filters go through ordinary HTTP requests. Mention HTTP/2 multiplexing so the per-origin connection limit of HTTP/1.1 (6) does not bite.

## Architecture

```mermaid
flowchart LR
  subgraph Server
    BUS[Metrics bus] --> GW[Stream gateway]
    SNAP[Snapshot API]
  end
  GW -->|SSE or WebSocket deltas| CONN[Connection manager]
  SNAP -->|initial state| STORE
  CONN --> BUF[Message buffer]
  BUF -->|flush each 250 ms or frame| STORE[Normalised store]
  STORE --> KPI[KPI cards]
  STORE --> CHART[Chart, canvas]
  STORE --> TABLE[Events table]
  CONN -->|status| BANNER[Connection banner]
```

**Component tree**

```
<DashboardPage>
  <ConnectionBanner />        connecting, live, reconnecting, stale
  <FiltersBar />              range, region, service (URL state)
  <KpiGrid>  <KpiCard /> x N  each subscribes to one metric slice
  <TimeSeriesChart />         canvas or SVG, windowed data
  <EventsTable />             latest 50, ring buffer
```

## Data protocol

1. **Snapshot**: `GET /api/dashboard?range=1h&region=eu` returns current KPIs, history and a `seq` (sequence number).
2. **Subscribe**: `GET /api/stream?region=eu&fromSeq=18342` (SSE). Each event: `{ seq, ts, type: "metric" | "event", key, value }`.
3. Client checks `seq`: if it sees a gap (18345 after 18342), it fetches `GET /api/dashboard/delta?fromSeq=18342` to fill it. Duplicates and out-of-order messages are dropped by `seq`.
4. On reconnect, `Last-Event-ID` (SSE) or `fromSeq` resumes from the last seen message. If the server cannot resume (too old), it sends a `reset` event and the client reloads the snapshot.

## State and batching

Do not call `setState` per message; at 500 per second React would thrash. Put incoming messages in a mutable buffer (outside React) and flush on a timer or frame:

```js
const buffer = [];
source.onmessage = (e) => buffer.push(JSON.parse(e.data));

setInterval(() => {
  if (buffer.length === 0 || paused) return;
  const batch = buffer.splice(0);          // take everything
  store.applyBatch(batch);                 // one state update, one render
}, 250);
```

- Store (Zustand or Redux with selectors, or `useSyncExternalStore`): metrics keyed by name, so a KPI card subscribes to only `selectMetric("errorRate")` and re-renders only when its own value changes.
- **Ring buffers** with a fixed capacity: 3600 points for the chart, 50 for the table. Memory is constant over days.
- Coalesce: for gauges, keep only the latest value per key in a batch; for counters, sum them.
- **Pause**: stop flushing, keep buffering (cap it), and show "37 updates waiting"; Resume flushes or jumps to a fresh snapshot.
- Heavy work (parsing a big binary stream, downsampling) goes to a **Web Worker**, which posts compact batches to the main thread.

## Rendering

- KPI cards: tiny memoised components; animate numbers with CSS, not JS timers.
- Chart: **canvas** (uPlot, Chart.js, ECharts) for thousands of points, SVG only for small charts. Downsample to the pixel width (LTTB algorithm) so 100k points never reach the screen. Draw in `requestAnimationFrame` only when data changed.
- Table: fixed 50 rows with stable keys (`event.id`), new row inserted at the top, no animation storm. Virtualise if the limit grows.
- Pause rendering when `document.hidden` (Page Visibility API) and refetch a snapshot on return, instead of buffering an hour of messages.

## Reconnection

```js
let attempt = 0;
function connect() {
  const es = new EventSource(`/api/stream?fromSeq=${lastSeq}`);
  es.onopen = () => { attempt = 0; setStatus("live"); };
  es.onerror = () => {
    es.close();
    setStatus("reconnecting");
    const delay = Math.min(30000, 1000 * 2 ** attempt++) * (0.5 + Math.random() / 2); // backoff with jitter
    setTimeout(connect, delay);
  };
}
```

- **Exponential backoff with jitter** avoids a thundering herd when the server restarts.
- Heartbeat: server sends a comment or `ping` every 15 s; if nothing arrives for 45 s the client treats the connection as dead (proxies can silently drop idle connections).
- Mark data **stale** when no update is seen for N seconds, grey the cards and show the timestamp, so nobody trusts frozen numbers.
- Listen for `online` and `visibilitychange` events to reconnect immediately.

## Accessibility
- Alert state uses an icon and text as well as colour; set `role="status"` for the connection banner and `role="alert"` only for new threshold breaches (not every update).
- Do not make the whole dashboard `aria-live`: announce summaries on change thresholds or on request ("Error rate 6 percent, above limit").
- Charts get a text summary and a data table alternative; respect `prefers-reduced-motion`.
- Provide a Pause control, which also helps people who need more time to read.

## Security and operations
- Authenticate the stream (cookie or short-lived token; browsers cannot set headers on `EventSource`, so use cookies or a polyfill/fetch streaming).
- Authorise per region on the server, never trust client filters.
- Log client metrics: reconnect count, message lag (`now - ts`), dropped frames. Alert on lag, not only on errors.
- Many tabs: share one connection with a `SharedWorker` or `BroadcastChannel` leader tab, so the server sees one stream per user.

## Trade-offs

| Decision | Pros | Cons |
|---|---|---|
| SSE vs WebSocket | Simple, auto reconnect, cacheable infra | One-way, text only |
| Batch every 250 ms | Smooth, cheap | Up to 250 ms extra latency |
| Canvas chart | Handles huge series | No DOM per point, needs own a11y layer |
| Snapshot plus deltas | Correct after gaps | Needs sequence numbers on the server |
| Ring buffers | Bounded memory | History beyond the window needs an API call |

## Key points
- Decouple arrival rate from render rate: buffer, batch, flush.
- Snapshot plus ordered deltas with sequence numbers gives correctness across reconnects.
- Selector based subscriptions so one metric change re-renders one card.
- Bounded ring buffers and downsampling keep memory and CPU flat.
- Always show connection state and data age.
- Backoff with jitter and heartbeat detection.

## What to say in the interview
"For one-way metrics I would use SSE with a snapshot endpoint, because it reconnects on its own and resumes with `Last-Event-ID`. Messages carry sequence numbers so the client can detect gaps and backfill. They go into a buffer outside React and flush every 250 ms into a normalised store, where each card subscribes only to its own metric. The chart is canvas based with downsampling and a ring buffer so memory stays flat for days. I show connection state and data age, reconnect with exponential backoff and jitter, and offer a pause button. The trade-off is a small display latency in exchange for a smooth, predictable UI."

## Common mistakes
- Calling `setState` for every message.
- Unbounded arrays of data points (slow memory leak).
- Rendering 100,000 points as SVG nodes.
- No snapshot, so any dropped connection leaves a hole in the data.
- Reconnecting immediately in a tight loop with no backoff.
- Showing stale numbers with no indicator.
- Using colour alone for alerts, or live-announcing every update to screen readers.

## Common follow-up questions
- How would you let users scrub back in time and compare with yesterday?
- How would you downsample a long time range on the server and the client?
- How would you share one connection between several tabs?
- How would you test gap detection and out-of-order delivery?
- When would you move from SSE to WebSocket?
