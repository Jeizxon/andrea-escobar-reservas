import {
  ArrowDown,
  ArrowUp,
  Check,
  Edit3,
  FolderPlus,
  Layers,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useState, type FormEvent } from 'react';
import { useSalonStore } from '@/context/SalonStoreContext';
import type { PackageHighlight, ServiceAreaId, ServiceItem } from '@/types/salon';

type CatalogTab = ServiceAreaId | 'paquetes';

const TABS: { id: CatalogTab; label: string }[] = [
  { id: 'unas', label: 'Uñas' },
  { id: 'cabello', label: 'Cabello' },
  { id: 'depilacion', label: 'Depilación' },
  { id: 'maquillaje', label: 'Maquillaje' },
  { id: 'paquetes', label: 'Paquetes' },
];

export default function AdminCatalog() {
  const {
    state,
    addSpecialtyGroup,
    updateSpecialtyGroup,
    deleteSpecialtyGroup,
    moveSpecialtyGroup,
    addService,
    updateService,
    deleteService,
    moveService,
    addPackage,
    updatePackage,
    deletePackage,
  } = useSalonStore();

  const [activeTab, setActiveTab] = useState<CatalogTab>('unas');

  // Inline quick price editing
  const [quickPriceId, setQuickPriceId] = useState<string | null>(null);
  const [quickPriceValue, setQuickPriceValue] = useState('');

  // Service modal state
  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<{
    groupId: string;
    item: ServiceItem;
  } | null>(null);
  const [srvGroupId, setSrvGroupId] = useState('');
  const [srvName, setSrvName] = useState('');
  const [srvDesc, setSrvDesc] = useState('');
  const [srvPrice, setSrvPrice] = useState('');
  const [srvDuration, setSrvDuration] = useState('');
  const [srvBadge, setSrvBadge] = useState('');
  const [srvActive, setSrvActive] = useState(true);

  // Sub-category modal state
  const [groupModalOpen, setGroupModalOpen] = useState(false);
  const [editingGroupId, setEditingGroupId] = useState<string | null>(null);
  const [grpTitle, setGrpTitle] = useState('');
  const [grpSubtitle, setGrpSubtitle] = useState('');

  // Package modal state
  const [pkgModalOpen, setPkgModalOpen] = useState(false);
  const [editingPkg, setEditingPkg] = useState<PackageHighlight | null>(null);
  const [pkgName, setPkgName] = useState('');
  const [pkgDetails, setPkgDetails] = useState('');
  const [pkgPrice, setPkgPrice] = useState('');
  const [pkgActive, setPkgActive] = useState(true);

  const activeArea =
    activeTab !== 'paquetes'
      ? state.serviceAreas.find((a) => a.id === activeTab) ?? state.serviceAreas[0]
      : null;

  const openNewServiceModal = (defaultGroupId?: string) => {
    if (!activeArea) return;
    setEditingService(null);
    setSrvGroupId(defaultGroupId ?? activeArea.groups[0]?.id ?? '');
    setSrvName('');
    setSrvDesc('');
    setSrvPrice('$45 – $65');
    setSrvDuration('60 min');
    setSrvBadge('');
    setSrvActive(true);
    setServiceModalOpen(true);
  };

  const openEditServiceModal = (groupId: string, item: ServiceItem) => {
    setEditingService({ groupId, item });
    setSrvGroupId(groupId);
    setSrvName(item.name);
    setSrvDesc(item.description);
    setSrvPrice(item.priceRange);
    setSrvDuration(item.duration);
    setSrvBadge(item.badge ?? '');
    setSrvActive(item.active);
    setServiceModalOpen(true);
  };

  const handleSaveService = (e: FormEvent) => {
    e.preventDefault();
    if (!activeArea || !srvName.trim() || !srvGroupId) return;
    const payload = {
      name: srvName.trim(),
      description: srvDesc.trim(),
      priceRange: srvPrice.trim() || 'Consultar',
      duration: srvDuration.trim() || '60 min',
      badge: srvBadge.trim() || undefined,
      active: srvActive,
    };

    if (editingService) {
      updateService(
        activeArea.id,
        editingService.groupId,
        editingService.item.id,
        payload,
        srvGroupId,
      );
    } else {
      addService(activeArea.id, srvGroupId, payload);
    }
    setServiceModalOpen(false);
  };

  const openNewGroupModal = () => {
    setEditingGroupId(null);
    setGrpTitle('');
    setGrpSubtitle('');
    setGroupModalOpen(true);
  };

  const openEditGroupModal = (groupId: string, title: string, subtitle: string) => {
    setEditingGroupId(groupId);
    setGrpTitle(title);
    setGrpSubtitle(subtitle);
    setGroupModalOpen(true);
  };

  const handleSaveGroup = (e: FormEvent) => {
    e.preventDefault();
    if (!activeArea || !grpTitle.trim()) return;
    if (editingGroupId) {
      updateSpecialtyGroup(activeArea.id, editingGroupId, {
        title: grpTitle.trim(),
        subtitle: grpSubtitle.trim(),
      });
    } else {
      addSpecialtyGroup(activeArea.id, grpTitle.trim(), grpSubtitle.trim());
    }
    setGroupModalOpen(false);
  };

  const openNewPackageModal = () => {
    setEditingPkg(null);
    setPkgName('');
    setPkgDetails('');
    setPkgPrice('$120 – $180');
    setPkgActive(true);
    setPkgModalOpen(true);
  };

  const openEditPackageModal = (pkg: PackageHighlight) => {
    setEditingPkg(pkg);
    setPkgName(pkg.name);
    setPkgDetails(pkg.details);
    setPkgPrice(pkg.priceRange ?? '');
    setPkgActive(pkg.active);
    setPkgModalOpen(true);
  };

  const handleSavePackage = (e: FormEvent) => {
    e.preventDefault();
    if (!pkgName.trim()) return;
    const payload = {
      name: pkgName.trim(),
      details: pkgDetails.trim(),
      priceRange: pkgPrice.trim() || undefined,
      active: pkgActive,
    };
    if (editingPkg) {
      updatePackage(editingPkg.id, payload);
    } else {
      addPackage(payload);
    }
    setPkgModalOpen(false);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md sm:flex-row sm:items-center sm:p-6">
        <div>
          <p className="text-[10.5px] font-semibold tracking-[0.18em] text-[#7B9568] uppercase">
            Sincronizado con el Catálogo Integral
          </p>
          <h1 className="mt-1 font-serif text-[32px] leading-tight font-normal italic text-[#262626]">
            Catálogo y Precios
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {activeTab !== 'paquetes' ? (
            <>
              <button
                type="button"
                onClick={openNewGroupModal}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#7B9568]/35 bg-[#F2F6EE] px-4 py-2.5 text-[12.5px] font-semibold text-[#7B9568] transition-colors hover:bg-[#7B9568] hover:text-white"
              >
                <FolderPlus className="h-4 w-4" />
                <span>Nueva sub-categoría</span>
              </button>
              <button
                type="button"
                onClick={() => openNewServiceModal()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F3B09D] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_10px_22px_-12px_rgba(243,176,157,0.95)] transition-colors hover:bg-[#E89B85]"
              >
                <Plus className="h-4 w-4" strokeWidth={2.3} />
                <span>Nuevo servicio</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={openNewPackageModal}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F3B09D] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_10px_22px_-12px_rgba(243,176,157,0.95)] transition-colors hover:bg-[#E89B85]"
            >
              <Plus className="h-4 w-4" strokeWidth={2.3} />
              <span>Nuevo paquete</span>
            </button>
          )}
        </div>
      </div>

      {/* Area Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-[20px] border border-[#EAE4DC] bg-white/80 p-2 backdrop-blur-md">
        {TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-all ${
                isActive
                  ? 'bg-[#7B9568] text-white shadow-sm'
                  : 'text-[#66635E] hover:bg-[#FAF9F6] hover:text-[#262626]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Services View by Area */}
      {activeArea ? (
        <div className="space-y-5">
          {activeArea.groups.map((group, gIdx) => (
            <section
              key={group.id}
              className="rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-[#EAE4DC] pb-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-serif text-[24px] leading-tight font-normal italic text-[#262626]">
                      {group.title}
                    </h2>
                    <span className="rounded-full bg-[#F2F6EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#7B9568]">
                      {group.services.length} servicios
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12.5px] text-[#66635E]">{group.subtitle}</p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    disabled={gIdx === 0}
                    onClick={() => moveSpecialtyGroup(activeArea.id, group.id, 'up')}
                    title="Subir sub-categoría"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] disabled:opacity-35"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={gIdx === activeArea.groups.length - 1}
                    onClick={() => moveSpecialtyGroup(activeArea.id, group.id, 'down')}
                    title="Bajar sub-categoría"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] disabled:opacity-35"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditGroupModal(group.id, group.title, group.subtitle)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#EAE4DC] bg-white px-3 py-1.5 text-[11.5px] font-medium text-[#66635E] hover:text-[#262626]"
                  >
                    <Edit3 className="h-3 w-3" />
                    <span>Editar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openNewServiceModal(group.id)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#F3B09D] px-3 py-1.5 text-[11.5px] font-bold text-white hover:bg-[#E89B85]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Añadir</span>
                  </button>
                  {activeArea.groups.length > 1 && (
                    <button
                      type="button"
                      onClick={() => deleteSpecialtyGroup(activeArea.id, group.id)}
                      title="Eliminar sub-categoría"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Services rows */}
              <div className="mt-4 space-y-2.5">
                {group.services.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-[#EAE4DC] py-6 text-center text-[13px] text-[#66635E]">
                    Esta sub-categoría aún no tiene servicios.
                  </p>
                ) : (
                  group.services.map((srv, sIdx) => {
                    const isEditingPrice = quickPriceId === srv.id;
                    return (
                      <div
                        key={srv.id}
                        className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 transition-all lg:flex-row lg:items-center ${
                          srv.active
                            ? 'border-[#EAE4DC] bg-white'
                            : 'border-dashed border-[#EAE4DC] bg-[#FAF9F6]/70 opacity-75'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-sans text-[14.5px] font-semibold text-[#262626]">
                              {srv.name}
                            </h3>
                            {srv.badge && (
                              <span className="rounded-full bg-[#FDF2EE] px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-[#B56854] uppercase">
                                {srv.badge}
                              </span>
                            )}
                            {!srv.active && (
                              <span className="rounded-full bg-neutral-200 px-2 py-0.5 text-[10px] font-semibold text-neutral-600 uppercase">
                                Oculto en web
                              </span>
                            )}
                          </div>
                          <p className="mt-1 line-clamp-2 text-[12.5px] text-[#66635E]">
                            {srv.description}
                          </p>
                          <p className="mt-1.5 text-[12px] text-[#66635E]">
                            Duración: <span className="font-medium text-[#262626]">{srv.duration}</span>
                          </p>
                        </div>

                        {/* Quick Price Edit + Toggle + Actions */}
                        <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
                          {isEditingPrice ? (
                            <div className="flex items-center gap-1.5">
                              <input
                                type="text"
                                value={quickPriceValue}
                                onChange={(e) => setQuickPriceValue(e.target.value)}
                                className="w-28 rounded-xl border border-[#7B9568] bg-white px-2.5 py-1.5 text-[12.5px] font-semibold text-[#262626] focus:outline-none"
                                autoFocus
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  if (quickPriceValue.trim()) {
                                    updateService(activeArea.id, group.id, srv.id, {
                                      priceRange: quickPriceValue.trim(),
                                    });
                                  }
                                  setQuickPriceId(null);
                                }}
                                aria-label="Guardar precio"
                                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#7B9568] text-white"
                              >
                                <Check className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setQuickPriceId(null)}
                                aria-label="Cancelar"
                                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E]"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setQuickPriceId(srv.id);
                                setQuickPriceValue(srv.priceRange);
                              }}
                              title="Clic para editar precio rápido"
                              className="cursor-pointer rounded-xl border border-[#EAE4DC] bg-[#FAF9F6] px-3 py-1.5 text-[13px] font-bold text-[#262626] transition-colors hover:border-[#7B9568]"
                            >
                              {srv.priceRange}
                            </button>
                          )}

                          {/* Active / Hidden Switch in #7B9568 */}
                          <button
                            type="button"
                            role="switch"
                            aria-checked={srv.active}
                            aria-label={`Activar u ocultar ${srv.name}`}
                            onClick={() =>
                              updateService(activeArea.id, group.id, srv.id, {
                                active: !srv.active,
                              })
                            }
                            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                              srv.active ? 'bg-[#7B9568]' : 'bg-[#D6D1C8]'
                            }`}
                          >
                            <span
                              className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform ${
                                srv.active ? 'translate-x-5.5' : 'translate-x-1'
                              }`}
                            />
                          </button>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={sIdx === 0}
                              onClick={() => moveService(activeArea.id, group.id, srv.id, 'up')}
                              aria-label="Subir servicio"
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] disabled:opacity-30"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={sIdx === group.services.length - 1}
                              onClick={() => moveService(activeArea.id, group.id, srv.id, 'down')}
                              aria-label="Bajar servicio"
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] disabled:opacity-30"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditServiceModal(group.id, srv)}
                              aria-label="Editar servicio"
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] hover:border-[#7B9568] hover:text-[#7B9568]"
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteService(activeArea.id, group.id, srv.id)}
                              aria-label="Eliminar servicio"
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </section>
          ))}
        </div>
      ) : (
        /* Packages Tab */
        <section className="rounded-[20px] border border-[#EAE4DC] bg-white/80 p-5 shadow-[0_14px_34px_-26px_rgba(38,38,38,0.16)] backdrop-blur-md">
          <div className="flex items-center gap-2 border-b border-[#EAE4DC] pb-4">
            <Layers className="h-4.5 w-4.5 text-[#7B9568]" />
            <h2 className="font-serif text-[25px] font-normal italic text-[#262626]">
              Paquetes Destacados del Catálogo
            </h2>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {state.packages.map((pkg) => (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 ${
                  pkg.active
                    ? 'border-[#EAE4DC] bg-white'
                    : 'border-dashed border-[#EAE4DC] bg-[#FAF9F6] opacity-70'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-[22px] leading-snug font-medium text-[#262626]">
                      {pkg.name}
                    </h3>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={pkg.active}
                      onClick={() => updatePackage(pkg.id, { active: !pkg.active })}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                        pkg.active ? 'bg-[#7B9568]' : 'bg-[#D6D1C8]'
                      }`}
                    >
                      <span
                        className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform ${
                          pkg.active ? 'translate-x-5.5' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                  <p className="mt-2 text-[13px] text-[#66635E]">{pkg.details}</p>
                  {pkg.priceRange && (
                    <p className="mt-2 text-[13.5px] font-bold text-[#7B9568]">{pkg.priceRange}</p>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-end gap-2 border-t border-[#EAE4DC] pt-3">
                  <button
                    type="button"
                    onClick={() => openEditPackageModal(pkg)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#EAE4DC] bg-white px-3 py-1.5 text-[12px] font-medium text-[#262626] hover:border-[#7B9568]"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    <span>Editar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deletePackage(pkg.id)}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white text-[#66635E] hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Service Create/Edit Modal */}
      <AnimatePresence>
        {serviceModalOpen && activeArea && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setServiceModalOpen(false)}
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
                  {editingService ? 'Editar Servicio' : `Nuevo Servicio · ${activeArea.label}`}
                </h2>
                <button
                  type="button"
                  onClick={() => setServiceModalOpen(false)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EAE4DC] bg-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSaveService} className="mt-4 space-y-3.5">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                    Nombre del servicio *
                  </label>
                  <input
                    type="text"
                    required
                    value={srvName}
                    onChange={(e) => setSrvName(e.target.value)}
                    placeholder="Ej. Manicure Boutique & Ruso"
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                    Sub-categoría
                  </label>
                  <select
                    value={srvGroupId}
                    onChange={(e) => setSrvGroupId(e.target.value)}
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
                  >
                    {activeArea.groups.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                    Descripción
                  </label>
                  <textarea
                    rows={3}
                    value={srvDesc}
                    onChange={(e) => setSrvDesc(e.target.value)}
                    className="w-full resize-none rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                      Precio *
                    </label>
                    <input
                      type="text"
                      required
                      value={srvPrice}
                      onChange={(e) => setSrvPrice(e.target.value)}
                      placeholder="$45 – $65"
                      className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[13px] focus:border-[#7B9568] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                      Duración
                    </label>
                    <input
                      type="text"
                      value={srvDuration}
                      onChange={(e) => setSrvDuration(e.target.value)}
                      placeholder="60 min"
                      className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[13px] focus:border-[#7B9568] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                      Etiqueta (opc.)
                    </label>
                    <input
                      type="text"
                      value={srvBadge}
                      onChange={(e) => setSrvBadge(e.target.value)}
                      placeholder="Más pedido"
                      className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3 py-2 text-[13px] focus:border-[#7B9568] focus:outline-none"
                    />
                  </div>
                </div>

                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#EAE4DC] bg-white px-4 py-2.5">
                  <span className="text-[13px] font-medium text-[#262626]">
                    Visible en la página pública
                  </span>
                  <input
                    type="checkbox"
                    checked={srvActive}
                    onChange={(e) => setSrvActive(e.target.checked)}
                    className="h-4 w-4 accent-[#7B9568]"
                  />
                </label>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setServiceModalOpen(false)}
                    className="cursor-pointer rounded-full border border-[#EAE4DC] bg-white px-4 py-2 text-[13px] font-medium text-[#66635E]"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-[#F3B09D] px-6 py-2 text-[13px] font-bold text-white hover:bg-[#E89B85]"
                  >
                    Guardar servicio
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sub-category Modal */}
      <AnimatePresence>
        {groupModalOpen && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setGroupModalOpen(false)}
              className="fixed inset-0 bg-[#262626]/45 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="relative z-10 w-full max-w-md rounded-[24px] border border-[#EAE4DC] bg-[#FAF9F6] p-6 shadow-2xl"
            >
              <h2 className="font-serif text-[25px] font-normal italic text-[#262626]">
                {editingGroupId ? 'Editar Sub-categoría' : 'Nueva Sub-categoría'}
              </h2>
              <form onSubmit={handleSaveGroup} className="mt-4 space-y-3.5">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                    Nombre *
                  </label>
                  <input
                    type="text"
                    required
                    value={grpTitle}
                    onChange={(e) => setGrpTitle(e.target.value)}
                    placeholder="Ej. Tratamientos Especiales"
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                    Subtítulo corto
                  </label>
                  <input
                    type="text"
                    value={grpSubtitle}
                    onChange={(e) => setGrpSubtitle(e.target.value)}
                    placeholder="Descripción breve de la sub-categoría"
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setGroupModalOpen(false)}
                    className="cursor-pointer rounded-full border border-[#EAE4DC] bg-white px-4 py-2 text-[13px] text-[#66635E]"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-[#7B9568] px-5 py-2 text-[13px] font-semibold text-white hover:bg-[#688057]"
                  >
                    Guardar
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Package Modal */}
      <AnimatePresence>
        {pkgModalOpen && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPkgModalOpen(false)}
              className="fixed inset-0 bg-[#262626]/45 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="relative z-10 w-full max-w-md rounded-[24px] border border-[#EAE4DC] bg-[#FAF9F6] p-6 shadow-2xl"
            >
              <h2 className="font-serif text-[25px] font-normal italic text-[#262626]">
                {editingPkg ? 'Editar Paquete' : 'Nuevo Paquete Integral'}
              </h2>
              <form onSubmit={handleSavePackage} className="mt-4 space-y-3.5">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                    Nombre del paquete *
                  </label>
                  <input
                    type="text"
                    required
                    value={pkgName}
                    onChange={(e) => setPkgName(e.target.value)}
                    placeholder="Ej. Ritual Novia Completo"
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                    Servicios incluidos *
                  </label>
                  <input
                    type="text"
                    required
                    value={pkgDetails}
                    onChange={(e) => setPkgDetails(e.target.value)}
                    placeholder="Maquillaje + Peinado + Manicure boutique"
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#66635E] uppercase">
                    Precio referencial
                  </label>
                  <input
                    type="text"
                    value={pkgPrice}
                    onChange={(e) => setPkgPrice(e.target.value)}
                    placeholder="$180 – $260"
                    className="w-full rounded-xl border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-[13.5px] focus:border-[#7B9568] focus:outline-none"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setPkgModalOpen(false)}
                    className="cursor-pointer rounded-full border border-[#EAE4DC] bg-white px-4 py-2 text-[13px] text-[#66635E]"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-[#F3B09D] px-6 py-2 text-[13px] font-bold text-white hover:bg-[#E89B85]"
                  >
                    Guardar paquete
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
