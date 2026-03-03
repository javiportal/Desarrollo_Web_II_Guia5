import { Outlet } from 'react-router-dom';
import { useUIStore } from '../../store/uiStore';
import Navbar from './Navbar';

export default function Layout() {
  const theme = useUIStore((state) => state.theme);

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <Navbar />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
