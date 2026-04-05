import { Plus, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { categories } from '../../data/mockData';
import { Button, Card, Input, Select } from '../ui/BaseComponents';

const TransactionModal = ({ transactionId, onClose }) => {
  const { transactions, addTransaction, updateTransaction } = useFinance();
  const [formData, setFormData] = useState(() => {
    if (transactionId) {
      const transaction = transactions.find(t => t.id === transactionId);
      return {
        date: new Date(transaction.date).toISOString().split('T')[0],
        amount: transaction.amount.toString(),
        category: transaction.category,
        type: transaction.type,
        description: transaction.description,
        merchant: transaction.merchant,
      };
    }
    return {
      date: new Date().toISOString().split('T')[0],
      amount: '',
      category: categories[0].name,
      type: 'expense',
      description: '',
      merchant: '',
    };
  });

  const [errors, setErrors] = useState({});

  const uniqueCategories = useMemo(
    () => [...new Set(transactions.map(t => t.category))],
    [transactions]
  );

  const validateForm = () => {
    const newErrors = {};

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be greater than 0';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.merchant.trim()) {
      newErrors.merchant = 'Merchant/Source is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const transactionData = {
      date: new Date(formData.date),
      amount: parseFloat(formData.amount),
      category: formData.category,
      type: formData.type,
      description: formData.description,
      merchant: formData.merchant,
    };

    if (transactionId) {
      updateTransaction(transactionId, transactionData);
    } else {
      addTransaction(transactionData);
    }

    onClose();
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn">
      <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto animate-slideUp">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {transactionId ? '✏️ Edit Transaction' : '➕ Add Transaction'}
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Date */}
          <Input
            label="Date"
            type="date"
            value={formData.date}
            onChange={(e) => handleInputChange('date', e.target.value)}
            error={!!errors.date}
            helperText={errors.date}
          />

          {/* Type */}
          <Select
            label="Type"
            options={[
              { value: 'income', label: '📈 Income' },
              { value: 'expense', label: '📉 Expense' },
            ]}
            value={formData.type}
            onChange={(e) => handleInputChange('type', e.target.value)}
          />

          {/* Category */}
          <Select
            label="Category"
            options={uniqueCategories.map(cat => ({
              value: cat,
              label: cat,
            }))}
            value={formData.category}
            onChange={(e) => handleInputChange('category', e.target.value)}
          />

          {/* Amount */}
          <Input
            label="Amount"
            type="number"
            step="0.01"
            placeholder="0.00"
            value={formData.amount}
            onChange={(e) => handleInputChange('amount', e.target.value)}
            error={!!errors.amount}
            helperText={errors.amount}
          />

          {/* Description */}
          <Input
            label="Description"
            placeholder="What is this transaction for?"
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            error={!!errors.description}
            helperText={errors.description}
          />

          {/* Merchant */}
          <Input
            label="Merchant / Source"
            placeholder="Where did this transaction occur?"
            value={formData.merchant}
            onChange={(e) => handleInputChange('merchant', e.target.value)}
            error={!!errors.merchant}
            helperText={errors.merchant}
          />

          {/* Preview */}
          <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">Preview:</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  {formData.description || 'Transaction'}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {formData.category}
                </p>
              </div>
              <p className={`font-bold text-lg ${
                formData.type === 'income' ? 'text-green-600' : 'text-red-600'
              }`}>
                {formData.type === 'income' ? '+' : '-'}${parseFloat(formData.amount) || 0}
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              className="flex-1 flex items-center justify-center space-x-2"
            >
              <Plus size={18} />
              <span>{transactionId ? 'Update' : 'Add'}</span>
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default TransactionModal;
