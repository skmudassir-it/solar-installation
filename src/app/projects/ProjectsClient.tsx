"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSolarPanel, faMapMarkerAlt } from "@fortawesome/free-solid-svg-icons";
import { motion, AnimatePresence } from "framer-motion";

interface Project {
  title: string;
  location: string;
  category: string;
  specs: string;
  description: string;
  image: string;
}

const projects: Project[] = [
  { title: "Riverside Community Solar Farm", location: "Austin, TX", category: "commercial", specs: "2.4 MW · 7,200 Panels · 8 Acres", description: "Community solar farm powering 400+ homes with clean energy. Ground-mount tracking system for maximum production.", image: "/images/projects/riverside-solar-farm.jpg" },
  { title: "GreenTech Office Park", location: "Denver, CO", category: "commercial", specs: "480 kW · 1,200 Panels · Rooftop + Carport", description: "Full-campus solar installation including rooftop arrays and solar carports for a 120,000 sq ft office park.", image: "/images/projects/greentech-office.jpg" },
  { title: "Hilltop Estate Residence", location: "Boulder, CO", category: "residential", specs: "15 kW · 38 Panels + 2 Powerwalls", description: "Premium residential installation with battery backup. Whole-home backup capable with smart load management.", image: "/images/projects/hilltop-residence.jpg" },
  { title: "Mesa Verde School District", location: "Phoenix, AZ", category: "commercial", specs: "1.2 MW · 3,600 Panels · 5 Schools", description: "District-wide solar initiative across five K-12 schools. Expected to save $2.8M over 25 years.", image: "/images/projects/mesa-verde-schools.jpg" },
  { title: "Lakeside Modern Home", location: "Portland, OR", category: "residential", specs: "10 kW · 26 Panels + 1 Powerwall", description: "Architectural solar integration with all-black panels matching the home's modern aesthetic.", image: "/images/projects/lakeside-modern.jpg" },
  { title: "Sunrise Logistics Warehouse", location: "Dallas, TX", category: "commercial", specs: "850 kW · 2,100 Panels · Flat Roof", description: "Ballasted flat-roof installation for a 200,000 sq ft distribution center. ROI projected at 3.2 years.", image: "/images/projects/sunrise-logistics.jpg" },
  { title: "Oakwood Subdivision", location: "Orlando, FL", category: "residential", specs: "120 kW · 15 Homes", description: "Builder partnership — 15 new construction homes with integrated solar as standard feature.", image: "/images/projects/oakwood-subdivision.jpg" },
  { title: "Harvest Foods Grocery Chain", location: "Sacramento, CA", category: "commercial", specs: "320 kW · 800 Panels · 4 Locations", description: "Multi-site retail solar deployment with battery storage for refrigeration backup.", image: "/images/projects/harvest-foods.jpg" },
  { title: "Canyon Ridge Farm", location: "Boise, ID", category: "residential", specs: "22 kW · 55 Panels + 3 Powerwalls", description: "Off-grid capable farm installation with ground-mount array and whole-property backup.", image: "/images/projects/canyon-ridge-farm.jpg" },
];

const categories = ["all", "residential", "commercial"] as const;

export default function ProjectsClient() {
  const [filter, setFilter] = useState<string>("all");

  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <section className="py-16 sm:py-20 bg-gradient-to-b from-emerald-50/50 to-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-3 bg-amber-100 text-amber-700 hover:bg-amber-100 border-amber-200">Our Work</Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">Featured Projects</h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">Explore our portfolio of residential and commercial solar installations across America.</p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Tabs value={filter} onValueChange={(v: string | null) => setFilter(v || "all")} className="mb-10">
            <div className="flex justify-center">
              <TabsList>
                <TabsTrigger value="all">All Projects</TabsTrigger>
                <TabsTrigger value="residential">Residential</TabsTrigger>
                <TabsTrigger value="commercial">Commercial</TabsTrigger>
              </TabsList>
            </div>
          </Tabs>

          <AnimatePresence mode="wait">
            <motion.div key={filter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <Card className="glass-card overflow-hidden h-full">
                    <div className="w-full h-48 bg-muted flex items-center justify-center overflow-hidden">
                      <FontAwesomeIcon icon={faSolarPanel} className="size-16 text-emerald-200" />
                    </div>
                    <CardContent className="p-5">
                      <Badge className="mb-2" variant="secondary">{project.category}</Badge>
                      <h3 className="font-semibold text-lg mb-1">{project.title}</h3>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mb-2">
                        <FontAwesomeIcon icon={faMapMarkerAlt} className="size-3" /> {project.location}
                      </p>
                      <p className="text-xs font-medium text-emerald-600 mb-3">{project.specs}</p>
                      <p className="text-sm text-muted-foreground">{project.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
