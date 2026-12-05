
import { Suspense } from "react";
import CategoryStudios from "@/components/studios/CategoryStudios";
import { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Explore Studios | StudioSpace",
    description: "Explore Our All Studios",
};

function CategoryPage({
    params,
}: {
    params: Promise<{ category: string }>;
}) {
    return (
        <div>
            <Suspense fallback={<div className="min-h-screen animate-pulse bg-background" />}>
                <CategoryStudios params={params} />
            </Suspense>

            <Link
                href="/studios"
                className="flex w-fit items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-purple-700 my-10 mx-auto"
            >
                Explore All Studios
                <ArrowRight size={18} />
            </Link>
        </div>
    );
}
export default CategoryPage;