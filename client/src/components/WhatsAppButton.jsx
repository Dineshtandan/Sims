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
            className="fixed bottom-6 right-6 bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-colors z-50 flex items-center justify-center"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle size={28} />
        </a>
    );
};

export default WhatsAppButton;
