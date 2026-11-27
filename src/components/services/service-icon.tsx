import {
  AppWindow,
  Building2,
  House,
  Layers,
  RefreshCw,
  Search,
  ShoppingCart,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/services";

const iconMap = {
  building: Building2,
  home: House,
  cart: ShoppingCart,
  app: AppWindow,
  layers: Layers,
  sparkles: Sparkles,
  refresh: RefreshCw,
  mobile: Smartphone,
  search: Search,
} satisfies Record<ServiceIconKey, typeof Building2>;

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceIconKey;
  className?: string;
}) {
  const Icon = iconMap[name];
  return <Icon className={className} aria-hidden="true" />;
}
