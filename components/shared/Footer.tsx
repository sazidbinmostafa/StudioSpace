
import React, { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { SiFacebook, SiInstagram, SiYoutube } from "@icons-pack/react-simple-icons";
import CurrentYear from "./CurrentYear";
import logo from "../../app/icon.png"
import Image from "next/image";


function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex w-fit items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl text-white">
                <Image
                        src={logo}
                        alt="StudioSpace Logo"
                        width={32}
                        height={32}
                    />
              </div>
              <span className="text-xl font-bold tracking-tight">
                Studio<span className="text-purple-500">Space</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-muted-foreground">
              A creative home for creators. Discover inspiring studios,
              connect with space owners, and bring your next big idea to life.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <Link
                href="https://www.facebook.com/"
                target="_blank"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition hover:border-purple-500 hover:bg-purple-500 hover:text-white"
              >
                <SiFacebook size={17} />
              </Link>
              <Link
                href="https://www.instagram.com/"
                target="_blank"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition hover:border-purple-500 hover:bg-purple-500 hover:text-white"
              >
                <SiInstagram size={17} />
              </Link>
              <Link
                href="https://www.youtube.com/"
                target="_blank"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition hover:border-purple-500 hover:bg-purple-500 hover:text-white"
              >
                <SiYoutube size={17} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="transition hover:text-purple-500">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/studios" className="transition hover:text-purple-500">
                  Explore Studios
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="transition hover:text-purple-500">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="transition hover:text-purple-500">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/dashboard/add-studio" className="transition hover:text-purple-500">
                  List Your Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-foreground">Explore Categories</h3>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              {[
                "Photography Studios",
                "Film & Video Spaces",
                "Podcast Studios",
                "Music Recording",
                "Art & Design Spaces",
              ].map((category) => (
                <li key={category}>
                  <Link
                    href="/studios"
                    className="transition hover:text-purple-500"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground">Get in Touch</h3>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Have a question or need help? {"We'd"} love to hear from you.
            </p>

            <div className="mt-5 space-y-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <Mail size={17} className="shrink-0 text-purple-500" />
                <a
                  href="mailto:hello@studiospace.com"
                  className="transition hover:text-purple-500"
                >
                  hello@studiospace.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={17} className="shrink-0 text-purple-500" />
                <a href="tel:+8801234567890" className="transition hover:text-purple-500">
                  +880 1234-567890
                </a>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={17} className="shrink-0 text-purple-500" />
                <span>Dhaka, Bangladesh</span>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-16 flex flex-col justify-between gap-6 rounded-2xl border border-purple-500/20 bg-purple-500/5 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-xl font-bold text-foreground">
              Stay in the creative loop.
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Get updates about new studios, creative spaces, and opportunities.
            </p>
          </div>

          <form className="flex w-full max-w-md gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="h-11 min-w-0 flex-1 rounded-lg border border-border bg-background px-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-purple-500"
            />
            <button
              type="submit"
              className="flex h-11 items-center gap-2 rounded-lg bg-purple-600 px-4 text-sm font-semibold text-white transition hover:bg-purple-700"
            >
              Subscribe
              <ArrowRight size={16} />
            </button>
          </form>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-muted-foreground">
            © <Suspense fallback="2026"><CurrentYear/></Suspense> StudioSpace. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="/privacy-policy" className="transition hover:text-purple-500">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-purple-500">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
