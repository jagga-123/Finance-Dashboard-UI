import { TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { useMemo } from 'react';
import {
    BalanceTrendChart,
    MonthlyComparisonChart,
    SpendingByCategoryChart,
} from '../components/dashboard/Charts';
import InsightsSection from '../components/dashboard/InsightsSection';
import SummaryCard from '../components/dashboard/SummaryCard';
import Header from '../components/layout/Header';
import TransactionsSection from '../components/transactions/TransactionsSection';
import { useFinance } from '../context/FinanceContext';
import { mockBalanceTrend } from '../data/mockData';
import {
    calculateSpendingByCategory,
    calculateTotalBalance,
    calculateTotalExpense,
    calculateTotalIncome,
    getMonthlyComparison,
} from '../utils/calculations';

const Dashboard = () => {
  const { transactions } = useFinance();

  // Calculate summary values
  const totalBalance = useMemo(
    () => calculateTotalBalance(transactions),
    [transactions]
  );

  const totalIncome = useMemo(
    () => calculateTotalIncome(transactions),
    [transactions]
  );

  const totalExpense = useMemo(
    () => calculateTotalExpense(transactions),
    [transactions]
  );

  const spendingByCategory = useMemo(
    () => calculateSpendingByCategory(transactions),
    [transactions]
  );

  const monthlyComparison = useMemo(
    () => getMonthlyComparison(transactions),
    [transactions]
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome Back! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Here's what's happening with your finances today
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SummaryCard
            title="Total Balance"
            amount={totalBalance}
            icon={Wallet}
            type="balance"
            trend={totalBalance > 0 ? 5 : -3}
          />
          <SummaryCard
            title="Total Income"
            amount={totalIncome}
            icon={TrendingUp}
            type="income"
            trend={12}
          />
          <SummaryCard
            title="Total Expenses"
            amount={totalExpense}
            icon={TrendingDown}
            type="expense"
            trend={-8}
          />
        </div>

        {/* Insights Section */}
        <InsightsSection transactions={transactions} />

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {transactions.length > 0 && (
            <>
              <BalanceTrendChart data={mockBalanceTrend} />
              {spendingByCategory.length > 0 && (
                <SpendingByCategoryChart data={spendingByCategory} />
              )}
            </>
          )}
        </div>

        {/* Monthly Overview */}
        {Object.keys(monthlyComparison).length > 0 && (
          <MonthlyComparisonChart data={monthlyComparison} />
        )}

        {/* Transactions Section */}
        <TransactionsSection />
      </main>
    </div>
  );
};

export default Dashboard;
