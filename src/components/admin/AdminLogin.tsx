import { ArrowLeft, Eye, EyeOff, KeyRound, Lock, Mail, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, type FormEvent } from 'react';
import { ADMIN_DEMO_CREDENTIALS, useSalonStore } from '@/context/SalonStoreContext';

interface AdminLoginProps {
  onSuccess: () => void;
  onGoPublic: () => void;
}

export default function AdminLogin({ onSuccess, onGoPublic }: AdminLoginProps) {
  const { login, state } = useSalonStore();
  const [email, setEmail] = useState<string>(ADMIN_DEMO_CREDENTIALS.email);
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const result = login(email, password);
    if (result.ok) {
      onSuccess();
    } else {
      setError(result.error ?? 'No se pudo iniciar sesión.');
    }
  };

  const handleAutofillDemo = () => {
    setEmail(ADMIN_DEMO_CREDENTIALS.email);
    setPassword(ADMIN_DEMO_CREDENTIALS.password);
    setError(null);
  };

  return (
    <div className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-x-clip bg-[#FAF9F6] px-4 py-10 text-[#262626]">
      {/* Subtle Brand Radial Corner Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(circle at 8% 10%, rgba(123, 149, 104, 0.14) 0%, rgba(123, 149, 104, 0) 42%), radial-gradient(circle at 92% 90%, rgba(243, 176, 157, 0.18) 0%, rgba(243, 176, 157, 0) 45%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
        className="relative z-10 w-full max-w-[440px]"
      >
        <div className="rounded-[24px] border border-[#EAE4DC] bg-white/85 p-7 shadow-[0_24px_60px_-30px_rgba(38,38,38,0.16)] backdrop-blur-md sm:p-9">
          {/* Monogram & Brand Header */}
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#7B9568] shadow-[0_12px_26px_-12px_rgba(123,149,104,0.8)]">
              <span className="font-serif text-[24px] font-medium tracking-[0.06em] text-white">
                AE
              </span>
            </div>

            <p className="mt-4 font-sans text-[15px] font-light tracking-[0.3em] text-[#262626] uppercase">
              {state.settings.brandName}
            </p>
            <p className="mt-1 font-sans text-[10px] font-light tracking-[0.34em] text-[#7B9568] uppercase">
              {state.settings.brandTagline}
            </p>

            <h1 className="mt-6 font-serif text-[32px] leading-tight font-normal italic text-[#262626]">
              Panel Administrativo
            </h1>
            <p className="mt-1.5 text-[13px] text-[#66635E]">
              Gestiona tus citas, servicios, galería y contenido web en tiempo real.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-[11.5px] font-semibold tracking-[0.08em] text-[#262626] uppercase"
              >
                Correo electrónico
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#66635E]" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@andreaescobar.com"
                  className="w-full rounded-xl border border-[#EAE4DC] bg-white/95 py-3 pr-4 pl-10 text-[13.5px] text-[#262626] placeholder:text-[#9A958E] transition-colors focus:border-[#7B9568] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-[11.5px] font-semibold tracking-[0.08em] text-[#262626] uppercase"
              >
                Contraseña
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#66635E]" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-[#EAE4DC] bg-white/95 py-3 pr-11 pl-10 text-[13.5px] text-[#262626] placeholder:text-[#9A958E] transition-colors focus:border-[#7B9568] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-lg p-1 text-[#66635E] hover:text-[#262626]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-[#F3B09D] bg-[#FDF2EE] px-3.5 py-2.5 text-[12.5px] font-medium text-[#B56854]">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F3B09D] py-3.5 text-[14px] font-bold text-white shadow-[0_12px_26px_-12px_rgba(243,176,157,0.95)] transition-all hover:bg-[#E89B85] active:scale-[0.98]"
            >
              <KeyRound className="h-4 w-4" strokeWidth={2} />
              <span>Ingresar al panel</span>
            </button>
          </form>

          {/* Quick Demo Credentials Card */}
          <div className="mt-6 rounded-2xl border border-[#DCE5D5] bg-[#F2F6EE]/80 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#7B9568] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Acceso de prueba</span>
              </div>
              <button
                type="button"
                onClick={handleAutofillDemo}
                className="cursor-pointer rounded-full bg-[#7B9568] px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#688057]"
              >
                Autocompletar
              </button>
            </div>
            <div className="mt-2 space-y-0.5 text-[12px] text-[#5F5C57]">
              <p>
                Correo:{' '}
                <span className="font-semibold text-[#262626]">
                  {ADMIN_DEMO_CREDENTIALS.email}
                </span>
              </p>
              <p>
                Clave:{' '}
                <span className="font-semibold text-[#262626]">
                  {ADMIN_DEMO_CREDENTIALS.password}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Back to public site */}
        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={onGoPublic}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[12.5px] font-medium text-[#66635E] transition-colors hover:text-[#7B9568]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Volver a la web pública</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
