import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PayBridge — Cross-Border USD Payments for Africa",
};

const SUPPORTED_COUNTRIES = [
  { flag: "🇿🇼", name: "Zimbabwe" },
  { flag: "🇿🇦", name: "South Africa" },
];

const TRUST_POINTS = [
  {
    icon: "🔒",
    title: "Secure by default",
    body: "Every payment is encrypted in transit. We never store your card details.",
  },
  {
    icon: "💸",
    title: "No hidden fees",
    body: "You see the full cost — amount, exchange rate, and service fee — before you confirm.",
  },
  {
    icon: "⚡",
    title: "Fast delivery",
    body: "Payments are typically delivered within 1–2 business days.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-4">
            Cross-border payments
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight tracking-tight mb-5">
            Send USD payments for education in Africa —
            <br className="hidden sm:inline" />
            <span className="text-blue-600">
              fast, secure, and transparent.
            </span>
          </h1>
          <p className="text-lg text-gray-500 max-w-xl mx-auto mb-10 leading-relaxed">
            PayBridge helps students and families pay for education abroad.
            Start with BYU-Pathway and other trusted institutions — no hidden
            fees, no hassle.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors"
            >
              Get started — it's free
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-900 text-sm font-semibold rounded-lg transition-colors"
            >
              Sign in
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <span className="text-xs text-gray-400 font-medium">
              Currently supporting:
            </span>
            {SUPPORTED_COUNTRIES.map((c) => (
              <span
                key={c.name}
                className="inline-flex items-center gap-1.5 text-sm text-gray-700 bg-gray-50 border border-gray-200 px-3 py-1 rounded-full"
              >
                {c.flag} {c.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Trust signals */}
      <section className="bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <h2 className="text-xl font-bold text-gray-900 text-center mb-10">
            Built for trust, designed for simplicity
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {TRUST_POINTS.map((point) => (
              <div
                key={point.title}
                className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm"
              >
                <div className="text-2xl mb-3">{point.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1.5 text-sm">
                  {point.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {point.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA footer */}
      <section className="bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 py-12 text-center">
          <h2 className="text-xl font-bold text-white mb-3">
            Ready to pay for education abroad?
          </h2>
          <p className="text-blue-100 text-sm mb-6">
            Sign up and make your first payment in minutes.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-700 hover:bg-blue-50 text-sm font-semibold rounded-lg transition-colors"
          >
            Create your free account
          </Link>
        </div>
      </section>
    </div>
  );
}
