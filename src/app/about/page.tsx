import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faUsers, faAward, faHandshake } from "@fortawesome/free-solid-svg-icons";

export const metadata: Metadata = {
  title: "About Us",
  description: "SunVault Solar Solutions — NABCEP-certified solar installers with 15+ years of experience. 10,000+ installations across America.",
};

const stats = [
  { value: "10,000+", label: "Installations" },
  { value: "15+", label: "Years Experience" },
  { value: "250+", label: "Team Members" },
  { value: "98%", label: "Customer Satisfaction" },
];

const values = [
  { icon: faAward, title: "Excellence", description: "NABCEP-certified installers, Tier-1 equipment, and rigorous quality standards on every project." },
  { icon: faHandshake, title: "Integrity", description: "Transparent pricing, no hidden fees, and honest assessments — even when solar isn't the right fit." },
  { icon: faUsers, title: "Community", description: "We invest in the communities we serve through local hiring, education, and non-profit partnerships." },
  { icon: faSun, title: "Sustainability", description: "Every installation is a step toward a cleaner, more resilient energy future for everyone." },
];

export default function AboutPage() {
  return (
    <>
      <section className="py-16 sm:py-20 bg-gradient-to-b from-emerald-50/50 to-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge className="mb-3 bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-emerald-200">About Us</Badge>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6">Powering America&apos;s Clean Energy Future</h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              SunVault Solar Solutions was founded in 2010 with a simple mission: make premium solar energy accessible and affordable for every American home and business. Over 15 years and 10,000 installations later, that mission hasn&apos;t changed — but our technology, expertise, and reach have grown exponentially.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10">
            {stats.map((stat, i) => (
              <Card key={i} className="glass-card text-center p-6">
                <div className="text-3xl font-extrabold text-emerald-600 mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                What started as a two-person operation in a garage has grown into one of America&apos;s most trusted solar installation companies. Our founder, Michael Torres, was an electrical engineer who saw firsthand how outdated energy infrastructure was costing families and businesses.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Today, SunVault employs over 250 solar professionals across 8 states. We&apos;ve installed systems on everything from 1,200 sq ft starter homes to 2.4 MW community solar farms. Every project — regardless of size — receives the same meticulous engineering and quality control.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We&apos;re NABCEP-certified, fully licensed and insured, and maintain an A+ rating with the Better Business Bureau. But our proudest metric is our 98% customer satisfaction rate — because at SunVault, every installation is a relationship.
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-500 to-amber-500 rounded-3xl p-0.5">
              <div className="bg-white rounded-3xl p-8">
                <h3 className="text-xl font-bold mb-6">Our Certifications</h3>
                <div className="space-y-4">
                  {["NABCEP Certified Installers", "Licensed & Insured in All 50 States", "Tesla Powerwall Certified Installer", "Enphase Gold Installer", "BBB A+ Rating", "SEIA Member"].map((cert, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm">
                      <div className="size-2 rounded-full bg-emerald-500 shrink-0" />
                      {cert}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-emerald-50/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => (
              <Card key={i} className="glass-card text-center p-6">
                <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 mx-auto mb-4">
                  <FontAwesomeIcon icon={val.icon} className="size-5" />
                </div>
                <h3 className="font-semibold mb-2">{val.title}</h3>
                <p className="text-sm text-muted-foreground">{val.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Let&apos;s Build Something Sustainable</h2>
          <p className="text-muted-foreground mb-8">Ready to join 10,000+ homeowners and businesses who&apos;ve made the switch to solar?</p>
          <Link href="/contact" className="inline-flex">
            <Button size="lg" className="bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white shadow-lg shadow-emerald-500/25">
              Get Your Free Assessment
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
