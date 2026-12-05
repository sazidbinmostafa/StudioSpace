"use client";

import React from "react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Camera,
  CheckCircle,
  Clapperboard,
  Headset,
  Search,
  ShieldCheck,
} from "lucide-react";


import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import dynamic from "next/dynamic";
import FeaturedStudios from "@/components/home/FeaturedStudios";
import Link from "next/link";
import StudioCategories from "@/components/home/StudioCategories";


const HeroSlider = dynamic(
  () => import("@/components/home/HeroSlider"),
  {
    ssr: false,
    loading: () => (
      <div className="h-162 animate-pulse bg-muted md:h-175" />
    ),
  }
);


const steps = [
  {
    step: "01",
    icon: "search",
    title: "Discover Spaces",
    description:
      "Explore a wide range of creative studios that match your project and vision.",
  },
  {
    step: "02",
    icon: "calendar-days",
    title: "Select Shoot Hours",
    description:
      "Choose your preferred studio and plan the time you need for your production.",
  },
  {
    step: "03",
    icon: "check-circle",
    title: "Book Instantly",
    description:
      "Reserve your creative space with a simple booking process.",
  },
  {
    step: "04",
    icon: "clapperboard",
    title: "Create & Produce",
    description:
      "Walk into your chosen space and focus on creating something amazing.",
  },
]




function Home() {
  return (
    <main className="overflow-hidden bg-background">

      {/* Hero Section */}
      <HeroSlider />

      <section>
        <FeaturedStudios />
      </section>

      <section>
        <StudioCategories/>
      </section>


      {/* How Booking Works */}
      <section className="bg-background px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-purple-500">
              Simple & Seamless
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              How Booking Works
            </h2>

            <p className="mt-4 text-muted-foreground">
              Find your perfect creative space and bring your ideas to life
              in just four simple steps.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((item) => (
              <div
                key={item.step}
                className="group relative rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500 transition-colors group-hover:bg-purple-600 group-hover:text-white">
                    {item.icon === "search" && <Search size={26} />}
                    {item.icon === "calendar-days" && <CalendarDays size={26} />}
                    {item.icon === "check-circle" && <CheckCircle size={26} />}
                    {item.icon === "clapperboard" && <Clapperboard size={26} />}
                  </div>

                  <span className="text-3xl font-bold text-purple-500/20">
                    {item.step}
                  </span>
                </div>

                <h3 className="mb-3 text-xl font-bold text-foreground">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Host Guarantee & Creator Support */}
      <section className="bg-card/40 px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left Content */}
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-purple-500">
                Your Creative Journey Matters
              </p>

              <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
                Create With Confidence.
                <span className="text-purple-500">
                  {"We've"} Got Your Back.
                </span>
              </h2>

              <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
                Whether you are hosting a creative space or producing
                your next masterpiece, StudioSpace is designed to make
                every experience safer, easier, and more reliable.
              </p>

              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700"
              >Learn More About Us<ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Features */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-6 transition hover:border-purple-500/50">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
                  <ShieldCheck size={25} />
                </div>

                <h3 className="mb-2 font-bold text-foreground">
                  Liability Protection
                </h3>

                <p className="text-sm leading-6 text-muted-foreground">
                  Clear booking policies and guidance to help protect
                  both hosts and creators.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 transition hover:border-purple-500/50">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
                  <BadgeCheck size={25} />
                </div>

                <h3 className="mb-2 font-bold text-foreground">
                  Verified Profiles
                </h3>

                <p className="text-sm leading-6 text-muted-foreground">
                  Build trust through transparent profiles and
                  reliable community interactions.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 transition hover:border-purple-500/50">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
                  <Camera size={25} />
                </div>

                <h3 className="mb-2 font-bold text-foreground">
                  Equipment Safety
                </h3>

                <p className="text-sm leading-6 text-muted-foreground">
                  Encourage responsible equipment handling and
                  clear studio usage guidelines.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 transition hover:border-purple-500/50">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
                  <Headset size={25} />
                </div>

                <h3 className="mb-2 font-bold text-foreground">
                  24/7 Host Support
                </h3>

                <p className="text-sm leading-6 text-muted-foreground">
                  Get help with booking questions, studio concerns,
                  and platform-related issues.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

export default Home;
