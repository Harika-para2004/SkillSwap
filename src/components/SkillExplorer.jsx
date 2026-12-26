import { useEffect, useState } from "react";
import { categories, skills } from "../skills.js";
import SkillCard from "./SkillCard.jsx";

// Read the starting filters from the address bar, so a filtered view can be shared.
function readFilters() {
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");
  return {
    query: params.get("q") ?? "",
    category: categories.includes(category) ? category : "All",
  };
}

export default function SkillExplorer({ onPick }) {
  const [{ query, category }, setFilters] = useState(readFilters);

  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (category !== "All") params.set("category", category);
    const search = params.toString();
    const url = window.location.pathname + (search ? `?${search}` : "") + window.location.hash;
    window.history.replaceState(null, "", url);
  }, [query, category]);

  const text = query.trim().toLowerCase();
  const results = skills.filter(
    (s) =>
      (category === "All" || s.category === category) &&
      `${s.name} ${s.category} ${s.description}`.toLowerCase().includes(text)
  );

  return (
    <section id="skills">
      <div className="wrap">
        <h2>Find a skill</h2>
        <p>Search by name or topic, or pick a category.</p>
        <div className="tools">
          <input
            type="search"
            aria-label="Search skills"
            placeholder="Try “video” or “speaking”"
            value={query}
            onChange={(e) => setFilters({ category, query: e.target.value })}
          />
          <div className="chips" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button key={c} type="button" className="chip" aria-pressed={c === category} onClick={() => setFilters({ query, category: c })}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <p className="count" aria-live="polite">Showing {results.length} of {skills.length} skills</p>
        {results.length > 0 ? (
          <div className="grid">
            {results.map((s) => <SkillCard key={s.name} skill={s} onPick={onPick} />)}
          </div>
        ) : (
          <div className="empty">
            <p>No skills match that search. Try a shorter word, or clear the filters to see everything.</p>
            <button type="button" className="btn" onClick={() => setFilters({ query: "", category: "All" })}>Clear filters</button>
          </div>
        )}
      </div>
    </section>
  );
}
