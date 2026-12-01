import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import AccessHistory from './AccessHistory.jsx';
import GuestsView from './GuestsView.jsx';
import ToastMessage from './ToastMessage.jsx';
import useParkingManager from '../Hooks/useParkingManager.js';

afterEach(cleanup);

function ParkingRegistrationIntegration() {
  const parking = useParkingManager();

  return (
    <>
      <output aria-label="Plazas disponibles">{parking.kpis.available}</output>
      <output aria-label="Plazas ocupadas">{parking.kpis.occupied}</output>
      <GuestsView
        guests={parking.guests}
        spaces={parking.spaces}
        parkingCapacity={parking.spaces.length}
        onAddGuest={parking.addManualGuest}
      />
      <AccessHistory
        logs={parking.filteredLogs}
        filter={parking.logFilter}
        onFilterChange={parking.setLogFilter}
        searchTerm={parking.searchTerm}
        onSearchChange={parking.setSearchTerm}
      />
      <ToastMessage toast={parking.toast} />
    </>
  );
}

describe('manual guest registration integration', () => {
  it('registers a vehicle in the selected space and updates availability and access history', async () => {
    const user = userEvent.setup();
    render(<ParkingRegistrationIntegration />);

    expect(screen.getByLabelText('Plazas disponibles').textContent).toBe('8');
    expect(screen.getByLabelText('Plazas ocupadas').textContent).toBe('4');

    await user.type(screen.getByLabelText('Nombre del huésped *'), 'María López');
    await user.type(screen.getByLabelText('Número de habitación *'), '402');
    await user.type(screen.getByLabelText('Patente (opcional)'), 'abcd-12');
    await user.selectOptions(screen.getByLabelText('Plaza que ocupará *'), 'A-02');
    await user.click(screen.getByRole('button', { name: 'Registrar llegada autorizada' }));

    expect(screen.getByText('María López')).toBeTruthy();
    expect(screen.getAllByText('ABCD-12').length).toBe(2);
    expect(screen.getByLabelText('Plazas disponibles').textContent).toBe('7');
    expect(screen.getByLabelText('Plazas ocupadas').textContent).toBe('5');
    expect(screen.getByText(/Ingreso manual en plaza A-02/)).toBeTruthy();
    expect(screen.getByText(/Portón Principal · Ingreso manual/)).toBeTruthy();
    expect(screen.getByText(/ocupa la plaza seleccionada A-02/)).toBeTruthy();
  });

  it('registers a guest without a vehicle without changing occupancy or adding an access log', async () => {
    const user = userEvent.setup();
    render(<ParkingRegistrationIntegration />);

    await user.type(screen.getByLabelText('Nombre del huésped *'), 'Huésped sin auto');
    await user.type(screen.getByLabelText('Número de habitación *'), '505');
    await user.click(screen.getByRole('button', { name: 'Registrar llegada autorizada' }));

    expect(screen.getByText('Huésped sin auto')).toBeTruthy();
    expect(screen.getByLabelText('Plazas disponibles').textContent).toBe('8');
    expect(screen.getByLabelText('Plazas ocupadas').textContent).toBe('4');
    expect(screen.queryByText('Ingreso manual')).toBeNull();
    expect(screen.getByText(/registrada sin vehículo/)).toBeTruthy();
  });
});
