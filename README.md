# 💰 Finance Dashboard UI

A clean, modern, and responsive finance dashboard built with React and Tailwind CSS. This dashboard allows users to track their financial activity, explore transactions, and understand spending patterns with beautiful visualizations.

## 🎯 Features

### Core Features
- **Dashboard Overview**
  - Summary cards showing Total Balance, Income, and Expenses
  - Balance trend line chart showing financial progression over time
  - Pie chart visualization of spending by category
  - Monthly comparison bar chart (Income vs Expenses)

- **Transactions Management**
  - Complete transaction list with filtering and sorting
  - Search functionality by description, merchant, or category
  - Filter by category or transaction type (Income/Expense)
  - Sort by date or amount
  - Admin role can add, edit, and delete transactions
  - Viewer role can only view transactions

- **Role-Based Access Control (Frontend Simulation)**
  - **Viewer Role**: Read-only access to all financial data
  - **Admin Role**: Full access to manage transactions (add, edit, delete)
  - Easy role switching via dropdown in header

- **Insights Section**
  - Total savings calculation with savings rate percentage
  - Highest spending category identification
  - Monthly average transaction amount
  - Expense ratio analysis

### Optional Enhancements
- ✅ Dark mode toggle
- ✅ Data persistence using localStorage
- ✅ Smooth animations and transitions
- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Empty state handling
- ✅ Form validation with error messages
- ✅ Beautiful charts using Recharts

## 🛠️ Tech Stack

- **Frontend Framework**: React 18+
- **Styling**: Tailwind CSS 3
- **Charts**: Recharts
- **Icons**: Lucide React
- **State Management**: Context API
- **Build Tool**: Create React App

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/
│   │   └── BaseComponents.jsx       # Reusable UI components (Button, Card, Input, etc.)
│   ├── layout/
│   │   └── Header.jsx               # App header with role switcher and dark mode toggle
│   ├── dashboard/
│   │   ├── SummaryCard.jsx          # Financial summary cards
│   │   ├── Charts.jsx               # All chart components
│   │   └── InsightsSection.jsx      # Insights cards
│   └── transactions/
│       ├── TransactionsSection.jsx  # Transaction list with filters
│       └── TransactionModal.jsx     # Modal for adding/editing transactions
├── pages/
│   └── Dashboard.jsx                # Main dashboard page
├── context/
│   └── FinanceContext.js            # Global state management
├── data/
│   └── mockData.js                  # Mock transactions and data
├── utils/
│   └── calculations.js              # Utility functions for calculations
├── App.jsx                          # Root component
├── index.js                         # Entry point
├── index.css                        # Global styles
public/
├── index.html                       # HTML template
tailwind.config.js                   # Tailwind CSS configuration
postcss.config.js                    # PostCSS configuration
package.json                         # Project dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd "Finance Dashboard UI"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   - The app will automatically open at `http://localhost:3000`
   - If not, manually navigate to the URL

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 💡 How to Use

### Dashboard Overview
- View your financial summary with three key metrics
- Monitor balance trends over time
- Analyze spending distribution by category
- Review monthly income vs expenses comparison

### Managing Transactions

**As a Viewer:**
- Browse all transactions
- Search and filter transactions
- View detailed transaction information
- Analyze spending patterns

**As an Admin:**
- All viewer capabilities plus:
- Click "Add Transaction" button to create new transactions
- Click the edit icon (✏️) on a transaction to modify it
- Click the delete icon (🗑️) to remove a transaction
- Switch roles using the dropdown in the header

### Using Filters
1. Click the "Filters" button to reveal filter options
2. Use search to find transactions by description or merchant
3. Filter by category or transaction type
4. Sort by date or amount
5. Click "Clear Filters" to reset

### Dark Mode
- Click the sun/moon icon in the header to toggle dark mode
- Your preference is saved to localStorage

### Insights
- View your total savings and savings rate
- Identify your highest spending category
- Monitor your average transaction amount
- Check your expense-to-income ratio

## 📊 Mock Data

The application comes pre-populated with 20 sample transactions spanning January-February 2024. You can:
- Edit or delete existing transactions
- Add new transactions (as Admin)
- Data persists in localStorage within your browser

To reset to original data, clear your browser's localStorage and refresh.

## 🎨 Design Features

- **Clean, Modern UI**: Minimal design with focus on clarity
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Dark Mode**: Full support for dark mode with proper contrast
- **Smooth Animations**: Subtle transitions and fade-in effects
- **Accessible**: Semantic HTML and proper ARIA labels
- **Interactive Elements**: Hover states, focus indicators, and smooth feedback

## 🔐 State Management

The app uses **Context API** for state management with the following features:
- Global transaction state
- Filter and sort state
- Role-based access management
- Dark mode preference
- localStorage integration for data persistence

### Available Context Hooks
```javascript
const {
  transactions,      // Array of all transactions
  userRole,          // 'viewer' or 'admin'
  filters,           // Current filter state
  sortBy,            // Current sort order
  darkMode,          // Dark mode enabled/disabled
  addTransaction,    // Function to add transaction
  updateTransaction, // Function to update transaction
  deleteTransaction, // Function to delete transaction
  updateFilters,     // Function to update filters
  setSortBy,         // Function to change sort
  toggleDarkMode,    // Function to toggle dark mode
  switchRole,        // Function to switch role
} = useFinance();
```

## 🧮 Key Calculations

The dashboard automatically calculates:
- **Total Balance**: Income - Expenses
- **Total Income**: Sum of all income transactions
- **Total Expenses**: Sum of all expense transactions
- **Spending by Category**: Breakdown of expenses
- **Savings Rate**: (Savings / Income) × 100
- **Expense Ratio**: (Expenses / Income) × 100
- **Monthly Comparison**: Monthly income, expenses, and net

## 🔄 Data Persistence

- All transactions are saved to browser localStorage
- Dark mode preference is remembered
- Filters and sorting are session-based (not persisted)
- To reset data, clear localStorage and refresh

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md, lg)
- **Desktop**: > 1024px (xl, 2xl)

## ⚡ Performance Optimizations

- Memoized expensive calculations with `useMemo`
- Efficient filtering and sorting algorithms
- Chart components with controlled rendering
- CSS animations instead of JavaScript where possible

## 🎓 Learning Resources

This project demonstrates:
- React functional components and hooks
- Context API for state management
- Tailwind CSS utility-first styling
- Working with Recharts for data visualization
- Form handling and validation
- Responsive design patterns
- localStorage API usage

## 🐛 Known Limitations

- This is a frontend simulation; no backend API
- Role-based access is frontend-only (not secure for production)
- Data is stored locally in the browser (not synced across devices)
- No user authentication system

## 📈 Future Enhancement Ideas

- Real-time data syncing with backend API
- User authentication and authorization
- Budget planning and alerts
- Recurring transactions
- Transaction categories customization
- Data export (CSV, PDF)
- Account management
- Multiple account support
- Integration with banking APIs

## 🤝 Contributing

Feel free to fork and customize this project for your needs!

## 📝 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created as a frontend developer internship assignment showcase.

---

**Happy tracking! 💸📊**
