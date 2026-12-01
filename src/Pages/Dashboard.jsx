import AlertsBanner from '../Components/AlertsBanner.jsx';
import DashboardView from '../Components/DashboardView.jsx';
import SpaceStatusModal from '../Components/SpaceStatusModal.jsx';
import ToastMessage from '../Components/ToastMessage.jsx';
import useParkingManager from '../Hooks/useParkingManager.js';

export default function Dashboard() {
  const parking = useParkingManager();

  return (
    <div className="min-h-screen bg-slate-100 p-4 text-slate-800 sm:p-6">
      <main className="mx-auto max-w-7xl space-y-6">
        <AlertsBanner alerts={parking.alerts} onAcknowledge={parking.acknowledgeAlert} />
        <DashboardView
          spaces={parking.spaces}
          kpis={parking.kpis}
          highestFlow={parking.highestFlow}
          logs={parking.filteredLogs}
          logFilter={parking.logFilter}
          onLogFilterChange={parking.setLogFilter}
          searchTerm={parking.searchTerm}
          onSearchChange={parking.setSearchTerm}
          onSelectSpace={parking.setSelectedSpaceId}
        />
      </main>
      <SpaceStatusModal
        space={parking.selectedSpace}
        onClose={() => parking.setSelectedSpaceId(null)}
        onToggleDisabled={parking.toggleSpaceDisabled}
      />
      <ToastMessage toast={parking.toast} />
    </div>
  );
}
