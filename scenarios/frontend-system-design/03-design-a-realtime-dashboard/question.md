# Design a realtime dashboard

Design an **operations dashboard** for a logistics company. It shows live KPIs (orders per minute, error rate, active drivers), a time-series chart of the last hour, and a table of the latest 50 events. Data changes many times per second. Ops staff keep it open all day on a wall screen or a laptop.

You have about 50 minutes.

## Requirements

**Functional**
- KPI cards, a line chart (last 60 minutes, 1 point per second) and a live events table.
- Users choose a time range and filters (region, service); widgets update accordingly.
- Show connection status and the age of the data ("updated 3 s ago").
- Threshold alerts: a KPI turns red when it crosses a limit.
- Users can pause the live stream to inspect, then resume.

**Non-functional**
- Up to 20 widgets and 500 messages a second per dashboard, with no UI jank (INP under 200 ms).
- Runs for days without memory growth.
- Survives network drops and laptop sleep, with no gaps in the chart.
- Accessible (not colour only, screen reader summaries without constant chatter).

## What to cover

1. Transport choice: polling, SSE, WebSocket.
2. Message format and ordering, initial snapshot plus deltas.
3. Client data layer: store, batching, windowing.
4. Rendering: charts, tables, throttling, Web Workers.
5. Reconnection and resync.
6. Accessibility, security, observability.
7. Trade-offs.

## Example scenarios

| Situation | Expected behaviour |
|---|---|
| 500 messages per second arrive | UI repaints about once per second (or per frame for the chart), not 500 times |
| Wi-Fi drops for 20 seconds | Banner says "Reconnecting...", on return the chart backfills the missing 20 s |
| User clicks Pause | Display freezes, messages keep buffering, a counter shows how many are waiting |
| Error rate passes 5 percent | The card turns red with an icon and an accessible alert, not only a colour change |
| Browser tab is hidden for an hour | No runaway buffering, data is refetched as a snapshot on return |
