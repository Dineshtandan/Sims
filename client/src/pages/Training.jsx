import { useState, useEffect } from 'react';
import { Check, Star, HelpCircle, BookOpen, Calendar, Clock, Users, Sparkles, Tag, Repeat, Percent, ChevronDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../api/api';

const formatHours = (minutes) => {
    const hrs = (minutes || 180) / 60;
    return Number.isInteger(hrs) ? `${hrs}h` : `${hrs.toFixed(1)}h`;
};

const Training = () => {
    const [upcomingClasses, setUpcomingClasses] = useState([]);
    const [programs, setPrograms] = useState([]);
    const [offers, setOffers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [openFaq, setOpenFaq] = useState(0);

    useEffect(() => {
        const fetchClasses = async () => {
            try {
                const res = await api.get('/training-sessions');
                setUpcomingClasses(res.data);
            } catch (err) {
                console.error("Error fetching classes:", err);
            } finally {
                setLoading(false);
            }
        };

        const fetchProgramsAndOffers = async () => {
            try {
                const [progRes, offerRes] = await Promise.all([
                    api.get('/training-programs'),
                    api.get('/training-offers/active')
                ]);
                setPrograms(progRes.data);
                setOffers(offerRes.data);
            } catch (err) {
                console.error("Error fetching programs/offers:", err);
            }
        };

        fetchClasses();
        fetchProgramsAndOffers();
    }, []);

    const findOffer = (title) => {
        const specific = offers.find(o => o.appliesTo === title);
        if (specific) return specific;
        return offers.find(o => !o.appliesTo) || null;
    };

    const applyOffer = (price, offer) => {
        if (!offer) return { display: price, offer: null };
        const discounted = Math.round(price * (1 - offer.discountPercent / 100));
        return { display: discounted, offer };
    };

    const courses = [
        {
            title: "1-on-1 Self Mastery",
            price: "150",
            duration: "3 Hours",
            description: "Learn how to master your own face. Perfect for beginners wanting to elevate their daily look.",
            features: [
                "Skin prep & color matching",
                "Day to night transition",
                "Product recommendations",
                "Brush techniques",
                "Personalized face chart"
            ],
            image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Aspiring MUA Intensive",
            price: "450",
            duration: "1 Day (6 Hours)",
            description: "Kickstart your career with professional techniques. Covers sanitation, kit building, and client interaction.",
            features: [
                "Health & Hygiene standards",
                "Color theory & face shapes",
                "Full bridal look demonstration",
                "Hands-on practice on model",
                "Business & social media basics"
            ],
            image: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Pro Skill Refresher",
            price: "250",
            duration: "4 Hours",
            description: "For existing artists looking to update their skills or learn a specific trending technique.",
            features: [
                "Focus on specific areas (e.g., Cut Crease)",
                "Advanced contouring & highlighting",
                "Speed techniques",
                "Product knowledge update",
                "Portfolio building tips"
            ],
            image: "https://images.unsplash.com/photo-1503236823255-94308829881f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        }
    ];

    const faqs = [
        {
            question: "Do I need to bring my own makeup?",
            answer: "For the Self Mastery course, we recommend bringing your own makeup bag so we can teach you how to use what you already have. We will supplement with our professional kit. For Pro courses, all materials are provided."
        },
        {
            question: "Do I receive a certificate?",
            answer: "Yes! All professional courses (Aspiring MUA & Pro Refresher) come with a Sims Makeup Academy Certificate of Completion."
        },
        {
            question: "Is there a deposit required?",
            answer: "A 50% non-refundable deposit is required to secure your training date. The remaining balance is due on the day of the course."
        },
        {
            question: "Can I bring a model?",
            answer: "For professional courses, you will need a model for the hands-on portion. We can help provide one if needed for an additional fee."
        }
    ];

    return (
        <div className="bg-slate-50 min-h-screen overflow-x-clip">
            {/* Hero Section */}
            <section className="relative py-20 lg:py-28 bg-gradient-to-b from-amber-50/70 via-slate-50 to-slate-50 overflow-hidden">
                <div className="absolute top-12 right-[-6rem] w-96 h-96 bg-amber-200/30 rounded-full blur-[110px] pointer-events-none" />
                <div className="absolute bottom-0 left-[-6rem] w-72 h-72 bg-amber-100/40 rounded-full blur-[100px] pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                        <div className="lg:w-1/2 animate-fade-in">
                            <span className="inline-block px-4 py-1.5 mb-5 text-xs font-bold tracking-[0.2em] text-amber-700 uppercase bg-amber-100/70 rounded-full border border-amber-200/80">
                                Education &amp; Mentorship
                            </span>
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-gray-900 mb-6 leading-[1.12]">
                                Sims Makeup <span className="text-amber-600 italic">Academy</span>
                            </h1>
                            <div className="w-20 h-1 premium-gradient rounded-full mb-7" />
                            <p className="text-base sm:text-lg text-gray-600 mb-9 leading-relaxed max-w-xl">
                                Elevate your skills with professional makeup training. From mastering your daily look to launching a thriving career, we guide you with hands-on mentorship.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center justify-center gap-2 premium-gradient text-white font-bold py-3.5 px-8 rounded-full transition-all shadow-lg hover:shadow-xl hover:shadow-amber-200/70 hover:-translate-y-0.5 active:scale-95"
                                >
                                    Inquire for Enrollment <ArrowRight size={18} />
                                </Link>
                                <a
                                    href="#courses"
                                    className="inline-flex items-center justify-center bg-white text-gray-900 font-bold py-3.5 px-8 rounded-full transition-all border border-gray-200 shadow-sm hover:border-amber-300 hover:text-amber-700"
                                >
                                    View Curriculum
                                </a>
                            </div>
                        </div>

                        <div className="w-full max-w-lg lg:max-w-none lg:w-1/2 relative animate-fade-in" style={{ animationDelay: '0.15s' }}>
                            <div className="absolute -inset-4 premium-gradient rounded-[2.5rem] opacity-20 blur-2xl pointer-events-none" />
                            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-amber-50">
                                <img
                                    src="/Training.jpg"
                                    alt="Sims Makeup Academy Training"
                                    className="w-full aspect-[4/3] object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Special Offers Banner (live only) */}
            {offers.length > 0 && (
                <section className="py-6 relative z-10">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        <div className="bg-emerald-50/90 border border-emerald-200/80 rounded-3xl p-7 lg:p-9 shadow-sm flex flex-col md:flex-row items-start md:items-center gap-6 justify-between animate-fade-in">
                            <div className="flex items-center gap-4">
                                <div className="w-13 h-13 p-3.5 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shrink-0">
                                    <Percent size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-gray-900">Special Offers Live Now</h3>
                                    <p className="text-emerald-800 text-sm sm:text-base font-medium mt-0.5">
                                        {offers.map(o =>
                                            o.appliesTo ? `${o.discountPercent}% off ${o.appliesTo}` : `${o.discountPercent}% off all training`
                                        ).join('  ·  ')}
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                {offers.map(o => (
                                    <div key={o._id} className="bg-white border border-emerald-200 rounded-2xl px-4 py-3 shadow-sm">
                                        <div className="text-emerald-700 font-bold text-lg leading-none">{o.discountPercent}% OFF</div>
                                        <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mt-1">{o.title}</div>
                                        <div className="text-[11px] text-gray-400 mt-0.5">
                                            Until {new Date(o.endDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Upcoming Classes Section - Dynamic */}
            <section className="py-20 lg:py-24 bg-white border-y border-gray-100">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 animate-fade-in">
                    <div className="text-center mb-14">
                        <span className="text-amber-600 font-bold tracking-[0.2em] uppercase text-xs mb-3 block">Live Dates</span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-5">Upcoming Masterclasses</h2>
                        <div className="w-20 h-1 premium-gradient mx-auto mb-6 rounded-full" />
                        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                            Intensive group sessions designed for collaborative learning and practical, hands-on expertise.
                        </p>
                    </div>

                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="h-72 rounded-3xl bg-gray-100 animate-pulse border border-gray-100" />
                            ))}
                        </div>
                    ) : upcomingClasses.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {upcomingClasses.map((session) => {
                                const { display, offer } = applyOffer(session.price, findOffer(session.title));
                                const slotsLeft = Math.max(0, session.capacity - session.enrolled);
                                const isFull = slotsLeft === 0;
                                return (
                                    <div
                                        key={session._id}
                                        className="bg-slate-50 rounded-3xl overflow-hidden border border-gray-100 hover:bg-white hover:shadow-xl hover:border-amber-200/70 transition-all duration-500 hover:-translate-y-1.5 flex flex-col group"
                                    >
                                        <div className="h-2 premium-gradient" />
                                        <div className="p-8 flex flex-col flex-grow">
                                            <div className="flex justify-between items-start gap-4 mb-6">
                                                <h3 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 group-hover:text-amber-600 transition-colors leading-snug">
                                                    {session.title}
                                                </h3>
                                                <div className="text-right shrink-0">
                                                    <div className="premium-gradient text-white text-sm font-bold px-3.5 py-1.5 rounded-full shadow-sm inline-block whitespace-nowrap">
                                                        रू {display}
                                                    </div>
                                                    {offer && (
                                                        <div className="text-emerald-700 text-[10px] font-bold uppercase tracking-wider mt-1.5">
                                                            <Tag size={10} className="inline mr-1" />{offer.discountPercent}% off
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="space-y-3.5 mb-8 flex-grow">
                                                <div className="flex items-center text-gray-700 text-sm">
                                                    <div className="w-9 h-9 rounded-xl bg-amber-100/70 flex items-center justify-center mr-3.5 text-amber-600 shrink-0">
                                                        <Calendar size={16} />
                                                    </div>
                                                    <span className="font-medium">{new Date(session.date).toLocaleDateString(undefined, { weekday: 'short', month: 'long', day: 'numeric' })}</span>
                                                </div>
                                                <div className="flex items-center text-gray-700 text-sm">
                                                    <div className="w-9 h-9 rounded-xl bg-amber-100/70 flex items-center justify-center mr-3.5 text-amber-600 shrink-0">
                                                        <Clock size={16} />
                                                    </div>
                                                    <span className="font-medium">{new Date(session.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} ({formatHours(session.duration)})</span>
                                                </div>
                                                <div className="flex items-center text-sm">
                                                    <div className="w-9 h-9 rounded-xl bg-amber-100/70 flex items-center justify-center mr-3.5 text-amber-600 shrink-0">
                                                        <Users size={16} />
                                                    </div>
                                                    <span className={`font-bold ${isFull ? 'text-rose-600' : 'text-amber-700'}`}>
                                                        {isFull ? 'Class Full' : `${slotsLeft} ${slotsLeft === 1 ? 'Slot' : 'Slots'} Left`}
                                                    </span>
                                                </div>
                                            </div>

                                            {isFull ? (
                                                <span className="block w-full bg-gray-200 text-gray-500 text-center font-bold py-3.5 rounded-full cursor-not-allowed">
                                                    Fully Booked
                                                </span>
                                            ) : (
                                                <Link
                                                    to={`/booking?type=class&id=${session._id}`}
                                                    className="block w-full premium-gradient text-white text-center font-bold py-3.5 rounded-full hover:shadow-lg hover:shadow-amber-200/70 transition-all active:scale-95"
                                                >
                                                    Secure Seat Now
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="py-16 px-6 bg-slate-50 rounded-3xl text-center border border-dashed border-amber-200">
                            <div className="w-14 h-14 rounded-2xl bg-amber-100/70 flex items-center justify-center mx-auto mb-4 text-amber-600">
                                <Users size={26} />
                            </div>
                            <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">New Masterclasses Coming Soon</h3>
                            <p className="text-gray-600 max-w-md mx-auto">
                                Private 1-on-1 training sessions remain available year-round upon request.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* Year-Round Programs - Open Enrollment */}
            {programs.length > 0 && (
                <section id="programs" className="py-20 lg:py-24 bg-slate-50">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8 animate-fade-in">
                        <div className="text-center mb-14">
                            <span className="inline-flex items-center px-4 py-1.5 mb-4 text-xs font-bold tracking-[0.2em] text-emerald-700 uppercase bg-emerald-50 rounded-full border border-emerald-200/70">
                                <Repeat size={13} className="mr-2" />
                                Open Enrollment
                            </span>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-5">Year-Round Programs</h2>
                            <div className="w-20 h-1 premium-gradient mx-auto mb-6 rounded-full" />
                            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                                Available all year round. Pick your preferred date on our booking calendar and our team will confirm your spot.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {programs.map((program) => {
                                const { display, offer } = applyOffer(program.price, findOffer(program.title));
                                return (
                                    <div
                                        key={program._id}
                                        className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col group"
                                    >
                                        <div className="relative h-60 overflow-hidden bg-gradient-to-br from-emerald-50 to-amber-50">
                                            {program.image ? (
                                                <img
                                                    src={program.image}
                                                    alt={program.title}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-amber-300">
                                                    <BookOpen size={44} />
                                                </div>
                                            )}
                                            <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-emerald-700 text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-sm">
                                                <Repeat size={11} className="inline mr-1.5" /> All Year
                                            </span>
                                            <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md text-gray-900 font-bold text-sm px-4 py-1.5 rounded-full shadow-md border border-amber-100">
                                                रू {display}
                                            </div>
                                        </div>
                                        <div className="p-8 flex-grow flex flex-col">
                                            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
                                                {program.title}
                                            </h3>
                                            {offer && (
                                                <div className="inline-flex items-center text-emerald-700 text-xs font-bold mb-3">
                                                    <Tag size={13} className="mr-1.5" /> {offer.discountPercent}% off · {offer.title}
                                                </div>
                                            )}
                                            {program.description && (
                                                <p className="text-gray-600 mb-6 leading-relaxed flex-grow text-[15px]">{program.description}</p>
                                            )}
                                            <div className="flex items-center gap-2 text-gray-500 text-xs font-bold uppercase tracking-wider mb-6">
                                                <Clock size={14} className="text-amber-500" />
                                                ~{formatHours(program.duration)} session · choose your own date
                                            </div>
                                            <Link
                                                to={`/booking?type=program&id=${program._id}`}
                                                className="block w-full premium-gradient text-white text-center font-bold py-3.5 rounded-full hover:shadow-lg hover:shadow-amber-200/70 transition-all active:scale-95"
                                            >
                                                Book Anytime
                                            </Link>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* Courses Section - Static Info */}
            <section id="courses" className={`py-20 lg:py-24 ${programs.length > 0 ? 'bg-white border-t border-gray-100' : 'bg-slate-50'}`}>
                <div className="max-w-7xl mx-auto px-6 lg:px-8 animate-fade-in">
                    <div className="text-center mb-14">
                        <span className="text-amber-600 font-bold tracking-[0.2em] uppercase text-xs mb-3 block">Course Tracks</span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-5">Expert Curriculum</h2>
                        <div className="w-20 h-1 premium-gradient mx-auto rounded-full" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {courses.map((course, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col group"
                            >
                                <div className="h-56 overflow-hidden relative bg-amber-50">
                                    <img
                                        src={course.image}
                                        alt={course.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md text-gray-900 text-sm font-bold px-4 py-1.5 rounded-full shadow-md border border-amber-100">
                                        रू {course.price}
                                    </div>
                                </div>
                                <div className="p-7 flex-grow flex flex-col">
                                    <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
                                        {course.title}
                                    </h3>
                                    <div className="flex items-center text-amber-700 text-xs font-bold tracking-wider uppercase mb-4">
                                        <BookOpen size={14} className="mr-2" />
                                        <span>{course.duration}</span>
                                    </div>
                                    <p className="text-gray-600 text-[15px] mb-6 leading-relaxed">{course.description}</p>

                                    <div className="mt-auto pt-5 border-t border-gray-100">
                                        <h4 className="font-bold text-gray-900 mb-4 text-[11px] uppercase tracking-[0.2em]">Curriculum Focus</h4>
                                        <ul className="space-y-2.5 mb-7">
                                            {course.features.map((feature, idx) => (
                                                <li key={idx} className="flex items-start text-sm text-gray-700">
                                                    <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mr-3 mt-0.5 shrink-0">
                                                        <Check size={12} />
                                                    </span>
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <Link
                                            to="/contact"
                                            className="block w-full text-center bg-gray-900 text-white font-bold py-3 rounded-full hover:bg-amber-600 transition-colors text-sm"
                                        >
                                            Inquire About Course
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Academy */}
            <section className="bg-gray-900 text-white py-24 lg:py-28 relative overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-amber-600/20 rounded-full blur-[130px] pointer-events-none" />
                <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-amber-500/10 rounded-full blur-[130px] pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col lg:flex-row gap-14 lg:gap-20 items-center">
                        <div className="lg:w-1/2">
                            <span className="text-amber-400 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">The Sims Advantage</span>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">
                                Elite Training for <span className="text-amber-400 italic">Elite Artists</span>
                            </h2>
                            <p className="text-gray-300 mb-10 text-base sm:text-lg leading-relaxed">
                                We empower our students with refined techniques and real-world business acumen. Practice on live models and launch your career with confidence.
                            </p>
                            <div className="space-y-6">
                                {[
                                    { title: "Industry Accredited", desc: "Recognized certification valid for professional pro-discounts and studio credibility.", icon: Star },
                                    { title: "Portfolio Development", desc: "Leave with high-end imagery of your work ready for your professional launch.", icon: Sparkles },
                                    { title: "Artist Alumni Network", desc: "Ongoing access to our supportive community and career mentorship.", icon: Users }
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-5 group">
                                        <div className="w-12 h-12 rounded-2xl bg-amber-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-lg">
                                            <item.icon size={22} className="text-white" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg text-white mb-1">{item.title}</h4>
                                            <p className="text-gray-400 text-[15px] leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="w-full max-w-lg lg:max-w-none lg:w-1/2 relative">
                            <div className="absolute -inset-4 premium-gradient rounded-[2.5rem] opacity-25 blur-2xl pointer-events-none" />
                            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-white/10">
                                <img
                                    src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                                    alt="Makeup Class"
                                    className="w-full aspect-[4/3] object-cover"
                                />
                            </div>
                            <div className="mt-5 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-6 bg-amber-600 text-white rounded-2xl px-6 py-4 shadow-2xl border border-amber-400/40 z-20 inline-block">
                                <div className="text-xl font-serif font-bold italic leading-tight">Certification Included</div>
                                <div className="text-[11px] font-bold uppercase tracking-widest text-amber-100 mt-0.5">On all Pro courses</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section - Interactive Accordion */}
            <section className="py-20 lg:py-24 bg-slate-50">
                <div className="max-w-3xl mx-auto px-6 lg:px-8 animate-fade-in">
                    <div className="text-center mb-14">
                        <span className="text-amber-600 font-bold tracking-[0.2em] uppercase text-xs mb-3 block">Good to Know</span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-5">Common Inquiries</h2>
                        <div className="w-20 h-1 premium-gradient mx-auto rounded-full" />
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => {
                            const isOpen = openFaq === index;
                            return (
                                <div
                                    key={index}
                                    className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen ? 'border-amber-200 shadow-lg' : 'border-gray-100 shadow-sm hover:border-amber-200/70'}`}
                                >
                                    <button
                                        type="button"
                                        onClick={() => setOpenFaq(isOpen ? -1 : index)}
                                        className="w-full flex items-center justify-between gap-4 p-6 text-left"
                                        aria-expanded={isOpen}
                                    >
                                        <div className="flex items-center gap-4">
                                            <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${isOpen ? 'bg-amber-600 text-white' : 'bg-amber-50 text-amber-600'}`}>
                                                <HelpCircle size={20} />
                                            </span>
                                            <span className="text-base sm:text-lg font-bold text-gray-900">{faq.question}</span>
                                        </div>
                                        <ChevronDown
                                            size={20}
                                            className={`text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-amber-600' : ''}`}
                                        />
                                    </button>
                                    {isOpen && (
                                        <div className="px-6 pb-6 pl-[4.75rem] text-gray-600 text-[15px] leading-relaxed">
                                            {faq.answer}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Training;
