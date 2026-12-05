
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Clapperboard,
  Mic2,
  Music2,
  Palette,
  Users,
  Lightbulb,
  Heart,
  ShieldCheck,
  Target,
  Rocket,
} from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us | StudioSpace",
    description: "Learn more about StudioSpace and our mission.",
};

const values = [
  {
    icon: Lightbulb,
    title: "Creativity First",
    description:
      "We believe every great idea deserves the right environment. We make creative spaces accessible to everyone.",
  },
  {
    icon: Users,
    title: "Community Driven",
    description:
      "We connect creators and studio owners, building a supportive community where creativity can thrive.",
  },
  {
    icon: ShieldCheck,
    title: "Trust & Transparency",
    description:
      "Clear pricing, reliable listings, and a straightforward booking experience help everyone book with confidence.",
  },
  {
    icon: Heart,
    title: "Passion for Creators",
    description:
      "We're passionate about helping photographers, filmmakers, musicians, and artists bring their ideas to life.",
  },
];

const categories = [
  { icon: Camera, name: "Photography Studios" },
  { icon: Clapperboard, name: "Film & Video Spaces" },
  { icon: Mic2, name: "Podcast Studios" },
  { icon: Music2, name: "Music Recording Rooms" },
  { icon: Palette, name: "Art & Design Workshops" },
];

function AboutUs() {
  return (
    <main className="overflow-hidden bg-background">
      {/* Hero Section */}
      <section className="relative border-b border-border">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-24 text-center sm:px-8 sm:py-32 lg:px-10">

          <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            A space for every
            <span className="text-purple-500"> creative idea.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            StudioSpace is a peer-to-peer creative workspace marketplace
            connecting talented creators with inspiring studios. We make it
            easier to find the perfect space, collaborate, and create something
            extraordinary.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/studios"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-purple-600 px-6 font-semibold text-white transition hover:bg-purple-700"
            >
              Explore Studios <ArrowRight size={18} />
            </Link>

            <Link
              href="/add-studio"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-border px-6 font-semibold text-foreground transition hover:border-purple-500 hover:text-purple-500"
            >
              Become a Host
            </Link>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:px-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-500">
            Our Story
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Bringing creators and creative spaces together.
          </h2>

          <div className="mt-6 space-y-5 text-base leading-8 text-muted-foreground">
            <p>
              Every creator needs more than an idea. Photographers need the
              right lighting, filmmakers need production stages, podcasters
              need quiet recording rooms, and musicians need inspiring spaces
              to make music.
            </p>

            <p>
              Finding these spaces {"shouldn't"} be complicated. {"That's"} why we
              created StudioSpace — a platform designed to bring creative
              people and studio owners together in one place.
            </p>

            <p>
              Whether {"you're"} looking for a professional studio for your next
              project or want to share your creative space with others,
              StudioSpace makes the connection easier.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-purple-500/10 blur-2xl" />
          <div className="relative grid grid-cols-2 gap-4">
            <div className="flex min-h-52 flex-col justify-between rounded-2xl border border-border bg-card p-6">
              <Camera size={32} className="text-purple-500" />
              <div>
                <h3 className="text-lg font-bold">Create</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Turn ideas into reality.
                </p>
              </div>
            </div>

            <div className="mt-10 flex min-h-52 flex-col justify-between rounded-2xl border border-border bg-purple-500/10 p-6">
              <Users size={32} className="text-purple-500" />
              <div>
                <h3 className="text-lg font-bold">Connect</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Meet creative people.
                </p>
              </div>
            </div>

            <div className="flex min-h-52 flex-col justify-between rounded-2xl border border-border bg-purple-500/10 p-6">
              <Target size={32} className="text-purple-500" />
              <div>
                <h3 className="text-lg font-bold">Discover</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Find your perfect space.
                </p>
              </div>
            </div>

            <div className="mt-10 flex min-h-52 flex-col justify-between rounded-2xl border border-border bg-card p-6">
              <Rocket size={32} className="text-purple-500" />
              <div>
                <h3 className="text-lg font-bold">Grow</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Take your craft further.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-border bg-muted/20">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-20 sm:px-8 md:grid-cols-2 lg:px-10">
          <div className="rounded-2xl border border-border bg-card p-8 sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
              <Target size={25} />
            </div>

            <h2 className="mt-6 text-2xl font-bold">Our Mission</h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              To make professional creative spaces more accessible by
              connecting creators with studio owners through a simple,
              transparent, and reliable booking experience.
            </p>
          </div>

          <div className="rounded-2xl border border-purple-500/20 bg-purple-500/5 p-8 sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
              <Rocket size={25} />
            </div>

            <h2 className="mt-6 text-2xl font-bold">Our Vision</h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              To become a trusted creative workspace marketplace where
              creators everywhere can discover inspiring environments,
              collaborate, and bring their most ambitious ideas to life.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-500">
            What We Believe
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            The values behind everything we do.
          </h2>

          <p className="mt-4 leading-7 text-muted-foreground">
            Our values shape how we build the platform and how we connect
            people across the creative community.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className="rounded-2xl border border-border bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-purple-500/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
                  <Icon size={25} />
                </div>

                <h3 className="mt-6 text-lg font-bold">{value.title}</h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Creative Spaces */}
      <section className="border-y border-border bg-muted/20">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-500">
              What You Can Discover
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              One platform. Endless possibilities.
            </h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              From photography sessions to music production, find a space
              that fits your creative vision.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  href="/studios"
                  key={category.name}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-4 text-sm font-medium transition hover:border-purple-500/50 hover:text-purple-500"
                >
                  <Icon size={21} className="text-purple-500" />
                  {category.name}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl bg-purple-600 px-7 py-16 text-center sm:px-12">
          <div className="absolute -right-20 -top-32 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-20 h-72 w-72 rounded-full bg-black/10 blur-3xl" />

          <div className="relative">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Your next creative project starts here.
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-purple-100">
              Discover inspiring studios, meet creative people, and find the
              perfect environment to bring your ideas to life.
            </p>

            <Link
              href="/studios"
              className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 font-semibold text-purple-700 transition hover:bg-purple-50"
            >
              Find Your Studio <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AboutUs;
