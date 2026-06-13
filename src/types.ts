export interface MenuItem {
  id: string;
  name: string;
  category: 'drinks' | 'desserts' | 'eats' | 'shisha';
  price: string;
  description: string;
  image: string;
  tags?: string[];
  attributes?: string[];
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  comment: string;
  avatar: string;
  source: 'Google Maps' | 'Verified Guest';
}

export interface CafeSpace {
  id: string;
  title: string;
  description: string;
  badge: string;
  features: string[];
  image: string;
}

export interface DeskBooking {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  deskType: string;
  notes?: string;
  createdAt: string;
}
