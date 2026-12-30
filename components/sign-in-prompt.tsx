"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export default function SignInPrompt({
  open,
  onOpenChange,
  nextPath,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  nextPath: string;
}) {
  const query = `?next=${encodeURIComponent(nextPath)}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogTitle>Sign in to book</DialogTitle>
        <DialogDescription>
          You need an account to send a booking request and follow its status.
        </DialogDescription>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <Button asChild className="flex-1">
            <Link href={`/sign-in${query}`}>Sign in</Link>
          </Button>
          <Button asChild variant="outline" className="flex-1">
            <Link href={`/sign-up${query}`}>Create account</Link>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
