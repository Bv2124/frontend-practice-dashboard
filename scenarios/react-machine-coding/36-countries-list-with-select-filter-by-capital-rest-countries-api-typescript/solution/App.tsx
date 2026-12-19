/**
 * WHAT:  A typed countries list loaded from the public REST Countries API, with a
 *        <select> that filters by capital city. An embedded fallback keeps it working offline.
 * WHY:   Tests TypeScript at the API boundary, fetch error handling (response.ok),
 *        effect cleanup with AbortController, and derived state (no stored filtered list).
 * HOW:
 *   1. Type the response (capital is an optional ARRAY).
 *   2. useEffect fetches with an AbortController; non-OK or network errors use FALLBACK.
 *   3. capitals = unique, sorted capitals derived with useMemo.
 *   4. visible = countries filtered by the controlled select value.
 * EDGE CASES: missing capital, several capitals, request aborted on unmount, offline.
 * API: https://restcountries.com/v3.1/all?fields=name,capital,flags,region (free, no key)
 */
import { useEffect, useMemo, useState, type ChangeEvent } from "react";
import { css } from "./styles";

const API_URL = "https://restcountries.com/v3.1/all?fields=name,capital,flags,region";

// STEP 1: type the boundary. The compiler now knows `capital` may be undefined.
interface Country {
  name: { common: string };
  capital?: string[];
  region: string;
  flags: { svg?: string; png?: string; alt?: string };
}

// A union of literals is safer than two booleans that could disagree.
type Status = "loading" | "live" | "fallback";

// Tiny flag drawn as an inline SVG data URI (no network needed).
function stripes(a: string, b: string, c: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="27"><rect width="40" height="9" fill="${a}"/><rect y="9" width="40" height="9" fill="${b}"/><rect y="18" width="40" height="9" fill="${c}"/></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Used when the live API is unavailable, so the UI always works.
const FALLBACK: Country[] = [
  { name: { common: "France" }, capital: ["Paris"], region: "Europe", flags: { svg: stripes("#1d4ed8", "#ffffff", "#dc2626"), alt: "France" } },
  { name: { common: "Germany" }, capital: ["Berlin"], region: "Europe", flags: { svg: stripes("#111111", "#dc2626", "#facc15"), alt: "Germany" } },
  { name: { common: "Italy" }, capital: ["Rome"], region: "Europe", flags: { svg: stripes("#16a34a", "#ffffff", "#dc2626"), alt: "Italy" } },
  { name: { common: "India" }, capital: ["New Delhi"], region: "Asia", flags: { svg: stripes("#f97316", "#ffffff", "#16a34a"), alt: "India" } },
  { name: { common: "Japan" }, capital: ["Tokyo"], region: "Asia", flags: { svg: stripes("#ffffff", "#dc2626", "#ffffff"), alt: "Japan" } },
  { name: { common: "Brazil" }, capital: ["Brasilia"], region: "Americas", flags: { svg: stripes("#16a34a", "#facc15", "#1d4ed8"), alt: "Brazil" } },
  { name: { common: "Egypt" }, capital: ["Cairo"], region: "Africa", flags: { svg: stripes("#dc2626", "#ffffff", "#111111"), alt: "Egypt" } },
  { name: { common: "Antarctica" }, region: "Antarctic", flags: { svg: stripes("#bfdbfe", "#ffffff", "#bfdbfe"), alt: "Antarctica" } },
];

export default function App() {
  // STEP 2: state. Only three things. Everything else is derived.
  const [countries, setCountries] = useState<Country[]>([]);
  const [selected, setSelected] = useState<string>(""); // "" = all capitals
  const [status, setStatus] = useState<Status>("loading");

  // STEP 3: load the data once.
  useEffect(() => {
    // Analogy: AbortController is a "cancel the order" button for a request in flight.
    const controller = new AbortController();

    async function load(): Promise<void> {
      try {
        const response = await fetch(API_URL, { signal: controller.signal });
        // COMMON MISTAKE: fetch does NOT reject on 404/500. Check response.ok yourself.
        if (!response.ok) throw new Error(`Request failed with ${response.status}`);
        // INTERVIEW TIP: this cast is a promise to the compiler, not a runtime check.
        // In production validate the shape (zod) before trusting it.
        const data = (await response.json()) as Country[];
        setCountries(data);
        setStatus("live");
      } catch (error) {
        // Aborting on unmount is normal, not an error. Do not touch state then.
        if (error instanceof DOMException && error.name === "AbortError") return;
        setCountries(FALLBACK);
        setStatus("fallback");
      }
    }

    void load();
    // Cleanup: also protects against StrictMode's double effect and late responses.
    return () => controller.abort();
  }, []);

  // STEP 4: derived data. No useState + useEffect to keep these in sync.
  const capitals = useMemo<string[]>(() => {
    // flatMap + `?? []` handles countries without a capital in one go.
    const unique = new Set(countries.flatMap((c) => c.capital ?? []));
    return [...unique].sort((a, b) => a.localeCompare(b));
  }, [countries]);

  const visible = useMemo<Country[]>(
    () => (selected ? countries.filter((c) => c.capital?.includes(selected)) : countries),
    [countries, selected]
  );

  // Typed event: the compiler knows e.target.value is a string.
  function handleChange(event: ChangeEvent<HTMLSelectElement>): void {
    setSelected(event.target.value);
  }

  return (
    <main className="card">
      <style>{css}</style>
      <h1>Countries</h1>

      <label htmlFor="capital">Capital</label>
      <select id="capital" value={selected} onChange={handleChange} disabled={status === "loading"}>
        <option value="">All capitals</option>
        {capitals.map((capital) => (
          <option key={capital} value={capital}>
            {capital}
          </option>
        ))}
      </select>

      {status === "fallback" && (
        <p className="notice" role="status">
          Could not load live data, showing offline sample.
        </p>
      )}

      {status === "loading" ? (
        <p className="count" role="status">
          Loading countries...
        </p>
      ) : (
        <>
          <p className="count" aria-live="polite">
            Showing {visible.length} of {countries.length} countries
          </p>
          <ul className="list">
            {visible.map((c) => (
              // COMMON MISTAKE: key={index}. The common name is unique and stable here.
              <li className="row" key={c.name.common}>
                <img
                  src={c.flags.svg ?? c.flags.png}
                  alt={c.flags.alt ?? `Flag of ${c.name.common}`}
                  width={40}
                  height={27}
                  loading="lazy"
                />
                <div>
                  <strong>{c.name.common}</strong>
                  <span>
                    {c.capital && c.capital.length > 0 ? c.capital.join(", ") : "No capital"} · {c.region}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}
