"use client";

import { useEffect, useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { currentUser } from "@/data/mockData";
import { Position } from "@/types";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";
import { getAddress } from "@/services/apis/geo";

const CATEGORIES = [
  "Furniture",
  "Electronics",
  "Clothes",
  "Home",
  "Books",
  "Garden",
  "Lighting",
  "Other",
] as const;
const CONDITIONS = ["New", "Good", "Used", "Fair"] as const;
const TYPES = ["Free", "Swap Only", "Swap or Free"] as const;

const DEFAULT_POSITION: Position = {
  lat: 10.0452,
  lng: 105.7469,
};

export const ListItemPage = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [type, setType] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [position, setPosition] = useState<Position>(DEFAULT_POSITION);
  const [address, setAddress] = useState("");

  const Map = useMemo(
    () =>
      dynamic(() => import("@/components/map"), {
        ssr: false,
        loading: () => <div>Loading...</div>,
      }),
    [],
  );

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      (err) => {
        console.error("Location access denied", err);
      },
    );
  }, []);

  useEffect(() => {
    const fetchAddress = async () => {
      try {
        const res = await getAddress(position);

        setAddress(res);
      } catch (error) {
        console.error(error);

        setAddress("Unable to get address");
      }
    };

    fetchAddress();
  }, [position]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <>
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4 max-w-sm p-8">
            <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center mx-auto">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="text-primary"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2 className="font-display font-bold text-2xl text-on-surface">
              Item Listed!
            </h2>
            <p className="text-sm text-on-surface-variant">
              Your item has been listed and your neighbors will be notified.
            </p>
            <a
              href="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-container transition-colors"
            >
              Go to My Dashboard
            </a>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-6 py-10 space-y-8">
          <div>
            <h1 className="font-display font-bold text-3xl text-on-surface">
              List an Item
            </h1>
            <p className="mt-1 text-sm text-on-surface-variant">
              Share something you no longer need with your community.
            </p>
          </div>

          <form
            id="list-item-form"
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Photos */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-on-surface">
                Photos
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[0, 1, 2].map((i) => (
                  <label
                    key={i}
                    htmlFor={`photo-upload-${i}`}
                    className="aspect-square rounded-xl border-2 border-dashed border-outline-variant flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-primary transition-colors bg-surface-container-low"
                  >
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="text-outline"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                    <span className="text-xs text-outline">
                      {i === 0 ? "Add photo" : "+"}
                    </span>
                    <input
                      id={`photo-upload-${i}`}
                      type="file"
                      accept="image/*"
                      className="sr-only"
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Title */}
            <div className="space-y-1.5">
              <label
                htmlFor="list-title"
                className="text-sm font-semibold text-on-surface"
              >
                Item Title <span className="text-error">*</span>
              </label>
              <input
                id="list-title"
                type="text"
                placeholder="e.g. Vintage Wooden Chair"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg border border-outline-variant text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <label
                htmlFor="list-description"
                className="text-sm font-semibold text-on-surface"
              >
                Description
              </label>
              <textarea
                id="list-description"
                rows={4}
                placeholder="Describe the item, its condition, and why you're giving it away..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-outline-variant text-sm focus:outline-none focus:border-primary resize-none transition-colors"
              />
            </div>

            {/* Category + Condition row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="list-category"
                  className="text-sm font-semibold text-on-surface"
                >
                  Category <span className="text-error">*</span>
                </label>
                <select
                  id="list-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-outline-variant text-sm focus:outline-none focus:border-primary transition-colors bg-white"
                >
                  <option value="">Select category</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="list-condition"
                  className="text-sm font-semibold text-on-surface"
                >
                  Condition <span className="text-error">*</span>
                </label>
                <select
                  id="list-condition"
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-outline-variant text-sm focus:outline-none focus:border-primary transition-colors bg-white"
                >
                  <option value="">Select condition</option>
                  {CONDITIONS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Type chips */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-on-surface">
                Listing Type <span className="text-error">*</span>
              </label>
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Listing type"
              >
                {TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    id={`type-${t.toLowerCase().replace(/ /g, "-")}`}
                    onClick={() => setType(t)}
                    className={[
                      "px-4 py-2 rounded-full text-sm font-medium border transition-colors",
                      type === t
                        ? "bg-primary text-white border-primary"
                        : "border-outline-variant text-on-surface-variant hover:border-primary",
                    ].join(" ")}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="space-y-1.5">
              <label
                htmlFor="list-location"
                className="text-sm font-semibold text-on-surface"
              >
                Pickup Location
              </label>
              <div className="relative">
                <svg
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-outline w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <input
                  id="list-location"
                  type="text"
                  value={address}
                  readOnly
                  placeholder="Your neighbourhood"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline-variant text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div className="rounded-2xl overflow-hidden">
                <Map position={position} setPosition={setPosition} />
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                id="list-save-draft-btn"
                className="px-6 py-3 rounded-lg border border-outline-variant text-sm font-semibold text-on-surface-variant hover:bg-surface-container transition-colors"
              >
                Save Draft
              </button>
              <button
                type="submit"
                id="list-publish-btn"
                className="flex-1 py-3 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-container transition-colors"
              >
                Publish Listing
              </button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
};
