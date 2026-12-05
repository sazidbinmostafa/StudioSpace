
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Search,
  CalendarCheck,
  CreditCard,
  Camera,
  Upload,
  Settings,
  Bell,
  CheckCircle2,
  ShieldCheck,
  Clock,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "How It Works | StudioSpace",
    description: "Learn more about StudioSpace and our mission.",
};

const bookingSteps = [
  {
    number: "01",
    icon: Search,
    title: "Discover Your Space",
    description:
      "Explore a wide range of creative studios. Filter by category, location, price, and amenities to find the perfect match for your project.",
  },
  {
    number: "02",
    icon: CalendarCheck,
    title: "Choose Your Schedule",
    description:
      "Check studio details, explore photos, review amenities, and select a date and time that works for you.",
  },
  {
    number: "03",
    icon: CreditCard,
    title: "Request a Booking",
    description:
      "Submit your booking request with your preferred schedule. Track your booking status from your personal dashboard.",
  },
  {
    number: "04",
    icon: Camera,
    title: "Create Something Amazing",
    description:
      "Once your booking is confirmed, visit your selected studio and bring your creative vision to life.",
  },
];

const hostingSteps = [
  {
    number: "01",
    icon: Upload,
    title: "Create Your Listing",
    description:
      "Add your studio name, description, location, photos, pricing, and available amenities to showcase your space.",
  },
  {
    number: "02",
    icon: Settings,
    title: "Manage Your Space",
    description:
      "Keep your studio information and availability up to date so creators can find the right space for their needs.",
  },
  {
    number: "03",
    icon: Bell,
    title: "Receive Booking Requests",
    description:
      "View incoming booking requests and manage them directly from your dashboard.",
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Welcome Creators",
    description:
      "Confirm bookings, prepare your studio, and give creators a great environment for their next project.",
  },
];

const benefits = [
  {
    icon: Search,
    title: "Easy Discovery",
    description:
      "Find creative spaces with helpful categories, filters, and detailed studio information.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Information",
    description:
      "Review studio descriptions, amenities, photos, and pricing before making a booking request.",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description:
      "Explore studio availability and choose a schedule that fits your project.",
  },
  {
    icon: MapPin,
    title: "Spaces for Every Creator",
    description:
      "Discover photography studios, film stages, podcast rooms, music suites, and more.",
  },
];

function HowItWorks() {
  return (
    <main className="overflow-hidden bg-background">
      {/* Hero Section */}
      <section className="relative border-b border-border">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-24 text-center sm:px-8 sm:py-32 lg:px-10">
          <span className="inline-flex items-center rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-500">
            Simple. Flexible. Creative.
          </span>

          <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Great spaces.
            <span className="text-purple-500"> Great creations.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            Whether you are looking for the perfect studio or sharing your own
            creative space, StudioSpace makes the process simple from start
            to finish.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/studios"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-purple-600 px-6 font-semibold text-white transition hover:bg-purple-700"
            >
              Find a Studio <ArrowRight size={18} />
            </Link>

            <Link
              href="/add-studio"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-border px-6 font-semibold text-foreground transition hover:border-purple-500 hover:text-purple-500"
            >
              List Your Studio
            </Link>
          </div>
        </div>
      </section>

      {/* Booking Steps */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-500">
            For Creators
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Book your perfect creative space.
          </h2>

          <p className="mt-4 leading-7 text-muted-foreground">
            Finding and booking your next studio takes just four simple steps.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bookingSteps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative rounded-2xl border border-border bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-purple-500/40"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500 transition group-hover:bg-purple-600 group-hover:text-white">
                    <Icon size={24} />
                  </div>

                  <span className="text-3xl font-extrabold text-purple-500/20">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-bold text-foreground">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Host Steps */}
      <section className="border-y border-border bg-muted/20">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-500">
              For Studio Owners
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Turn your space into an opportunity.
            </h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              Share your creative workspace with a community of creators and
              manage your listings with ease.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {hostingSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="group rounded-2xl border border-border bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-purple-500/40"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500 transition group-hover:bg-purple-600 group-hover:text-white">
                      <Icon size={24} />
                    </div>

                    <span className="text-3xl font-extrabold text-purple-500/20">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-lg font-bold text-foreground">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-500">
            Why StudioSpace
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything you need to create.
          </h2>

          <p className="mt-4 leading-7 text-muted-foreground">
            We have designed StudioSpace to make discovering and sharing creative
            spaces easier for everyone.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="flex gap-5 rounded-2xl border border-border bg-card p-6 sm:p-8"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
                  <Icon size={24} />
                </div>

                <div>
                  <h3 className="font-bold text-foreground">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl bg-purple-600 px-7 py-16 text-center sm:px-12">
          <div className="absolute -right-20 -top-32 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-20 h-72 w-72 rounded-full bg-black/10 blur-3xl" />

          <div className="relative">
            <CheckCircle2 className="mx-auto text-white" size={38} />

            <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl">
              Ready to bring your ideas to life?
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-purple-100">
              Your next creative project deserves the perfect space. Start
              exploring StudioSpace today.
            </p>

            <Link
              href="/studios"
              className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 font-semibold text-purple-700 transition hover:bg-purple-50"
            >
              Explore Studios <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default HowItWorks;
