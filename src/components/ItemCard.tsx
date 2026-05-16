"use client";

import Link from "next/link";
import type { Item } from "@/data/mockData";

interface ItemCardProps {
  readonly item: Item;
}

const statusColors: Record<Item["status"], string> = {
  Available: "bg-[var(--color-primary)] text-white",
  Reserved:
    "bg-[var(--color-surface-container-highest)] text-[var(--color-on-surface-variant)]",
  Pending:
    "bg-[var(--color-surface-container-highest)] text-[var(--color-on-surface-variant)]",
  Taken:
    "bg-[var(--color-outline-variant)] text-[var(--color-on-surface-variant)]",
};

export default function ItemCard({ item }: ItemCardProps) {
  return (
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

        {/* Status badge */}
        {item.status !== "Available" && (
          <span
            className={`absolute top-2 left-2 text-xs font-semibold px-2 py-0.5 rounded-full ${statusColors[item.status]}`}
          >
            {item.status}
          </span>
        )}
        {item.status === "Available" && (
          <span className="absolute top-2 left-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-primary text-white">
            Available
          </span>
        )}

        {/* Wishlist button */}
        <button
          id={`wishlist-${item.id}`}
          aria-label="Save item"
          onClick={(e) => e.preventDefault()}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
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
          onClick={(e) => e.preventDefault()}
          disabled={item.status !== "Available"}
          className={[
            "mt-auto w-full text-sm font-medium py-2 rounded-lg border transition-colors",
            item.status === "Available"
              ? "border-primary text-primary hover:bg-primary hover:text-white"
              : "border-outline-variant text-outline cursor-not-allowed",
          ].join(" ")}
        >
          {item.status === "Available" ? "Make an offer" : item.status}
        </button>
      </div>
    </Link>
  );
}
