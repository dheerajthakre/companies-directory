import React, { useEffect, useState } from "react";
import CompanyCard from "../components/CompanyCard";

export default function Directory() {
  const [companies, setCompanies] = useState([]);
  const [query, setQuery] = useState("");
  const [industry, setIndustry] = useState("All");
  const [location, setLocation] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/companies.json")
      .then((res) => res.json())
      .then((data) => setCompanies(data))
      .catch(() => console.error("Failed to load data"))
      .finally(() => setLoading(false));
  }, []);

  const filtered = companies.filter((c) => {
    return (
      (industry === "All" || c.industry === industry) &&
      (location === "All" || c.location === location) &&
      c.name.toLowerCase().includes(query.toLowerCase())
    );
  });

  const industries = ["All", ...new Set(companies.map((c) => c.industry))];
  const locations = ["All", ...new Set(companies.map((c) => c.location))];

  return (
    <div className="p-6">
      <header className="max-w-6xl py-8">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          Companies Directory
        </h1>
      </header>

      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="text"
          placeholder="Search by name..."
          className="border rounded px-3 py-2"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select className="border rounded px-3 py-2" value={industry} onChange={(e) => setIndustry(e.target.value)}>
          {industries.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
        <select className="border rounded px-3 py-2" value={location} onChange={(e) => setLocation(e.target.value)}>
          {locations.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((c) => (
            <CompanyCard key={c.id} company={c} />
          ))}
        </div>
      )}
    </div>
  );
}
