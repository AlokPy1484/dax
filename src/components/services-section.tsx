export function ServicesSection() {
    return (
        <section className="py-16 lg:py-24 px-6 lg:px-20 bg-[#f6f7f8] font-sans text-slate-900">
            <div className="mx-auto max-w-7xl">
                {/* ─── Header ─── */}
                <div className="mb-16 flex flex-col items-center text-center">
                    <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary">
                        Our Capabilities
                    </span>
                    <h2 className="mb-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl max-w-3xl">
                        Next-Generation Logistics Infrastructure
                    </h2>
                    <p className="max-w-2xl text-lg leading-relaxed text-slate-600">
                        Empower your business with SaaS-driven solutions for global and
                        local supply chain management, designed for the modern enterprise.
                    </p>
                </div>

                {/* ─── Services Grid ─── */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {/* Card 1: Global Freight Shipping */}
                    <div className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5">
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                            <span className="material-symbols-outlined text-3xl">public</span>
                        </div>
                        <h3 className="mb-3 text-xl font-bold text-slate-900">
                            Global Freight Shipping
                        </h3>
                        <p className="text-base leading-relaxed text-slate-600">
                            Seamless international transport across air, sea, and land with
                            automated customs compliance and digital documentation.
                        </p>
                        <div className="mt-8 flex items-center text-sm font-bold text-primary group-hover:underline cursor-pointer">
                            Learn More{" "}
                            <span className="material-symbols-outlined ml-1 text-sm">
                                arrow_forward
                            </span>
                        </div>
                    </div>

                    {/* Card 2: Smart Warehousing */}
                    <div className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5">
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                            <span className="material-symbols-outlined text-3xl">
                                warehouse
                            </span>
                        </div>
                        <h3 className="mb-3 text-xl font-bold text-slate-900">
                            Smart Warehousing
                        </h3>
                        <p className="text-base leading-relaxed text-slate-600">
                            AI-powered inventory management and automated storage solutions.
                            Real-time SKU tracking with predictive stock replenishment.
                        </p>
                        <div className="mt-8 flex items-center text-sm font-bold text-primary group-hover:underline cursor-pointer">
                            Learn More{" "}
                            <span className="material-symbols-outlined ml-1 text-sm">
                                arrow_forward
                            </span>
                        </div>
                    </div>

                    {/* Card 3: Last-Mile Delivery */}
                    <div className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5">
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                            <span className="material-symbols-outlined text-3xl">
                                electric_moped
                            </span>
                        </div>
                        <h3 className="mb-3 text-xl font-bold text-slate-900">
                            Last-Mile Delivery
                        </h3>
                        <p className="text-base leading-relaxed text-slate-600">
                            Optimized routing algorithms and lightning-fast local fulfillment
                            designed to exceed end-customer expectations every time.
                        </p>
                        <div className="mt-8 flex items-center text-sm font-bold text-primary group-hover:underline cursor-pointer">
                            Learn More{" "}
                            <span className="material-symbols-outlined ml-1 text-sm">
                                arrow_forward
                            </span>
                        </div>
                    </div>

                    {/* Card 4: Real-Time Tracking */}
                    <div className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5">
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                            <span className="material-symbols-outlined text-3xl">
                                location_on
                            </span>
                        </div>
                        <h3 className="mb-3 text-xl font-bold text-slate-900">
                            Real-Time Tracking
                        </h3>
                        <p className="text-base leading-relaxed text-slate-600">
                            End-to-end visibility with high-precision GPS, telematics, and
                            predictive arrival analytics powered by our IoT network.
                        </p>
                        <div className="mt-8 flex items-center text-sm font-bold text-primary group-hover:underline cursor-pointer">
                            Learn More{" "}
                            <span className="material-symbols-outlined ml-1 text-sm">
                                arrow_forward
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
