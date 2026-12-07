'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { RoleType } from '../types';

interface NavItem {
  label: string;
  href: string;
  icon: string;
}

interface DashboardLayoutProps {
  children: React.ReactNode;
  allowedRoles: RoleType[];
  variant?: 'superAdmin';
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, allowedRoles, variant }) => {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const { setIsToolbarOpen } = useAccessibility();

  const getNavItems = (): NavItem[] => {
    if (!user) return [];

    if (user.role === 'SUPER_ADMIN') {
      return [
        { label: 'Dashboard', href: '/admin', icon: 'bi-grid-1x2' },
        { label: 'Organizations', href: '/admin/organizations', icon: 'bi-building' },
        { label: 'HR Managers', href: '/admin/hr-managers', icon: 'bi-people' },
        { label: 'Jurisdiction Policies', href: '/admin/policies', icon: 'bi-sliders' },
        { label: 'Audit Log', href: '/admin#audit', icon: 'bi-shield-check' },
      ];
    }

    if (user.role === 'HR_MANAGER') {
      return [
        { label: 'Dashboard', href: '/hr', icon: 'bi-grid-1x2' },
        { label: 'Employees', href: '/hr/employees', icon: 'bi-people' },
        { label: 'BP Activity', href: '/hr/bp-activity', icon: 'bi-journal-text' },
        { label: 'Organization', href: '/hr/organization', icon: 'bi-building' },
      ];
    }

    // EMPLOYEE
    return [
      { label: 'Dashboard', href: '/employee', icon: 'bi-speedometer2' },
      { label: 'My BP Wallet', href: '/employee/my-bp', icon: 'bi-wallet2' },
      { label: 'Activity History', href: '/employee/activity', icon: 'bi-clock-history' },
      { label: 'My Profile', href: '/employee/profile', icon: 'bi-person-badge' },
    ];
  };

  const navItems = getNavItems();
  // Apply the Super Admin visual system consistently across every Super Admin route.
  const isSuperAdminLayout = variant === 'superAdmin' || user?.role === 'SUPER_ADMIN';

  const getPortalTitle = () => {
    if (user?.role === 'SUPER_ADMIN') return 'Super Admin Portal';
    if (user?.role === 'HR_MANAGER') return 'HR Operations Portal';
    return 'Employee Portal';
  };

  return (
    <div className={`dashboard-container ${isSuperAdminLayout ? 'super-admin-layout' : ''}`}>
      {/* Sidebar */}
      <aside className="dashboard-sidebar" aria-label="Sidebar navigation">
        <div className="p-3 border-bottom d-flex align-items-center gap-2">
          <div className="brand-icon-box" aria-hidden="true">
            BP
          </div>
          <div>
            <div className="fw-bold fs-6 text-dark lh-1">Brownie Points</div>
            <div className="text-muted small" style={{ fontSize: '0.75rem' }}>
              {getPortalTitle()}
            </div>
          </div>
        </div>

        {/* Navigation links */}
        {isSuperAdminLayout && (
          <div className="super-admin-sidebar-label">SYSTEM PLATFORM</div>
        )}
        <nav className="py-3 flex-grow-1" aria-label="Portal Navigation">
          {navItems.map((item) => {
            const itemPath = item.href.split('#')[0];
            const isActive = !item.href.includes('#') && (
              pathname === itemPath ||
              (itemPath !== '/admin' && itemPath !== '/hr' && itemPath !== '/employee' && pathname.startsWith(`${itemPath}/`))
            );
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                <i className={`bi ${item.icon} fs-5`} aria-hidden="true"></i>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User profile & Logout */}
        <div className="p-3 border-top bg-light">
          <div className="d-flex align-items-center justify-content-between">
            <div className="text-truncate me-2">
              <div className="fw-semibold text-dark text-truncate small">
                {user?.firstName} {user?.lastName}
              </div>
              <div className="text-muted small text-truncate" style={{ fontSize: '0.75rem' }}>
                {user?.email}
              </div>
            </div>
            <button
              type="button"
              onClick={logout}
              className="btn btn-sm btn-outline-danger p-1 px-2"
              title="Sign Out"
              aria-label="Sign out of portal"
            >
              <i className="bi bi-box-arrow-right" aria-hidden="true"></i>
              <span className="visually-hidden">Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <div className="dashboard-main">
        {/* Topbar */}
        <header className="dashboard-topbar" role="banner">
          <div className="d-flex align-items-center gap-3">
            <span className="fw-semibold text-secondary small text-uppercase letter-spacing">
              {user?.organization ? user.organization.name : 'System Platform'}
            </span>
            {user?.role && (
              <span className="enterprise-badge enterprise-badge-blue">
                {user.role.replace('_', ' ')}
              </span>
            )}
          </div>

          <div className="d-flex align-items-center gap-2">
            {/* Quick Accessibility Options Trigger */}
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-1"
              onClick={() => setIsToolbarOpen(true)}
              aria-label="Accessibility options and settings"
              title="Accessibility options (High contrast, text size, reduced motion)"
            >
              <i className="bi bi-universal-access" aria-hidden="true"></i>
              <span className="d-none d-sm-inline">Accessibility</span>
            </button>

            <Link
              href="/"
              className="btn btn-sm btn-outline-secondary"
              target="_blank"
              aria-label="Public Site (opens in a new tab)"
            >
              <i className="bi bi-globe me-1" aria-hidden="true"></i>
              <span className="d-none d-sm-inline">Public Site</span>
            </Link>
            <a
              href="http://localhost:5000/api/docs"
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-outline-secondary"
              aria-label="Swagger REST API Documentation (opens in a new tab)"
            >
              <i className="bi bi-code-slash me-1" aria-hidden="true"></i>
              <span className="d-none d-sm-inline">Swagger API</span>
            </a>
            {variant === 'superAdmin' && (
              <div className="super-admin-profile-chip">
                <span className="super-admin-avatar" aria-hidden="true">
                  {(user?.firstName?.[0] || 'S')}{(user?.lastName?.[0] || 'A')}
                </span>
                <span className="super-admin-profile-copy">
                  <strong>{user?.firstName} {user?.lastName}</strong>
                  <small>System Administrator</small>
                </span>
              </div>
            )}
          </div>
        </header>

        {/* Page Content Landmark with ID for SkipLink */}
        <main id="main-content" tabIndex={-1} className="dashboard-content">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
