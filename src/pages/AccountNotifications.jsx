import { useState } from 'react';
import { Save, Bell } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AccountNotifications() {
  const { addNotification } = useApp();

  const [orderNotifications, setOrderNotifications] = useState({
    orderConfirmation: true,
    shipmentNotifications: true,
    deliveryConfirmation: true,
    backorderAlerts: true,
    returnStatusUpdates: true,
  });

  const [accountNotifications, setAccountNotifications] = useState({
    budgetAlerts: true,
    budgetThreshold: 5000,
    approvalRequiredAlerts: true,
    priceChangeNotifications: false,
    contractExpirationAlerts: true,
  });

  const [contactPreferences, setContactPreferences] = useState({
    primaryEmail: 'sallytest@test.com',
    ccEmails: 'purchasing@example.com, finance@example.com',
    notificationFrequency: 'immediate',
  });

  const handleOrderNotificationToggle = (key) => {
    setOrderNotifications(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleAccountNotificationToggle = (key) => {
    setAccountNotifications(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleContactPreferenceChange = (field, value) => {
    setContactPreferences(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleBudgetThresholdChange = (value) => {
    setAccountNotifications(prev => ({
      ...prev,
      budgetThreshold: Math.max(0, value),
    }));
  };

  const handleSavePreferences = () => {
    addNotification({
      type: 'success',
      message: 'Notification preferences saved successfully',
    });
  };

  const ToggleSwitch = ({ checked, onChange }) => (
    <button
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        checked ? 'bg-blue-600' : 'bg-gray-300'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Notification Preferences</h1>
        <p className="text-gray-600 mt-1">Manage how and when you receive notifications</p>
      </div>

      {/* Order Notifications Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-gray-900">Order Notifications</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="text-sm font-semibold text-gray-900">Order Confirmation Email</p>
              <p className="text-xs text-gray-600">Receive email when order is confirmed</p>
            </div>
            <ToggleSwitch
              checked={orderNotifications.orderConfirmation}
              onChange={() => handleOrderNotificationToggle('orderConfirmation')}
            />
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="text-sm font-semibold text-gray-900">Shipment Notifications</p>
              <p className="text-xs text-gray-600">Track shipment status updates</p>
            </div>
            <ToggleSwitch
              checked={orderNotifications.shipmentNotifications}
              onChange={() => handleOrderNotificationToggle('shipmentNotifications')}
            />
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="text-sm font-semibold text-gray-900">Delivery Confirmation</p>
              <p className="text-xs text-gray-600">Notify when items are delivered</p>
            </div>
            <ToggleSwitch
              checked={orderNotifications.deliveryConfirmation}
              onChange={() => handleOrderNotificationToggle('deliveryConfirmation')}
            />
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="text-sm font-semibold text-gray-900">Backorder Alerts</p>
              <p className="text-xs text-gray-600">Alert when items are on backorder</p>
            </div>
            <ToggleSwitch
              checked={orderNotifications.backorderAlerts}
              onChange={() => handleOrderNotificationToggle('backorderAlerts')}
            />
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-semibold text-gray-900">Return Status Updates</p>
              <p className="text-xs text-gray-600">Updates on return processing status</p>
            </div>
            <ToggleSwitch
              checked={orderNotifications.returnStatusUpdates}
              onChange={() => handleOrderNotificationToggle('returnStatusUpdates')}
            />
          </div>
        </div>
      </div>

      {/* Account Notifications Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-gray-900">Account Notifications</h2>
        </div>
        <div className="space-y-4">
          <div className="py-3 border-b border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm font-semibold text-gray-900">Budget Alerts</p>
                <p className="text-xs text-gray-600">Alert when spending reaches threshold</p>
              </div>
              <ToggleSwitch
                checked={accountNotifications.budgetAlerts}
                onChange={() => handleAccountNotificationToggle('budgetAlerts')}
              />
            </div>
            {accountNotifications.budgetAlerts && (
              <div className="ml-0">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Budget Threshold ($)
                </label>
                <input
                  type="number"
                  value={accountNotifications.budgetThreshold}
                  onChange={(e) => handleBudgetThresholdChange(parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            )}
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="text-sm font-semibold text-gray-900">Approval Required Alerts</p>
              <p className="text-xs text-gray-600">Notify when approvals are needed</p>
            </div>
            <ToggleSwitch
              checked={accountNotifications.approvalRequiredAlerts}
              onChange={() => handleAccountNotificationToggle('approvalRequiredAlerts')}
            />
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="text-sm font-semibold text-gray-900">Price Change Notifications</p>
              <p className="text-xs text-gray-600">Alert when product prices change</p>
            </div>
            <ToggleSwitch
              checked={accountNotifications.priceChangeNotifications}
              onChange={() => handleAccountNotificationToggle('priceChangeNotifications')}
            />
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-semibold text-gray-900">Contract Expiration Alerts</p>
              <p className="text-xs text-gray-600">Notify before contracts expire</p>
            </div>
            <ToggleSwitch
              checked={accountNotifications.contractExpirationAlerts}
              onChange={() => handleAccountNotificationToggle('contractExpirationAlerts')}
            />
          </div>
        </div>
      </div>

      {/* Contact Preferences Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Contact Preferences</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Primary Email</label>
            <input
              type="email"
              value={contactPreferences.primaryEmail}
              onChange={(e) => handleContactPreferenceChange('primaryEmail', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              CC Emails (comma-separated)
            </label>
            <input
              type="text"
              value={contactPreferences.ccEmails}
              onChange={(e) => handleContactPreferenceChange('ccEmails', e.target.value)}
              placeholder="email1@example.com, email2@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-600 mt-1">
              Additional email addresses to receive notifications
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Notification Frequency
            </label>
            <select
              value={contactPreferences.notificationFrequency}
              onChange={(e) => handleContactPreferenceChange('notificationFrequency', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="immediate">Immediate</option>
              <option value="daily">Daily Digest</option>
              <option value="weekly">Weekly Summary</option>
            </select>
            <p className="text-xs text-gray-600 mt-1">
              How often you'd like to receive notifications
            </p>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSavePreferences}
          className="inline-flex items-center px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium transition"
        >
          <Save className="w-4 h-4 mr-2" />
          Save Preferences
        </button>
      </div>
    </div>
  );
}
