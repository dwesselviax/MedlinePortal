import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Grid,
  List,
  ShoppingCart,
  Filter,
  ChevronLeft,
  ChevronRight,
  Package,
  Check,
  AlertTriangle,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ProductSearch() {
  const { products: rawProducts, addToCart } = useApp();

  // Normalize product field names
  const products = useMemo(() =>
    rawProducts.map(p => ({
      ...p,
      price: p.price ?? p.unitPrice,
      stock: p.stock ?? p.stockStatus,
      formulary: p.formulary ?? p.onFormulary,
    })),
    [rawProducts]
  );
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Filters state
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedManufacturers, setSelectedManufacturers] = useState([]);
  const [stockStatus, setStockStatus] = useState([]);
  const [contractStatus, setContractStatus] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });

  // Extract unique categories and manufacturers
  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category))].sort(),
    [products]
  );
  const manufacturers = useMemo(
    () => [...new Set(products.map((p) => p.manufacturer))].sort(),
    [products]
  );

  // Filter products based on selected filters
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
        return false;
      }

      // Manufacturer filter
      if (selectedManufacturers.length > 0 && !selectedManufacturers.includes(product.manufacturer)) {
        return false;
      }

      // Stock status filter
      if (stockStatus.length > 0 && !stockStatus.includes(product.stock)) {
        return false;
      }

      // Contract status filter
      if (contractStatus.length > 0) {
        const isOnContract = product.onContract;
        if (contractStatus.includes('on-contract') && !isOnContract) return false;
        if (contractStatus.includes('not-on-contract') && isOnContract) return false;
      }

      // Price range filter
      if (priceRange.min && product.price < parseFloat(priceRange.min)) {
        return false;
      }
      if (priceRange.max && product.price > parseFloat(priceRange.max)) {
        return false;
      }

      return true;
    });
  }, [products, selectedCategories, selectedManufacturers, stockStatus, contractStatus, priceRange]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const handleCategoryToggle = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
    setCurrentPage(1);
  };

  const handleManufacturerToggle = (manufacturer) => {
    setSelectedManufacturers((prev) =>
      prev.includes(manufacturer)
        ? prev.filter((m) => m !== manufacturer)
        : [...prev, manufacturer]
    );
    setCurrentPage(1);
  };

  const handleStockStatusToggle = (status) => {
    setStockStatus((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    );
    setCurrentPage(1);
  };

  const handleContractStatusToggle = (status) => {
    setContractStatus((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    );
    setCurrentPage(1);
  };

  const handlePriceChange = (type, value) => {
    setPriceRange((prev) => ({ ...prev, [type]: value }));
    setCurrentPage(1);
  };

  const getStockBadgeClass = (stock) => {
    switch (stock) {
      case 'In Stock':
        return 'badge-in-stock';
      case 'Limited':
        return 'badge-limited';
      case 'Backordered':
        return 'badge-backorder';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStockIcon = (stock) => {
    switch (stock) {
      case 'In Stock':
        return <Check className="w-4 h-4" />;
      case 'Limited':
        return <AlertTriangle className="w-4 h-4" />;
      case 'Backordered':
        return <X className="w-4 h-4" />;
      default:
        return <Package className="w-4 h-4" />;
    }
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedManufacturers([]);
    setStockStatus([]);
    setContractStatus([]);
    setPriceRange({ min: '', max: '' });
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-600">
        <span className="hover:text-blue-600 cursor-pointer">Home</span>
        <span className="mx-2">/</span>
        <span className="text-blue-600 font-semibold">Products</span>
      </div>

      {/* Results Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Product Catalog</h1>
          <p className="text-gray-600 mt-2">
            Showing <span className="font-semibold">{paginatedProducts.length}</span> of{' '}
            <span className="font-semibold">{filteredProducts.length}</span> products
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex gap-2 border border-gray-300 rounded-md p-1 bg-white">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded ${
              viewMode === 'grid' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
            }`}
            title="Grid view"
          >
            <Grid className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded ${
              viewMode === 'list' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
            }`}
            title="List view"
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Sidebar - Filters */}
        <div className="lg:col-span-1">
          <div className="card sticky top-24">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filters
              </h3>
              {(selectedCategories.length > 0 ||
                selectedManufacturers.length > 0 ||
                stockStatus.length > 0 ||
                contractStatus.length > 0 ||
                priceRange.min ||
                priceRange.max) && (
                <button
                  onClick={clearFilters}
                  className="text-xs text-blue-600 hover:text-blue-700 font-semibold"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div className="mb-6 pb-6 border-b border-gray-200">
              <h4 className="font-semibold text-gray-900 text-sm mb-3">Category</h4>
              <div className="space-y-2">
                {categories.map((category) => (
                  <label key={category} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => handleCategoryToggle(category)}
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <span className="text-sm text-gray-700">{category}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Manufacturer Filter */}
            <div className="mb-6 pb-6 border-b border-gray-200">
              <h4 className="font-semibold text-gray-900 text-sm mb-3">Manufacturer</h4>
              <div className="space-y-2">
                {manufacturers.map((manufacturer) => (
                  <label key={manufacturer} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedManufacturers.includes(manufacturer)}
                      onChange={() => handleManufacturerToggle(manufacturer)}
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <span className="text-sm text-gray-700">{manufacturer}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Stock Status Filter */}
            <div className="mb-6 pb-6 border-b border-gray-200">
              <h4 className="font-semibold text-gray-900 text-sm mb-3">Stock Status</h4>
              <div className="space-y-2">
                {['In Stock', 'Limited', 'Backordered'].map((status) => (
                  <label key={status} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={stockStatus.includes(status)}
                      onChange={() => handleStockStatusToggle(status)}
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <span className="text-sm text-gray-700">{status}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Contract Status Filter */}
            <div className="mb-6 pb-6 border-b border-gray-200">
              <h4 className="font-semibold text-gray-900 text-sm mb-3">Contract Status</h4>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={contractStatus.includes('on-contract')}
                    onChange={() => handleContractStatusToggle('on-contract')}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="text-sm text-gray-700">On Contract</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={contractStatus.includes('not-on-contract')}
                    onChange={() => handleContractStatusToggle('not-on-contract')}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="text-sm text-gray-700">Not on Contract</span>
                </label>
              </div>
            </div>

            {/* Price Range Filter */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 text-sm mb-3">Price Range</h4>
              <div className="space-y-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={priceRange.min}
                  onChange={(e) => handlePriceChange('min', e.target.value)}
                  className="input-field w-full"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={priceRange.max}
                  onChange={(e) => handlePriceChange('max', e.target.value)}
                  className="input-field w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Content - Products */}
        <div className="lg:col-span-3">
          {paginatedProducts.length === 0 ? (
            <div className="card text-center py-12">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600 text-lg">No products match your filters</p>
            </div>
          ) : (
            <>
              {viewMode === 'grid' ? (
                // Grid View
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {paginatedProducts.map((product) => (
                    <div key={product.id} className="card-hover flex flex-col">
                      {/* Product Image */}
                      <div className="w-full h-40 bg-gray-100 rounded-md mb-4 overflow-hidden border border-gray-200">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.classList.add('flex', 'items-center', 'justify-center'); e.target.insertAdjacentHTML('afterend', '<svg class="w-12 h-12 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>'); }}
                        />
                      </div>

                      {/* Product Info */}
                      <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2">
                        {product.name}
                      </h3>

                      <div className="space-y-2 mb-4 text-xs text-gray-600">
                        <p>
                          <span className="font-semibold">SKU:</span> {product.sku}
                        </p>
                        <p>
                          <span className="font-semibold">Unit:</span> {product.unit}
                        </p>
                      </div>

                      {/* Badges */}
                      <div className="flex gap-2 mb-3 flex-wrap">
                        <span className={`inline-flex items-center gap-1 ${getStockBadgeClass(product.stock)}`}>
                          {getStockIcon(product.stock)}
                          {product.stock}
                        </span>
                        {product.onContract && (
                          <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-1 rounded-full">
                            <Check className="w-3 h-3" />
                            Contract
                          </span>
                        )}
                        {product.formulary && (
                          <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full">
                            <Check className="w-3 h-3" />
                            Formulary
                          </span>
                        )}
                      </div>

                      {/* Price and Action - pinned to bottom */}
                      <div className="border-t border-gray-200 pt-4 mt-auto">
                        <p className="text-xl font-bold text-gray-900 mb-3">
                          ${product.price.toFixed(2)}
                        </p>
                        <AddToCartWidget product={product} />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                // List View
                <div className="card overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50">
                        <th className="table-header text-left">SKU</th>
                        <th className="table-header text-left">Product Name</th>
                        <th className="table-header text-center">Unit</th>
                        <th className="table-header text-center">Stock</th>
                        <th className="table-header text-right">Unit Price</th>
                        <th className="table-header text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedProducts.map((product) => (
                        <tr key={product.id} className="border-b border-gray-200 hover:bg-gray-50">
                          <td className="table-cell font-mono text-sm font-semibold text-blue-600">
                            {product.sku}
                          </td>
                          <td className="table-cell">
                            <div className="flex flex-col">
                              <span className="font-semibold text-gray-900">{product.name}</span>
                              <div className="flex gap-2 mt-1">
                                {product.onContract && (
                                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                                    C
                                  </span>
                                )}
                                {product.formulary && (
                                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">
                                    F
                                  </span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="table-cell text-center text-gray-700">{product.unit}</td>
                          <td className="table-cell text-center">
                            <span className={`inline-block ${getStockBadgeClass(product.stock)}`}>
                              {product.stock}
                            </span>
                          </td>
                          <td className="table-cell text-right font-semibold text-gray-900">
                            ${product.price.toFixed(2)}
                          </td>
                          <td className="table-cell text-center">
                            <AddToCartWidget product={product} compact />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-6">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <div className="flex gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-2 rounded-md font-semibold ${
                          currentPage === page
                            ? 'bg-blue-600 text-white'
                            : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// Add to Cart Widget Component
function AddToCartWidget({ product, compact = false }) {
  const { addToCart } = useApp();
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    addToCart(product, quantity);
    setQuantity(1);
  };

  if (compact) {
    return (
      <div className="flex gap-1">
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
          className="input-field w-16 py-1 px-2 text-sm"
        />
        <button
          onClick={handleAdd}
          disabled={product.stock === 'Backordered'}
          className="btn-primary py-1 px-3 text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
        >
          <ShoppingCart className="w-4 h-4" />
          Add
        </button>
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      <input
        type="number"
        min="1"
        value={quantity}
        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
        className="input-field w-16 shrink-0 py-1.5 px-2 text-sm text-center"
        placeholder="Qty"
      />
      <button
        onClick={handleAdd}
        disabled={product.stock === 'Backordered'}
        className="btn-primary flex-1 min-w-0 flex items-center justify-center gap-1.5 py-1.5 px-3 text-sm disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
      >
        <ShoppingCart className="w-4 h-4 shrink-0" />
        Add to Order
      </button>
    </div>
  );
}
