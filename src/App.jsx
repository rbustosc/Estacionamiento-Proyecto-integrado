import { useState } from 'react';
import AppHeader from './Components/AppHeader.jsx';
import AlertsBanner from './Components/AlertsBanner.jsx';
import AlertsView from './Components/AlertRecords.jsx';
import DashboardView from './Components/DashboardView.jsx';
import GuestsView from './Components/GuestsView.jsx';
import LoginView from './Components/LoginView.jsx';
import SpaceStatusModal from './Components/SpaceStatusModal.jsx';
import SuspiciousActivityModal from './Components/SuspiciousActivityModal.jsx';
import ToastMessage from './Components/ToastMessage.jsx';
import TrafficFlowView from './Components/TrafficFlowView.jsx';
import useParkingManager from './Hooks/useParkingManager.js';

export default function App() {
  const [demoSession, setDemoSession] = useState(false);

  if (!demoSession) {
    return <LoginView onDemoLogin={() => setDemoSession(true)} />;
  }

  return <ParkingWorkspace onLogout={() => setDemoSession(false)} />;
}

function ParkingWorkspace({ onLogout }) {
  const parking = useParkingManager();

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800">
      <AppHeader
        activeTab={parking.activeTab}
        onTabChange={parking.setActiveTab}
        onSimulateEntry={parking.simulateValidEntry}
        onSimulateExit={parking.simulateVehicleExit}
        onSimulateDeniedAccess={parking.simulateUnauthorizedAccess}
        inactiveKeyAttempts={parking.inactiveKeyAttempts}
        alarmsMuted={parking.alarmsMuted}
        onToggleAlarmsMuted={parking.toggleAlarmsMuted}
        onLogout={onLogout}
        activeAlertsCount={parking.activeAlertsCount}
      />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        <AlertsBanner
          alerts={parking.currentAlarm
            ? parking.alerts.filter(alert => alert.id !== parking.currentAlarm.id)
            : parking.alerts}
          onAcknowledge={parking.acknowledgeAlert}
        />

        {parking.activeTab === 'dashboard' && (
          <DashboardView
            spaces={parking.spaces}
            kpis={parking.kpis}
            highestOccupancy={parking.highestOccupancy}
            logs={parking.filteredLogs}
            logFilter={parking.logFilter}
            onLogFilterChange={parking.setLogFilter}
            searchTerm={parking.searchTerm}
            onSearchChange={parking.setSearchTerm}
            onSelectSpace={parking.setSelectedSpaceId}
            alerts={parking.alerts}
            onAcknowledgeAlert={parking.acknowledgeAlert}
          />
        )}

        {parking.activeTab === 'guests' && (
          <GuestsView
            guests={parking.guests}
            spaces={parking.spaces}
            parkingCapacity={parking.spaces.length}
            onAddGuest={parking.addManualGuest}
          />
        )}

        {parking.activeTab === 'traffic' && (
          <TrafficFlowView
            logs={parking.filteredLogs}
            logFilter={parking.logFilter}
            onLogFilterChange={parking.setLogFilter}
            searchTerm={parking.searchTerm}
            onSearchChange={parking.setSearchTerm}
          />
        )}
        {parking.activeTab === 'alerts' && (
          <AlertsView alerts={parking.alerts} onAcknowledge={parking.acknowledgeAlert} />
        )}
      </main>

      <SpaceStatusModal
        space={parking.selectedSpace}
        onClose={() => parking.setSelectedSpaceId(null)}
        onToggleDisabled={parking.toggleSpaceDisabled}
      />
      <SuspiciousActivityModal
        alarm={parking.alarmsMuted ? null : parking.currentAlarm}
        onAcknowledge={parking.acknowledgeAlert}
        onSilence={parking.toggleAlarmsMuted}
      />
      <ToastMessage toast={parking.toast} />
    </div>
  );
}
