import { BellRing } from 'lucide-react';

export default function AlertsBanner({ alerts, onAcknowledge }) {
  const activeAlerts = alerts.filter(alert => !alert.acknowledged);
  if (activeAlerts.length === 0) return null;

  return (
    <section aria-label="Alertas de acceso y estacionamiento" className="rounded-r-xl border-l-4 border-rose-600 bg-rose-50 p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 rounded-lg bg-rose-100 p-2 text-rose-600">
          <BellRing className="h-5 w-5" />
        </div>
        <div className="w-full space-y-2">
          <h2 className="text-sm font-bold text-rose-900">
            Alertas de acceso y estacionamiento ({activeAlerts.length})
          </h2>
          {activeAlerts.map(alert => (
            <div key={alert.id} className="flex flex-col justify-between gap-2 rounded-lg border border-rose-200 bg-white/70 p-2.5 text-xs text-rose-800 sm:flex-row sm:items-center">
              <p>
                <span className="font-bold">[{alert.time}] {alert.title}: </span>
                {alert.detail}
              </p>
              <button
                type="button"
                onClick={() => onAcknowledge(alert.id)}
                className="shrink-0 rounded bg-rose-600 px-2.5 py-1 font-semibold text-white transition hover:bg-rose-700"
              >
                Confirmar atención
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
