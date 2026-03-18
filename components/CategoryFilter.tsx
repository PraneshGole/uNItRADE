"use client";

import { CATEGORIES, Category } from "@/lib/data";

interface CategoryFilterProps {
  active: Category;
  onChange: (cat: Category) => void;
}

export default function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-10">
      <h2 className="flex items-center gap-2 text-lg font-bold text-green-900 mb-4">
        <span className="w-1 h-5 bg-green-600 rounded-full inline-block" />
        Browse Categories
      </h2>
      <div className="flex flex-wrap gap-3">
        {CATEGORIES.map(({ label, emoji }) => (
          <button
            key={label}
            onClick={() => onChange(label)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 text-sm font-semibold transition-all duration-150 ${
              active === label
                ? "bg-green-600 text-white border-green-600 shadow-md shadow-green-200 -translate-y-0.5"
                : "bg-white text-gray-600 border-gray-200 hover:border-green-400 hover:text-green-700 hover:-translate-y-0.5"
            }`}
          >
            <span className="text-lg leading-none">{emoji}</span>
            {label === "All" ? "All Items" : label}
          </button>
        ))}
      </div>
    </section>
  );
}
