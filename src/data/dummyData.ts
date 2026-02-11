export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  fallbackImage?: string;
  vegetarian: boolean;
  preparationTime: number;
  available: boolean;
  bestseller?: boolean;
  loyaltyPoints?: number;
  tags?: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface Order {
  id: string;
  customer: string;
  items: Array<{ itemId: string; quantity: number; itemName: string; price: number }>;
  table: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'served' | 'paid';
  total: number;
  specialInstructions?: string;
  createdAt: string;
  date?: string;
}

export interface Admin {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
}

export const categories: Category[] = [
  { id: '1', name: 'Appetizers', icon: '🥗', description: 'Fresh starters & snacks' },
  { id: '2', name: 'North Indian', icon: '🍛', description: 'Traditional North Indian' },
  { id: '3', name: 'South Indian', icon: '🥘', description: 'Authentic South Indian' },
  { id: '4', name: 'Chinese', icon: '🥡', description: 'Indo-Chinese fusion' },
  { id: '5', name: 'Pizzas & Pasta', icon: '🍕', description: 'Italian favorites' },
  { id: '6', name: 'Biryani & Rice', icon: '🍚', description: 'Aromatic rice dishes' },
  { id: '7', name: 'Beverages', icon: '🥤', description: 'Fresh drinks' },
  { id: '8', name: 'Desserts', icon: '🍰', description: 'Sweet treats' },
  { id: '9', name: 'Quick Bites', icon: '🍔', description: 'Fast favorites' },
];

export const menuItems: MenuItem[] = [
  { id: '1', name: 'Vegetable Spring Rolls', description: 'Crispy rolls filled with fresh vegetables and herbs', price: 150, category: 'Appetizers', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 12, available: true, bestseller: true, loyaltyPoints: 15, tags: ['crispy', 'vegan'] },
  { id: '2', name: 'Paneer Tikka', description: 'Grilled cottage cheese marinated in spices and yogurt', price: 200, category: 'Appetizers', image: 'https://images.unsplash.com/photo-1544025162-d76694cb3abb?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 15, available: true, bestseller: true, loyaltyPoints: 20, tags: ['grilled', 'spicy'] },
  { id: '3', name: 'Chicken Tikka', description: 'Tender chicken pieces marinated and grilled to perfection', price: 220, category: 'Appetizers', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop', vegetarian: false, preparationTime: 18, available: true, loyaltyPoints: 22, tags: ['grilled', 'non-veg'] },
  { id: '4', name: 'Vegetable Samosa', description: 'Golden fried pastry with spiced potato and pea filling', price: 80, category: 'Appetizers', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 10, available: true, loyaltyPoints: 8, tags: ['fried', 'spicy'] },
  { id: '5', name: 'Butter Chicken', description: 'Tender chicken in rich, creamy tomato-based sauce', price: 280, category: 'North Indian', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70951?w=400&h=300&fit=crop', vegetarian: false, preparationTime: 20, available: true, bestseller: true, loyaltyPoints: 28, tags: ['creamy', 'non-veg'] },
  { id: '6', name: 'Paneer Butter Masala', description: 'Soft paneer in aromatic butter and cream sauce', price: 250, category: 'North Indian', image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 18, available: true, bestseller: true, loyaltyPoints: 25, tags: ['creamy', 'vegetarian'] },
  { id: '7', name: 'Chicken Tikka Masala', description: 'Grilled chicken in tomato and cream sauce', price: 290, category: 'North Indian', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop', vegetarian: false, preparationTime: 22, available: true, loyaltyPoints: 29, tags: ['non-veg', 'creamy'] },
  { id: '8', name: 'Chana Masala', description: 'Chickpeas in spiced tomato gravy', price: 180, category: 'North Indian', image: 'https://images.unsplash.com/photo-1585937421612-7b0b1e1f3f1c?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 15, available: true, loyaltyPoints: 18, tags: ['vegan', 'spicy'] },
  { id: '9', name: 'Naan Bread', description: 'Soft, fluffy traditional Indian bread', price: 60, category: 'North Indian', image: 'https://images.unsplash.com/photo-1585937421612-7b0b1e1f3f1b?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 8, available: true, loyaltyPoints: 6, tags: ['bread', 'plain'] },
  { id: '10', name: 'Garlic Naan', description: 'Naan topped with fresh garlic and herbs', price: 80, category: 'North Indian', image: 'https://images.unsplash.com/photo-1585937421612-7b0b1e1f3f1d?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 8, available: true, loyaltyPoints: 8, tags: ['bread', 'garlic'] },
  { id: '11', name: 'Masala Dosa', description: 'Crispy dosa filled with spiced potato and onions', price: 120, category: 'South Indian', image: 'https://images.unsplash.com/photo-1668023686472-d6b55f25d1cc?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 15, available: true, bestseller: true, loyaltyPoints: 12, tags: ['crispy', 'vegan'] },
  { id: '12', name: 'Butter Dosa', description: 'Rich dosa coated with ghee and served with sambar', price: 140, category: 'South Indian', image: 'https://images.unsplash.com/photo-1585937421612-7b0b1e1f3f1b?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 18, available: true, loyaltyPoints: 14, tags: ['rich', 'buttery'] },
  { id: '13', name: 'Paneer Dosa', description: 'Crispy dosa with paneer and vegetable filling', price: 160, category: 'South Indian', image: 'https://images.unsplash.com/photo-1568023035726-f435a2a8e87a?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 16, available: true, loyaltyPoints: 16, tags: ['vegetarian', 'paneer'] },
  { id: '14', name: 'Chicken Dosa', description: 'Crispy dosa with seasoned chicken filling', price: 180, category: 'South Indian', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop', vegetarian: false, preparationTime: 20, available: true, loyaltyPoints: 18, tags: ['non-veg', 'spicy'] },
  { id: '15', name: 'Idli Sambar', description: 'Three fluffy idlis with sambar and chutney', price: 80, category: 'South Indian', image: 'https://images.unsplash.com/photo-1585937421612-7b0b1e1f3f1c?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 10, available: true, bestseller: true, loyaltyPoints: 8, tags: ['light', 'healthy'] },
  { id: '16', name: 'Uttapam', description: 'Thick pancake topped with onions and vegetables', price: 110, category: 'South Indian', image: 'https://images.unsplash.com/photo-1619201128406-6e1ed2a15fa4?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 12, available: true, loyaltyPoints: 11, tags: ['savory', 'crispy'] },
  { id: '17', name: 'Hakka Noodles', description: 'Stir-fried noodles with vegetables and soy sauce', price: 160, category: 'Chinese', image: 'https://images.unsplash.com/photo-1568023035726-f435a2a8e87b?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 12, available: true, bestseller: true, loyaltyPoints: 16, tags: ['noodles', 'vegan'] },
  { id: '18', name: 'Chicken Hakka Noodles', description: 'Hakka noodles with tender chicken pieces', price: 200, category: 'Chinese', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63d?w=400&h=300&fit=crop', vegetarian: false, preparationTime: 14, available: true, loyaltyPoints: 20, tags: ['noodles', 'non-veg'] },
  { id: '19', name: 'Schezwan Fried Rice', description: 'Spicy fried rice with vegetables and special sauce', price: 160, category: 'Chinese', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d08dbb?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 12, available: true, loyaltyPoints: 16, tags: ['rice', 'spicy'] },
  { id: '20', name: 'Chicken Fried Rice', description: 'Fried rice with diced chicken and vegetables', price: 190, category: 'Chinese', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63e?w=400&h=300&fit=crop', vegetarian: false, preparationTime: 13, available: true, loyaltyPoints: 19, tags: ['rice', 'non-veg'] },
  { id: '21', name: 'Mongolian Chicken', description: 'Spicy chicken with peppers and onions', price: 240, category: 'Chinese', image: 'https://images.unsplash.com/photo-1628840897595-8c979e59a28b?w=400&h=300&fit=crop', vegetarian: false, preparationTime: 15, available: true, loyaltyPoints: 24, tags: ['non-veg', 'spicy'] },
  { id: '22', name: 'Margherita Pizza', description: 'Classic pizza with fresh mozzarella and tomato', price: 220, category: 'Pizzas & Pasta', image: 'https://images.unsplash.com/photo-1628840897595-8c979e59a28c?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 16, available: true, loyaltyPoints: 22, tags: ['pizza', 'cheese'] },
  { id: '23', name: 'Paneer Tikka Pizza', description: 'Pizza topped with paneer tikka and vegetables', price: 280, category: 'Pizzas & Pasta', image: 'https://images.unsplash.com/photo-1628840897595-8c979e59a28d?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 18, available: true, loyaltyPoints: 28, tags: ['pizza', 'paneer'] },
  { id: '24', name: 'Chicken Pepperoni Pizza', description: 'Pizza with chicken, pepperoni and cheese', price: 300, category: 'Pizzas & Pasta', image: 'https://images.unsplash.com/photo-1628840897595-8c979e59a28e?w=400&h=300&fit=crop', vegetarian: false, preparationTime: 18, available: true, loyaltyPoints: 30, tags: ['pizza', 'non-veg'] },
  { id: '25', name: 'Penne Pasta Alfredo', description: 'Creamy pasta with parmesan cheese sauce', price: 240, category: 'Pizzas & Pasta', image: 'https://images.unsplash.com/photo-1628840897595-8c979e59a28f?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 14, available: true, loyaltyPoints: 24, tags: ['pasta', 'creamy'] },
  { id: '26', name: 'Chicken Pasta Marinara', description: 'Pasta with chicken in tomato sauce', price: 260, category: 'Pizzas & Pasta', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop', vegetarian: false, preparationTime: 15, available: true, loyaltyPoints: 26, tags: ['pasta', 'non-veg'] },
  { id: '27', name: 'Vegetable Biryani', description: 'Fragrant rice with mixed vegetables and spices', price: 200, category: 'Biryani & Rice', image: 'https://images.unsplash.com/photo-1633808348714-3bc4ea10dd8c?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 20, available: true, bestseller: true, loyaltyPoints: 20, tags: ['rice', 'spicy'] },
  { id: '28', name: 'Chicken Biryani', description: 'Aromatic rice with tender chicken pieces', price: 240, category: 'Biryani & Rice', image: 'https://images.unsplash.com/photo-1585937421162-71ec8ba53706?w=400&h=300&fit=crop', vegetarian: false, preparationTime: 22, available: true, bestseller: true, loyaltyPoints: 24, tags: ['rice', 'non-veg'] },
  { id: '29', name: 'Mutton Biryani', description: 'Premium biryani with tender mutton', price: 280, category: 'Biryani & Rice', image: 'https://images.unsplash.com/photo-1596040299635-9d5810e90f6a?w=400&h=300&fit=crop', vegetarian: false, preparationTime: 25, available: true, loyaltyPoints: 28, tags: ['rice', 'non-veg', 'premium'] },
  { id: '30', name: 'Paneer Fried Rice', description: 'Fried rice with paneer cubes and vegetables', price: 190, category: 'Biryani & Rice', image: 'https://images.unsplash.com/photo-1603894526202-b1b4fa72f6e5?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 12, available: true, loyaltyPoints: 19, tags: ['rice', 'vegetarian'] },
  { id: '31', name: 'Masala Tea', description: 'Traditional Indian spiced tea with milk', price: 30, category: 'Beverages', image: 'https://images.unsplash.com/photo-1563382013-74190cb1b896?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 5, available: true, loyaltyPoints: 3, tags: ['hot', 'tea'] },
  { id: '32', name: 'Fresh Mango Shake', description: 'Refreshing mango shake with ice cream', price: 120, category: 'Beverages', image: 'https://images.unsplash.com/photo-1590080876005-cd09489ffd8d?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 5, available: true, loyaltyPoints: 12, tags: ['cold', 'fruity'] },
  { id: '33', name: 'Strawberry Smoothie', description: 'Creamy strawberry smoothie with yogurt', price: 110, category: 'Beverages', image: 'https://images.unsplash.com/photo-1590080893903-42a8e5a1b6b1?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 5, available: true, loyaltyPoints: 11, tags: ['cold', 'fruit'] },
  { id: '34', name: 'Iced Lemon Tea', description: 'Refreshing cold lemon tea', price: 50, category: 'Beverages', image: 'https://images.unsplash.com/photo-1544432415-f4e641322d33?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 3, available: true, loyaltyPoints: 5, tags: ['cold', 'refreshing'] },
  { id: '35', name: 'Coffee', description: 'Rich, aromatic coffee', price: 80, category: 'Beverages', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 5, available: true, loyaltyPoints: 8, tags: ['hot', 'coffee'] },
  { id: '36', name: 'Gulab Jamun', description: 'Soft milk balls in sugary syrup', price: 80, category: 'Desserts', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 8, available: true, loyaltyPoints: 8, tags: ['sweet', 'traditional'] },
  { id: '37', name: 'Kheer', description: 'Creamy rice pudding with cardamom', price: 70, category: 'Desserts', image: 'https://images.unsplash.com/photo-1599599810694-f3ee39e00e43?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 10, available: true, loyaltyPoints: 7, tags: ['sweet', 'traditional'] },
  { id: '38', name: 'Brownie Sundae', description: 'Warm chocolate brownie with ice cream', price: 150, category: 'Desserts', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9588?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 8, available: true, bestseller: true, loyaltyPoints: 15, tags: ['sweet', 'chocolate'] },
  { id: '39', name: 'Cheesecake', description: 'Creamy New York style cheesecake', price: 180, category: 'Desserts', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9589?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 5, available: true, loyaltyPoints: 18, tags: ['sweet', 'cake'] },
  { id: '40', name: 'Classic Pasta', description: 'Creamy pasta with herbs and parmesan', price: 210, category: 'Quick Bites', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 14, available: true, loyaltyPoints: 21, tags: ['pasta', 'creamy'] },
  { id: '41', name: 'Cheesy Pizza', description: 'Loaded cheese pizza with fresh basil', price: 240, category: 'Quick Bites', image: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 16, available: true, loyaltyPoints: 24, tags: ['pizza', 'cheese'] },
  { id: '42', name: 'Veg Noodles', description: 'Stir-fried noodles with vegetables', price: 170, category: 'Quick Bites', image: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 12, available: true, loyaltyPoints: 17, tags: ['noodles', 'veg'] },
  { id: '43', name: 'Chilli Paneer', description: 'Paneer tossed in spicy chili sauce', price: 220, category: 'Quick Bites', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 15, available: true, loyaltyPoints: 22, tags: ['spicy', 'paneer'] },
  { id: '44', name: 'Crispy Burger', description: 'Crunchy burger with fresh lettuce and sauce', price: 180, category: 'Quick Bites', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop', vegetarian: false, preparationTime: 12, available: true, loyaltyPoints: 18, tags: ['burger', 'crispy'] },
  { id: '45', name: 'French Fries', description: 'Golden fries with seasoning', price: 120, category: 'Quick Bites', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 8, available: true, loyaltyPoints: 12, tags: ['fries', 'crispy'] },
  { id: '46', name: 'Grilled Sandwich', description: 'Toasted sandwich with cheese and veggies', price: 140, category: 'Quick Bites', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 10, available: true, loyaltyPoints: 14, tags: ['sandwich', 'toasted'] },
  { id: '47', name: 'Steamed Momos', description: 'Soft momos served with spicy dip', price: 150, category: 'Quick Bites', image: 'https://images.unsplash.com/photo-1496521821757-a6efb92a4c1f?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 12, available: true, loyaltyPoints: 15, tags: ['momos', 'steamed'] },
  { id: '48', name: 'Spring Roll', description: 'Crispy spring roll with mixed vegetables', price: 130, category: 'Quick Bites', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop', vegetarian: true, preparationTime: 10, available: true, loyaltyPoints: 13, tags: ['crispy', 'snack'] },
];

export const initialOrders: Order[] = [
  { id: 'ORD001', customer: 'Rahul Kumar', items: [{ itemId: '5', quantity: 2, itemName: 'Butter Chicken', price: 280 }, { itemId: '31', quantity: 1, itemName: 'Masala Tea', price: 30 }], table: 5, status: 'preparing', total: 590, createdAt: new Date().toISOString(), date: new Date().toLocaleDateString() },
  { id: 'ORD002', customer: 'Priya Singh', items: [{ itemId: '15', quantity: 1, itemName: 'Idli Sambar', price: 80 }, { itemId: '32', quantity: 1, itemName: 'Fresh Mango Shake', price: 120 }], table: 3, status: 'ready', total: 200, specialInstructions: 'Low sugar in mango shake', createdAt: new Date().toISOString(), date: new Date().toLocaleDateString() },
  { id: 'ORD003', customer: 'Arjun Patel', items: [{ itemId: '27', quantity: 1, itemName: 'Vegetable Biryani', price: 200 }, { itemId: '2', quantity: 1, itemName: 'Paneer Tikka', price: 200 }], table: 7, status: 'pending', total: 400, createdAt: new Date().toISOString(), date: new Date().toLocaleDateString() },
];

export const adminCredentials: Admin[] = [
  { id: '1', name: 'Admin User', email: 'admin@greenrestro.com', phone: '9876543210', password: 'admin123' },
];

export const tables = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  capacity: i % 4 === 0 ? 4 : i % 3 === 0 ? 6 : i % 2 === 0 ? 2 : 8,
  occupied: Math.random() > 0.6,
}));
