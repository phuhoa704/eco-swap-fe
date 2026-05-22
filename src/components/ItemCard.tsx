"use client";

import Link from "next/link";
import { useState } from "react";
import type { Item } from "@/data/mockData";
import Modal from "@/components/Modal";

interface ItemCardProps {
  readonly item: Item;
}

const statusColors: Record<Item["status"], string> = {
  Available: "bg-primary text-white",
  Reserved:
    "bg-surface-container-highest text-on-surface-variant",
  Pending:
    "bg-surface-container-highest text-on-surface-variant",
  Taken:
    "bg-outline-variant text-on-surface-variant",
};

export default function ItemCard({ item }: ItemCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Link
        href={`/items/${item.id}`}
        id={`item-card-${item.id}`}
        className="group flex flex-col bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
      >
        {/* Image */}
        <div className="relative aspect-4/3 overflow-hidden bg-surface-container">
          {item.image ? (
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-outline"
              >
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
          )}

          {/* Quick View Hover Overlay */}
          <div className="absolute inset-0 bg-black/30 backdrop-blur-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
            <button
              id={`quick-view-${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsModalOpen(true);
              }}
              className="px-4 py-2 bg-white text-on-surface font-semibold text-xs rounded-full shadow-lg hover:bg-surface-container hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Quick View
            </button>
          </div>

          {/* Status badge */}
          {item.status !== "Available" && (
            <span
              className={`absolute top-2 left-2 text-xs font-semibold px-2 py-0.5 rounded-full z-20 ${statusColors[item.status]}`}
            >
              {item.status}
            </span>
          )}
          {item.status === "Available" && (
            <span className="absolute top-2 left-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-primary text-white z-20">
              Available
            </span>
          )}

          {/* Wishlist button */}
          <button
            id={`wishlist-${item.id}`}
            aria-label="Save item"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm hover:scale-110 transition-transform z-20 cursor-pointer"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-4 flex-1 flex flex-col gap-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display font-semibold text-on-surface text-sm leading-snug line-clamp-2">
              {item.title}
            </h3>
            <span className="text-xs font-semibold text-secondary shrink-0">
              {item.type}
            </span>
          </div>

          <div className="flex items-center gap-1 text-xs text-on-surface-variant">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
            {item.distance}
          </div>

          <button
            id={`offer-${item.id}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            disabled={item.status !== "Available"}
            className={[
              "mt-auto w-full text-sm font-medium py-2 rounded-lg border transition-colors cursor-pointer",
              item.status === "Available"
                ? "border-primary text-primary hover:bg-primary hover:text-white"
                : "border-outline-variant text-outline cursor-not-allowed",
            ].join(" ")}
          >
            {item.status === "Available" ? "Make an offer" : item.status}
          </button>
        </div>
      </Link>

      {/* Quick View Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Quick View Item"
        size="lg"
        footer={
          <>
            <button
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-sm font-semibold rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              Close
            </button>
            <Link
              href={`/items/${item.id}`}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-primary text-white hover:bg-primary-container transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              View Full Details
            </Link>
          </>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column: Image Card */}
          <div className="relative aspect-square md:aspect-auto md:h-64 rounded-xl overflow-hidden border border-outline-variant bg-surface-container flex items-center justify-center">
            {item.image ? (
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                className="text-outline"
              >
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            )}
            
            {/* Overlay Status Badge */}
            <span
              className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full shadow-md ${
                item.status === "Available" ? "bg-primary text-white" : statusColors[item.status]
              }`}
            >
              {item.status}
            </span>
          </div>

          {/* Right Column: Metadata details */}
          <div className="flex flex-col justify-between space-y-4">
            <div>
              {/* Category tag & Swap type */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-secondary-container px-2 py-0.5 rounded-md">
                  {item.category}
                </span>
                <span className="text-xs font-bold text-secondary">
                  {item.type}
                </span>
              </div>

              {/* Item title */}
              <h2 className="mt-2 text-xl font-display font-bold text-on-surface leading-tight">
                {item.title}
              </h2>

              {/* Condition metadata */}
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                <span className="bg-surface-container px-2.5 py-1 rounded-full border border-outline-variant text-on-surface-variant font-medium">
                  Condition: <strong className="text-on-surface">{item.condition}</strong>
                </span>
                <span className="bg-surface-container px-2.5 py-1 rounded-full border border-outline-variant text-on-surface-variant font-medium flex items-center gap-1">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {item.distance}
                </span>
              </div>

              {/* Description */}
              <p className="mt-3 text-sm text-on-surface-variant line-clamp-4 leading-relaxed font-body">
                {item.description || "No description provided for this item."}
              </p>
            </div>

            {/* Owner Section Card */}
            <div className="mt-auto p-3 rounded-xl border border-outline-variant bg-surface-container-low flex items-center gap-3">
              {item.owner.avatar ? (
                <img
                  src={item.owner.avatar}
                  alt={item.owner.name}
                  className="w-10 h-10 rounded-full object-cover border border-outline-variant"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center font-bold text-on-surface-variant text-xs">
                  {item.owner.name.charAt(0)}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-xs text-on-surface-variant font-medium">Listed by</p>
                <h4 className="text-sm font-semibold text-on-surface truncate">{item.owner.name}</h4>
                <div className="flex items-center gap-2 mt-0.5 text-xs text-on-surface-variant">
                  <span className="flex items-center gap-0.5 text-amber-600 font-medium">
                    ★ {item.owner.rating.toFixed(1)}
                  </span>
                  <span>•</span>
                  <span>{item.owner.swaps} swaps completed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
