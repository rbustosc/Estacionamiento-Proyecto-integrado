import { AlertTriangle, BellOff } from 'lucide-react';

export default function SuspiciousActivityModal({ alarm, onAcknowledge, onSilence }) {
  if (!alarm) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 p-4" role="presentation">
      <section
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="suspicious-alarm-title"
        aria-describedby="suspicious-alarm-detail"
        className="w-full max-w-lg rounded-2xl border border-rose-200 bg-white p-6 shadow-2xl"
      >
        <div className="mb-4 flex items-start gap-3">
          <div className="rounded-xl bg-rose-100 p-3 text-rose-700">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-rose-700">
              Actividad sospechosa · {alarm.time}
            </p>
            <h2 id="suspicious-alarm-title" className="mt-1 text-lg font-bold text-slate-900">
              {alarm.title}
            </h2>
          </div>
        </div>
        <p id="suspicious-alarm-detail" className="mb-6 text-sm leading-relaxed text-slate-600">
          {alarm.detail}
        </p>

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onSilence}
            className="flex items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-900 transition hover:bg-amber-100"
          >
            <BellOff className="h-4 w-4" />
            Silenciar por trabajo autorizado
          </button>
          <button
            type="button"
            onClick={() => onAcknowledge(alarm.id)}
            className="rounded-xl bg-rose-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-800"
          >
            Confirmar y cerrar
          </button>
        </div>
        <p className="mt-4 text-[11px] text-slate-500">
          Al silenciar, no se abrirán nuevas ventanas hasta reactivar las alarmas. Los eventos se conservarán en la bitácora.
        </p>
      </section>
    </div>
  );
}
