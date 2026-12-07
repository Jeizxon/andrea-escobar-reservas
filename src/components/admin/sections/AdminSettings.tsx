import { Clock, MapPin, MessageCircle, RotateCcw, Save } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useSalonStore } from '@/context/SalonStoreContext';
import { sanitizePhoneForWhatsApp } from '@/lib/salonHelpers';
import type { BusinessSettings } from '@/types/salon';

export default function AdminSettings() {
  const { state, updateSettings, resetDemoData } = useSalonStore();
  const [form, setForm] = useState<BusinessSettings>(state.settings);

  useEffect(() => {
    setForm(state.settings);
  }, [state.settings]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedNumber = sanitizePhoneForWhatsApp(form.whatsappDisplay || form.whatsappNumber);
    updateSettings({
      ...form,
      whatsappNumber: cleanedNumber || form.whatsappNumber,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md sm:flex-row sm:items-center sm:p-6">
        <div>
          <p className="text-[10.5px] font-semibold tracking-[0.18em] text-[#7B9568] uppercase">
            Footer, Contacto y Disponibilidad
          </p>
          <h1 className="mt-1 font-serif text-[32px] leading-tight font-normal italic text-[#262626]">
            Configuración y Horarios
          </h1>
        </div>

        <button
          type="submit"
          className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-[#F3B09D] px-6 py-2.5 text-[13.5px] font-bold text-white shadow-[0_10px_22px_-12px_rgba(243,176,157,0.95)] hover:bg-[#E89B85]"
        >
          <Save className="h-4 w-4" />
          <span>Guardar configuración</span>
        </button>
      </div>

      {/* Business Info & Socials */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <section className="space-y-4 rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md sm:p-6 xl:col-span-6">
          <div className="flex items-center gap-2 border-b border-[#EAE4DC] pb-3">
            <MessageCircle className="h-4.5 w-4.5 text-[#7B9568]" />
            <h2 className="font-serif text-[23px] font-normal italic text-[#262626]">
              Marca, WhatsApp y Redes
            </h2>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
              Nombre completo del salón
            </label>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                Nombre marca (mayúsculas)
              </label>
              <input
                type="text"
                value={form.brandName}
                onChange={(e) => setForm({ ...form, brandName: e.target.value })}
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                Lema / Tagline
              </label>
              <input
                type="text"
                value={form.brandTagline}
                onChange={(e) => setForm({ ...form, brandTagline: e.target.value })}
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                WhatsApp / Teléfono visible
              </label>
              <input
                type="text"
                value={form.whatsappDisplay}
                onChange={(e) => setForm({ ...form, whatsappDisplay: e.target.value })}
                placeholder="324 373 8872"
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                Número con código país (wa.me)
              </label>
              <input
                type="text"
                value={form.whatsappNumber}
                onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                placeholder="573243738872"
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
              Mensaje predeterminado de WhatsApp
            </label>
            <textarea
              rows={2}
              value={form.whatsappDefaultMessage}
              onChange={(e) => setForm({ ...form, whatsappDefaultMessage: e.target.value })}
              className="w-full resize-none rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13px] focus:border-[#7B9568] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                Instagram (usuario)
              </label>
              <input
                type="text"
                value={form.instagramHandle}
                onChange={(e) => setForm({ ...form, instagramHandle: e.target.value })}
                placeholder="@andreaescobarsalon"
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                URL de Instagram
              </label>
              <input
                type="url"
                value={form.instagramUrl}
                onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                Otra red (ej. TikTok / Facebook)
              </label>
              <input
                type="text"
                value={form.otherSocialLabel}
                onChange={(e) => setForm({ ...form, otherSocialLabel: e.target.value })}
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                Enlace de otra red (opcional)
              </label>
              <input
                type="url"
                value={form.otherSocialUrl}
                onChange={(e) => setForm({ ...form, otherSocialUrl: e.target.value })}
                placeholder="https://tiktok.com/@..."
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>
          </div>

          <div className="border-t border-[#EAE4DC] pt-4">
            <div className="mb-3 flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#7B9568]" />
              <span className="text-[12px] font-semibold tracking-[0.1em] text-[#262626] uppercase">
                Ubicación física
              </span>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Dirección del estudio boutique"
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13px] focus:border-[#7B9568] focus:outline-none"
              />
              <input
                type="url"
                value={form.mapsUrl}
                onChange={(e) => setForm({ ...form, mapsUrl: e.target.value })}
                placeholder="Enlace de Google Maps"
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Weekly Schedule */}
        <section className="space-y-4 rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md sm:p-6 xl:col-span-6">
          <div className="flex items-center gap-2 border-b border-[#EAE4DC] pb-3">
            <Clock className="h-4.5 w-4.5 text-[#7B9568]" />
            <div>
              <h2 className="font-serif text-[23px] font-normal italic text-[#262626]">
                Horarios de Atención
              </h2>
              <p className="text-[12px] text-[#66635E]">
                Define los días abiertos, apertura y cierre (sincronizado con el Footer y el
                reservador público).
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            {form.weeklySchedule.map((day, idx) => (
              <div
                key={day.dayKey}
                className={`flex flex-col justify-between gap-3 rounded-2xl border px-4 py-3 sm:flex-row sm:items-center ${
                  day.open
                    ? 'border-[#EAE4DC] bg-white'
                    : 'border-dashed border-[#EAE4DC] bg-[#FAF9F6] opacity-75'
                }`}
              >
                <div className="flex items-center justify-between gap-3 sm:w-40">
                  <span className="text-[13.5px] font-semibold text-[#262626]">{day.label}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={day.open}
                    aria-label={`${day.label} abierto o cerrado`}
                    onClick={() => {
                      const next = [...form.weeklySchedule];
                      next[idx] = { ...next[idx], open: !next[idx].open };
                      setForm({ ...form, weeklySchedule: next });
                    }}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                      day.open ? 'bg-[#7B9568]' : 'bg-[#D6D1C8]'
                    }`}
                  >
                    <span
                      className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform ${
                        day.open ? 'translate-x-5.5' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {day.open ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="time"
                      value={day.openTime}
                      onChange={(e) => {
                        const next = [...form.weeklySchedule];
                        next[idx] = { ...next[idx], openTime: e.target.value };
                        setForm({ ...form, weeklySchedule: next });
                      }}
                      className="rounded-xl border border-[#EAE4DC] bg-[#FAF9F6] px-2.5 py-1.5 text-[12.5px] font-medium text-[#262626] focus:border-[#7B9568] focus:bg-white focus:outline-none"
                    />
                    <span className="text-[12px] text-[#66635E]">a</span>
                    <input
                      type="time"
                      value={day.closeTime}
                      onChange={(e) => {
                        const next = [...form.weeklySchedule];
                        next[idx] = { ...next[idx], closeTime: e.target.value };
                        setForm({ ...form, weeklySchedule: next });
                      }}
                      className="rounded-xl border border-[#EAE4DC] bg-[#FAF9F6] px-2.5 py-1.5 text-[12.5px] font-medium text-[#262626] focus:border-[#7B9568] focus:bg-white focus:outline-none"
                    />
                  </div>
                ) : (
                  <span className="text-[12.5px] font-medium text-[#8A8680]">Cerrado</span>
                )}
              </div>
            ))}
          </div>

          {/* Reset Demo Data helper */}
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#EAE4DC] bg-[#FAF9F6] p-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-[12.5px] font-semibold text-[#262626]">Restaurar datos iniciales</p>
              <p className="text-[11.5px] text-[#66635E]">
                Vuelve a cargar el catálogo, textos y citas de demostración originales.
              </p>
            </div>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex w-fit shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#EAE4DC] bg-white px-4 py-2 text-[12px] font-semibold text-[#66635E] hover:border-[#F3B09D] hover:text-[#262626]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restaurar</span>
            </button>
          </div>
        </section>
      </div>
    </form>
  );
}
