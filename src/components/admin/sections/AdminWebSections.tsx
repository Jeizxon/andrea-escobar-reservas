import { ArrowDown, ArrowUp, Plus, Save, Trash2, Upload } from 'lucide-react';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useSalonStore } from '@/context/SalonStoreContext';
import { compressImageFileToDataUrl } from '@/lib/salonHelpers';
import type {
  BentoSectionContent,
  FooterCtaContent,
  HeroSectionContent,
} from '@/types/salon';

type SectionTab = 'hero' | 'marquee' | 'bento' | 'cta';

export default function AdminWebSections() {
  const {
    state,
    updateHeroSection,
    updateMarqueeItems,
    updateBentoSection,
    updateFooterCtaSection,
    notify,
  } = useSalonStore();

  const [activeTab, setActiveTab] = useState<SectionTab>('hero');
  const [heroForm, setHeroForm] = useState<HeroSectionContent>(state.sections.hero);
  const [marqueeList, setMarqueeList] = useState<string[]>(state.sections.marquee);
  const [newMarqueePhrase, setNewMarqueePhrase] = useState('');
  const [bentoForm, setBentoForm] = useState<BentoSectionContent>(state.sections.bento);
  const [ctaForm, setCtaForm] = useState<FooterCtaContent>(state.sections.footerCta);

  useEffect(() => {
    setHeroForm(state.sections.hero);
    setMarqueeList(state.sections.marquee);
    setBentoForm(state.sections.bento);
    setCtaForm(state.sections.footerCta);
  }, [state.sections]);

  const handleSaveHero = (e: FormEvent) => {
    e.preventDefault();
    updateHeroSection(heroForm);
  };

  const handleHeroPosterUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFileToDataUrl(file, 1200);
      setHeroForm((prev) => ({ ...prev, videoPoster: dataUrl }));
      notify('Imagen de respaldo cargada');
    } catch {
      notify('No se pudo cargar la imagen', 'peach');
    }
  };

  const handleBentoImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFileToDataUrl(file, 1200);
      setBentoForm((prev) => ({ ...prev, image: dataUrl }));
      notify('Foto del salón actualizada en vista previa');
    } catch {
      notify('No se pudo cargar la imagen', 'peach');
    }
  };

  const handleAddMarqueePhrase = () => {
    if (!newMarqueePhrase.trim()) return;
    const next = [...marqueeList, newMarqueePhrase.trim()];
    setMarqueeList(next);
    setNewMarqueePhrase('');
  };

  const handleMoveMarquee = (index: number, dir: 'up' | 'down') => {
    const target = dir === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= marqueeList.length) return;
    const next = [...marqueeList];
    [next[index], next[target]] = [next[target], next[index]];
    setMarqueeList(next);
  };

  const handleSaveMarquee = (e: FormEvent) => {
    e.preventDefault();
    updateMarqueeItems(marqueeList);
  };

  const handleSaveBento = (e: FormEvent) => {
    e.preventDefault();
    updateBentoSection(bentoForm);
  };

  const handleSaveCta = (e: FormEvent) => {
    e.preventDefault();
    updateFooterCtaSection(ctaForm);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md sm:p-6">
        <p className="text-[10.5px] font-semibold tracking-[0.18em] text-[#7B9568] uppercase">
          Editor Visual de la Landing Page
        </p>
        <h1 className="mt-1 font-serif text-[32px] leading-tight font-normal italic text-[#262626]">
          Secciones Web
        </h1>
        <p className="mt-1 text-[13px] text-[#66635E]">
          Personaliza textos, video, frases del marquee, fotos y llamados a la acción en vivo.
        </p>
      </div>

      {/* Section Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-[20px] border border-[#EAE4DC] bg-white/80 p-2 backdrop-blur-md">
        {(
          [
            { id: 'hero', label: 'Hero Principal' },
            { id: 'marquee', label: 'Barra Marquee' },
            { id: 'bento', label: 'Bento Grid (Experiencia)' },
            { id: 'cta', label: 'Banner CTA Final' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
              activeTab === tab.id
                ? 'bg-[#7B9568] text-white'
                : 'text-[#66635E] hover:bg-[#FAF9F6] hover:text-[#262626]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 1. HERO PRINCIPAL */}
      {activeTab === 'hero' && (
        <form
          onSubmit={handleSaveHero}
          className="space-y-5 rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md sm:p-6"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                Etiqueta superior (Portada)
              </label>
              <input
                type="text"
                value={heroForm.eyebrow}
                onChange={(e) => setHeroForm({ ...heroForm, eyebrow: e.target.value })}
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                Texto del CTA / Pie de portada
              </label>
              <input
                type="text"
                value={heroForm.bottomCaption}
                onChange={(e) => setHeroForm({ ...heroForm, bottomCaption: e.target.value })}
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                Título principal (línea 1)
              </label>
              <input
                type="text"
                value={heroForm.headlineStart}
                onChange={(e) => setHeroForm({ ...heroForm, headlineStart: e.target.value })}
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                Título principal (línea destacada)
              </label>
              <input
                type="text"
                value={heroForm.headlineAccent}
                onChange={(e) => setHeroForm({ ...heroForm, headlineAccent: e.target.value })}
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
              Subtítulo de portada
            </label>
            <textarea
              rows={2}
              value={heroForm.subtitle}
              onChange={(e) => setHeroForm({ ...heroForm, subtitle: e.target.value })}
              className="w-full resize-none rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
            />
          </div>

          <div className="border-t border-[#EAE4DC] pt-4">
            <h2 className="font-serif text-[22px] font-normal italic text-[#262626]">
              Sección de Video Hero
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                  URL de YouTube / ID o ruta MP4
                </label>
                <input
                  type="text"
                  value={heroForm.videoUrl}
                  onChange={(e) => setHeroForm({ ...heroForm, videoUrl: e.target.value })}
                  placeholder="Hf6abfL1la4 o /videos/salon-hero.mp4"
                  className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13px] focus:border-[#7B9568] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                  Imagen de respaldo móvil (URL o archivo)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={heroForm.videoPoster}
                    onChange={(e) => setHeroForm({ ...heroForm, videoPoster: e.target.value })}
                    className="min-w-0 flex-1 rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[12.5px] focus:border-[#7B9568] focus:outline-none"
                  />
                  <label className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-[#7B9568]/35 bg-[#F2F6EE] px-3 py-2 text-[12px] font-semibold text-[#7B9568]">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Subir</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleHeroPosterUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                  Texto video línea 1
                </label>
                <input
                  type="text"
                  value={heroForm.videoLine1}
                  onChange={(e) => setHeroForm({ ...heroForm, videoLine1: e.target.value })}
                  className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[13px] focus:border-[#7B9568] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                  Texto video línea 2 (Nombre)
                </label>
                <input
                  type="text"
                  value={heroForm.videoLine2}
                  onChange={(e) => setHeroForm({ ...heroForm, videoLine2: e.target.value })}
                  className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[13px] focus:border-[#7B9568] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                  Texto video subtítulo
                </label>
                <input
                  type="text"
                  value={heroForm.videoLine3}
                  onChange={(e) => setHeroForm({ ...heroForm, videoLine3: e.target.value })}
                  className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[13px] focus:border-[#7B9568] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F3B09D] px-6 py-2.5 text-[13.5px] font-bold text-white shadow-[0_10px_22px_-12px_rgba(243,176,157,0.95)] hover:bg-[#E89B85]"
            >
              <Save className="h-4 w-4" />
              <span>Guardar Hero</span>
            </button>
          </div>
        </form>
      )}

      {/* 2. BARRA MARQUEE */}
      {activeTab === 'marquee' && (
        <form
          onSubmit={handleSaveMarquee}
          className="space-y-5 rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md sm:p-6"
        >
          {/* Live Preview */}
          <div className="overflow-hidden rounded-2xl bg-[#7B9568] px-4 py-3 text-white">
            <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-medium tracking-[0.2em] uppercase">
              {marqueeList.map((item, idx) => (
                <span key={idx} className="inline-flex items-center gap-4">
                  <span>{item}</span>
                  <span className="inline-block h-1.5 w-1.5 rotate-45 bg-[#F3B09D]" />
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            {marqueeList.map((phrase, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="text"
                  value={phrase}
                  onChange={(e) => {
                    const next = [...marqueeList];
                    next[idx] = e.target.value;
                    setMarqueeList(next);
                  }}
                  className="flex-1 rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
                />
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => handleMoveMarquee(idx, 'up')}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] disabled:opacity-30"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={idx === marqueeList.length - 1}
                  onClick={() => handleMoveMarquee(idx, 'down')}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] disabled:opacity-30"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={marqueeList.length <= 1}
                  onClick={() => setMarqueeList(marqueeList.filter((_, i) => i !== idx))}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] hover:border-red-300 hover:bg-red-50 hover:text-red-600 disabled:opacity-30"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={newMarqueePhrase}
              onChange={(e) => setNewMarqueePhrase(e.target.value)}
              placeholder="Agregar nueva frase al marquee..."
              className="flex-1 rounded-xl border border-[#EAE4DC] bg-[#FAF9F6] px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddMarqueePhrase}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#7B9568]/35 bg-[#F2F6EE] px-4 py-2.5 text-[13px] font-semibold text-[#7B9568] hover:bg-[#7B9568] hover:text-white"
            >
              <Plus className="h-4 w-4" />
              <span>Agregar frase</span>
            </button>
          </div>

          <div className="flex justify-end border-t border-[#EAE4DC] pt-4">
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F3B09D] px-6 py-2.5 text-[13.5px] font-bold text-white hover:bg-[#E89B85]"
            >
              <Save className="h-4 w-4" />
              <span>Guardar Marquee</span>
            </button>
          </div>
        </form>
      )}

      {/* 3. BENTO GRID (EXPERIENCIA) */}
      {activeTab === 'bento' && (
        <form
          onSubmit={handleSaveBento}
          className="space-y-5 rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md sm:p-6"
        >
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#EAE4DC] bg-[#F3F1EC]">
                <img
                  src={bentoForm.image}
                  alt="Foto del salón"
                  className="h-full w-full object-cover"
                />
              </div>
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#7B9568]/50 bg-[#F2F6EE]/70 px-4 py-2.5 text-[12.5px] font-semibold text-[#7B9568]">
                <Upload className="h-4 w-4" />
                <span>Reemplazar foto principal del salón</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleBentoImageUpload}
                  className="hidden"
                />
              </label>
              <input
                type="text"
                value={bentoForm.image}
                onChange={(e) => setBentoForm({ ...bentoForm, image: e.target.value })}
                placeholder="URL de la foto"
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[12px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>

            <div className="space-y-3.5 lg:col-span-7">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                    Título (parte inicial)
                  </label>
                  <input
                    type="text"
                    value={bentoForm.titleStart}
                    onChange={(e) => setBentoForm({ ...bentoForm, titleStart: e.target.value })}
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[13px] focus:border-[#7B9568] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                    Título (parte verde)
                  </label>
                  <input
                    type="text"
                    value={bentoForm.titleAccent}
                    onChange={(e) => setBentoForm({ ...bentoForm, titleAccent: e.target.value })}
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[13px] focus:border-[#7B9568] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                  Descripción de la sección
                </label>
                <textarea
                  rows={2}
                  value={bentoForm.subtitle}
                  onChange={(e) => setBentoForm({ ...bentoForm, subtitle: e.target.value })}
                  className="w-full resize-none rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[13px] focus:border-[#7B9568] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                    Tarjeta sobre foto (título)
                  </label>
                  <input
                    type="text"
                    value={bentoForm.imageCardTitle}
                    onChange={(e) => setBentoForm({ ...bentoForm, imageCardTitle: e.target.value })}
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[13px] focus:border-[#7B9568] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                    Título Diagnóstico
                  </label>
                  <input
                    type="text"
                    value={bentoForm.diagnosisTitle}
                    onChange={(e) => setBentoForm({ ...bentoForm, diagnosisTitle: e.target.value })}
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[13px] focus:border-[#7B9568] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                  Pasos del Diagnóstico (I, II, III)
                </label>
                <div className="space-y-2">
                  {bentoForm.steps.map((step, idx) => (
                    <div key={step.id} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                      <input
                        type="text"
                        value={step.title}
                        onChange={(e) => {
                          const steps = [...bentoForm.steps];
                          steps[idx] = { ...steps[idx], title: e.target.value };
                          setBentoForm({ ...bentoForm, steps });
                        }}
                        className="rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[12.5px] font-semibold sm:col-span-4"
                      />
                      <input
                        type="text"
                        value={step.desc}
                        onChange={(e) => {
                          const steps = [...bentoForm.steps];
                          steps[idx] = { ...steps[idx], desc: e.target.value };
                          setBentoForm({ ...bentoForm, steps });
                        }}
                        className="rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[12.5px] sm:col-span-8"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end border-t border-[#EAE4DC] pt-4">
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F3B09D] px-6 py-2.5 text-[13.5px] font-bold text-white hover:bg-[#E89B85]"
            >
              <Save className="h-4 w-4" />
              <span>Guardar Experiencia</span>
            </button>
          </div>
        </form>
      )}

      {/* 4. BANNER CTA FINAL */}
      {activeTab === 'cta' && (
        <form
          onSubmit={handleSaveCta}
          className="space-y-5 rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md sm:p-6"
        >
          {/* Live Mini Preview */}
          <div className="rounded-[22px] bg-[#7B9568] p-6 text-center text-white">
            <span className="inline-block rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase">
              {ctaForm.badge}
            </span>
            <p className="mt-3 font-serif text-[28px] italic">
              {ctaForm.titleStart}{' '}
              <span className="text-[#F3B09D]">{ctaForm.titleAccent}</span>
            </p>
            <p className="mx-auto mt-1.5 max-w-lg text-[12.5px] text-white/85">
              {ctaForm.subtitle}
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <span className="rounded-full bg-[#F3B09D] px-4 py-1.5 text-[12px] font-bold text-white">
                {ctaForm.primaryCtaText}
              </span>
              <span className="rounded-full border border-white/35 bg-white/10 px-4 py-1.5 text-[12px] font-semibold text-white">
                {ctaForm.secondaryCtaText}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                Etiqueta superior
              </label>
              <input
                type="text"
                value={ctaForm.badge}
                onChange={(e) => setCtaForm({ ...ctaForm, badge: e.target.value })}
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                Título (parte blanca)
              </label>
              <input
                type="text"
                value={ctaForm.titleStart}
                onChange={(e) => setCtaForm({ ...ctaForm, titleStart: e.target.value })}
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                Título (parte melocotón)
              </label>
              <input
                type="text"
                value={ctaForm.titleAccent}
                onChange={(e) => setCtaForm({ ...ctaForm, titleAccent: e.target.value })}
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
              Subtítulo
            </label>
            <textarea
              rows={2}
              value={ctaForm.subtitle}
              onChange={(e) => setCtaForm({ ...ctaForm, subtitle: e.target.value })}
              className="w-full resize-none rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13px] focus:border-[#7B9568] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                Texto botón principal (#F3B09D)
              </label>
              <input
                type="text"
                value={ctaForm.primaryCtaText}
                onChange={(e) => setCtaForm({ ...ctaForm, primaryCtaText: e.target.value })}
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                Texto botón secundario (WhatsApp)
              </label>
              <input
                type="text"
                value={ctaForm.secondaryCtaText}
                onChange={(e) => setCtaForm({ ...ctaForm, secondaryCtaText: e.target.value })}
                className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13px] focus:border-[#7B9568] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end border-t border-[#EAE4DC] pt-4">
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F3B09D] px-6 py-2.5 text-[13.5px] font-bold text-white hover:bg-[#E89B85]"
            >
              <Save className="h-4 w-4" />
              <span>Guardar Banner CTA</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
