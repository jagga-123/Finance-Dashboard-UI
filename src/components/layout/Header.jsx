import { LogOut, Moon, Sun } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { Select } from '../ui/BaseComponents';

const Header = () => {
  const { userRole, switchRole, darkMode, toggleDarkMode } = useFinance();

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">💰</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white hidden sm:block">
              Finance Dashboard
            </h1>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:hidden">
              Finance
            </h1>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-4">
            {/* Role Selector */}
            <div className="hidden sm:block min-w-[180px]">
              <Select
                options={[
                  { value: 'viewer', label: '👁️ Viewer' },
                  { value: 'admin', label: '⚙️ Admin' },
                ]}
                value={userRole}
                onChange={(e) => switchRole(e.target.value)}
                className="!m-0 !py-2 text-sm"
              />
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
              title={darkMode ? 'Light mode' : 'Dark mode'}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Mobile Role Selector */}
            <div className="sm:hidden">
              <select
                value={userRole}
                onChange={(e) => switchRole(e.target.value)}
                className="px-2 py-1 rounded text-sm bg-blue-500 text-white hover:bg-blue-600 transition"
              >
                <option value="viewer">Viewer</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>
        </div>

        {/* Role Badge */}
        <div className="mt-3 flex items-center space-x-2">
          <LogOut size={16} className="text-gray-500 dark:text-gray-400" />
          <span className="text-sm text-gray-600 dark:text-gray-400">
            Logged in as: <span className="font-semibold text-blue-600 dark:text-blue-400">
              {userRole === 'admin' ? '⚙️ Administrator' : '👁️ Viewer'}
            </span>
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
