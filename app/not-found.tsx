
import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Home,
} from "lucide-react";

function NotFound() {
  return (
    <main className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-background px-5 py-20">
      {/* Background Decorations */}
      <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-purple-600/10 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-2xl text-center">
       

        {/* Error Code */}
        <p className="mt-8 text-8xl font-extrabold tracking-tighter text-purple-500 sm:text-9xl">
          404
        </p>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Oops! This space is missing.
        </h1>

        <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-muted-foreground">
          Looks like {"you've"} wandered off the creative path. The page {"you're"}
          looking for {"doesn't"} exist, may have moved, or is no longer available.
        </p>

        {/* Actions */}
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-7 py-3.5 font-semibold text-white transition hover:bg-purple-700 sm:w-auto"
          >
            <Home size={18} />
            Back to Home
          </Link>

          <Link
            href="/studios"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-7 py-3.5 font-semibold text-foreground transition hover:border-purple-500 hover:text-purple-500 sm:w-auto"
          >
            Explore Studios
            <ArrowRight size={18} />
          </Link>
        </div>

      </div>
    </main>
  );
}

export default NotFound;
