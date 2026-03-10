export function FooterSection() {
    return (
        <footer className="w-full bg-white border-t border-slate-200 font-sans">
            <div className="max-w-7xl mx-auto px-6 py-16 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* ─── Brand ─── */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-3xl">
                                local_shipping
                            </span>
                            <h3 className="text-xl font-bold tracking-tight text-slate-900">
                                LogisticsPro
                            </h3>
                        </div>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            Reliable global logistics solutions for modern businesses. We
                            deliver excellence across borders with transparency and speed.
                        </p>
                        <div className="flex gap-4 mt-2">
                            {["share", "public", "group"].map((icon) => (
                                <a
                                    key={icon}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-colors"
                                >
                                    <span className="material-symbols-outlined text-[20px]">
                                        {icon}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* ─── Company ─── */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-slate-900 font-semibold uppercase tracking-wider text-xs">
                            Company
                        </h4>
                        <ul className="flex flex-col gap-3">
                            {["About Us", "Careers", "Press", "Contact"].map((link) => (
                                <li key={link}>
                                    <a
                                        href="#"
                                        className="text-slate-500 hover:text-primary text-sm transition-colors"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* ─── Resources ─── */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-slate-900 font-semibold uppercase tracking-wider text-xs">
                            Resources
                        </h4>
                        <ul className="flex flex-col gap-3">
                            {["Blog", "Case Studies", "Documentation", "Help Center"].map(
                                (link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-slate-500 hover:text-primary text-sm transition-colors"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                )
                            )}
                        </ul>
                    </div>

                    {/* ─── Legal ─── */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-slate-900 font-semibold uppercase tracking-wider text-xs">
                            Legal
                        </h4>
                        <ul className="flex flex-col gap-3">
                            {[
                                "Privacy Policy",
                                "Terms of Service",
                                "Cookie Policy",
                                "Compliance",
                            ].map((link) => (
                                <li key={link}>
                                    <a
                                        href="#"
                                        className="text-slate-500 hover:text-primary text-sm transition-colors"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* ─── Bottom ─── */}
                <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-400 text-xs font-medium">
                        © 2024 LogisticsPro. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 group cursor-pointer">
                            <span className="material-symbols-outlined text-slate-400 group-hover:text-primary text-sm transition-colors">
                                language
                            </span>
                            <span className="text-slate-400 group-hover:text-primary text-xs font-medium transition-colors">
                                English (US)
                            </span>
                        </div>
                        <div className="flex items-center gap-2 group cursor-pointer">
                            <span className="material-symbols-outlined text-slate-400 group-hover:text-primary text-sm transition-colors">
                                location_on
                            </span>
                            <span className="text-slate-400 group-hover:text-primary text-xs font-medium transition-colors">
                                Global HQ
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
