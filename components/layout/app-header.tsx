import Link from "next/link";
import { BarChart3, BrainCircuit } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PageShell } from "@/components/layout/page-shell";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Prediksi" },
  { href: "/evaluation", label: "Evaluasi" },
  { href: "/about", label: "Tentang" },
];

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
      <PageShell className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3 font-semibold">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <BrainCircuit className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="hidden sm:inline">Sentimen ID</span>
        </Link>
        <nav className="flex items-center gap-1">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "px-3")}>
              {item.label}
            </Link>
          ))}
          <Link href="/evaluation" className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}>
            <BarChart3 className="h-4 w-4" aria-hidden="true" />
            Dashboard
          </Link>
        </nav>
      </PageShell>
    </header>
  );
}
