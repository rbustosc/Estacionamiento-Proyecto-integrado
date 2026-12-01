import { useState } from 'react';
import { ArrowLeft, KeyRound, LockKeyhole, Mail, ShieldAlert, Eye, EyeOff } from 'lucide-react';

export default function LoginView({ onDemoLogin }) {
  const [mode, setMode] = useState('login');
  const [notice, setNotice] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = event => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get('email') || '').trim();
    const password = String(formData.get('password') || '');

    if (!email || !password) return;
    onDemoLogin();
  };

  const handleRecovery = event => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get('email') || '').trim();
    if (!email) return;

    setNotice(
      'Solicitud de demostración recibida. En esta versión no se envía un correo ni se modifica una contraseña.'
    );
    event.currentTarget.reset();
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-blue-600 p-3 text-white">
            {mode === 'login' ? <LockKeyhole className="h-6 w-6" /> : <KeyRound className="h-6 w-6" />}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Control de Estacionamiento
            </p>
            <h1 className="text-xl font-bold text-slate-900">
              {mode === 'login' ? 'Iniciar sesión' : 'Recuperar acceso'}
            </h1>
          </div>
        </div>

        <div role="note" className="mb-6 flex gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong>Modo prototipo:</strong> este acceso no valida credenciales ni protege el panel. No ingreses contraseñas reales.
          </p>
        </div>

        {mode === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-slate-700">
                Usuario (correo electrónico)
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  required
                  className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  placeholder="nombre@ejemplo.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-slate-700">
                Contraseña
              </label>
              <div className="relative">
                <LockKeyhole className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-11 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  placeholder="Ingresa cualquier valor para la demo"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(current => !current)}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button type="submit" className="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
              Entrar al prototipo
            </button>
            <button
              type="button"
              onClick={() => {
                setNotice('');
                setMode('recovery');
              }}
              className="w-full text-center text-sm font-medium text-blue-700 hover:text-blue-900"
            >
              ¿Olvidaste tu contraseña?
            </button>
          </form>
        ) : (
          <form onSubmit={handleRecovery} className="space-y-4">
            <p className="text-sm leading-relaxed text-slate-600">
              Ingresa el correo asociado a la cuenta.
            </p>
            <div>
              <label htmlFor="recovery-email" className="mb-1.5 block text-sm font-medium text-slate-700">
                Correo electrónico
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  id="recovery-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  placeholder="nombre@ejemplo.com"
                />
              </div>
            </div>
            <button type="submit" className="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
              Probar solicitud de recuperación
            </button>
            {notice && (
              <p role="status" aria-live="polite" className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-900">
                {notice}
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                setNotice('');
                setMode('login');
              }}
              className="flex w-full items-center justify-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver al inicio de sesión
            </button>
          </form>
        )}

        <p className="mt-6 border-t border-slate-100 pt-4 text-center text-[11px] text-slate-400">
          La autenticación real aún esta en construcción.
        </p>
      </section>
    </main>
  );
}
