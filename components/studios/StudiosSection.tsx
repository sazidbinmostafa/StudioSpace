import { Studio } from "@/types/Studio";
import StudioCard from "./StudioCard";

export default async function StudiosSection({getStudios}: {getStudios: () => Promise<Studio[]>}) {
  
  const studios = await getStudios();
  return (
    <>
      {studios.length > 0 ? (
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {studios.map((studio) => (
            <StudioCard key={studio._id} studio={studio} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border py-20 text-center">
          <h3 className="text-xl font-semibold">
            No Studios Found
          </h3>

          <p className="mt-3 text-sm text-muted-foreground">
            There are no studios available right now.
          </p>
        </div>
      )}
    </>
  );
}