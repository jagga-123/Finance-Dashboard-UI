import { FinanceProvider } from './context/FinanceContext';
import './index.css';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <FinanceProvider>
      <Dashboard />
    </FinanceProvider>
  );
}

export default App;
