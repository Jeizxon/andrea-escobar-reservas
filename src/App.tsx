import { useEffect, useState } from 'react';
import AdminApp from '@/components/admin/AdminApp';
import BookingModal from '@/components/BookingModal';
import FooterCTA from '@/components/FooterCTA';
import { HeroPortada } from '@/components/HeroPortada';
import { HeroVideoBanner } from '@/components/HeroVideoBanner';
import PortfolioGallery from '@/components/PortfolioGallery';
import SalonExperienceBento from '@/components/SalonExperienceBento';
import ServiceCatalog from '@/components/ServiceCatalog';
import TestimonialsSection from '@/components/TestimonialsSection';
import TrustMarquee from '@/components/TrustMarquee';
import { useSalonStore } from '@/context/SalonStoreContext';
import { usePathname } from '@/hooks/usePathname';
import type { BookingContext } from '@/types/salon';

export function App() {
  const { pathname, navigate } = usePathname();
  const { state } = useSalonStore();
  const [bookingContext, setBookingContext] = useState<BookingContext | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');

  useEffect(() => {
    document.title = isAdminRoute
      ? `Panel Admin · ${state.settings.fullName}`
      : state.settings.fullName;
  }, [isAdminRoute, state.settings.fullName]);

  if (isAdminRoute) {
    return <AdminApp pathname={pathname} navigate={navigate} />;
  }

  const handleOpenBooking = (context?: BookingContext) => {
    setBookingContext(context ?? { mode: 'single' });
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FAF9F6] text-[#262626]">
      <main className="w-full overflow-x-clip">
        {/* Portada inicial existente */}
        <HeroPortada />

        {/* Sección Hero de video existente */}
        <HeroVideoBanner />

        {/* 1. Barra de Confianza / Marquee Editorial (sin Navbar, justo debajo del video Hero) */}
        <TrustMarquee />

        {/* 2. Catálogo Integral de Servicios */}
        <ServiceCatalog onBook={handleOpenBooking} />

        {/* 3. La Experiencia del Salón (Bento Grid Moderno) */}
        <SalonExperienceBento onBook={handleOpenBooking} />

        {/* 4. Galería de Trabajos / Portafolio Interactivo */}
        <PortfolioGallery onSelectLook={handleOpenBooking} />

        {/* 5. Testimonios de Clientas */}
        <TestimonialsSection />
      </main>

      {/* Cierre orientado a conversión & Footer */}
      <FooterCTA onBook={handleOpenBooking} />

      {/* Flujo de Reservas Interactivo */}
      <BookingModal
        isOpen={bookingOpen}
        context={bookingContext}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}

export default App;
