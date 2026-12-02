import {
  Globe,
  Layers,
  PenTool,
  Image,
  Film,
  Sparkles,
  Code2,
  Palette,
  Camera,
  Video,
  Monitor,
  Wand2,
} from 'lucide-react';

const ICON_MAP = {
  Globe,
  Layers,
  PenTool,
  Image,
  Film,
  Sparkles,
  Code2,
  Palette,
  Camera,
  Video,
  Monitor,
  Wand2,
};

export const AVAILABLE_SERVICE_ICONS = Object.keys(ICON_MAP);

export const ServiceIcon = ({ name = 'Sparkles', className = 'w-6 h-6 text-[#9B72FF]' }) => {
  const IconComponent = ICON_MAP[name] || Sparkles;
  return <IconComponent className={className} />;
};

export default ServiceIcon;
