"use client";
import { AuthCard } from "./components/AuthCard";

async function mockCreateAccount(email: string): Promise<void> {
  // TODO: replace with real API call — POST /api/v1/auth/register
  await new Promise((res) => setTimeout(res, 1200));
  console.log("Account created for:", email);
}

export default function SignupPage() {
  return <AuthCard mode="signup" onSubmit={mockCreateAccount} />;
}
