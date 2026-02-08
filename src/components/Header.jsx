import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, ChevronDown, Menu, LogOut, Bell } from 'lucide-react';
import { useApp } from '../context/AppContext';
import medlineLogo from '../assets/medline-logo.svg';

export default function Header() {
  const navigate = useNavigate();
  const { sidebarOpen, toggleSidebar, cartItems, user, currentAccount } = useApp();
  const cartCount = cartItems?.length || 0;
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState('products');
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="fixed top-0 w-full bg-blue-900 text-white z-50 shadow-md">
      <div className="h-16 flex items-center px-4 gap-4">
        {/* Left: Logo & Menu Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleSidebar}
            className="p-2 hover:bg-blue-800 rounded-lg transition"
            aria-label="Toggle sidebar"
          >
            <Menu size={24} />
          </button>
          <Link to="/" className="flex items-center gap-2 whitespace-nowrap">
            <img src={medlineLogo} alt="Medline" className="h-9 w-auto" />
          </Link>
        </div>

        {/* Center: Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-auto">
          <div className="flex gap-2 bg-white rounded-lg overflow-hidden">
            <select
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
              className="px-3 py-2 text-gray-700 bg-gray-50 border-r border-gray-200 focus:outline-none text-sm"
            >
              <option value="products">in: products</option>
              <option value="orders">in: orders</option>
              <option value="invoices">in: invoices</option>
            </select>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="flex-1 px-3 py-2 text-gray-900 focus:outline-none text-sm"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-green-600 text-white hover:bg-green-700 transition flex items-center gap-2"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
          </div>
        </form>

        {/* Right: Cart, Notifications, User Menu */}
        <div className="flex items-center gap-4 ml-auto">
          {/* Notifications */}
          <button
            className="p-2 hover:bg-blue-800 rounded-lg transition relative"
            aria-label="Notifications"
          >
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Cart */}
          <Link
            to="/cart"
            className="p-2 hover:bg-blue-800 rounded-lg transition relative flex items-center gap-2"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center gap-2 px-3 py-2 hover:bg-blue-800 rounded-lg transition"
            >
              <User size={18} />
              <span className="hidden sm:inline text-sm max-w-[120px] truncate">
                {user?.name || 'Account'}
              </span>
              <ChevronDown size={16} />
            </button>

            {/* User Dropdown */}
            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-lg py-2 z-50">
                <div className="px-4 py-2 border-b border-gray-200">
                  <p className="font-semibold text-sm">{user?.name || 'User'}</p>
                  <p className="text-xs text-gray-500">{currentAccount?.accountNumber || 'Account'}</p>
                </div>
                <Link
                  to="/account/profile"
                  className="block px-4 py-2 text-sm hover:bg-blue-50 transition"
                  onClick={() => setUserMenuOpen(false)}
                >
                  My Profile
                </Link>
                <Link
                  to="/account/notifications"
                  className="block px-4 py-2 text-sm hover:bg-blue-50 transition"
                  onClick={() => setUserMenuOpen(false)}
                >
                  Notifications
                </Link>
                <button
                  onClick={() => {
                    setUserMenuOpen(false);
                    // Handle sign out
                    navigate('/login');
                  }}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-red-50 transition flex items-center gap-2 text-red-600"
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
