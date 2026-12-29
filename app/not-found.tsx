import Link from "next/link";
import { buttonClass } from "@/components/ui/primitives";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-5 bg-gradient-hero px-4 text-center">
      <h1 className="text-6xl text-primary">404</h1>
      <p className="max-w-md text-muted-foreground">This page doesn&apos;t exist or has moved.</p>
      <Link href="/" className={buttonClass("primary", "lg")}>
        Back to the portfolio
      </Link>
    </main>
  );
}
