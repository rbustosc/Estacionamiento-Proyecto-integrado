export const PARKING_SECURITY_EVENT = 'parking:security-event';

export const SECURITY_EVENT_TYPES = Object.freeze({
  UNIDENTIFIED_FOLLOWING_VEHICLE: 'unidentified-following-vehicle',
  PEDESTRIAN_ENTRY: 'pedestrian-entry',
});

const supportedEventTypes = new Set(Object.values(SECURITY_EVENT_TYPES));

export function reportParkingSecurityEvent(type, details = {}) {
  if (!supportedEventTypes.has(type)) {
    throw new RangeError(`Unsupported parking security event: ${type}`);
  }
  if (typeof window === 'undefined') {
    throw new Error('Parking security events can only be reported in a browser.');
  }

  window.dispatchEvent(new CustomEvent(PARKING_SECURITY_EVENT, {
    detail: { type, ...details },
  }));
}
