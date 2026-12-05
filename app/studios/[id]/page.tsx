
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Users,
  Clock,
  ShieldCheck,
  CheckCircle2,
  UserRound,
} from "lucide-react";
import Image from "next/image";
import BookNowButton from "@/components/studios/BookingButton";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { getServerToken } from "@/lib/serverToken";

interface Studio {
  _id: string;
  title: string;
  category: string;
  hourlyRate: number;
  securityDeposit: number;
  maxCapacity: number;
  location: string;
  address?: string;
  imageUrl: string;
  amenities: string[];
  overview: string;
  owner?: {
    name: string;
    email: string;
  };
}

async function getStudio(id: string): Promise<Studio> {

  const token = await getServerToken();

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/studios/${id}`,
    {
      headers: {
        authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    },
  );

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    throw new Error("Failed to fetch studio");
  }

  return response.json();
}

async function StudioDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const studio = await getStudio(id);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">

        {/* Back Button */}
        <Link
          href="/studios"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-purple-500"
        >
          <ArrowLeft size={18} />
          Back to Studios
        </Link>

        {/* Studio Image */}
        <div className="relative h-75 overflow-hidden rounded-2xl md:h-120">
          <Image
            src={studio.imageUrl}
            alt={studio.title}
            className="h-full w-full object-cover"
            fill
          />

          <span className="absolute bottom-5 left-5 rounded-full bg-purple-600 px-4 py-2 text-sm font-medium text-white">
            {studio.category}
          </span>
        </div>

        {/* Main Content */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3">

          {/* Left Content */}
          <div className="space-y-10 lg:col-span-2">

            {/* Title and Location */}
            <div>
              <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                {studio.title}
              </h1>

              <p className="mt-4 flex items-center gap-2 text-muted-foreground">
                <MapPin size={18} className="text-purple-500" />
                {studio.location}
              </p>

              {studio.address && (
                <p className="mt-1 pl-6 text-sm text-muted-foreground">
                  {studio.address}
                </p>
              )}
            </div>

            {/* Studio Information */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">

              <div className="rounded-xl border border-border bg-card p-5">
                <Clock className="mb-3 text-purple-500" size={22} />
                <p className="text-sm text-muted-foreground">
                  Hourly Rate
                </p>
                <h3 className="mt-1 text-xl font-bold">
                  ৳{studio.hourlyRate}
                </h3>
              </div>

              <div className="rounded-xl border border-border bg-card p-5">
                <ShieldCheck className="mb-3 text-purple-500" size={22} />
                <p className="text-sm text-muted-foreground">
                  Security Deposit
                </p>
                <h3 className="mt-1 text-xl font-bold">
                  ৳{studio.securityDeposit}
                </h3>
              </div>

              <div className="col-span-2 rounded-xl border border-border bg-card p-5 md:col-span-1">
                <Users className="mb-3 text-purple-500" size={22} />
                <p className="text-sm text-muted-foreground">
                  Maximum Capacity
                </p>
                <h3 className="mt-1 text-xl font-bold">
                  {studio.maxCapacity} Guests
                </h3>
              </div>

            </div>

            {/* Overview */}
            <section>
              <h2 className="text-2xl font-bold">
                About This Studio
              </h2>

              <p className="mt-4 leading-8 text-muted-foreground">
                {studio.overview}
              </p>
            </section>

            {/* Amenities */}
            <section>
              <h2 className="text-2xl font-bold">
                Studio Amenities
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {studio.amenities?.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-3 rounded-lg border border-border bg-card p-4"
                  >
                    <CheckCircle2
                      size={18}
                      className="shrink-0 text-purple-500"
                    />
                    <span className="text-sm">
                      {amenity}
                    </span>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">

            {/* Booking Card */}
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-sm text-muted-foreground">
                Starting from
              </p>

              <h2 className="mt-2 text-3xl font-bold text-purple-500">
                ৳{studio.hourlyRate}
                <span className="text-sm font-normal text-muted-foreground">
                  / hour
                </span>
              </h2>

              <div className="my-6 border-t border-border" />

              <div className="space-y-4 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-muted-foreground">
                    Security Deposit
                  </span>
                  <span className="font-medium">
                    ৳{studio.securityDeposit}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-muted-foreground">
                    Maximum Guests
                  </span>
                  <span className="font-medium">
                    {studio.maxCapacity}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-muted-foreground">
                    Category
                  </span>
                  <span className="font-medium">
                    {studio.category}
                  </span>
                </div>
              </div>

              <BookNowButton studio={studio} />

              <p className="mt-4 text-center text-xs text-muted-foreground">
                Start Your Creative Journey By Booking Now
              </p>
            </div>

            {/* Owner Information */}
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-lg font-bold">
                Studio Host
              </h3>

              <div className="mt-5 flex items-center gap-3">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-purple-500/10">
                  <UserRound
                    size={23}
                    className="text-purple-500"
                  />
                </div>

                <div className="min-w-0">
                  <p className="font-semibold">
                    {studio.owner?.name || "Studio Host"}
                  </p>
                  <p className="truncate text-sm text-muted-foreground">
                    {studio.owner?.email || "Host information unavailable"}
                  </p>
                </div>
              </div>
            </div>

          </aside>
        </div>
      </div>
    </div>
  );
}

function StudioDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl animate-pulse px-5 py-10 md:px-8">
          <div className="h-8 w-40 rounded bg-muted" />
          <div className="mt-8 h-100 rounded-2xl bg-muted" />
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="h-80 rounded-2xl bg-muted lg:col-span-2" />
            <div className="h-80 rounded-2xl bg-muted" />
          </div>
        </div>
      }
    >
      <StudioDetails params={params} />
    </Suspense>
  );
}

export default StudioDetailsPage;
