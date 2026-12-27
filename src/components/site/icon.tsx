import {
  Backpack, Bike, BookOpen, BriefcaseBusiness, Building2, CalendarDays,
  Croissant, FerrisWheel, Hammer, Handshake, HeartPulse, House, Info,
  Landmark, Megaphone, Music, Newspaper, Paintbrush, PartyPopper, Pin,
  ReceiptText, School, ShieldCheck, Sparkles, TreePine, Truck,
} from "lucide-react";

const icons = {
  backpack: Backpack, bike: Bike, book: BookOpen, briefcase: BriefcaseBusiness,
  building: Building2, calendar: CalendarDays, croissant: Croissant, tree: TreePine,
  ferris: FerrisWheel, hammer: Hammer, handshake: Handshake, health: HeartPulse,
  house: House, info: Info, landmark: Landmark, megaphone: Megaphone,
  music: Music, newspaper: Newspaper, paint: Paintbrush, party: PartyPopper,
  pin: Pin, receipt: ReceiptText, school: School, shield: ShieldCheck,
  sparkles: Sparkles, truck: Truck,
};

export type IconName = keyof typeof icons;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Component = icons[name];
  return <Component aria-hidden strokeWidth={1.7} className={className ?? "size-7 shrink-0"} />;
}
