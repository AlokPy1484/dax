import Image from "next/image";

export function ContactSection() {
    return (
        <section className="py-12 px-6 lg:px-20 bg-[#f6f7f8] font-sans text-slate-900">
            <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
                {/* ─── Left: Image Panel ─── */}
                <div className="relative hidden lg:flex flex-col rounded-xl overflow-hidden shadow-2xl min-h-[640px]">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent z-10" />
                    <Image
                        src="/contact-warehouse.png"
                        alt="Modern logistics warehouse with high-tech shelving systems"
                        fill
                        className="object-cover"
                    />
                    <div className="absolute bottom-0 left-0 p-10 z-20 text-white">
                        <h3 className="text-3xl font-bold mb-4">
                            Optimizing Global Supply Chains
                        </h3>
                        <p className="text-slate-200 text-lg max-w-md">
                            Our team of experts is ready to help you navigate the complexities
                            of international logistics and distribution.
                        </p>
                        <div className="mt-10 space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="bg-primary/20 backdrop-blur-md p-3 rounded-lg">
                                    <span className="material-symbols-outlined text-white">
                                        mail
                                    </span>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">
                                        Support Email
                                    </p>
                                    <p className="font-medium">solutions@logisticspro.global</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="bg-primary/20 backdrop-blur-md p-3 rounded-lg">
                                    <span className="material-symbols-outlined text-white">
                                        location_on
                                    </span>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">
                                        Global Headquarters
                                    </p>
                                    <p className="font-medium">
                                        124 Logistics Way, Greenwich, CT 06830
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ─── Right: Contact Form ─── */}
                <div className="bg-white p-8 lg:p-12 rounded-xl shadow-xl border border-slate-200 flex flex-col justify-center">
                    <div className="mb-10">
                        <span className="text-primary font-bold text-sm uppercase tracking-widest">
                            Connect with us
                        </span>
                        <h2 className="text-4xl font-black mt-2 tracking-tight">
                            Get in Touch
                        </h2>
                        <p className="text-slate-500 mt-4 leading-relaxed">
                            Complete the form below and one of our logistics strategists will
                            reach out to you within 2 business hours.
                        </p>
                    </div>

                    <form className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">
                                    Full Name
                                </label>
                                <input
                                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-primary transition-all text-slate-900 placeholder:text-slate-400 outline-none"
                                    placeholder="John Carter"
                                    type="text"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">
                                    Work Email
                                </label>
                                <input
                                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-primary transition-all text-slate-900 placeholder:text-slate-400 outline-none"
                                    placeholder="john@company.com"
                                    type="email"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">
                                Company Name
                            </label>
                            <input
                                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-primary transition-all text-slate-900 placeholder:text-slate-400 outline-none"
                                placeholder="Global Trade Solutions Inc."
                                type="text"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">
                                Message
                            </label>
                            <textarea
                                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-primary transition-all text-slate-900 placeholder:text-slate-400 resize-none outline-none"
                                placeholder="How can our experts help optimize your operations?"
                                rows={4}
                            />
                        </div>

                        <button
                            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 px-6 rounded-lg shadow-lg shadow-primary/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
                            type="submit"
                        >
                            <span className="material-symbols-outlined">send</span>
                            Send Message
                        </button>
                    </form>

                    {/* Mobile contact info */}
                    <div className="mt-8 pt-8 border-t border-slate-100 lg:hidden space-y-4">
                        <div className="flex items-center gap-3 text-slate-600">
                            <span className="material-symbols-outlined text-primary">
                                mail
                            </span>
                            <span className="text-sm">solutions@logisticspro.global</span>
                        </div>
                        <div className="flex items-center gap-3 text-slate-600">
                            <span className="material-symbols-outlined text-primary">
                                location_on
                            </span>
                            <span className="text-sm">
                                124 Logistics Way, Greenwich, CT 06830
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
