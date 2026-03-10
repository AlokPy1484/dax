import Image from "next/image";

export function HeroSection() {
    return (
        <div className="relative min-h-screen flex flex-col overflow-x-hidden mesh-gradient font-sans text-slate-900">
            {/* ─── Navigation ─── */}
            <header className="px-6 lg:px-20 flex items-center justify-between h-20 border-b border-primary/10 backdrop-blur-md sticky top-0 z-50">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary rounded-lg text-white">
                        <span className="material-symbols-outlined text-2xl">
                            local_shipping
                        </span>
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight">
                        LogisticsPro
                    </h2>
                </div>

                <nav className="hidden md:flex items-center gap-8">
                    <a
                        className="text-sm font-semibold hover:text-primary transition-colors"
                        href="#"
                    >
                        Solutions
                    </a>
                    <a
                        className="text-sm font-semibold hover:text-primary transition-colors"
                        href="#"
                    >
                        Platform
                    </a>
                    <a
                        className="text-sm font-semibold hover:text-primary transition-colors"
                        href="#"
                    >
                        Pricing
                    </a>
                    <a
                        className="text-sm font-semibold hover:text-primary transition-colors"
                        href="#"
                    >
                        Resources
                    </a>
                </nav>

                <div className="flex items-center gap-4">
                    <div className="hidden sm:flex items-center gap-3 mr-4">
                        <a
                            className="p-2 text-slate-500 hover:text-primary transition-colors"
                            href="#"
                        >
                            <span className="material-symbols-outlined">share</span>
                        </a>
                        <a
                            className="p-2 text-slate-500 hover:text-primary transition-colors"
                            href="#"
                        >
                            <span className="material-symbols-outlined">group</span>
                        </a>
                    </div>
                    <button className="bg-primary text-white text-sm font-bold px-5 py-2.5 rounded-lg hover:brightness-110 transition-all shadow-lg shadow-primary/20 cursor-pointer">
                        Get Started
                    </button>
                </div>
            </header>

            {/* ─── Hero Content ─── */}
            <main className="flex-grow flex flex-col justify-center relative px-6 lg:px-20 py-12 md:py-24">
                {/* Light Rays Overlay */}
                <div className="absolute inset-0 light-ray pointer-events-none" />

                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                    {/* ─── Left Column: Copy ─── */}
                    <div className="flex flex-col gap-8">
                        {/* Eyebrow Badge */}
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider w-fit">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                            </span>
                            New: AI-Driven Fleet Optimization
                        </div>

                        {/* Headline + Subheadline */}
                        <div className="flex flex-col gap-6">
                            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] text-slate-900">
                                The Operating System for{" "}
                                <span className="text-primary">Modern Logistics</span>
                            </h1>
                            <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl">
                                Manage your global supply chain with real-time visibility,
                                automated warehousing, and intelligent freight solutions.
                            </p>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap gap-4">
                            <button className="flex items-center gap-2 bg-primary text-white text-base font-bold px-8 py-4 rounded-xl hover:brightness-110 transition-all shadow-xl shadow-primary/25 cursor-pointer">
                                Get Started
                                <span className="material-symbols-outlined">
                                    arrow_forward
                                </span>
                            </button>
                            <button className="flex items-center gap-2 bg-white text-slate-900 border border-slate-200 text-base font-bold px-8 py-4 rounded-xl hover:bg-slate-50 transition-all cursor-pointer">
                                <span className="material-symbols-outlined">play_circle</span>
                                Book a Demo
                            </button>
                        </div>

                        {/* Trust Signals */}
                        <div className="flex flex-col gap-4 mt-4">
                            <p className="text-sm font-bold text-slate-500 flex items-center gap-2 uppercase tracking-widest">
                                <span className="w-8 h-px bg-slate-300" />
                                Trusted by 500+ global enterprises
                            </p>
                            <div className="flex flex-wrap gap-8 opacity-40 grayscale">
                                <div className="h-6 w-24 bg-slate-400 rounded" />
                                <div className="h-6 w-20 bg-slate-400 rounded" />
                                <div className="h-6 w-28 bg-slate-400 rounded" />
                                <div className="h-6 w-24 bg-slate-400 rounded" />
                            </div>
                        </div>
                    </div>

                    {/* ─── Right Column: Hero Image ─── */}
                    <div className="relative group">
                        {/* Glow backdrop */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-400 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000" />

                        <div className="relative aspect-square md:aspect-video lg:aspect-square w-full rounded-2xl overflow-hidden bg-slate-100 shadow-2xl border border-white/20">
                            <Image
                                src="/hero-logistics.png"
                                alt="Modern cargo plane and global logistics distribution network"
                                fill
                                className="object-cover"
                                priority
                            />

                            {/* Floating Stats Card */}
                            <div className="absolute bottom-6 left-6 right-6 md:right-auto bg-white/90 backdrop-blur-md p-6 rounded-xl shadow-lg border border-white flex flex-col gap-2 max-w-xs">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-primary uppercase">
                                        Active Shipments
                                    </span>
                                    <span className="text-xs font-bold text-green-500">+12%</span>
                                </div>
                                <div className="text-3xl font-black text-slate-900">4,289</div>
                                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                                    <div className="bg-primary h-full w-[75%] rounded-full" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* ─── Footer ─── */}
            <footer className="px-6 lg:px-20 py-8 border-t border-primary/5 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-8">
                    <div className="flex gap-4">
                        <a
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-primary hover:text-white transition-all"
                            href="#"
                        >
                            <span className="material-symbols-outlined text-xl">
                                alternate_email
                            </span>
                        </a>
                        <a
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-primary hover:text-white transition-all"
                            href="#"
                        >
                            <span className="material-symbols-outlined text-xl">public</span>
                        </a>
                        <a
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-primary hover:text-white transition-all"
                            href="#"
                        >
                            <span className="material-symbols-outlined text-xl">hub</span>
                        </a>
                    </div>
                    <div className="hidden md:block h-6 w-px bg-slate-200" />
                    <p className="text-sm text-slate-500 font-medium">
                        © 2024 LogisticsPro Inc. All rights reserved.
                    </p>
                </div>

                <div className="flex items-center gap-8 text-sm font-semibold text-slate-500">
                    <a className="hover:text-primary transition-colors" href="#">
                        Privacy
                    </a>
                    <a className="hover:text-primary transition-colors" href="#">
                        Terms
                    </a>
                    <a className="hover:text-primary transition-colors" href="#">
                        Contact
                    </a>
                </div>
            </footer>
        </div>
    );
}
