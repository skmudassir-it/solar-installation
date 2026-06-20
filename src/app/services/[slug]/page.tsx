import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome, faBuilding, faBatteryFull, faBolt, faStar, faCheck, faArrowLeft } from "@fortawesome/free-solid-svg-icons";

const services: Record<string, {
  title: string;
  subtitle: string;
  icon: any;
  description: string;
  features: { title: string; detail: string }[];
  benefits: string[];
  pricing: string;
  image: string;
}> = {
  "residential-solar": {
    title: "Residential Solar",
    subtitle: "Power your home with clean, affordable solar energy",
    icon: faHome,
    description: "Our residential solar systems are custom-designed for your home's unique energy profile. We analyze your roof orientation, shading, and energy consumption to engineer a system that maximizes production and savings. With $0-down financing and the 30% federal tax credit, most homeowners see positive cash flow from day one.",
    features: [
      { title: "Free Home Assessment", detail: "On-site evaluation of your roof, energy usage, and solar potential — no obligation." },
      { title: "Custom System Design", detail: "Engineered specifically for your home's architecture and energy needs." },
      { title: "Premium Panels", detail: "Tier-1 panels from LG, REC, and Panasonic with 25-year performance warranty." },
      { title: "Smart Monitoring", detail: "Real-time production and consumption tracking via mobile app." },
    ],
    benefits: ["Average 70% reduction in electric bills", "Increase home value by 4.1% on average", "25-year panel and inverter warranty", "$0-down financing available", "30% federal tax credit eligible"],
    pricing: "Starting at $12,500 (after tax credit) — typical 8-12 kW system",
    image: "/images/services/residential-solar.svg",
  },
  "commercial-solar": {
    title: "Commercial Solar",
    subtitle: "Reduce operating costs and achieve sustainability goals",
    icon: faBuilding,
    description: "Commercial solar isn't just an environmental decision — it's a strategic financial one. Our team designs and installs systems for office buildings, warehouses, retail centers, and manufacturing facilities. With accelerated depreciation (MACRS) and the ITC, commercial systems often achieve ROI in 3-5 years.",
    features: [
      { title: "Energy Audit", detail: "Comprehensive analysis of your facility's consumption patterns and peak demand." },
      { title: "ROI Modeling", detail: "Detailed financial projections including tax benefits, incentives, and utility rate structures." },
      { title: "Commercial-Grade Equipment", detail: "High-efficiency panels and inverters rated for continuous commercial operation." },
      { title: "O&M Plans", detail: "Operations and maintenance packages with guaranteed performance levels." },
    ],
    benefits: ["ROI typically in 3-5 years", "Accelerated depreciation (MACRS)", "30% federal ITC + state incentives", "Hedge against rising utility rates", "Meet ESG and sustainability targets"],
    pricing: "Custom pricing — contact us for a free commercial assessment",
    image: "/images/services/commercial-solar.svg",
  },
  "battery-storage": {
    title: "Battery Storage",
    subtitle: "Store solar energy for when you need it most",
    icon: faBatteryFull,
    description: "Battery storage transforms your solar system from a daytime-only power source into a 24/7 energy solution. Store excess daytime production for evening use, protect against grid outages, and optimize for time-of-use rate plans. We install and configure Tesla Powerwall, Enphase, and LG Chem systems.",
    features: [
      { title: "Backup Power", detail: "Automatic switchover during grid outages — keep essential circuits running." },
      { title: "Time-of-Use Savings", detail: "Store cheap solar energy and use it during peak-rate evening hours." },
      { title: "Smart Management", detail: "AI-driven charging/discharging optimized for your utility rate structure." },
      { title: "Scalable", detail: "Start with one battery and expand as your needs grow." },
    ],
    benefits: ["Power during grid outages", "Maximize solar self-consumption", "Reduce peak demand charges", "Qualifies for 30% federal tax credit", "Integrates with existing solar systems"],
    pricing: "Starting at $9,500 (after tax credit) per Powerwall 3 unit",
    image: "/images/services/battery-storage.svg",
  },
  "solar-maintenance": {
    title: "Solar Maintenance",
    subtitle: "Keep your system at peak performance year-round",
    icon: faBolt,
    description: "Solar panels are low-maintenance, but not no-maintenance. Dust, debris, bird droppings, and equipment wear can reduce output by 5-25% annually. Our maintenance plans include professional cleaning, inverter health checks, wiring inspections, and performance analytics to ensure your system produces at its rated capacity.",
    features: [
      { title: "Annual Inspections", detail: "Comprehensive check of all panels, inverters, wiring, and mounting hardware." },
      { title: "Professional Cleaning", detail: "Deionized water and soft-brush cleaning that won't scratch or damage panels." },
      { title: "Performance Reports", detail: "Monthly production analytics comparing actual vs. expected output." },
      { title: "24/7 Support", detail: "Priority support line for any system issues or questions." },
    ],
    benefits: ["Restore 5-25% lost production", "Extend system lifespan", "Maintain warranty compliance", "Early detection of equipment issues", "Peace of mind"],
    pricing: "Plans starting at $199/year — includes annual cleaning and inspection",
    image: "/images/services/solar-maintenance.svg",
  },
};

export async function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services[slug];
  if (!service) return { title: "Not Found" };
  return { title: service.title, description: service.subtitle };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services[slug];
  if (!service) return notFound();

  return (
    <>
      <section className="py-16 sm:py-20 bg-gradient-to-b from-emerald-50/50 to-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/services" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-6">
            <FontAwesomeIcon icon={faArrowLeft} className="size-3" /> Back to Services
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <FontAwesomeIcon icon={service.icon} className="size-7" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{service.title}</h1>
              <p className="text-muted-foreground">{service.subtitle}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <p className="text-lg text-muted-foreground leading-relaxed mb-10">{service.description}</p>

              <h2 className="text-2xl font-bold mb-6">What&apos;s Included</h2>
              <div className="grid sm:grid-cols-2 gap-4 mb-10">
                {service.features.map((feat, i) => (
                  <Card key={i} className="glass-card p-4">
                    <div className="flex gap-3">
                      <FontAwesomeIcon icon={faCheck} className="size-4 text-emerald-500 mt-0.5 shrink-0" />
                      <div>
                        <h3 className="font-semibold text-sm mb-1">{feat.title}</h3>
                        <p className="text-xs text-muted-foreground">{feat.detail}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <Card className="glass-card p-6 sticky top-24">
                <h3 className="font-semibold text-lg mb-4">Key Benefits</h3>
                <ul className="space-y-3 mb-6">
                  {service.benefits.map((b, i) => (
                    <li key={i} className="text-sm flex items-start gap-2">
                      <FontAwesomeIcon icon={faStar} className="size-3 text-amber-500 mt-0.5 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t">
                  <p className="text-sm font-semibold mb-1">Pricing</p>
                  <p className="text-sm text-muted-foreground mb-4">{service.pricing}</p>
                  <Link href="/contact" className="inline-flex w-full">
                    <Button className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white">
                      Get Free Quote
                    </Button>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-emerald-50/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-6">Schedule your free consultation and get a custom proposal within 48 hours.</p>
          <Link href="/contact" className="inline-flex">
            <Button size="lg" className="bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white shadow-lg shadow-emerald-500/25">
              Schedule Free Assessment
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
