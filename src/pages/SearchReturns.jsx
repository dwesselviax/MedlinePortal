import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';

export default function SearchReturns() {
  const { currentAccount } = useApp();
  const [filters, setFilters] = useState({
    searchText: '',
    returnStatus: 'All',
    timeline: 'Last 30 Days',
    searchType: 'Return #',
    accounts: [currentAccount.id],
  });

  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock returns data
  const [allReturns] = useState([
    {
      id: 'RET-001',
      status: 'Received',
      reason: 'Damaged in shipping',
      orderId: 'ORD-2024-001',
      date: '2024-02-05',
      items: 2,
      account: 'acc001',
    },
    {
      id: 'RET-002',
      status: 'Open',
      reason: 'Wrong item received',
      orderId: 'ORD-2024-002',
      date: '2024-02-04',
      items: 1,
      account: 'acc001',
    },
    {
      id: 'RET-003',
      status: 'Closed',
      reason: 'Defective product',
      orderId: 'ORD-2024-003',
      date: '2024-02-03',
      items: 3,
      account: 'acc001',
    },
    {
      id: 'RET-004',
      status: 'Received',
      reason: 'Quality issue',
      orderId: 'ORD-2024-004',
      date: '2024-02-02',
      items: 1,
      account: 'acc001',
    },
    {
      id: 'RET-005',
      status: 'Open',
      reason: 'Expired product',
      orderId: 'ORD-2024-005',
      date: '2024-02-01',
      items: 5,
      account: 'acc001',
    },
    {
      id: 'RET-006',
      status: 'Closed',
      reason: 'Damaged in shipping',
      orderId: 'ORD-2024-006',
      date: '2024-01-31',
      items: 2,
      account: 'acc001',
    },
    {
      id: 'RET-007',
      status: 'Received',
      reason: 'Wrong quantity',
      orderId: 'ORD-2024-007',
      date: '2024-01-30',
      items: 4,
      account: 'acc001',
    },
    {
      id: 'RET-008',
      status: 'Open',
      reason: 'Duplicate shipment',
      orderId: 'ORD-2024-008',
      date: '2024-01-29',
      items: 6,
      account: 'acc001',
    },
    {
      id: 'RET-009',
      status: 'Closed',
      reason: 'Defective product',
      orderId: 'ORD-2024-009',
      date: '2024-01-28',
      items: 1,
      account: 'acc001',
    },
    {
      id: 'RET-010',
      status: 'Received',
      reason: 'Package damage',
      orderId: 'ORD-2024-010',
      date: '2024-01-27',
      items: 3,
      account: 'acc001',
    },
    {
      id: 'RET-011',
      status: 'Open',
      reason: 'Wrong item received',
      orderId: 'ORD-2024-011',
      date: '2024-01-26',
      items: 2,
      account: 'acc001',
    },
    {
      id: 'RET-012',
      status: 'Closed',
      reason: 'Quality issue',
      orderId: 'ORD-2024-012',
      date: '2024-01-25',
      items: 1,
      account: 'acc001',
    },
  ]);

  // Filter returns
  const filteredReturns = useMemo(() => {
    let result = [...allReturns];

    // Filter by status
    if (filters.returnStatus !== 'All') {
      result = result.filter((item) => item.status === filters.returnStatus);
    }

    // Filter by accounts
    if (filters.accounts.length > 0) {
      result = result.filter((item) => filters.accounts.includes(item.account));
    }

    // Filter by search text
    if (filters.searchText.trim()) {
      const searchLower = filters.searchText.toLowerCase();
      result = result.filter((item) => {
        if (filters.searchType === 'Return #') {
          return item.id.toLowerCase().includes(searchLower);
        } else if (filters.searchType === 'Order #') {
          return item.orderId.toLowerCase().includes(searchLower);
        }
        return true;
      });
    }

    return result;
  }, [filters, allReturns]);

  // Sort returns
  const sortedReturns = useMemo(() => {
    let result = [...filteredReturns];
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
  }, [filteredReturns, sortConfig]);

  // Paginate
  const paginatedReturns = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedReturns.slice(start, start + itemsPerPage);
  }, [sortedReturns, currentPage]);

  const totalPages = Math.ceil(sortedReturns.length / itemsPerPage);

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'Open':
        return 'bg-orange-100 text-orange-800';
      case 'Received':
        return 'bg-blue-100 text-blue-800';
      case 'Closed':
        return 'bg-green-100 text-green-800';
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
        <h1 className="text-3xl font-bold text-gray-900">Search Returns/Reported Issues</h1>
        <p className="text-gray-600 mt-1">Manage product returns and reported issues</p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Search For */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search For</label>
            <input
              type="text"
              placeholder="Enter search text..."
              value={filters.searchText}
              onChange={(e) => {
                setFilters({ ...filters, searchText: e.target.value });
                setCurrentPage(1);
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Return Status Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Return Status</label>
            <select
              value={filters.returnStatus}
              onChange={(e) => {
                setFilters({ ...filters, returnStatus: e.target.value });
                setCurrentPage(1);
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All</option>
              <option value="Open">Open</option>
              <option value="Received">Received</option>
              <option value="Closed">Closed</option>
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
            </select>
          </div>

          {/* Search Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search Type</label>
            <select
              value={filters.searchType}
              onChange={(e) => setFilters({ ...filters, searchType: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Return #">Return #</option>
              <option value="Order #">Order #</option>
            </select>
          </div>

          {/* Accounts Selector */}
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
            Results ({sortedReturns.length})
          </h2>
          {sortedReturns.length > 0 && (
            <p className="text-sm text-gray-600">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
              {Math.min(currentPage * itemsPerPage, sortedReturns.length)}
            </p>
          )}
        </div>

        {sortedReturns.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No returns found matching your criteria</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <SortableHeader label="Return #" dataKey="id" />
                    <SortableHeader label="Status" dataKey="status" />
                    <SortableHeader label="Reason" dataKey="reason" />
                    <SortableHeader label="Order #" dataKey="orderId" />
                    <SortableHeader label="Date" dataKey="date" />
                    <SortableHeader label="Items" dataKey="items" />
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedReturns.map((returnItem) => (
                    <tr key={returnItem.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-blue-600 font-medium">{returnItem.id}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(
                            returnItem.status
                          )}`}
                        >
                          {returnItem.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">{returnItem.reason}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{returnItem.orderId}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{returnItem.date}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{returnItem.items}</td>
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
