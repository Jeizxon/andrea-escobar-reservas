import { Edit3, Eye, EyeOff, Plus, Trash2, Upload, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import { useSalonStore } from '@/context/SalonStoreContext';
import { compressImageFileToDataUrl } from '@/lib/salonHelpers';
import type { PortfolioItem, ServiceAreaId } from '@/types/salon';

type FilterCat = 'todas' | ServiceAreaId;

const FILTERS: { id: FilterCat; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'unas', label: 'Uñas' },
  { id: 'cabello', label: 'Cabello' },
  { id: 'depilacion', label: 'Depilación' },
  { id: 'maquillaje', label: 'Maquillaje' },
];

export default function AdminGallery() {
  const { state, addPortfolioItem, updatePortfolioItem, deletePortfolioItem, notify } =
    useSalonStore();
  const [filter, setFilter] = useState<FilterCat>('todas');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);

  const [title, setTitle] = useState('');
  const [areaId, setAreaId] = useState<ServiceAreaId>('unas');
  const [serviceName, setServiceName] = useState('');
  const [duration, setDuration] = useState('60 min');
  const [priceRange, setPriceRange] = useState('$55 – $75');
  const [image, setImage] = useState('/images/portfolio-nails-1.png');
  const [aspect, setAspect] = useState<'portrait' | 'square'>('portrait');
  const [active, setActive] = useState(true);
  const [uploading, setUploading] = useState(false);

  const allServicesForArea = useMemo(() => {
    const area = state.serviceAreas.find((a) => a.id === areaId);
    return area ? area.groups.flatMap((g) => g.services) : [];
  }, [state.serviceAreas, areaId]);

  const filteredItems = useMemo(() => {
    if (filter === 'todas') return state.portfolio;
    return state.portfolio.filter((item) => item.areaId === filter);
  }, [state.portfolio, filter]);

  const openNewModal = () => {
    setEditingItem(null);
    setTitle('');
    setAreaId('unas');
    setServiceName(state.serviceAreas[0]?.groups[0]?.services[0]?.name ?? 'Esmaltado Semipermanente');
    setDuration('60 min');
    setPriceRange('$45 – $65');
    setImage('/images/portfolio-nails-1.png');
    setAspect('portrait');
    setActive(true);
    setModalOpen(true);
  };

  const openEditModal = (item: PortfolioItem) => {
    setEditingItem(item);
    setTitle(item.title);
    setAreaId(item.areaId);
    setServiceName(item.serviceName);
    setDuration(item.duration);
    setPriceRange(item.priceRange);
    setImage(item.image);
    setAspect(item.aspect);
    setActive(item.active);
    setModalOpen(true);
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const dataUrl = await compressImageFileToDataUrl(file, 1000);
      setImage(dataUrl);
      notify('Imagen cargada en vista previa');
    } catch {
      notify('No se pudo procesar la imagen seleccionada', 'peach');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !image.trim()) return;
    const payload = {
      title: title.trim(),
      areaId,
      serviceName: serviceName.trim() || 'Servicio del salón',
      duration: duration.trim() || '60 min',
      priceRange: priceRange.trim() || 'Consultar',
      image: image.trim(),
      aspect,
      active,
    };

    if (editingItem) {
      updatePortfolioItem(editingItem.id, payload);
    } else {
      addPortfolioItem(payload);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md sm:flex-row sm:items-center sm:p-6">
        <div>
          <p className="text-[10.5px] font-semibold tracking-[0.18em] text-[#7B9568] uppercase">
            Sincronizado con el Portafolio Web
          </p>
          <h1 className="mt-1 font-serif text-[32px] leading-tight font-normal italic text-[#262626]">
            Galería de Trabajos
          </h1>
        </div>

        <button
          type="button"
          onClick={openNewModal}
          className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full bg-[#F3B09D] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_10px_22px_-12px_rgba(243,176,157,0.95)] transition-colors hover:bg-[#E89B85]"
        >
          <Plus className="h-4 w-4" strokeWidth={2.3} />
          <span>Subir foto nueva</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-[20px] border border-[#EAE4DC] bg-white/80 p-2 backdrop-blur-md">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
              filter === f.id
                ? 'bg-[#7B9568] text-white'
                : 'text-[#66635E] hover:bg-[#FAF9F6] hover:text-[#262626]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Visual Gallery Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            className={`flex flex-col overflow-hidden rounded-[20px] border bg-white/85 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md ${
              item.active ? 'border-[#EAE4DC]' : 'border-dashed border-[#EAE4DC] opacity-70'
            }`}
          >
            <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#F3F1EC]">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[10.5px] font-semibold text-[#7B9568] backdrop-blur-sm">
                {item.categoryLabel}
              </span>
              {!item.active && (
                <span className="absolute top-3 right-3 rounded-full bg-[#262626]/80 px-2.5 py-1 text-[10px] font-semibold text-white uppercase">
                  Oculto
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h2 className="font-serif text-[20px] leading-snug font-medium text-[#262626]">
                  {item.title}
                </h2>
                <p className="mt-1 text-[12px] text-[#66635E]">{item.serviceName}</p>
                <p className="mt-1 text-[11.5px] font-semibold text-[#7B9568]">
                  {item.duration} · {item.priceRange}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#EAE4DC] pt-3">
                <button
                  type="button"
                  onClick={() => updatePortfolioItem(item.id, { active: !item.active })}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-[11.5px] font-semibold transition-colors ${
                    item.active
                      ? 'bg-[#F2F6EE] text-[#7B9568]'
                      : 'bg-neutral-100 text-neutral-600'
                  }`}
                >
                  {item.active ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  <span>{item.active ? 'Visible' : 'Oculto'}</span>
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEditModal(item)}
                    aria-label="Editar look"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] hover:border-[#7B9568] hover:text-[#7B9568]"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deletePortfolioItem(item.id)}
                    aria-label="Eliminar look"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Upload / Edit Modal */}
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
              className="relative z-10 max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-[24px] border border-[#EAE4DC] bg-[#FAF9F6] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#EAE4DC] pb-3">
                <h2 className="font-serif text-[26px] font-normal italic text-[#262626]">
                  {editingItem ? 'Editar Foto de Galería' : 'Subir Nuevo Trabajo'}
                </h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                {/* Preview + Upload */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                  <div className="sm:col-span-5">
                    <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-[#EAE4DC] bg-white">
                      {image ? (
                        <img
                          src={image}
                          alt="Vista previa"
                          className="h-full w-full object-cover"
                        />
                      ) : null}
                    </div>
                  </div>
                  <div className="flex flex-col justify-between gap-3 sm:col-span-7">
                    <div>
                      <label className="mb-1.5 block text-[11px] font-semibold text-[#66635E] uppercase">
                        Subir desde dispositivo
                      </label>
                      <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#7B9568]/55 bg-[#F2F6EE]/70 px-4 py-3 text-[12.5px] font-semibold text-[#7B9568] transition-colors hover:bg-[#F2F6EE]">
                        <Upload className="h-4 w-4" />
                        <span>{uploading ? 'Procesando...' : 'Elegir archivo de imagen'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                        O pega una URL / ruta de imagen
                      </label>
                      <input
                        type="text"
                        required
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        placeholder="/images/portfolio-nails-1.png o https://..."
                        className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[12.5px] focus:border-[#7B9568] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                        Proporción en grilla
                      </label>
                      <select
                        value={aspect}
                        onChange={(e) => setAspect(e.target.value as 'portrait' | 'square')}
                        className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[13px] focus:border-[#7B9568] focus:outline-none"
                      >
                        <option value="portrait">Vertical (3:4 editorial)</option>
                        <option value="square">Cuadrada (1:1)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                    Título del look (texto del hover) *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ej. Milky Blush & Detalle en Oro"
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                      Categoría
                    </label>
                    <select
                      value={areaId}
                      onChange={(e) => {
                        const next = e.target.value as ServiceAreaId;
                        setAreaId(next);
                        const first = state.serviceAreas.find((a) => a.id === next)?.groups[0]
                          ?.services[0];
                        if (first) {
                          setServiceName(first.name);
                          setDuration(first.duration);
                          setPriceRange(first.priceRange);
                        }
                      }}
                      className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2.5 text-[13px] focus:border-[#7B9568] focus:outline-none"
                    >
                      <option value="unas">Uñas</option>
                      <option value="cabello">Cabello</option>
                      <option value="depilacion">Depilación</option>
                      <option value="maquillaje">Maquillaje</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                      Servicio vinculado
                    </label>
                    <select
                      value={serviceName}
                      onChange={(e) => setServiceName(e.target.value)}
                      className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2.5 text-[13px] focus:border-[#7B9568] focus:outline-none"
                    >
                      {allServicesForArea.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                      {!allServicesForArea.some((s) => s.name === serviceName) && serviceName && (
                        <option value={serviceName}>{serviceName}</option>
                      )}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                      Duración
                    </label>
                    <input
                      type="text"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[13px] focus:border-[#7B9568] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                      Precio referencial
                    </label>
                    <input
                      type="text"
                      value={priceRange}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[13px] focus:border-[#7B9568] focus:outline-none"
                    />
                  </div>
                </div>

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
                    {editingItem ? 'Guardar cambios' : 'Publicar foto'}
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
