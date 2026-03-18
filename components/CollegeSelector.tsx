"use client";

import { useState, useRef, useEffect } from "react";
import { COLLEGES, College } from "@/lib/data";

interface CollegeSelectorProps {
  selected: College | null;
  onSelect: (college: College | null) => void;
}

export default function CollegeSelector({ selected, onSelect }: CollegeSelectorProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const filtered = COLLEGES.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.city.toLowerCase().includes(query.toLowerCase()) ||
      c.state.toLowerCase().includes(query.toLowerCase())
  );

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSelect = (college: College) => {
    onSelect(college);
    setQuery("");
    setOpen(false);
  };

  return (
    <section className="max-w-6xl mx-auto px-6 pt-10">
      <div className="bg-white border-2 border-green-100 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-green-900 mb-1">
              <span className="w-1 h-5 bg-green-600 rounded-full inline-block" />
              Browse by College
            </h2>
            <p className="text-sm text-gray-500">
              {selected
                ? `Showing listings from ${selected.name}`
                : "Select your college to see listings from your campus"}
            </p>
          </div>
          {selected && (
            <button
              onClick={() => onSelect(null)}
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-red-500 border border-gray-200 hover:border-red-200 px-3 py-1.5 rounded-lg transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
              Clear
            </button>
          )}
        </div>

        {/* Selected pill or search input */}
        {selected ? (
          <div className="flex items-center gap-3 bg-green-50 border-2 border-green-200 rounded-xl px-4 py-3">
            <div className="w-9 h-9 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                <path d="M12 3L3 9v12h6v-6h6v6h6V9L12 3z" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-green-900 text-sm leading-tight">{selected.name}</p>
              <p className="text-xs text-green-600">{selected.city}, {selected.state}</p>
            </div>
            <div className="ml-auto">
              <span className="bg-green-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                {COLLEGES.findIndex((c) => c.id === selected.id) >= 0
                  ? `${Math.floor(Math.random() * 80) + 20} listings`
                  : ""}
              </span>
            </div>
          </div>
        ) : (
          <div ref={ref} className="relative">
            <div className="relative">
              <svg
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-green-600"
                fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
              >
                <path d="M12 3L3 9v12h6v-6h6v6h6V9L12 3z" />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
                onFocus={() => setOpen(true)}
                placeholder="Type your college name or city..."
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-green-500 focus:ring-4 focus:ring-green-50 transition-all"
              />
            </div>

            {open && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-xl z-50 max-h-60 overflow-y-auto">
                {filtered.length > 0 ? (
                  filtered.map((college) => (
                    <button
                      key={college.id}
                      onClick={() => handleSelect(college)}
                      className="w-full text-left px-4 py-3 hover:bg-green-50 flex items-center justify-between gap-3 border-b border-gray-100 last:border-0 transition-colors"
                    >
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{college.name}</p>
                        <p className="text-xs text-gray-500">{college.city}, {college.state}</p>
                      </div>
                      <svg className="w-4 h-4 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </button>
                  ))
                ) : (
                  <div className="px-4 py-6 text-center text-sm text-gray-400">
                    <p>No colleges found for "{query}"</p>
                    <p className="text-xs mt-1">Try a different name or city</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Quick-pick popular colleges */}
        {!selected && (
          <div className="mt-4">
            <p className="text-xs text-gray-400 mb-2 font-medium">Popular colleges</p>
            <div className="flex flex-wrap gap-2">
              {COLLEGES.slice(0, 6).map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleSelect(c)}
                  className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:border-green-400 hover:text-green-700 hover:bg-green-50 transition-all"
                >
                  {c.name.split(" ").slice(0, 3).join(" ")}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
