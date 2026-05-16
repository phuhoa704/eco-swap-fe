"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { currentUser } from "@/data/mockData";

export default function ProfilePage() {
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [location, setLocation] = useState(currentUser.location);
  const [bio, setBio] = useState(currentUser.bio);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-6 py-10 space-y-8">
          <div>
            <h1 className="font-display font-bold text-3xl text-on-surface">
              Edit Profile
            </h1>
            <p className="mt-1 text-sm text-on-surface-variant">
              Update your personal information and preferences.
            </p>
          </div>

          <form id="profile-form" onSubmit={handleSubmit} className="space-y-8">
            {/* Avatar section */}
            <div className="flex items-center gap-6 p-6 bg-surface-container-lowest border border-outline-variant rounded-xl">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-20 h-20 rounded-full object-cover border-4 border-primary-fixed-dim"
              />
              <div className="space-y-2">
                <p className="text-sm font-semibold text-on-surface">
                  Profile Photo
                </p>
                <div className="flex gap-2">
                  <label
                    htmlFor="avatar-upload"
                    className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold cursor-pointer hover:bg-primary-container transition-colors"
                  >
                    Upload New
                    <input
                      id="avatar-upload"
                      type="file"
                      accept="image/*"
                      className="sr-only"
                    />
                  </label>
                  <button
                    type="button"
                    id="avatar-remove-btn"
                    className="px-4 py-2 rounded-lg border border-outline-variant text-xs font-semibold text-on-surface-variant hover:bg-surface-container transition-colors"
                  >
                    Remove
                  </button>
                </div>
                <p className="text-xs text-outline">
                  JPG, PNG or GIF. Max 2MB.
                </p>
              </div>
            </div>

            {/* Personal info */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 space-y-5">
              <h2 className="font-display font-semibold text-base text-on-surface">
                Personal Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="profile-name"
                    className="text-sm font-medium text-on-surface"
                  >
                    Full Name
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-outline-variant text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="profile-email"
                    className="text-sm font-medium text-on-surface"
                  >
                    Email Address
                  </label>
                  <input
                    id="profile-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-outline-variant text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="profile-location"
                  className="text-sm font-medium text-on-surface"
                >
                  Location / Neighbourhood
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
                    id="profile-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline-variant text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="profile-bio"
                  className="text-sm font-medium text-on-surface"
                >
                  Bio
                </label>
                <textarea
                  id="profile-bio"
                  rows={4}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell your neighbours a bit about yourself..."
                  className="w-full px-4 py-3 rounded-lg border border-outline-variant text-sm focus:outline-none focus:border-primary resize-none transition-colors"
                />
                <p className="text-xs text-outline text-right">
                  {bio.length}/200
                </p>
              </div>
            </div>

            {/* Notification preferences */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 space-y-4">
              <h2 className="font-display font-semibold text-base text-on-surface">
                Notifications
              </h2>
              {[
                { id: "notif-new-offers", label: "New offers on my items" },
                { id: "notif-messages", label: "New messages" },
                { id: "notif-nearby", label: "Items listed near me" },
                {
                  id: "notif-tips",
                  label: "Sustainability tips & community news",
                },
              ].map((n) => (
                <label
                  key={n.id}
                  htmlFor={n.id}
                  className="flex items-center justify-between cursor-pointer"
                >
                  <span className="text-sm text-on-surface">{n.label}</span>
                  <div className="relative">
                    <input
                      id={n.id}
                      type="checkbox"
                      defaultChecked
                      className="sr-only peer"
                    />
                    <div className="w-10 h-6 bg-surface-container-highest peer-checked:bg-primary rounded-full transition-colors" />
                    <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:translate-x-4" />
                  </div>
                </label>
              ))}
            </div>

            {/* Danger zone */}
            <div className="bg-error-container border border-error/20 rounded-xl p-6 space-y-3">
              <h2 className="font-display font-semibold text-base text-on-error-container">
                Danger Zone
              </h2>
              <p className="text-sm text-on-error-container/80">
                Once you delete your account, all your data will be permanently
                removed.
              </p>
              <button
                type="button"
                id="profile-delete-account-btn"
                className="px-5 py-2.5 rounded-lg border border-error text-error text-sm font-semibold hover:bg-error hover:text-white transition-colors"
              >
                Delete Account
              </button>
            </div>

            {/* Save */}
            <div className="flex items-center gap-4">
              <button
                type="submit"
                id="profile-save-btn"
                className="px-8 py-3 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-container transition-colors"
              >
                Save Changes
              </button>
              {saved && (
                <span className="text-sm text-primary flex items-center gap-1.5">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Saved successfully
                </span>
              )}
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
