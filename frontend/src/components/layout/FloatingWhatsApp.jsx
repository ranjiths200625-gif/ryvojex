import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export const FloatingWhatsApp = () => {
  const { settings } = useSettings();

  const whatsappUrl = buildWhatsAppUrl(settings.whatsapp, {
    requirements: 'Hi RYVOJEX! I would like to enquire about your creative digital services.',
  });

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#11111A]/95 border border-[#25D366]/50 text-white shadow-[0_8px_30px_rgba(37,211,102,0.28)] backdrop-blur-md hover:border-[#25D366]"
    >
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
        <span className="relative inline-flex rounded-full h-3 w-3 bg-[#25D366]" />
      </span>
      <MessageCircle className="w-5 h-5 text-[#25D366]" />
      <span className="hidden sm:inline text-sm font-medium pr-1">WhatsApp</span>
    </motion.a>
  );
};

export default FloatingWhatsApp;
