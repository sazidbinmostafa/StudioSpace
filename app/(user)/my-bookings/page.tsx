
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import {
  CalendarDays,
  MapPin,
  Clock,
  ShieldCheck,
  ArrowRight,
  ClipboardList,
} from "lucide-react";
import { toast } from "sonner";
import { getClientToken } from "@/lib/clientToken";

interface Booking {
  _id: string;
  studioId: string;
  title: string;
  category: string;
  hourlyRate: number;
  securityDeposit: number;
  location: string;
  imageUrl: string;
  bookingDate: string;
  status: string;
  createdAt: string;
  booker: {
    name: string;
    email: string;
  };
}

function MyBookingsPage() {
  const { data: session, isPending } = useSession();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const email = session?.user?.email;


  useEffect(() => {
    if (!email) return;

    async function getBookings() {

      const token = await getClientToken();
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/bookings/my-bookings?email=${encodeURIComponent(email!)}`,{
          headers: {
            authorization: `Bearer ${token}`,
          }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch bookings.");
        }

        setBookings(data);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    getBookings();
  }, [email]);

  if (isPending || loading) {
    return (
      <div className="mx-auto max-w-7xl animate-pulse px-5 py-12 md:px-8">
        <div className="h-9 w-56 rounded bg-muted" />
        <div className="mt-3 h-4 w-80 max-w-full rounded bg-muted" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[1, 2].map((item) => (
            <div key={item} className="h-80 rounded-2xl bg-muted" />
          ))}
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <ClipboardList size={48} className="text-purple-500" />
        <h1 className="mt-5 text-2xl font-bold">Login Required</h1>
        <p className="mt-2 text-muted-foreground">
          Please log in to view your bookings.
        </p>
        <Link
          href="/login"
          className="mt-6 rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white hover:bg-purple-700"
        >
          Login Now
        </Link>
      </div>
    );
  }


  const handleCancelBooking = async (bookingId: string) => {
    if (!session?.user?.email) return;
    const token = await getClientToken();
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/bookings/${bookingId}/cancel`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            email: session.user.email,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to cancel booking.");
      }

      toast.success("Booking cancelled successfully!");

      setBookings((previousBookings) =>
        previousBookings.map((booking) =>
          booking._id === bookingId
            ? { ...booking, status: "Cancelled" }
            : booking
        )
      );

    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8">

        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-medium text-purple-500">
              Your Reservations
            </p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">
              My Bookings
            </h1>
            <p className="mt-3 text-muted-foreground">
              Keep track of all the studios {"you've"} booked.
            </p>
          </div>

          <Link
            href="/studios"
            className="inline-flex items-center gap-2 text-sm font-semibold text-purple-500 hover:text-purple-400"
          >
            Explore Studios
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Booking Count */}
        <div className="mt-8 rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">
            Total Bookings
          </p>
          <p className="mt-1 text-3xl font-bold">
            {bookings.length}
          </p>
        </div>

        {/* Error State */}
        {error && (
          <div className="mt-8 rounded-xl border border-red-500/30 bg-red-500/10 p-5 text-sm text-red-500">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!error && bookings.length === 0 && (
          <div className="mt-10 flex flex-col items-center rounded-2xl border border-border bg-card px-5 py-16 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-purple-500/10">
              <ClipboardList
                size={30}
                className="text-purple-500"
              />
            </div>

            <h2 className="mt-5 text-xl font-bold">
              No Bookings Yet
            </h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              You {"haven't"} booked any creative studios yet.
              Explore our studios and find the perfect space
              for your next project.
            </p>

            <Link
              href="/studios"
              className="mt-6 rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-purple-700"
            >
              Explore Studios
            </Link>
          </div>
        )}

        {/* Booking Cards */}
        {!error && bookings.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="overflow-hidden rounded-2xl border border-border bg-card"
              >
                {/* Studio Image */}
                <div className="relative h-56">
                  <Image
                    src={booking.imageUrl}
                    alt={booking.title}
                    fill
                    className="object-cover"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-purple-600 px-3 py-1.5 text-xs font-semibold text-white">
                    {booking.category}
                  </span>
                </div>

                <div className="p-5">
                  {/* Title and Status */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h2 className="text-xl font-bold">
                      {booking.title}
                    </h2>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${booking.status === "Cancelled"
                        ? "bg-red-500/10 text-red-500" : "bg-yellow-500/10 text-yellow-500"
                        }`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin size={16} className="text-purple-500" />
                    {booking.location}
                  </p>

                  <div className="my-5 border-t border-border" />

                  {/* Booking Information */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CalendarDays size={15} />
                        Booking Date
                      </p>
                      <p className="mt-2 text-sm font-semibold">
                        {booking.bookingDate}
                      </p>
                    </div>

                    <div>
                      <p className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock size={15} />
                        Hourly Rate
                      </p>
                      <p className="mt-2 text-sm font-semibold">
                        ${booking.hourlyRate}/hour
                      </p>
                    </div>

                    <div>
                      <p className="flex items-center gap-2 text-xs text-muted-foreground">
                        <ShieldCheck size={15} />
                        Security Deposit
                      </p>
                      <p className="mt-2 text-sm font-semibold">
                        ${booking.securityDeposit}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <Link
                      href={`/studios/${booking.studioId}`}
                      className="flex w-full items-center justify-center gap-2 rounded-lg border border-purple-500/40 px-5 py-3 text-sm font-semibold text-purple-500 transition-colors hover:bg-purple-500/10"
                    >
                      View Studio
                      <ArrowRight size={16} />
                    </Link>
                    {booking.status === "Pending" && (
                      <button
                        onClick={() => handleCancelBooking(booking._id)}
                        className="rounded-lg border border-red-500/30 px-4 py-3 text-sm font-medium text-red-500 transition hover:bg-red-500 hover:text-white w-full cursor-pointer"
                      >
                        Cancel Booking
                      </button>
                    )}

                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyBookingsPage;
