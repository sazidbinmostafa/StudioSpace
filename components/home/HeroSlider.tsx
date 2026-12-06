
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Aperture } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const heroSlides = [
    {
        subtitle: "CREATE WITHOUT LIMITS",
        title: "Find the perfect space for your next big idea.",
        description:
            "Discover inspiring creative studios and professional production spaces, and unique locations built for bringing your vision to life.",
        image:
            "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=85",
    },
    {
        subtitle: "YOUR VISION. YOUR SPACE.",
        title: "Where creativity meets possibility.",
        description:
            "From photography studios to professional recording spaces, find everything you need to create something extraordinary.",
        image:
            "https://images.unsplash.com/photo-1664817550969-5e76adc4a3fe?auto=format&fit=crop&w=2000&q=85",
    },
    {
        subtitle: "MAKE SOMETHING AMAZING",
        title: "Turn your creative ideas into reality.",
        description:
            "Book flexible creative spaces, connect with studio owners, and focus on doing what you love most.",
        image:
            "https://plus.unsplash.com/premium_photo-1679079455767-1bbb40492d6a?auto=format&fit=crop&w=2000&q=85",
    },
];

function HeroSlider() {
    return (
        <section className="relative">
            <Swiper
                modules={[Autoplay, Pagination, EffectFade]}
                effect="fade"
                speed={700}
                loop
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                }}
                pagination={{ clickable: true }}
                className="h-162 min-h-145 w-full md:h-175"
            >
                {heroSlides.map((slide, index) => (
                    <SwiperSlide key={slide.subtitle}>
                        <div className="relative flex h-full min-h-145 items-center overflow-hidden bg-[#0b0912]">

                            {/* Background Image */}
                            <Image
                                src={slide.image}
                                alt={slide.title}
                                fill
                                priority={index === 0}
                                loading={index === 0 ? "eager" : "lazy"}
                                sizes="100vw"
                                className="object-cover"
                            />

                            {/* Image Overlays */}
                            <div className="absolute inset-0 bg-linear-to-r from-[#0b0912]/80 via-[#0b0912]/50 to-[#0b0912]/20" />
                            <div className="absolute inset-0 bg-linear-to-t from-[#0b0912]/30 to-transparent" />

                            {/* Slide Content */}
                            <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-10 pt-16 sm:px-8 lg:px-10">
                                <div className="max-w-3xl">

                                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-purple-300">
                                        <Aperture size={15} />
                                        {slide.subtitle}
                                    </div>

                                    <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                                        {slide.title}
                                    </h1>

                                    <p className="mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
                                        {slide.description}
                                    </p>

                                    <div className="mt-9 flex flex-wrap gap-4">
                                        <Link
                                            href="/studios"
                                            className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-purple-700"
                                        >
                                            Explore Studios
                                            <ArrowRight size={18} />
                                        </Link>

                                        <Link
                                            href="/how-it-works"
                                            className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
                                        >
                                            How It Works
                                        </Link>
                                    </div>

                                    <div className="mt-12 flex flex-wrap items-center gap-8 border-t border-white/15 pt-7">
                                        <div>
                                            <p className="text-2xl font-bold text-white">
                                                500+
                                            </p>
                                            <p className="mt-1 text-xs text-gray-400">
                                                Creative Spaces
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-2xl font-bold text-white">
                                                2K+
                                            </p>
                                            <p className="mt-1 text-xs text-gray-400">
                                                Happy Creators
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-2xl font-bold text-white">
                                                4.9/5
                                            </p>
                                            <p className="mt-1 text-xs text-gray-400">
                                                Average Rating
                                            </p>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}

export default HeroSlider;
