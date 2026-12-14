import {
  Box,
  CalendarDays,
  Gem,
  Magnet,
  Megaphone,
  Newspaper,
  Search,
  Share2,
  Signpost,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconKey } from "@/content/services";

const map: Record<ServiceIconKey, LucideIcon> = {
  branding: Gem,
  performance: TrendingUp,
  leads: Magnet,
  social: Share2,
  paid: Megaphone,
  seo: Search,
  ai: Sparkles,
  cgi: Box,
  ooh: Signpost,
  events: CalendarDays,
  pr: Newspaper,
};

export function ServiceIcon({
  icon,
  className = "size-5",
}: {
  icon: ServiceIconKey;
  className?: string;
}) {
  const Icon = map[icon];
  return <Icon aria-hidden strokeWidth={1.6} className={className} />;
}
