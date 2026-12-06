
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Users } from "lucide-react";
import type { Studio } from "@/types/Studio";
import StudioCard from "../studios/StudioCard";

async function getFeaturedStudios(): Promise<Studio[]> {
    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/studios`,{
                cache: "force-cache"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to fetch studios");
        }

        const data: Studio[] = await response.json();

        return data.slice(0, 6);
    } catch (error) {
        console.error("Error fetching featured studios:", error);
        throw error;
    }
}

async function FeaturedStudios() {
    let studios: Studio[] = [];
    let hasError = false;

    try {
        studios = await getFeaturedStudios();
    } catch {
        hasError = true;
    }

    return (
        <section className="bg-background px-5 py-20 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-purple-500">
                            Discover Your Space
                        </p>

                        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                            Featured Studios
                        </h2>

                        <p className="mt-3 max-w-xl text-muted-foreground">
                            Explore creative spaces designed to bring your
                            next big idea to life.
                        </p>
                    </div>

                    <Link
                        href="/studios"
                        className="inline-flex items-center gap-2 font-semibold text-purple-500 transition hover:text-purple-400"
                    >
                        Explore All Studios
                        <ArrowRight size={18} />
                    </Link>
                </div>

                {/* Error State */}
                {hasError && (
                    <p className="py-12 text-center text-muted-foreground">
                        Unable to load featured studios. Please try again later.
                    </p>
                )}

                {/* Empty State */}
                {!hasError && studios.length === 0 && (
                    <p className="py-12 text-center text-muted-foreground">
                        No studios are available right now.
                    </p>
                )}

                {/* Studio Cards */}
                {!hasError && studios.length > 0 && (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {studios.map((studio) => <StudioCard key={studio._id} studio={studio}/>)}
                    </div>
                )}
            </div>
        </section>
    );
}

export default FeaturedStudios;
