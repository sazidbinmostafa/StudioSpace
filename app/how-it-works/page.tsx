import { Aperture, ArrowRight, CheckCircle2, Clock, Search } from 'lucide-react';
import React from 'react'

function HowItWorks() {

    const steps = [
        {
            number: "01",
            title: "Discover a Studio",
            description:
                "Explore creative spaces and find a studio that matches your vision, style, and budget.",
            icon: Search,
        },
        {
            number: "02",
            title: "Choose Your Time",
            description:
                "Check studio details, available dates, facilities, and transparent hourly pricing.",
            icon: Clock,
        },
        {
            number: "03",
            title: "Book Your Space",
            description:
                "Send your booking request and coordinate with the studio host.",
            icon: CheckCircle2,
        },
        {
            number: "04",
            title: "Bring Ideas to Life",
            description:
                "Show up, get creative, and turn your next big idea into something real.",
            icon: Aperture,
        },
    ];
    return (
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
            <div className="mx-auto mb-16 max-w-2xl text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-500">
                    Simple process
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                    From discovery to creation.
                </h2>
                <p className="mt-4 leading-7 text-muted-foreground">
                    Booking your next creative space is easier than you think. Four
                    simple steps are all it takes.
                </p>
            </div>

            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map((step, index) => {
                    const Icon = step.icon;

                    return (
                        <div key={step.number} className="relative">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-500/20 bg-purple-500/10 text-purple-500">
                                <Icon size={29} />
                            </div>

                            <p className="mt-7 text-sm font-bold tracking-widest text-purple-500">
                                STEP {step.number}
                            </p>

                            <h3 className="mt-3 text-xl font-bold">{step.title}</h3>

                            <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                {step.description}
                            </p>

                            {index !== steps.length - 1 && (
                                <ArrowRight className="absolute right-0 top-5 hidden text-purple-500/40 lg:block" />
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    )
}

export default HowItWorks