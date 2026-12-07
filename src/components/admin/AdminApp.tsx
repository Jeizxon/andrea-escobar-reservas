import { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import AdminLogin from '@/components/admin/AdminLogin';
import { BlockSlotModal, ManualAppointmentModal } from '@/components/admin/AdminModals';
import AdminAgenda from '@/components/admin/sections/AdminAgenda';
import AdminCatalog from '@/components/admin/sections/AdminCatalog';
import AdminGallery from '@/components/admin/sections/AdminGallery';
import AdminOverview from '@/components/admin/sections/AdminOverview';
import AdminSettings from '@/components/admin/sections/AdminSettings';
import AdminTestimonials from '@/components/admin/sections/AdminTestimonials';
import AdminWebSections from '@/components/admin/sections/AdminWebSections';
import { useSalonStore } from '@/context/SalonStoreContext';
import type { AdminSectionId, Appointment } from '@/types/salon';

interface AdminAppProps {
  pathname: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

export default function AdminApp({ pathname, navigate }: AdminAppProps) {
  const { isAuthenticated, logout, notify } = useSalonStore();
  const [activeSection, setActiveSection] = useState<AdminSectionId>('inicio');
  const [searchQuery, setSearchQuery] = useState('');

  // Shared quick modals
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  const [modalDefaultDate, setModalDefaultDate] = useState<string | undefined>(undefined);
  const [blockModalOpen, setBlockModalOpen] = useState(false);
  const [blockDefaultDate, setBlockDefaultDate] = useState<string | undefined>(undefined);

  const isLoginRoute = pathname === '/admin/login' || pathname === '/admin/login/';

  useEffect(() => {
    if (!isAuthenticated && !isLoginRoute) {
      navigate('/admin/login', { replace: true });
    } else if (isAuthenticated && isLoginRoute) {
      navigate('/admin', { replace: true });
    }
  }, [isAuthenticated, isLoginRoute, navigate]);

  if (!isAuthenticated || isLoginRoute) {
    return (
      <AdminLogin
        onSuccess={() => {
          notify('Bienvenida de vuelta, Andrea');
          navigate('/admin', { replace: true });
        }}
        onGoPublic={() => navigate('/')}
      />
    );
  }

  const handleOpenNewAppointment = (defaultDateISO?: string) => {
    setEditingAppointment(null);
    setModalDefaultDate(defaultDateISO);
    setAppointmentModalOpen(true);
  };

  const handleRescheduleAppointment = (appointment: Appointment) => {
    setEditingAppointment(appointment);
    setModalDefaultDate(appointment.dateISO);
    setAppointmentModalOpen(true);
  };

  const handleOpenBlockSlot = (defaultDateISO?: string) => {
    setBlockDefaultDate(defaultDateISO);
    setBlockModalOpen(true);
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <>
      <AdminLayout
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onOpenNewAppointment={() => handleOpenNewAppointment()}
        onLogout={handleLogout}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      >
        {activeSection === 'inicio' && (
          <AdminOverview
            onNavigateSection={setActiveSection}
            onOpenNewAppointment={() => handleOpenNewAppointment()}
            onRescheduleAppointment={handleRescheduleAppointment}
            onOpenBlockSlot={() => handleOpenBlockSlot()}
          />
        )}

        {activeSection === 'agenda' && (
          <AdminAgenda
            onOpenNewAppointment={handleOpenNewAppointment}
            onRescheduleAppointment={handleRescheduleAppointment}
            onOpenBlockSlot={handleOpenBlockSlot}
          />
        )}

        {activeSection === 'catalogo' && <AdminCatalog />}
        {activeSection === 'galeria' && <AdminGallery />}
        {activeSection === 'secciones' && <AdminWebSections />}
        {activeSection === 'testimonios' && <AdminTestimonials />}
        {activeSection === 'configuracion' && <AdminSettings />}
      </AdminLayout>

      <ManualAppointmentModal
        isOpen={appointmentModalOpen}
        editingAppointment={editingAppointment}
        defaultDateISO={modalDefaultDate}
        onClose={() => setAppointmentModalOpen(false)}
      />

      <BlockSlotModal
        isOpen={blockModalOpen}
        defaultDateISO={blockDefaultDate}
        onClose={() => setBlockModalOpen(false)}
      />
    </>
  );
}
