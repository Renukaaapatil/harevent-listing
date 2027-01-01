import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/format';

export default function WhatsAppFloat() {
  const waLink = buildWhatsAppLink({
    message: 'Hi HarEvent! I am planning an event and would love vendor recommendations.',
  });

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat with HarEvent on WhatsApp"
      title="Chat on WhatsApp"
    >
      <MessageCircle size={22} />
      <span>WhatsApp Chat</span>
    </a>
  );
}
