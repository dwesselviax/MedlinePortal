import { useState } from 'react';
import { Check, X, Eye, ChevronDown, ChevronUp, AlertCircle, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function OrderApproval() {
  const { pendingApprovals, setPendingApprovals } = useApp();
  const [approvals, setApprovals] = useState(pendingApprovals);
  const [expandedRows, setExpandedRows] = useState(new Set());
  const [confirmDialog, setConfirmDialog] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectInput, setShowRejectInput] = useState(null);

  const toggleRow = (id) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };

  const handleApprove = (approval) => {
    setConfirmDialog({
      type: 'approve',
      approval,
      message: `Approve order ${approval.orderNumber}?`,
    });
  };

  const handleReject = (approval) => {
    setShowRejectInput(approval.id);
  };

  const confirmApprove = () => {
    const updatedApprovals = approvals.filter(a => a.id !== confirmDialog.approval.id);
    setApprovals(updatedApprovals);
    setPendingApprovals(updatedApprovals);
    setConfirmDialog(null);
  };

  const confirmReject = (approval) => {
    if (!rejectionReason.trim()) {
      alert('Please enter a rejection reason');
      return;
    }
    const updatedApprovals = approvals.filter(a => a.id !== approval.id);
    setApprovals(updatedApprovals);
    setPendingApprovals(updatedApprovals);
    setRejectionReason('');
    setShowRejectInput(null);
  };

  const cancelDialog = () => {
    setConfirmDialog(null);
    setRejectionReason('');
    setShowRejectInput(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Pending Order Approvals</h1>
          <p className="text-gray-600 mt-1">
            <Clock className="inline-block w-4 h-4 mr-2 text-blue-600" />
            {approvals.length} order{approvals.length !== 1 ? 's' : ''} pending your approval
          </p>
        </div>
      </div>

      {/* Summary Card */}
      {approvals.length > 0 && (
        <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
          <div className="flex items-start">
            <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
            <div>
              <p className="text-blue-900 font-semibold">
                {approvals.length} order{approvals.length !== 1 ? 's' : ''} awaiting action
              </p>
              <p className="text-blue-800 text-sm mt-1">
                Total value: ${approvals.reduce((sum, a) => sum + a.total, 0).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {approvals.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <Check className="w-12 h-12 text-green-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Pending Approvals</h3>
          <p className="text-gray-600">All orders have been reviewed. Great job!</p>
        </div>
      ) : (
        /* Table */
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Order #
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Submitted By
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Submitted Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Account
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Items
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {approvals.map((approval) => (
                  <tbody key={approval.id}>
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-semibold text-blue-600">
                        {approval.orderNumber}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{approval.submittedBy}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(approval.submittedDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{approval.accountNumber}</td>
                      <td className="px-6 py-4 text-center text-sm text-gray-600">
                        {approval.items.length}
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-semibold text-gray-900">
                        ${approval.total.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleApprove(approval)}
                            className="inline-flex items-center px-3 py-1.5 rounded-md bg-green-50 text-green-700 hover:bg-green-100 font-medium text-sm transition"
                          >
                            <Check className="w-4 h-4 mr-1" />
                            Approve
                          </button>
                          <button
                            onClick={() => handleReject(approval)}
                            className="inline-flex items-center px-3 py-1.5 rounded-md bg-red-50 text-red-700 hover:bg-red-100 font-medium text-sm transition"
                          >
                            <X className="w-4 h-4 mr-1" />
                            Reject
                          </button>
                          <button
                            onClick={() => toggleRow(approval.id)}
                            className="inline-flex items-center px-3 py-1.5 rounded-md bg-blue-50 text-blue-700 hover:bg-blue-100 font-medium text-sm transition"
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            {expandedRows.has(approval.id) ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                    {/* Expanded Row Details */}
                    {expandedRows.has(approval.id) && (
                      <tr className="bg-gray-50 border-t border-gray-200">
                        <td colSpan="7" className="px-6 py-4">
                          <div>
                            <h4 className="text-sm font-semibold text-gray-900 mb-3">Order Items</h4>
                            <div className="bg-white rounded border border-gray-200">
                              <table className="w-full text-sm">
                                <thead className="bg-gray-50 border-b border-gray-200">
                                  <tr>
                                    <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">
                                      SKU
                                    </th>
                                    <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">
                                      Product Name
                                    </th>
                                    <th className="px-4 py-2 text-center text-xs font-semibold text-gray-600">
                                      Qty
                                    </th>
                                    <th className="px-4 py-2 text-right text-xs font-semibold text-gray-600">
                                      Unit Price
                                    </th>
                                    <th className="px-4 py-2 text-right text-xs font-semibold text-gray-600">
                                      Line Total
                                    </th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                  {approval.items.map((item, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50">
                                      <td className="px-4 py-2 text-gray-600">{item.sku}</td>
                                      <td className="px-4 py-2 text-gray-900">{item.name}</td>
                                      <td className="px-4 py-2 text-center text-gray-600">{item.qty}</td>
                                      <td className="px-4 py-2 text-right text-gray-600">
                                        ${item.unitPrice.toFixed(2)}
                                      </td>
                                      <td className="px-4 py-2 text-right text-gray-900 font-semibold">
                                        ${(item.qty * item.unitPrice).toFixed(2)}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                    {/* Rejection Input Row */}
                    {showRejectInput === approval.id && (
                      <tr className="bg-red-50 border-t border-red-200">
                        <td colSpan="7" className="px-6 py-4">
                          <div className="bg-white p-4 rounded border border-red-200">
                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                              Rejection Reason
                            </label>
                            <textarea
                              value={rejectionReason}
                              onChange={(e) => setRejectionReason(e.target.value)}
                              placeholder="Enter the reason for rejecting this order..."
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                              rows="3"
                            />
                            <div className="flex gap-2 mt-3">
                              <button
                                onClick={() => confirmReject(approval)}
                                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 font-medium text-sm transition"
                              >
                                Confirm Rejection
                              </button>
                              <button
                                onClick={() => {
                                  setShowRejectInput(null);
                                  setRejectionReason('');
                                }}
                                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 font-medium text-sm transition"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Confirmation Dialog */}
      {confirmDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h2 className="text-lg font-bold text-gray-900 mb-2">Confirm Action</h2>
            <p className="text-gray-600 mb-6">{confirmDialog.message}</p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={cancelDialog}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 font-medium transition"
              >
                Cancel
              </button>
              <button
                onClick={confirmApprove}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 font-medium transition flex items-center gap-2"
              >
                <Check className="w-4 h-4" />
                Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
