import { AdminConsole } from "@/components/AdminConsole";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { ProductGrid } from "@/components/ProductGrid";
import { Solutions } from "@/components/Solutions";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_8%,rgba(124,58,237,0.22),transparent_38%),radial-gradient(circle_at_85%_12%,rgba(34,211,238,0.16),transparent_34%),radial-gradient(circle_at_50%_100%,rgba(139,92,246,0.10),transparent_42%),linear-gradient(180deg,#030712_0%,#050816_50%,#030712_100%)]" />
      <Hero />
      <ProductGrid />
      <HowItWorks />
      <Solutions />
      <AdminConsole />
      <Footer />
    </main>
  );
}
