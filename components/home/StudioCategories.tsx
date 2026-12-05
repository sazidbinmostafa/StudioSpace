
import Link from "next/link";
import {
  Camera,
  Clapperboard,
  Mic2,
  Music2,
  Palette,
  Brush,
  Drama,
  Shapes,
  ArrowUpRight,
} from "lucide-react";

const categories = [
  {
    name: "Photo Studio",
    description: "Perfect spaces for photography and creative shoots.",
    icon: Camera,
  },
  {
    name: "Film Stage",
    description: "Professional spaces for film and video production.",
    icon: Clapperboard,
  },
  {
    name: "Podcast Lounge",
    description: "Studios designed for podcasts and interviews.",
    icon: Mic2,
  },
  {
    name: "Music Suite",
    description: "Creative spaces for recording and music production.",
    icon: Music2,
  },
  {
    name: "Workshop",
    description: "Flexible spaces for creative workshops.",
    icon: Shapes,
  },
  {
    name: "Art Studio",
    description: "Inspiring spaces for artists and creators.",
    icon: Palette,
  },
  {
    name: "Dance Studio",
    description: "Spacious studios for dance and movement.",
    icon: Drama,
  },
  {
    name: "Other",
    description: "Discover more unique creative spaces.",
    icon: Brush,
  },
];

function StudioCategories() {
  return (
    <section className="py-10 sm:py-14">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="mb-12 text-center">

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Browse by <span className="text-purple-500">Category</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Find the perfect creative space for your next big idea.
            Explore studios designed for every kind of creator.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.name}
                href={`/studios/category/${encodeURIComponent(category.name)}`}
                className="group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex size-14 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500 transition-colors duration-300 group-hover:bg-purple-600 group-hover:text-white">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-500"
                  />
                </div>

                <h3 className="text-lg font-semibold transition-colors group-hover:text-purple-500">
                  {category.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {category.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default StudioCategories;
