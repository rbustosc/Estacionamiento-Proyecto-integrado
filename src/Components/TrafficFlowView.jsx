import { Activity, Clock3 } from 'lucide-react';
import { highestOccupancyHour, hourlyOccupancy, parkingCapacity } from '../Services/MockParkingService.js';
import AccessHistory from './AccessHistory.jsx';

const highestOccupancyPercentage = Math.round(
  (highestOccupancyHour.occupiedSpaces / parkingCapacity) * 100
);

export default function TrafficFlowView({
  logs,
  logFilter,
  onLogFilterChange,
  searchTerm,
  onSearchChange,
}) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-8">
        <div className="mb-6">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Activity className="h-5 w-5 text-indigo-600" />
            Ocupación de estacionamientos durante el día
          </h2>
          <p className="text-xs text-slate-500">
            Porcentaje de plazas ocupadas por horario sobre una capacidad de {parkingCapacity} espacios.
          </p>
        </div>

        <div className="flex gap-2">
          <div className="flex h-56 flex-col justify-between text-right text-[10px] text-slate-400" aria-hidden="true">
            {[100, 75, 50, 25, 0].map(value => <span key={value}>{value}%</span>)}
          </div>
          <div className="min-w-0 flex-1">
            <div
              role="img"
              aria-label={`Ocupación horaria: ${hourlyOccupancy.map(item => `${item.hour}, ${item.occupiedSpaces} de ${parkingCapacity} plazas`).join('; ')}`}
              className="relative h-56 border-b border-l border-slate-200 px-2"
            >
              {[25, 50, 75].map(value => (
                <div
                  key={value}
                  className="pointer-events-none absolute right-0 left-0 border-t border-dashed border-slate-200"
                  style={{ bottom: `${value}%` }}
                />
              ))}
              <div className="absolute inset-0 flex items-end justify-between gap-1 px-2 sm:gap-2">
                {hourlyOccupancy.map(item => {
                  const percentage = Math.round((item.occupiedSpaces / parkingCapacity) * 100);
                  const isPeak = item.hour === highestOccupancyHour.hour;
                  return (
                    <div key={item.hour} className="relative flex h-full min-w-0 flex-1 justify-center">
                      <span
                        className={`absolute z-20 -translate-y-full text-[10px] font-bold sm:text-xs ${isPeak ? 'text-indigo-700' : 'text-slate-600'}`}
                        style={{ bottom: `${percentage}%` }}
                      >
                        {percentage}%
                      </span>
                      <div
                        className={`w-full max-w-9 rounded-t-md transition-all ${isPeak ? 'bg-indigo-600' : 'bg-blue-400'}`}
                        style={{ height: `${percentage}%` }}
                        title={`${item.occupiedSpaces} de ${parkingCapacity} plazas`}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="flex justify-between gap-1 px-2 pt-2 sm:gap-2">
              {hourlyOccupancy.map(item => (
                <span key={item.hour} className="min-w-0 flex-1 text-center text-[10px] font-semibold text-slate-600 sm:text-xs">
                  {item.hour}
                </span>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-3 text-[11px] text-slate-400">
          Registro de demostración basado en la cantidad de plazas ocupadas; no corresponde a datos en tiempo real.
        </p>
      </section>

      <aside className="space-y-4 lg:col-span-4">
        <section className="rounded-2xl bg-indigo-900 p-6 text-white shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">Pico de ocupación</span>
          <h3 className="mt-1 text-2xl font-bold">{highestOccupancyHour.hour}</h3>
          <p className="mt-2 text-sm text-indigo-100">
            {highestOccupancyPercentage}% de ocupación ({highestOccupancyHour.occupiedSpaces} de {parkingCapacity} plazas).
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-3 text-sm font-bold text-slate-900">Ocupación por horario</h3>
          <ul className="divide-y divide-slate-100">
            {hourlyOccupancy.map(item => {
              const percentage = Math.round((item.occupiedSpaces / parkingCapacity) * 100);
              return (
                <li key={item.hour} className="flex items-center justify-between py-2 text-xs">
                  <span className="flex items-center gap-2 text-slate-600">
                    <Clock3 className="h-3.5 w-3.5" />
                    {item.hour}
                  </span>
                  <span className="font-semibold text-slate-900">{percentage}% · {item.occupiedSpaces}/{parkingCapacity} plazas</span>
                </li>
              );
            })}
          </ul>
        </section>
      </aside>
      </div>
      <AccessHistory
        logs={logs}
        filter={logFilter}
        onFilterChange={onLogFilterChange}
        searchTerm={searchTerm}
        onSearchChange={onSearchChange}
      />
    </div>
  );
}
