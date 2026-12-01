import { Activity, CheckCircle2, Clock3, Search, XCircle } from 'lucide-react';

export default function AccessHistory({
  logs,
  filter,
  onFilterChange,
  searchTerm,
  onSearchChange,
  title = 'Historial de accesos',
}) {
  return (
    <section className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Activity className="h-5 w-5 text-blue-600" />
            {title}
          </h2>
          <p className="text-xs text-slate-500">Ingresos, salidas e intentos registrados.</p>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 text-xs">
          {['all', 'Autorizado', 'Rechazado'].map(option => (
            <button
              key={option}
              type="button"
              onClick={() => onFilterChange(option)}
              aria-pressed={filter === option}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                filter === option ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {option === 'all' ? 'Todos' : option}
            </button>
          ))}
        </div>
      </div>

      <label className="relative mb-3 block">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <input
          type="search"
          placeholder="Buscar por patente o huésped..."
          value={searchTerm}
          onChange={event => onSearchChange(event.target.value)}
          className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-xs focus:border-blue-500 focus:outline-none"
        />
      </label>

      <div className="max-h-[390px] divide-y divide-slate-100 overflow-y-auto pr-1">
        {logs.map(log => (
          <article key={log.id} className="flex items-start justify-between gap-3 py-3">
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-slate-900">{log.plate || 'Sin patente'}</span>
                <span className="flex items-center gap-1 text-[11px] text-slate-400">
                  <Clock3 className="h-3 w-3" />
                  {log.time}
                </span>
              </div>
              <p className="text-xs text-slate-600">{log.origin}</p>
              <p className="text-[11px] text-slate-400">{log.gate} · {log.type}</p>
            </div>
            <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
              log.status === 'Autorizado' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
            }`}>
              {log.status === 'Autorizado'
                ? <CheckCircle2 className="h-3.5 w-3.5" />
                : <XCircle className="h-3.5 w-3.5" />}
              {log.status}
            </span>
          </article>
        ))}
        {logs.length === 0 && (
          <p className="py-8 text-center text-xs text-slate-400">No se encontraron registros con ese criterio.</p>
        )}
      </div>
    </section>
  );
}
