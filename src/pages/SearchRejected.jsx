import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';

export default function SearchRejected() {
  const { currentAccount } = useApp();
  const [filters, setFilters] = useState({
    searchText: '',
    timeline: 'Last 30 Days',
    accounts: [currentAccount.id],
  });

  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock rejected items data
  const [allRejected] = useState([
    {
      id: 'REJ-001',
      sku: 'MASK-N95-EXPIRED',
      productName: 'N95 Respirator Mask (Expired Lot)',
      reason: 'Expired product',
      orderId: 'ORD-2024-001',
      date: '2024-02-05',
      quantity: 100,
      account: 'acc001',
    },
    {
      id: 'REJ-002',
      sku: 'GLV-NITR-DAMAGED',
      productName: 'Nitrile Gloves - Damaged Box',
      reason: 'Damaged packaging',
      orderId: 'ORD-2024-002',
      date: '2024-02-04',
      quantity: 50,
      account: 'acc001',
    },
    {
      id: 'REJ-003',
      sku: 'SYRG-CONTAMINATED',
      productName: 'Syringe - Sterile Integrity Compromised',
      reason: 'Quality issue',
      orderId: 'ORD-2024-003',
      date: '2024-02-03',
      quantity: 200,
      account: 'acc001',
    },
    {
      id: 'REJ-004',
      sku: 'TAPE-ADHESIVE-FAILED',
      productName: 'Medical Tape - Adhesive Failed',
      reason: 'Defective product',
      orderId: 'ORD-2024-004',
      date: '2024-02-02',
      quantity: 75,
      account: 'acc001',
    },
    {
      id: 'REJ-005',
      sku: 'WIPE-CONTAMINANT',
      productName: 'Alcohol Prep Pads - Contaminated',
      reason: 'Contaminated batch',
      orderId: 'ORD-2024-005',
      date: '2024-02-01',
      quantity: 300,
      account: 'acc001',
    },
    {
      id: 'REJ-006',
      sku: 'GOWN-TEAR',
      productName: 'Isolation Gown - Tear in Fabric',
      reason: 'Damaged product',
      orderId: 'ORD-2024-006',
      date: '2024-01-31',
      quantity: 25,
      account: 'acc001',
    },
    {
      id: 'REJ-007',
      sku: 'NEEDLE-DULL',
      productName: 'Needle - Dull Point',
      reason: 'Quality issue',
      orderId: 'ORD-2024-007',
      date: '2024-01-30',
      quantity: 150,
      account: 'acc001',
    },
    {
      id: 'REJ-008',
      sku: 'CATHETER-DEFECT',
      productName: 'Foley Catheter - Manufacturing Defect',
      reason: 'Defective product',
      orderId: 'ORD-2024-008',
      date: '2024-01-29',
      quantity: 10,
      account: 'acc001',
    },
    {
      id: 'REJ-009',
      sku: 'BANDAGE-LOOSE',
      productName: 'Gauze Bandage - Loose Weave',
      reason: 'Quality issue',
      orderId: 'ORD-2024-009',
      date: '2024-01-28',
      quantity: 200,
      account: 'acc001',
    },
    {
      id: 'REJ-010',
      sku: 'SALINE-CLOUDINESS',
      productName: 'Saline Solution - Cloudiness',
      reason: 'Quality issue',
      orderId: 'ORD-2024-010',
      date: '2024-01-27',
      quantity: 48,
      account: 'acc001',
    },
    {
      id: 'REJ-011',
      sku: 'SWAB-DISCOLORED',
      productName: 'Alcohol Prep Swab - Discolored',
      reason: 'Discoloration detected',
      orderId: 'ORD-2024-011',
      date: '2024-01-26',
      quantity: 400,
      account: 'acc001',
    },
    {
      id: 'REJ-012',
      sku: 'THERMOMETER-MALFUNCTION',
      productName: 'Digital Thermometer - Malfunction',
      reason: 'Defective product',
      orderId: 'ORD-2024-012',
      date: '2024-01-25',
      quantity: 5,
      account: 'acc001',
    },
  ]);

  // Filter rejected items
  const filteredRejected = useMemo(() => {
    let result = [...allRejected];

    // Filter by accounts
    if (filters.accounts.length > 0) {
      result = result.filter((item) => filters.accounts.includes(item.account));
    }

    // Filter by search text
    if (filters.searchText.trim()) {
      const searchLower = filters.searchText.toLowerCase();
      result = result.filter(
        (item) =>
          item.sku.toLowerCase().includes(searchLower) ||
          item.productName.toLowerCase().includes(searchLower) ||
          item.orderId.toLowerCase().includes(searchLower)
      );
    }

    return result;
  }, [filters, allRejected]);

  // Sort rejected items
  const sortedRejected = useMemo(() => {
    let result = [...filteredRejected];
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
  }, [filteredRejected, sortConfig]);

  // Paginate
  const paginatedRejected = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedRejected.slice(start, start + itemsPerPage);
  }, [sortedRejected, currentPage]);

  const totalPages = Math.ceil(sortedRejected.length / itemsPerPage);

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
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
        <h1 className="text-3xl font-bold text-gray-900">Search Rejected Items</h1>
        <p className="text-gray-600 mt-1">Review items that were rejected upon delivery</p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Search For */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search For</label>
            <input
              type="text"
              placeholder="SKU, Product, or Order #"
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
            Rejected Items ({sortedRejected.length})
          </h2>
          {sortedRejected.length > 0 && (
            <p className="text-sm text-gray-600">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
              {Math.min(currentPage * itemsPerPage, sortedRejected.length)}
            </p>
          )}
        </div>

        {sortedRejected.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No rejected items found</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <SortableHeader label="SKU" dataKey="sku" />
                    <SortableHeader label="Product Name" dataKey="productName" />
                    <SortableHeader label="Reason" dataKey="reason" />
                    <SortableHeader label="Order #" dataKey="orderId" />
                    <SortableHeader label="Date" dataKey="date" />
                    <SortableHeader label="Quantity" dataKey="quantity" />
                    <SortableHeader label="Account" dataKey="account" />
                  </tr>
                </thead>
                <tbody>
                  {paginatedRejected.map((item) => (
                    <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm font-medium text-gray-900">{item.sku}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{item.productName}</td>
                      <td className="py-3 px-4 text-sm text-red-600 font-medium">{item.reason}</td>
                      <td className="py-3 px-4 text-sm text-blue-600">{item.orderId}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{item.date}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{item.quantity}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{item.account}</td>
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
