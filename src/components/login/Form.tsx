"use client";

import { useEffect } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  loginSchema,
  signupSchema,
  type LoginFormValues,
  type SignupFormValues,
} from "@/lib/schemas/auth.schema";

// ── Types ─────────────────────────────────────────────────────────────────────

interface LoginProps {
  mode: "login";
  onSubmit: (data: LoginFormValues) => void | Promise<void>;
}

interface SignupProps {
  mode: "signup";
  onSubmit: (data: SignupFormValues) => void | Promise<void>;
}

type Props = LoginProps | SignupProps;

// ── Field error helper ────────────────────────────────────────────────────────

function FieldError({ message }: { readonly message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="text-xs text-error mt-1">
      {message}
    </p>
  );
}

// ── Input class helper ────────────────────────────────────────────────────────

const inputBase =
  "w-full px-4 py-3 rounded-lg border text-sm focus:outline-none transition-colors";

function inputCls(hasError: boolean) {
  return `${inputBase} ${
    hasError
      ? "border-error focus:border-error"
      : "border-outline-variant focus:border-primary"
  }`;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function Form({ mode, onSubmit }: Props) {
  // Select the right schema based on current mode
  const schema = mode === "login" ? loginSchema : signupSchema;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues & SignupFormValues>({
    resolver: zodResolver(schema) as unknown as Resolver<
      LoginFormValues & SignupFormValues
    >,
    mode: "onTouched",
  });

  // Reset whenever the user switches between login / signup
  useEffect(() => {
    reset();
  }, [mode, reset]);

  return (
    <form
      id="auth-form"
      onSubmit={handleSubmit(onSubmit as Parameters<typeof handleSubmit>[0])}
      noValidate
      className="space-y-5"
    >
      {/* ── Full name (signup only) ── */}
      {mode === "signup" && (
        <div className="space-y-1">
          <label
            htmlFor="auth-name"
            className="text-sm font-medium text-on-surface"
          >
            Full Name
          </label>
          <input
            id="auth-name"
            type="text"
            placeholder="Your name"
            autoComplete="name"
            {...register("name")}
            className={inputCls(!!errors.name)}
          />
          <FieldError message={errors.name?.message} />
        </div>
      )}

      {/* ── Email ── */}
      <div className="space-y-1">
        <label
          htmlFor="auth-email"
          className="text-sm font-medium text-on-surface"
        >
          Email Address
        </label>
        <input
          id="auth-email"
          type="email"
          placeholder="hello@example.com"
          autoComplete="email"
          {...register("email")}
          className={inputCls(!!errors.email)}
        />
        <FieldError message={errors.email?.message} />
      </div>

      {/* ── Password ── */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <label
            htmlFor="auth-password"
            className="text-sm font-medium text-on-surface"
          >
            Password
          </label>
          {mode === "login" && (
            <button
              type="button"
              className="text-sm text-primary hover:underline"
            >
              Forgot Password?
            </button>
          )}
        </div>
        <input
          id="auth-password"
          type="password"
          placeholder="••••••••"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          {...register("password")}
          className={inputCls(!!errors.password)}
        />
        <FieldError message={errors.password?.message} />
      </div>

      {/* ── Confirm password (signup only) ── */}
      {mode === "signup" && (
        <div className="space-y-1">
          <label
            htmlFor="auth-confirm-password"
            className="text-sm font-medium text-on-surface"
          >
            Confirm Password
          </label>
          <input
            id="auth-confirm-password"
            type="password"
            placeholder="••••••••"
            autoComplete="new-password"
            {...register("confirmPassword")}
            className={inputCls(!!errors.confirmPassword)}
          />
          <FieldError message={errors.confirmPassword?.message} />
        </div>
      )}

      {/* ── Submit ── */}
      <button
        id="auth-submit-btn"
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary-container transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting
          ? "Please wait…"
          : mode === "login"
            ? "Sign In"
            : "Create Account"}
      </button>
    </form>
  );
}
