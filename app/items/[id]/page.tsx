import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ItemCard from "@/components/ItemCard";
import { items } from "@/data/mockData";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface Props {
  readonly params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const item = items.find((i) => i.id === id);
  if (!item) return { title: "Item not found – EcoSwap" };
  return {
    title: `${item.title} – EcoSwap`,
    description: item.description,
  };
}

export default async function ItemDetailsPage({ params }: Props) {
  const { id } = await params;
  const item = items.find((i) => i.id === id);
  if (!item) notFound();

  const similar = items
    .filter((i) => i.id !== id && i.category === item.category)
    .slice(0, 4);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-6 py-10 space-y-12">
          {/* Back */}
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-on-surface-variant hover:text-primary transition-colors"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to Discover
          </a>

          {/* Detail grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Images */}
            <div className="space-y-3">
              <div className="aspect-4/3 rounded-2xl overflow-hidden bg-surface-container">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <svg
                      width="56"
                      height="56"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      className="text-outline"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    </svg>
                  </div>
                )}
              </div>
              {/* Thumbnails row */}
              <div className="grid grid-cols-3 gap-3">
                {[item.image, item.image, ""].map((src, i) => (
                  <div
                    key={i}
                    className={`aspect-4/3 rounded-xl overflow-hidden border-2 transition-colors cursor-pointer ${i === 0 ? "border-primary" : "border-transparent"} bg-surface-container`}
                  >
                    {src ? (
                      <img
                        src={src}
                        alt=""
                        className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          className="text-outline"
                        >
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Info panel */}
            <div className="space-y-6">
              {/* Status + type badges */}
              <div className="flex items-center gap-2">
                <span className="text-sm px-3 py-1 rounded-full bg-primary text-white font-semibold">
                  {item.status}
                </span>
                <span className="text-sm px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-semibold">
                  {item.type}
                </span>
              </div>

              <h1 className="font-display font-bold text-3xl text-on-surface">
                {item.title}
              </h1>

              {/* Owner card */}
              <div className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low border border-outline-variant">
                <div className="flex items-center gap-3">
                  <img
                    src={item.owner.avatar}
                    alt={item.owner.name}
                    className="w-11 h-11 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-on-surface">
                      {item.owner.name}
                    </p>
                    <p className="text-xs text-on-surface-variant flex items-center gap-1">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="text-amber-400"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                      {item.owner.rating} ({item.owner.swaps} swaps)
                    </p>
                  </div>
                </div>
                <button
                  id="item-view-profile-btn"
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  View Profile
                </button>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h2 className="font-display font-semibold text-sm text-on-surface">
                  Description
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Location map placeholder */}
              <div className="space-y-2">
                <h2 className="font-display font-semibold text-sm text-on-surface">
                  Location
                </h2>
                <div className="relative h-32 rounded-xl overflow-hidden bg-surface-container border border-outline-variant flex items-end">
                  {/* Map tint overlay */}
                  <div className="absolute inset-0 bg-secondary-container opacity-30" />
                  <div className="relative z-10 m-3 px-3 py-1.5 rounded-lg bg-white/90 flex items-center gap-1.5">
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
                    <span className="text-xs font-medium text-on-surface">
                      {item.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="space-y-3 pt-2">
                <button
                  id="item-make-offer-btn"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary-container transition-colors"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                  Make an offer
                </button>
                <a
                  href="/messages"
                  id="item-message-btn"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border border-primary text-primary font-semibold hover:bg-secondary-container transition-colors"
                >
                  Message {item.owner.name.split(" ")[0]}
                </a>
              </div>
            </div>
          </div>

          {/* Similar items */}
          {similar.length > 0 && (
            <section aria-label="Similar items" className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-xl text-on-surface">
                  Similar Items
                </h2>
                <a
                  href="/"
                  className="text-sm font-medium text-primary flex items-center gap-1 hover:gap-2 transition-all"
                >
                  See all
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
                </a>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {similar.map((s) => (
                  <ItemCard key={s.id} item={s} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
