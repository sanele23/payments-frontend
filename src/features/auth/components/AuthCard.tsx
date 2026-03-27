"use client";
import { useState, FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface AuthCardProps {
  mode: "login" | "signup";
  onSubmit: (email: string) => Promise<void>;
}

const COPY = {
  login: {
    title: "Sign in to PayBridge",
    subtitle: "Enter your email and we'll send you a sign-in link.",
    buttonLabel: "Send sign-in link",
    buttonLoading: "Sending link...",
    successMessage:
      "Check your inbox — we sent you a sign-in link. It expires in 15 minutes.",
    switchText: "Don't have an account?",
    switchLabel: "Create one",
    switchHref: "/signup",
  },
  signup: {
    title: "Create your account",
    subtitle: "Start sending cross-border USD payments in minutes.",
    buttonLabel: "Create account",
    buttonLoading: "Creating account...",
    successMessage:
      "Check your inbox — we sent you a link to activate your account.",
    switchText: "Already have an account?",
    switchLabel: "Sign in",
    switchHref: "/login",
  },
};

export function AuthCard({ mode, onSubmit }: AuthCardProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const copy = COPY[mode];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await onSubmit(email);
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="text-2xl font-bold text-blue-700 tracking-tight">
            PayBridge
          </span>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <h1 className="text-xl font-bold text-gray-900 mb-1">{copy.title}</h1>
          <p className="text-sm text-gray-500 mb-6">{copy.subtitle}</p>

          {submitted ? (
            <div className="rounded-xl bg-green-50 border border-green-100 p-4">
              <p className="text-sm text-green-800 font-medium">
                {copy.successMessage}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="block w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>

              {error && (
                <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                loading={loading}
                size="lg"
                className="w-full"
              >
                {copy.buttonLabel}
              </Button>
            </form>
          )}
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          {copy.switchText}{" "}
          <Link
            href={copy.switchHref}
            className="text-blue-600 font-medium hover:text-blue-800"
          >
            {copy.switchLabel}
          </Link>
        </p>
      </div>
    </div>
  );
}
