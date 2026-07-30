export type VehicleCategory =
  | 'Sedan' |'SUV' |'Truck' |'Coupe' |'Convertible' |'Hatchback' |'Minivan' |'Electric';

export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  category: VehicleCategory;
  color: string;
  colorHex: string;
  price: number;
  quantity: number;
  vin: string;
  mileage: number;
  addedDate: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  joinedDate: string;
  lastLogin: string;
}

export function getStockStatus(quantity: number): StockStatus {
  if (quantity === 0) return 'Out of Stock';
  if (quantity <= 2) return 'Low Stock';
  return 'In Stock';
}

// Backend integration point: replace with GET /api/vehicles
export const MOCK_VEHICLES: Vehicle[] = [
  {
    id: 'veh-001',
    make: 'Toyota',
    model: 'Camry',
    year: 2024,
    category: 'Sedan',
    color: 'Midnight Black',
    colorHex: '#1a1a1a',
    price: 28500,
    quantity: 5,
    vin: '1HGCM82633A004352',
    mileage: 0,
    addedDate: '2026-01-15',
  },
  {
    id: 'veh-002',
    make: 'Honda',
    model: 'CR-V',
    year: 2024,
    category: 'SUV',
    color: 'Platinum White',
    colorHex: '#f0f0f0',
    price: 34200,
    quantity: 3,
    vin: '2T1BURHE0JC043821',
    mileage: 0,
    addedDate: '2026-01-18',
  },
  {
    id: 'veh-003',
    make: 'Ford',
    model: 'F-150',
    year: 2024,
    category: 'Truck',
    color: 'Race Red',
    colorHex: '#c0392b',
    price: 42800,
    quantity: 2,
    vin: '1FTEX1EP9JFB12345',
    mileage: 0,
    addedDate: '2026-01-20',
  },
  {
    id: 'veh-004',
    make: 'BMW',
    model: '3 Series',
    year: 2025,
    category: 'Sedan',
    color: 'Alpine White',
    colorHex: '#f8f8f8',
    price: 52400,
    quantity: 1,
    vin: 'WBA8E9G50GNT43210',
    mileage: 0,
    addedDate: '2026-02-01',
  },
  {
    id: 'veh-005',
    make: 'Tesla',
    model: 'Model Y',
    year: 2025,
    category: 'Electric',
    color: 'Pearl White',
    colorHex: '#e8e8e8',
    price: 47990,
    quantity: 4,
    vin: '5YJ3E1EA4JF000123',
    mileage: 0,
    addedDate: '2026-02-05',
  },
  {
    id: 'veh-006',
    make: 'Chevrolet',
    model: 'Silverado',
    year: 2024,
    category: 'Truck',
    color: 'Summit White',
    colorHex: '#fafafa',
    price: 39500,
    quantity: 0,
    vin: '1GCNRCED0HZ123456',
    mileage: 0,
    addedDate: '2026-02-08',
  },
  {
    id: 'veh-007',
    make: 'Jeep',
    model: 'Wrangler',
    year: 2024,
    category: 'SUV',
    color: 'Sarge Green',
    colorHex: '#5a6b3a',
    price: 38900,
    quantity: 6,
    vin: '1C4HJXEG0JW123789',
    mileage: 0,
    addedDate: '2026-02-10',
  },
  {
    id: 'veh-008',
    make: 'Audi',
    model: 'A4',
    year: 2025,
    category: 'Sedan',
    color: 'Navarra Blue',
    colorHex: '#1a3a6b',
    price: 48600,
    quantity: 2,
    vin: 'WAUENAF40HN012345',
    mileage: 0,
    addedDate: '2026-02-12',
  },
  {
    id: 'veh-009',
    make: 'Hyundai',
    model: 'Tucson',
    year: 2024,
    category: 'SUV',
    color: 'Shimmering Silver',
    colorHex: '#a8a9ad',
    price: 29800,
    quantity: 7,
    vin: '5NMZWDAE5JH123456',
    mileage: 0,
    addedDate: '2026-02-15',
  },
  {
    id: 'veh-010',
    make: 'Mazda',
    model: 'MX-5 Miata',
    year: 2025,
    category: 'Convertible',
    color: 'Soul Red Crystal',
    colorHex: '#8b1a1a',
    price: 33500,
    quantity: 1,
    vin: 'JM1NDAD71J0123456',
    mileage: 0,
    addedDate: '2026-02-18',
  },
  {
    id: 'veh-011',
    make: 'Volkswagen',
    model: 'Golf GTI',
    year: 2024,
    category: 'Hatchback',
    color: 'Pure Grey',
    colorHex: '#7f8c8d',
    price: 31200,
    quantity: 3,
    vin: '3VW217AU0JM123456',
    mileage: 0,
    addedDate: '2026-02-20',
  },
  {
    id: 'veh-012',
    make: 'Chrysler',
    model: 'Pacifica',
    year: 2024,
    category: 'Minivan',
    color: 'Ceramic Grey',
    colorHex: '#9e9e9e',
    price: 36700,
    quantity: 0,
    vin: '2C4RC1BG8JR123456',
    mileage: 0,
    addedDate: '2026-02-22',
  },
  {
    id: 'veh-013',
    make: 'Ford',
    model: 'Mustang',
    year: 2025,
    category: 'Coupe',
    color: 'Grabber Blue',
    colorHex: '#1565c0',
    price: 44900,
    quantity: 2,
    vin: '1FA6P8CF5J5123456',
    mileage: 0,
    addedDate: '2026-03-01',
  },
  {
    id: 'veh-014',
    make: 'Toyota',
    model: 'RAV4',
    year: 2024,
    category: 'SUV',
    color: 'Magnetic Gray',
    colorHex: '#5d6d7e',
    price: 31400,
    quantity: 8,
    vin: '2T3BFREV0JW123456',
    mileage: 0,
    addedDate: '2026-03-05',
  },
  {
    id: 'veh-015',
    make: 'Rivian',
    model: 'R1T',
    year: 2025,
    category: 'Electric',
    color: 'Forest Green',
    colorHex: '#2d5016',
    price: 69900,
    quantity: 1,
    vin: '7FCTGAAA8NE000001',
    mileage: 0,
    addedDate: '2026-03-10',
  },
];

export const MOCK_USERS: User[] = [
  {
    id: 'usr-001',
    name: 'Marcus Webb',
    email: 'marcus.webb@autolot.com',
    password: 'hashed_admin_pw',
    role: 'admin',
    joinedDate: '2025-09-01',
    lastLogin: '2026-07-29',
  },
  {
    id: 'usr-002',
    name: 'Priya Nair',
    email: 'priya.nair@autolot.com',
    password: 'hashed_user_pw',
    role: 'user',
    joinedDate: '2025-10-15',
    lastLogin: '2026-07-28',
  },
  {
    id: 'usr-003',
    name: 'Devon Carter',
    email: 'devon.carter@autolot.com',
    password: 'hashed_user_pw',
    role: 'user',
    joinedDate: '2025-11-03',
    lastLogin: '2026-07-27',
  },
  {
    id: 'usr-004',
    name: 'Sofia Reyes',
    email: 'sofia.reyes@autolot.com',
    password: 'hashed_user_pw',
    role: 'user',
    joinedDate: '2026-01-12',
    lastLogin: '2026-07-29',
  },
  {
    id: 'usr-005',
    name: 'James Okafor',
    email: 'james.okafor@autolot.com',
    password: 'hashed_admin_pw',
    role: 'admin',
    joinedDate: '2025-09-15',
    lastLogin: '2026-07-25',
  },
];

export const PURCHASE_ACTIVITY = [
  { day: 'Mon', purchases: 3 },
  { day: 'Tue', purchases: 7 },
  { day: 'Wed', purchases: 4 },
  { day: 'Thu', purchases: 9 },
  { day: 'Fri', purchases: 12 },
  { day: 'Sat', purchases: 15 },
  { day: 'Sun', purchases: 6 },
];

export const STOCK_BY_CATEGORY = [
  { category: 'Sedan', units: 13 },
  { category: 'SUV', units: 24 },
  { category: 'Truck', units: 2 },
  { category: 'Electric', units: 5 },
  { category: 'Coupe', units: 2 },
  { category: 'Hatchback', units: 3 },
  { category: 'Convertible', units: 1 },
  { category: 'Minivan', units: 0 },
];

// Auth mock credentials
export const DEMO_CREDENTIALS = [
  {
    role: 'Admin',
    email: 'marcus.webb@autolot.com',
    password: 'Admin@AutoLot2026',
  },
  {
    role: 'Sales Rep',
    email: 'priya.nair@autolot.com',
    password: 'Sales@AutoLot2026',
  },
];

export const VEHICLE_CATEGORIES: VehicleCategory[] = [
  'Sedan',
  'SUV',
  'Truck',
  'Coupe',
  'Convertible',
  'Hatchback',
  'Minivan',
  'Electric',
];

export const VEHICLE_MAKES = [
  'Toyota',
  'Honda',
  'Ford',
  'BMW',
  'Tesla',
  'Chevrolet',
  'Jeep',
  'Audi',
  'Hyundai',
  'Mazda',
  'Volkswagen',
  'Chrysler',
  'Rivian',
];