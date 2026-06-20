import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome, faBuilding, faBatteryFull, faBolt, faStar, faArrowRight } from "@fortawesome/free-solid-svg-icons";

export const metadata: Metadata = {
  title: "Solar Services",
  description: "Complete solar solutions — residential, commercial, battery storage, and maintenance. Custom-designed systems with 25-year warranty.",
};

const services = [
  { slug: "residential-solar", icon: faHome, title: "Residential Solar", description: "Custom rooftop solar systems designed for your home. Cut your electric bill by up to 70% with a system sized perfectly for your energy needs.", features: ["Free Home Assessment", "Custom System Design", "25-Year Panel Warranty", "$0 Down Financing", "Smart Monitoring App"], image: "/images/services/residential-solar.jpg" },
  { slug: "commercial-solar", icon: faBuilding, title: "Commercial Solar", description: "Reduce operating costs and meet ESG goals with commercial-grade solar. From office parks to warehouses — we design for maximum ROI.", features: ["Energy Audit & ROI Analysis", "Commercial-Grade Panels", "Tax Incentive Maximization", "Ongoing Performance Monitoring", "PPA & Lease Options"], image: "/images/services/commercial-solar.jpg" },
  { slug: "battery-storage", icon: faBatteryFull, title: "Battery Storage", description: "Store excess solar energy for nighttime use and backup power. Tesla Powerwall, Enphase, and LG Chem solutions.", features: ["Backup Power During Outages", "Time-of-Use Optimization", "Smart Energy Management", "Scalable Storage Capacity", "Remote Monitoring"], image: "/images/services/battery-storage.jpg" },
  { slug: "solar-maintenance", icon: faBolt, title: "Solar Maintenance", description: "Professional cleaning, inspection, and performance monitoring to keep your system at peak efficiency year after year.", features: ["Annual Comprehensive Inspections", "Professional Panel Cleaning", "Performance Analytics", "Inverter Health Checks", "24/7 Support"], image: "/images/services/solar-maintenance.jpg" },
];

export default function ServicesPage() {
  return (
    <>
      <section className="py-16 sm:py-20 bg-gradient-to-b from-emerald-50/50 to-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-3 bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-emerald-200">Services</Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">Complete Solar Solutions</h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">From initial assessment to ongoing maintenance — everything you need for clean, affordable energy.</p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8">
            {services.map((service, i) => (
              <Card key={i} className="glass-card overflow-hidden">
                <div className="grid lg:grid-cols-3">
                  <div className="w-full h-48 lg:h-auto bg-muted flex items-center justify-center overflow-hidden">
                    <div className="flex size-20 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                      <FontAwesomeIcon icon={service.icon} className="size-9" />
                    </div>
                  </div>
                  <div className="lg:col-span-2 p-6 sm:p-8">
                    <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                    <CardDescription className="text-base mb-4">{service.description}</CardDescription>
                    <ul className="grid sm:grid-cols-2 gap-2 mb-6">
                      {service.features.map((f, j) => (
                        <li key={j} className="text-sm text-muted-foreground flex items-center gap-2">
                          <FontAwesomeIcon icon={faStar} className="size-3 text-amber-500 shrink-0" /> {f}
                        </li>
                      ))}
                    </ul>
                    <Link href={`/services/${service.slug}`} className="inline-flex">
                      <Button className="bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white">
                        Learn More <FontAwesomeIcon icon={faArrowRight} className="size-3.5 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
