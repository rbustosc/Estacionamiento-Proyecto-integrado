export function registerManualGuest({
  owner,
  roomNumber,
  plate,
  spaceId,
  spaces,
  guestId,
  time,
}) {
  const normalizedOwner = String(owner || '').trim();
  const normalizedRoomNumber = String(roomNumber || '').trim();
  const normalizedPlate = String(plate || '').trim().toUpperCase() || null;

  if (!normalizedOwner || !normalizedRoomNumber) {
    return { success: false, error: 'missing-guest-details' };
  }

  const targetSpace = normalizedPlate
    ? spaces.find(space => space.id === spaceId && space.status === 'available')
    : null;

  if (normalizedPlate && !targetSpace) {
    return { success: false, error: 'space-unavailable' };
  }

  const guest = {
    id: guestId,
    owner: normalizedOwner,
    roomNumber: normalizedRoomNumber,
    plate: normalizedPlate,
  };

  if (!normalizedPlate) {
    return { success: true, guest, spaces, log: null };
  }

  const entryTime = time.slice(0, 5);
  const updatedSpaces = spaces.map(space => (
    space.id === targetSpace.id
      ? {
          ...space,
          status: 'occupied',
          plate: normalizedPlate,
          guest: normalizedOwner,
          roomNumber: normalizedRoomNumber,
          entryTime,
        }
      : space
  ));
  const log = {
    id: guestId,
    time,
    plate: normalizedPlate,
    origin: `${normalizedOwner} · Hab. ${normalizedRoomNumber} · Ingreso manual en plaza ${targetSpace.id}`,
    gate: 'Portón Principal',
    status: 'Autorizado',
    type: 'Ingreso manual',
  };

  return { success: true, guest, spaces: updatedSpaces, log, spaceId: targetSpace.id };
}
