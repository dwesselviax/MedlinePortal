import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';

export default function TrackShipments() {
  const { currentAccount } = useApp();
  const [filters, setFilters] = useState({
    searchText: '',
    timeline: 'Last 7 Days',
    accounts: [currentAccount.id],
  });

  const [sortConfig, setSortConfig] = useState({ key: 'shippedDate', direction: 'desc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock shipments data
  const [allShipments] = useState([
    {
      id: 'SHIP-001',
      orderId: 'ORD-2024-001',
      trackingNumber: 'TRK-1234567890',
      carrier: 'FedEx',
      status: 'Delivered',
      shippedDate: '2024-02-05',
      estDelivery: '2024-02-08',
      items: 5,
      account: 'acc001',
    },
    {
      id: 'SHIP-002',
      orderId: 'ORD-2024-002',
      trackingNumber: 'TRK-1234567891',
      carrier: 'UPS',
      status: 'In Transit',
      shippedDate: '2024-02-06',
      estDelivery: '2024-02-09',
      items: 3,
      account: 'acc001',
    },
    {
      id: 'SHIP-003',
      orderId: 'ORD-2024-003',
      trackingNumber: 'TRK-1234567892',
      carrier: 'DHL',
      status: 'Out for Delivery',
      shippedDate: '2024-02-07',
      estDelivery: '2024-02-08',
      items: 8,
      account: 'acc001',
    },
    {
      id: 'SHIP-004',
      orderId: 'ORD-2024-004',
      trackingNumber: 'TRK-1234567893',
      carrier: 'FedEx',
      status: 'Delivered',
      shippedDate: '2024-02-04',
      estDelivery: '2024-02-07',
      items: 2,
      account: 'acc001',
    },
    {
      id: 'SHIP-005',
      orderId: 'ORD-2024-005',
      trackingNumber: 'TRK-1234567894',
      carrier: 'UPS',
      status: 'In Transit',
      shippedDate: '2024-02-03',
      estDelivery: '2024-02-06',
      items: 6,
      account: 'acc001',
    },
    {
      id: 'SHIP-006',
      orderId: 'ORD-2024-006',
      trackingNumber: 'TRK-1234567895',
      carrier: 'FedEx',
      status: 'Delivered',
      shippedDate: '2024-02-02',
      estDelivery: '2024-02-05',
      items: 4,
      account: 'acc001',
    },
    {
      id: 'SHIP-007',
      orderId: 'ORD-2024-007',
      trackingNumber: 'TRK-1234567896',
      carrier: 'DHL',
      status: 'In Transit',
      shippedDate: '2024-02-01',
      estDelivery: '2024-02-04',
      items: 7,
      account: 'acc001',
    },
    {
      id: 'SHIP-008',
      orderId: 'ORD-2024-008',
      trackingNumber: 'TRK-1234567897',
      carrier: 'UPS',
      status: 'Delivered',
      shippedDate: '2024-01-31',
      estDelivery: '2024-02-03',
      items: 5,
      account: 'acc001',
    },
    {
      id: 'SHIP-009',
      orderId: 'ORD-2024-009',
      trackingNumber: 'TRK-1234567898',
      carrier: 'FedEx',
      status: 'Out for Delivery',
      shippedDate: '2024-01-30',
      estDelivery: '2024-02-02',
      items: 3,
      account: 'acc001',
    },
    {
      id: 'SHIP-010',
      orderId: 'ORD-2024-010',
      trackingNumber: 'TRK-1234567899',
      carrier: 'UPS',
      status: 'In Transit',
      shippedDate: '2024-01-29',
      estDelivery: '2024-02-01',
      items: 6,
      account: 'acc001',
    },
    {
      id: 'SHIP-011',
      orderId: 'ORD-2024-011',
      trackingNumber: 'TRK-1234567900',
      carrier: 'DHL',
      status: 'Delivered',
      shippedDate: '2024-01-28',
      estDelivery: '2024-01-31',
      items: 9,
      account: 'acc001',
    },
    {
      id: 'SHIP-012',
      orderId: 'ORD-2024-012',
      trackingNumber: 'TRK-1234567901',
      carrier: 'FedEx',
      status: 'In Transit',
      shippedDate: '2024-01-27',
      estDelivery: '2024-01-30',
      items: 4,
      account: 'acc001',
    },
  ]);

  // Filter shipments
  const filteredShipments = useMemo(() => {
    let result = [...allShipments];

    // Filter by accounts
    if (filters.accounts.length > 0) {
      result = result.filter((shipment) => filters.accounts.includes(shipment.account));
    }

    // Filter by search text
    if (filters.searchText.trim()) {
      const searchLower = filters.searchText.toLowerCase();
      result = result.filter(
        (shipment) =>
          shipment.orderId.toLowerCase().includes(searchLower) ||
          shipment.trackingNumber.toLowerCase().includes(searchLower)
      );
    }

    return result;
  }, [filters, allShipments]);

  // Sort shipments
  const sortedShipments = useMemo(() => {
    let result = [...filteredShipments];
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
  }, [filteredShipments, sortConfig]);

  // Paginate
  const paginatedShipments = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedShipments.slice(start, start + itemsPerPage);
  }, [sortedShipments, currentPage]);

  const totalPages = Math.ceil(sortedShipments.length / itemsPerPage);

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
      case 'In Transit':
        return 'bg-blue-100 text-blue-800';
      case 'Out for Delivery':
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
        <h1 className="text-3xl font-bold text-gray-900">Track Shipments</h1>
        <p className="text-gray-600 mt-1">Monitor your shipment status and delivery dates</p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Search For */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search For
              <span className="text-gray-400 ml-1" title="Search by order number or tracking number">
                (?)
              </span>
            </label>
            <input
              type="text"
              placeholder="Order # or Tracking #"
              value={filters.searchText}
              onChange={(e) => {
                setFilters({ ...filters, searchText: e.target.value });
                setCurrentPage(1);
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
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
            </select>
          </div>

          {/* Accounts Multi-select (simplified) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
            <select
              value={filters.accounts[0] || ''}
              onChange={(e) => {
                setFilters({ ...filters, accounts: e.target.value ? [e.target.value] : [] });
                setCurrentPage(1);
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={currentAccount.id}>{currentAccount.name}</option>
            </select>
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
            Shipments ({sortedShipments.length})
          </h2>
          {sortedShipments.length > 0 && (
            <p className="text-sm text-gray-600">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
              {Math.min(currentPage * itemsPerPage, sortedShipments.length)}
            </p>
          )}
        </div>

        {sortedShipments.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No shipments found matching your criteria</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">Order #</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">Tracking #</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">Carrier</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">Status</th>
                    <SortableHeader label="Shipped Date" dataKey="shippedDate" />
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">Est. Delivery</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">Items</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedShipments.map((shipment) => (
                    <tr key={shipment.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-blue-600 font-medium">{shipment.orderId}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{shipment.trackingNumber}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{shipment.carrier}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(
                            shipment.status
                          )}`}
                        >
                          {shipment.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">{shipment.shippedDate}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{shipment.estDelivery}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{shipment.items} items</td>
                      <td className="py-3 px-4 text-sm">
                        <button className="text-blue-600 hover:text-blue-800 font-medium">View</button>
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
