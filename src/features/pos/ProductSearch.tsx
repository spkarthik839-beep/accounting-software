/**
 * Product Search Component for POS
 */
'use client';

import React, { useState, useMemo } from 'react';
import { SearchBar, Card, Badge } from '@/components';
import { posProducts } from '@/data/pos';
import { formatCurrency } from '@/utils/formatting';
import { usePOSStore } from '../posStore';
import { ShoppingCart } from 'lucide-react';

const ProductSearch: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchMode, setSearchMode] = useState<'name' | 'barcode'>('name');
  const addToCart = usePOSStore((state) => state.addToCart);

  const filteredProducts = useMemo(() => {
    if (!searchQuery) return posProducts;
    const query = searchQuery.toLowerCase();
    return posProducts.filter((product) =>
      searchMode === 'name'
        ? product.name.toLowerCase().includes(query) ||
          product.sku.toLowerCase().includes(query)
        : product.barcode === query
    );
  }, [searchQuery, searchMode]);

  const handleAddToCart = (product: (typeof posProducts)[0]) => {
    addToCart({
      productId: product.id,
      productName: product.name,
      sku: product.sku,
      price: product.price,
      gst: product.gst,
      quantity: 1,
    });
  };

  const handleBarcodeSearch = (barcode: string) => {
    const product = posProducts.find((p) => p.barcode === barcode);
    if (product) {
      handleAddToCart(product);
      setSearchQuery('');
    }
  };

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="space-y-2">
        <div className="flex gap-2">
          <div className="flex-1">
            <SearchBar
              placeholder={`Search by ${searchMode === 'name' ? 'product name or SKU' : 'barcode'}...`}
              onSearch={(query) => {
                if (searchMode === 'barcode' && query.length === 13) {
                  handleBarcodeSearch(query);
                } else {
                  setSearchQuery(query);
                }
              }}
            />
          </div>
          <button
            onClick={() => setSearchMode(searchMode === 'name' ? 'barcode' : 'name')}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-smooth whitespace-nowrap text-sm font-medium"
          >
            {searchMode === 'name' ? 'Barcode' : 'Name'}
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
        {filteredProducts.map((product) => (
          <Card
            key={product.id}
            padding="md"
            hoverable
            className="cursor-pointer group"
            onClick={() => handleAddToCart(product)}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-gray-900 dark:text-white text-sm truncate">
                  {product.name}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">{product.sku}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="font-bold text-primary-600 dark:text-primary-400">
                    {formatCurrency(product.price)}
                  </span>
                  <Badge size="sm" variant="info">
                    {product.gst}% GST
                  </Badge>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">
                  Stock: {product.stock}
                </p>
              </div>
              <div className="text-gray-300 group-hover:text-primary-600 transition-colors">
                <ShoppingCart className="w-5 h-5" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500 dark:text-gray-400">No products found</p>
        </div>
      )}
    </div>
  );
};

export { ProductSearch };
