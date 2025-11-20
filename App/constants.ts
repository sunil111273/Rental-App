import { Rental } from './types';

export const MOCK_RENTALS: Rental[] = [
  {
    id: '1',
    title: 'Modern Downtown Loft',
    price: 3200,
    location: 'Downtown District, Seattle',
    beds: 1,
    baths: 1.5,
    sqft: 950,
    type: 'Apartment',
    imageUrl: 'https://picsum.photos/seed/loft1/800/600',
    isFeatured: true,
    description: 'Experience city living at its finest in this open-concept loft featuring exposed brick walls and floor-to-ceiling windows.',
    amenities: ['Gym', 'Rooftop', 'Concierge']
  },
  {
    id: '2',
    title: 'Cozy Craftsman Bungalow',
    price: 2800,
    location: 'Greenwood, Portland',
    beds: 3,
    baths: 2,
    sqft: 1800,
    type: 'House',
    imageUrl: 'https://picsum.photos/seed/bungalow2/800/600',
    isFeatured: true,
    description: 'A charming craftsman style home with a renovated kitchen and a large backyard perfect for gardening.',
    amenities: ['Garden', 'Fireplace', 'Pet Friendly']
  },
  {
    id: '3',
    title: 'Luxury Waterfront Villa',
    price: 8500,
    location: 'Bay Area, San Francisco',
    beds: 4,
    baths: 4,
    sqft: 3500,
    type: 'Villa',
    imageUrl: 'https://picsum.photos/seed/villa3/800/600',
    isFeatured: true,
    description: 'Stunning waterfront property with private dock access, infinity pool, and panoramic bay views.',
    amenities: ['Pool', 'Dock', 'Smart Home', 'Wine Cellar']
  },
  {
    id: '4',
    title: 'Minimalist Studio',
    price: 1900,
    location: 'Arts District, Los Angeles',
    beds: 0,
    baths: 1,
    sqft: 600,
    type: 'Condo',
    imageUrl: 'https://picsum.photos/seed/studio4/800/600',
    isFeatured: false,
    description: 'Efficient and stylish studio walking distance to galleries and cafes. Perfect for young professionals.',
    amenities: ['Security', 'Parking']
  },
  {
    id: '5',
    title: 'Suburban Family Home',
    price: 3500,
    location: 'Bellevue, WA',
    beds: 4,
    baths: 2.5,
    sqft: 2400,
    type: 'House',
    imageUrl: 'https://picsum.photos/seed/suburb5/800/600',
    isFeatured: false,
    description: 'Spacious family home located in a top-rated school district with easy access to parks.',
    amenities: ['Garage', 'HVAC', 'Backyard']
  },
  {
    id: '6',
    title: 'Historic Brownstone',
    price: 4200,
    location: 'Back Bay, Boston',
    beds: 2,
    baths: 2,
    sqft: 1400,
    type: 'Apartment',
    imageUrl: 'https://picsum.photos/seed/brownstone6/800/600',
    isFeatured: true,
    description: 'Classic architectural details meet modern luxury in this beautifully preserved brownstone apartment.',
    amenities: ['Hardwood Floors', 'High Ceilings', 'Walk-in Closet']
  }
];