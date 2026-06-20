import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faStar, faSun } from "@fortawesome/free-solid-svg-icons";

export const metadata: Metadata = {
  title: "Pricing Plans",
  description: "Transparent solar pricing — residential, commercial, and battery storage plans. $0-down financing available.",
};

const plans = [
  {
    name: "Starter",
    price: "$12,500",
    subtitle: "After federal tax credit",
    description: "Perfect for smaller homes with moderate energy needs.",
    features: ["8 kW System", "20 Tier-1 Panels", "String Inverter", "25-Year Panel Warranty", "10-Year Inverter Warranty", "Smart Monitoring App", "Professional Installation"],
    popular: false,
  },
  {
    name: "Premium",
    price: "$18,900",
    subtitle: "After federal tax credit",
    description: "The most popular choice — optimal for 3-4 bedroom homes.",
    features: ["12 kW System", "30 Tier-1 Panels", "Microinverters", "25-Year Panel Warranty", "25-Year Microinverter Warranty", "Smart Monitoring App", "Professional Installation", "1 Year Free Maintenance", "Production Guarantee"],
    popular: true,
  },
  {
    name: "Elite + Battery",
    price: "$28,400",
    subtitle: "After federal tax credit",
    description: "Complete energy independence with whole-home backup.",
    features: ["15 kW System", "38 Tier-1 Panels", "Microinverters", "Tesla Powerwall 3", "Whole-Home Backup", "25-Year Full Warranty", "Smart Monitoring App", "Professional Installation", "2 Years Free Maintenance", "Production Guarantee", "Priority Support"],
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="py-16 sm:py-20 bg-gradient-to-b from-emerald-50/50 to-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-3 bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-emerald-200">Pricing</Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">Simple, Transparent Pricing</h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">All prices shown after the 30% federal tax credit. $0-down financing available on all plans.</p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {plans.map((plan, i) => (
              <Card key={i} className={`glass-card overflow-hidden relative ${plan.popular ? "ring-2 ring-emerald-500 shadow-lg shadow-emerald-500/10" : ""}`}>
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white text-xs font-semibold px-4 py-1 rounded-bl-xl">
                    Most Popular
                  </div>
                )}
                <CardHeader className={plan.popular ? "pt-8" : ""}>
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <div className="mt-2">
                    <span className="text-4xl font-extrabold">{plan.price}</span>
                  </div>
                  <CardDescription>{plan.subtitle}</CardDescription>
                  <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm">
                        <FontAwesomeIcon icon={faCheck} className="size-3.5 text-emerald-500 mt-0.5 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="inline-flex w-full">
                    <Button className={`w-full ${plan.popular ? "bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white" : ""}`} variant={plan.popular ? "default" : "outline"}>
                      Get Started
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-emerald-50/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {[
              { q: "How does the 30% federal tax credit work?", a: "The federal solar Investment Tax Credit (ITC) allows you to deduct 30% of your solar system cost from your federal taxes. If your system costs $25,000, you receive a $7,500 tax credit. There is no cap on the credit amount." },
              { q: "What financing options are available?", a: "We offer $0-down solar loans with competitive rates (as low as 4.99% APR), solar leases, and Power Purchase Agreements (PPAs). Our team will help you choose the option that maximizes your savings." },
              { q: "How long does installation take?", a: "Most residential installations are completed in 1-3 days. The full process from signing to power-on typically takes 4-8 weeks, including permitting and utility interconnection." },
              { q: "What happens during a power outage?", a: "Without battery storage, your solar system automatically shuts off during a grid outage for safety (anti-islanding). With a battery system, your home automatically switches to battery power within milliseconds." },
              { q: "Do solar panels work on cloudy days?", a: "Yes — solar panels still produce electricity on cloudy days, typically at 10-25% of their rated capacity. Our system designs account for your local weather patterns to ensure year-round production targets are met." },
            ].map((faq, i) => (
              <details key={i} className="glass-card group p-0 overflow-hidden">
                <summary className="cursor-pointer list-none p-4 font-medium flex items-center justify-between">
                  {faq.q}
                  <svg className="size-4 transition-transform group-open:rotate-180 shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </summary>
                <p className="px-4 pb-4 text-muted-foreground text-sm">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
