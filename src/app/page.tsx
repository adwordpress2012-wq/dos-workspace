import { AdminConsole } from "@/components/AdminConsole";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { ProductGrid } from "@/components/ProductGrid";
import { Solutions } from "@/components/Solutions";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <Hero />
      <ProductGrid />
      <HowItWorks />
      <Solutions />
      <AdminConsole />
      <Footer />
    </main>
  );
}
