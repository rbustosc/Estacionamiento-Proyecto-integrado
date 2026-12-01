import { useMemo, useState } from 'react';
import { AlertTriangle, BellOff, BellRing, Clock3, Search } from 'lucide-react';

const getAlertStatus = alert => {
  if (alert.muted) return { label: 'Silenciada', style: 'bg-amber-100 text-amber-800' };
  if (alert.acknowledged) return { label: 'Atendida', style: 'bg-slate-200 text-slate-700' };
  return { label: 'Pendiente', style: 'bg-rose-100 text-rose-800' };
};

function AlertList({ alerts, onAcknowledge, emptyMessage }) {
  if (alerts.length === 0) {
    return <p className="py-10 text-center text-sm text-slate-500">{emptyMessage}</p>;
  }

  return (
    <ol className="divide-y divide-slate-100">
      {alerts.map(alert => {
        const status = getAlertStatus(alert);
        return (
          <li key={alert.id} className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-start">
            <div className="flex gap-3">
              <span className={`mt-0.5 rounded-lg p-2 ${alert.muted ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}`}>
                {alert.muted ? <BellOff className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold text-slate-900">{alert.title}</h3>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${status.style}`}>
                    {status.label}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{alert.detail}</p>
                <p className="mt-2 flex items-center gap-1 text-[11px] text-slate-400">
                  <Clock3 className="h-3 w-3" />
                  {alert.time}
                  {alert.muted && <span>· Ocurrió mientras las alarmas estaban silenciadas</span>}
                </p>
              </div>
            </div>
            {!alert.acknowledged && (
              <button
                type="button"
                onClick={() => onAcknowledge(alert.id)}
                className="shrink-0 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-700"
              >
                Confirmar atención
              </button>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function AlertRecordsPanel({ alerts, onAcknowledge, recentOnly = false }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const orderedAlerts = useMemo(() => [...alerts].sort((a, b) => b.id - a.id), [alerts]);
  const visibleAlerts = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return orderedAlerts.filter(alert => {
      if (filter === 'pending' && (alert.acknowledged || alert.muted)) return false;
      if (filter === 'handled' && (!alert.acknowledged || alert.muted)) return false;
      if (filter === 'muted' && !alert.muted) return false;
      return !query || `${alert.title} ${alert.detail}`.toLocaleLowerCase().includes(query);
    });
  }, [filter, orderedAlerts, search]);
  const displayedAlerts = recentOnly ? visibleAlerts.slice(0, 5) : visibleAlerts;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <BellRing className="h-5 w-5 text-rose-600" />
            {recentOnly ? 'Alertas recientes' : 'Historial de alertas'}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {recentOnly
              ? 'Últimos registros de actividad sospechosa.'
              : 'Consulta alertas pendientes, atendidas y ocurridas durante el silenciamiento.'}
          </p>
        </div>
        {!recentOnly && (
          <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            {alerts.length} registros
          </span>
        )}
      </div>

      {!recentOnly && (
        <div className="mb-4 flex flex-col gap-3 sm:flex-row">
          <label className="relative block flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Buscar en las alertas..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-blue-500 focus:outline-none"
            />
          </label>
          <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1 text-xs">
            {[
              { id: 'all', label: 'Todas' },
              { id: 'pending', label: 'Pendientes' },
              { id: 'handled', label: 'Atendidas' },
              { id: 'muted', label: 'Silenciadas' },
            ].map(option => (
              <button
                key={option.id}
                type="button"
                onClick={() => setFilter(option.id)}
                aria-pressed={filter === option.id}
                className={`rounded-md px-2.5 py-1.5 font-medium transition ${
                  filter === option.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <AlertList
        alerts={displayedAlerts}
        onAcknowledge={onAcknowledge}
        emptyMessage={recentOnly ? 'Todavía no hay alertas registradas.' : 'No hay alertas para este filtro.'}
      />
      {recentOnly && visibleAlerts.length > 5 && (
        <p className="border-t border-slate-100 pt-3 text-center text-xs text-slate-500">
          Mostrando las 5 alertas más recientes. Abre Historial de alertas para consultar todas.
        </p>
      )}
    </section>
  );
}

export function RecentAlertRecords({ alerts, onAcknowledge }) {
  return <AlertRecordsPanel alerts={alerts} onAcknowledge={onAcknowledge} recentOnly />;
}

export default function AlertsView({ alerts, onAcknowledge }) {
  return <AlertRecordsPanel alerts={alerts} onAcknowledge={onAcknowledge} />;
}
