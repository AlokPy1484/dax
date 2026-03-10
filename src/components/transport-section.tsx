"use client";

import { Meteors } from "@/components/ui/meteors";

const cards = [
    {
        title: "Via Road Transport",
        description:
            "Reliable ground freight with AI-optimized routing, real-time GPS tracking, and a fleet of 10,000+ vehicles across 150 countries.",
        icon: "local_shipping",
        stats: [
            { label: "Vehicles", value: "10,000+" },
            { label: "On-Time Rate", value: "99.2%" },
            { label: "Countries", value: "150+" },
        ],
        meteorAngle: 215,
        accentColor: "from-amber-500 to-orange-600",
        iconBg: "bg-amber-500",
    },
    {
        title: "Via Water Transport",
        description:
            "Full-container and bulk cargo ocean freight with end-to-end port management, automated customs clearance, and predictive ETA.",
        icon: "directions_boat",
        stats: [
            { label: "Trade Routes", value: "200+" },
            { label: "TEU Capacity", value: "50K+" },
            { label: "Ports", value: "350+" },
        ],
        meteorAngle: 215,
        accentColor: "from-blue-500 to-cyan-500",
        iconBg: "bg-primary",
    },
];

export function TransportSection() {
    return (
        <section className="py-16 lg:py-24 px-6 lg:px-20 bg-[#f6f7f8] font-sans text-slate-900">
            <div className="mx-auto max-w-7xl">
                {/* ─── Header ─── */}
                <div className="mb-14 flex flex-col items-center text-center">
                    <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary">
                        Transport Modes
                    </span>
                    <h2 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl max-w-2xl">
                        Ship Anywhere, Any Way
                    </h2>
                    <p className="max-w-2xl text-lg leading-relaxed text-slate-600">
                        Choose the transport mode that fits your cargo — whether it&apos;s
                        cross-country trucking or transoceanic shipping.
                    </p>
                </div>

                {/* ─── Cards Grid ─── */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    {cards.map((card) => (
                        <div
                            key={card.title}
                            className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 overflow-hidden shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5"
                        >
                            {/* Meteors Background */}
                            <Meteors
                                number={12}
                                angle={card.meteorAngle}
                                minDelay={0.4}
                                maxDelay={2}
                                minDuration={3}
                                maxDuration={8}
                                className="opacity-20"
                            />

                            {/* Content */}
                            <div className="relative z-10 flex flex-col gap-5">
                                {/* Icon + Title */}
                                <div className="flex items-center gap-4">
                                    <div
                                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.iconBg} text-white shadow-lg`}
                                    >
                                        <span className="material-symbols-outlined text-2xl">
                                            {card.icon}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900">
                                        {card.title}
                                    </h3>
                                </div>

                                {/* Description */}
                                <p className="text-base leading-relaxed text-slate-600 max-w-md">
                                    {card.description}
                                </p>

                                {/* Stats Row */}
                                <div className="flex items-center gap-5">
                                    {card.stats.map((stat, i) => (
                                        <div key={stat.label} className="flex items-center gap-5">
                                            <div className="flex flex-col">
                                                <span className="text-xl font-black text-slate-900">
                                                    {stat.value}
                                                </span>
                                                <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                                                    {stat.label}
                                                </span>
                                            </div>
                                            {i < card.stats.length - 1 && (
                                                <div className="h-8 w-px bg-slate-200" />
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* CTA */}
                                <div className="mt-2 flex items-center text-sm font-bold text-primary group-hover:underline cursor-pointer">
                                    Explore Routes{" "}
                                    <span className="material-symbols-outlined ml-1 text-sm">
                                        arrow_forward
                                    </span>
                                </div>
                            </div>

                            {/* Bottom gradient accent */}
                            <div
                                className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${card.accentColor} opacity-0 transition-opacity group-hover:opacity-100`}
                            />
                        </div>
                    ))}
                </div>

                {/* ─── CTA Block ─── */}
                <div className="mt-16 rounded-3xl bg-primary p-8 lg:p-16 text-center text-white shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-2xl -ml-24 -mb-24" />

                    <div className="relative z-10 flex flex-col items-center">
                        <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
                            Ready to optimize your supply chain?
                        </h2>
                        <p className="mb-10 max-w-2xl text-lg text-slate-100">
                            Join over 500+ enterprises using our smart logistics platform to
                            reduce costs and increase delivery speed.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <button className="rounded-lg bg-white px-8 py-3.5 text-base font-bold text-primary shadow-sm hover:bg-slate-50 transition-all active:scale-95 cursor-pointer">
                                Contact Sales
                            </button>
                            <button className="rounded-lg border-2 border-white/30 bg-white/10 px-8 py-3.5 text-base font-bold text-white backdrop-blur-sm hover:bg-white/20 transition-all active:scale-95 cursor-pointer">
                                View Pricing
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
