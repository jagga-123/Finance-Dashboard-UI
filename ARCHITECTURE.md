# 📁 Project Structure & Architecture

## Directory Layout

```
Finance Dashboard UI/
├── public/
│   └── index.html                 # Main HTML template
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   └── BaseComponents.jsx      # Button, Card, Input, Select, Badge, etc.
│   │   ├── layout/
│   │   │   └── Header.jsx              # Navigation header with role switcher
│   │   ├── dashboard/
│   │   │   ├── SummaryCard.jsx         # Financial summary cards
│   │   │   ├── Charts.jsx              # BalanceTrendChart, SpendingChart, etc.
│   │   │   └── InsightsSection.jsx     # Key insights cards
│   │   └── transactions/
│   │       ├── TransactionsSection.jsx # Transaction list & filters
│   │       └── TransactionModal.jsx    # Add/Edit transaction modal
│   ├── pages/
│   │   └── Dashboard.jsx          # Main dashboard page
│   ├── context/
│   │   └── FinanceContext.js      # Global state management
│   ├── data/
│   │   └── mockData.js            # Sample transactions & helpers
│   ├── utils/
│   │   └── calculations.js        # Math & utility functions
│   ├── App.jsx                    # Root component
│   ├── index.js                   # React entry point
│   └── index.css                  # Global styles with Tailwind
├── tailwind.config.js             # Tailwind CSS configuration
├── postcss.config.js              # PostCSS setup
├── package.json                   # Dependencies & scripts
├── .gitignore                     # Git ignore rules
├── README.md                      # Full documentation
├── QUICK_START.md                # Quick setup guide
└── ARCHITECTURE.md (this file)

```

## Component Architecture

### UI Components (`components/ui/BaseComponents.jsx`)
Reusable building blocks:
- `Button` - Primary, secondary, danger, outline variants
- `Card` - Flat, elevated, default variants
- `Input` - Text input with label & error handling
- `Select` - Dropdown with options
- `Badge` - Status/category badges
- `EmptyState` - Placeholder for empty lists
- `Skeleton` - Loading placeholder

### Layout (`components/layout/Header.jsx`)
- App header with branding
- Role switcher (Viewer/Admin)
- Dark mode toggle
- Current user role display

### Dashboard Components

#### SummaryCard (`components/dashboard/SummaryCard.jsx`)
Displays:
- Total Balance with trend
- Total Income with trend
- Total Expenses with trend
- Color-coded by type
- Optional trend percentage

#### Charts (`components/dashboard/Charts.jsx`)
Three chart types:
1. **BalanceTrendChart** - Line chart of balance over time
2. **SpendingByCategoryChart** - Pie chart of expense distribution
3. **MonthlyComparisonChart** - Bar chart of monthly income/expense

#### InsightsSection (`components/dashboard/InsightsSection.jsx`)
Four insight cards:
- Total savings & savings rate
- Highest spending category
- Average transaction amount
- Expense-to-income ratio

### Transactions (`components/transactions/`)

#### TransactionsSection
- Transaction table with all details
- Search by description/merchant
- Filter by category/type
- Sort by date/amount
- Admin: Add/Edit/Delete buttons
- Viewer: Read-only access

#### TransactionModal
- Form for adding new transactions
- Form for editing existing transactions
- Validation with error messages
- Preview of transaction
- Submit/Cancel buttons

## State Management (Context API)

### FinanceContext (`context/FinanceContext.js`)

**Managed State:**
```javascript
{
  transactions: [],      // Array of transaction objects
  userRole: 'viewer',    // 'viewer' or 'admin'
  filters: {
    category: '',
    type: '',
    search: '',
  },
  sortBy: 'date-desc',   // Sort order
  darkMode: false,       // Dark mode toggle
}
```

**Actions:**
- `addTransaction(data)` - Add new transaction
- `updateTransaction(id, data)` - Update existing
- `deleteTransaction(id)` - Delete transaction
- `updateFilters(newFilters)` - Update filter state
- `clearFilters()` - Reset all filters
- `setSortBy(order)` - Change sort order
- `switchRole(role)` - Change user role
- `toggleDarkMode()` - Toggle dark mode

**Data Persistence:**
- localStorage for transactions
- localStorage for dark mode preference

## Data Flow

```
App
 ├── FinanceProvider (Context)
 │   └── Dashboard (Main Page)
 │       ├── Header (Layout)
 │       │   ├── Role Switcher
 │       │   └── Dark Mode Toggle
 │       ├── SummaryCards (3x)
 │       ├── InsightsSection (4x cards)
 │       ├── Charts
 │       │   ├── BalanceTrendChart
 │       │   ├── SpendingByCategoryChart
 │       │   └── MonthlyComparisonChart
 │       └── TransactionsSection
 │           ├── Filters
 │           ├── Table/List
 │           └── TransactionModal (if Admin)
```

## Data Structures

### Transaction Object
```javascript
{
  id: number,
  date: Date,
  amount: number,
  category: string,
  type: 'income' | 'expense',
  description: string,
  merchant: string,
}
```

### Filter Object
```javascript
{
  category: string,    // Selected category or ''
  type: string,        // 'income', 'expense', or ''
  search: string,      // Search query
}
```

## Utility Functions (`utils/calculations.js`)

### Formatting
- `formatCurrency(amount)` - $X,XXX.XX format
- `formatDate(date)` - "Jan 01, 2024" format
- `formatDateShort(date)` - "Jan 01" format

### Calculations
- `calculateTotalBalance(transactions)`
- `calculateTotalIncome(transactions)`
- `calculateTotalExpense(transactions)`
- `calculateSpendingByCategory(transactions)`
- `getHighestSpendingCategory(transactions)`
- `getMonthlyComparison(transactions)`
- `getTransactionsByDateRange(transactions, start, end)`

### Filtering
- `filterTransactions(transactions, filters)`
- `sortTransactions(transactions, sortBy)`

## Mock Data (`data/mockData.js`)

**Exports:**
- `mockTransactions` - Array of 20 sample transactions
- `mockBalanceTrend` - Balance progression data for charts
- `categories` - List of transaction categories with colors
- `getCategoryColor(name)` - Get color for category
- `getCategoryIcon(name)` - Get icon for category

## Styling Architecture

### Tailwind CSS (`tailwind.config.js`)
Custom configuration:
- Color palette (primary, secondary, success, etc.)
- Custom animations (fadeIn, slideUp)
- Dark mode setup

### Global Styles (`index.css`)
- Tailwind directives
- Custom scrollbar styling
- Font configuration
- Smooth scroll behavior

### Component Styling
- Inline Tailwind classes
- Custom CSS only when necessary
- Dark mode support with `dark:` prefix

## Response Design

### Breakpoints
- **Mobile**: < 640px (sm)
- **Tablet**: 640-1024px (md, lg)
- **Desktop**: > 1024px (xl, 2xl)

### Mobile-First Approach
- Components adapt from mobile to desktop
- Grids: 1 col mobile, 2+ cols tablet/desktop
- Stack elements vertically on mobile

## Performance Optimization

1. **Memoization**
   - `useMemo()` for expensive calculations
   - `useCallback()` for event handlers

2. **Lazy Calculation**
   - Charts only render if data exists
   - Calculations happen on-demand

3. **Efficient Rendering**
   - Table rows use keys
   - Filter operations are optimized

## Feature Flags / Extension Points

### Adding New Chart
1. Create chart component in `components/dashboard/Charts.jsx`
2. Add data calculation if needed
3. Import in `Dashboard.jsx`
4. Place in grid layout

### Adding New Insight
1. Add calculation function in `utils/calculations.js`
2. Create insight card in `InsightsSection.jsx`
3. Add to insights array

### Adding New Filter
1. Add field to `filters` state in Context
2. Add filter UI in `TransactionsSection.jsx`
3. Implement filter logic in `calculations.js`

### Adding New Role
1. Add role value in Context
2. Add conditional render with `userRole === 'newRole'`
3. Add role option in role switcher

## Development Tips

### Debug State
```javascript
const context = useFinance();
console.log('Current state:', context);
```

### Add Console Logging
Insert in calculation functions to track data flow

### Test Dark Mode Manually
- Open DevTools
- Go to Application > Local Storage
- Edit darkMode value

### Test Responsive
- DevTools Device Toolbar (Ctrl+Shift+M)
- Resize browser window
- Test touch interactions on mobile

## Future Architecture Improvements

1. **Zustand** - Simpler state management
2. **Redux** - For larger scale apps
3. **React Query** - Backend data fetching
4. **Storybook** - Component documentation
5. **Testing** - Jest & React Testing Library
6. **TypeScript** - Type safety
7. **Micro-interactions** - Framer Motion
8. **Internationalization** - i18n support

---

This modular architecture makes it easy to:
- Add new features
- Modify existing components
- Test individual pieces
- Scale the application
- Maintain clean code
