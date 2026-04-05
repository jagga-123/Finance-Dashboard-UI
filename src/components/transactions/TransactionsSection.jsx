import { Edit2, Filter, Plus, Search, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { filterTransactions, formatCurrency, formatDate, sortTransactions } from '../../utils/calculations';
import { Badge, Button, Card, EmptyState, Input, Select } from '../ui/BaseComponents';
import TransactionModal from './TransactionModal';

const TransactionsSection = () => {
  const { transactions, filters, sortBy, userRole, updateFilters, setSortBy } = useFinance();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  // Filter and sort transactions
  const filteredTransactions = filterTransactions(transactions, filters);
  const sortedTransactions = sortTransactions(filteredTransactions, sortBy);

  const uniqueCategories = [...new Set(transactions.map(t => t.category))];

  const handleOpenModal = (id = null) => {
    setEditingId(id);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            📋 Transactions
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
            {sortedTransactions.length} transaction{sortedTransactions.length !== 1 ? 's' : ''} found
          </p>
        </div>

        <div className="flex gap-2">
          {userRole === 'admin' && (
            <Button
              variant="primary"
              size="md"
              onClick={() => handleOpenModal()}
              className="flex items-center space-x-2 whitespace-nowrap"
            >
              <Plus size={18} />
              <span>Add Transaction</span>
            </Button>
          )}
          <Button
            variant={showFilters ? 'primary' : 'secondary'}
            size="md"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 whitespace-nowrap"
          >
            <Filter size={18} />
            <span className="hidden sm:inline">Filters</span>
          </Button>
        </div>
      </div>

      {/* Filters Section */}
      {showFilters && (
        <Card variant="flat" className="space-y-4 animate-slideUp">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 dark:text-white">Filter Transactions</h3>
            <button
              onClick={() => setShowFilters(false)}
              className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition"
            >
              <X size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={18} />
              <Input
                placeholder="Search by description..."
                value={filters.search}
                onChange={(e) => updateFilters({ search: e.target.value })}
                className="pl-10 !m-0"
              />
            </div>

            {/* Category Filter */}
            <Select
              options={[
                { value: '', label: 'All Categories' },
                ...uniqueCategories.map(cat => ({ value: cat, label: cat })),
              ]}
              value={filters.category}
              onChange={(e) => updateFilters({ category: e.target.value })}
              className="!m-0"
            />

            {/* Type Filter */}
            <Select
              options={[
                { value: '', label: 'All Types' },
                { value: 'income', label: '📈 Income' },
                { value: 'expense', label: '📉 Expense' },
              ]}
              value={filters.type}
              onChange={(e) => updateFilters({ type: e.target.value })}
              className="!m-0"
            />

            {/* Sort By */}
            <Select
              options={[
                { value: 'date-desc', label: 'Newest First' },
                { value: 'date-asc', label: 'Oldest First' },
                { value: 'amount-desc', label: 'Highest Amount' },
                { value: 'amount-asc', label: 'Lowest Amount' },
              ]}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="!m-0"
            />
          </div>

          {(filters.search || filters.category || filters.type) && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => updateFilters({ category: '', type: '', search: '' })}
              className="w-full"
            >
              Clear Filters
            </Button>
          )}
        </Card>
      )}

      {/* Transaction Modal */}
      {showModal && (
        <TransactionModal
          transactionId={editingId}
          onClose={handleCloseModal}
        />
      )}

      {/* Transactions Table */}
      {sortedTransactions.length > 0 ? (
        <div className="overflow-x-auto">
          <Card variant="elevated">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-4 px-4 font-semibold text-gray-900 dark:text-white text-sm">
                      Date
                    </th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-900 dark:text-white text-sm">
                      Description
                    </th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-900 dark:text-white text-sm">
                      Category
                    </th>
                    <th className="text-right py-4 px-4 font-semibold text-gray-900 dark:text-white text-sm">
                      Amount
                    </th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-900 dark:text-white text-sm">
                      Type
                    </th>
                    {userRole === 'admin' && (
                      <th className="text-center py-4 px-4 font-semibold text-gray-900 dark:text-white text-sm">
                        Actions
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {sortedTransactions.map((transaction) => (
                    <TransactionRow
                      key={transaction.id}
                      transaction={transaction}
                      onEdit={() => handleOpenModal(transaction.id)}
                      showActions={userRole === 'admin'}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      ) : (
        <EmptyState
          icon={Search}
          title="No transactions found"
          description="Try adjusting your filters or add a new transaction to get started."
          action={
            userRole === 'admin' ? (
              <Button
                variant="primary"
                onClick={() => handleOpenModal()}
                className="flex items-center space-x-2"
              >
                <Plus size={18} />
                Add Transaction
              </Button>
            ) : null
          }
        />
      )}
    </div>
  );
};

// Transaction Row Component
const TransactionRow = ({ transaction, onEdit, showActions }) => {
  const { deleteTransaction } = useFinance();
  const isIncome = transaction.type === 'income';

  return (
    <tr className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
      <td className="py-4 px-4 text-gray-900 dark:text-gray-100 text-sm">
        {formatDate(transaction.date)}
      </td>
      <td className="py-4 px-4">
        <div>
          <p className="text-gray-900 dark:text-white font-medium">{transaction.description}</p>
          <p className="text-gray-500 dark:text-gray-400 text-xs">{transaction.merchant}</p>
        </div>
      </td>
      <td className="py-4 px-4">
        <Badge variant={isIncome ? 'income' : 'expense'}>
          {transaction.category}
        </Badge>
      </td>
      <td className={`py-4 px-4 text-right font-semibold text-sm ${
        isIncome ? 'text-green-600' : 'text-red-600'
      }`}>
        {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
      </td>
      <td className="py-4 px-4 text-center">
        <Badge variant={isIncome ? 'income' : 'expense'}>
          {isIncome ? '📈 Income' : '📉 Expense'}
        </Badge>
      </td>
      {showActions && (
        <td className="py-4 px-4 text-center">
          <div className="flex items-center justify-center space-x-2">
            <button
              onClick={onEdit}
              className="p-2 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900 rounded transition"
              title="Edit transaction"
            >
              <Edit2 size={16} />
            </button>
            <button
              onClick={() => deleteTransaction(transaction.id)}
              className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded transition"
              title="Delete transaction"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </td>
      )}
    </tr>
  );
};

export default TransactionsSection;
