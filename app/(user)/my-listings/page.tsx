
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, MapPin, ArrowRight, Building2 } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { Studio } from "@/types/Studio";

function MyListings() {
    const { data: session, isPending } = useSession();

    const [studios, setStudios] = useState<Studio[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (isPending) return;

        const fetchMyStudios = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/studios/my-studios?email=${encodeURIComponent(session?.user.email as string)}`);

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to fetch studios.");
                }

                setStudios(data);
            } catch (error) {
                setError(
                    error instanceof Error
                        ? error.message
                        : "Something went wrong."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchMyStudios();
    }, [session, isPending]);

    if (isPending || loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <p className="text-gray-400">Loading your studio listings...</p>
            </div>
        );
    }

    if (!session) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
                <Building2 className="mb-4 size-12 text-purple-500" />
                <h2 className="text-2xl font-bold">Login Required</h2>
                <p className="mt-2 text-gray-400">
                    Please log in to see your studio listings.
                </p>
                <Link
                    href="/login"
                    className="mt-6 rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white hover:bg-purple-700"
                >
                    Login
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto min-h-screen max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                    <p className="mb-2 font-medium text-purple-400">
                        HOST DASHBOARD
                    </p>
                    <h1 className="text-3xl font-bold sm:text-4xl">
                        My Studio Listings
                    </h1>
                    <p className="mt-2 text-gray-400">
                        Manage and keep track of the studios you have listed.
                    </p>
                </div>

                <Link
                    href="/add-studio"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700"
                >
                    <Plus size={20} />
                    Add New Studio
                </Link>
            </div>

            {/* Summary */}
            <div className="mb-8 rounded-xl border border-purple-500/20 bg-purple-500/5 p-6">
                <p className="text-sm text-gray-400">Total Listed Studios</p>
                <h2 className="mt-2 text-3xl font-bold text-purple-400">
                    {studios.length}
                </h2>
            </div>

            {/* Error */}
            {error && (
                <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-5 text-red-400">
                    {error}
                </div>
            )}

            {/* Empty State */}
            {!error && studios.length === 0 && (
                <div className="rounded-xl border border-dashed border-gray-700 py-16 text-center">
                    <Building2 className="mx-auto size-14 text-gray-500" />
                    <h2 className="mt-5 text-xl font-semibold">
                        No Studios Listed Yet
                    </h2>
                    <p className="mt-2 text-gray-400">
                        Start sharing your creative space with other creators.
                    </p>
                    <Link
                        href="/add-studio"
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white hover:bg-purple-700"
                    >
                        <Plus size={18} />
                        List Your First Studio
                    </Link>
                </div>
            )}

            {/* Studio Cards */}
            {studios.length > 0 && (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {studios.map((studio) => (
                        <div
                            key={studio._id}
                            className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-800 bg-[#171722] transition hover:border-purple-500/50"
                        >
                            <div className="relative h-52 w-full">
                                <Image
                                    src={studio.imageUrl}
                                    alt={studio.title}
                                    fill
                                    className="object-cover transition duration-500 group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                                <span className="absolute left-4 top-4 rounded-full bg-purple-600 px-3 py-1 text-xs font-semibold text-white">
                                    {studio.category}
                                </span>
                            </div>

                            <div className="flex flex-1 flex-col p-5">
                                <h3 className="text-xl font-bold">
                                    {studio.title}
                                </h3>

                                <p className="mt-2 flex items-center gap-2 text-sm text-gray-400">
                                    <MapPin size={16} className="shrink-0 text-purple-400" />
                                    {studio.location}
                                </p>

                                <div className="mt-5 flex items-center justify-between border-t border-gray-800 pt-4">
                                    <div>
                                        <p className="text-xs text-gray-400">
                                            Hourly Rate
                                        </p>
                                        <p className="mt-1 text-lg font-bold text-purple-400">
                                            ${studio.hourlyRate}
                                            <span className="text-sm font-normal text-gray-400">
                                                /hr
                                            </span>
                                        </p>
                                    </div>

                                    <Link
                                        href={`/studios/${studio._id}`}
                                        className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-700"
                                    >
                                        View Studio
                                        <ArrowRight size={16} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyListings;
