import { useState, useEffect } from 'react';
import { ChevronUp, ChevronDown, Check, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function JwtPanel() {
  const { jwtToken, setJwtToken } = useApp();
  const [isExpanded, setIsExpanded] = useState(false);
  const [endpoint, setEndpoint] = useState('https://api.viax.io/graphql');
  const [token, setToken] = useState('');
  const [savedStatus, setSavedStatus] = useState(null);

  // Load saved configuration from localStorage on mount
  useEffect(() => {
    const savedEndpoint = localStorage.getItem('gql_endpoint');
    const savedToken = localStorage.getItem('jwt_token');

    if (savedEndpoint) setEndpoint(savedEndpoint);
    if (savedToken) setToken(savedToken);
  }, []);

  // Update local token state when context changes
  useEffect(() => {
    if (jwtToken) {
      setToken(jwtToken);
    }
  }, [jwtToken]);

  const handleSave = () => {
    try {
      localStorage.setItem('gql_endpoint', endpoint);
      localStorage.setItem('jwt_token', token);
      setJwtToken(token);

      // Show success feedback
      setSavedStatus('success');
      setTimeout(() => setSavedStatus(null), 3000);
    } catch (error) {
      console.error('Failed to save configuration:', error);
      setSavedStatus('error');
      setTimeout(() => setSavedStatus(null), 3000);
    }
  };

  const hasToken = token && token.trim().length > 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white border-t border-gray-700 z-40">
      {/* Toggle Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between px-6 py-3 hover:bg-gray-800 transition"
      >
        <div className="flex items-center gap-3">
          <span className="font-semibold text-sm">API Configuration</span>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${hasToken ? 'bg-green-500' : 'bg-gray-500'}`} />
            <span className="text-xs text-gray-400">
              {hasToken ? 'Token Set' : 'No Token'}
            </span>
          </div>
        </div>
        {isExpanded ? <ChevronDown size={20} /> : <ChevronUp size={20} />}
      </button>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="border-t border-gray-700 px-6 py-4 space-y-4 bg-gray-950">
          {/* Endpoint Input */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-2 uppercase tracking-wider">
              GraphQL Endpoint
            </label>
            <input
              type="text"
              value={endpoint}
              onChange={(e) => setEndpoint(e.target.value)}
              className="w-full px-3 py-2 bg-gray-800 text-white border border-gray-700 rounded focus:border-blue-500 focus:outline-none text-sm font-mono"
              placeholder="https://api.viax.io/graphql"
            />
          </div>

          {/* JWT Token Textarea */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-2 uppercase tracking-wider">
              JWT Token
            </label>
            <textarea
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Paste your JWT token here..."
              className="w-full px-3 py-2 bg-gray-800 text-white border border-gray-700 rounded focus:border-blue-500 focus:outline-none text-sm font-mono resize-none"
              rows={3}
            />
            <p className="text-xs text-gray-400 mt-2">
              Token will be used for all GraphQL requests to viax backend
            </p>
          </div>

          {/* Save Button & Status */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded font-semibold text-sm transition flex items-center gap-2"
            >
              <Check size={16} />
              Save Configuration
            </button>

            {/* Status Message */}
            {savedStatus === 'success' && (
              <div className="flex items-center gap-2 text-green-400 text-sm">
                <Check size={16} />
                Configuration saved
              </div>
            )}
            {savedStatus === 'error' && (
              <div className="flex items-center gap-2 text-red-400 text-sm">
                <AlertCircle size={16} />
                Failed to save
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
