import { AlertCircle, Target, TrendingDown, TrendingUp } from 'lucide-react';
import {
    calculateTotalExpense,
    calculateTotalIncome,
    formatCurrency,
    getHighestSpendingCategory,
} from '../../utils/calculations';
import { Card } from '../ui/BaseComponents';

const InsightsSection = ({ transactions }) => {
  const totalIncome = calculateTotalIncome(transactions);
  const totalExpense = calculateTotalExpense(transactions);
  const netSavings = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? ((netSavings / totalIncome) * 100).toFixed(1) : 0;
  const highestCategory = getHighestSpendingCategory(transactions);
  const averageTransaction = transactions.length > 0 
    ? (totalExpense / transactions.filter(t => t.type === 'expense').length).toFixed(2)
    : 0;

  const insights = [
    {
      id: 1,
      title: 'Total Savings',
      value: formatCurrency(netSavings),
      subtitle: `${savingsRate}% of income saved`,
      icon: TrendingUp,
      color: netSavings >= 0 ? 'text-green-600' : 'text-red-600',
      bgColor: netSavings >= 0 ? 'bg-green-50' : 'bg-red-50',
      borderColor: netSavings >= 0 ? 'border-green-200' : 'border-red-200',
    },
    {
      id: 2,
      title: 'Highest Spending',
      value: highestCategory?.name || 'N/A',
      subtitle: `${formatCurrency(highestCategory?.value || 0)} spent`,
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
    },
    {
      id: 3,
      title: 'Monthly Average',
      value: formatCurrency(averageTransaction),
      subtitle: 'Per transaction',
      icon: TrendingDown,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
    },
    {
      id: 4,
      title: 'Expense Ratio',
      value: `${((totalExpense / totalIncome) * 100).toFixed(1)}%`,
      subtitle: 'Of income spent',
      icon: AlertCircle,
      color: totalExpense / totalIncome > 0.8 ? 'text-red-600' : 'text-amber-600',
      bgColor: totalExpense / totalIncome > 0.8 ? 'bg-red-50' : 'bg-amber-50',
      borderColor: totalExpense / totalIncome > 0.8 ? 'border-red-200' : 'border-amber-200',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {insights.map(insight => {
        const Icon = insight.icon;
        return (
          <Card
            key={insight.id}
            variant="elevated"
            className={`border-2 ${insight.borderColor} ${insight.bgColor} overflow-hidden`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-1">
                  {insight.title}
                </p>
                <p className={`text-2xl font-bold ${insight.color} mb-1`}>
                  {insight.value}
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-xs">
                  {insight.subtitle}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${insight.bgColor}`}>
                <Icon size={24} className={insight.color} />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default InsightsSection;
