import { useMemo, useState } from 'react';
import { Search, UserPlus, Users } from 'lucide-react';

export default function GuestsView({ guests, spaces, parkingCapacity, onAddGuest }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [plate, setPlate] = useState('');
  const [selectedSpaceId, setSelectedSpaceId] = useState('');
  const availableParkingSpaces = spaces.filter(space => space.status === 'available');
  const filteredGuests = useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase();
    if (!query) return guests;

    return guests.filter(guest => (
      guest.owner.toLocaleLowerCase().includes(query)
      || (guest.plate || '').toLocaleLowerCase().includes(query)
    ));
  }, [guests, searchTerm]);

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-4">
        <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
          <UserPlus className="h-5 w-5 text-blue-600" />
          Registro manual de huésped
        </h2>
        <p className="mb-4 mt-1 text-xs text-slate-500">
          Para registrar una llegada autorizada cuando no se recibe automáticamente desde Opera Cloud.
        </p>
        <form
          onSubmit={onAddGuest}
          onReset={() => {
            setPlate('');
            setSelectedSpaceId('');
          }}
          className="space-y-3.5"
        >
          <div>
            <label htmlFor="manual-guest-name" className="mb-1 block text-xs font-semibold text-slate-700">
              Nombre del huésped *
            </label>
            <input
              id="manual-guest-name"
              name="owner"
              type="text"
              required
              placeholder="Ej.: María Fernanda López"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="manual-guest-room" className="mb-1 block text-xs font-semibold text-slate-700">
              Número de habitación *
            </label>
            <input
              id="manual-guest-room"
              name="roomNumber"
              type="text"
              required
              placeholder="Ej.: 402"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="manual-guest-plate" className="mb-1 block text-xs font-semibold text-slate-700">
              Patente (opcional)
            </label>
            <input
              id="manual-guest-plate"
              name="plate"
              type="text"
              placeholder="Solo si ingresó en vehículo"
              value={plate}
              onChange={event => {
                const nextPlate = event.target.value;
                setPlate(nextPlate);
                if (!nextPlate.trim()) setSelectedSpaceId('');
              }}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm uppercase focus:border-blue-600 focus:outline-none"
            />
            <p
              aria-live="polite"
              className={`mt-1 text-[11px] ${availableParkingSpaces.length > 0 ? 'text-slate-500' : 'font-medium text-rose-600'}`}
            >
              Plazas disponibles: <strong>{availableParkingSpaces.length}</strong> de {parkingCapacity}.
              {availableParkingSpaces.length === 0 && ' No se pueden registrar ingresos con vehículo hasta que se libere una plaza.'}
            </p>
            {plate.trim() && (
              <div className="mt-2">
                <label htmlFor="manual-guest-space" className="mb-1 block text-xs font-semibold text-slate-700">
                  Plaza que ocupará *
                </label>
                <select
                  id="manual-guest-space"
                  name="spaceId"
                  required
                  disabled={availableParkingSpaces.length === 0}
                  value={selectedSpaceId}
                  onChange={event => setSelectedSpaceId(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none disabled:bg-slate-100"
                >
                  <option value="">Selecciona una plaza disponible</option>
                  {availableParkingSpaces.map(space => (
                    <option key={space.id} value={space.id}>{space.id} · {space.zone}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
          <button type="submit" className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
            Registrar llegada autorizada
          </button>
        </form>
        <p className="mt-3 text-[11px] text-slate-500">
          Sin patente, se registra al huésped sin ocupar estacionamiento. Si ingresó en vehículo, selecciona manualmente la plaza que ocupará.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-8">
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Users className="h-5 w-5 text-blue-600" />
              Consulta de huéspedes
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Consulta el nombre, la habitación y la patente registrada, si corresponde.
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            {filteredGuests.length} de {guests.length} huéspedes
          </span>
        </div>

        <label htmlFor="guest-search" className="relative mb-4 block">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            id="guest-search"
            type="search"
            value={searchTerm}
            onChange={event => setSearchTerm(event.target.value)}
            placeholder="Buscar por nombre o patente..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-blue-500 focus:outline-none"
          />
        </label>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr>
                <th className="border-b border-slate-200 px-3 py-3 text-xs uppercase text-slate-500">Huésped</th>
                <th className="border-b border-slate-200 px-3 py-3 text-xs uppercase text-slate-500">Habitación</th>
                <th className="border-b border-slate-200 px-3 py-3 text-xs uppercase text-slate-500">Patente registrada</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredGuests.map(guest => (
                <tr key={guest.id} className="hover:bg-slate-50/80">
                  <td className="px-3 py-3 font-medium text-slate-800">{guest.owner}</td>
                  <td className="px-3 py-3 font-mono text-xs text-slate-600">{guest.roomNumber || 'No informada'}</td>
                  <td className="px-3 py-3 font-bold text-slate-900">{guest.plate || 'Sin vehículo registrado'}</td>
                </tr>
              ))}
              {filteredGuests.length === 0 && (
                <tr>
                  <td colSpan="3" className="px-3 py-10 text-center text-sm text-slate-500">
                    No se encontraron huéspedes que coincidan con la búsqueda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
