# 🧪 Testing Guide

Complete testing checklist for the Finance Dashboard.

## ✅ Test Categories

### 1. Dashboard Overview Tests

#### Summary Cards
- [ ] Total Balance card displays correctly
- [ ] Total Income card displays correctly
- [ ] Total Expenses card displays correctly
- [ ] Cards show currency format ($X,XXX.XX)
- [ ] Trend percentages calculate correctly
- [ ] Cards are responsive on mobile

#### Balance Trend Chart
- [ ] Chart renders with data
- [ ] X-axis shows dates
- [ ] Y-axis shows currency
- [ ] Line is smooth
- [ ] Hover tooltip shows value
- [ ] Chart is responsive

#### Spending by Category Chart
- [ ] Pie chart displays all categories
- [ ] Each slice is proportional to amount
- [ ] Labels show category name and amount
- [ ] Colors are distinct per category
- [ ] Hover shows tooltip
- [ ] Chart responsive on mobile

#### Monthly Comparison Chart
- [ ] Bar chart shows income (green), expense (red), net (blue)
- [ ] All months have 3 bars
- [ ] Heights match data values
- [ ] Hover shows exact amounts
- [ ] Legend is visible and clickable

---

### 2. Insights Section Tests

#### Total Savings Insight
- [ ] Displays correct savings amount (Income - Expenses)
- [ ] Shows savings rate percentage
- [ ] Color is green if positive, red if negative
- [ ] Updates when transactions change

#### Highest Spending Category
- [ ] Correctly identifies top category
- [ ] Shows correct amount for that category
- [ ] Updates when transactions modified

#### Monthly Average
- [ ] Calculates average per transaction
- [ ] Only includes expenses in calculation
- [ ] Updates with new transactions

#### Expense Ratio
- [ ] Calculates expenses / income percentage
- [ ] Shows warning color if over 80%
- [ ] Handles zero income gracefully

---

### 3. Transactions List Tests

#### Table Rendering
- [ ] All transactions display
- [ ] Columns show: Date, Description, Category, Amount, Type
- [ ] Admin users see Actions column
- [ ] Viewer users don't see Actions column
- [ ] Table is sortable and filterable
- [ ] Table scrolls horizontally on mobile

#### Sorting
- [ ] "Newest First" - Most recent at top
- [ ] "Oldest First" - Chronological order
- [ ] "Highest Amount" - Largest first
- [ ] "Lowest Amount" - Smallest first
- [ ] Sorting updates when transactions change

---

### 4. Filter Tests

#### Search Functionality
- [ ] Search finds transactions by description
- [ ] Search finds transactions by merchant
- [ ] Search finds transactions by category
- [ ] Search is case-insensitive
- [ ] Search updates results in real-time
- [ ] Search with no matches shows empty state

#### Category Filter
- [ ] Dropdown shows all available categories
- [ ] Selecting category filters correctly
- [ ] "All Categories" shows all transactions
- [ ] Works combined with other filters

#### Type Filter
- [ ] "All Types" shows all transactions
- [ ] "Income" shows only income
- [ ] "Expense" shows only expenses
- [ ] Works combined with other filters

#### Clear Filters Button
- [ ] Appears only when filters active
- [ ] Clears all filters when clicked
- [ ] Resets to showing all transactions

---

### 5. Role-Based Access Tests

#### Viewer Mode
- [ ] Can view all transactions ✅
- [ ] Can see charts ✅
- [ ] Can use filters ✅
- [ ] Can search ✅
- [ ] Cannot see "Add Transaction" button ❌
- [ ] Cannot see Edit buttons ❌
- [ ] Cannot see Delete buttons ❌

#### Admin Mode
- [ ] Can view all transactions ✅
- [ ] Can see charts ✅
- [ ] Can use filters ✅
- [ ] Can search ✅
- [ ] Can see "Add Transaction" button ✅
- [ ] Can see Edit buttons ✅
- [ ] Can see Delete buttons ✅

#### Role Switching
- [ ] Dropdown shows both roles
- [ ] Switching roles updates UI immediately
- [ ] All permissions update on switch
- [ ] Dashboard refreshes with new role

---

### 6. Add Transaction Tests (Admin)

#### Modal Opening
- [ ] "Add Transaction" button visible as Admin
- [ ] Clicking opens modal
- [ ] Modal has form fields
- [ ] Modal has preview section
- [ ] Cancel button closes modal without saving

#### Form Inputs
- [ ] Date field selectable
- [ ] Type dropdown works (Income/Expense)
- [ ] Category dropdown shows options
- [ ] Amount field accepts decimals
- [ ] Description field accepts text
- [ ] Merchant field accepts text

#### Form Validation
- [ ] Cannot submit empty form
- [ ] Shows error for missing date
- [ ] Shows error for zero/negative amount
- [ ] Shows error for missing description
- [ ] Shows error for missing merchant
- [ ] Error messages clear when fixed

#### Preview Section
- [ ] Shows description as you type
- [ ] Shows category
- [ ] Shows correct +/- for type
- [ ] Amount updates live

#### Submission
- [ ] Successfully adds transaction
- [ ] Modal closes after add
- [ ] New transaction appears in list
- [ ] Charts update with new data
- [ ] Summary cards recalculate
- [ ] Data saves to localStorage

---

### 7. Edit Transaction Tests (Admin)

#### Opening Edit Modal
- [ ] Edit icon visible on each transaction (Admin)
- [ ] Clicking edit opens modal
- [ ] Form pre-filled with transaction data
- [ ] Preview shows current values

#### Editing Fields
- [ ] Can change date
- [ ] Can change type
- [ ] Can change category
- [ ] Can change amount
- [ ] Can change description
- [ ] Can change merchant

#### Validation
- [ ] Same validation as add
- [ ] Error messages appear as needed

#### Submission
- [ ] Clicking "Update" saves changes
- [ ] Modal closes
- [ ] Transaction updated in list
- [ ] All calculations refresh
- [ ] Data persists in localStorage

---

### 8. Delete Transaction Tests (Admin)

#### Delete Button
- [ ] Trash icon visible (Admin only)
- [ ] Clicking delete removes transaction
- [ ] No confirmation dialog (immediate delete)
- [ ] Transaction removed from list

#### After Delete
- [ ] List refreshes
- [ ] Charts recalculate
- [ ] Summary cards update
- [ ] Data persists in localStorage

---

### 9. Dark Mode Tests

#### Toggle
- [ ] Moon icon visible in header
- [ ] Clicking toggles to dark mode
- [ ] Clicking toggles back to light
- [ ] All components update in real-time

#### Dark Mode Rendering
- [ ] Background is dark
- [ ] Text is light/white
- [ ] Cards have dark background
- [ ] Borders are light on dark
- [ ] Charts readable in dark
- [ ] Buttons visible in dark
- [ ] Inputs readable in dark

#### Persistence
- [ ] Dark mode preference saved
- [ ] Preference persists after refresh
- [ ] Preference persists after close/reopen
- [ ] Different browsers have separate preferences

---

### 10. Responsive Design Tests

#### Mobile (< 640px)
- [ ] Single column layout
- [ ] Summary cards stack vertically
- [ ] Insight cards stack vertically
- [ ] Charts stack vertically
- [ ] Table has horizontal scroll
- [ ] Header is compact
- [ ] Buttons are touch-friendly
- [ ] Text is readable

#### Tablet (640-1024px)
- [ ] 2 column layout works
- [ ] Grids adapt properly
- [ ] Charts side-by-side
- [ ] Touch and mouse input both work

#### Desktop (> 1024px)
- [ ] 3 column layout displays
- [ ] Full charts visible
- [ ] Optimal spacing
- [ ] Mouse input optimized

#### Responsive Testing
- [ ] Use DevTools Device Toolbar (Ctrl+Shift+M)
- [ ] Test common breakpoints
- [ ] Test iPhone/iPad sizes
- [ ] Test landscape orientation

---

### 11. Data Persistence Tests

#### localStorage Saving
- [ ] New transactions save to localStorage
- [ ] Edited transactions update in localStorage
- [ ] Deleted transactions remove from localStorage
- [ ] Dark mode preference saves
- [ ] Data accessible via console: `localStorage.getItem('transactions')`

#### Data Retrieval
- [ ] Refresh page, transactions still present
- [ ] Close and reopen browser, data present
- [ ] Restart computer, data persists
- [ ] Launch fresh browser, data loads

#### Reset
- [ ] Clear localStorage, mock data loads
- [ ] DevTools > Application > Local Storage > Clear All works

---

### 12. Empty State Tests

#### No Transactions
- [ ] With zero transactions, charts don't show
- [ ] Summary shows $0 values
- [ ] Insights show N/A or zero
- [ ] Transaction list shows empty state
- [ ] Empty state has "Add Transaction" button if Admin

#### No Filter Results
- [ ] When filter matches nothing, empty state shows
- [ ] Empty state suggests clearing filters
- [ ] Option to add transaction if Admin

#### No Data Scenarios
- [ ] All graceful (no errors)
- [ ] UI doesn't break
- [ ] Helpful messages display

---

### 13. Performance Tests

#### Load Time
- [ ] Page loads under 3 seconds
- [ ] Charts render smoothly
- [ ] No janky animations
- [ ] Smooth scrolling

#### With Many Transactions
- [ ] Test with 100+ transactions
- [ ] List still responsive
- [ ] Sorting/filtering fast
- [ ] Charts render without lag

#### Memory Usage
- [ ] No memory leaks on filter/sort
- [ ] Adding/removing transactions doesn't slow down
- [ ] Dark mode toggle is smooth

---

### 14. Browser Compatibility

#### Chrome
- [ ] All features work
- [ ] Charts display
- [ ] Dark mode works
- [ ] localStorage works

#### Firefox
- [ ] All features work
- [ ] Charts display
- [ ] Dark mode works
- [ ] localStorage works

#### Safari
- [ ] All features work
- [ ] Charts display
- [ ] Dark mode works
- [ ] localStorage works

#### Edge
- [ ] All features work
- [ ] Charts display
- [ ] Dark mode works
- [ ] localStorage works

---

### 15. Edge Cases & Error Handling

#### Invalid Data
- [ ] Non-numeric amounts rejected
- [ ] Negative amounts rejected
- [ ] Future dates allowed
- [ ] Empty fields rejected

#### Boundary Values
- [ ] Very large amounts display correctly
- [ ] Very small amounts (0.01) work
- [ ] Hundreds of transactions handled
- [ ] Very long descriptions handled

#### User Interactions
- [ ] Rapid clicking doesn't break app
- [ ] Multiple modals don't conflict
- [ ] Switching roles mid-action is safe
- [ ] Scrolling while typing works

---

## 🎯 Test Execution

### Manual Testing Flow
1. Open app in browser
2. Switch between Viewer/Admin
3. Add several test transactions
4. Apply various filters
5. Test sort order
6. Verify calculations
7. Test dark mode
8. Test responsive design
9. Refresh and verify persistence
10. Clear localStorage and verify reset

### Automated Testing (Future)
```bash
npm test
```

Would run Jest test suite when configured.

---

## 📋 Test Report Template

```
Date: ___________
Tester: _________
Browser: ________
OS: _____________

Feature: _______________

Issues Found:
1. ________________
   Severity: High/Medium/Low
   Steps: ________________

Pass?: Yes/No
Notes: ________________
```

---

## ✨ Sign-Off

When all tests pass:
- [ ] No critical bugs
- [ ] No console errors
- [ ] Responsive on all devices
- [ ] All features working
- [ ] Data persists correctly
- [ ] User experience smooth
- [ ] Ready for deployment

---

Happy testing! 🎉
