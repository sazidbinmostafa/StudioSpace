
export default function Loading() {
    return (
        <div className="flex min-h-[70vh] flex-col items-center justify-center gap-5">
            {/* Loading Spinner */}
            <div className="relative flex h-16 w-16 items-center justify-center">
                <div className="absolute h-16 w-16 animate-spin rounded-full border-4 border-purple-500/20 border-t-purple-500" />
                <div className="h-8 w-8 rounded-full bg-purple-500/20" />
            </div>
        </div>
    );
}
