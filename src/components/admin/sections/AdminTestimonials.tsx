import { Edit3, Plus, Quote, Star, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useState, type FormEvent } from 'react';
import { useSalonStore } from '@/context/SalonStoreContext';
import type { TestimonialItem } from '@/types/salon';

export default function AdminTestimonials() {
  const { state, addTestimonial, updateTestimonial, deleteTestimonial } = useSalonStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<TestimonialItem | null>(null);

  const [clientName, setClientName] = useState('');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [serviceLabel, setServiceLabel] = useState('');
  const [areaLabel, setAreaLabel] = useState('Cabello · Uñas');
  const [visitNote, setVisitNote] = useState('Reserva verificada');
  const [published, setPublished] = useState(true);

  const openNew = () => {
    setEditing(null);
    setClientName('');
    setRating(5);
    setQuote('');
    setServiceLabel('');
    setAreaLabel('Uñas');
    setVisitNote('Reserva verificada');
    setPublished(true);
    setModalOpen(true);
  };

  const openEdit = (item: TestimonialItem) => {
    setEditing(item);
    setClientName(item.clientName);
    setRating(item.rating);
    setQuote(item.quote);
    setServiceLabel(item.serviceLabel);
    setAreaLabel(item.areaLabel);
    setVisitNote(item.visitNote);
    setPublished(item.published);
    setModalOpen(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !quote.trim()) return;
    const payload = {
      clientName: clientName.trim(),
      rating,
      quote: quote.trim(),
      serviceLabel: serviceLabel.trim() || 'Servicio integral',
      areaLabel: areaLabel.trim() || 'Salón',
      visitNote: visitNote.trim() || 'Reserva verificada',
      published,
    };
    if (editing) {
      updateTestimonial(editing.id, payload);
    } else {
      addTestimonial(payload);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md sm:flex-row sm:items-center sm:p-6">
        <div>
          <p className="text-[10.5px] font-semibold tracking-[0.18em] text-[#7B9568] uppercase">
            Reseñas de Clientas
          </p>
          <h1 className="mt-1 font-serif text-[32px] leading-tight font-normal italic text-[#262626]">
            Testimonios
          </h1>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full bg-[#F3B09D] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_10px_22px_-12px_rgba(243,176,157,0.95)] hover:bg-[#E89B85]"
        >
          <Plus className="h-4 w-4" strokeWidth={2.3} />
          <span>Nuevo testimonio</span>
        </button>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {state.testimonials.map((item) => (
          <article
            key={item.id}
            className={`flex flex-col justify-between rounded-[20px] border p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md ${
              item.published
                ? 'border-[#EAE4DC] bg-white/85'
                : 'border-dashed border-[#EAE4DC] bg-[#FAF9F6]/80 opacity-75'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-0.5 text-[#F3B09D]">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={`h-4 w-4 ${n <= item.rating ? 'fill-[#F3B09D]' : 'text-[#EAE4DC]'}`}
                    />
                  ))}
                </div>

                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
                    item.published
                      ? 'bg-[#F2F6EE] text-[#7B9568]'
                      : 'bg-neutral-200 text-neutral-600'
                  }`}
                >
                  {item.published ? 'Publicado' : 'Borrador'}
                </span>
              </div>

              <div className="mt-3 flex items-start gap-2">
                <Quote className="mt-1 h-4 w-4 shrink-0 text-[#F3B09D]" />
                <p className="font-serif text-[19px] leading-relaxed text-[#262626]">
                  “{item.quote}”
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-[#EAE4DC] pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[13.5px] font-semibold text-[#262626]">{item.clientName}</p>
                  <p className="text-[12px] text-[#66635E]">
                    {item.serviceLabel} · <span className="text-[#7B9568]">{item.areaLabel}</span>
                  </p>
                </div>

                {/* Published Switch */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={item.published}
                  aria-label={`Publicar u ocultar reseña de ${item.clientName}`}
                  onClick={() => updateTestimonial(item.id, { published: !item.published })}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                    item.published ? 'bg-[#7B9568]' : 'bg-[#D6D1C8]'
                  }`}
                >
                  <span
                    className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform ${
                      item.published ? 'translate-x-5.5' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="mt-3 flex items-center justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#EAE4DC] bg-white px-3 py-1 text-[11.5px] font-medium text-[#262626] hover:border-[#7B9568]"
                >
                  <Edit3 className="h-3 w-3" />
                  <span>Editar</span>
                </button>
                <button
                  type="button"
                  onClick={() => deleteTestimonial(item.id)}
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Create / Edit Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-[#262626]/45 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="relative z-10 w-full max-w-lg rounded-[24px] border border-[#EAE4DC] bg-[#FAF9F6] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#EAE4DC] pb-3">
                <h2 className="font-serif text-[26px] font-normal italic text-[#262626]">
                  {editing ? 'Editar Testimonio' : 'Nuevo Testimonio'}
                </h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                      Nombre de la clienta *
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Ej. Natalia Ruiz"
                      className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                      Calificación (1 a 5 estrellas)
                    </label>
                    <div className="flex h-[42px] items-center gap-1.5 rounded-xl border border-[#EAE4DC] bg-white px-3">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setRating(n)}
                          aria-label={`${n} estrellas`}
                          className="cursor-pointer p-0.5"
                        >
                          <Star
                            className={`h-5 w-5 ${
                              n <= rating ? 'fill-[#F3B09D] text-[#F3B09D]' : 'text-[#EAE4DC]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                    Comentario *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder="Escribe el testimonio real de la clienta..."
                    className="w-full resize-none rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                      Servicio realizado
                    </label>
                    <input
                      type="text"
                      value={serviceLabel}
                      onChange={(e) => setServiceLabel(e.target.value)}
                      placeholder="Ej. Balayage & Semipermanente"
                      className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[13px] focus:border-[#7B9568] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                      Etiqueta de área
                    </label>
                    <input
                      type="text"
                      value={areaLabel}
                      onChange={(e) => setAreaLabel(e.target.value)}
                      placeholder="Ej. Cabello · Uñas"
                      className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[13px] focus:border-[#7B9568] focus:outline-none"
                    />
                  </div>
                </div>

                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#EAE4DC] bg-white px-4 py-2.5">
                  <span className="text-[13px] font-medium text-[#262626]">
                    Publicar inmediatamente en la web
                  </span>
                  <input
                    type="checkbox"
                    checked={published}
                    onChange={(e) => setPublished(e.target.checked)}
                    className="h-4 w-4 accent-[#7B9568]"
                  />
                </label>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="cursor-pointer rounded-full border border-[#EAE4DC] bg-white px-4 py-2 text-[13px] text-[#66635E]"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-[#F3B09D] px-6 py-2 text-[13px] font-bold text-white hover:bg-[#E89B85]"
                  >
                    Guardar testimonio
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
