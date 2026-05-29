import { useState } from "react";
import SectionLabel from "../components/ui/SectionLabel";
import BillingToggle from "../components/pricing/BillingToggle";
import PricingCard from "../components/pricing/PricingCard";

const plans = [
  {
    price: 0,
    period: "/user per month",
    tagline: "Perfect for casual users",
    features: [
      "Access to all essential tools",
      "Daily limits on file size & conversions",
      "Standard processing speed",
      "Basic image & PDF features",
      "5 daily free tokens to use premium tools",
    ],
    highlighted: true,
  },
  {
    price: 8,
    period: "/user per month",
    tagline: "For students, creators, and freelancers",
    features: [
      "Access all tools",
      "Batch processing support (10 files)",
      "Faster processing",
      "No ads",
      "250 tokens",
    ],
    highlighted: true,
  },
  {
    price: 12,
    period: "/user per month",
    tagline: "For small businesses",
    features: [
      "Access all tools",
      "Batch processing support (20 files)",
      "Faster processing",
      "No ads",
      "500 tokens",
    ],
    highlighted: true,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <main className="section-radial flex-1 flex flex-col">
      <section className="pt-28 pb-20 px-6 max-w-7xl mx-auto w-full">
        <div className="text-center mb-12">
          <SectionLabel>Pricing</SectionLabel>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Plans and Pricing
          </h1>
          <p className="text-slate-400 text-base mb-8">
            Flexible plans and solutions for business of all sizes
          </p>
          <BillingToggle yearly={yearly} onChange={setYearly} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          {plans.map((plan, i) => (
            <PricingCard key={i} {...plan} yearly={yearly} />
          ))}
        </div>
      </section>
    </main>
  );
}
