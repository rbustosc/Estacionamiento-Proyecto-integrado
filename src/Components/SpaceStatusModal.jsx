import { X } from 'lucide-react';

export default function SpaceStatusModal({ space, onClose, onToggleDisabled }) {
  if (!space) return null;
  const isOccupied = space.status === 'occupied';
  const isDisabled = space.status === 'disabled';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs" role="presentation" onMouseDown={event => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section role="dialog" aria-modal="true" aria-labelledby="space-dialog-title" className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 id="space-dialog-title" className="text-lg font-bold text-slate-900">Plaza {space.id}</h2>
            <p className="text-xs text-slate-500">{space.zone}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Cerrar" className="rounded p-1 text-slate-400 hover:text-slate-700">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-5 space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
          <p><span className="font-semibold text-slate-600">Estado:</span> <span className="font-bold uppercase text-slate-900">{isDisabled ? 'Deshabilitada' : isOccupied ? 'Ocupada' : 'Disponible'}</span></p>
          <p><span className="font-semibold text-slate-600">Patente:</span> {space.plate || 'Sin vehículo'}</p>
          <p><span className="font-semibold text-slate-600">Huésped:</span> {space.guest || 'Sin asignar'}</p>
          {space.roomNumber && <p><span className="font-semibold text-slate-600">Habitación Opera Cloud:</span> {space.roomNumber}</p>}
        </div>

        <p className="mb-3 text-xs text-slate-600">
          Las plazas no se reservan. Puedes deshabilitar una plaza libre y volver a habilitarla cuando esté disponible.
        </p>
        <button
          type="button"
          disabled={isOccupied}
          onClick={() => onToggleDisabled(space.id)}
          className="w-full rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {isOccupied ? 'No se puede deshabilitar una plaza ocupada' : isDisabled ? 'Habilitar plaza' : 'Deshabilitar plaza'}
        </button>
      </section>
    </div>
  );
}
