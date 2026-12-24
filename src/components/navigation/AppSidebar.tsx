import {
  Bookmark,
  History,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Settings,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { BrandLogo } from '../common/BrandLogo';

export function AppSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, signOut, createSession } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const handleNewSession = () => {
    const sess = createSession('New Visual Session');
    setMobileOpen(false);
    navigate(`/workspace/${sess.id}`);
  };

  const navItems = [
    { label: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Recent sessions', path: '/history', icon: History },
    { label: 'Saved boards', path: '/saved-boards', icon: Bookmark },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  const SidebarContent = (
    <div className="flex flex-col h-full justify-between p-4 bg-[var(--surface)] border-r border-[var(--border-color)]">
      <div className="space-y-6">
        <div className="flex items-center justify-between px-1">
          <Link to="/dashboard" onClick={() => setMobileOpen(false)}>
            <BrandLogo size="sm" />
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={handleNewSession}
          className="w-full py-2.5 px-3.5 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-medium hover:opacity-95 transition-opacity flex items-center justify-center gap-2 shadow-xs"
        >
          <Plus className="w-4 h-4" />
          New session
        </button>

        <nav className="space-y-1" aria-label="Workspace navigation">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-primary)]'
                }`}
              >
                <item.icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* User profile */}
      <div className="pt-4 border-t border-[var(--border-color)] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-full bg-[var(--brand-primary)] text-white text-xs font-semibold flex items-center justify-center shrink-0">
            {user?.avatarInitials || 'AW'}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-[var(--text-primary)] truncate">
              {user?.name || 'Demo User'}
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] truncate">
              {user?.email || 'demo@aiwhiteboard.app'}
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            signOut();
            navigate('/');
          }}
          className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--error)] hover:bg-[var(--bg-secondary)]"
          title="Sign out"
          aria-label="Sign out"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 h-14 bg-[var(--surface)] border-b border-[var(--border-color)]">
        <Link to="/dashboard">
          <BrandLogo size="sm" />
        </Link>
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:block w-60 shrink-0 h-screen sticky top-0">
        {SidebarContent}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-[#202C2A]/40" onClick={() => setMobileOpen(false)} />
          <div className="relative z-10 w-64 max-w-[80vw] h-full">{SidebarContent}</div>
        </div>
      )}
    </>
  );
}
