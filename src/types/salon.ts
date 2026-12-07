export type ServiceAreaId = 'unas' | 'cabello' | 'depilacion' | 'maquillaje';

export interface ServiceItem {
  id: string;
  areaId: ServiceAreaId;
  name: string;
  description: string;
  duration: string;
  priceRange: string;
  badge?: string;
  active: boolean;
}

export interface SpecialtyGroup {
  id: string;
  title: string;
  subtitle: string;
  services: ServiceItem[];
}

export interface ServiceArea {
  id: ServiceAreaId;
  label: string;
  tagline: string;
  countLabel: string;
  groups: SpecialtyGroup[];
}

export interface PackageHighlight {
  id: string;
  name: string;
  details: string;
  priceRange?: string;
  active: boolean;
}

export interface PortfolioItem {
  id: string;
  title: string;
  serviceName: string;
  areaId: ServiceAreaId;
  categoryLabel: string;
  duration: string;
  priceRange: string;
  image: string;
  aspect: 'portrait' | 'square';
  active: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  serviceLabel: string;
  areaLabel: string;
  visitNote: string;
  rating: number;
  published: boolean;
}

export interface BookingContext {
  mode: 'single' | 'package';
  areaId?: ServiceAreaId;
  serviceName?: string;
  priceRange?: string;
  duration?: string;
  lookImage?: string;
}

export type AppointmentStatus = 'pendiente' | 'confirmada' | 'completada' | 'cancelada';

export interface Appointment {
  id: string;
  code: string;
  clientName: string;
  clientPhone: string;
  areaId: ServiceAreaId;
  serviceName: string;
  dateISO: string; // YYYY-MM-DD
  time: string; // e.g. "11:00 AM"
  duration?: string;
  priceRange?: string;
  notes?: string;
  status: AppointmentStatus;
  source: 'web' | 'manual';
  createdAt: string;
}

export interface BlockedSlot {
  id: string;
  dateISO: string; // YYYY-MM-DD
  time: string; // 'ALL_DAY' or specific time like '11:00 AM'
  reason: string;
}

export interface DiagnosisStepItem {
  id: string;
  step: string;
  title: string;
  desc: string;
}

export interface HeroSectionContent {
  eyebrow: string;
  headlineStart: string;
  headlineAccent: string;
  subtitle: string;
  bottomCaption: string;
  videoUrl: string;
  videoPoster: string;
  videoLine1: string;
  videoLine2: string;
  videoLine3: string;
  ctaText: string;
}

export interface BentoSectionContent {
  badge: string;
  titleStart: string;
  titleAccent: string;
  subtitle: string;
  image: string;
  imageTag: string;
  imageCardTitle: string;
  imageCardText: string;
  ratingScore: string;
  ratingCount: string;
  diagnosisBadge: string;
  diagnosisTitle: string;
  diagnosisSubtitle: string;
  diagnosisCta: string;
  diagnosisNote: string;
  steps: DiagnosisStepItem[];
}

export interface FooterCtaContent {
  badge: string;
  titleStart: string;
  titleAccent: string;
  subtitle: string;
  primaryCtaText: string;
  secondaryCtaText: string;
}

export interface WebSectionsConfig {
  hero: HeroSectionContent;
  marquee: string[];
  bento: BentoSectionContent;
  footerCta: FooterCtaContent;
}

export type DayOfWeekKey =
  | 'lunes'
  | 'martes'
  | 'miercoles'
  | 'jueves'
  | 'viernes'
  | 'sabado'
  | 'domingo';

export interface DaySchedule {
  dayKey: DayOfWeekKey;
  label: string;
  shortLabel: string;
  open: boolean;
  openTime: string; // HH:mm
  closeTime: string; // HH:mm
}

export interface BusinessSettings {
  fullName: string;
  brandName: string;
  brandTagline: string;
  whatsappDisplay: string;
  whatsappNumber: string; // digits with country code, e.g. 573243738872
  whatsappDefaultMessage: string;
  instagramHandle: string;
  instagramUrl: string;
  otherSocialLabel: string;
  otherSocialUrl: string;
  address: string;
  mapsUrl: string;
  weeklySchedule: DaySchedule[];
}

export interface SalonState {
  version: number;
  serviceAreas: ServiceArea[];
  packages: PackageHighlight[];
  portfolio: PortfolioItem[];
  testimonials: TestimonialItem[];
  sections: WebSectionsConfig;
  settings: BusinessSettings;
  appointments: Appointment[];
  blockedSlots: BlockedSlot[];
}

export type AdminSectionId =
  | 'inicio'
  | 'agenda'
  | 'catalogo'
  | 'galeria'
  | 'secciones'
  | 'testimonios'
  | 'configuracion';

export interface AdminToast {
  id: string;
  message: string;
  tone?: 'sage' | 'peach';
}
