import { Sparkles, Heart, Award, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
    const pillars = [
        {
            icon: Sparkles,
            title: "Artistic Precision",
            desc: "Every look is a masterpiece, crafted with meticulous attention to detail and luxury, skin-friendly products."
        },
        {
            icon: Users,
            title: "Empowerment",
            desc: "Through our Academy, we nurture the next generation of artists, giving them the tools and confidence to master their craft."
        },
        {
            icon: Award,
            title: "Timeless Quality",
            desc: "We focus on looks that transcend trends, ensuring you feel sophisticated, radiant, and truly yourself in every photograph."
        }
    ];

    return (
        <div className="bg-slate-50 min-h-screen overflow-x-clip">
            {/* Hero Section */}
            <section className="relative py-10 lg:py-16 bg-gradient-to-b from-amber-50/70 via-slate-50 to-slate-50 overflow-hidden">
                <div className="absolute top-12 right-[-6rem] w-96 h-96 bg-amber-200/30 rounded-full blur-[110px] pointer-events-none" />
                <div className="absolute bottom-0 left-[-6rem] w-80 h-80 bg-amber-100/40 rounded-full blur-[100px] pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 animate-fade-in">
                    <div className="flex flex-col lg:flex-row items-start gap-14 lg:gap-20">
                        {/* Portrait */}
                        <div className="w-full max-w-md lg:max-w-none lg:w-[46%] relative">
                            <div className="absolute -inset-4 premium-gradient rounded-[2.5rem] opacity-20 blur-2xl pointer-events-none" />
                            <div className="relative group overflow-hidden rounded-[2rem] shadow-2xl border-4 border-white bg-amber-50">
                                <img
                                    src="/Sima.jpg"
                                    alt="Sima Saru Magar - Lead Makeup Artist"
                                    className="w-full aspect-[4/5] object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                                    <p className="text-white text-lg font-serif italic">
                                        &ldquo;Artistry is the celebration of individual essence.&rdquo;
                                    </p>
                                </div>
                            </div>

                            {/* Floating Stats Badge */}
                            <div className="absolute -bottom-5 right-4 sm:-bottom-6 sm:-right-6 bg-white rounded-2xl p-5 shadow-2xl border border-amber-100 z-20">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl premium-gradient flex items-center justify-center text-white shadow-md shrink-0">
                                        <Award size={22} />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-serif font-bold text-gray-900 leading-none">8+ Years</div>
                                        <div className="text-[11px] font-bold uppercase tracking-widest text-amber-600 mt-1">Industry Expertise</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Story */}
                        <div className="lg:w-[54%] pt-6 lg:pt-0">
                            <span className="inline-block px-4 py-1.5 mb-5 text-xs font-bold tracking-[0.2em] text-amber-700 uppercase bg-amber-100/70 rounded-full border border-amber-200/80">
                                Empowering Women Through Beauty, Skills & Independence
                            </span>
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-gray-900 mb-1 leading-[1.12]">
                                Meet Sima Saru Magar
                            </h1>
                            <p className="text-base sm:text-lg font-medium text-amber-700 mb-2">
                                Founder &amp; CEO, SIMS Makeup Studio &amp; Beauty Training Center
                            </p>
                            <div className="w-20 h-1 premium-gradient rounded-full mb-4" />

                            <div className="space-y-2 text-gray-600 text-xs sm:text-sm leading-relaxed max-w-3xl">
                                <p className="leading-7">
                                    Every successful journey begins with a dream, passion, and the courage to overcome challenges. My journey as a woman entrepreneur is driven by dedication, hard work, creativity, and a deep passion for the beauty industry.
                                </p>
                                <p className="leading-7">
                                    I strongly believe that beauty is not just about appearance; it is about confidence, self-expression, independence, and personal growth.
                                </p>
                                <p className="leading-7">
                                    At SIMS Makeup Studio &amp; Beauty Training Center, we are committed to providing a complete beauty experience through professional makeup services, bridal and party makeup, hair styling, nail art, beauty treatments, and a carefully selected range of cosmetic and beauty products.
                                </p>
                                <p className="leading-7">
                                    Alongside our beauty services, we offer professional beauty training and practical courses designed to transform beginners into skilled professionals.
                                </p>
                                <p className="leading-7">
                                    My vision is to empower women with the knowledge, confidence, and professional skills needed to build their own careers, become financially independent, start their own businesses, and explore employment opportunities both in Nepal and abroad.
                                </p>
                                <p className="leading-7">
                                    The beauty industry offers growing opportunities worldwide, and I want every woman to recognise the potential within herself.
                                </p>
                                <p className="leading-7">
                                    At SIMS, we don't just provide beauty services or teach professional skills; we create opportunities, encourage entrepreneurship, and inspire women to turn their passion into a successful profession.
                                </p>
                            </div>

                            <div className="mt-10 flex flex-wrap items-center gap-4">
                                <Link
                                    to="/booking"
                                    className="inline-flex items-center gap-2 premium-gradient text-white font-bold py-3.5 px-8 rounded-full shadow-lg hover:shadow-xl hover:shadow-amber-200/70 transition-all hover:-translate-y-0.5 active:scale-95"
                                >
                                    Book a Consultation <ArrowRight size={18} />
                                </Link>
                                <Link
                                    to="/services"
                                    className="inline-flex items-center gap-2 bg-white text-gray-900 border border-gray-200 font-bold py-3.5 px-8 rounded-full shadow-sm hover:border-amber-300 hover:text-amber-700 transition-all hover:-translate-y-0.5"
                                >
                                    Explore Services
                                </Link>
                            </div>

                            <div className="mt-10 pt-8 border-t border-gray-200/80 flex flex-wrap items-center gap-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 shrink-0">
                                        <Heart size={18} />
                                    </div>
                                    <span className="font-bold text-gray-800 uppercase tracking-widest text-[11px]">Passion for Excellence</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 shrink-0">
                                        <Sparkles size={18} />
                                    </div>
                                    <span className="font-bold text-gray-800 uppercase tracking-widest text-[11px]">Bridal &amp; Editorial Specialist</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="py-24 bg-white border-y border-gray-100">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-amber-600 font-bold tracking-[0.2em] uppercase text-xs mb-3 block">What Guides Us</span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-5">Our Philosophy</h2>
                        <div className="w-20 h-1 premium-gradient mx-auto rounded-full" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {pillars.map((item, idx) => (
                            <div
                                key={idx}
                                className="bg-slate-50 rounded-3xl p-9 border border-gray-100 hover:bg-white hover:border-amber-200/70 hover:shadow-xl transition-all duration-500 text-center group"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-amber-100/70 flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-600 transition-all duration-300 shadow-sm">
                                    <item.icon size={28} className="text-amber-600 group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">{item.title}</h3>
                                <p className="text-gray-600 leading-relaxed text-[15px]">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Academy CTA */}
            <section className="py-24 lg:py-28 bg-gray-900 relative overflow-hidden">
                <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-amber-600/20 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-[-20%] left-[-10%] w-80 h-80 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

                <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center relative z-10">
                    <span className="text-amber-400 font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
                        Sims Makeup Academy
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
                        Ready to Master the <span className="text-amber-400 italic">Craft</span>?
                    </h2>
                    <p className="text-lg text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto">
                        Join our academy and begin your journey toward becoming a confident, certified makeup artist.
                    </p>
                    <Link
                        to="/training"
                        className="inline-flex items-center gap-2.5 premium-gradient text-white font-bold py-4 px-10 rounded-full shadow-2xl hover:shadow-amber-500/25 transition-all hover:-translate-y-0.5 active:scale-95 text-base sm:text-lg"
                    >
                        Explore Training Programs <ArrowRight size={20} />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default About;
