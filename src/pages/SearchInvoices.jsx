import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';

export default function SearchInvoices() {
  const { currentAccount } = useApp();
  const [filters, setFilters] = useState({
    searchText: '',
    timeline: 'Last 30 Days',
    documentType: 'All',
    invoiceStatus: 'Any Status',
    accounts: [currentAccount.id],
  });

  const [selectedInvoices, setSelectedInvoices] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock invoices data
  const [allInvoices] = useState([
    {
      id: 'INV-001',
      type: 'Invoice',
      status: 'Approved for Payment',
      date: '2024-02-05',
      amount: 1250.50,
      orderId: 'ORD-2024-001',
      account: 'acc001',
    },
    {
      id: 'INV-002',
      type: 'Credit Memo',
      status: 'None',
      date: '2024-02-04',
      amount: -150.00,
      orderId: 'ORD-2024-002',
      account: 'acc001',
    },
    {
      id: 'INV-003',
      type: 'Invoice',
      status: 'Under Verification',
      date: '2024-02-03',
      amount: 2150.00,
      orderId: 'ORD-2024-003',
      account: 'acc001',
    },
    {
      id: 'INV-004',
      type: 'Invoice',
      status: 'Approved for Payment',
      date: '2024-02-02',
      amount: 450.75,
      orderId: 'ORD-2024-004',
      account: 'acc001',
    },
    {
      id: 'INV-005',
      type: 'Debit Memo',
      status: 'None',
      date: '2024-02-01',
      amount: 75.00,
      orderId: 'ORD-2024-005',
      account: 'acc001',
    },
    {
      id: 'INV-006',
      type: 'Invoice',
      status: 'Canceled',
      date: '2024-01-31',
      amount: 0.00,
      orderId: 'ORD-2024-006',
      account: 'acc001',
    },
    {
      id: 'INV-007',
      type: 'Invoice',
      status: 'Approved for Payment',
      date: '2024-01-30',
      amount: 1575.00,
      orderId: 'ORD-2024-007',
      account: 'acc001',
    },
    {
      id: 'INV-008',
      type: 'Credit Memo',
      status: 'None',
      date: '2024-01-29',
      amount: -200.00,
      orderId: 'ORD-2024-008',
      account: 'acc001',
    },
    {
      id: 'INV-009',
      type: 'Invoice',
      status: 'Under Verification',
      date: '2024-01-28',
      amount: 890.00,
      orderId: 'ORD-2024-009',
      account: 'acc001',
    },
    {
      id: 'INV-010',
      type: 'Invoice',
      status: 'Approved for Payment',
      date: '2024-01-27',
      amount: 1125.75,
      orderId: 'ORD-2024-010',
      account: 'acc001',
    },
    {
      id: 'INV-011',
      type: 'Invoice',
      status: 'Approved for Payment',
      date: '2024-01-26',
      amount: 2850.25,
      orderId: 'ORD-2024-011',
      account: 'acc001',
    },
    {
      id: 'INV-012',
      type: 'Debit Memo',
      status: 'None',
      date: '2024-01-25',
      amount: 50.00,
      orderId: 'ORD-2024-012',
      account: 'acc001',
    },
  ]);

  // Filter invoices
  const filteredInvoices = useMemo(() => {
    let result = [...allInvoices];

    // Filter by document type
    if (filters.documentType !== 'All') {
      result = result.filter((invoice) => invoice.type === filters.documentType);
    }

    // Filter by invoice status
    if (filters.invoiceStatus !== 'Any Status') {
      result = result.filter((invoice) => invoice.status === filters.invoiceStatus);
    }

    // Filter by accounts
    if (filters.accounts.length > 0) {
      result = result.filter((invoice) => filters.accounts.includes(invoice.account));
    }

    // Filter by search text
    if (filters.searchText.trim()) {
      const searchLower = filters.searchText.toLowerCase();
      result = result.filter(
        (invoice) =>
          invoice.id.toLowerCase().includes(searchLower) || invoice.orderId.toLowerCase().includes(searchLower)
      );
    }

    return result;
  }, [filters, allInvoices]);

  // Sort invoices
  const sortedInvoices = useMemo(() => {
    let result = [...filteredInvoices];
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
  }, [filteredInvoices, sortConfig]);

  // Paginate
  const paginatedInvoices = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedInvoices.slice(start, start + itemsPerPage);
  }, [sortedInvoices, currentPage]);

  const totalPages = Math.ceil(sortedInvoices.length / itemsPerPage);

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const toggleInvoiceSelection = (invoiceId) => {
    setSelectedInvoices((prev) =>
      prev.includes(invoiceId) ? prev.filter((id) => id !== invoiceId) : [...prev, invoiceId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedInvoices.length === paginatedInvoices.length) {
      setSelectedInvoices([]);
    } else {
      setSelectedInvoices(paginatedInvoices.map((inv) => inv.id));
    }
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'Approved for Payment':
        return 'bg-green-100 text-green-800';
      case 'Under Verification':
        return 'bg-yellow-100 text-yellow-800';
      case 'Canceled':
        return 'bg-red-100 text-red-800';
      case 'None':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'Invoice':
        return 'bg-blue-100 text-blue-800';
      case 'Credit Memo':
        return 'bg-purple-100 text-purple-800';
      case 'Debit Memo':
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
        <h1 className="text-3xl font-bold text-gray-900">Search Invoices/Credits</h1>
        <p className="text-gray-600 mt-1">Review and manage invoices and credit memos</p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Search For */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search For
              <span className="text-gray-400 ml-1" title="Search by invoice number or order number">
                (?)
              </span>
            </label>
            <input
              type="text"
              placeholder="Invoice # or Order #"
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

          {/* Document Type Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Document Type</label>
            <select
              value={filters.documentType}
              onChange={(e) => {
                setFilters({ ...filters, documentType: e.target.value });
                setCurrentPage(1);
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All</option>
              <option value="Invoice">Invoice</option>
              <option value="Credit Memo">Credit Memo</option>
              <option value="Debit Memo">Debit Memo</option>
            </select>
          </div>

          {/* Invoice Status Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={filters.invoiceStatus}
              onChange={(e) => {
                setFilters({ ...filters, invoiceStatus: e.target.value });
                setCurrentPage(1);
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Any Status">Any Status</option>
              <option value="None">None</option>
              <option value="Under Verification">Under Verification</option>
              <option value="Approved for Payment">Approved for Payment</option>
              <option value="Canceled">Canceled</option>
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
        {/* Action Buttons */}
        {selectedInvoices.length > 0 && (
          <div className="mb-4 flex gap-2">
            <button className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition font-medium text-sm">
              Print Selected ({selectedInvoices.length})
            </button>
            <button className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition font-medium text-sm">
              Save Selected ({selectedInvoices.length})
            </button>
          </div>
        )}

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">
            Results ({sortedInvoices.length})
          </h2>
          {sortedInvoices.length > 0 && (
            <p className="text-sm text-gray-600">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
              {Math.min(currentPage * itemsPerPage, sortedInvoices.length)}
            </p>
          )}
        </div>

        {sortedInvoices.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No invoices found matching your criteria</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">
                      <input
                        type="checkbox"
                        checked={
                          paginatedInvoices.length > 0 &&
                          selectedInvoices.length === paginatedInvoices.length
                        }
                        onChange={toggleSelectAll}
                        className="rounded border-gray-300"
                      />
                    </th>
                    <SortableHeader label="Invoice #" dataKey="id" />
                    <SortableHeader label="Type" dataKey="type" />
                    <SortableHeader label="Status" dataKey="status" />
                    <SortableHeader label="Date" dataKey="date" />
                    <SortableHeader label="Amount" dataKey="amount" />
                    <SortableHeader label="Order #" dataKey="orderId" />
                    <SortableHeader label="Account" dataKey="account" />
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedInvoices.map((invoice) => (
                    <tr key={invoice.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <input
                          type="checkbox"
                          checked={selectedInvoices.includes(invoice.id)}
                          onChange={() => toggleInvoiceSelection(invoice.id)}
                          className="rounded border-gray-300"
                        />
                      </td>
                      <td className="py-3 px-4 text-sm text-blue-600 font-medium">{invoice.id}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(
                            invoice.type
                          )}`}
                        >
                          {invoice.type}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(
                            invoice.status
                          )}`}
                        >
                          {invoice.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">{invoice.date}</td>
                      <td className="py-3 px-4 text-right text-sm font-medium text-gray-900">
                        ${Math.abs(invoice.amount).toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">{invoice.orderId}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{invoice.account}</td>
                      <td className="py-3 px-4 text-sm">
                        <button
                          title="View/Download PDF"
                          className="text-blue-600 hover:text-blue-800 font-medium text-lg"
                        >
                          PDF
                        </button>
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
