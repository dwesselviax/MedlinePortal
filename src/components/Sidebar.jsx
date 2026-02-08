import { useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  ShoppingCart,
  Package,
  Search,
  Truck,
  AlertCircle,
  FileText,
  ClipboardCheck,
  UserCircle,
  Bell,
  Upload,
  ChevronRight,
  LayoutDashboard,
  RotateCcw,
} from 'lucide-react';

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useApp();
  const location = useLocation();
  const scrollRef = useRef(null);
  const scrollPos = useRef(0);

  // Track scroll position continuously
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => { scrollPos.current = el.scrollTop; };
    el.addEventListener('scroll', onScroll);
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  // Restore scroll position after route change re-render
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollPos.current;
    }
  }, [location.pathname]);

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const NavLink = ({ to, icon: Icon, label, comingSoon = false }) => {
    const active = isActive(to);
    return (
      <Link
        to={to}
        title={!sidebarOpen ? label : undefined}
        className={`flex items-center gap-3 px-4 py-2 rounded-lg transition text-sm ${
          active
            ? 'bg-blue-50 border-l-4 border-blue-900 text-blue-900 font-semibold'
            : 'text-gray-700 hover:bg-gray-50'
        } ${comingSoon ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''} ${
          !sidebarOpen ? 'justify-center px-2' : ''
        }`}
      >
        <Icon size={18} className="flex-shrink-0" />
        {sidebarOpen && <span className="flex-1 truncate">{label}</span>}
        {sidebarOpen && active && <ChevronRight size={16} className="flex-shrink-0" />}
      </Link>
    );
  };

  const Section = ({ title, children }) => (
    <div className="mb-6">
      {sidebarOpen ? (
        <h3 className="px-4 pt-4 pb-2 text-xs font-bold text-gray-500 uppercase tracking-wider">
          {title}
        </h3>
      ) : (
        <div className="border-t border-gray-200 mx-2 mt-4 mb-2" />
      )}
      <div className="space-y-1">{children}</div>
    </div>
  );

  return (
    <>
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        ref={scrollRef}
        className={`fixed left-0 top-16 h-[calc(100vh-4rem-100px)] bg-white border-r border-gray-200 overflow-y-auto transition-all duration-300 z-40 ${
          sidebarOpen ? 'w-72' : 'w-16'
        } ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <nav className="py-4 space-y-2">
          {/* My Account */}
          <Section title="My Account">
            <NavLink to="/account" icon={UserCircle} label="My Account" />
          </Section>

          {/* My Orders */}
          <Section title="My Orders">
            <NavLink to="/cart" icon={ShoppingCart} label="View Current Cart" />
            <NavLink to="/products" icon={Package} label="Create New Order" />
            <NavLink to="/upload-orders" icon={Upload} label="Upload Orders" />
            <NavLink to="/orders/search" icon={Search} label="Search Orders" />
            <NavLink to="/orders/track" icon={Truck} label="Track Shipments" />
            <NavLink
              to="/orders/backorders"
              icon={AlertCircle}
              label="Search Backordered Items"
            />
            <NavLink
              to="/orders/returns"
              icon={RotateCcw}
              label="Search Returns/Report Issues"
            />
            <NavLink to="/orders/rejected" icon={AlertCircle} label="Search Rejected Items" />
          </Section>

          {/* Invoices */}
          <Section title="Invoices">
            <NavLink to="/invoices" icon={FileText} label="Search Invoices/Credits" />
          </Section>

          {/* Order Approval */}
          <Section title="Order Approval">
            <NavLink to="/approvals" icon={ClipboardCheck} label="Pending Approvals" />
          </Section>

          {/* Account Settings */}
          <Section title="Account Settings">
            <NavLink to="/account/profile" icon={UserCircle} label="My Profile" />
            <NavLink to="/account/notifications" icon={Bell} label="Notifications" />
            <NavLink to="/account/dropships" icon={Truck} label="Manage Drop Ships" />
          </Section>
        </nav>
      </aside>
    </>
  );
}
