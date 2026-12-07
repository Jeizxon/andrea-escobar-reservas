import type {
  Appointment,
  BlockedSlot,
  BusinessSettings,
  DayOfWeekKey,
  DaySchedule,
  ServiceAreaId,
} from '@/types/salon';

export const DEFAULT_TIME_SLOTS = [
  '09:30 AM',
  '11:00 AM',
  '01:30 PM',
  '03:00 PM',
  '04:30 PM',
  '06:00 PM',
] as const;

export const AREA_LABELS: Record<ServiceAreaId, string> = {
  unas: 'Uñas',
  cabello: 'Cabello',
  depilacion: 'Depilación',
  maquillaje: 'Maquillaje',
};

const DAY_KEYS_BY_JS_DAY: DayOfWeekKey[] = [
  'domingo',
  'lunes',
  'martes',
  'miercoles',
  'jueves',
  'viernes',
  'sabado',
];

const SHORT_DAY_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const FULL_DAY_ES = [
  'Domingo',
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
];
const SHORT_MONTH_ES = [
  'Ene',
  'Feb',
  'Mar',
  'Abr',
  'May',
  'Jun',
  'Jul',
  'Ago',
  'Sep',
  'Oct',
  'Nov',
  'Dic',
];
const FULL_MONTH_ES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

export function toLocalDateISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayISO(): string {
  return toLocalDateISO(new Date());
}

export function parseLocalDateISO(dateISO: string): Date {
  const [y, m, d] = dateISO.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0);
}

export function addDaysISO(dateISO: string, days: number): string {
  const date = parseLocalDateISO(dateISO);
  date.setDate(date.getDate() + days);
  return toLocalDateISO(date);
}

export function getDayOfWeekKey(dateISO: string): DayOfWeekKey {
  const date = parseLocalDateISO(dateISO);
  return DAY_KEYS_BY_JS_DAY[date.getDay()];
}

export function formatLongDateSpanish(dateISO: string): string {
  const date = parseLocalDateISO(dateISO);
  const dayName = FULL_DAY_ES[date.getDay()];
  const monthName = FULL_MONTH_ES[date.getMonth()];
  return `${dayName}, ${date.getDate()} de ${monthName} de ${date.getFullYear()}`;
}

export function formatShortDateChip(dateISO: string): {
  dateISO: string;
  label: string;
  date: string;
  month: string;
} {
  const date = parseLocalDateISO(dateISO);
  return {
    dateISO,
    label: SHORT_DAY_ES[date.getDay()],
    date: String(date.getDate()),
    month: SHORT_MONTH_ES[date.getMonth()],
  };
}

export function timeSlotToMinutes(timeLabel: string): number {
  const match = timeLabel.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!match) return 0;
  let hours = parseInt(match[1], 10);
  const mins = parseInt(match[2], 10);
  const period = match[3]?.toUpperCase();
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + mins;
}

export function hhmmToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

export function format24hTo12h(hhmm: string): string {
  const [rawH, rawM] = hhmm.split(':').map(Number);
  const h = Number.isFinite(rawH) ? rawH : 9;
  const m = Number.isFinite(rawM) ? rawM : 0;
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

export function isDayOpenBySchedule(dateISO: string, schedule: DaySchedule[]): boolean {
  const key = getDayOfWeekKey(dateISO);
  const found = schedule.find((d) => d.dayKey === key);
  return found ? found.open : true;
}

export function isSlotBlocked(
  dateISO: string,
  time: string,
  blockedSlots: BlockedSlot[],
  schedule?: DaySchedule[],
): boolean {
  if (schedule) {
    const key = getDayOfWeekKey(dateISO);
    const dayRule = schedule.find((d) => d.dayKey === key);
    if (dayRule) {
      if (!dayRule.open) return true;
      const slotMins = timeSlotToMinutes(time);
      const openMins = hhmmToMinutes(dayRule.openTime);
      const closeMins = hhmmToMinutes(dayRule.closeTime);
      if (slotMins < openMins || slotMins > closeMins) return true;
    }
  }

  return blockedSlots.some(
    (b) => b.dateISO === dateISO && (b.time === 'ALL_DAY' || b.time === time),
  );
}

export function getUpcomingBookableDays(
  schedule: DaySchedule[],
  blockedSlots: BlockedSlot[],
  count = 5,
): { id: string; dateISO: string; label: string; date: string; month: string }[] {
  const today = getTodayISO();
  const result: { id: string; dateISO: string; label: string; date: string; month: string }[] = [];

  for (let offset = 0; offset < 21 && result.length < count; offset++) {
    const iso = addDaysISO(today, offset);
    const fullDayBlocked = blockedSlots.some((b) => b.dateISO === iso && b.time === 'ALL_DAY');
    if (!fullDayBlocked && isDayOpenBySchedule(iso, schedule)) {
      const chip = formatShortDateChip(iso);
      result.push({ id: iso, ...chip });
    }
  }

  // Fallback if all days were closed/blocked so UI stays usable
  if (result.length === 0) {
    for (let offset = 0; offset < count; offset++) {
      const iso = addDaysISO(today, offset);
      const chip = formatShortDateChip(iso);
      result.push({ id: iso, ...chip });
    }
  }

  return result;
}

export function sanitizePhoneForWhatsApp(rawPhone: string, defaultCountryCode = '57'): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith(defaultCountryCode) && digits.length >= 11) return digits;
  if (digits.length === 10) return `${defaultCountryCode}${digits}`;
  return digits;
}

export function buildSalonWhatsAppUrl(settings: BusinessSettings, customMessage?: string): string {
  const digits = sanitizePhoneForWhatsApp(settings.whatsappNumber || settings.whatsappDisplay);
  const text = customMessage ?? settings.whatsappDefaultMessage;
  if (!text?.trim()) return `https://wa.me/${digits}`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text.trim())}`;
}

export function buildAppointmentReminderUrl(
  appointment: Appointment,
  settings: BusinessSettings,
): string {
  const clientDigits = sanitizePhoneForWhatsApp(appointment.clientPhone);
  const targetDigits = clientDigits || sanitizePhoneForWhatsApp(settings.whatsappNumber);
  const chip = formatShortDateChip(appointment.dateISO);
  const msg = `Hola ${appointment.clientName}, te escribimos de ${settings.fullName} para confirmar y recordarte tu cita de ${appointment.serviceName} el ${chip.label} ${chip.date} ${chip.month} a las ${appointment.time}. ¡Te esperamos!`;
  return `https://wa.me/${targetDigits}?text=${encodeURIComponent(msg)}`;
}

export function formatScheduleSummary(weeklySchedule: DaySchedule[]): string {
  const openDays = weeklySchedule.filter((d) => d.open);
  if (openDays.length === 0) return 'Atención únicamente con cita previa';
  const first = openDays[0];
  const last = openDays[openDays.length - 1];
  const dayRange =
    openDays.length === 1 ? first.label : `${first.shortLabel} a ${last.shortLabel}`;
  return `${dayRange} · ${format24hTo12h(first.openTime)} – ${format24hTo12h(first.closeTime)} (Atención con cita previa)`;
}

export function extractYouTubeVideoId(urlOrId: string): string | null {
  const trimmed = urlOrId.trim();
  if (!trimmed) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) return watchMatch[1];
  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortMatch) return shortMatch[1];
  const embedMatch = trimmed.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/);
  if (embedMatch) return embedMatch[1];
  return null;
}

export function compressImageFileToDataUrl(file: File, maxDimension = 1080): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer la imagen seleccionada.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Archivo de imagen inválido.'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function isDateInCurrentWeek(dateISO: string, referenceISO = getTodayISO()): boolean {
  const ref = parseLocalDateISO(referenceISO);
  const target = parseLocalDateISO(dateISO);
  const day = ref.getDay(); // 0=Sun..6=Sat
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(ref);
  monday.setDate(ref.getDate() + diffToMonday);
  monday.setHours(0, 0, 0, 0);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  sunday.setHours(23, 59, 59, 999);
  return target >= monday && target <= sunday;
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}
