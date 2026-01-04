export interface PinLocation {
  id: string;
  name: string;
  coordinates: [number, number]; // [longitude, latitude]
  region: 'luzon' | 'visayas' | 'mindanao';
}

export const PIN_LOCATIONS: PinLocation[] = [
  // Luzon (10 cities)
  {
    id: 'manila',
    name: 'Manila',
    coordinates: [120.9842, 14.5995],
    region: 'luzon',
  },
  {
    id: 'quezon-city',
    name: 'Quezon City',
    coordinates: [121.0437, 14.6760],
    region: 'luzon',
  },
  {
    id: 'baguio',
    name: 'Baguio',
    coordinates: [120.5960, 16.4023],
    region: 'luzon',
  },
  {
    id: 'laoag',
    name: 'Laoag',
    coordinates: [120.5936, 18.1985],
    region: 'luzon',
  },
  {
    id: 'tuguegarao',
    name: 'Tuguegarao',
    coordinates: [121.7330, 17.6132],
    region: 'luzon',
  },
  {
    id: 'angeles-city',
    name: 'Angeles City',
    coordinates: [120.5887, 15.1450],
    region: 'luzon',
  },
  {
    id: 'olongapo',
    name: 'Olongapo',
    coordinates: [120.2834, 14.8292],
    region: 'luzon',
  },
  {
    id: 'batangas-city',
    name: 'Batangas City',
    coordinates: [121.0565, 13.7565],
    region: 'luzon',
  },
  {
    id: 'legazpi',
    name: 'Legazpi',
    coordinates: [123.7438, 13.1391],
    region: 'luzon',
  },
  {
    id: 'naga',
    name: 'Naga',
    coordinates: [123.1889, 13.6218],
    region: 'luzon',
  },

  // Visayas (6 cities)
  {
    id: 'cebu-city',
    name: 'Cebu City',
    coordinates: [123.8854, 10.3157],
    region: 'visayas',
  },
  {
    id: 'iloilo-city',
    name: 'Iloilo City',
    coordinates: [122.5621, 10.7202],
    region: 'visayas',
  },
  {
    id: 'bacolod',
    name: 'Bacolod',
    coordinates: [122.9563, 10.6840],
    region: 'visayas',
  },
  {
    id: 'tacloban',
    name: 'Tacloban',
    coordinates: [124.9564, 11.2543],
    region: 'visayas',
  },
  {
    id: 'dumaguete',
    name: 'Dumaguete',
    coordinates: [123.3078, 9.3068],
    region: 'visayas',
  },
  {
    id: 'tagbilaran',
    name: 'Tagbilaran',
    coordinates: [123.8498, 9.6470],
    region: 'visayas',
  },

  // Mindanao (6 cities)
  {
    id: 'davao-city',
    name: 'Davao City',
    coordinates: [125.4553, 7.1907],
    region: 'mindanao',
  },
  {
    id: 'zamboanga-city',
    name: 'Zamboanga City',
    coordinates: [122.0790, 6.9214],
    region: 'mindanao',
  },
  {
    id: 'cagayan-de-oro',
    name: 'Cagayan de Oro',
    coordinates: [124.6319, 8.4542],
    region: 'mindanao',
  },
  {
    id: 'general-santos',
    name: 'General Santos',
    coordinates: [125.1716, 6.1164],
    region: 'mindanao',
  },
  {
    id: 'butuan',
    name: 'Butuan',
    coordinates: [125.5341, 8.9475],
    region: 'mindanao',
  },
  {
    id: 'cotabato-city',
    name: 'Cotabato City',
    coordinates: [124.2464, 7.2047],
    region: 'mindanao',
  },
];
