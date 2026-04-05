# 🤝 Contributing Guide

How to contribute, extend, and improve the Finance Dashboard.

## 🎯 Getting Started

### 1. Fork the Repository
```bash
# Clone your fork
git clone https://github.com/yourname/finance-dashboard.git
cd finance-dashboard
```

### 2. Create Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Start Development
```bash
npm start
```

---

## 📝 Development Guidelines

### Code Style

#### Naming Conventions
- **Components**: PascalCase (`SummaryCard.jsx`)
- **Functions**: camelCase (`calculateBalance`)
- **Constants**: UPPER_SNAKE_CASE (`TRANSACTION_TYPES`)
- **Files**: Match component name

#### Component Structure
```jsx
import React from 'react';
import { ComponentDependency } from './path';

// Component
const MyComponent = ({ prop1, prop2 }) => {
  return <div>{prop1}</div>;
};

// PropTypes (optional)
MyComponent.propTypes = {
  prop1: PropTypes.string.required,
};

// Default Props (optional)
MyComponent.defaultProps = {
  prop2: 'default',
};

export default MyComponent;
```

#### Comments
```javascript
// Good comment
// explains WHY, not WHAT

// Bad comment
// const x = 5; // set x to 5

// Use JSDoc for functions
/**
 * Calculates total balance from transactions
 * @param {Array} transactions - Array of transaction objects
 * @returns {number} Total balance
 */
const calculateTotalBalance = (transactions) => {
  // implementation
};
```

### Import Organization
```javascript
// 1. React & external libraries
import React, { useState } from 'react';
import { LineChart } from 'recharts';

// 2. Local components
import Header from './components/layout/Header';
import { Card, Button } from './components/ui/BaseComponents';

// 3. Utilities & context
import { useFinance } from './context/FinanceContext';
import { formatCurrency } from './utils/calculations';

// 4. Data
import { mockData } from './data/mockData';
```

---

## 🚀 Adding New Features

### Adding a New Chart

1. **Create file**: `src/components/dashboard/MyChart.jsx`

```javascript
import React from 'react';
import { Card } from '../ui/BaseComponents';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const MyChart = ({ data }) => {
  return (
    <Card variant="elevated">
      <h2 className="text-xl font-bold mb-6">📊 My Chart Title</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#3b82f6" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default MyChart;
```

2. **Import in Dashboard**:
```javascript
import MyChart from '../components/dashboard/MyChart';

// In Dashboard.jsx
<MyChart data={chartData} />
```

### Adding a New Insight

1. **Create calculation**: `src/utils/calculations.js`
```javascript
export const getMyInsight = (transactions) => {
  // calculation logic
  return result;
};
```

2. **Add to InsightsSection**: `src/components/dashboard/InsightsSection.jsx`
```javascript
const myInsight = getMyInsight(transactions);

const insights = [
  // ... existing insights
  {
    id: 5,
    title: 'My Insight',
    value: myInsight.value,
    icon: IconComponent,
    color: 'text-blue-600',
  },
];
```

### Adding a New Filter

1. **Update Context**: Add to filter state
```javascript
// FinanceContext.js
const [filters, setFilters] = useState({
  category: '',
  type: '',
  search: '',
  dateRange: 'all', // New filter
});
```

2. **Update Calculation**: Add filter logic
```javascript
// calculations.js
export const filterTransactions = (transactions, filters) => {
  let filtered = [...transactions];

  // ... existing filters ...

  // New filter
  if (filters.dateRange) {
    // implementation
  }

  return filtered;
};
```

3. **Add UI**: Update TransactionsSection
```javascript
<Select
  options={[
    { value: 'all', label: 'All Time' },
    { value: 'month', label: 'This Month' },
    { value: 'week', label: 'This Week' },
  ]}
  value={filters.dateRange}
  onChange={(e) => updateFilters({ dateRange: e.target.value })}
/>
```

---

## 🧪 Testing Your Changes

### Local Testing
```bash
# Run development server
npm start

# Test features manually
# Use different roles
# Check responsiveness
# Test dark mode
```

### Browser Testing
- Chrome
- Firefox
- Safari
- Edge
- Mobile browsers

### Responsiveness
- Mobile: 320px - 640px
- Tablet: 640px - 1024px
- Desktop: 1024px+

### Test Checklist
- [ ] Feature works as expected
- [ ] No console errors
- [ ] Responsive on all sizes
- [ ] Works in dark mode
- [ ] Works in light mode
- [ ] Data persists (if applicable)
- [ ] Calculations are correct
- [ ] UI is intuitive

---

## 📦 Modifying Dependencies

### Adding a Package
```bash
npm install package-name
```

Update package.json automatically.

### Adding Dev Dependency
```bash
npm install --save-dev package-name
```

### Removing a Package
```bash
npm uninstall package-name
```

### Recommended Packages (Future)
- TypeScript - Type safety
- Zustand - Simpler state management
- React Query - Data fetching
- Framer Motion - Advanced animations
- Vitest - Faster testing
- TanStack Table - Advanced tables

---

## 🎨 Styling Modifications

### Adding New Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#3B82F6',
      newColor: '#hexvalue',
    },
  },
},
```

### Adding Animations
```javascript
animation: {
  fadeIn: 'fadeIn 0.3s ease-in',
  // New animation
  bounce: 'bounce 1s ease-in-out',
},
keyframes: {
  bounce: {
    '0%, 100%': { transform: 'translateY(0)' },
    '50%': { transform: 'translateY(-10px)' },
  },
},
```

### Using in Components
```jsx
<div className="animate-bounce">Bouncing text</div>
```

---

## 🔧 Advanced Features

### Adding Backend Integration

1. **Add API endpoint**:
```javascript
// utils/api.js
const API_URL = process.env.REACT_APP_API_URL;

export const fetchTransactions = async () => {
  const response = await fetch(`${API_URL}/transactions`);
  return response.json();
};
```

2. **Update Context**:
```javascript
useEffect(() => {
  fetchTransactions().then(setTransactions);
}, []);
```

### Adding Data Export

```javascript
// utils/export.js
export const exportAsCSV = (transactions) => {
  const headers = ['Date', 'Description', 'Amount', 'Category'];
  const rows = transactions.map(t => [
    formatDate(t.date),
    t.description,
    t.amount,
    t.category,
  ]);

  const csv = [headers, ...rows]
    .map(row => row.join(','))
    .join('\n');

  const element = document.createElement('a');
  element.setAttribute('href', `data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`);
  element.setAttribute('download', 'transactions.csv');
  element.click();
};
```

### Adding Notifications

```javascript
// Create Toast component
const showNotification = (message, type = 'success') => {
  // Implementation
};

// Use in actions
addTransaction(data);
showNotification('Transaction added!', 'success');
```

---

## 🐛 Fixing Bugs

1. **Create Issue** (if not exists)
2. **Create Branch**: `bugfix/issue-description`
3. **Fix Issue**: Make changes
4. **Test Thoroughly**: Verify fix works
5. **Commit Message**: `Fix: clear description`
6. **Push & Create PR**

### Commit Message Format
```
feat: add new feature
fix: resolve issue
docs: update documentation
style: format code
refactor: restructure code
test: add tests
chore: routine task
```

---

## 📝 Creating Pull Requests

### PR Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation

## Testing
Describe tests performed:
- [ ] Feature tested
- [ ] Responsive tested
- [ ] Browser tested
- [ ] No console errors

## Screenshots (if UI change)
[Add screenshots]

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-reviewed own code
- [ ] Comments added for complex logic
- [ ] Documentation updated
- [ ] No warnings/errors
```

---

## 📚 Documentation

### Adding to README
Document:
- New features
- New components
- New utilities
- Breaking changes

### Adding to FEATURES.md
Include:
- Feature description
- How to use
- Screenshots (if applicable)
- Configuration options

### Code Comments
For complex logic:
```javascript
/**
 * Sorts transactions by multiple criteria
 * @param {Array} transactions - Transactions to sort
 * @param {string} sortBy - Sort order (date-asc, date-desc, amount-asc, amount-desc)
 * @returns {Array} Sorted transactions
 */
```

---

## 🚀 Performance Optimization

### Identifying Issues
```javascript
// Check render performance
import { Profiler } from 'react';

<Profiler id="Dashboard" onRender={onRenderCallback}>
  <Dashboard />
</Profiler>
```

### Optimization Patterns

**Memoization**
```javascript
const memoizedValue = useMemo(() => expensiveCalculation(), [dependency]);
const memoizedCallback = useCallback(() => doSomething(), [dependency]);
```

**Code Splitting**
```javascript
const MyComponent = React.lazy(() => import('./MyComponent'));

<Suspense fallback={<Loading />}>
  <MyComponent />
</Suspense>
```

**Virtualization** (for large lists)
```javascript
import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={600}
  itemCount={transactions.length}
  itemSize={35}
  width="100%"
>
  {renderItem}
</FixedSizeList>
```

---

## 🔍 Code Review Checklist

- [ ] Code follows conventions
- [ ] No console warnings/errors
- [ ] Proper error handling
- [ ] Input validation present
- [ ] Comments explain why, not what
- [ ] No hardcoded values (use constants)
- [ ] Responsive design considered
- [ ] Dark mode compatible
- [ ] Performance optimized
- [ ] Accessibility considered
- [ ] Tests included
- [ ] Documentation updated

---

## 🎓 Resources

### Learning Resources
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Recharts](https://recharts.org)
- [JavaScript MDN](https://developer.mozilla.org)

### Tools
- [VS Code](https://code.visualstudio.com)
- [React DevTools](https://github.com/facebook/react)
- [Redux DevTools](https://github.com/reduxjs/redux-devtools)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools)

---

## 💬 Communication

### Getting Help
1. Check existing issues
2. Search documentation
3. Create new issue with:
   - Clear description
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment info

### Discussing Features
- Use Discussions tab
- Propose ideas
- Get feedback before coding

### Reporting Bugs
- Use Issues tab
- Include reproduction steps
- Attach screenshots if applicable
- Note browser/OS

---

## 📋 Maintenance

### Keeping Code Clean
- Run linter regularly
- Update dependencies monthly
- Review code regularly
- Update documentation

### Deprecation
When removing features:
1. Add deprecation warning in docs
2. Give 2-3 releases notice
3. Mark with `@deprecated` comments
4. Remove in major version bump

---

## 🎉 Community

- Star the repository 🌟
- Share with others
- Submit pull requests
- Report bugs
- Suggest features
- Help other users

---

## License

By contributing, you agree that your contributions will be licensed under the same license as this project.

---

Thank you for contributing! 🙏
