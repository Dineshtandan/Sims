import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock, ChevronDown, MessageCircle, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { WHATSAPP_NUMBER, buildWhatsAppLink } from '../config/whatsapp';

const Contact = () => {
    const [form, setForm] = useState({
        name: '',
        email: '',
        inquiryType: 'Bespoke Service Booking',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        if (submitted) setSubmitted(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
            toast.error('Please fill in your name, email, and message.');
            return;
        }
        setSubmitted(true);
        toast.success('Thank you! Your message is ready to send via WhatsApp.');
    };

    const handleWhatsAppSend = () => {
        const text = `Hi! My name is ${form.name || 'a visitor'} (${form.email || 'no email provided'}).\nInquiry: ${form.inquiryType}\n\n${form.message}`;
        window.open(buildWhatsAppLink(WHATSAPP_NUMBER, text), '_blank', 'noopener,noreferrer');
    };

    const contactInfo = [
        {
            icon: Mail,
            title: "Email Us",
            val: "contact@simsmakeup.com",
            href: "mailto:contact@simsmakeup.com"
        },
        {
            icon: Phone,
            title: "Call Us",
            val: "+977 98XXXXXXX",
            href: "tel:+9779800000000"
        },
        {
            icon: MapPin,
            title: "Studio Location",
            val: "Butwal, Nepal",
            href: null
        },
        {
            icon: Clock,
            title: "Opening Hours",
            val: "Mon – Sat: 10:00 AM – 7:00 PM",
            href: null
        }
    ];

    return (
        <div className="bg-slate-50 min-h-screen overflow-x-clip">
            {/* Hero Header */}
            <section className="relative pt-20 pb-14 bg-gradient-to-b from-amber-50/70 via-slate-50 to-slate-50 overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-amber-200/25 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-100/30 rounded-full blur-[100px] pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center animate-fade-in">
                    <span className="inline-block px-4 py-1.5 mb-5 text-xs font-bold tracking-[0.2em] text-amber-700 uppercase bg-amber-100/70 rounded-full border border-amber-200/80">
                        Get In Touch
                    </span>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-5">
                        Contact <span className="text-amber-600 italic">Us</span>
                    </h1>
                    <div className="w-20 h-1 premium-gradient mx-auto rounded-full mb-6" />
                    <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Whether you&apos;re booking a bridal transformation or inquiring about our academy, we&apos;d love to hear from you.
                    </p>
                </div>
            </section>

            {/* Form + Info Grid */}
            <section className="pb-24 relative z-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start animate-fade-in">
                        {/* Contact Form */}
                        <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 lg:p-12 border border-gray-100 shadow-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-36 h-36 premium-gradient opacity-[0.04] rounded-bl-full pointer-events-none" />

                            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 mb-2">Send a Message</h2>
                            <p className="text-sm text-gray-500 mb-8">We typically respond within a few hours during studio hours.</p>

                            {submitted ? (
                                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-5">
                                    <div className="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-md">
                                        <CheckCircle2 size={28} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-serif font-bold text-gray-900 mb-1">Thanks, {form.name}!</h3>
                                        <p className="text-sm text-gray-600">
                                            For the fastest response, send your inquiry directly to Sima on WhatsApp.
                                        </p>
                                    </div>
                                    <div className="flex flex-col sm:flex-row justify-center gap-3">
                                        <button
                                            type="button"
                                            onClick={handleWhatsAppSend}
                                            className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 px-7 rounded-full shadow-md transition-all"
                                        >
                                            <MessageCircle size={18} /> Send via WhatsApp
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSubmitted(false);
                                                setForm({ name: '', email: '', inquiryType: 'Bespoke Service Booking', message: '' });
                                            }}
                                            className="inline-flex items-center justify-center bg-white border border-gray-200 text-gray-700 font-bold py-3.5 px-7 rounded-full hover:border-amber-300 transition-all"
                                        >
                                            Write Another
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                                                Your Name
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={form.name}
                                                onChange={handleChange}
                                                required
                                                placeholder="Enter your name"
                                                className="w-full bg-slate-50/70 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all placeholder:text-gray-400"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={form.email}
                                                onChange={handleChange}
                                                required
                                                placeholder="email@example.com"
                                                className="w-full bg-slate-50/70 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all placeholder:text-gray-400"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                                            Inquiry Type
                                        </label>
                                        <div className="relative">
                                            <select
                                                name="inquiryType"
                                                value={form.inquiryType}
                                                onChange={handleChange}
                                                className="w-full bg-slate-50/70 border border-gray-200 rounded-xl px-4 py-3.5 pr-11 text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all appearance-none cursor-pointer"
                                            >
                                                <option>Bespoke Service Booking</option>
                                                <option>Academy Enrollment</option>
                                                <option>Bridal Consultation</option>
                                                <option>General Inquiry</option>
                                            </select>
                                            <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-600 mb-2">
                                            Your Message
                                        </label>
                                        <textarea
                                            name="message"
                                            value={form.message}
                                            onChange={handleChange}
                                            required
                                            rows={5}
                                            placeholder="Tell us about your event date, preferred look, or question..."
                                            className="w-full bg-slate-50/70 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all placeholder:text-gray-400 resize-none"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full premium-gradient text-white py-4 px-8 rounded-full font-bold flex items-center justify-center gap-2.5 shadow-lg hover:shadow-xl hover:shadow-amber-200/70 hover:-translate-y-0.5 active:scale-95 transition-all group/btn"
                                    >
                                        Send Inquiry
                                        <Send size={17} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5 transition-transform" />
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Contact Details Column */}
                        <div className="lg:col-span-5 space-y-5">
                            {contactInfo.map((info, idx) => {
                                const Inner = (
                                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:border-amber-200/80 transition-all duration-300 flex items-center gap-5 group">
                                        <div className="w-13 h-13 p-3.5 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-all duration-300 shrink-0">
                                            <info.icon size={22} />
                                        </div>
                                        <div>
                                            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-1">
                                                {info.title}
                                            </h3>
                                            <p className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-amber-700 transition-colors">
                                                {info.val}
                                            </p>
                                        </div>
                                    </div>
                                );
                                return info.href ? (
                                    <a key={idx} href={info.href} className="block">
                                        {Inner}
                                    </a>
                                ) : (
                                    <div key={idx}>{Inner}</div>
                                );
                            })}

                            {/* Quick WhatsApp Card */}
                            <div className="bg-gray-900 text-white rounded-3xl p-8 relative overflow-hidden shadow-xl">
                                <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
                                <div className="relative z-10">
                                    <span className="text-emerald-400 text-[11px] font-bold uppercase tracking-[0.2em] block mb-2">
                                        Instant Chat
                                    </span>
                                    <h3 className="text-2xl font-serif font-bold mb-2">Prefer WhatsApp?</h3>
                                    <p className="text-sm text-gray-300 mb-6 leading-relaxed">
                                        Chat directly with Sima for quick availability checks, bridal quotes, or product orders.
                                    </p>
                                    <a
                                        href={buildWhatsAppLink(WHATSAPP_NUMBER, "Hi! I have a question about Sims Makeup.")}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-7 rounded-full transition-all w-full sm:w-auto shadow-md"
                                    >
                                        <MessageCircle size={18} />
                                        Chat on WhatsApp
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
