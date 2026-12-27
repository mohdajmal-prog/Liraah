import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { ProductCard } from "@/components/commerce/ProductCard";
import { PageHeader } from "@/components/ui/page-header";

export default function NewArrivalsPage() {
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival);

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 sm:pb-16">
      <PageHeader
        eyebrow="Season 01 releases"
        eyebrowIcon={<Sparkles className="h-3.5 w-3.5 text-[#047857]" />}
        title="New arrivals"
        description="Freshly added essentials designed for everyday comfort, quiet workspaces, and clean rituals."
        action={
          <Link
            href="/shop"
            className="group inline-flex h-12 items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-6 text-sm font-semibold text-[#064E3B] shadow-[0_1px_2px_rgba(6,78,59,0.04)] transition-all duration-300 hover:border-[#A7F3D0] hover:bg-[#ECFDF5]"
          >
            <span>View full shop</span>
            <ArrowRight className="h-4 w-4 text-[#047857] transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        }
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
          {newArrivals.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
