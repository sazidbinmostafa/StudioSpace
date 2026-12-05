"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { toast } from "sonner";
import { Studio } from "@/types/Studio";
import { getClientToken } from "@/lib/clientToken";

interface BookNowButtonProps {
    studio: Studio;
}

function BookNowButton({ studio }: BookNowButtonProps) {
    const { data: session, isPending } = useSession();
    const [isBooking, setIsBooking] = useState(false);
    const router = useRouter();

    const user = session?.user;

    function getBookingDate() {
        return new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Dhaka",
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        }).format(new Date());
    }

    const handleBooking = async () => {
        if (!session) {
            router.push("/login");
            return;
        }

        try {
            setIsBooking(true);
            const bookingDate = getBookingDate();
            const newBookingStudio = {
                studioId: studio._id,
                title: studio.title,
                category: studio.category,
                hourlyRate: studio.hourlyRate,
                securityDeposit: studio.securityDeposit,
                location: studio.location,
                imageUrl: studio.imageUrl,
                booker: {
                    name: user?.name,
                    email: user?.email
                },
                bookingDate: bookingDate, 
            }
            const token = await getClientToken();
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/bookings`, {
                method: "POST",
                headers: {
                    authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ newBookingStudio }),
            }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Booking failed");
            }

            toast.success("Studio booked successfully!");
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Something went wrong"
            );
        } finally {
            setIsBooking(false);
        }
    };

    return (
        <button
            onClick={handleBooking}
            disabled={isPending || isBooking}
            className="mt-7 flex w-full items-center justify-center rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60 hover:cursor-pointer"
        >
            {isPending
                ? "Checking..."
                : isBooking
                    ? "Booking..."
                    : "Book Now"}
        </button>
    );
}

export default BookNowButton;
