/**
 * Add/Edit Product Dialog
 */
'use client';

import React from 'react';
import { Modal, Input, Select, Button } from '@/components';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { productCategories } from '@/data/products';

const productSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  sku: z.string().min(1, 'SKU is required'),
  barcode: z.string().min(1, 'Barcode is required'),
  category: z.string().min(1, 'Category is required'),
  price: z.number().min(0, 'Price must be positive'),
  cost: z.number().min(0, 'Cost must be positive'),
  gst: z.number().min(0).max(100, 'GST must be 0-100'),
  minStock: z.number().min(0, 'Min stock must be positive'),
  description: z.string().optional(),
});

type ProductFormData = z.infer<typeof productSchema>;

interface AddEditProductDialogProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: Partial<ProductFormData>;
  onSubmit: (data: ProductFormData) => void;
  isLoading?: boolean;
}

const AddEditProductDialog: React.FC<AddEditProductDialogProps> = ({
  isOpen,
  onClose,
  initialData,
  onSubmit,
  isLoading = false,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: initialData,
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={initialData ? 'Edit Product' : 'Add Product'}
      size="lg"
      footer={
        <div className="flex gap-3">
          <Button variant="ghost" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleSubmit(onSubmit)}
            isLoading={isLoading}
          >
            {initialData ? 'Update' : 'Add'}
          </Button>
        </div>
      }
    >
      <form className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Product Name"
            placeholder="Enter product name"
            {...register('name')}
            error={errors.name?.message}
          />
          <Input
            label="SKU"
            placeholder="Enter SKU"
            {...register('sku')}
            error={errors.sku?.message}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Barcode"
            placeholder="Enter barcode"
            {...register('barcode')}
            error={errors.barcode?.message}
          />
          <Select
            label="Category"
            options={productCategories.map((c) => ({ value: c.id, label: c.name }))}
            {...register('category')}
            error={errors.category?.message}
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Input
            label="Price (₹)"
            type="number"
            placeholder="0"
            {...register('price', { valueAsNumber: true })}
            error={errors.price?.message}
          />
          <Input
            label="Cost (₹)"
            type="number"
            placeholder="0"
            {...register('cost', { valueAsNumber: true })}
            error={errors.cost?.message}
          />
          <Input
            label="GST %"
            type="number"
            placeholder="0"
            {...register('gst', { valueAsNumber: true })}
            error={errors.gst?.message}
          />
        </div>

        <Input
          label="Min Stock Level"
          type="number"
          placeholder="0"
          {...register('minStock', { valueAsNumber: true })}
          error={errors.minStock?.message}
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Description
          </label>
          <textarea
            placeholder="Enter product description"
            className="w-full px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-lg placeholder-gray-400 dark:placeholder-gray-500 transition-smooth focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400"
            rows={3}
            {...register('description')}
          />
        </div>
      </form>
    </Modal>
  );
};

export { AddEditProductDialog };
export type { ProductFormData };
