"use client";
import { AuthCard } from "./components/AuthCard";

async function mockSendMagicLink(email: string): Promise<void> {
  // TODO: replace with real API call — POST /api/v1/auth/magic-link
  await new Promise((res) => setTimeout(res, 1200));
  console.log("Magic link sent to:", email);
}

export default function LoginPage() {
  return <AuthCard mode="login" onSubmit={mockSendMagicLink} />;
}
