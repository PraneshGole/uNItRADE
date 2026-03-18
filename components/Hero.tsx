"use client";

import { useState } from "react";

interface HeroProps {
  collegeName?: string;
  onSearch: (query: string) => void;
}

export default function Hero({ collegeName, onSearch }: HeroProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <section className="bg-gradient-to-br from-green-50 via-emerald-50 to-green-50 py-16 px-6 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(134,239,172,0.3),transparent)] pointer-events-none" />

      {/* Badge */}
      <div className="inline-flex items-center gap-2 bg-white border border-green-200 text-green-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 relative">
        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        {collegeName ? `Browsing: ${collegeName}` : "Campus-Only Marketplace"}
      </div>

      {/* Headline */}
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-green-900 leading-tight max-w-2xl mx-auto mb-4 relative">
        Buy &amp; Sell Within{" "}
        <span className="text-green-600">
          {collegeName ? "Your College" : "Your Campus"}
        </span>{" "}
        —<br className="hidden sm:block" />
        Safe Campus Meetups Only
      </h1>

      <p className="text-gray-500 text-base sm:text-lg max-w-lg mx-auto mb-10 relative">
        {collegeName
          ? `A trusted peer-to-peer marketplace for ${collegeName} students. Find great deals. Meet safely on campus.`
          : "A trusted peer-to-peer marketplace for students across India. Select your college to browse listings from your campus."}
      </p>

      {/* Search bar */}
      <form onSubmit={handleSubmit} className="relative max-w-xl mx-auto mb-10">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 text-green-600 w-5 h-5"
          fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for books, cycles, laptops, furniture..."
          className="w-full pl-12 pr-14 py-4 rounded-2xl border-2 border-green-100 bg-white text-gray-700 placeholder-gray-400 text-base outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 shadow-sm transition-all"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-green-600 hover:bg-green-700 text-white rounded-xl w-10 h-10 flex items-center justify-center transition-colors"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M12 5l7 7-7 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </form>

      {/* Stats */}
      <div className="flex justify-center gap-8 sm:gap-12 flex-wrap relative">
        {[
          { num: "12,000+", label: "Active Listings" },
          { num: "50,000+", label: "Students" },
          { num: "200+", label: "Colleges" },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-display text-2xl font-bold text-green-700">{s.num}</div>
            <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
