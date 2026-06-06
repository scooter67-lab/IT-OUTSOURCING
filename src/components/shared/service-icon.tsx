import {
  Cloud,
  HardDrive,
  Headphones,
  Monitor,
  Network,
  Phone,
  Printer,
  Server,
  Shield,
  Video,
  Wifi,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  server: Server,
  monitor: Monitor,
  network: Network,
  wifi: Wifi,
  windows: Monitor,
  linux: Server,
  backup: HardDrive,
  video: Video,
  phone: Phone,
  cloud: Cloud,
  shield: Shield,
  remote: Headphones,
  printer: Printer,
  wrench: Wrench,
  package: Wrench,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = iconMap[name] ?? Server;
  return <Icon className={className} />;
}
