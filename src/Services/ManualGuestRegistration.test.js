import assert from 'node:assert/strict';
import test from 'node:test';
import { registerManualGuest } from './ManualGuestRegistration.js';

const spaces = [
  { id: 'A-01', status: 'occupied', plate: 'OLD-01' },
  { id: 'A-02', status: 'available', plate: null },
  { id: 'A-03', status: 'disabled', plate: null },
];

const registration = overrides => registerManualGuest({
  owner: '  María López ',
  roomNumber: ' 402 ',
  plate: ' abcd-12 ',
  spaceId: 'A-02',
  spaces,
  guestId: 123,
  time: '14:22:10',
  ...overrides,
});

test('registers a vehicle in the manually selected available space', () => {
  const result = registration({});

  assert.equal(result.success, true);
  assert.equal(result.guest.owner, 'María López');
  assert.equal(result.guest.plate, 'ABCD-12');
  assert.equal(result.spaceId, 'A-02');
  assert.deepEqual(result.spaces[1], {
    id: 'A-02',
    status: 'occupied',
    plate: 'ABCD-12',
    guest: 'María López',
    roomNumber: '402',
    entryTime: '14:22',
  });
  assert.equal(result.log.status, 'Autorizado');
  assert.equal(spaces[1].status, 'available');
});

test('registers a guest without a vehicle without changing spaces or creating an access log', () => {
  const result = registration({ plate: '', spaceId: '' });

  assert.equal(result.success, true);
  assert.equal(result.guest.plate, null);
  assert.equal(result.spaces, spaces);
  assert.equal(result.log, null);
});

test('rejects a vehicle when the selected space is occupied or disabled', () => {
  for (const spaceId of ['A-01', 'A-03']) {
    const result = registration({ spaceId });

    assert.deepEqual(result, { success: false, error: 'space-unavailable' });
  }
});

test('rejects a vehicle when no space was selected', () => {
  assert.deepEqual(
    registration({ spaceId: '' }),
    { success: false, error: 'space-unavailable' }
  );
});

test('rejects registration without guest name or room number', () => {
  assert.deepEqual(
    registration({ owner: ' ', roomNumber: '' }),
    { success: false, error: 'missing-guest-details' }
  );
});
