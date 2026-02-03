
import { Property } from './types';

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Villa Moderna Premium',
    price: 850000,
    location: 'Zona Exclusiva Norte, Madrid',
    beds: 4,
    baths: 3,
    sqft: 2500,
    image: 'https://picsum.photos/id/101/800/600',
    type: 'Villa',
    featured: true
  },
  {
    id: '2',
    title: 'Penthouse Skyline',
    price: 1200000,
    location: 'Centro Histórico, Barcelona',
    beds: 3,
    baths: 2,
    sqft: 1800,
    image: 'https://picsum.photos/id/122/800/600',
    type: 'Apartment'
  },
  {
    id: '3',
    title: 'Casa Bosque Tranquilo',
    price: 640000,
    location: 'Sierra de Guadarrama',
    beds: 5,
    baths: 4,
    sqft: 3200,
    image: 'https://picsum.photos/id/145/800/600',
    type: 'House'
  },
  {
    id: '4',
    title: 'Loft Minimalista Industrial',
    price: 450000,
    location: 'Poblenou, Barcelona',
    beds: 1,
    baths: 1,
    sqft: 950,
    image: 'https://picsum.photos/id/155/800/600',
    type: 'Apartment'
  }
];

export const COLORS = {
  primary: '#3498db',
  secondary: '#2c3e50',
  accent: '#f39c12',
  web3: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
};
