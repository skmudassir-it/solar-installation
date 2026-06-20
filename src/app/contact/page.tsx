"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope, faMapMarkerAlt, faSun, faCheck } from "@fortawesome/free-solid-svg-icons";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [service, setService] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, service }),
      });
      if (res.ok) setSubmitted(true);
    } catch {} finally { setLoading(false); }
  };

  if (submitted) {
    return (
      <section className="py-20">
        <div className="mx-auto max-w-xl px-4 text-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mx-auto mb-6">
            <FontAwesomeIcon icon={faCheck} className="size-8" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Thank You!</h1>
          <p className="text-muted-foreground mb-6">Your free assessment request has been submitted. A solar specialist will contact you within 24 hours.</p>
          <Link href="/" className="inline-flex">
            <Button variant="outline">Back to Home</Button>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="py-16 sm:py-20 bg-gradient-to-b from-emerald-50/50 to-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-3 bg-amber-100 text-amber-700 hover:bg-amber-100 border-amber-200">Get Started</Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">Free Solar Assessment</h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">Fill out the form below and a solar specialist will provide a custom proposal within 48 hours.</p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <Card className="glass-card p-6 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Full Name *</label>
                      <Input name="name" required placeholder="John Smith" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Email *</label>
                      <Input name="email" type="email" required placeholder="john@example.com" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Phone *</label>
                      <Input name="phone" type="tel" required placeholder="(555) 123-4567" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Service Interest</label>
                      <Select value={service} onValueChange={(v: string | null) => setService(v || "")}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="residential-solar">Residential Solar</SelectItem>
                          <SelectItem value="commercial-solar">Commercial Solar</SelectItem>
                          <SelectItem value="battery-storage">Battery Storage</SelectItem>
                          <SelectItem value="solar-maintenance">Solar Maintenance</SelectItem>
                          <SelectItem value="other">Other / Not Sure</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Property Address *</label>
                    <Input name="address" required placeholder="123 Main St, City, State" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Average Monthly Electric Bill</label>
                    <Input name="bill" placeholder="$200" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Additional Notes</label>
                    <Textarea name="notes" placeholder="Tell us about your property, energy goals, or any questions..." rows={4} />
                  </div>
                  <Button type="submit" disabled={loading} size="lg" className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white shadow-lg shadow-emerald-500/25">
                    {loading ? "Submitting..." : "Get Your Free Assessment"}
                  </Button>
                </form>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="glass-card p-6">
                <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <FontAwesomeIcon icon={faPhone} className="size-4 text-emerald-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Phone</p>
                      <p className="text-sm text-muted-foreground">(800) 555-1234</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FontAwesomeIcon icon={faEnvelope} className="size-4 text-emerald-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Email</p>
                      <p className="text-sm text-muted-foreground">info@sunvaultsolar.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="size-4 text-emerald-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Headquarters</p>
                      <p className="text-sm text-muted-foreground">1200 Solar Way, Suite 300<br />Austin, TX 78701</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="glass-card p-6">
                <h3 className="font-semibold text-lg mb-3">Why Choose SunVault?</h3>
                <ul className="space-y-2">
                  {["Free, no-obligation assessment", "Custom system design", "Response within 24 hours", "No high-pressure sales", "Transparent pricing"].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <FontAwesomeIcon icon={faCheck} className="size-3 text-emerald-500 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
