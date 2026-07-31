import type { Metadata } from "next";
import { NotFoundContent } from "@/components/layout/NotFoundContent";
import { Ornamen } from "@/components/ui/Ornamen";

// not-found.tsx renders without props (confirmed via Next.js docs for this
// version), so metadata here can't depend on params.locale — it stays
// static. The page itself is noindex either way, so this doesn't cost SEO;
// the visible body still switches language via NotFoundContent's
// usePathname() check. Ornamen reads SVG files via fs (server-only), so
// it's rendered here and handed down as ReactNode props.
export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan / Page Not Found",
  description:
    "Halaman yang dicari tidak ditemukan. / The page you're looking for wasn't found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <NotFoundContent
      decorativeOrnament={<Ornamen name="mandala-simple" className="h-full w-full" />}
      ruleOrnamentGold={<Ornamen name="divider-horizontal" className="h-4 w-12 text-gold-400" />}
      ruleOrnamentDark={<Ornamen name="divider-horizontal" className="h-4 w-12 text-dark-900/10" />}
    />
  );
}
