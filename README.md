# 🌿 Green Restro - Restaurant Management System

A modern, full-featured restaurant management system frontend built with React, TypeScript, and Tailwind CSS. This application provides both customer-facing features and a comprehensive admin panel for restaurant management.

## Features

### 👥 Customer Features
- **Authentication System**: OTP-based login with demo mode
- **Menu Browsing**: Category-based menu display with search and filters
- **Shopping Cart**: Add items, manage quantities, apply coupon codes
- **Order Placement**: Select tables, add special instructions, view real-time pricing
- **Order Tracking**: View order status and history
- **Loyalty Points**: Earn and redeem points on orders
- **User Profile**: Manage account information and preferences

### 👨‍💼 Admin Features
- **Dashboard**: Real-time statistics and key metrics
- **Order Management**: Track, update, and manage all orders
- **Menu Management**: Add, edit, and delete menu items
- **Inventory Management**: Track stock levels and low-stock alerts
- **Analytics & Reports**: Revenue trends, order analytics, and sales insights

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Charts**: Recharts
- **Icons**: Lucide React
- **State Management**: React Context API

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   cd restro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173`

### Building for Production
```bash
npm run build
npm run preview
```

## Default Login Credentials

### Customer Login
- **Phone**: Any 10 digits (e.g., 9876543210)
- **OTP**: `123456` (demo OTP)
- Automatically creates user profile on first login

### Admin Login
- **Email**: `admin@greenrestro.com`
- **Password**: `admin123`

## Project Structure

```
src/
├── pages/
│   ├── LoginPage.tsx                 # Login page with customer & admin tabs
│   ├── customer/
│   │   ├── CustomerHome.tsx          # Menu browsing & home page
│   │   ├── CartPage.tsx              # Shopping cart with checkout
│   │   ├── OrderConfirmationPage.tsx # Order confirmation
│   │   ├── OrderHistoryPage.tsx      # Past orders & tracking
│   │   └── ProfilePage.tsx           # User profile & preferences
│   └── admin/
│       ├── AdminDashboard.tsx        # Admin dashboard with KPIs
│       ├── AdminOrdersPage.tsx       # Order management
│       ├── AdminMenuPage.tsx         # Menu item management
│       ├── AdminInventoryPage.tsx    # Inventory & stock tracking
│       └── AdminAnalyticsPage.tsx    # Analytics & reports
├── components/                       # Reusable components
├── context/
│   └── AuthContext.tsx              # Authentication context
├── data/
│   └── dummyData.ts                 # Sample data & interfaces
├── App.tsx                          # Main app with routing
└── index.css                        # Tailwind CSS configuration
```

## Key Features in Detail

### Login & Authentication
- Switch between customer and admin modes
- OTP verification for customers
- Email/password for admin
- Persistent session via localStorage
- Automatic role-based routing

### Customer Portal
- **Menu Categories**: Dosa, Idli, Uttapam, Chutney, Drinks, Combo
- **Search & Filters**: Find items by name or category
- **Smart Cart**: 
  - Add/remove items
  - Apply coupon codes (Demo: `SAVE10`)
  - Redeem loyalty points
  - Select dining tables
  - Special instructions for orders
- **Order Tracking**: Real-time status updates
- **Loyalty System**: Earn points on every order, redeem for discounts

### Admin Dashboard
- **Real-time Metrics**:
  - Today's revenue
  - Order count & pending orders
  - Active table occupancy
  - Low stock alerts
  
- **Order Management**:
  - Filter by status (Pending, Confirmed, Preparing, Ready, Served, Paid)
  - Update order status
  - View detailed order information
  - Delete orders

- **Menu Management**:
  - Add/edit/delete menu items
  - Mark items as bestseller
  - Toggle availability
  - Manage item categories
  - Search and filter items

- **Inventory Management**:
  - Track stock levels
  - Low stock alerts
  - Calculate inventory value
  - Update quantities

- **Analytics**:
  - Weekly revenue trends (Line chart)
  - Order status distribution (Pie chart)
  - Top selling items (Bar chart)
  - Detailed item performance table

## Color Palette

- **Primary**: Orange (#F97316)
- **Background**: Off-white (#FFFAEF)
- **Success**: Green
- **Warning**: Yellow
- **Error**: Red

## Dummy Data Included

- **12+ Menu Items** across 6 categories
- **20 Dining Tables** with varying capacities
- **3 Sample Orders** with different statuses
- **Admin Credentials** for testing

## Demo Features

- **OTP-less Login**: Enter any 10 digits, confirm with `123456`
- **Realistic UI**: Modern design inspired by Zomato/Swiggy
- **Full Functionality**: All features work with local data
- **Responsive Design**: Mobile-first approach
- **Real-time Updates**: Status changes reflect immediately

## Future Enhancements

- Backend API integration (Node.js/Express)
- Real payment gateway integration
- SMS notifications for OTP
- Push notifications for order updates
- Multi-language support
- Advanced analytics
- Employee management
- Reservation system

## Development Notes

- All data is stored in localStorage for persistence
- No backend API calls (frontend-only demo)
- Suitable for prototyping and testing UI/UX
- Ready for backend integration

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for Chetta's Dosa restaurant. All rights reserved.

## Support

For issues or suggestions, please contact the development team.

---

**Last Updated**: February 2026
**Version**: 1.0.0
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
