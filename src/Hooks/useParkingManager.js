import { useEffect, useMemo, useState } from 'react';
import {
  highestOccupancyHour,
  initialGuests,
  initialLogs,
  initialSpaces,
  simulatedGuests,
} from '../Services/MockParkingService.js';
import {
  PARKING_SECURITY_EVENT,
  SECURITY_EVENT_TYPES,
} from '../Services/ParkingSecurityEvents.js';
import { registerManualGuest } from '../Services/ManualGuestRegistration.js';

const getCurrentTime = () => new Date().toTimeString().split(' ')[0];

export default function useParkingManager() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [spaces, setSpaces] = useState(initialSpaces);
  const [guests, setGuests] = useState(initialGuests);
  const [logs, setLogs] = useState(initialLogs);
  const [alerts, setAlerts] = useState([]);
  const [alarmsMuted, setAlarmsMuted] = useState(false);
  const [inactiveKeyAttempts, setInactiveKeyAttempts] = useState(0);
  const [inactiveKeyAlarmTriggered, setInactiveKeyAlarmTriggered] = useState(false);
  const [selectedSpaceId, setSelectedSpaceId] = useState(null);
  const [logFilter, setLogFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return undefined;
    const timeoutId = window.setTimeout(() => setToast(null), 3800);
    return () => window.clearTimeout(timeoutId);
  }, [toast]);

  const selectedSpace = spaces.find(space => space.id === selectedSpaceId) || null;

  const kpis = useMemo(() => {
    const available = spaces.filter(space => space.status === 'available').length;
    const occupied = spaces.filter(space => space.status === 'occupied').length;
    const disabled = spaces.filter(space => space.status === 'disabled').length;
    const occupancyRate = spaces.length
      ? Math.round((occupied / spaces.length) * 100)
      : 0;
    return { available, occupied, disabled, occupancyRate };
  }, [spaces]);

  const filteredLogs = useMemo(() => {
    const normalizedSearch = searchTerm.toLowerCase();
    return logs.filter(log => {
      const matchesStatus = logFilter === 'all' || log.status === logFilter;
      const matchesSearch = `${log.plate || ''} ${log.origin}`
        .toLowerCase()
        .includes(normalizedSearch);
      return matchesStatus && matchesSearch;
    });
  }, [logs, logFilter, searchTerm]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const raiseSuspiciousActivityAlarm = ({ title, detail, eventId, time }) => {
    setAlerts(currentAlerts => [
      {
        id: eventId,
        time,
        title,
        detail,
        acknowledged: alarmsMuted,
        muted: alarmsMuted,
      },
      ...currentAlerts,
    ]);
  };

  useEffect(() => {
    const recordSecurityEvent = ({ title, detail, source }) => {
      const now = getCurrentTime();
      const eventId = Date.now();
      setLogs(currentLogs => [
        {
          id: eventId,
          time: now,
          plate: null,
          origin: detail,
          gate: 'Portón Principal',
          status: 'Alerta',
          type: `Detección ${source}`,
        },
        ...currentLogs,
      ]);
      setAlerts(currentAlerts => [
        {
          id: eventId,
          time: now,
          title,
          detail,
          acknowledged: alarmsMuted,
          muted: alarmsMuted,
        },
        ...currentAlerts,
      ]);
    };

    const handleSecurityEvent = event => {
      if (event.detail?.type === SECURITY_EVENT_TYPES.UNIDENTIFIED_FOLLOWING_VEHICLE) {
        const plate = String(event.detail.plate || '').trim();
        recordSecurityEvent({
          title: 'Segundo vehículo no identificado',
          detail: plate
            ? `La cámara ML detectó un segundo vehículo siguiendo al autorizado; no pudo validar la patente ${plate}.`
            : 'La cámara ML detectó un segundo vehículo siguiendo al autorizado sin identificar su patente.',
          source: 'vehicular',
        });
      } else if (event.detail?.type === SECURITY_EVENT_TYPES.PEDESTRIAN_ENTRY) {
        recordSecurityEvent({
          title: 'Persona detectada a pie en el portón',
          detail: 'La cámara ML detectó el ingreso de una persona caminando. Verifica si cuenta con autorización o si se trata de trabajo programado.',
          source: 'peatonal',
        });
      }
    };

    window.addEventListener(PARKING_SECURITY_EVENT, handleSecurityEvent);
    return () => window.removeEventListener(PARKING_SECURITY_EVENT, handleSecurityEvent);
  }, [alarmsMuted]);

  const recordRejectedEntry = (plate, reason) => {
    const now = getCurrentTime();
    const eventId = Date.now();

    setLogs(currentLogs => [
      {
        id: eventId,
        time: now,
        plate,
        origin: reason,
        gate: 'Portón Principal',
        status: 'Rechazado',
        type: 'Intento',
      },
      ...currentLogs,
    ]);
    return { id: eventId, time: now };
  };

  const simulateValidEntry = () => {
    const guest = simulatedGuests[Math.floor(Math.random() * simulatedGuests.length)];
    const plate = `${guest.plate.slice(0, 4)}-${Math.floor(10 + Math.random() * 89)}`;
    const targetSpace = spaces.find(space => space.status === 'available');
    if (!targetSpace) {
      recordRejectedEntry(plate, 'Estacionamiento completo: no hay plazas disponibles.');
      showToast('Acceso vehicular rechazado: no quedan plazas disponibles.', 'warning');
      return;
    }

    setInactiveKeyAttempts(0);
    setInactiveKeyAlarmTriggered(false);
    const now = getCurrentTime();
    const time = now.slice(0, 5);
    const eventId = Date.now();

    setSpaces(currentSpaces => currentSpaces.map(space => (
      space.id === targetSpace.id
        ? {
            ...space,
            status: 'occupied',
            plate,
            guest: guest.owner,
            roomNumber: guest.roomNumber,
            entryTime: time,
          }
        : space
    )));
    setLogs(currentLogs => [
      {
        id: eventId,
        time: now,
        plate,
        origin: `${guest.owner} · Hab. ${guest.roomNumber} · Llave de habitación validada`,
        gate: 'Portón Principal',
        status: 'Autorizado',
        type: 'Ingreso',
      },
      ...currentLogs,
    ]);
    showToast(`Ingreso autorizado: ${plate} ocupa automáticamente la plaza libre ${targetSpace.id}.`);
  };

  const simulateVehicleExit = () => {
    const targetSpace = [...spaces].reverse().find(space => space.status === 'occupied');
    if (!targetSpace) {
      showToast('No hay vehículos ocupando plazas actualmente.', 'warning');
      return;
    }

    const now = getCurrentTime();
    setSpaces(currentSpaces => currentSpaces.map(space => (
      space.id === targetSpace.id
        ? {
            ...space,
            status: 'available',
            plate: null,
            guest: null,
            roomNumber: null,
            entryTime: null,
          }
        : space
    )));
    setLogs(currentLogs => [
      {
        id: Date.now(),
        time: now,
        plate: targetSpace.plate,
        origin: `Salida desde la plaza ${targetSpace.id}`,
        gate: 'Portón Salida',
        status: 'Autorizado',
        type: 'Salida',
      },
      ...currentLogs,
    ]);
    showToast(`Salida registrada: plaza ${targetSpace.id} liberada.`);
  };

  const simulateUnauthorizedAccess = () => {
    const plate = `XX-${Math.floor(100 + Math.random() * 900)}`;
    const attemptNumber = inactiveKeyAttempts + 1;
    const reason = `Intento ${attemptNumber} de aproximación con llave magnética desactivada.`;
    const event = recordRejectedEntry(plate, reason);
    setInactiveKeyAttempts(attemptNumber);

    if (attemptNumber >= 5 && !inactiveKeyAlarmTriggered) {
      setInactiveKeyAlarmTriggered(true);
      raiseSuspiciousActivityAlarm({
        ...event,
        title: 'Cinco aproximaciones con una llave desactivada',
        detail: 'Se detectaron cinco o más intentos consecutivos con una llave magnética inactiva. Verifica la identidad en recepción.',
      });
      return;
    }

    if (!alarmsMuted) {
      showToast(`Llave inactiva detectada (${Math.min(attemptNumber, 5)}/5).`, 'warning');
    }
  };

  const addManualGuest = event => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const owner = String(formData.get('owner') || '').trim();
    const roomNumber = String(formData.get('roomNumber') || '').trim();
    const plate = String(formData.get('plate') || '').trim().toUpperCase() || null;
    const spaceId = String(formData.get('spaceId') || '').trim();
    const now = getCurrentTime();
    const result = registerManualGuest({
      owner,
      roomNumber,
      plate,
      spaceId,
      spaces,
      guestId: Date.now(),
      time: now,
    });

    if (!result.success) {
      showToast(
        result.error === 'missing-guest-details'
          ? 'El nombre del huésped y la habitación son obligatorios.'
          : 'Selecciona una plaza disponible para registrar el ingreso del vehículo.',
        result.error === 'missing-guest-details' ? 'error' : 'warning'
      );
      return;
    }

    setGuests(currentGuests => [result.guest, ...currentGuests]);
    if (result.log) {
      setSpaces(result.spaces);
      setLogs(currentLogs => [result.log, ...currentLogs]);
    }

    form.reset();
    showToast(
      result.guest.plate
        ? `Ingreso manual autorizado: ${result.guest.plate} ocupa la plaza seleccionada ${result.spaceId}.`
        : `Llegada autorizada de ${result.guest.owner} registrada sin vehículo.`
    );
  };

  const toggleSpaceDisabled = spaceId => {
    const targetSpace = spaces.find(space => space.id === spaceId);
    if (!targetSpace) return;
    if (targetSpace.status === 'occupied') {
      showToast('No se puede deshabilitar una plaza ocupada.', 'warning');
      return;
    }

    const nextStatus = targetSpace.status === 'disabled' ? 'available' : 'disabled';
    setSpaces(currentSpaces => currentSpaces.map(space => (
      space.id === spaceId
        ? {
            ...space,
            status: nextStatus,
            plate: null,
            guest: null,
            roomNumber: null,
            entryTime: null,
          }
        : space
    )));
    setSelectedSpaceId(null);
    showToast(
      nextStatus === 'disabled'
        ? `La plaza ${spaceId} fue deshabilitada.`
        : `La plaza ${spaceId} volvió a estar disponible.`,
      'info'
    );
  };

  const acknowledgeAlert = alertId => {
    setAlerts(currentAlerts => currentAlerts.map(alert => (
      alert.id === alertId ? { ...alert, acknowledged: true } : alert
    )));
  };

  const currentAlarm = alerts.find(alert => !alert.acknowledged) || null;

  const toggleAlarmsMuted = () => {
    if (!alarmsMuted) {
      setAlerts(currentAlerts => currentAlerts.map(alert => (
        alert.acknowledged ? alert : { ...alert, acknowledged: true, muted: true }
      )));
    }
    setAlarmsMuted(!alarmsMuted);
  };

  return {
    activeTab,
    setActiveTab,
    spaces,
    guests,
    alerts,
    currentAlarm,
    alarmsMuted,
    activeAlertsCount: alerts.filter(alert => !alert.acknowledged).length,
    inactiveKeyAttempts,
    selectedSpace,
    setSelectedSpaceId,
    logFilter,
    setLogFilter,
    searchTerm,
    setSearchTerm,
    toast,
    kpis,
    filteredLogs,
    highestOccupancy: {
      ...highestOccupancyHour,
      percentage: Math.round((highestOccupancyHour.occupiedSpaces / initialSpaces.length) * 100),
    },
    simulateValidEntry,
    simulateVehicleExit,
    simulateUnauthorizedAccess,
    addManualGuest,
    toggleSpaceDisabled,
    acknowledgeAlert,
    toggleAlarmsMuted,
  };
}
