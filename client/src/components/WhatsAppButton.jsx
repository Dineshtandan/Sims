import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, buildWhatsAppLink } from '../config/whatsapp';

const WhatsAppButton = () => {
    const message = "Hi, I'm interested in your makeup services!";
    const url = buildWhatsAppLink(WHATSAPP_NUMBER, message);

    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 group flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-xl shadow-emerald-900/20 hover:shadow-2xl hover:shadow-emerald-500/30 ring-4 ring-white/80 transition-all duration-300 hover:-translate-y-1 active:scale-95"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle size={24} className="shrink-0" />
            <span className="hidden sm:inline text-sm font-semibold tracking-wide pr-0.5">
                WhatsApp
            </span>
        </a>
    );
};

export default WhatsAppButton;
