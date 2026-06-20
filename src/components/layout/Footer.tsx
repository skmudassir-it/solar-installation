import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun } from "@fortawesome/free-solid-svg-icons";
import { faFacebook, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";

const footerLinks = {
  Services: [
    { href: "/services/residential-solar", label: "Residential Solar" },
    { href: "/services/commercial-solar", label: "Commercial Solar" },
    { href: "/services/battery-storage", label: "Battery Storage" },
    { href: "/services/solar-maintenance", label: "Maintenance" },
  ],
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/projects", label: "Our Projects" },
    { href: "/pricing", label: "Pricing" },
    { href: "/contact", label: "Contact" },
  ],
  Support: [
    { href: "/contact", label: "Free Assessment" },
    { href: "/contact", label: "Support" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <FontAwesomeIcon icon={faSun} className="size-6 text-amber-500" />
              <span className="text-xl font-bold text-white">
                <span>Sun</span><span className="text-amber-500">Vault</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Powering a sustainable future with premium solar solutions for homes and businesses across America.
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">
                <FontAwesomeIcon icon={faFacebook} className="size-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">
                <FontAwesomeIcon icon={faInstagram} className="size-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">
                <FontAwesomeIcon icon={faLinkedin} className="size-5" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
          &copy; {new Date().getFullYear()} SunVault Solar Solutions. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
