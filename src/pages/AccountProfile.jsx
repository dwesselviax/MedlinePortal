import { useState } from 'react';
import { Save, Eye, EyeOff, Check, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AccountProfile() {
  const { user, updateUser, addNotification } = useApp();

  // Personal Info State
  const [personalInfo, setPersonalInfo] = useState({
    name: user.name || '',
    email: user.email || '',
    phone: user.phone || '',
  });

  // Password State
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // UI State
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [savedCards, setSavedCards] = useState([
    {
      id: 'card_001',
      type: 'Visa',
      last4: '4242',
      isDefault: true,
      expiry: '12/25',
    },
    {
      id: 'card_002',
      type: 'Mastercard',
      last4: '8888',
      isDefault: false,
      expiry: '08/26',
    },
  ]);

  const [preferences, setPreferences] = useState({
    defaultPayment: 'credit-card',
    defaultDeliveryAccount: 'ACCT-001',
    defaultPOFormat: 'PO-[YYYY]-[XXXXX]',
    emailNotifications: true,
  });

  // Handlers
  const handlePersonalInfoChange = (field, value) => {
    setPersonalInfo(prev => ({ ...prev, [field]: value }));
  };

  const handleSavePersonalInfo = () => {
    updateUser(personalInfo);
    addNotification({
      type: 'success',
      message: 'Personal information updated successfully',
    });
  };

  const handlePasswordChange = (field, value) => {
    setPasswordForm(prev => ({ ...prev, [field]: value }));
  };

  const handleUpdatePassword = () => {
    if (!passwordForm.currentPassword) {
      addNotification({
        type: 'error',
        message: 'Please enter your current password',
      });
      return;
    }
    if (!passwordForm.newPassword) {
      addNotification({
        type: 'error',
        message: 'Please enter a new password',
      });
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      addNotification({
        type: 'error',
        message: 'Passwords do not match',
      });
      return;
    }
    if (passwordForm.newPassword.length < 8) {
      addNotification({
        type: 'error',
        message: 'Password must be at least 8 characters',
      });
      return;
    }

    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
    addNotification({
      type: 'success',
      message: 'Password updated successfully',
    });
  };

  const toggleCardDefault = (cardId) => {
    setSavedCards(prev =>
      prev.map(card => ({
        ...card,
        isDefault: card.id === cardId,
      }))
    );
  };

  const handleSavePreferences = () => {
    addNotification({
      type: 'success',
      message: 'Ordering preferences saved successfully',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        <p className="text-gray-600 mt-1">Manage your account settings and preferences</p>
      </div>

      {/* Personal Information Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Personal Information</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              value={personalInfo.name}
              onChange={(e) => handlePersonalInfoChange('name', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              value={personalInfo.email}
              onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
            <input
              type="tel"
              value={personalInfo.phone}
              onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
              placeholder="(555) 123-4567"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Role</label>
            <div className="px-4 py-2 bg-gray-50 border border-gray-300 rounded-md text-gray-600">
              {user.role}
            </div>
          </div>
          <button
            onClick={handleSavePersonalInfo}
            className="mt-2 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium transition"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </button>
        </div>
      </div>

      {/* Password Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Password</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Current Password</label>
            <div className="relative">
              <input
                type={showCurrentPassword ? 'text' : 'password'}
                value={passwordForm.currentPassword}
                onChange={(e) => handlePasswordChange('currentPassword', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-700"
              >
                {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">New Password</label>
            <div className="relative">
              <input
                type={showNewPassword ? 'text' : 'password'}
                value={passwordForm.newPassword}
                onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-700"
              >
                {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Confirm Password</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={passwordForm.confirmPassword}
                onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-700"
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <button
            onClick={handleUpdatePassword}
            className="mt-2 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium transition"
          >
            <Save className="w-4 h-4 mr-2" />
            Update Password
          </button>
        </div>
      </div>

      {/* Credit Card Management Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Credit Card Management</h2>
        <div className="space-y-4 mb-4">
          {savedCards.map((card) => (
            <div key={card.id} className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
              <div>
                <p className="font-semibold text-gray-900">
                  {card.type} ending in {card.last4}
                </p>
                <p className="text-sm text-gray-600">Expires {card.expiry}</p>
              </div>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="defaultCard"
                    checked={card.isDefault}
                    onChange={() => toggleCardDefault(card.id)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-gray-600">Default</span>
                </label>
              </div>
            </div>
          ))}
        </div>
        <button className="inline-flex items-center px-4 py-2 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 font-medium transition">
          Add New Card
        </button>
      </div>

      {/* Ordering Preferences Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Ordering Preferences</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Default Payment Type
            </label>
            <select
              value={preferences.defaultPayment}
              onChange={(e) => setPreferences(prev => ({ ...prev, defaultPayment: e.target.value }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="credit-card">Credit Card</option>
              <option value="po">Purchase Order</option>
              <option value="ach">ACH Transfer</option>
              <option value="invoice">Invoice Terms</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Default Delivery Account
            </label>
            <select
              value={preferences.defaultDeliveryAccount}
              onChange={(e) => setPreferences(prev => ({ ...prev, defaultDeliveryAccount: e.target.value }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="ACCT-001">Mercy General Hospital (ACCT-001)</option>
              <option value="ACCT-002">Riverside Medical Center (ACCT-002)</option>
              <option value="ACCT-003">Stanford Health (ACCT-003)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Default PO Number Format
            </label>
            <input
              type="text"
              value={preferences.defaultPOFormat}
              onChange={(e) => setPreferences(prev => ({ ...prev, defaultPOFormat: e.target.value }))}
              placeholder="e.g., PO-[YYYY]-[XXXXX]"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-2 py-2">
            <input
              type="checkbox"
              id="emailNotifications"
              checked={preferences.emailNotifications}
              onChange={(e) =>
                setPreferences(prev => ({ ...prev, emailNotifications: e.target.checked }))
              }
              className="w-4 h-4 rounded border-gray-300"
            />
            <label htmlFor="emailNotifications" className="text-sm text-gray-700">
              Email me notifications about orders
            </label>
          </div>
          <button
            onClick={handleSavePreferences}
            className="mt-4 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium transition"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
}
