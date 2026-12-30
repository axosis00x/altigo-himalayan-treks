import Image from "next/image";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";

import { Skeleton } from "@/components/ui/skeleton";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main id="main-content" className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col px-6 py-6 sm:px-10">
        <Link href="/" className="flex w-fit items-center gap-2.5 text-sm font-semibold">
          <Image src="/logo.webp" alt="" width={36} height={36} className="size-9 object-contain" />
          Altigo Himalayan Treks
        </Link>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <Suspense
            fallback={
              <div className="space-y-6" role="status" aria-label="Loading">
                <Skeleton className="h-8 w-40" />
                <Skeleton className="h-72 w-full" />
              </div>
            }
          >
            {children}
          </Suspense>
        </div>
      </div>
      <div className="relative hidden lg:block">
        <Image
          src="/gallery/image9.jpeg"
          alt="Himalayan ridge at sunrise"
          fill
          sizes="(min-width: 1024px) 50vw, 1px"
          className="object-cover"
        />
      </div>
    </main>
  );
}
