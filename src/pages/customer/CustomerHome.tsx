import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { menuItems, categories } from '../../data/dummyData';
import { ShoppingCart, LogOut, User, Search, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface CartItem {
  itemId: string;
  quantity: number;
  itemName: string;
  price: number;
}

export const CustomerHomePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const categoryRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [showingBestsellers, setShowingBestsellers] = useState(true);
  const [categoryTop, setCategoryTop] = useState(0);
  const [contentTop, setContentTop] = useState(0);
  const primaryColor = '#C87316';
  const backgroundColor = '#FFFAEF';

  useEffect(() => {
    const updateLayout = () => {
      const headerHeight = headerRef.current?.offsetHeight ?? 0;
      const categoryHeight = categoryRef.current?.offsetHeight ?? 0;
      setCategoryTop(headerHeight);
      setContentTop(headerHeight + categoryHeight);
    };

    updateLayout();
    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, []);

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = !selectedCategory || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (item: typeof menuItems[0]) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    const existingItem = cart.find((ci) => ci.itemId === item.id);
    let newCart: CartItem[];

    if (existingItem) {
      newCart = cart.map((ci) =>
        ci.itemId === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
      );
    } else {
      newCart = [...cart, { itemId: item.id, quantity: 1, itemName: item.name, price: item.price }];
    }

    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const cartTotal = cart.length;

  return (
    <div className="min-h-screen" style={{ backgroundColor }}>
      {/* Header */}
      <header ref={headerRef} className="text-white fixed top-0 left-0 right-0 z-50 shadow-lg" style={{ backgroundColor: primaryColor }}>
        <div className="w-full px-4 py-3">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div className="flex items-center justify-between w-full md:w-auto">
              <h1 className="text-xl md:text-2xl font-bold">🌿 Green Restro</h1>
              <div className="flex md:hidden items-center gap-2">
                {isAuthenticated ? (
                  <>
                    <div className="flex items-center gap-2 bg-white text-gray-800 px-2 py-1 rounded-full text-xs">
                      <User className="w-3 h-3" />
                      <span className="font-semibold">{user?.name}</span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="bg-red-500 hover:bg-red-600 px-2 py-1 rounded text-xs"
                    >
                      <LogOut className="w-3 h-3" />
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => navigate('/login')}
                    className="bg-white/15 hover:bg-white/25 px-3 py-1 rounded text-xs"
                  >
                    Login
                  </button>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-3 w-full md:w-auto">
              {/* Search Bar */}
              <div className="flex items-center flex-1 md:w-96">
                <button
                  type="button"
                  aria-label="Search"
                  className="shrink-0 w-10 h-10 rounded-lg bg-white text-gray-800 flex items-center justify-center shadow-sm"
                  onClick={() => searchInputRef.current?.focus()}
                >
                  <Search className="w-5 h-5" />
                </button>
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search for dishes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-white/50 text-gray-800 text-sm bg-white placeholder-gray-400"
                />
              </div>
              
              <div className="hidden md:flex items-center gap-3">
                {isAuthenticated ? (
                  <>
                    <div className="flex items-center gap-2 bg-white text-gray-800 px-3 py-1.5 rounded-full">
                      <User className="w-4 h-4" />
                      <span className="text-sm font-semibold">{user?.name}</span>
                    </div>
                    <button
                      onClick={() => navigate('/customer/profile')}
                      className="text-white px-3 py-1.5 rounded transition hover:opacity-90 text-sm"
                      style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
                    >
                      Points: {user?.loyaltyPoints || 0}
                    </button>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded transition text-sm"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => navigate('/login')}
                    className="bg-white/15 hover:bg-white/25 text-white px-4 py-2 rounded transition text-sm"
                  >
                    Login
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Category Navbar - Sticky */}
      <div
        ref={categoryRef}
        className="bg-white fixed left-0 right-0 z-40 shadow-md border-b-2"
        style={{ top: categoryTop, borderBottomColor: primaryColor }}
      >
        <div className="w-full px-4 py-2">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            <style>{`.scrollbar-hide::-webkit-scrollbar { display: none; }`}</style>
            <button
              onClick={() => setSelectedCategory(null)}
              className="px-4 py-2 rounded-full font-medium whitespace-nowrap transition text-sm bg-gray-100 text-gray-800 hover:bg-gray-200 flex-shrink-0"
              style={
                selectedCategory === null
                  ? { backgroundColor: primaryColor, color: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }
                  : undefined
              }
            >
              All Items
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(selectedCategory === cat.name ? null : cat.name)}
                className="px-4 py-2 rounded-full font-medium whitespace-nowrap transition text-sm flex items-center gap-1.5 bg-gray-100 text-gray-800 hover:bg-gray-200 flex-shrink-0"
                style={
                  selectedCategory === cat.name
                    ? { backgroundColor: primaryColor, color: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }
                    : undefined
                }
              >
                <span>{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="w-full px-4" style={{ marginTop: contentTop, paddingBottom: '24px' }}>
        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
          <button
            onClick={() => navigate('/customer/menu')}
            className="bg-white rounded-lg p-3 shadow hover:shadow-md transition text-center border-l-4"
            style={{ borderLeftColor: primaryColor }}
          >
            <p className="text-2xl mb-1">🍽️</p>
            <p className="font-semibold text-gray-800 text-sm">Browse Menu</p>
          </button>
          <button
            onClick={() => navigate(isAuthenticated ? '/customer/cart' : '/login')}
            className="bg-white rounded-lg p-3 shadow hover:shadow-md transition text-center relative border-l-4"
            style={{ borderLeftColor: primaryColor }}
          >
            <p className="text-2xl mb-1">🛒</p>
            <p className="font-semibold text-gray-800 text-sm">Cart</p>
            {cartTotal > 0 && (
              <span
                className="absolute top-1 right-1 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold"
                style={{ backgroundColor: primaryColor }}
              >
                {cartTotal}
              </span>
            )}
          </button>
          <button
            onClick={() => navigate(isAuthenticated ? '/customer/orders' : '/login')}
            className="bg-white rounded-lg p-3 shadow hover:shadow-md transition text-center border-l-4"
            style={{ borderLeftColor: primaryColor }}
          >
            <p className="text-2xl mb-1">📋</p>
            <p className="font-semibold text-gray-800 text-sm">My Orders</p>
          </button>
          <button
            onClick={() => navigate('/customer/about')}
            className="bg-white rounded-lg p-3 shadow hover:shadow-md transition text-center border-l-4"
            style={{ borderLeftColor: primaryColor }}
          >
            <p className="text-2xl mb-1">ℹ️</p>
            <p className="font-semibold text-gray-800 text-sm">About</p>
          </button>
        </div>

        {/* Best Sellers Section */}
        <div className="mb-5">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800">⭐ Bestsellers</h2>
            <button
              onClick={() => setShowingBestsellers(!showingBestsellers)}
              className="font-medium flex items-center gap-1 hover:underline transition text-sm"
              style={{ color: primaryColor }}
            >
              {showingBestsellers ? 'Hide Bestsellers' : 'Show Bestsellers'}
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          {showingBestsellers && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-3">
              {menuItems
                .filter((item) => item.bestseller)
                .slice(0, 4)
                .map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-lg shadow hover:shadow-xl transition overflow-hidden hover:scale-105 transform"
                  >
                    <div className="bg-gray-200 p-0 h-40 flex items-center justify-center overflow-hidden relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const fallback =
                            item.fallbackImage ??
                            'https://via.placeholder.com/400x300?text=' + item.name;
                          if ((e.target as HTMLImageElement).src !== fallback) {
                            (e.target as HTMLImageElement).src = fallback;
                          }
                        }}
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-gray-800 mb-1">{item.name}</h3>
                      <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-lg font-bold" style={{ color: primaryColor }}>
                            ₹{item.price}
                          </p>
                          <p className="text-xs text-gray-500">⏱️ {item.preparationTime}min</p>
                        </div>
                        <button
                          onClick={() => handleAddToCart(item)}
                          className="text-white p-2 rounded transition shadow-md hover:opacity-90"
                          style={{ backgroundColor: primaryColor }}
                        >
                          <ShoppingCart className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Menu Items Grid */}
        <div className="mt-5">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3 flex items-center gap-2">
            {selectedCategory ? (
              <>
                <span>{categories.find((c) => c.name === selectedCategory)?.icon}</span>
                {selectedCategory} Items
              </>
            ) : (
              'All Items'
            )}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow hover:shadow-xl transition overflow-hidden hover:scale-105 transform"
              >
                <div className="bg-gray-200 p-0 h-48 flex items-center justify-center overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const fallback =
                        item.fallbackImage ??
                        'https://via.placeholder.com/400x300?text=' + item.name;
                      if ((e.target as HTMLImageElement).src !== fallback) {
                        (e.target as HTMLImageElement).src = fallback;
                      }
                    }}
                  />
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-gray-800">{item.name}</h3>
                      <div className="flex gap-2 mt-1">
                        {item.vegetarian && <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">🌱 Veg</span>}
                        {item.bestseller && <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">⭐ Best</span>}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-lg font-bold" style={{ color: primaryColor }}>
                        ₹{item.price}
                      </p>
                      <p className="text-xs text-gray-500">⏱️ {item.preparationTime}min</p>
                    </div>
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="text-white p-2 rounded-lg transition shadow-md hover:shadow-lg hover:opacity-90"
                      style={{ backgroundColor: primaryColor }}
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filteredItems.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg font-semibold">🔍 No items found</p>
              <p className="text-gray-500">Try searching for something else</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
