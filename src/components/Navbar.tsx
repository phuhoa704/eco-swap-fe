"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/store/useStore";
import { useState, useRef, useEffect } from "react";
import { signOut } from "next-auth/react";

const navLinks = [
  { href: "/", label: "Discover" },
  { href: "/list-item", label: "List Item" },
  { href: "/dashboard", label: "My Dashboard" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useStore();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-surface-container-lowest border-b border-outline-variant">
      <nav className="max-w-7xl mx-auto px-6 h-14 flex items-center gap-8">
        {/* Logo */}
        <Link
          href="/"
          className="font-display font-bold text-xl text-primary shrink-0"
        >
          EcoSwap
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-6 flex-1">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={[
                  "text-sm font-medium pb-0.5 transition-colors",
                  isActive
                    ? "text-primary border-b-2 border-primary"
                    : "text-on-surface-variant hover:text-on-surface",
                ].join(" ")}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-3">
          {/* Location */}
          <button
            id="navbar-location-btn"
            aria-label="Set location"
            className="p-2 rounded-full hover:bg-surface-container text-on-surface-variant transition-colors"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </button>

          {/* Messages */}
          <Link
            href="/messages"
            id="navbar-messages-link"
            aria-label="Messages"
            className="p-2 rounded-full hover:bg-surface-container text-on-surface-variant transition-colors relative"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-tertiary-fixed-dim rounded-full" />
          </Link>

          {/* Avatar */}
          {isAuthenticated ? (
            <div className="relative" ref={dropdownRef}>
              <button
                id="navbar-profile-btn"
                aria-label="Toggle profile menu"
                aria-expanded={isDropdownOpen}
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center focus:outline-none"
              >
                <img
                  src={
                    "https://img.freepik.com/free-vector/blue-pink-gradient-background_53876-93735.jpg"
                  }
                  alt={user?.name || "Avatar"}
                  className="w-8 h-8 rounded-full object-cover border-2 border-primary-fixed-dim"
                />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-surface-container-lowest border border-outline-variant rounded-md shadow-lg py-1 z-50">
                  <Link
                    href="/profile"
                    onClick={() => setIsDropdownOpen(false)}
                    className="block px-4 py-2 text-sm text-on-surface hover:bg-surface-container transition-colors"
                  >
                    Edit profile
                  </Link>
                  <button
                    onClick={() => {
                      setIsDropdownOpen(false);
                      logout();
                      signOut();
                    }}
                    className="w-full text-left block px-4 py-2 text-sm text-error hover:bg-surface-container transition-colors"
                  >
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              id="navbar-login-link"
              aria-label="Login"
              className="p-2 rounded-full hover:bg-surface-container text-on-surface-variant transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  d="M5 21C5 17.134 8.13401 14 12 14C15.866 14 19 17.134 19 21M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z"
                  stroke="#000000"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
