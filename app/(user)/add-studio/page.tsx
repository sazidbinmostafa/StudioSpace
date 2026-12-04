
import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Camera,
  CheckCircle2,
  CircleDollarSign,
  Clock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";
import AddStudioForm from "@/components/studios/AddStudioForm";

function AddStudioPage() {
  return (
    <div className="min-h-screen bg-background px-5 py-10 sm:px-8 lg:py-14">
      <div className="mx-auto max-w-6xl">

        {/* Back Navigation */}
        <Link
          href="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-purple-500"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        {/* Page Heading */}
        <div className="mb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-500">
            <Sparkles size={15} />
            Become a Studio Host
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Share Your Creative Space.
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            Turn your studio into an opportunity. List your creative
            space, connect with talented creators, and earn by sharing
            what you have built.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="mb-10 grid gap-4 sm:grid-cols-3">
          <Card className="border-border bg-card">
            <CardContent className="flex items-start gap-4 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
                <CircleDollarSign size={23} />
              </div>
              <div>
                <h3 className="font-semibold">Earn Extra Income</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Monetize your creative space.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardContent className="flex items-start gap-4 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
                <Clock size={23} />
              </div>
              <div>
                <h3 className="font-semibold">Flexible Bookings</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Manage your own availability.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardContent className="flex items-start gap-4 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
                <ShieldCheck size={23} />
              </div>
              <div>
                <h3 className="font-semibold">Creator Community</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Connect with creative professionals.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">

          {/* Form Area */}
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="mb-8 flex items-center gap-4 border-b border-border pb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
                <Building2 size={25} />
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  Studio Details
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Tell creators about your space.
                </p>
              </div>
            </div>

            {/* AddStudioForm goes here */}
            <AddStudioForm/>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">

            {/* Listing Guide */}
            <Card className="overflow-hidden border-border bg-card">
              <div className="bg-linear-to-br from-purple-700 to-violet-950 p-6 text-white">
                <Sparkles size={25} className="mb-4" />
                <h3 className="text-xl font-bold">
                  Make Your Studio Stand Out
                </h3>
                <p className="mt-2 text-sm leading-6 text-purple-100">
                  A great listing helps creators find the perfect
                  space for their next project.
                </p>
              </div>

              <CardContent className="space-y-4 p-5">
                <p className="text-sm font-semibold">
                  Listing checklist
                </p>

                {[
                  "Add a clear studio title",
                  "Choose the right category",
                  "Upload a quality studio image",
                  "Set your hourly pricing",
                  "List available amenities",
                  "Write a detailed overview",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2
                      size={17}
                      className="shrink-0 text-purple-500"
                    />
                    <span className="text-sm text-muted-foreground">
                      {item}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Help Card */}
            <div className="rounded-2xl border border-purple-500/20 bg-purple-500/5 p-5">
              <h3 className="font-semibold">
                Need a little inspiration?
              </h3>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Explore other creative spaces to see how hosts
                present their studios.
              </p>

              <Link
                href="/studios"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-purple-500 transition hover:text-purple-400"
              >
                Explore Studios
                <ArrowRight size={16} />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default AddStudioPage;
