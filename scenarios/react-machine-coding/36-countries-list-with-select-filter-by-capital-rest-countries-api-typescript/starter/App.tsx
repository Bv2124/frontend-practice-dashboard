import { useState } from "react";
import { css } from "./styles";

const API_URL = "https://restcountries.com/v3.1/all?fields=name,capital,flags,region";

// TODO: replace `any` with real types. Hint: capital is an ARRAY and may be missing (capital?: string[]).
// interface Country { name: { common: string }; capital?: string[]; region: string; flags: { svg?: string; png?: string; alt?: string } }
type Country = any;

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
  // TODO: type this: useState<Country[]>([]) and start empty; load the data in an effect.
  const [countries] = useState<Country[]>(FALLBACK);
  // TODO: add `selected` state (string, "" means all capitals).
  // TODO: add a loading / fallback notice state.

  // TODO: useEffect that fetches API_URL with an AbortController.
  //   - throw if !response.ok
  //   - setCountries(data) on success
  //   - on a real error use FALLBACK and show a notice
  //   - return () => controller.abort() as cleanup

  // TODO: derive `capitals`: unique, sorted. Hint: [...new Set(countries.flatMap(c => c.capital ?? []))].sort()
  const capitals: string[] = [];

  // TODO: derive `visible`: filter countries whose capital array includes the selected capital.
  const visible = countries;

  return (
    <main className="card">
      <style>{css}</style>
      <h1>Countries</h1>
      <label htmlFor="capital">Capital</label>
      {/* TODO: make this a controlled select (value + typed onChange) */}
      <select id="capital">
        <option value="">All capitals</option>
        {capitals.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <p className="count">
        Showing {visible.length} of {countries.length} countries
      </p>

      <ul className="list">
        {visible.map((c) => (
          <li className="row" key={c.name.common}>
            <img src={c.flags.svg} alt={c.flags.alt ?? `Flag of ${c.name.common}`} width={40} height={27} />
            <div>
              <strong>{c.name.common}</strong>
              {/* TODO: show the capital(s), or "No capital" when missing */}
              <span>{c.region}</span>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
