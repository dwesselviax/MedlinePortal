import { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY',
];

export default function ManageDropShips() {
  const { addNotification } = useApp();

  const [addresses, setAddresses] = useState([
    {
      id: 'addr_001',
      name: 'Main Hospital Campus',
      addressLine1: '456 Health Lane',
      addressLine2: 'Building A',
      city: 'San Francisco',
      state: 'CA',
      zip: '94108',
    },
    {
      id: 'addr_002',
      name: 'Satellite Clinic',
      addressLine1: '789 Care Street',
      addressLine2: 'Suite 200',
      city: 'Los Angeles',
      state: 'CA',
      zip: '90001',
    },
    {
      id: 'addr_003',
      name: 'Emergency Department',
      addressLine1: '1000 Medical Road',
      addressLine2: '',
      city: 'Palo Alto',
      state: 'CA',
      zip: '94301',
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    zip: '',
  });

  const resetForm = () => {
    setFormData({
      name: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      zip: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (address) => {
    setFormData(address);
    setEditingId(address.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      setAddresses(addresses.filter(a => a.id !== id));
      addNotification({
        type: 'success',
        message: 'Address deleted successfully',
      });
    }
  };

  const handleFormChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      addNotification({
        type: 'error',
        message: 'Please enter an address name',
      });
      return false;
    }
    if (!formData.addressLine1.trim()) {
      addNotification({
        type: 'error',
        message: 'Please enter address line 1',
      });
      return false;
    }
    if (!formData.city.trim()) {
      addNotification({
        type: 'error',
        message: 'Please enter a city',
      });
      return false;
    }
    if (!formData.state) {
      addNotification({
        type: 'error',
        message: 'Please select a state',
      });
      return false;
    }
    if (!formData.zip.trim()) {
      addNotification({
        type: 'error',
        message: 'Please enter a zip code',
      });
      return false;
    }
    return true;
  };

  const handleSave = () => {
    if (!validateForm()) {
      return;
    }

    if (editingId) {
      setAddresses(addresses.map(a =>
        a.id === editingId ? { ...formData, id: editingId } : a
      ));
      addNotification({
        type: 'success',
        message: 'Address updated successfully',
      });
    } else {
      const newAddress = {
        ...formData,
        id: `addr_${Date.now()}`,
      };
      setAddresses([...addresses, newAddress]);
      addNotification({
        type: 'success',
        message: 'Address added successfully',
      });
    }
    resetForm();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manage Drop Ship Addresses</h1>
          <p className="text-gray-600 mt-1">Create and manage delivery locations for your orders</p>
        </div>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium transition"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add New Address
          </button>
        )}
      </div>

      {/* New/Edit Address Form */}
      {showForm && (
        <div className="bg-blue-50 rounded-lg border-2 border-blue-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            {editingId ? 'Edit Address' : 'Add New Address'}
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Address Name / Location
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleFormChange('name', e.target.value)}
                placeholder="e.g., Main Campus, Satellite Clinic"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Address Line 1
              </label>
              <input
                type="text"
                value={formData.addressLine1}
                onChange={(e) => handleFormChange('addressLine1', e.target.value)}
                placeholder="Street address"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Address Line 2 (Optional)
              </label>
              <input
                type="text"
                value={formData.addressLine2}
                onChange={(e) => handleFormChange('addressLine2', e.target.value)}
                placeholder="Apartment, suite, building, etc."
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">City</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => handleFormChange('city', e.target.value)}
                  placeholder="City"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">State</label>
                <select
                  value={formData.state}
                  onChange={(e) => handleFormChange('state', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select State</option>
                  {STATES.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Zip Code
                </label>
                <input
                  type="text"
                  value={formData.zip}
                  onChange={(e) => handleFormChange('zip', e.target.value)}
                  placeholder="12345"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-3 justify-end pt-4">
              <button
                onClick={resetForm}
                className="inline-flex items-center px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 font-medium transition"
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium transition"
              >
                <Save className="w-4 h-4 mr-2" />
                {editingId ? 'Update Address' : 'Add Address'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Addresses List */}
      <div className="space-y-3">
        {addresses.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <p className="text-gray-600 mb-4">No addresses saved yet</p>
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium transition"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add First Address
            </button>
          </div>
        ) : (
          addresses.map((address) => (
            <div
              key={address.id}
              className="bg-white rounded-lg border border-gray-200 p-4 hover:border-blue-300 transition"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{address.name}</h3>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>{address.addressLine1}</p>
                    {address.addressLine2 && <p>{address.addressLine2}</p>}
                    <p>
                      {address.city}, {address.state} {address.zip}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2 ml-4 flex-shrink-0">
                  <button
                    onClick={() => handleEdit(address)}
                    className="inline-flex items-center px-3 py-2 border border-blue-300 bg-blue-50 text-blue-700 rounded-md hover:bg-blue-100 transition text-sm font-medium"
                  >
                    <Edit2 className="w-4 h-4 mr-1" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(address.id)}
                    className="inline-flex items-center px-3 py-2 border border-red-300 bg-red-50 text-red-700 rounded-md hover:bg-red-100 transition text-sm font-medium"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Info Box */}
      {addresses.length > 0 && (
        <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
          <p className="text-blue-900 text-sm">
            <strong>Tip:</strong> You can select any of these addresses when placing orders. Use the address name to identify locations easily.
          </p>
        </div>
      )}
    </div>
  );
}
