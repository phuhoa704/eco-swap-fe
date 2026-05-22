"use client";

import {
  useState,
  useEffect,
  useRef,
  useCallback,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";

export interface ModalProps {
  /** Controls the open/closed state of the modal */
  isOpen: boolean;
  /** Callback fired when the modal requests to close */
  onClose: () => void;
  /** Optional title shown in the header */
  title?: ReactNode;
  /** Modal body content */
  children: ReactNode;
  /** Optional footer content (e.g. actions/buttons) */
  footer?: ReactNode;
  /** Sizing presets for the modal dialog */
  size?: "sm" | "md" | "lg" | "xl" | "full";
  /** If true, clicking on the backdrop overlay will close the modal */
  closeOnBackdrop?: boolean;
  /** Optional ref of an element that should receive focus when the modal opens */
  initialFocusRef?: RefObject<HTMLElement | null>;
  /** Additional CSS classes for the modal card container */
  className?: string;
}

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = "md",
  closeOnBackdrop = true,
  initialFocusRef,
  className = "",
}: ModalProps) {
  const [mounted, setMounted] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [animateShow, setAnimateShow] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Set mounted state for hydration safety
  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      setMounted(true);
    });
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Manage rendering and transition lifecycle
  useEffect(() => {
    if (isOpen) {
      // Capture the element that was focused before opening the modal
      previousFocusRef.current = document.activeElement as HTMLElement;

      // Asynchronously trigger rendering frame to conform with React best practices
      const frameId = requestAnimationFrame(() => {
        setShouldRender(true);
      });

      // Unlock rendering frame then trigger entry animation
      const animTimer = setTimeout(() => {
        setAnimateShow(true);
      }, 30);

      // Lock body scroll
      const originalStyle = window.getComputedStyle(document.body).overflow;
      document.body.style.overflow = "hidden";

      return () => {
        cancelAnimationFrame(frameId);
        clearTimeout(animTimer);
        document.body.style.overflow = originalStyle;
      };
    } else {
      // Trigger exit animation asynchronously to satisfy React Hook guidelines
      const frameId = requestAnimationFrame(() => {
        setAnimateShow(false);
      });

      // Delay unmounting until transition finishes
      const unmountTimer = setTimeout(() => {
        setShouldRender(false);
        // Restore focus to previous element
        if (previousFocusRef.current) {
          previousFocusRef.current.focus();
        }
      }, 200); // matches transition-all duration-200

      return () => {
        cancelAnimationFrame(frameId);
        clearTimeout(unmountTimer);
      };
    }
  }, [isOpen]);

  // Accessibility: Listen for Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Accessibility: Focus Trap logic
  const handleTabKey = useCallback((e: KeyboardEvent) => {
    if (e.key !== "Tab" || !dialogRef.current) return;

    const focusableElementsString =
      'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [tabindex="0"], [contenteditable]';

    const focusableElements = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(focusableElementsString),
    );

    if (focusableElements.length === 0) {
      e.preventDefault();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) {
      // Shift + Tab: Loop to end if on the first element
      if (document.activeElement === firstElement) {
        lastElement.focus();
        e.preventDefault();
      }
    } else {
      // Tab: Loop to start if on the last element
      if (document.activeElement === lastElement) {
        firstElement.focus();
        e.preventDefault();
      }
    }
  }, []);

  // Bind tab listener inside focus trap
  useEffect(() => {
    if (!shouldRender || !isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        handleTabKey(e);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [shouldRender, isOpen, handleTabKey]);

  // Focus management on open
  useEffect(() => {
    if (shouldRender && isOpen) {
      if (initialFocusRef && initialFocusRef.current) {
        initialFocusRef.current.focus();
      } else if (dialogRef.current) {
        // Fallback: focus first focusable element inside dialog or the dialog container itself
        const focusableElements =
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex="0"]',
          );
        if (focusableElements.length > 0) {
          focusableElements[0].focus();
        } else {
          dialogRef.current.focus();
        }
      }
    }
  }, [shouldRender, isOpen, initialFocusRef]);

  // Handle backdrop overlay click
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (closeOnBackdrop && e.target === e.currentTarget) {
      onClose();
    }
  };

  // Return nothing if server-side rendering or shouldn't render
  if (!mounted || !shouldRender) return null;

  // Size mapping dictionary
  const sizeClasses = {
    sm: "max-w-sm w-full mx-4",
    md: "max-w-md w-full mx-4",
    lg: "max-w-lg w-full mx-4 sm:max-w-xl",
    xl: "max-w-xl w-full mx-4 sm:max-w-3xl",
    full: "max-w-[calc(100vw-2rem)] h-[calc(100vh-2rem)] w-full sm:max-w-5xl",
  };

  const modalMarkup = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? "modal-title" : undefined}
      className="fixed inset-0 z-100 flex items-center justify-center p-4 outline-none"
      ref={dialogRef}
      tabIndex={-1}
    >
      {/* Backdrop Backdrop Overlay */}
      <div
        onClick={handleBackdropClick}
        className={`absolute inset-0 bg-black/45 backdrop-blur-xs transition-opacity duration-200 ease-out ${
          animateShow ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Modal Dialog Card */}
      <div
        className={`relative flex flex-col w-full bg-surface-container-lowest border border-outline-variant shadow-2xl rounded-2xl overflow-hidden transition-all duration-200 ease-out origin-center ${
          sizeClasses[size]
        } ${
          animateShow
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 translate-y-4"
        } ${className}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant">
          {title ? (
            <h3
              id="modal-title"
              className="text-lg font-display font-bold text-on-surface leading-6"
            >
              {title}
            </h3>
          ) : (
            <div />
          )}
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30"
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
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 px-6 py-5 overflow-y-auto max-h-[calc(80vh-120px)] text-sm text-on-surface-variant leading-relaxed">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-outline-variant bg-surface-container-low">
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  return createPortal(modalMarkup, document.body);
}
