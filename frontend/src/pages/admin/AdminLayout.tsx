import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store';
import { ROUTES } from '@/utils/constants';
import { 
  LayoutDashboard, 
  Plane, 
  MapPin, 
  Building2, 
  Calendar, 
  LogOut,
  Shield
} from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.WELCOME);
  };

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: ROUTES.ADMIN },
    { icon: Calendar, label: 'Flights', path: ROUTES.ADMIN_FLIGHTS },
    { icon: Plane, label: 'Airplanes', path: ROUTES.ADMIN_AIRPLANES },
    { icon: Building2, label: 'Airports', path: ROUTES.ADMIN_AIRPORTS },
    { icon: MapPin, label: 'Cities', path: ROUTES.ADMIN_CITIES },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-indigo-800 to-purple-900 text-white flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-indigo-700">
          <div className="flex items-center space-x-3">
            <div className="bg-white rounded-lg p-2">
              <Shield className="h-6 w-6 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Smart Sky</h1>
              <p className="text-xs text-indigo-200">Admin Panel</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                  active
                    ? 'bg-white text-indigo-900 shadow-lg'
                    : 'text-indigo-100 hover:bg-indigo-700/50'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-indigo-700">
          <div className="mb-3 px-2">
            <p className="text-xs text-indigo-300">Logged in as</p>
            <p className="text-sm font-semibold truncate">{user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};
