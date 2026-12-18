"use client";

import Link from "next/link";
import { SHOP_PHONES } from "@/src/lib/shopPhones";
import Image from "next/image";
import { Phone, Mail, MapPin, Facebook, Instagram, Clock } from "lucide-react";
import logo from "@/public/logo.jpeg";

const Footer = () => {
  const handleLinkClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src={logo}
                alt="Somerville Mobile"
                width={48}
                height={48}
                className="rounded-lg object-cover"
              />
              <span className="font-bold text-lg">
                Somerville<span className="text-primary">Mobile</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Your trusted partner for device repairs, quality products, and
              professional services in Somerville and the Mornington Peninsula.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  onClick={handleLinkClick}
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  onClick={handleLinkClick}
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  href="/booking"
                  onClick={handleLinkClick}
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  Book a Repair
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  onClick={handleLinkClick}
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  onClick={handleLinkClick}
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="font-semibold">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy"
                  onClick={handleLinkClick}
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  onClick={handleLinkClick}
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>

            <h4 className="font-semibold pt-4">Business Hours</h4>
            <div className="flex items-start gap-2 text-muted-foreground text-sm">
              <Clock className="h-4 w-4 text-primary mt-0.5" />
              <div>
                <p>Mon–Fri: 10:00 AM – 5:00 PM</p>
                <p>Saturday: 10:30 AM – 3:30 PM</p>
                <p>Sunday: 11:00 AM – 2:30 PM</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold">Contact Us</h4>
            <ul className="space-y-3">
              {SHOP_PHONES.map((phone) => (
                <li
                  key={phone.label}
                  className="flex items-center gap-3 text-muted-foreground text-sm"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  <a
                    href={phone.href}
                    className="hover:text-foreground transition-colors"
                  >
                    {phone.label}: {phone.display}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3 text-muted-foreground text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <a
                  href={`mailto:${process.env.NEXT_PUBLIC_SHOP_EMAIL || "info@somervillemobile.com.au"}`}
                  className="hover:text-foreground transition-colors"
                >
                  {process.env.NEXT_PUBLIC_SHOP_EMAIL ||
                    "info@somervillemobile.com.au"}
                </a>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground text-sm">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <a
                  href={
                    process.env.NEXT_PUBLIC_SHOP_LOCATION_URL ||
                    "https://maps.google.com/?q=Shop+14,+49+Eramosa+Road+West,+Somerville+VIC+3912"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  {(process.env.NEXT_PUBLIC_SHOP_ADDRESS ||
                    "Shop 14, 49 Eramosa Road West, Somerville, VIC 3912").split(",").map((line, i) => (
                    <span key={i}>
                      {line.trim()}
                      {i < (process.env.NEXT_PUBLIC_SHOP_ADDRESS ||
                        "Shop 14, 49 Eramosa Road West, Somerville, VIC 3912").split(",").length - 1 && <br />}
                    </span>
                  ))}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-muted-foreground text-sm">
          <p>
            &copy; {new Date().getFullYear()} Somerville Mobile. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
