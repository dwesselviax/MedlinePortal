import { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function UploadOrders() {
  const { user, currentAccount } = useApp();
  const [fileFormat, setFileFormat] = useState('Excel');
  const [submitImmediately, setSubmitImmediately] = useState(true);
  const [notificationEmail, setNotificationEmail] = useState(user.email);
  const [ccEmail, setCcEmail] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFileSelect = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setUploadStatus(null);
      setUploadProgress(0);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setUploadedFile(file);
      setUploadStatus(null);
      setUploadProgress(0);
    }
  };

  const handleUpload = () => {
    if (!uploadedFile) {
      alert('Please select a file first');
      return;
    }

    // Simulate file upload with progress
    setUploadStatus('uploading');
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploadStatus('success');
          return 100;
        }
        return prev + Math.random() * 30;
      });
    }, 300);

    // Simulate completion after 2 seconds
    setTimeout(() => {
      clearInterval(interval);
      setUploadProgress(100);
      setUploadStatus('success');
    }, 2000);
  };

  const handleReset = () => {
    setUploadedFile(null);
    setUploadStatus(null);
    setUploadProgress(0);
    setFileFormat('Excel');
    setSubmitImmediately(true);
    setNotificationEmail(user.email);
    setCcEmail('');
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Upload Orders</h1>
        <p className="text-gray-600 mt-1">Bulk upload orders to your account</p>
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-gray-700">
          Need help with the order format? Download the{' '}
          <a href="#" className="text-blue-600 font-medium hover:underline">
            Order Upload Format Guide
          </a>
        </p>
      </div>

      {/* Template Downloads */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Download Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href="#"
            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
          >
            <div>
              <p className="font-medium text-gray-900">Non Home Health Template</p>
              <p className="text-sm text-gray-600">For standard orders</p>
            </div>
            <span className="text-blue-600 font-medium">Download</span>
          </a>
          <a
            href="#"
            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
          >
            <div>
              <p className="font-medium text-gray-900">Home Health Template</p>
              <p className="text-sm text-gray-600">For home health orders</p>
            </div>
            <span className="text-blue-600 font-medium">Download</span>
          </a>
        </div>
      </div>

      {/* File Format Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">File Format</h2>
        <select
          value={fileFormat}
          onChange={(e) => setFileFormat(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="Excel">Excel (.xlsx, .xls)</option>
          <option value="Text Delimited">Text Delimited (.txt, .csv)</option>
          <option value="VLX">VLX Format (.vlx)</option>
        </select>
      </div>

      {/* File Upload Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Upload File</h2>

        {/* Drag and Drop Area */}
        <div
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 hover:bg-blue-50 transition cursor-pointer"
        >
          <input
            type="file"
            id="file-upload"
            onChange={handleFileSelect}
            className="hidden"
            accept=".xlsx,.xls,.csv,.txt,.vlx"
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            <div className="flex flex-col items-center gap-2">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
              <div>
                <p className="text-lg font-medium text-gray-900">Drag and drop your file here</p>
                <p className="text-sm text-gray-600">or click to select from your computer</p>
              </div>
              <p className="text-xs text-gray-500 mt-2">Supported formats: Excel, CSV, Text Delimited, VLX</p>
            </div>
          </label>
        </div>

        {/* Selected File Display */}
        {uploadedFile && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.414l4 4v10.172A2 2 0 0116 18H6a2 2 0 01-2-2V4z" />
                </svg>
                <div>
                  <p className="font-medium text-gray-900">{uploadedFile.name}</p>
                  <p className="text-sm text-gray-600">
                    {(uploadedFile.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              </div>
              <button
                onClick={() => setUploadedFile(null)}
                className="text-red-600 hover:text-red-800 font-medium text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Options Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Options</h2>

        {/* Submit Options */}
        <div className="space-y-3 mb-6">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="submit-option"
              value="immediately"
              checked={submitImmediately}
              onChange={() => setSubmitImmediately(true)}
              className="rounded border-gray-300"
            />
            <span className="text-gray-900">Submit order immediately</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="submit-option"
              value="review"
              checked={!submitImmediately}
              onChange={() => setSubmitImmediately(false)}
              className="rounded border-gray-300"
            />
            <span className="text-gray-900">Review before submitting</span>
          </label>
        </div>

        {/* Notification Section */}
        <div className="border-t border-gray-200 pt-6 space-y-4">
          <h3 className="font-semibold text-gray-900">Notifications</h3>

          {/* Primary Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={notificationEmail}
              onChange={(e) => setNotificationEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* CC Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">CC (Optional)</label>
            <input
              type="email"
              value={ccEmail}
              onChange={(e) => setCcEmail(e.target.value)}
              placeholder="additional.email@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Upload Progress Section */}
      {uploadStatus && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Upload Status</h2>

          {uploadStatus === 'uploading' && (
            <>
              <p className="text-sm text-gray-600 mb-3">Uploading file...</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-700 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 mt-2">{Math.round(uploadProgress)}% complete</p>
            </>
          )}

          {uploadStatus === 'success' && (
            <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
              <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <div>
                <p className="font-medium text-green-800">File uploaded successfully</p>
                <p className="text-sm text-green-700">Your file has been received and is being processed.</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3 justify-end">
        <button
          onClick={handleReset}
          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
        >
          Reset
        </button>
        <button
          onClick={handleUpload}
          disabled={!uploadedFile}
          className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Upload
        </button>
      </div>

      {/* Footer Note */}
      <div className="bg-gray-50 rounded-lg border border-gray-200 p-4">
        <p className="text-xs text-gray-600">
          Note: Please ensure your file is properly formatted according to the Medline template standards. Invalid rows will be flagged during processing.
        </p>
      </div>
    </div>
  );
}
