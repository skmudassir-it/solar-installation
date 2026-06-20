"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSolarPanel, faBolt, faBatteryFull, faSun, faHome, faBuilding, faLeaf, faChartLine, faShield, faStar } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";

const services = [
  { icon: faHome, title: "Residential Solar", description: "Custom rooftop solar systems designed for your home's energy needs — cut your electric bill by up to 70%.", features: ["Free Assessment", "Custom Design", "25-Year Warranty"], image: "/images/services/residential-solar.svg" },
  { icon: faBuilding, title: "Commercial Solar", description: "Scale your business with solar — reduce operating costs and meet sustainability goals with commercial-grade systems.", features: ["Energy Audit", "ROI Analysis", "Tax Incentives"], image: "/images/services/commercial-solar.svg" },
  { icon: faBatteryFull, title: "Battery Storage", description: "Store excess solar energy with Tesla Powerwall and Enphase batteries — stay powered through outages.", features: ["Backup Power", "Time-of-Use Savings", "Smart Monitoring"], image: "/images/services/battery-storage.svg" },
  { icon: faBolt, title: "Solar Maintenance", description: "Keep your system performing at peak efficiency with professional cleaning, inspection, and monitoring.", features: ["Annual Inspections", "Panel Cleaning", "Performance Reports"], image: "/images/services/solar-maintenance.svg" },
];

const features = [
  { icon: faChartLine, title: "Zero Upfront Cost", description: "Flexible financing options including $0-down solar loans and PPAs." },
  { icon: faShield, title: "25-Year Warranty", description: "Industry-leading warranty on panels, inverters, and workmanship." },
  { icon: faSun, title: "NREL Certified Installers", description: "Every installation handled by NABCEP-certified solar professionals." },
  { icon: faLeaf, title: "30% Federal Tax Credit", description: "Maximize savings with the federal solar investment tax credit (ITC)." },
];

const projects = [
  { title: "Riverside Community Solar Farm", location: "Austin, TX", specs: "2.4 MW · 7,200 Panels", image: "/images/projects/riverside-solar-farm.svg" },
  { title: "GreenTech Office Park", location: "Denver, CO", specs: "480 kW · 1,200 Panels", image: "/images/projects/greentech-office.svg" },
  { title: "Hilltop Estate Residence", location: "Boulder, CO", specs: "15 kW · 38 Panels + Battery", image: "/images/projects/hilltop-residence.svg" },
];

const testimonials = [
  { name: "Sarah Mitchell", location: "Austin, TX", text: "SunVault transformed our energy bills. We went from $380/month to under $40. The team was professional from assessment through install.", rating: 5 },
  { name: "David Chen", location: "Denver, CO", text: "The commercial install for our warehouse was seamless. ROI in under 5 years. Highly recommend for any business.", rating: 5 },
  { name: "Maria Gonzalez", location: "Phoenix, AZ", text: "Added battery storage to our existing system. Now we don't even notice when the grid goes down. Game changer.", rating: 5 },
  { name: "James Walker", location: "Portland, OR", text: "Professional crew, clean install, great monitoring app. Everything I wanted in a solar company.", rating: 5 },
  { name: "Linda Park", location: "San Diego, CA", text: "The free assessment was actually useful — not a high-pressure sale. They designed exactly what my home needed.", rating: 5 },
];

export default function HomeClient() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-amber-50/50 to-sky-50" />
        <div className="absolute top-20 right-10 opacity-10">
          <FontAwesomeIcon icon={faSolarPanel} className="size-96 text-emerald-600" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <Badge className="mb-4 bg-amber-100 text-amber-700 hover:bg-amber-100 border-amber-200">☀️ Powering 10,000+ Homes</Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
                Your Future<br />
                <span className="bg-gradient-to-r from-emerald-600 to-amber-500 bg-clip-text text-transparent">Powered by the Sun</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed">
                Premium solar installation for homes and businesses. Custom-designed systems, 25-year warranty, zero upfront cost options, and average savings of 70% on energy bills.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="inline-flex">
                  <Button size="lg" className="bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white shadow-lg shadow-emerald-500/25">
                    Get Free Assessment
                  </Button>
                </Link>
                <Link href="/services" className="inline-flex">
                  <Button size="lg" variant="outline">View Services</Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                <Card className="glass-card text-center p-6">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 mx-auto mb-4">
                    <FontAwesomeIcon icon={feat.icon} className="size-5" />
                  </div>
                  <h3 className="font-semibold mb-1">{feat.title}</h3>
                  <p className="text-sm text-muted-foreground">{feat.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-transparent to-emerald-50/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-3 bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-emerald-200">Our Services</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Complete Solar Solutions</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">From design to installation to ongoing maintenance — we handle every aspect of your solar journey.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                <Link href={`/services/${service.title.toLowerCase().replace(/\s+/g, "-")}`} className="block group">
                  <Card className="glass-card overflow-hidden h-full transition-shadow hover:shadow-lg">
                    <div className="w-full h-40 bg-muted flex items-center justify-center overflow-hidden">
                      <div className="flex size-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                        <FontAwesomeIcon icon={service.icon} className="size-7" />
                      </div>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg">{service.title}</CardTitle>
                      <CardDescription className="text-sm">{service.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="pb-6">
                      <ul className="space-y-1.5">
                        {service.features.map((f, j) => (
                          <li key={j} className="text-xs text-muted-foreground flex items-center gap-1.5">
                            <FontAwesomeIcon icon={faStar} className="size-2.5 text-amber-500" /> {f}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Preview */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-3 bg-amber-100 text-amber-700 hover:bg-amber-100 border-amber-200">Recent Projects</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Solar Installations We&apos;re Proud Of</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">From residential rooftops to commercial solar farms — see our work in action.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                <Card className="glass-card overflow-hidden">
                  <div className="w-full h-48 bg-muted flex items-center justify-center overflow-hidden">
                    <FontAwesomeIcon icon={faSolarPanel} className="size-16 text-emerald-200" />
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-semibold mb-1">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{project.location}</p>
                    <Badge variant="secondary" className="text-xs">{project.specs}</Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/projects" className="inline-flex">
              <Button variant="outline">View All Projects</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-emerald-50/30 to-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-3 bg-amber-100 text-amber-700 hover:bg-amber-100 border-amber-200">Testimonials</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">What Our Customers Say</h2>
          </div>
          <TestimonialCarousel items={testimonials} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Card className="glass-card p-10 sm:p-14">
            <FontAwesomeIcon icon={faSun} className="size-12 text-amber-500 mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Ready to Go Solar?</h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">Get a free, no-obligation solar assessment. See how much you can save in under 5 minutes.</p>
            <Link href="/contact" className="inline-flex">
              <Button size="lg" className="bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white shadow-lg shadow-emerald-500/25">
                Start Your Free Assessment
              </Button>
            </Link>
          </Card>
        </div>
      </section>
    </>
  );
}
