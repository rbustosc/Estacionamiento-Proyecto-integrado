const spaceStatusClasses = {
  available: {
    card: 'border-emerald-400 bg-emerald-50/70 hover:bg-emerald-50',
    badge: 'bg-emerald-200/80 text-emerald-900',
    label: 'Disponible',
  },
  occupied: {
    card: 'border-rose-400 bg-rose-50/80 hover:bg-rose-50',
    badge: 'bg-rose-200/80 text-rose-900',
    label: 'Ocupada',
  },
  disabled: {
    card: 'border-slate-400 border-dashed bg-slate-100 hover:bg-slate-200/70',
    badge: 'bg-slate-200 text-slate-700',
    label: 'Deshabilitada',
  },
};

export default function ParkingGrid({ spaces, onSelectSpace }) {
  return (
    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
      {spaces.map(space => {
        const style = spaceStatusClasses[space.status];
        return (
          <button
            key={space.id}
            type="button"
            onClick={() => onSelectSpace(space.id)}
            aria-label={`Plaza ${space.id}, ${style.label}`}
            className={`flex min-h-[112px] flex-col justify-between rounded-xl border-2 p-3.5 text-left transition hover:shadow-md ${style.card}`}
          >
            <div className="flex w-full items-center justify-between gap-1">
              <span className="text-sm font-extrabold text-slate-900">{space.id}</span>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${style.badge}`}>{style.label}</span>
            </div>
            <div className="my-1.5">
              <p className="text-sm font-bold tracking-wide text-slate-800">{space.plate || '— — — —'}</p>
              <p className="truncate text-[11px] text-slate-600">
                {space.guest
                  ? `${space.guest}${space.roomNumber ? ` · Hab. ${space.roomNumber}` : ''}`
                  : space.status === 'disabled'
                    ? 'Fuera de servicio'
                    : space.zone}
              </p>
            </div>
            <div className="w-full border-t border-slate-200/60 pt-1 text-[10px] text-slate-500">
              {space.entryTime ? `Ingreso ${space.entryTime}` : space.status === 'disabled' ? 'Deshabilitada' : 'Libre'}
            </div>
          </button>
        );
      })}
    </div>
  );
}
