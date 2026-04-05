import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Legend,
    Line,
    LineChart,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';
import { getCategoryColor } from '../../data/mockData';
import { formatCurrency, formatDateShort } from '../../utils/calculations';
import { Card } from '../ui/BaseComponents';

// Balance Trend Chart
export const BalanceTrendChart = ({ data }) => {
  const chartData = data.map(item => ({
    ...item,
    displayDate: formatDateShort(new Date(item.date)),
  }));

  return (
    <Card variant="elevated">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
        💹 Balance Trend
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="displayDate" 
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => `$${(value / 1000).toFixed(1)}k`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
            }}
            formatter={(value) => formatCurrency(value)}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="balance"
            stroke="#3b82f6"
            strokeWidth={3}
            dot={{ fill: '#3b82f6', r: 5 }}
            activeDot={{ r: 7 }}
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};

// Spending by Category Chart
export const SpendingByCategoryChart = ({ data }) => {
  const COLORS = data.map(item => getCategoryColor(item.name));

  return (
    <Card variant="elevated">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
        🥧 Spending by Category
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={true}
            label={({ name, value }) => `${name}: ${formatCurrency(value)}`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
            isAnimationActive={true}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
            }}
            formatter={(value) => formatCurrency(value)}
          />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
};

// Monthly Comparison Chart
export const MonthlyComparisonChart = ({ data }) => {
  const chartData = Object.entries(data).map(([month, values]) => ({
    month,
    income: values.income,
    expense: values.expense,
    net: values.income - values.expense,
  }));

  return (
    <Card variant="elevated">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
        📊 Monthly Overview
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="month" 
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => `$${(value / 1000).toFixed(1)}k`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
            }}
            formatter={(value) => formatCurrency(value)}
          />
          <Legend />
          <Bar dataKey="income" fill="#10b981" radius={[8, 8, 0, 0]} isAnimationActive={true} />
          <Bar dataKey="expense" fill="#ef4444" radius={[8, 8, 0, 0]} isAnimationActive={true} />
          <Bar dataKey="net" fill="#3b82f6" radius={[8, 8, 0, 0]} isAnimationActive={true} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};
