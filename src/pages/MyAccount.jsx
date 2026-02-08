import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate, Link } from 'react-router-dom';

export default function MyAccount() {
  const { currentAccount, user } = useApp();
  const navigate = useNavigate();
  const [quickOrderSku, setQuickOrderSku] = useState('');
  const [quickOrderQty, setQuickOrderQty] = useState('1');

  // Mock data
  const [shipmentsToday] = useState(3);
  const [unsubmittedOrders] = useState(2);
  const [rejectedItems] = useState(0);
  const [backordered] = useState(1);

  const [recentOrders] = useState([
    {
      id: 'ORD-2024-001',
      poNumber: 'PO-12345',
      date: '2024-02-05',
      status: 'Delivered',
      total: 1250.50,
    },
    {
      id: 'ORD-2024-002',
      poNumber: 'PO-12346',
      date: '2024-02-04',
      status: 'Shipped',
      total: 890.25,
    },
    {
      id: 'ORD-2024-003',
      poNumber: 'PO-12347',
      date: '2024-02-03',
      status: 'Pending Shipment',
      total: 2150.00,
    },
    {
      id: 'ORD-2024-004',
      poNumber: 'PO-12348',
      date: '2024-02-02',
      status: 'Submitted',
      total: 450.75,
    },
    {
      id: 'ORD-2024-005',
      poNumber: 'PO-12349',
      date: '2024-02-01',
      status: 'Delivered',
      total: 3200.00,
    },
  ]);

  const handleQuickOrder = () => {
    if (quickOrderSku.trim()) {
      // Handle quick order addition to cart
      alert(`Added SKU: ${quickOrderSku}, Qty: ${quickOrderQty} to cart`);
      setQuickOrderSku('');
      setQuickOrderQty('1');
    }
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'Shipped':
        return 'bg-blue-100 text-blue-800';
      case 'Pending Shipment':
        return 'bg-yellow-100 text-yellow-800';
      case 'Submitted':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            My Account for {currentAccount.id}
          </h1>
          <p className="text-gray-600 mt-1">{currentAccount.name}</p>
        </div>
        <button
          onClick={() => navigate('/products')}
          className="px-6 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition font-medium"
        >
          Create New Order
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Shipments Arriving Today */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-700">Shipments Arriving Today</h3>
            <span className="text-xs text-gray-500">Today</span>
          </div>
          <p className="text-3xl font-bold text-blue-700 mb-3">{shipmentsToday}</p>
          <a href="#" className="text-blue-600 text-sm font-medium hover:underline">
            View all →
          </a>
        </div>

        {/* Un-submitted Orders */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-700">Un-submitted Orders</h3>
            <span className="text-xs text-gray-500">Pending</span>
          </div>
          <p className="text-3xl font-bold text-blue-700 mb-3">{unsubmittedOrders}</p>
          <a href="#" className="text-blue-600 text-sm font-medium hover:underline">
            View all →
          </a>
        </div>

        {/* Rejected Items */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-700">Rejected Items</h3>
            <span className="text-xs text-gray-500">Issues</span>
          </div>
          <p className="text-3xl font-bold text-blue-700 mb-3">{rejectedItems}</p>
          <a href="#" className="text-blue-600 text-sm font-medium hover:underline">
            View all →
          </a>
        </div>

        {/* Items on Backorder */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-700">Items on Backorder</h3>
            <span className="text-xs text-gray-500">Pending</span>
          </div>
          <p className="text-3xl font-bold text-blue-700 mb-3">{backordered}</p>
          <a href="#" className="text-blue-600 text-sm font-medium hover:underline">
            View all →
          </a>
        </div>
      </div>

      {/* Quick Order Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Order</h2>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter item number (SKU)"
            value={quickOrderSku}
            onChange={(e) => setQuickOrderSku(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleQuickOrder()}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="number"
            min="1"
            value={quickOrderQty}
            onChange={(e) => setQuickOrderQty(e.target.value)}
            className="w-24 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleQuickOrder}
            className="px-6 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition font-medium whitespace-nowrap"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Recent Orders Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Recent Orders</h2>
          <Link to="/orders/search" className="text-blue-600 text-sm font-medium hover:underline">
            View all orders →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">Order #</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">PO #</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">Status</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700 text-sm">Total</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-blue-600 font-medium">{order.id}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">{order.poNumber}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{order.date}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right text-sm font-medium text-gray-900">
                    ${order.total.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Links Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/orders/search"
          className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition text-center"
        >
          <h3 className="font-semibold text-gray-900">Search Orders</h3>
          <p className="text-sm text-gray-600 mt-1">Find past orders</p>
        </Link>
        <Link
          to="/orders/track"
          className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition text-center"
        >
          <h3 className="font-semibold text-gray-900">Track Shipments</h3>
          <p className="text-sm text-gray-600 mt-1">View delivery status</p>
        </Link>
        <Link
          to="/orders/backorders"
          className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition text-center"
        >
          <h3 className="font-semibold text-gray-900">Backordered Items</h3>
          <p className="text-sm text-gray-600 mt-1">Check availability</p>
        </Link>
        <Link
          to="/orders/returns"
          className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition text-center"
        >
          <h3 className="font-semibold text-gray-900">Returns/Issues</h3>
          <p className="text-sm text-gray-600 mt-1">Manage returns</p>
        </Link>
        <Link
          to="/orders/rejected"
          className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition text-center"
        >
          <h3 className="font-semibold text-gray-900">Rejected Items</h3>
          <p className="text-sm text-gray-600 mt-1">Review issues</p>
        </Link>
        <Link
          to="/invoices"
          className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition text-center"
        >
          <h3 className="font-semibold text-gray-900">Invoices/Credits</h3>
          <p className="text-sm text-gray-600 mt-1">View billing</p>
        </Link>
      </div>
    </div>
  );
}
