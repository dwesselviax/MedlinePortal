import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShoppingCart as ShoppingCartIcon,
  Trash2,
  ChevronRight,
  Check,
  AlertTriangle,
  Package,
  Download,
  Printer,
  HelpCircle,
  Plus,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ShoppingCartPage() {
  const navigate = useNavigate();
  const { cartItems: rawCartItems, updateCartQty, removeFromCart, clearCart, submitOrder, user, currentAccount } = useApp();
  const [orderState, setOrderState] = useState('editing'); // 'editing', 'reviewing', 'confirmed'
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  // Normalize cart item field names
  const cartItems = rawCartItems.map(item => ({
    ...item,
    price: item.price ?? item.unitPrice,
    stock: item.stock ?? item.stockStatus,
    formulary: item.formulary ?? item.onFormulary,
  }));

  // Format address object as string
  const formattedAddress = currentAccount?.address
    ? (typeof currentAccount.address === 'string'
        ? currentAccount.address
        : `${currentAccount.address.street}, ${currentAccount.address.city}, ${currentAccount.address.state} ${currentAccount.address.zip}`)
    : '';

  // Order Details State
  const [orderHistory, setOrderHistory] = useState('');
  const [poNumber, setPoNumber] = useState('');
  const [paymentType, setPaymentType] = useState('Invoice Account');
  const [delayShipping, setDelayShipping] = useState('No Delay');
  const [acknowledgementEmail, setAcknowledgementEmail] = useState(user?.email || '');
  const [couponCode, setCouponCode] = useState('');
  const [notes, setNotes] = useState('');
  const [showLineComments, setShowLineComments] = useState(false);
  const [selectedItems, setSelectedItems] = useState(new Set());

  // Budget Data (simulated)
  const monthlyBudget = 50000;
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price || 0) * item.qty, 0);
  const remainingBudget = monthlyBudget - subtotal;
  const budgetPercentage = (subtotal / monthlyBudget) * 100;

  const handleSelectItem = (itemId) => {
    setSelectedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const handleSelectAll = () => {
    if (selectedItems.size === cartItems.length) {
      setSelectedItems(new Set());
    } else {
      setSelectedItems(new Set(cartItems.map((item) => item.sku)));
    }
  };

  const handleDeleteSelected = () => {
    selectedItems.forEach((sku) => {
      removeFromCart(sku);
    });
    setSelectedItems(new Set());
  };

  const handleUpdateQty = (sku, qty) => {
    updateCartQty(sku, parseInt(qty) || 0);
  };

  const handleAddBySku = (sku) => {
    // This would search and add a product by SKU
    // Implementation would depend on your backend
    console.log('Add by SKU:', sku);
  };

  const handleReview = () => {
    if (!poNumber.trim()) {
      alert('PO Number is required');
      return;
    }
    if (cartItems.length === 0) {
      alert('Please add items to your order');
      return;
    }
    setOrderState('reviewing');
  };

  const handleSubmit = () => {
    const orderData = {
      poNumber,
      paymentType,
      delayShipping,
      acknowledgementEmail,
      couponCode,
      notes,
      orderHistory,
    };

    const result = submitOrder(orderData);
    setConfirmedOrder(result);
    setOrderState('confirmed');
  };

  const handleStartNewOrder = () => {
    clearCart();
    setOrderState('editing');
    setPoNumber('');
    setPaymentType('Invoice Account');
    setDelayShipping('No Delay');
    setAcknowledgementEmail(user?.email || '');
    setCouponCode('');
    setNotes('');
    setShowLineComments(false);
    setSelectedItems(new Set());
  };

  if (orderState === 'confirmed' && confirmedOrder) {
    return (
      <OrderConfirmationView
        order={confirmedOrder}
        onContinueShopping={() => navigate('/products')}
        onViewOrders={() => navigate('/orders/search')}
        onReorder={() => {
          handleStartNewOrder();
          setOrderState('editing');
        }}
      />
    );
  }

  if (orderState === 'reviewing') {
    return (
      <ReviewOrderView
        cartItems={cartItems}
        orderDetails={{
          poNumber,
          paymentType,
          delayShipping,
          acknowledgementEmail,
          couponCode,
          notes,
          orderHistory,
          soldTo: currentAccount.name,
          deliveryAddress: formattedAddress,
          createdBy: user.name,
          date: new Date().toLocaleDateString(),
          subtotal,
          monthlyBudget,
        }}
        onEdit={() => setOrderState('editing')}
        onSubmit={handleSubmit}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">New Order</h1>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Save as PDF
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <Printer className="w-4 h-4" />
            Print
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Cart
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <HelpCircle className="w-4 h-4" />
            Help
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Order Details */}
        <div className="lg:col-span-2">
          {/* Order Details Section */}
          <div className="card space-y-6">
            <h2 className="text-xl font-bold text-gray-900 pb-4 border-b border-gray-200">
              Order Details
            </h2>

            {/* Internal Order History */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Internal Order History
              </label>
              <textarea
                value={orderHistory}
                onChange={(e) => setOrderHistory(e.target.value)}
                className="input-field w-full h-20 p-3"
                placeholder="Add internal notes here..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Created By</label>
                <div className="bg-gray-50 border border-gray-200 rounded-md py-2 px-3 text-gray-700">
                  {user.name}
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Date</label>
                <div className="bg-gray-50 border border-gray-200 rounded-md py-2 px-3 text-gray-700">
                  {new Date().toLocaleDateString()}
                </div>
              </div>
            </div>

            {/* Sold To Account */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-semibold text-gray-700">Sold To Account</label>
                <button className="text-xs text-blue-600 hover:text-blue-700 font-semibold">
                  Switch Account
                </button>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-md py-2 px-3 text-gray-700">
                {currentAccount.name}
              </div>
            </div>

            {/* Delivery Address */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-semibold text-gray-700">Delivery Address</label>
                <button className="text-xs text-blue-600 hover:text-blue-700 font-semibold">
                  Add Drop Ship
                </button>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-md py-2 px-3 text-gray-700">
                {formattedAddress}
              </div>
            </div>

            {/* PO Number - Required */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                PO Number <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={poNumber}
                onChange={(e) => setPoNumber(e.target.value)}
                className="input-field w-full"
                placeholder="Enter PO number..."
              />
            </div>

            {/* Delay Shipping */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Delay Shipping</label>
              <select
                value={delayShipping}
                onChange={(e) => setDelayShipping(e.target.value)}
                className="input-field w-full"
              >
                <option>No Delay</option>
                <option>1 Week</option>
                <option>2 Weeks</option>
                <option>1 Month</option>
                <option>Custom Date</option>
              </select>
            </div>

            {/* Payment Type */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Payment Type <span className="text-red-600">*</span>
              </label>
              <select
                value={paymentType}
                onChange={(e) => setPaymentType(e.target.value)}
                className="input-field w-full"
              >
                <option>Invoice Account</option>
                <option>Credit Card</option>
                <option>Purchase Order</option>
              </select>
            </div>

            {/* Acknowledgement Email */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-semibold text-gray-700">Acknowledgement Emails</label>
                <button className="text-xs text-blue-600 hover:text-blue-700 font-semibold">
                  Edit
                </button>
              </div>
              <input
                type="email"
                value={acknowledgementEmail}
                onChange={(e) => setAcknowledgementEmail(e.target.value)}
                className="input-field w-full"
              />
            </div>

            {/* Coupon Code */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-semibold text-gray-700">Coupon Code</label>
                <button className="text-xs text-blue-600 hover:text-blue-700 font-semibold">
                  Add Code
                </button>
              </div>
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="input-field w-full"
                placeholder="Enter coupon code..."
              />
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="input-field w-full h-20 p-3"
                placeholder="Add order notes..."
              />
            </div>
          </div>
        </div>

        {/* Right Column - Budget & Summary */}
        <div className="lg:col-span-1 space-y-6">
          {/* Budget Widget */}
          <div className="card space-y-4">
            <h3 className="text-lg font-bold text-gray-900">Budget Summary</h3>

            {/* Gauge */}
            <div className="space-y-2">
              <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    budgetPercentage > 80 ? 'bg-red-600' : budgetPercentage > 50 ? 'bg-orange-500' : 'bg-green-600'
                  }`}
                  style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
                />
              </div>
              <p className="text-xs text-gray-600">{budgetPercentage.toFixed(1)}% of monthly budget</p>
            </div>

            {/* Budget Details */}
            <div className="space-y-3 pt-4 border-t border-gray-200">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Monthly Budget</span>
                <span className="font-semibold text-gray-900">
                  ${monthlyBudget.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Used</span>
                <span className="font-semibold text-gray-900">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-gray-200">
                <span className="text-sm font-semibold text-gray-900">Remaining</span>
                <span
                  className={`font-bold text-lg ${
                    remainingBudget < 0 ? 'text-red-600' : 'text-green-600'
                  }`}
                >
                  ${remainingBudget.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="card space-y-4">
            <h3 className="text-lg font-bold text-gray-900">Order Summary</h3>

            <div className="space-y-3 border-b border-gray-200 pb-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Items</span>
                <span className="font-semibold text-gray-900">{cartItems.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Units</span>
                <span className="font-semibold text-gray-900">
                  {cartItems.reduce((sum, item) => sum + item.qty, 0)}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-lg font-semibold text-gray-900">Subtotal</span>
                <span className="text-lg font-bold text-gray-900">${subtotal.toFixed(2)}</span>
              </div>

              <div className="pt-4 space-y-3 border-t border-gray-200">
                <button
                  onClick={() => navigate('/products')}
                  className="btn-secondary w-full"
                >
                  Continue Shopping
                </button>
                <button
                  onClick={handleReview}
                  disabled={cartItems.length === 0 || !poNumber.trim()}
                  className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Review Order
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            <button className="btn-secondary w-full">Delete Order</button>
            <button className="btn-secondary w-full">Save and Close</button>
          </div>
        </div>
      </div>

      {/* Line Items Section - Full Width */}
      <div className="card space-y-4">
        <div className="flex justify-between items-center pb-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Order Items</h2>
              <button
                onClick={() => setShowLineComments(!showLineComments)}
                className="text-sm text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1"
              >
                {showLineComments ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {showLineComments ? 'Hide' : 'Show'} Comments
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600 text-lg">No items in your cart</p>
                <button
                  onClick={() => navigate('/products')}
                  className="btn-primary mt-4"
                >
                  Browse Products
                </button>
              </div>
            ) : (
              <>
                {/* Items Table */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50">
                        <th className="table-header">
                          <input
                            type="checkbox"
                            checked={selectedItems.size === cartItems.length && cartItems.length > 0}
                            onChange={handleSelectAll}
                            className="w-4 h-4 text-blue-600 rounded"
                          />
                        </th>
                        <th className="table-header text-left">#</th>
                        <th className="table-header text-left">SKU</th>
                        <th className="table-header text-left">Description</th>
                        <th className="table-header text-center">QTY</th>
                        <th className="table-header text-center">Unit</th>
                        <th className="table-header text-center">F</th>
                        <th className="table-header text-center">C</th>
                        <th className="table-header text-right">Unit Price</th>
                        <th className="table-header text-right">Net Value</th>
                        <th className="table-header text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map((item, index) => (
                        <React.Fragment key={item.id}>
                          <tr className="border-b border-gray-200 hover:bg-gray-50">
                            <td className="table-cell">
                              <input
                                type="checkbox"
                                checked={selectedItems.has(item.sku)}
                                onChange={() => handleSelectItem(item.sku)}
                                className="w-4 h-4 text-blue-600 rounded"
                              />
                            </td>
                            <td className="table-cell">{index + 1}</td>
                            <td className="table-cell font-mono text-sm whitespace-nowrap">
                              {item.sku}
                            </td>
                            <td className="table-cell">
                              <div>
                                <p className="font-semibold text-gray-900">{item.name}</p>
                                <div className="flex gap-1 mt-1">
                                  <span
                                    className={`text-xs font-semibold px-2 py-0.5 rounded ${
                                      item.stock === 'In Stock'
                                        ? 'badge-in-stock'
                                        : item.stock === 'Limited'
                                        ? 'badge-limited'
                                        : 'badge-backorder'
                                    }`}
                                  >
                                    {item.stock}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td className="table-cell">
                              <input
                                type="number"
                                min="1"
                                value={item.qty}
                                onChange={(e) => handleUpdateQty(item.sku, e.target.value)}
                                className="input-field w-16 text-center text-sm py-1"
                              />
                            </td>
                            <td className="table-cell text-center">{item.unit}</td>
                            <td className="table-cell text-center">
                              {item.formulary ? (
                                <Check className="w-4 h-4 text-green-600 mx-auto" />
                              ) : (
                                ''
                              )}
                            </td>
                            <td className="table-cell text-center">
                              {item.onContract ? (
                                <Check className="w-4 h-4 text-blue-600 mx-auto" />
                              ) : (
                                ''
                              )}
                            </td>
                            <td className="table-cell text-right font-semibold text-gray-900">
                              ${item.price.toFixed(2)}
                            </td>
                            <td className="table-cell text-right font-semibold text-gray-900">
                              ${(item.price * item.qty).toFixed(2)}
                            </td>
                            <td className="table-cell text-center">
                              <button
                                onClick={() => removeFromCart(item.sku)}
                                className="text-red-600 hover:text-red-700 p-1"
                                title="Delete item"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                          {showLineComments && (
                            <tr className="border-b border-gray-200 bg-gray-50">
                              <td colSpan="11" className="table-cell p-3">
                                <textarea
                                  className="input-field w-full text-sm h-16"
                                  placeholder="Add line comments..."
                                />
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Delete Selected Button */}
                {selectedItems.size > 0 && (
                  <div className="flex gap-2">
                    <button
                      onClick={handleDeleteSelected}
                      className="btn-danger flex items-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete Selected ({selectedItems.size})
                    </button>
                  </div>
                )}

                {/* Add Item Row */}
                <div className="border-t border-gray-200 pt-4">
                  <button className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2 text-sm">
                    <Plus className="w-4 h-4" />
                    Add Item by SKU
                  </button>
                </div>
              </>
            )}
          </div>
    </div>
  );
}

// Review Order View Component
function ReviewOrderView({ cartItems, orderDetails, onEdit, onSubmit }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold text-gray-900">Review Order</h1>
        <button
          onClick={onEdit}
          className="btn-secondary flex items-center gap-2"
        >
          Edit Order
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card space-y-4">
            <h2 className="text-xl font-bold text-gray-900 pb-4 border-b border-gray-200">
              Order Details
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Created By</p>
                <p className="font-semibold text-gray-900">{orderDetails.createdBy}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Date</p>
                <p className="font-semibold text-gray-900">{orderDetails.date}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Sold To</p>
                <p className="font-semibold text-gray-900">{orderDetails.soldTo}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">PO Number</p>
                <p className="font-semibold text-gray-900">{orderDetails.poNumber}</p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <p className="text-sm text-gray-600 mb-1">Delivery Address</p>
              <p className="font-semibold text-gray-900">{orderDetails.deliveryAddress}</p>
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Type</span>
                <span className="font-semibold text-gray-900">{orderDetails.paymentType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold text-gray-900">{orderDetails.delayShipping}</span>
              </div>
            </div>
          </div>

          {/* Items Summary */}
          <div className="card space-y-4">
            <h2 className="text-xl font-bold text-gray-900 pb-4 border-b border-gray-200">
              Order Items
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="table-header text-left">SKU</th>
                    <th className="table-header text-left">Description</th>
                    <th className="table-header text-center">QTY</th>
                    <th className="table-header text-right">Unit Price</th>
                    <th className="table-header text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item) => (
                    <tr key={item.id} className="border-b border-gray-200">
                      <td className="table-cell font-mono">{item.sku}</td>
                      <td className="table-cell">{item.name}</td>
                      <td className="table-cell text-center">{item.qty}</td>
                      <td className="table-cell text-right">${item.price.toFixed(2)}</td>
                      <td className="table-cell text-right font-semibold">
                        ${(item.price * item.qty).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {orderDetails.notes && (
              <div className="border-t border-gray-200 pt-4">
                <p className="text-sm text-gray-600 mb-1">Notes</p>
                <p className="text-gray-900">{orderDetails.notes}</p>
              </div>
            )}
          </div>
        </div>

        {/* Summary Panel */}
        <div className="lg:col-span-1">
          <div className="card space-y-4 sticky top-24">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-2">Order Total</p>
              <p className="text-3xl font-bold text-blue-600">
                ${orderDetails.subtotal.toFixed(2)}
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t border-gray-200">
              <div className="flex justify-between">
                <span className="text-gray-600">Items</span>
                <span className="font-semibold">{cartItems.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Units</span>
                <span className="font-semibold">
                  {cartItems.reduce((sum, item) => sum + item.qty, 0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Budget Used</span>
                <span className="font-semibold">
                  {((orderDetails.subtotal / orderDetails.monthlyBudget) * 100).toFixed(1)}%
                </span>
              </div>
            </div>

            <button
              onClick={onSubmit}
              className="btn-accent w-full flex items-center justify-center gap-2 mt-6 py-3 text-lg"
            >
              <Check className="w-5 h-5" />
              Submit Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Order Confirmation View Component
function OrderConfirmationView({ order, onContinueShopping, onViewOrders, onReorder }) {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="card text-center py-12 space-y-6">
        {/* Success Icon */}
        <div className="flex justify-center">
          <div className="bg-green-100 rounded-full p-4">
            <Check className="w-12 h-12 text-green-600" />
          </div>
        </div>

        {/* Success Message */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Submitted Successfully!</h1>
          <p className="text-gray-600">Your order has been received and is being processed.</p>
        </div>

        {/* Order Number */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <p className="text-sm text-gray-600 mb-2">Order Number</p>
          <p className="text-3xl font-bold text-blue-600 font-mono">{order.orderNumber}</p>
          <p className="text-xs text-gray-500 mt-2">
            Submitted: {new Date(order.timestamp).toLocaleString()}
          </p>
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 rounded-lg p-6 space-y-3">
          <h3 className="font-bold text-gray-900 mb-4">Order Summary</h3>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Number of Items</span>
            <span className="font-semibold text-gray-900">{order.items.length}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Total Units</span>
            <span className="font-semibold text-gray-900">
              {order.items.reduce((sum, item) => sum + item.qty, 0)}
            </span>
          </div>
          <div className="flex justify-between text-sm border-t border-gray-200 pt-3">
            <span className="text-gray-900 font-semibold">Order Total</span>
            <span className="font-bold text-gray-900">
              ${order.items.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2)}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-4">
          <button
            onClick={onReorder}
            className="btn-primary w-full py-3"
          >
            Create New Order
          </button>
          <button
            onClick={onViewOrders}
            className="btn-secondary w-full py-3"
          >
            View My Orders
          </button>
          <button
            onClick={onContinueShopping}
            className="btn-secondary w-full py-3"
          >
            Continue Shopping
          </button>
        </div>

        {/* Note */}
        <p className="text-xs text-gray-500 pt-4">
          You will receive an order confirmation email shortly. Check your email for tracking
          information.
        </p>
      </div>
    </div>
  );
}
