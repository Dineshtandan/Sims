import { Link, useLocation } from 'react-router-dom';
import { Instagram, Menu, X, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { WHATSAPP_NUMBER, buildWhatsAppLink } from '../config/whatsapp';

const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Professional Courses', path: '/training' },
    { name: 'Beauty Services', path: '/services' },
    { name: 'Cosmetics & Products', path: '/shop' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact US', path: '/contact' },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 12);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setIsOpen(false);
        };
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [isOpen]);

    const isActive = (path) => pathname === path;

    return (
        <>
            <header
                className={`fixed top-0 inset-x-0 z-[100] backdrop-blur-md transition-all duration-300 ${
                    scrolled
                        ? 'bg-white/95 border-b border-gray-200/80 shadow-md shadow-gray-900/5'
                        : 'bg-white/90 border-b border-amber-100/70'
                }`}
            >
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 md:h-[72px] gap-4">
                        {/* Brand Logo */}
                        <Link
                            to="/"
                            onClick={() => setIsOpen(false)}
                            className="group flex items-center gap-2.5 shrink-0"
                        >
                            <div className="w-9 h-9 rounded-xl overflow-hidden shadow-sm bg-amber-50 border border-amber-200/70 shrink-0">
                                <img
                                    src="/image.png"
                                    alt="Sims Makeup"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <span className="text-lg xl:text-xl font-serif font-bold tracking-tight text-gray-900 whitespace-nowrap">
                                Sims <span className="text-amber-600 italic">Makeup</span>
                            </span>
                        </Link>

                        {/* Single-Row Desktop Navigation */}
                        <nav
                            aria-label="Main navigation"
                            className="hidden lg:flex items-center gap-3.5 xl:gap-6 2xl:gap-8"
                        >
                            {navLinks.map((link) => {
                                const active = isActive(link.path);
                                return (
                                    <Link
                                        key={link.path}
                                        to={link.path}
                                        className={`relative py-2 text-[11px] xl:text-[12.5px] 2xl:text-[13px] tracking-[0.01em] whitespace-nowrap transition-colors duration-200 group ${
                                            active
                                                ? 'text-amber-700 font-semibold'
                                                : 'text-gray-600 font-medium hover:text-gray-900'
                                        }`}
                                    >
                                        {link.name}
                                        <span
                                            className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-amber-500 transition-transform duration-300 origin-center ${
                                                active
                                                    ? 'scale-x-100'
                                                    : 'scale-x-0 group-hover:scale-x-100'
                                            }`}
                                        />
                                    </Link>
                                );
                            })}
                        </nav>

                        {/* Desktop Book Now CTA */}
                        <div className="hidden lg:flex items-center shrink-0">
                            <Link
                                to="/booking"
                                className="premium-gradient text-white px-4 xl:px-6 py-2 xl:py-2.5 rounded-full text-[11px] xl:text-xs font-bold tracking-wide whitespace-nowrap shadow-sm shadow-amber-500/20 hover:shadow-md hover:shadow-amber-500/30 hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
                            >
                                Book Now
                            </Link>
                        </div>

                        {/* Mobile & Tablet Actions */}
                        <div className="flex lg:hidden items-center gap-2 shrink-0">
                            <Link
                                to="/booking"
                                onClick={() => setIsOpen(false)}
                                className="hidden sm:inline-flex premium-gradient text-white px-4 py-2 rounded-full text-xs font-bold tracking-wide shadow-sm"
                            >
                                Book Now
                            </Link>
                            <button
                                type="button"
                                onClick={() => setIsOpen((prev) => !prev)}
                                aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                                aria-expanded={isOpen}
                                aria-controls="mobile-menu"
                                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors border ${
                                    isOpen
                                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                                        : 'bg-white text-gray-700 border-gray-200 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200'
                                }`}
                            >
                                {isOpen ? <X size={20} /> : <Menu size={20} />}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Backdrop */}
            <div
                onClick={() => setIsOpen(false)}
                aria-hidden="true"
                className={`lg:hidden fixed inset-0 z-[110] bg-gray-950/45 backdrop-blur-sm transition-opacity duration-300 ${
                    isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
            />

            {/* Mobile Slide-Over Drawer */}
            <aside
                id="mobile-menu"
                aria-label="Mobile navigation"
                aria-hidden={!isOpen}
                className={`lg:hidden fixed top-0 right-0 bottom-0 z-[120] w-full max-w-xs bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
                    isOpen ? 'translate-x-0 pointer-events-auto' : 'translate-x-full pointer-events-none'
                }`}
            >
                <div className="flex items-center justify-between px-6 h-16 border-b border-gray-100 shrink-0">
                    <Link
                        to="/"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-2.5"
                    >
                        <div className="w-8 h-8 rounded-lg overflow-hidden bg-amber-50 border border-amber-200/70 shrink-0">
                            <img src="/image.png" alt="Sims Makeup" className="w-full h-full object-cover" />
                        </div>
                        <span className="text-lg font-serif font-bold text-gray-900">
                            Sims <span className="text-amber-600 italic">Makeup</span>
                        </span>
                    </Link>
                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        aria-label="Close navigation menu"
                        className="w-9 h-9 rounded-full bg-gray-50 hover:bg-amber-50 text-gray-500 hover:text-amber-700 border border-gray-200 flex items-center justify-center transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>

                <nav className="flex-grow overflow-y-auto px-5 py-6 space-y-1">
                    {navLinks.map((link) => {
                        const active = isActive(link.path);
                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-[15px] transition-all ${
                                    active
                                        ? 'bg-amber-50 text-amber-700 font-semibold border border-amber-200/70'
                                        : 'text-gray-700 font-medium hover:bg-slate-50 hover:text-gray-900 border border-transparent'
                                }`}
                            >
                                <span>{link.name}</span>
                                {active && <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-5 bg-slate-50 border-t border-gray-100 space-y-4 shrink-0">
                    <Link
                        to="/booking"
                        onClick={() => setIsOpen(false)}
                        className="block w-full text-center premium-gradient text-white py-3.5 rounded-full font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all active:scale-95"
                    >
                        Book Now
                    </Link>

                    <div className="flex items-center justify-center gap-3">
                        <a
                            href="#"
                            aria-label="Instagram"
                            className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-amber-600 hover:border-amber-200 transition-colors shadow-sm"
                        >
                            <Instagram size={18} />
                        </a>
                        <a
                            href={buildWhatsAppLink(WHATSAPP_NUMBER, "Hi! I'd like to inquire about Sims Makeup.")}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="WhatsApp"
                            className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-emerald-600 hover:border-emerald-200 transition-colors shadow-sm"
                        >
                            <MessageCircle size={18} />
                        </a>
                    </div>

                    <p className="text-center text-gray-400 text-[10px] font-semibold uppercase tracking-[0.2em]">
                        Butwal, Nepal &bull; Sima Saru Magar
                    </p>
                </div>
            </aside>

            {/* Spacer matching fixed header height */}
            <div className="h-16 md:h-[72px]" aria-hidden="true" />
        </>
    );
};

export default Navbar;
