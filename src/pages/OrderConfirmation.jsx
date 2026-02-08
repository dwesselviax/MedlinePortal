import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Check, ShoppingCart, ClipboardList, Home } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function OrderConfirmation() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems } = useApp();
  const [orderData, setOrderData] = useState(null);

  // Get order data from route state or generate demo data
  useEffect(() => {
    if (location.state?.orderData) {
      setOrderData(location.state.orderData);
    } else {
      // Demo data for when navigating directly to this page
      setOrderData({
        orderNumber: 'ORD-' + Date.now(),
        timestamp: new Date().toISOString(),
        items: cartItems,
        subtotal: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
      });
    }
  }, [location.state, cartItems]);

  if (!orderData) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Loading confirmation...</p>
      </div>
    );
  }

  const handleReorder = () => {
    // Re-add all items to cart and navigate to shopping cart
    navigate('/cart', { state: { reorderItems: orderData.items } });
  };

  const handleContinueShopping = () => {
    navigate('/products');
  };

  const handleViewOrders = () => {
    navigate('/orders/search');
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Success Card */}
      <div className="card space-y-8 py-12">
        {/* Success Icon */}
        <div className="flex justify-center">
          <div className="bg-green-100 rounded-full p-6 ring-4 ring-green-50">
            <Check className="w-16 h-16 text-green-600" strokeWidth={1.5} />
          </div>
        </div>

        {/* Success Message */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-bold text-gray-900">
            Order Submitted Successfully!
          </h1>
          <p className="text-lg text-gray-600">
            Your order has been received and is being processed.
          </p>
        </div>

        {/* Order Number Display */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 rounded-lg p-8 text-center">
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-2">
            Your Order Number
          </p>
          <p className="text-4xl font-bold text-blue-900 font-mono tracking-wider">
            {orderData.orderNumber}
          </p>
          <p className="text-xs text-blue-700 mt-3">
            {new Date(orderData.timestamp).toLocaleString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
            })}
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200" />

        {/* Order Summary */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>

          {/* Items Table */}
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="table-header text-left">SKU</th>
                  <th className="table-header text-left">Product</th>
                  <th className="table-header text-center">Qty</th>
                  <th className="table-header text-center">Unit</th>
                  <th className="table-header text-right">Unit Price</th>
                  <th className="table-header text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {orderData.items && orderData.items.length > 0 ? (
                  orderData.items.map((item, index) => (
                    <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="table-cell font-mono font-semibold text-blue-600">
                        {item.sku}
                      </td>
                      <td className="table-cell">
                        <div className="flex flex-col">
                          <span className="font-semibold text-gray-900">{item.name}</span>
                          <div className="flex gap-1 mt-1">
                            {item.onContract && (
                              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-semibold">
                                Contract
                              </span>
                            )}
                            {item.formulary && (
                              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded font-semibold">
                                Formulary
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="table-cell text-center font-semibold">
                        {item.quantity || item.qty}
                      </td>
                      <td className="table-cell text-center text-gray-700">
                        {item.unit}
                      </td>
                      <td className="table-cell text-right">
                        ${item.price.toFixed(2)}
                      </td>
                      <td className="table-cell text-right font-bold text-gray-900">
                        ${(item.price * (item.quantity || item.qty)).toFixed(2)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="table-cell text-center text-gray-500 py-6">
                      No items in this order
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <p className="text-xs text-gray-600 mb-1">Number of Items</p>
              <p className="text-2xl font-bold text-gray-900">
                {orderData.items ? orderData.items.length : 0}
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <p className="text-xs text-gray-600 mb-1">Total Units</p>
              <p className="text-2xl font-bold text-gray-900">
                {orderData.items
                  ? orderData.items.reduce((sum, item) => sum + (item.quantity || item.qty), 0)
                  : 0}
              </p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200 md:col-span-2">
              <p className="text-xs text-blue-600 font-semibold mb-1">ORDER TOTAL</p>
              <p className="text-2xl font-bold text-blue-900">
                ${orderData.subtotal ? orderData.subtotal.toFixed(2) : '0.00'}
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200" />

        {/* Next Steps */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
          <h3 className="font-semibold text-blue-900 flex items-center gap-2">
            <Check className="w-5 h-5" />
            What Happens Next?
          </h3>
          <ul className="text-sm text-blue-800 space-y-1 ml-7">
            <li>A confirmation email will be sent to your email address shortly</li>
            <li>Your order will be reviewed and prepared for shipment</li>
            <li>You can track your order status in "View My Orders"</li>
            <li>An acknowledgement will be sent once your order ships</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-4">
          {/* Primary Action - Continue Shopping */}
          <button
            onClick={handleContinueShopping}
            className="btn-primary w-full py-3 flex items-center justify-center gap-2 text-lg font-semibold"
          >
            <ShoppingCart className="w-5 h-5" />
            Continue Shopping
          </button>

          {/* Secondary Actions */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleReorder}
              className="btn-secondary py-3 flex items-center justify-center gap-2 font-semibold"
            >
              <ShoppingCart className="w-4 h-4" />
              Create New Order
            </button>
            <button
              onClick={handleViewOrders}
              className="btn-secondary py-3 flex items-center justify-center gap-2 font-semibold"
            >
              <ClipboardList className="w-4 h-4" />
              View Orders
            </button>
          </div>

          {/* Back to Home */}
          <button
            onClick={() => navigate('/')}
            className="text-blue-600 hover:text-blue-700 font-semibold w-full py-2 flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </button>
        </div>

        {/* Footer Note */}
        <div className="text-center pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            Please keep your order number for your records. You can use it to track your order or
            contact customer support.
          </p>
        </div>
      </div>

      {/* Contact Support Card */}
      <div className="card space-y-3 bg-gray-50">
        <h3 className="font-bold text-gray-900">Need Help?</h3>
        <p className="text-sm text-gray-600">
          If you have any questions about your order, please contact our customer support team:
        </p>
        <div className="space-y-2 text-sm">
          <p>
            <span className="font-semibold text-gray-700">Phone:</span>
            <a href="tel:1-800-633-5463" className="text-blue-600 hover:text-blue-700 ml-2">
              1-800-633-5463
            </a>
          </p>
          <p>
            <span className="font-semibold text-gray-700">Email:</span>
            <a href="mailto:support@example.com" className="text-blue-600 hover:text-blue-700 ml-2">
              support@example.com
            </a>
          </p>
          <p>
            <span className="font-semibold text-gray-700">Hours:</span>
            <span className="text-gray-600 ml-2">Monday - Friday, 8:00 AM - 6:00 PM EST</span>
          </p>
        </div>
      </div>
    </div>
  );
}
