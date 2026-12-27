import { Truck, RotateCcw, HelpCircle, Shield, FileText } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";

const SECTIONS = [
  {
    id: "shipping",
    icon: Truck,
    title: "Shipping & delivery guide",
    body: "Orders above ₹1,999 qualify for complimentary insured delivery. Standard orders are carefully cushioned in recyclable packaging and dispatched within 24–48 business hours.",
  },
  {
    id: "returns",
    icon: RotateCcw,
    title: "30-day easy returns",
    body: "If an item isn't the right fit for your home or desk, you may request a pickup or exchange within 30 days of delivery as long as it remains unused in its original box.",
  },
];

const FAQS = [
  {
    q: "Where can I view my orders?",
    a: (
      <>
        Visit{" "}
        <Link href="/orders" className="font-semibold text-[#047857] underline underline-offset-2">
          My Orders
        </Link>{" "}
        to see your latest and previous orders.
      </>
    ),
  },
  {
    q: "How does product comparison work?",
    a: "Click the compare icon on up to 3 products to view their price, rating, key features, dimensions, and warranties side by side.",
  },
  {
    q: "Are payments live right now?",
    a: "This release is the Phase 1 frontend showcase with clearly labeled sample data and a simulated checkout. Live Razorpay payments and Supabase backend sync arrive in Phase 2.",
  },
];

const POLICIES = [
  {
    id: "privacy",
    icon: Shield,
    title: "Privacy policy",
    body: "In this Phase 1 frontend preview, your shopping bag, wishlist, comparison selection, and recent searches are stored strictly in your browser's local storage and are never sold or shared.",
  },
  {
    id: "terms",
    icon: FileText,
    title: "Terms & conditions",
    body: "All prices, product specifications, and delivery timelines shown in this Phase 1 preview represent sample catalog data prepared for the LIRAAH platform architecture.",
  },
];

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 sm:pb-16">
      <PageHeader
        eyebrow="Customer care & policies"
        title="How can we help?"
        description="Clear, jargon-free answers about delivery, returns, privacy, and how LIRAAH works."
      />

      <div className="mx-auto max-w-4xl space-y-4 px-4 sm:space-y-5 sm:px-6 lg:px-8">
        {SECTIONS.map((section) => {
          const Icon = section.icon;
          return (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 space-y-3 rounded-[1.5rem] border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(6,78,59,0.04)] sm:p-8"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#047857]">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-[#064E3B]">
                  {section.title}
                </h2>
              </div>
              <p className="text-[15px] leading-relaxed text-[#64748B]">{section.body}</p>
            </section>
          );
        })}

        <section
          id="faq"
          className="scroll-mt-24 space-y-5 rounded-[1.5rem] border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(6,78,59,0.04)] sm:p-8"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#047857]">
              <HelpCircle className="h-5 w-5" />
            </span>
            <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-[#064E3B]">
              Frequently asked questions
            </h2>
          </div>
          <div className="divide-y divide-[#E2E8F0]">
            {FAQS.map((faq, idx) => (
              <div key={faq.q} className={idx === 0 ? "pb-4" : "py-4"}>
                <h3 className="font-semibold text-[#064E3B]">{faq.q}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {POLICIES.map((policy) => {
          const Icon = policy.icon;
          return (
            <section
              key={policy.id}
              id={policy.id}
              className="scroll-mt-24 space-y-3 rounded-[1.5rem] border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(6,78,59,0.04)] sm:p-8"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#047857]">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-[#064E3B]">
                  {policy.title}
                </h2>
              </div>
              <p className="text-[15px] leading-relaxed text-[#64748B]">{policy.body}</p>
            </section>
          );
        })}
      </div>
    </div>
  );
}
