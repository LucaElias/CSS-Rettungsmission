import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation = ({ mobile = false, onNavigate }) => {
  const navigationItems = [
    { path: '/', label: 'Home', disabled: false },
    { path: '/level-1', label: 'Level 1', disabled: false },
    { path: '/level-2', label: 'Level 2', disabled: true },
    { path: '/level-3', label: 'Level 3', disabled: true },
  ];

  const baseStyles = mobile
    ? 'block px-3 py-2 rounded-md text-base font-medium transition-colors'
    : 'px-3 py-2 rounded-md text-sm font-medium transition-colors';

  const activeStyles = 'bg-purple-600 text-white';
  const inactiveStyles = 'text-gray-700 hover:bg-purple-50 hover:text-purple-600';
  const disabledStyles = 'text-gray-400 cursor-not-allowed opacity-50';

  const handleClick = (e, disabled) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    if (mobile && onNavigate) {
      onNavigate();
    }
  };

  return (
    <nav
      className={mobile ? 'space-y-2' : 'flex items-center space-x-2'}
      aria-label="Main navigation"
    >
      {navigationItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          onClick={(e) => handleClick(e, item.disabled)}
          className={({ isActive }) =>
            `${baseStyles} ${
              item.disabled
                ? disabledStyles
                : isActive
                ? activeStyles
                : inactiveStyles
            } focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2`
          }
          aria-disabled={item.disabled}
          tabIndex={item.disabled ? -1 : 0}
        >
          {item.label}
          {item.disabled && (
            <span className="ml-2 text-xs">(Bald verfügbar)</span>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export default Navigation;
