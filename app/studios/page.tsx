import { Suspense } from "react";
import StudiosSection from "@/components/studios/StudiosSection";
import { Studio } from "@/types/Studio";
import { Metadata } from "next";
import StudioCategories from "@/components/home/StudioCategories";

export const metadata: Metadata = {
  title: "Explore Studios | StudioSpace",
  description: "Explore Our All Studios",
};

async function getStudios(): Promise<Studio[]> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/studios`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch studios");
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching studios:", error);
    return [];
  }
}

async function ExploreStudios() {



  return (
    <div className="min-h-screen bg-background">
      <StudioCategories />

      {/* Studios */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 pb-14">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Explore All <span className="text-purple-500">Studios</span>
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Discover creative spaces for your next project.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="h-105 animate-pulse rounded-2xl bg-muted"
                />
              ))}
            </div>
          }
        >
          <StudiosSection getStudios={getStudios} />
        </Suspense>
      </section>
    </div>
  );
}

export default ExploreStudios;
