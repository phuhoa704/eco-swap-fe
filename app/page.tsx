"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ItemCard from "@/components/ItemCard";
import { items, neighborRequests, CATEGORIES } from "@/data/mockData";
import type { Item } from "@/data/mockData";

export default function DiscoverPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All Items");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = items.filter((item) => {
    const matchesCategory =
      activeCategory === "All Items" || item.category === activeCategory;
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
          {/* Search + CTA */}
          <div className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="discover-search" className="sr-only">
              Search items
            </label>
            <div className="relative flex-1">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 text-outline w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                id="discover-search"
                type="search"
                placeholder="Search for eco-friendly treasures..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                id="discover-location-filter"
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-sm text-on-surface-variant"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Within 5 miles
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              <a
                href="/list-item"
                id="discover-list-item-btn"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-container transition-colors"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                List Item
              </a>
            </div>
          </div>

          {/* Category chips */}
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by category"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                id={`category-${cat.toLowerCase().replace(" ", "-")}`}
                onClick={() => setActiveCategory(cat)}
                className={[
                  "px-4 py-1.5 rounded-full text-sm font-medium border transition-colors",
                  activeCategory === cat
                    ? "bg-primary text-white border-primary"
                    : "bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-primary hover:text-primary",
                ].join(" ")}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Main grid */}
          <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6 items-start">
            {/* "What You Need" sidebar */}
            <aside className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 space-y-4">
              <div>
                <h2 className="font-display font-bold text-on-surface mb-1">
                  What You Need
                </h2>
                <p className="text-sm text-on-surface-variant">
                  Help your neighbors find these items!
                </p>
              </div>

              <div className="space-y-2">
                {neighborRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-3 rounded-lg bg-surface-container-low border border-outline-variant"
                  >
                    <p className="text-xs text-on-surface-variant">
                      Requested by {req.requestedBy}
                    </p>
                    <p className="text-sm font-semibold text-on-surface">
                      {req.itemName}
                    </p>
                    <p className="text-xs text-on-surface-variant flex items-center gap-1 mt-0.5">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {req.distance}
                    </p>
                  </div>
                ))}
              </div>

              <button
                id="view-all-requests-btn"
                className="text-sm font-medium text-primary flex items-center gap-1 hover:gap-2 transition-all"
              >
                View all requests
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </aside>

            {/* Items grid */}
            <section aria-label="Available items">
              {filtered.length === 0 ? (
                <div className="text-center py-16 text-on-surface-variant">
                  <p className="text-lg font-medium">No items found</p>
                  <p className="text-sm mt-1">
                    Try a different category or search term.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filtered.map((item) => (
                    <ItemCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
