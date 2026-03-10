import Image from "next/image";

const filters = [
    { label: "All Stories", active: true },
    { label: "Last-Mile", active: false },
    { label: "Warehousing", active: false },
    { label: "AI Integration", active: false },
    { label: "Cold Chain", active: false },
];

const caseStudies = [
    {
        image: "/case-warehouse.png",
        tag: "Success Story",
        tagColor: "bg-primary",
        companyIcon: "store",
        company: "Global Retail Co.",
        title: "Optimizing Last-Mile for Global Retail",
        description:
            "How we reduced delivery times by 30% using predictive route modeling and localized distribution hubs.",
    },
    {
        image: "/case-robotics.png",
        tag: "Integration",
        tagColor: "bg-emerald-500",
        companyIcon: "precision_manufacturing",
        company: "NexGen Robotics",
        title: "AI-Driven Warehouse Automation",
        description:
            "Implementing autonomous robotics to double fulfillment speed and eliminate sorting errors in peak seasons.",
    },
    {
        image: "/case-fleet.png",
        tag: "Success Story",
        tagColor: "bg-primary",
        companyIcon: "local_shipping",
        company: "SwiftLogix Intl.",
        title: "Real-Time Fleet Telematics",
        description:
            "Connecting 5,000+ vehicles to a unified cloud dashboard, saving $2M annually in fuel through route optimization.",
    },
    {
        image: "/case-customs.png",
        tag: "Integration",
        tagColor: "bg-emerald-500",
        companyIcon: "public",
        company: "EuroTrade Corp",
        title: "Cross-Border Logistics Simplified",
        description:
            "Navigating complex customs with automated documentation and AI-powered compliance checking for faster clearing.",
    },
    {
        image: "/case-green.png",
        tag: "Success Story",
        tagColor: "bg-primary",
        companyIcon: "eco",
        company: "GreenPath Sol.",
        title: "Sustainable Supply Chain Analytics",
        description:
            "Reducing carbon footprint by 25% through advanced route optimization and electric fleet integration strategies.",
    },
    {
        image: "/case-pharma.png",
        tag: "Integration",
        tagColor: "bg-emerald-500",
        companyIcon: "medical_services",
        company: "BioGuard Pharma",
        title: "Cold Chain Monitoring for Pharma",
        description:
            "Ensuring 100% end-to-end temperature integrity for sensitive vaccine shipments with IoT-based real-time alerts.",
    },
];

export function CaseStudiesSection() {
    return (
        <section className="py-16 lg:py-24 px-6 lg:px-20 bg-[#f6f7f8] font-sans text-slate-900">
            <div className="mx-auto max-w-7xl">
                {/* ─── Header ─── */}
                <div className="max-w-3xl">
                    <span className="text-primary font-bold tracking-widest uppercase text-xs">
                        Innovation in Motion
                    </span>
                    <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                        Services that Power Our{" "}
                        <span className="text-primary">Solutions Ecosystem</span>
                    </h2>
                    <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                        Explore how our integrated logistics technology stack drives
                        unprecedented efficiency, transparency, and scale for modern global
                        enterprises.
                    </p>
                </div>

                {/* ─── Filter Chips ─── */}
                <div className="mt-10 flex flex-wrap gap-3">
                    {filters.map((filter) => (
                        <button
                            key={filter.label}
                            className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${filter.active
                                    ? "bg-primary text-white font-bold"
                                    : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                                }`}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* ─── 3x2 Card Grid ─── */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {caseStudies.map((card) => (
                        <div
                            key={card.title}
                            className="group flex flex-col bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                        >
                            {/* Image */}
                            <div className="relative h-56 w-full overflow-hidden">
                                <Image
                                    src={card.image}
                                    alt={card.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-4 left-4">
                                    <span
                                        className={`${card.tagColor} text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full`}
                                    >
                                        {card.tag}
                                    </span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 flex flex-col flex-grow">
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-primary text-sm">
                                            {card.companyIcon}
                                        </span>
                                    </div>
                                    <span className="text-xs font-semibold text-slate-500">
                                        {card.company}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors">
                                    {card.title}
                                </h3>
                                <p className="mt-3 text-slate-600 text-sm leading-relaxed flex-grow">
                                    {card.description}
                                </p>
                                <a
                                    className="mt-6 flex items-center gap-2 text-primary font-bold text-sm cursor-pointer"
                                    href="#"
                                >
                                    Read Case Study{" "}
                                    <span className="material-symbols-outlined text-sm">
                                        arrow_forward
                                    </span>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
