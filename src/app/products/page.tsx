/**
 * Products List Page
 */
'use client';

import React, { useState, useMemo } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import {
  Card,
  CardHeader,
  Table,
  Badge,
  Button,
  SearchBar,
  Select,
  Dropdown,
  ConfirmationDialog,
} from '@/components';
import { products, productCategories } from '@/data/products';
import { formatCurrency } from '@/utils/formatting';
import { AddEditProductDialog, ProductFormData } from './AddEditProductDialog';
import { Plus, Edit2, Trash2, Eye } from 'lucide-react';

const ProductsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const filteredProducts = useMemo(() => {
    let filtered = products;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.sku.toLowerCase().includes(query) ||
          p.barcode.includes(query)
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    if (sortKey) {
      filtered.sort((a, b) => {
        const aVal = a[sortKey as keyof typeof a];
        const bVal = b[sortKey as keyof typeof b];
        const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
        return sortDirection === 'asc' ? comparison : -comparison;
      });
    }

    return filtered;
  }, [searchQuery, selectedCategory, sortKey, sortDirection]);

  const handleAddProduct = (data: ProductFormData) => {
    console.log('Add product:', data);
    setShowAddDialog(false);
  };

  const handleEditProduct = (data: ProductFormData) => {
    console.log('Edit product:', data);
    setEditingProduct(null);
  };

  const columns = [
    { key: 'name' as const, label: 'Product Name', sortable: true, width: '25%' },
    { key: 'sku' as const, label: 'SKU', sortable: true, width: '12%' },
    {
      key: 'price' as const,
      label: 'Price',
      sortable: true,
      render: (value: number) => formatCurrency(value),
      width: '12%',
    },
    {
      key: 'stock' as const,
      label: 'Stock',
      sortable: true,
      render: (value: number, item: any) => (
        <Badge
          variant={
            value === 0 ? 'danger' : value < item.minStock ? 'warning' : 'success'
          }
        >
          {value}
        </Badge>
      ),
      width: '10%',
    },
    {
      key: 'minStock' as const,
      label: 'Min Stock',
      sortable: true,
      width: '10%',
    },
    {
      key: 'status' as const,
      label: 'Status',
      render: (value: string) => (
        <Badge variant={value === 'active' ? 'success' : 'default'}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </Badge>
      ),
      width: '10%',
    },
    {
      key: 'id' as const,
      label: 'Actions',
      render: (value: string) => (
        <Dropdown
          trigger={<Button variant="ghost" size="sm">Actions</Button>}
          items={[
            {
              label: 'View',
              icon: <Eye className="w-4 h-4" />,
              onClick: () => console.log('View:', value),
            },
            {
              label: 'Edit',
              icon: <Edit2 className="w-4 h-4" />,
              onClick: () => setEditingProduct(filteredProducts.find((p) => p.id === value)),
            },
            {
              label: 'Delete',
              icon: <Trash2 className="w-4 h-4" />,
              onClick: () => setDeleteConfirm(value),
              danger: true,
            },
          ]}
        />
      ),
      width: '10%',
    },
  ];

  return (
    <MainLayout>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Products</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Manage your product inventory
            </p>
          </div>
          <Button
            variant="primary"
            icon={<Plus className="w-5 h-5" />}
            onClick={() => setShowAddDialog(true)}
          >
            Add Product
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card padding="lg" className="mb-6">
        <div className="flex gap-4">
          <div className="flex-1">
            <SearchBar
              placeholder="Search by name, SKU, or barcode..."
              onSearch={setSearchQuery}
            />
          </div>
          <div className="w-48">
            <Select
              options={[
                { value: '', label: 'All Categories' },
                ...productCategories.map((c) => ({ value: c.id, label: c.name })),
              ]}
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            />
          </div>
        </div>
      </Card>

      {/* Products Table */}
      <Card padding="lg">
        <CardHeader
          title="Products List"
          description={`${filteredProducts.length} products found`}
        />
        <Table
          columns={columns}
          data={filteredProducts}
          onSort={(key, direction) => {
            setSortKey(key);
            setSortDirection(direction);
          }}
          sortKey={sortKey}
          sortDirection={sortDirection}
        />
      </Card>

      {/* Add Product Dialog */}
      <AddEditProductDialog
        isOpen={showAddDialog}
        onClose={() => setShowAddDialog(false)}
        onSubmit={handleAddProduct}
      />

      {/* Edit Product Dialog */}
      {editingProduct && (
        <AddEditProductDialog
          isOpen={!!editingProduct}
          onClose={() => setEditingProduct(null)}
          initialData={editingProduct}
          onSubmit={handleEditProduct}
        />
      )}

      {/* Delete Confirmation */}
      <ConfirmationDialog
        isOpen={!!deleteConfirm}
        title="Delete Product"
        description="Are you sure you want to delete this product? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        isDangerous
        onConfirm={() => {
          console.log('Delete:', deleteConfirm);
          setDeleteConfirm(null);
        }}
        onCancel={() => setDeleteConfirm(null)}
      />
    </MainLayout>
  );
};

export default ProductsPage;
