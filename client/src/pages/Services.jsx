import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import api from '../api/api';
import { Sparkles, ArrowRight } from 'lucide-react';

const ServiceCard = ({ service, index }) => {
    const [imgError, setImgError] = useState(false);

    return (
        <div
            className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col group"
            style={{ animationDelay: `${index * 0.06}s` }}
        >
            <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-amber-50 to-amber-100/60">
                {service.image && !imgError ? (
                    <img
                        src={service.image}
                        alt={service.name}
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-amber-300">
                        <Sparkles size={48} />
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md text-gray-900 font-bold text-sm px-4 py-1.5 rounded-full shadow-md border border-amber-100">
                    रू {service.price}
                </div>
            </div>

            <div className="p-7 flex flex-col flex-grow">
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors leading-snug">
                    {service.name}
                </h3>
                <p className="text-gray-600 text-[15px] leading-relaxed mb-7 flex-grow">
                    {service.description}
                </p>
                <Link
                    to={`/booking?service=${encodeURIComponent(service.name)}`}
                    className="inline-flex items-center justify-center gap-2 premium-gradient text-white font-bold py-3.5 px-7 rounded-full shadow-md hover:shadow-xl hover:shadow-amber-200/60 transition-all hover:-translate-y-0.5 active:scale-95 group/btn w-full"
                >
                    Book This Service
                    <ArrowRight size={17} className="group-hover/btn:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    );
};

const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const res = await api.get('/services');
                setServices(res.data);
            } catch (error) {
                console.error("Failed to fetch services", error);
            } finally {
                setLoading(false);
            }
        };
        fetchServices();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 overflow-x-clip">
            {/* Hero Header */}
            <section className="relative pt-20 pb-14 bg-gradient-to-b from-amber-50/70 via-slate-50 to-slate-50 overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-amber-200/25 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-100/30 rounded-full blur-[100px] pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center animate-fade-in">
                    <span className="inline-block px-4 py-1.5 mb-5 text-xs font-bold tracking-[0.2em] text-amber-700 uppercase bg-amber-100/70 rounded-full border border-amber-200/80">
                        Bespoke Menu
                    </span>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-5">
                        Our <span className="text-amber-600 italic">Services</span>
                    </h1>
                    <div className="w-20 h-1 premium-gradient mx-auto rounded-full mb-6" />
                    <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Meticulously curated beauty experiences using luxury products and timeless techniques tailored to you.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="pb-24 relative z-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm animate-pulse">
                                    <div className="aspect-[4/3] bg-gray-200" />
                                    <div className="p-7 space-y-4">
                                        <div className="h-7 w-2/3 bg-gray-200 rounded-lg" />
                                        <div className="h-4 w-full bg-gray-100 rounded" />
                                        <div className="h-4 w-4/5 bg-gray-100 rounded" />
                                        <div className="h-12 w-full bg-gray-200 rounded-full mt-4" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : services.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
                            {services.map((service, index) => (
                                <ServiceCard key={service._id || index} service={service} index={index} />
                            ))}
                        </div>
                    ) : (
                        <div className="py-24 px-6 text-center bg-white rounded-3xl border border-dashed border-amber-200 shadow-sm">
                            <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-5 text-amber-500">
                                <Sparkles size={30} />
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">New Services Coming Soon</h3>
                            <p className="text-gray-500 max-w-md mx-auto mb-7">
                                New bespoke beauty services are currently being curated. Reach out for custom bookings or bridal inquiries.
                            </p>
                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 premium-gradient text-white font-bold py-3 px-8 rounded-full shadow-md hover:shadow-lg transition-all"
                            >
                                Contact Us <ArrowRight size={16} />
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* Academy CTA Band */}
            <section className="py-20 bg-gray-900 relative overflow-hidden">
                <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-amber-600/20 rounded-full blur-[120px] pointer-events-none" />
                <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
                    <span className="text-amber-400 font-bold tracking-[0.2em] uppercase text-xs mb-3 block">
                        Education &amp; Mentorship
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-5">
                        Aspiring <span className="text-amber-400 italic">Artist</span>?
                    </h2>
                    <p className="text-base sm:text-lg text-gray-300 mb-9 max-w-xl mx-auto leading-relaxed">
                        Join Sims Makeup Academy and master the art of bridal, editorial, and transformative makeup.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link
                            to="/training"
                            className="inline-flex items-center justify-center gap-2 premium-gradient text-white font-bold py-3.5 px-9 rounded-full shadow-xl hover:shadow-amber-500/25 transition-all hover:-translate-y-0.5"
                        >
                            Explore Academy Courses <ArrowRight size={18} />
                        </Link>
                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center bg-white/10 border border-white/25 text-white font-bold py-3.5 px-9 rounded-full hover:bg-white hover:text-gray-900 transition-all"
                        >
                            Ask a Question
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
