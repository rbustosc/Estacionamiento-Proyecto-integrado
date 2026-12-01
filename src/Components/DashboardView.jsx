import { Activity, Car, CheckCircle2, Clock3, XCircle } from 'lucide-react';
import ParkingGrid from './ParkingGrid.jsx';
import { RecentAlertRecords } from './AlertRecords.jsx';
import AccessHistory from './AccessHistory.jsx';

function MetricCard({ title, value, detail, color, Icon }) {
  return (
    <article className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</p>
        <div className="mt-1 flex items-baseline gap-2">
          <span className={`text-3xl font-extrabold ${color}`}>{value}</span>
          <span className="text-xs text-slate-400">{detail}</span>
        </div>
      </div>
      <Icon className={`h-7 w-7 ${color}`} />
    </article>
  );
}

export default function DashboardView({
  spaces,
  kpis,
  highestOccupancy,
  logs,
  logFilter,
  onLogFilterChange,
  searchTerm,
  onSearchChange,
  onSelectSpace,
  alerts,
  onAcknowledgeAlert,
}) {
  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Plazas disponibles" value={kpis.available} detail={`de ${spaces.length}`} color="text-emerald-600" Icon={CheckCircle2} />
        <MetricCard title="Plazas ocupadas" value={kpis.occupied} detail={`${kpis.occupancyRate}% del total`} color="text-rose-600" Icon={Car} />
        <MetricCard title="Plazas deshabilitadas" value={kpis.disabled} detail="fuera de servicio" color="text-slate-600" Icon={XCircle} />
        <MetricCard title="Pico de ocupación" value={`${highestOccupancy.percentage}%`} detail={`${highestOccupancy.hour}`} color="text-indigo-600" Icon={Activity} />
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-bold text-slate-900">Estado de plazas en tiempo real</h2>
              <p className="text-xs text-slate-500">Selecciona una plaza para deshabilitarla o volver a habilitarla.</p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-medium">
              <span><span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />Disponible</span>
              <span><span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-rose-500" />Ocupada</span>
              <span><span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-slate-500" />Deshabilitada</span>
            </div>
          </div>

          <ParkingGrid spaces={spaces} onSelectSpace={onSelectSpace} />
        </section>

        <div className="lg:col-span-5">
          <AccessHistory
            logs={logs}
            filter={logFilter}
            onFilterChange={onLogFilterChange}
            searchTerm={searchTerm}
            onSearchChange={onSearchChange}
            title="Bitácora de accesos"
          />
        </div>
      </div>

      <section className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 p-4 text-xs text-blue-900">
        <Clock3 className="h-4 w-4 shrink-0" />
        Las llaves magnéticas se activan durante el check-in registrado en Opera Cloud.
      </section>

      <RecentAlertRecords alerts={alerts} onAcknowledge={onAcknowledgeAlert} />
    </div>
  );
}
