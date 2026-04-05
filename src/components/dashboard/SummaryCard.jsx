import { ArrowDownLeft, ArrowUpRight, Wallet } from 'lucide-react';
import { formatCurrency } from '../../utils/calculations';
import { Card } from '../ui/BaseComponents';

const SummaryCard = ({ title, amount, icon: Icon, type = 'balance', trend = 0 }) => {
  const getCardStyle = () => {
    switch (type) {
      case 'income':
        return 'from-green-400 to-emerald-500';
      case 'expense':
        return 'from-red-400 to-rose-500';
      case 'balance':
      default:
        return 'from-blue-400 to-indigo-500';
    }
  };

  const getIconBgColor = () => {
    switch (type) {
      case 'income':
        return 'bg-green-100 text-green-600';
      case 'expense':
        return 'bg-red-100 text-red-600';
      case 'balance':
      default:
        return 'bg-blue-100 text-blue-600';
    }
  };

  const trendColor = trend >= 0 ? 'text-green-600' : 'text-red-600';
  const trendIcon = trend >= 0 ? <ArrowUpRight size={16} /> : <ArrowDownLeft size={16} />;

  return (
    <Card variant="elevated" className="overflow-hidden h-full hover:shadow-lg">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg ${getIconBgColor()}`}>
          {Icon ? <Icon size={24} /> : <Wallet size={24} />}
        </div>
        {trend !== 0 && (
          <div className={`flex items-center space-x-1 text-sm font-semibold ${trendColor}`}>
            {trendIcon}
            <span>{Math.abs(trend)}%</span>
          </div>
        )}
      </div>

      <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-1">
        {title}
      </h3>

      <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        {formatCurrency(amount)}
      </p>

      {/* Subtle gradient background */}
      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${getCardStyle()} opacity-5 rounded-full -z-10`} />
    </Card>
  );
};

export default SummaryCard;
