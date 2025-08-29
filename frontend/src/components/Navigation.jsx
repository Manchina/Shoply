// components/Navigation.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Heart, Home } from 'lucide-react';
import useCartStore from '../store/cartStore';

const Navigation = () => {
  const location = useLocation();
  const { getTotalItems, favorites } = useCartStore();
  const totalItems = getTotalItems();

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      backgroundColor: 'white',
      borderBottom: '1px solid #e5e7eb',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 16px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '64px'
        }}>
          {/* Logo */}
          <Link
            to="/"
            style={{
              fontSize: '24px',
              fontWeight: '700',
              color: '#f97316',
              textDecoration: 'none'
            }}
          >
            Shoply
          </Link>

          {/* Navigation Links */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px'
          }}>
            <Link
              to="/"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderRadius: '8px',
                textDecoration: 'none',
                color: isActive('/') ? '#f97316' : '#374151',
                backgroundColor: isActive('/') ? '#fed7aa' : 'transparent',
                fontWeight: '500',
                fontSize: '14px',
                transition: 'all 0.2s'
              }}
            >
              <Home size={18} />
              Home
            </Link>

            {/* Favorites */}
            <div style={{
              position: 'relative',
              padding: '8px',
              borderRadius: '50%',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}>
              <Heart size={20} color="#374151" />
              {favorites.length > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '2px',
                  right: '2px',
                  backgroundColor: '#ef4444',
                  color: 'white',
                  fontSize: '10px',
                  fontWeight: '600',
                  padding: '2px 6px',
                  borderRadius: '12px',
                  minWidth: '16px',
                  textAlign: 'center',
                  lineHeight: '1'
                }}>
                  {favorites.length}
                </span>
              )}
            </div>

            {/* Cart */}
            <Link
              to="/cart"
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderRadius: '8px',
                textDecoration: 'none',
                color: isActive('/cart') ? '#f97316' : '#374151',
                backgroundColor: isActive('/cart') ? '#fed7aa' : 'transparent',
                fontWeight: '500',
                fontSize: '14px',
                transition: 'all 0.2s'
              }}
            >
              <div style={{ position: 'relative' }}>
                <ShoppingCart size={20} />
                {totalItems > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: '-8px',
                    right: '-8px',
                    backgroundColor: '#f97316',
                    color: 'white',
                    fontSize: '10px',
                    fontWeight: '600',
                    padding: '2px 6px',
                    borderRadius: '12px',
                    minWidth: '16px',
                    textAlign: 'center',
                    lineHeight: '1'
                  }}>
                    {totalItems}
                  </span>
                )}
              </div>
              Cart
              {totalItems > 0 && (
                <span style={{
                  color: '#6b7280',
                  fontSize: '12px'
                }}>
                  ({totalItems})
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;