"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { currentUser, myItems } from "@/data/mockData";
import type { Item } from "@/data/mockData";

type Tab = "My Items" | "My Requests";

const statusOptions: Item["status"][] = ["Available", "Reserved", "Taken"];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>("My Items");

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 items-start">
          {/* Sidebar */}
          <aside className="space-y-4">
            {/* Profile card */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col items-center text-center gap-3">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-20 h-20 rounded-full object-cover border-4 border-primary-fixed-dim"
              />
              <div>
                <h2 className="font-display font-bold text-lg text-on-surface">
                  {currentUser.name}
                </h2>
                <p className="text-sm text-on-surface-variant flex items-center justify-center gap-1">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {currentUser.location}
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden divide-y divide-outline-variant">
              <div className="flex items-center justify-between px-5 py-4">
                <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wide">
                  Swaps
                </span>
                <span className="font-display font-bold text-2xl text-on-surface">
                  {currentUser.swaps}
                </span>
              </div>
              <div className="flex items-center justify-between px-5 py-4">
                <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wide">
                  CO₂ Saved
                </span>
                <span className="font-display font-bold text-2xl text-on-surface">
                  {currentUser.co2Saved}kg
                </span>
              </div>
            </div>

            <Link
              href="/profile"
              id="dashboard-edit-profile-btn"
              className="w-full flex items-center justify-center py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-container transition-colors"
            >
              Edit Profile
            </Link>

            {/* Sustainability tip */}
            <div className="bg-tertiary-container rounded-xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-on-tertiary-container">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span className="text-xs font-semibold uppercase tracking-wide">
                  Sustainability Tip
                </span>
              </div>
              <p className="text-sm text-on-tertiary-container">
                {currentUser.sustainabilityTip}
              </p>
            </div>
          </aside>

          {/* Main */}
          <div className="space-y-6">
            {/* Tabs */}
            <div className="flex border-b border-outline-variant">
              {(["My Items", "My Requests"] as Tab[]).map((tab) => (
                <button
                  key={tab}
                  id={`dashboard-tab-${tab.toLowerCase().replace(" ", "-")}`}
                  onClick={() => setActiveTab(tab)}
                  className={[
                    "px-5 py-3 text-sm font-semibold border-b-2 -mb-px transition-colors",
                    activeTab === tab
                      ? "text-primary border-primary"
                      : "text-on-surface-variant border-transparent hover:text-on-surface",
                  ].join(" ")}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === "My Items" && (
              <div className="space-y-4">
                {myItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-4 items-start"
                  >
                    {/* Thumbnail */}
                    <div className="w-24 h-20 rounded-lg overflow-hidden bg-surface-container flex items-center justify-center shrink-0">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <svg
                          width="28"
                          height="28"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          className="text-outline"
                        >
                          <rect
                            x="3"
                            y="3"
                            width="18"
                            height="18"
                            rx="2"
                            ry="2"
                          />
                          <line x1="3" y1="9" x2="21" y2="9" />
                        </svg>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display font-semibold text-on-surface text-sm">
                          {item.title}
                        </h3>
                        <div className="flex gap-2 shrink-0">
                          <button
                            id={`edit-item-${item.id}`}
                            aria-label="Edit item"
                            className="p-1.5 rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant"
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                          </button>
                          <button
                            id={`delete-item-${item.id}`}
                            aria-label="Delete item"
                            className="p-1.5 rounded-lg hover:bg-error-container transition-colors text-error"
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                              <path d="M10 11v6" />
                              <path d="M14 11v6" />
                            </svg>
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mt-2 items-center">
                        {statusOptions.map((s) => (
                          <span
                            key={s}
                            className={[
                              "text-xs px-2.5 py-0.5 rounded-full font-medium",
                              item.status === s
                                ? "bg-primary text-white"
                                : "bg-surface-container text-on-surface-variant",
                            ].join(" ")}
                          >
                            {s}
                          </span>
                        ))}
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-medium">
                          {item.category}
                        </span>
                      </div>

                      <p className="text-xs text-on-surface-variant mt-2">
                        Posted {item.postedAt}
                      </p>
                    </div>
                  </div>
                ))}

                {/* Empty state CTA */}
                <div className="border-2 border-dashed border-outline-variant rounded-xl p-12 text-center space-y-4">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="mx-auto text-outline"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <h3 className="font-display font-semibold text-on-surface">
                    Swap More, Save More
                  </h3>
                  <p className="text-sm text-on-surface-variant max-w-sm mx-auto">
                    Ready to clear some more space? Your items find a second
                    life here and help the planet.
                  </p>
                  <Link
                    href="/list-item"
                    id="dashboard-list-new-item-btn"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-container transition-colors"
                  >
                    List New Item
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "My Requests" && (
              <div className="py-16 text-center text-on-surface-variant">
                <p className="font-medium">No requests yet</p>
                <p className="text-sm mt-1">
                  Browse items and make your first offer!
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
