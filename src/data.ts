import { MenuItem, Review, CafeSpace } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Specialty Coffee & Drinks
  {
    id: 'm1',
    name: 'Iced V60 Pour-Over',
    category: 'drinks',
    price: '$7.50',
    description: 'Single-origin Ethiopian Yirgacheffe coffee beans, precision brewed over ice. Features vibrant notes of jasmine, bergamot, and sweet citrus.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop',
    tags: ['Specialty Coffee', 'Single Origin'],
    attributes: ['Origin: Ethiopia', 'Brew Type: V60', 'Notes: Floral & Citrus']
  },
  {
    id: 'm2',
    name: 'Spark Signature Cold Brew',
    category: 'drinks',
    price: '$6.50',
    description: 'Slow-steeped for 20 hours with our house dark roast blend, infused with a hint of natural sweet vanilla cream.',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600&auto=format&fit=crop',
    tags: ['Cold Infusion', 'In-House'],
    attributes: ['Caffeine: High', 'Steep Time: 20hrs', 'Taste: Cocoa Smooth']
  },
  {
    id: 'm3',
    name: 'Pistachio Spanish Latte',
    category: 'drinks',
    price: '$8.00',
    description: 'Double shot of rich espresso with silky textured milk, premium organic pistachio butter sauce, and condensed milk.',
    image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fc9f?q=80&w=600&auto=format&fit=crop',
    tags: ['Hot or Iced', 'Best Seller'],
    attributes: ['Espresso: Double shot', 'Milk: Barista Grade', 'Nuts: Real Pistachio']
  },

  // Premium Shisha
  {
    id: 's1',
    name: 'The Spark Emperor Blend',
    category: 'shisha',
    price: '$28.00',
    description: 'Our premier house shisha blend. Curated Russian tobacco leaves infused with sweet frozen peach, fresh red berries, and frosty ice.',
    image: 'https://images.unsplash.com/photo-1527137341206-1a2ab838e751?q=80&w=600&auto=format&fit=crop',
    tags: ['Signature', 'Smooth Cloud'],
    attributes: ['Tobacco: Premium Russian', 'Setup: Custom Glass Pipe', 'Cooling: Ice Chamber Included']
  },
  {
    id: 's2',
    name: 'Exotic Love Affair',
    category: 'shisha',
    price: '$24.00',
    description: 'Tropical paradise in every puff. Sweet passion fruit mixed with sour melon, mint leaves, and a touch of ripe watermelon.',
    image: 'https://images.unsplash.com/photo-1604537466158-719b1972feb8?q=80&w=600&auto=format&fit=crop',
    tags: ['Fruity', 'Light'],
    attributes: ['Tobacco: Blonde Leaf', 'Setup: Modern Stem', 'Purity: High Filtered']
  },

  // Gourmet Desserts
  {
    id: 'd1',
    name: 'Signature Strawberry Cheesecake',
    category: 'desserts',
    price: '$9.50',
    description: 'An exceptionally smooth, velvety cheesecake with a crunchy speculoos crust, topped with rich homemade organic strawberry reduction and fresh glaze.',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?q=80&w=600&auto=format&fit=crop',
    tags: ['Chef Special', 'Freshly Baked'],
    attributes: ['Crust: Speculoos cookie', 'Topping: Fresh Strawberries', 'Texture: Air-Whipped']
  },
  {
    id: 'd2',
    name: 'Belgian Molten Lava Cake',
    category: 'desserts',
    price: '$11.00',
    description: 'Decadent dark Belgian chocolate cake with a velvety warm chocolate center, served with a scoop of gourmet Tahitian bean vanilla gelato.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop',
    tags: ['Warm Serve', 'Chocolate Lovers'],
    attributes: ['Cocoa: 72% Dark Belgian', 'Server Time: 12 mins', 'Gelato: Included']
  },

  // Hearty Food Portions
  {
    id: 'e1',
    name: 'Spark Wagyu Sliders Trio',
    category: 'eats',
    price: '$22.00',
    description: 'Three high-grade Wagyu beef sliders on toasted buttery brioche buns, melted vintage English cheddar, caramelized onions, and our special house sauce.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop',
    tags: ['Premium Meat', 'Satisfying Portion'],
    attributes: ['Beef: 100% Wagyu', 'Buns: Brioche (Freshly Baked)', 'Sides: Seasoned wedges']
  },
  {
    id: 'e2',
    name: 'Creamy Truffle & Wild Mushroom Pasta',
    category: 'eats',
    price: '$18.50',
    description: 'Perfectly al dente rigatoni tossed with a rich, velvety black truffle cream sauce, slow-sautéed oyster and portobello mushrooms, finished with fresh Parmigiano-Reggiano.',
    image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?q=80&w=600&auto=format&fit=crop',
    tags: ['Truffle', 'Vegetarian Friendly'],
    attributes: ['Type: Rigatoni', 'Oil: Italian White Truffle', 'Cheese: 24-Month Aged']
  }
];

export const CAFE_SPACES: CafeSpace[] = [
  {
    id: 'sp_study',
    title: 'Silent Study & Co-working Haven',
    description: 'A fully soundproofed sanctuary designed for intense focus, deep work, or quiet study. Equipped with individual warm workspace lighting, ergonomic seating, secure lockers, and ultra high-speed fiber Wi-Fi.',
    badge: 'Study Lounge',
    features: ['High-Speed 500Mbps Fiber Wi-Fi', 'Silent Zone Policy (No Calls)', 'Dedicated Charging Ports', 'Individual Desk Bookings'],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'sp_terrace',
    title: 'Skyview Garden Terrace',
    description: 'An open-air lush rooftop patio designed for breezy afternoon catchups, sunset vistas, and our premier evening shisha lounge sessions set against beautiful ambient festoon lighting.',
    badge: 'Outdoor Space',
    features: ['Panoramic Skyline Views', 'Lush Green Wall Elements', 'Heated Outdoor Seating', 'Live Vinyl DJ (Weekends)'],
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'sp_indoor',
    title: 'The Mid-Century Velvet Lounge',
    description: 'Rich velvet sofas, polished walnut details, and conversational seating arrangements make the indoor main hall perfect for hearty family dinners, casual business coffee chats, or late-night dessert dates.',
    badge: 'Indoor Bistro',
    features: ['Premium Acoustic Management', 'Cozy Fireplace Corner', 'Group Dining Setup Enabled', 'Bespoke Art Installations'],
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600&auto=format&fit=crop'
  }
];

export const GOOGLE_REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Ahmad Rafiq',
    rating: 5,
    date: '1 week ago',
    comment: 'The absolute best V60 specialty coffee in town! Tastes very crisp and floral, just like it should. The strawberry cheesecake was light and buttery, not overly sweet. Staff is extremely polite and know their coffee origins.',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop',
    source: 'Google Maps'
  },
  {
    id: 'r2',
    name: 'Sarah Coleman',
    rating: 5,
    date: '2 weeks ago',
    comment: 'As a university student, finding the Silent Study Zone here was a lifesaver. Fast Wi-Fi, fully silent, and power outlets on every single desk. I got more work done here in 3 hours than in a library! The food portions are also very generous.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
    source: 'Google Maps'
  },
  {
    id: 'r3',
    name: 'Marcus Sterling',
    rating: 5,
    date: '3 days ago',
    comment: 'Beautiful terrace garden! The Shisha quality is premium - very clean setup, large smooth clouds, and the coal is replaced on time by the hosting staff. We paired it with the Wagyu sliders which were incredibly juicy. 10/10 venue with parking.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop',
    source: 'Google Maps'
  },
  {
    id: 'r4',
    name: 'Layla Al-Mansoor',
    rating: 5,
    date: '1 month ago',
    comment: 'Having a secure, dedicated parking empty lot right next to the café is a huge blessing in this neighborhood. Indoor lounge is spectacularly curated with jazz music playing at the perfect background volume. Highly recommend!',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
    source: 'Verified Guest'
  }
];

export const STUDY_DESK_TYPES = [
  { id: 'desk-single', name: 'Premium Solo Desk', description: 'With adjustable mood lamp, high-speed Ethernet socket, and back-supporting ergonomic seat.' },
  { id: 'desk-booth', name: 'Focus Privacy Pod', description: 'Semi-enclosed visual noise shield with charging docks, cup cold holder, and dimmable lighting.' },
  { id: 'desk-couch', name: 'Cozy Creative Lounge Study Side', description: 'Comfortable accent sofa with movable laptop stand, natural sunlight access.' }
];

export const STUDY_TIME_SLOTS = [
  '08:00 AM - 11:00 AM',
  '11:00 AM - 02:00 PM',
  '02:00 PM - 05:00 PM',
  '05:00 PM - 08:00 PM',
  '08:00 PM - 11:00 PM'
];

export const CONTACT_INFO = {
  phone: '+1 (555) 772-7567', // Spark Café Phone
  whatsapp: '+15557727567',
  address: '42 Amberwood Boulevard, Spark District, SP 108',
  email: 'hello@sparkcafebistro.com',
  instagram: '@spark.bistrocafeshi',
  facebook: 'spark.bistrocafeshi',
  hoursWeekday: '08:00 AM - Midnight',
  hoursWeekend: '08:00 AM - 02:00 AM',
  parkingInfo: 'Complimentary private gate parking for all our cafe patrons (with electric charging ports available)'
};
