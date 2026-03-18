"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CollegeSelector from "@/components/CollegeSelector";
import CategoryFilter from "@/components/CategoryFilter";
import ProductGrid from "@/components/ProductGrid";
import SafetyBanner from "@/components/SafetyBanner";
import Footer from "@/components/Footer";
import { PRODUCTS, Category, College } from "@/lib/data";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCollege, setSelectedCollege] = useState<College | null>(null);

  const filtered = PRODUCTS.filter((p) => {
    const matchesCollege = !selectedCollege || p.collegeId === selectedCollege.id;
    const matchesCat = activeCategory === "All" || p.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.seller.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCollege && matchesCat && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar collegeName={selectedCollege?.name} />
      <Hero collegeName={selectedCollege?.name} onSearch={setSearchQuery} />
      <CollegeSelector selected={selectedCollege} onSelect={setSelectedCollege} />
      <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
      <ProductGrid products={filtered} />
      <SafetyBanner collegeName={selectedCollege?.name} />
      <Footer />
    </main>
  );
}
