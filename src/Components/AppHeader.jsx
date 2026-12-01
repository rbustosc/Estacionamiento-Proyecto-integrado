import { AlertTriangle, BarChart3, BellOff, BellRing, Car, LayoutDashboard, LogOut, PlusCircle, ShieldCheck, Siren } from 'lucide-react';

const navigationItems = [
  { id: 'dashboard', label: 'Panel principal', Icon: LayoutDashboard },
  { id: 'guests', label: 'Huéspedes', Icon: ShieldCheck },
  { id: 'traffic', label: 'Ocupación horaria', Icon: BarChart3 },
  { id: 'alerts', label: 'Alertas', Icon: Siren },
];

export default function AppHeader({
  activeTab,
  onTabChange,
  onSimulateEntry,
  onSimulateExit,
  onSimulateDeniedAccess,
  inactiveKeyAttempts,
  alarmsMuted,
  onToggleAlarmsMuted,
  onLogout,
  activeAlertsCount,
}) {
  return (
    <header className="sticky top-0 z-30 bg-slate-900 text-white shadow-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-600 p-2.5">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight sm:text-xl">
              Control de Estacionamiento Inteligente
            </h1>
            <p className="text-xs text-slate-400 sm:text-sm">
              Inmobiliaria Orella-Lynch · Opera Cloud
            </p>
          </div>
        </div>

        <nav aria-label="Secciones" className="flex flex-wrap gap-2 rounded-xl border border-slate-700 bg-slate-800/80 p-1.5">
          {navigationItems.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onTabChange(id)}
              aria-current={activeTab === id ? 'page' : undefined}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition sm:text-sm ${
                activeTab === id
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-300 hover:bg-slate-700/60 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
              {id === 'alerts' && activeAlertsCount > 0 && (
                <span className="rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {activeAlertsCount}
                </span>
              )}
            </button>
          ))}
          <button
            type="button"
            onClick={onLogout}
            className="flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:bg-slate-700/60 hover:text-white sm:text-sm"
          >
            <LogOut className="h-4 w-4" />
            <span>Salir</span>
          </button>
        </nav>
      </div>

      <div className="border-t border-slate-700/80 bg-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-2.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300">
                <Car className="h-4 w-4" />
                Simulación de señales del portón y cámara ML
              </span>
              <button
                type="button"
                onClick={onToggleAlarmsMuted}
                aria-pressed={alarmsMuted}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  alarmsMuted
                    ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                    : 'bg-slate-600 text-white hover:bg-slate-500'
                }`}
              >
                {alarmsMuted ? <BellOff className="h-3.5 w-3.5" /> : <BellRing className="h-3.5 w-3.5" />}
                {alarmsMuted ? 'Alarmas silenciadas' : 'Silenciar alarmas'}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={onSimulateEntry} className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500">
                <PlusCircle className="h-3.5 w-3.5" />
                Simular ingreso autorizado
              </button>
              <button type="button" onClick={onSimulateExit} className="flex items-center gap-1.5 rounded-lg bg-slate-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-500">
                <LogOut className="h-3.5 w-3.5" />
                Simular salida
              </button>
              <button type="button" onClick={onSimulateDeniedAccess} className="flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-500">
                <AlertTriangle className="h-3.5 w-3.5" />
                Llave inactiva ({inactiveKeyAttempts}/5)
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
