import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';

export default function SearchBackorders() {
  const { currentAccount } = useApp();
  const [filters, setFilters] = useState({
    searchText: '',
    timeline: 'Last 30 Days',
    accounts: [currentAccount.id],
  });

  const [sortConfig, setSortConfig] = useState({ key: 'orderDate', direction: 'desc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock backorders data
  const [allBackorders] = useState([
    {
      id: 'BO-001',
      sku: 'SYRG-10ML-ST',
      productName: 'Syringe, 10mL, Sterile, Box/100',
      quantity: 500,
      orderId: 'ORD-2024-003',
      orderDate: '2024-02-03',
      estAvailableDate: '2024-02-15',
      account: 'acc001',
    },
    {
      id: 'BO-002',
      sku: 'MASK-SURGICAL-LG',
      productName: 'Surgical Mask, Large, Box/50',
      quantity: 200,
      orderId: 'ORD-2024-005',
      orderDate: '2024-02-01',
      estAvailableDate: '2024-02-12',
      account: 'acc001',
    },
    {
      id: 'BO-003',
      sku: 'GOWN-ISO-MED',
      productName: 'Isolation Gown, Medium',
      quantity: 150,
      orderId: 'ORD-2024-007',
      orderDate: '2024-01-30',
      estAvailableDate: '2024-02-10',
      account: 'acc001',
    },
    {
      id: 'BO-004',
      sku: 'NEEDLE-25G',
      productName: 'Needle, 25G, Sterile, Box/100',
      quantity: 1000,
      orderId: 'ORD-2024-009',
      orderDate: '2024-01-28',
      estAvailableDate: '2024-02-08',
      account: 'acc001',
    },
    {
      id: 'BO-005',
      sku: 'IV-CANNULA-20',
      productName: 'IV Cannula, 20G, Sterile, Box/50',
      quantity: 300,
      orderId: 'ORD-2024-011',
      orderDate: '2024-01-26',
      estAvailableDate: '2024-02-06',
      account: 'acc001',
    },
    {
      id: 'BO-006',
      sku: 'CATHETER-FOLEY-16',
      productName: 'Foley Catheter, 16FR, Sterile',
      quantity: 80,
      orderId: 'ORD-2024-013',
      orderDate: '2024-01-24',
      estAvailableDate: '2024-02-05',
      account: 'acc001',
    },
    {
      id: 'BO-007',
      sku: 'BANDAGE-GAU-2IN',
      productName: 'Gauze Bandage, 2 inch, Box/12',
      quantity: 600,
      orderId: 'ORD-2024-015',
      orderDate: '2024-01-22',
      estAvailableDate: '2024-02-04',
      account: 'acc001',
    },
    {
      id: 'BO-008',
      sku: 'SALINE-500ML',
      productName: 'Saline Solution, 500mL, Box/12',
      quantity: 240,
      orderId: 'ORD-2024-017',
      orderDate: '2024-01-20',
      estAvailableDate: '2024-02-03',
      account: 'acc001',
    },
    {
      id: 'BO-009',
      sku: 'SWAB-ALCOHOL-PREP',
      productName: 'Alcohol Prep Swab, Box/200',
      quantity: 500,
      orderId: 'ORD-2024-019',
      orderDate: '2024-01-18',
      estAvailableDate: '2024-02-02',
      account: 'acc001',
    },
    {
      id: 'BO-010',
      sku: 'THERMOMETER-DIG',
      productName: 'Digital Thermometer',
      quantity: 100,
      orderId: 'ORD-2024-021',
      orderDate: '2024-01-16',
      estAvailableDate: '2024-02-01',
      account: 'acc001',
    },
    {
      id: 'BO-011',
      sku: 'OTOSCOPE-REUSABLE',
      productName: 'Reusable Otoscope',
      quantity: 25,
      orderId: 'ORD-2024-023',
      orderDate: '2024-01-14',
      estAvailableDate: '2024-01-31',
      account: 'acc001',
    },
    {
      id: 'BO-012',
      sku: 'STETHOSCOPE-DUAL',
      productName: 'Dual-Head Stethoscope',
      quantity: 50,
      orderId: 'ORD-2024-025',
      orderDate: '2024-01-12',
      estAvailableDate: '2024-01-30',
      account: 'acc001',
    },
  ]);

  // Filter backorders
  const filteredBackorders = useMemo(() => {
    let result = [...allBackorders];

    // Filter by accounts
    if (filters.accounts.length > 0) {
      result = result.filter((backorder) => filters.accounts.includes(backorder.account));
    }

    // Filter by search text
    if (filters.searchText.trim()) {
      const searchLower = filters.searchText.toLowerCase();
      result = result.filter(
        (backorder) =>
          backorder.sku.toLowerCase().includes(searchLower) ||
          backorder.productName.toLowerCase().includes(searchLower) ||
          backorder.orderId.toLowerCase().includes(searchLower)
      );
    }

    return result;
  }, [filters, allBackorders]);

  // Sort backorders
  const sortedBackorders = useMemo(() => {
    let result = [...filteredBackorders];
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
  }, [filteredBackorders, sortConfig]);

  // Paginate
  const paginatedBackorders = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedBackorders.slice(start, start + itemsPerPage);
  }, [sortedBackorders, currentPage]);

  const totalPages = Math.ceil(sortedBackorders.length / itemsPerPage);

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
        <h1 className="text-3xl font-bold text-gray-900">Search Backordered Items</h1>
        <p className="text-gray-600 mt-1">Track items that are temporarily unavailable</p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Search For */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search For
              <span className="text-gray-400 ml-1" title="Search by SKU, product name, or order number">
                (?)
              </span>
            </label>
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
              <option value="Select Date Range">Select Date Range</option>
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
            Backordered Items ({sortedBackorders.length})
          </h2>
          {sortedBackorders.length > 0 && (
            <p className="text-sm text-gray-600">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
              {Math.min(currentPage * itemsPerPage, sortedBackorders.length)}
            </p>
          )}
        </div>

        {sortedBackorders.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No backordered items found</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <SortableHeader label="SKU" dataKey="sku" />
                    <SortableHeader label="Product Name" dataKey="productName" />
                    <SortableHeader label="QTY" dataKey="quantity" />
                    <SortableHeader label="Order #" dataKey="orderId" />
                    <SortableHeader label="Order Date" dataKey="orderDate" />
                    <SortableHeader label="Est. Available Date" dataKey="estAvailableDate" />
                    <SortableHeader label="Account" dataKey="account" />
                  </tr>
                </thead>
                <tbody>
                  {paginatedBackorders.map((backorder) => (
                    <tr key={backorder.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm font-medium text-gray-900">{backorder.sku}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{backorder.productName}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{backorder.quantity}</td>
                      <td className="py-3 px-4 text-sm text-blue-600 font-medium">{backorder.orderId}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{backorder.orderDate}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{backorder.estAvailableDate}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{backorder.account}</td>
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
