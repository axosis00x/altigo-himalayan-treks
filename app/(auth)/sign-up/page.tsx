import type { Metadata } from "next";

import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Create an account",
  alternates: { canonical: "/sign-up" },
};

export default function SignUpPage() {
  return <AuthForm mode="sign-up" />;
}
