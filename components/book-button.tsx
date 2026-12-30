"use client";

import { useRouter } from "next/navigation";
import { useState, type ComponentProps } from "react";

import SignInPrompt from "@/components/sign-in-prompt";
import { Button } from "@/components/ui/button";

/** Opens the booking page, or asks signed-out visitors to sign in first. */
export default function BookButton({
  bookingPath,
  unavailable = false,
  ...props
}: { bookingPath: string; unavailable?: boolean } & Omit<
  ComponentProps<typeof Button>,
  "onClick" | "asChild"
>) {
  const router = useRouter();
  const [checking, setChecking] = useState(false);
  const [prompting, setPrompting] = useState(false);

  const handleClick = async () => {
    setChecking(true);
    try {
      const response = await fetch("/api/auth/me", { cache: "no-store" });
      const user = response.ok ? (await response.json()).user : null;
      if (user) router.push(user.role === "ADMIN" ? "/dashboard/admin" : bookingPath);
      else setPrompting(true);
    } catch {
      setPrompting(true);
    } finally {
      setChecking(false);
    }
  };

  return (
    <>
      <Button type="button" {...props} onClick={handleClick} disabled={checking || unavailable} />
      <SignInPrompt open={prompting} onOpenChange={setPrompting} nextPath={bookingPath} />
    </>
  );
}
