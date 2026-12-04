
"use client";

import React from "react";
import Link from "next/link";
import {
  Building2,
  CalendarDays,
  Clock,
  Plus,
  ArrowUpRight,
  ArrowRight,
  Camera,
  Search,
  CalendarCheck,
  Settings,
} from "lucide-react";

import { useSession } from "@/lib/auth-client";

function Dashboard() {
  const { data: session, isPending } = useSession();

  const user = session?.user;

  const stats = [
    {
      title: "My Studios",
      value: "0",
      description: "Your listed creative spaces",
      icon: Building2,
    },
    {
      title: "Total Bookings",
      value: "0",
      description: "Bookings received or made",
      icon: CalendarDays,
    },
    {
      title: "Pending Requests",
      value: "0",
      description: "Bookings awaiting confirmation",
      icon: Clock,
    },
  ];


  if (isPending) {
    return (
      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="h-48 animate-pulse rounded-2xl bg-muted" />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-36 animate-pulse rounded-2xl bg-muted"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
        {/* Welcome Section */}
        <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-purple-800 via-purple-700 to-violet-600 p-7 text-white sm:p-10">
          <div className="relative z-10 max-w-2xl">
            <p className="text-sm font-medium text-purple-200">
              YOUR CREATIVE SPACE
            </p>

            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
              Welcome back, {user?.name?.split(" ")[0] || "Creator"}!
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-6 text-purple-100 sm:text-base">
              Manage your studios, keep track of bookings, and make more room
              for creativity.
            </p>

            <Link
              href="/dashboard/add-studio"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-purple-700 transition hover:bg-purple-50"
            >
              <Plus size={18} />
              Add New Studio
            </Link>
          </div>

          <div className="absolute -right-10 -top-16 hidden h-72 w-72 rounded-full border-35 border-white/10 lg:block" />
          <div className="absolute -bottom-32 right-32 hidden h-64 w-64 rounded-full border-30 border-white/10 lg:block" />
        </div>

        {/* Dashboard Heading */}
        <div className="mb-6 mt-12">
          <h2 className="text-xl font-bold sm:text-2xl">
            Dashboard Overview
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {"Here's"} an overview of your StudioSpace activities.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-border bg-card p-6 transition hover:border-purple-500/40"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
                    <Icon size={23} />
                  </div>

                  <span className="text-3xl font-bold tabular-nums">
                    {stat.value}
                  </span>
                </div>

                <h3 className="mt-5 font-semibold">{stat.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Recent Bookings */}
        <div className="mt-12 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold">Recent Bookings</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Keep track of your latest booking activities.
              </p>
            </div>

            <Link
              href="/dashboard/my-bookings"
              className="inline-flex items-center gap-2 text-sm font-semibold text-purple-500 transition hover:text-purple-400"
            >
              View All Bookings
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="flex flex-col items-center justify-center py-14 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-500/10 text-purple-500">
              <CalendarDays size={30} />
            </div>

            <h3 className="mt-5 text-lg font-semibold">
              No bookings yet
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
              Your recent bookings will appear here. Explore creative studios
              and find the perfect space for your next project.
            </p>

            <Link
              href="/studios"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700"
            >
              <Camera size={17} />
              Explore Studios
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
