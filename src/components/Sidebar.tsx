import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderOpen, 
  Users, 
  User,
  Settings,
  Bell,
  MessageSquare,
  Calendar,
  TrendingUp
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/projects', icon: FolderOpen, label: 'Projects' },
  { to: '/marketplace', icon: Users, label: 'Marketplace' },
  { to: '/profile', icon: User, label: 'Profile' },
];

const secondaryItems = [
  { icon: MessageSquare, label: 'Messages', count: 3 },
  { icon: Bell, label: 'Notifications', count: 5 },
  { icon: Calendar, label: 'Calendar' },
  { icon: TrendingUp, label: 'Analytics' },
];

export default function Sidebar() {
  const { user } = useApp();

  return (
    <div className="w-64 bg-dark-surface border-r border-dark-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-dark-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">CF</span>
          </div>
          <span className="text-xl font-bold text-dark-text">CreatorFlow</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-dark-textSecondary hover:bg-dark-surfaceHover hover:text-dark-text'
              }`
            }
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}

        <div className="pt-6 mt-6 border-t border-dark-border">
          <div className="text-xs font-semibold text-dark-textSecondary mb-3 px-3">WORKSPACE</div>
          {secondaryItems.map(({ icon: Icon, label, count }) => (
            <button
              key={label}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-dark-textSecondary hover:bg-dark-surfaceHover hover:text-dark-text transition-colors"
            >
              <div className="flex items-center space-x-3">
                <Icon size={18} />
                <span>{label}</span>
              </div>
              {count && (
                <span className="bg-accent text-white text-xs px-2 py-1 rounded-full">
                  {count}
                </span>
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* User Profile */}
      {user && (
        <div className="p-4 border-t border-dark-border">
          <div className="flex items-center space-x-3">
            <img
              src={user.profile.avatar}
              alt={user.profile.name}
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-dark-text truncate">
                {user.profile.name}
              </div>
              <div className="text-xs text-dark-textSecondary capitalize">
                {user.role}
              </div>
            </div>
            <Settings size={16} className="text-dark-textSecondary" />
          </div>
        </div>
      )}
    </div>
  );
}