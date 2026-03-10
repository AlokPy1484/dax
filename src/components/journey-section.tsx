"use client";

import { TracingBeam } from "@/components/ui/tracing-beam";
import {
    GlowingStarsBackgroundCard,
    GlowingStarsTitle,
    GlowingStarsDescription,
} from "@/components/ui/glowing-stars";
import { PulseBeams } from "@/components/ui/pulse-beams";

const milestones = [
    {
        year: "2016",
        title: "The Spark",
        description:
            "Founded with a vision to digitize legacy supply chains. Our first office, five engineers, and a dream to move the world smarter.",
        icon: "rocket_launch",
    },
    {
        year: "2018",
        title: "First 100 Clients",
        description:
            "Crossed our first major milestone — 100 enterprise clients across 12 countries, powered by real-time tracking and AI routing.",
        icon: "groups",
    },
    {
        year: "2020",
        title: "Global Expansion",
        description:
            "Opened offices in Singapore, Rotterdam, and Chicago. Launched cold-chain and pharma logistics verticals during the pandemic.",
        icon: "public",
    },
    {
        year: "2022",
        title: "AI-Powered Platform",
        description:
            "Released our next-gen AI logistics engine — predictive ETAs, autonomous warehousing integrations, and carbon footprint tracking.",
        icon: "smart_toy",
    },
    {
        year: "2024",
        title: "Industry Leader",
        description:
            "Serving 500+ enterprises across 150+ countries with 10,000+ vehicles under management. Named a Leader in Gartner's Magic Quadrant.",
        icon: "emoji_events",
    },
];

const pulseBeams = [
    {
        path: "M 0 217 C 200 217 300 100 429 100 C 558 100 700 217 858 217",
        gradientConfig: {
            initial: { x1: "0", x2: "0", y1: "0", y2: "0" },
            animate: {
                x1: ["0", "858", "0"],
                x2: ["0", "858", "0"],
                y1: ["217", "100", "217"],
                y2: ["217", "100", "217"],
            },
            transition: {
                duration: 4,
                repeat: Infinity,
                repeatType: "loop" as const,
                ease: "easeInOut",
                repeatDelay: 1,
                delay: 0,
            },
        },
    },
    {
        path: "M 0 150 C 150 150 250 334 429 334 C 600 334 750 150 858 150",
        gradientConfig: {
            initial: { x1: "858", x2: "858", y1: "150", y2: "150" },
            animate: {
                x1: ["858", "0", "858"],
                x2: ["858", "0", "858"],
                y1: ["150", "334", "150"],
                y2: ["150", "334", "150"],
            },
            transition: {
                duration: 5,
                repeat: Infinity,
                repeatType: "loop" as const,
                ease: "easeInOut",
                repeatDelay: 0.5,
                delay: 1,
            },
        },
    },
    {
        path: "M 0 300 C 100 300 300 50 429 50 C 558 50 700 300 858 300",
        gradientConfig: {
            initial: { x1: "0", x2: "0", y1: "300", y2: "300" },
            animate: {
                x1: ["0", "858", "0"],
                x2: ["0", "858", "0"],
                y1: ["300", "50", "300"],
                y2: ["300", "50", "300"],
            },
            transition: {
                duration: 6,
                repeat: Infinity,
                repeatType: "loop" as const,
                ease: "easeInOut",
                repeatDelay: 0.8,
                delay: 2,
            },
        },
    },
];

export function JourneySection() {
    return (
        <section className="py-16 lg:py-24 px-6 lg:px-20 bg-[#f6f7f8] font-sans text-slate-900">
            <div className="mx-auto max-w-7xl">
                {/* ─── Header with Pulse Beams ─── */}
                <PulseBeams
                    beams={pulseBeams}
                    className="rounded-2xl border border-slate-200 bg-white py-20 mb-16"
                    width={858}
                    height={434}
                    baseColor="#e2e8f0"
                    accentColor="#94a3b8"
                    gradientColors={{
                        start: "#136dec",
                        middle: "#3b82f6",
                        end: "#93c5fd",
                    }}
                >
                    <div className="flex flex-col items-center text-center max-w-2xl mx-auto px-6">
                        <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary">
                            Our Journey
                        </span>
                        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                            From Startup to{" "}
                            <span className="text-primary">Global Leader</span>
                        </h2>
                        <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                            A decade of relentless innovation, building the infrastructure
                            that powers modern logistics for 500+ enterprises worldwide.
                        </p>
                    </div>
                </PulseBeams>

                {/* ─── Timeline with Tracing Beam ─── */}
                <TracingBeam className="pl-8 md:pl-24">
                    <div className="flex flex-col gap-10">
                        {milestones.map((milestone, idx) => (
                            <div key={milestone.year} className="flex flex-col gap-4">
                                {/* Year badge */}
                                <div className="flex items-center gap-3">
                                    <span className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-primary/10 text-primary">
                                        <span className="material-symbols-outlined text-xl">
                                            {milestone.icon}
                                        </span>
                                    </span>
                                    <span className="text-sm font-bold text-primary uppercase tracking-widest">
                                        {milestone.year}
                                    </span>
                                </div>

                                {/* Glowing Stars Card */}
                                <GlowingStarsBackgroundCard className="w-full max-w-full">
                                    <div className="mt-4">
                                        <GlowingStarsTitle>{milestone.title}</GlowingStarsTitle>
                                        <GlowingStarsDescription className="mt-2 max-w-full">
                                            {milestone.description}
                                        </GlowingStarsDescription>
                                    </div>
                                </GlowingStarsBackgroundCard>

                                {/* Divider — skip for last item */}
                                {idx < milestones.length - 1 && (
                                    <div className="h-px w-full bg-slate-200 mt-2" />
                                )}
                            </div>
                        ))}
                    </div>
                </TracingBeam>
            </div>
        </section>
    );
}
