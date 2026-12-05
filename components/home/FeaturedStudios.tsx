
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Users } from "lucide-react";
import { Studio } from "@/types/Studio";

function FeaturedStudios() {
    const [studios, setStudios] = useState<Studio[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchStudios = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/studios`, {
                    next: {
                        revalidate: 86400,
                    }
                });

                if (!response.ok) {
                    const errorText = await response.text();

                    throw new Error(
                        `Failed to fetch studios: ${response.status} - ${errorText}`
                    );
                }
                const data: Studio[] = await response.json();
                setStudios(data.slice(0, 6));
            } catch (error) {
                console.error("Error fetching featured studios:", error);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchStudios();
    }, []);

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

                {/* Loading State */}
                {loading && (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div
                                key={index}
                                className="overflow-hidden rounded-2xl border border-border bg-card"
                            >
                                <div className="aspect-16/10 animate-pulse bg-muted" />
                                <div className="space-y-4 p-5">
                                    <div className="h-4 w-24 animate-pulse rounded bg-muted" />
                                    <div className="h-6 w-3/4 animate-pulse rounded bg-muted" />
                                    <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
                                    <div className="h-10 animate-pulse rounded bg-muted" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Error State */}
                {!loading && error && (
                    <p className="py-12 text-center text-muted-foreground">
                        Unable to load featured studios. Please try again later.
                    </p>
                )}

                {/* Empty State */}
                {!loading && !error && studios.length === 0 && (
                    <p className="py-12 text-center text-muted-foreground">
                        No studios are available right now.
                    </p>
                )}

                {/* Studio Cards */}
                {!loading && !error && studios.length > 0 && (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {studios.map((studio) => (
                            <div
                                key={studio._id}
                                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10"
                            >
                                {/* Studio Image */}
                                <div className="relative aspect-16/10 overflow-hidden">
                                    <Image
                                        src={studio.imageUrl}
                                        alt={studio.title}
                                        fill
                                        unoptimized
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />

                                    <span className="absolute left-4 top-4 rounded-full bg-purple-600 px-3 py-1 text-xs font-semibold text-white">
                                        {studio.category}
                                    </span>
                                </div>

                                {/* Studio Information */}
                                <div className="flex flex-1 flex-col p-5">
                                    <h3 className="mb-2 line-clamp-1 text-xl font-bold text-foreground">
                                        {studio.title}
                                    </h3>

                                    <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                                        <MapPin size={16} className="shrink-0 text-purple-500" />
                                        <span className="line-clamp-1">
                                            {studio.location}
                                        </span>
                                    </div>

                                    <div className="mb-5 flex items-center justify-between border-y border-border py-4">
                                        <div>
                                            <p className="text-xs text-muted-foreground">
                                                Price per hour
                                            </p>
                                            <p className="mt-1 text-lg font-bold text-purple-500">
                                                ৳{studio.hourlyRate}
                                                <span className="text-xs font-normal text-muted-foreground">
                                                    /hr
                                                </span>
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Users size={16} />
                                            <span>
                                                {studio.maxCapacity} Guests
                                            </span>
                                        </div>
                                    </div>

                                    <Link
                                        href={`/studios/${studio._id}`}
                                        className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-lg bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
                                    >
                                        View Details
                                        <ArrowRight size={16} />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

export default FeaturedStudios;
