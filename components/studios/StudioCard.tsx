
import Link from "next/link";
import { MapPin, Users, Clock, ArrowUpRight } from "lucide-react";
import Image from "next/image";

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

interface StudioCardProps {
    studio: Studio;
}

function StudioCard({ studio }: StudioCardProps) {
    return (
        <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10">

            {/* Studio Image */}
            <div className="relative h-56 overflow-hidden">
                <Image
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    src={studio.imageUrl}
                    alt={studio.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 rounded-full bg-purple-600 px-3 py-1 text-xs font-medium text-white">
                    {studio.category}
                </span>
            </div>

            {/* Studio Information */}
            <div className="flex flex-1 flex-col p-5 space-y-4">

                <div>
                    <div className="flex items-start justify-between gap-3">
                        <h2 className="text-lg font-semibold text-foreground">
                            {studio.title}
                        </h2>

                        <span className="shrink-0 text-lg font-bold text-purple-500">
                            ৳{studio.hourlyRate}
                            <span className="text-xs font-normal text-muted-foreground">
                                /hr
                            </span>
                        </span>
                    </div>

                    <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin size={15} />
                        {studio.location}
                    </p>
                </div>

                <p className="line-clamp-2 text-sm leading-6 text-muted-foreground border-t border-border pt-3">
                    {studio.overview}
                </p>

                {/* Studio Details */}
                <div className="flex items-center gap-5 border-y border-border py-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-2">
                        <Users size={16} />
                        {studio.maxCapacity} Guests
                    </span>
                </div>

                {/* Amenities */}
                <div className="flex flex-wrap gap-2">
                    {studio.amenities?.slice(0, 3).map((amenity) => (
                        <span
                            key={amenity}
                            className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-400"
                        >
                            {amenity}
                        </span>
                    ))}

                    {studio.amenities?.length > 3 && (
                        <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
                            +{studio.amenities.length - 3} more
                        </span>
                    )}
                </div>

                {/* Details Link */}
                <Link
                    href={`/studios/${studio._id}`}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-purple-700 mt-auto "
                >
                    View Details
                    <ArrowUpRight size={16} />
                </Link>

            </div>
        </div>
    );
}

export default StudioCard;
