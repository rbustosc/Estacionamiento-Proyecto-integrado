export const initialSpaces = [
  { id: 'A-01', zone: 'Zona General', status: 'occupied', plate: 'GHYT-42', guest: 'Carlos Mendoza', roomNumber: '402', entryTime: '12:15' },
  { id: 'A-02', zone: 'Zona General', status: 'available', plate: null, guest: null, roomNumber: null, entryTime: null },
  { id: 'A-03', zone: 'Zona General', status: 'available', plate: null, guest: null, roomNumber: null, entryTime: null },
  { id: 'A-04', zone: 'Zona General', status: 'occupied', plate: 'RTYU-19', guest: 'Valeria Soto', roomNumber: '310', entryTime: '13:40' },
  { id: 'A-05', zone: 'Zona General', status: 'available', plate: null, guest: null, roomNumber: null, entryTime: null },
  { id: 'A-06', zone: 'Zona General', status: 'available', plate: null, guest: null, roomNumber: null, entryTime: null },
  { id: 'B-01', zone: 'Zona General', status: 'occupied', plate: 'PLKJ-73', guest: 'Andrés Silva', roomNumber: '205', entryTime: '10:30' },
  { id: 'B-02', zone: 'Zona General', status: 'available', plate: null, guest: null, roomNumber: null, entryTime: null },
  { id: 'B-03', zone: 'Zona General', status: 'available', plate: null, guest: null, roomNumber: null, entryTime: null },
  { id: 'B-04', zone: 'Zona General', status: 'occupied', plate: 'ZXCV-11', guest: 'Elena Rojas', roomNumber: 'Personal', entryTime: '08:50' },
  { id: 'B-05', zone: 'Zona General', status: 'available', plate: null, guest: null, roomNumber: null, entryTime: null },
  { id: 'B-06', zone: 'Zona General', status: 'available', plate: null, guest: null, roomNumber: null, entryTime: null },
];

export const initialGuests = [
  { id: 1, plate: 'GHYT-42', owner: 'Carlos Mendoza', roomNumber: '402' },
  { id: 3, plate: 'RTYU-19', owner: 'Valeria Soto', roomNumber: '310' },
  { id: 4, plate: 'PLKJ-73', owner: 'Andrés Silva', roomNumber: '205' },
  { id: 5, plate: null, owner: 'Camila Navarro', roomNumber: '212' },
];

export const initialLogs = [
  { id: 101, time: '14:22:10', plate: 'RTYU-19', origin: 'Valeria Soto · Hab. 310', gate: 'Portón Principal', status: 'Autorizado', type: 'Ingreso' },
  { id: 102, time: '13:58:44', plate: 'MNBV-64', origin: 'Llave magnética inactiva · Check-out', gate: 'Portón Principal', status: 'Rechazado', type: 'Intento' },
  { id: 103, time: '12:15:03', plate: 'GHYT-42', origin: 'Carlos Mendoza · Hab. 402', gate: 'Portón Principal', status: 'Autorizado', type: 'Ingreso' },
  { id: 104, time: '10:30:19', plate: 'PLKJ-73', origin: 'Andrés Silva · Hab. 205', gate: 'Portón Norte', status: 'Autorizado', type: 'Ingreso' },
];

export const parkingCapacity = initialSpaces.length;

export const hourlyOccupancy = [
  { hour: '08:00', occupiedSpaces: 2 },
  { hour: '10:00', occupiedSpaces: 3 },
  { hour: '12:00', occupiedSpaces: 5 },
  { hour: '14:00', occupiedSpaces: 7 },
  { hour: '16:00', occupiedSpaces: 8 },
  { hour: '18:00', occupiedSpaces: 10 },
  { hour: '20:00', occupiedSpaces: 12 },
  { hour: '22:00', occupiedSpaces: 6 },
];

export const highestOccupancyHour = hourlyOccupancy.reduce((highest, current) =>
  current.occupiedSpaces > highest.occupiedSpaces ? current : highest
);

export const simulatedGuests = [
  { plate: 'HJKL-39', owner: 'Fernando Torres', roomNumber: '501' },
  { plate: 'QWER-82', owner: 'Camila Navarro', roomNumber: '212' },
  { plate: 'TYUI-14', owner: 'Sebastián Lagos', roomNumber: '308' },
  { plate: 'BNMQ-97', owner: 'Daniela Paz', roomNumber: '415' },
];
