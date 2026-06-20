"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faSun, faPhone } from "@fortawesome/free-solid-svg-icons";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-amber-500 text-white overflow-hidden animate-flash">
        <div className="flex animate-marquee whitespace-nowrap py-2 text-sm font-semibold tracking-wide">
          <span className="inline-block px-8">☀️ Free Solar Assessment — Save Up to 70% on Energy Bills — Call Today! ☀️</span>
          <span className="inline-block px-8">☀️ Free Solar Assessment — Save Up to 70% on Energy Bills — Call Today! ☀️</span>
        </div>
      </div>
      <nav className={cn("sticky top-0 z-50 transition-all", scrolled ? "glass-nav" : "bg-white/90 backdrop-blur-sm border-b border-white/60")}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <FontAwesomeIcon icon={faSun} className="size-7 text-amber-500" />
              <span className="text-xl font-bold tracking-tight">
                <span className="text-emerald-700">Sun</span><span className="text-amber-500">Vault</span>
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="inline-flex">
                  <Button
                    variant="ghost"
                    className={cn(
                      "text-sm font-medium",
                      pathname === link.href
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">
              <a href="tel:+18005551234" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1.5">
                <FontAwesomeIcon icon={faPhone} className="size-3.5" />
                (800) 555-1234
              </a>
              <Link href="/contact" className="inline-flex">
                <Button className="bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white shadow-md">
                  Free Quote
                </Button>
              </Link>
            </div>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger className="md:hidden">
                <Button variant="ghost" size="icon">
                  <FontAwesomeIcon icon={faBars} className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64 pt-12">
                <div className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href} className="inline-flex" onClick={() => setOpen(false)}>
                      <Button
                        variant="ghost"
                        className={cn(
                          "w-full justify-start text-base",
                          pathname === link.href ? "bg-primary/10 text-primary" : ""
                        )}
                      >
                        {link.label}
                      </Button>
                    </Link>
                  ))}
                  <div className="mt-4 pt-4 border-t">
                    <Link href="/contact" className="inline-flex w-full" onClick={() => setOpen(false)}>
                      <Button className="w-full">Free Quote</Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </>
  );
}
