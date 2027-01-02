import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, buildWhatsAppLink } from '../config/whatsapp';

const Footer = () => {
    const quickLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Beauty Services', path: '/services' },
        { name: 'Professional Courses', path: '/training' },
    ];

    const exploreLinks = [
        { name: 'Cosmetic & Products', path: '/shop' },
        { name: 'Artistry Gallery', path: '/gallery' },
        { name: 'Book Appointment', path: '/booking' },
        { name: 'Contact Us', path: '/contact' },
    ];

    return (
        <footer className="bg-gray-900 text-gray-300 relative overflow-hidden mt-auto">
            {/* Subtle warm accent line & ambient glow */}
            <div className="h-1 w-full premium-gradient" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/10">
                    {/* Brand Column */}
                    <div className="space-y-5">
                        <Link to="/" className="inline-flex items-center gap-3 group">
                            <div className="w-11 h-11 rounded-xl overflow-hidden shadow-lg border border-amber-400/30 bg-white/5 shrink-0">
                                <img
                                    src="/image.png"
                                    alt="Sims Makeup"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                            </div>
                            <div>
                                <span className="text-2xl font-serif font-bold text-white tracking-tight">
                                    Sims <span className="text-amber-400 italic">Makeup</span>
                                </span>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-400/80">
                                    Beauty &amp; Beyond
                                </p>
                            </div>
                        </Link>
                        <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
                            Bespoke bridal &amp; event makeup artistry, curated cosmetics, and a professional MUA academy in Butwal, Nepal.
                        </p>
                        <div className="flex items-center gap-3 pt-1">
                            <a
                                href="#"
                                aria-label="Instagram"
                                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-amber-500 hover:text-white hover:border-amber-500 transition-all duration-300"
                            >
                                <Instagram size={18} />
                            </a>
                            <a
                                href={buildWhatsAppLink(WHATSAPP_NUMBER, "Hi! I'd like to inquire about Sims Makeup.")}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="WhatsApp"
                                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all duration-300"
                            >
                                <MessageCircle size={18} />
                            </a>
                            <a
                                href="mailto:contact@simsmakeup.com"
                                aria-label="Email"
                                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-amber-500 hover:text-white hover:border-amber-500 transition-all duration-300"
                            >
                                <Mail size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Studio Links */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white mb-5">Studio</h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-sm text-gray-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2 group"
                                    >
                                        <span className="w-0 h-px bg-amber-400 transition-all duration-300 group-hover:w-3" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Explore Links */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white mb-5">Explore</h3>
                        <ul className="space-y-3">
                            {exploreLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-sm text-gray-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2 group"
                                    >
                                        <span className="w-0 h-px bg-amber-400 transition-all duration-300 group-hover:w-3" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white mb-5">Visit &amp; Contact</h3>
                        <ul className="space-y-3.5 text-sm text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin size={16} className="text-amber-400 shrink-0 mt-0.5" />
                                <span>Butwal, Nepal</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Phone size={16} className="text-amber-400 shrink-0 mt-0.5" />
                                <span>+977 98XXXXXXX</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail size={16} className="text-amber-400 shrink-0 mt-0.5" />
                                <a href="mailto:contact@simsmakeup.com" className="hover:text-amber-400 transition-colors">
                                    contact@simsmakeup.com
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <Clock size={16} className="text-amber-400 shrink-0 mt-0.5" />
                                <span>Mon – Sat: 10:00 AM – 7:00 PM</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
                    <p>
                        &copy; {new Date().getFullYear()} Sims Makeup by Sima Saru Magar. All rights reserved.
                    </p>
                    <Link
                        to="/admin/login"
                        className="text-gray-500 hover:text-amber-400 transition-colors font-medium tracking-wider uppercase"
                    >
                        Admin Login
                    </Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
