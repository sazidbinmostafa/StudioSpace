
import { Studio } from "@/types/Studio";
import StudiosSection from "@/components/studios/StudiosSection";

interface CategoryStudiosProps {
    params: Promise<{ category: string }>;
}

async function getStudios(category: string): Promise<Studio[]> {
    try {
        const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/studios?category=${encodeURIComponent(category)}`;

        const response = await fetch(url, {
            cache: "no-store",
        });

        if (!response.ok) {
            throw new Error("Failed to fetch studios");
        }

        return await response.json();
    } catch (error) {
        console.error("Error fetching studios:", error);
        return [];
    }
}

 async function CategoryStudios({params}: CategoryStudiosProps) {
    const { category: encodedCategory } = await params;
    const category = decodeURIComponent(encodedCategory);

    return (
        <div className="min-h-screen bg-background">
            <section className="mx-auto max-w-7xl px-5 py-14 md:px-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                        Explore{" "}
                        <span className="text-purple-500">
                            {category}
                        </span>
                    </h1>

                    <p className="mt-2 text-sm text-muted-foreground">
                        Discover the perfect {category.toLowerCase()} for your next creative project.
                    </p>
                </div>

                <StudiosSection
                    getStudios={() => getStudios(category)}
                />
            </section>
        </div>
    );
}


export default CategoryStudios;