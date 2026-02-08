import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';

export default function SearchOrders() {
  const { currentAccount } = useApp();
  const [filters, setFilters] = useState({
    status: 'All',
    channel: 'All',
    accounts: [currentAccount.id],
    searchText: '',
    searchBy: 'PO Number',
    timeline: 'Last 30 Days',
  });

  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock orders data
  const [allOrders] = useState([
    {
      id: 'ORD-2024-001',
      poNumber: 'PO-12345',
      status: 'Delivered',
      channel: 'Web',
      account: 'acc001',
      date: '2024-02-05',
      total: 1250.50,
    },
    {
      id: 'ORD-2024-002',
      poNumber: 'PO-12346',
      status: 'Shipped',
      channel: 'Upload',
      account: 'acc001',
      date: '2024-02-04',
      total: 890.25,
    },
    {
      id: 'ORD-2024-003',
      poNumber: 'PO-12347',
      status: 'Pending Shipment',
      channel: 'EDI',
      account: 'acc001',
      date: '2024-02-03',
      total: 2150.00,
    },
    {
      id: 'ORD-2024-004',
      poNumber: 'PO-12348',
      status: 'Submitted',
      channel: 'Web',
      account: 'acc001',
      date: '2024-02-02',
      total: 450.75,
    },
    {
      id: 'ORD-2024-005',
      poNumber: 'PO-12349',
      status: 'Delivered',
      channel: 'Web',
      account: 'acc001',
      date: '2024-02-01',
      total: 3200.00,
    },
    {
      id: 'ORD-2024-006',
      poNumber: 'PO-12350',
      status: 'Pending Approval',
      channel: 'Upload',
      account: 'acc001',
      date: '2024-01-31',
      total: 675.25,
    },
    {
      id: 'ORD-2024-007',
      poNumber: 'PO-12351',
      status: 'Shipped',
      channel: 'EDI',
      account: 'acc001',
      date: '2024-01-30',
      total: 1575.00,
    },
    {
      id: 'ORD-2024-008',
      poNumber: 'PO-12352',
      status: 'Delivered',
      channel: 'Web',
      account: 'acc001',
      date: '2024-01-29',
      total: 2340.50,
    },
    {
      id: 'ORD-2024-009',
      poNumber: 'PO-12353',
      status: 'Pending Shipment',
      channel: 'Web',
      account: 'acc001',
      date: '2024-01-28',
      total: 890.00,
    },
    {
      id: 'ORD-2024-010',
      poNumber: 'PO-12354',
      status: 'Submitted',
      channel: 'Upload',
      account: 'acc001',
      date: '2024-01-27',
      total: 1125.75,
    },
    {
      id: 'ORD-2024-011',
      poNumber: 'PO-12355',
      status: 'Delivered',
      channel: 'EDI',
      account: 'acc001',
      date: '2024-01-26',
      total: 2850.25,
    },
    {
      id: 'ORD-2024-012',
      poNumber: 'PO-12356',
      status: 'Shipped',
      channel: 'Web',
      account: 'acc001',
      date: '2024-01-25',
      total: 750.00,
    },
  ]);

  // Filter orders
  const filteredOrders = useMemo(() => {
    let result = [...allOrders];

    // Filter by status
    if (filters.status !== 'All') {
      result = result.filter((order) => order.status === filters.status);
    }

    // Filter by channel
    if (filters.channel !== 'All') {
      result = result.filter((order) => order.channel === filters.channel);
    }

    // Filter by accounts
    if (filters.accounts.length > 0) {
      result = result.filter((order) => filters.accounts.includes(order.account));
    }

    // Filter by search text
    if (filters.searchText.trim()) {
      const searchLower = filters.searchText.toLowerCase();
      result = result.filter((order) => {
        if (filters.searchBy === 'PO Number') {
          return order.poNumber.toLowerCase().includes(searchLower);
        } else if (filters.searchBy === 'Order Number') {
          return order.id.toLowerCase().includes(searchLower);
        }
        return true;
      });
    }

    return result;
  }, [filters, allOrders]);

  // Sort orders
  const sortedOrders = useMemo(() => {
    let result = [...filteredOrders];
    if (sortConfig.key) {
      result.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];

        if (aVal < bVal) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aVal > bVal) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return result;
  }, [filteredOrders, sortConfig]);

  // Paginate
  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedOrders.slice(start, start + itemsPerPage);
  }, [sortedOrders, currentPage]);

  const totalPages = Math.ceil(sortedOrders.length / itemsPerPage);

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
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
      case 'Pending Approval':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const SortableHeader = ({ label, dataKey }) => (
    <th
      onClick={() => handleSort(dataKey)}
      className="text-left py-3 px-4 font-semibold text-gray-700 text-sm cursor-pointer hover:bg-gray-50"
    >
      <div className="flex items-center gap-2">
        {label}
        <span className="text-xs text-gray-400">
          {sortConfig.key === dataKey && (sortConfig.direction === 'asc' ? '↑' : '↓')}
        </span>
      </div>
    </th>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Search Orders</h1>
        <p className="text-gray-600 mt-1">Find and manage your orders</p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Status Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Order Status</label>
            <select
              value={filters.status}
              onChange={(e) => {
                setFilters({ ...filters, status: e.target.value });
                setCurrentPage(1);
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All</option>
              <option value="Submitted">Submitted</option>
              <option value="Pending Shipment">Pending Shipment</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Pending Approval">Pending Approval</option>
            </select>
          </div>

          {/* Channel Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Order Channel</label>
            <select
              value={filters.channel}
              onChange={(e) => {
                setFilters({ ...filters, channel: e.target.value });
                setCurrentPage(1);
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All</option>
              <option value="Web">Web</option>
              <option value="Upload">Upload</option>
              <option value="EDI">EDI</option>
            </select>
          </div>

          {/* Timeline Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Timeline</label>
            <select
              value={filters.timeline}
              onChange={(e) => {
                setFilters({ ...filters, timeline: e.target.value });
                setCurrentPage(1);
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Last 7 Days">Last 7 Days</option>
              <option value="Last 30 Days">Last 30 Days</option>
              <option value="Last 90 Days">Last 90 Days</option>
              <option value="Last 6 Months">Last 6 Months</option>
              <option value="Last Year">Last Year</option>
              <option value="Custom Date Range">Custom Date Range</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search By */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search By</label>
            <select
              value={filters.searchBy}
              onChange={(e) => setFilters({ ...filters, searchBy: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="PO Number">PO Number</option>
              <option value="Order Number">Order Number</option>
              <option value="Sold-To">Sold-To</option>
              <option value="Ship-To">Ship-To</option>
              <option value="GLN">GLN</option>
            </select>
          </div>

          {/* Search Text */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search For</label>
            <input
              type="text"
              placeholder={`Enter ${filters.searchBy.toLowerCase()}...`}
              value={filters.searchText}
              onChange={(e) => {
                setFilters({ ...filters, searchText: e.target.value });
                setCurrentPage(1);
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Search Button */}
        <div className="flex justify-end">
          <button className="px-8 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition font-medium">
            Search
          </button>
        </div>
      </div>

      {/* Results Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">
            Results ({sortedOrders.length})
          </h2>
          {sortedOrders.length > 0 && (
            <p className="text-sm text-gray-600">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
              {Math.min(currentPage * itemsPerPage, sortedOrders.length)}
            </p>
          )}
        </div>

        {sortedOrders.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No orders found matching your criteria</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <SortableHeader label="Order #" dataKey="id" />
                    <SortableHeader label="PO #" dataKey="poNumber" />
                    <SortableHeader label="Status" dataKey="status" />
                    <SortableHeader label="Channel" dataKey="channel" />
                    <SortableHeader label="Account" dataKey="account" />
                    <SortableHeader label="Order Date" dataKey="date" />
                    <SortableHeader label="Total" dataKey="total" />
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedOrders.map((order) => (
                    <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-blue-600 font-medium">{order.id}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{order.poNumber}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">{order.channel}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{order.account}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{order.date}</td>
                      <td className="py-3 px-4 text-right text-sm font-medium text-gray-900">
                        ${order.total.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-sm">
                        <div className="flex gap-2">
                          <button className="text-blue-600 hover:text-blue-800 font-medium">View</button>
                          <button className="text-blue-600 hover:text-blue-800 font-medium">Reorder</button>
                          <button className="text-blue-600 hover:text-blue-800 font-medium">Track</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-between">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-1 rounded text-sm font-medium ${
                        currentPage === page
                          ? 'bg-blue-700 text-white'
                          : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
