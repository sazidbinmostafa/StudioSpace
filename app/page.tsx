"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  Clapperboard,
  Mic2,
  Music2,
  Palette,
} from "lucide-react";


import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import dynamic from "next/dynamic";

const HeroSlider = dynamic(
  () => import("@/components/home/HeroSlider"),
  {
    ssr: false,
    loading: () => (
      <div className="h-162 animate-pulse bg-muted md:h-175" />
    ),
  }
);


const categories = [
  {
    name: "Photography",
    description: "Perfect lighting and backdrops",
    icon: Camera,
    count: "120+ Studios",
  },
  {
    name: "Film & Video",
    description: "Professional production stages",
    icon: Clapperboard,
    count: "85+ Studios",
  },
  {
    name: "Podcast",
    description: "Soundproof recording spaces",
    icon: Mic2,
    count: "60+ Studios",
  },
  {
    name: "Music",
    description: "Recording and rehearsal rooms",
    icon: Music2,
    count: "45+ Studios",
  },
  {
    name: "Art & Design",
    description: "Creative workshops and spaces",
    icon: Palette,
    count: "35+ Studios",
  },
];




function Home() {
  return (
    <main className="overflow-hidden bg-background">

      {/* Hero Section */}
      <HeroSlider />

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-500">
              Explore by category
            </p>
            <h2 className="mt-3 text-3xl font-bold text-foreground tracking-tight sm:text-4xl">
              Find the space for your craft.
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground">
              Whatever you create, {"there's"} a space designed to help you do it
              better.
            </p>
          </div>

          <Link
            href="/studios"
            className="inline-flex items-center gap-2 text-sm font-semibold text-purple-500 hover:text-purple-400"
          >
            Explore all studios <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                href="/studios"
                key={category.name}
                className="group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/5"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500 transition-colors group-hover:bg-purple-600 group-hover:text-white">
                  <Icon size={27} />
                </div>

                <h3 className="mt-6 font-semibold">{category.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {category.description}
                </p>

                <p className="mt-5 text-xs font-medium text-purple-500">
                  {category.count}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

    </main>
  );
}

export default Home;
