import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Plus, Minus, Trash2, ArrowLeft, CreditCard, ShoppingBag, AlertCircle } from 'lucide-react';
import  useCartStore  from '../store/cartStore'

const Cart = () => {
  const navigate = useNavigate();
  const { items, updateQuantity, removeFromCart, clearCart, getTotalPrice, getTotalItems } = useCartStore();

  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();
  const tax = totalPrice * 0.08; 
  const shipping = totalPrice > 50 ? 0 : 9.99;
  const finalTotal = totalPrice + tax + shipping;

  const handleQuantityChange = (cartId, newQuantity) => {
    updateQuantity(cartId, newQuantity);
  };

  const handleRemoveItem = (cartId) => {
    removeFromCart(cartId);
  };

  const handleCheckout = () => {
    alert('Checkout functionality would be implemented here!');
  };

  if (items.length === 0) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#fafafa', paddingTop: '64px' }}>
        {/* Header */}
        <div style={{ backgroundColor: 'white', borderBottom: '1px solid #e5e7eb', padding: '16px 0' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 16px' }}>
            <button
              onClick={() => navigate('/')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 12px',
                backgroundColor: '#f3f4f6',
                border: 'none',
                borderRadius: '6px',
                color: '#374151',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e5e7eb'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
            >
              <ArrowLeft size={16} />
              Continue Shopping
            </button>
          </div>
        </div>

        {/* Empty Cart */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px',
          padding: '20px'
        }}>
          <ShoppingBag size={64} color="#d1d5db" style={{ marginBottom: '16px' }} />
          <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
            Your cart is empty
          </h2>
          <p style={{ fontSize: '16px', color: '#6b7280', marginBottom: '24px', textAlign: 'center' }}>
            Looks like you haven't added anything to your cart yet. Start shopping to fill it up!
          </p>
          <button
            onClick={() => navigate('/')}
            style={{
              padding: '12px 24px',
              backgroundColor: '#f97316',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#ea580c'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f97316'}
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#fafafa', paddingTop: '64px' }}>
      {/* Header */}
      <div style={{ backgroundColor: 'white', borderBottom: '1px solid #e5e7eb', padding: '16px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <button
              onClick={() => navigate('/')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 12px',
                backgroundColor: '#f3f4f6',
                border: 'none',
                borderRadius: '6px',
                color: '#374151',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e5e7eb'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
            >
              <ArrowLeft size={16} />
              Continue Shopping
            </button>

            <h1 style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '24px',
              fontWeight: '700',
              color: '#111827',
              margin: 0
            }}>
              <ShoppingCart size={24} />
              Your Cart ({totalItems} items)
            </h1>

            <button
              onClick={clearCart}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 12px',
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '6px',
                color: '#dc2626',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#fee2e2';
                e.currentTarget.style.borderColor = '#fca5a5';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#fef2f2';
                e.currentTarget.style.borderColor = '#fecaca';
              }}
            >
              <Trash2 size={16} />
              Clear Cart
            </button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px', alignItems: 'start' }}>
          
          {/* Cart Items */}
          <div style={{ backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden' }}>
            <div style={{
              padding: '20px',
              borderBottom: '1px solid #e5e7eb',
              backgroundColor: '#f9fafb'
            }}>
              <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: 0 }}>
                Shopping Cart
              </h2>
            </div>
            
            <div style={{ padding: '0' }}>
              {items.map((item) => (
                <div key={item.cartId} style={{
                  display: 'flex',
                  gap: '16px',
                  padding: '20px',
                  borderBottom: '1px solid #e5e7eb'
                }}>
                  {/* Product Image */}
                  <div
                    style={{
                      width: '100px',
                      height: '100px',
                      backgroundColor: '#f3f4f6',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      cursor: 'pointer'
                    }}
                    onClick={() => navigate(`/product/${item.id}`)}
                  >
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=400';
                      }}
                    />
                  </div>

                  {/* Product Details */}
                  <div style={{ flex: 1 }}>
                    <div style={{ marginBottom: '8px' }}>
                      <h3 
                        style={{
                          fontSize: '16px',
                          fontWeight: '600',
                          color: '#111827',
                          marginBottom: '4px',
                          cursor: 'pointer'
                        }}
                        onClick={() => navigate(`/product/${item.id}`)}
                      >
                        {item.name}
                      </h3>
                      <p style={{
                        fontSize: '14px',
                        color: '#6b7280',
                        margin: 0,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}>
                        {item.description}
                      </p>
                    </div>

                    {/* Variants */}
                    <div style={{ display: 'flex', gap: '16px', marginBottom: '12px' }}>
                      {item.selectedSize && (
                        <div>
                          <span style={{ fontSize: '12px', color: '#6b7280' }}>Size: </span>
                          <span style={{ fontSize: '12px', fontWeight: '500', color: '#374151' }}>
                            {item.selectedSize}
                          </span>
                        </div>
                      )}
                      {item.selectedColor && (
                        <div>
                          <span style={{ fontSize: '12px', color: '#6b7280' }}>Color: </span>
                          <span style={{ fontSize: '12px', fontWeight: '500', color: '#374151', textTransform: 'capitalize' }}>
                            {item.selectedColor}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Price and Controls */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ fontSize: '18px', fontWeight: '700', color: '#111827' }}>
                        ${(item.price * item.quantity).toFixed(2)}
                        <span style={{ fontSize: '14px', fontWeight: '400', color: '#6b7280', marginLeft: '8px' }}>
                          (${item.price.toFixed(2)} each)
                        </span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        {/* Quantity Controls */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0' }}>
                          <button
                            onClick={() => handleQuantityChange(item.cartId, item.quantity - 1)}
                            style={{
                              padding: '6px',
                              border: '1px solid #e5e7eb',
                              borderRight: 'none',
                              borderRadius: '4px 0 0 4px',
                              backgroundColor: 'white',
                              color: '#374151',
                              cursor: 'pointer'
                            }}
                          >
                            <Minus size={14} />
                          </button>
                          <span style={{
                            padding: '6px 12px',
                            border: '1px solid #e5e7eb',
                            backgroundColor: 'white',
                            fontSize: '14px',
                            fontWeight: '500',
                            minWidth: '50px',
                            textAlign: 'center'
                          }}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleQuantityChange(item.cartId, item.quantity + 1)}
                            style={{
                              padding: '6px',
                              border: '1px solid #e5e7eb',
                              borderLeft: 'none',
                              borderRadius: '0 4px 4px 0',
                              backgroundColor: 'white',
                              color: '#374151',
                              cursor: 'pointer'
                            }}
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => handleRemoveItem(item.cartId)}
                          style={{
                            padding: '6px',
                            border: 'none',
                            borderRadius: '4px',
                            backgroundColor: '#fef2f2',
                            color: '#dc2626',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#fee2e2'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#fef2f2'}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div style={{ position: 'sticky', top: '84px' }}>
            <div style={{
              backgroundColor: 'white',
              borderRadius: '8px',
              overflow: 'hidden',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
            }}>
              <div style={{
                padding: '20px',
                borderBottom: '1px solid #e5e7eb',
                backgroundColor: '#f9fafb'
              }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: 0 }}>
                  Order Summary
                </h3>
              </div>

              <div style={{ padding: '20px' }}>
                {/* Summary Items */}
                <div style={{ marginBottom: '16px' }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '8px'
                  }}>
                    <span style={{ fontSize: '14px', color: '#6b7280' }}>
                      Subtotal ({totalItems} items)
                    </span>
                    <span style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}>
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>

                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '8px'
                  }}>
                    <span style={{ fontSize: '14px', color: '#6b7280' }}>
                      Tax (8%)
                    </span>
                    <span style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}>
                      ${tax.toFixed(2)}
                    </span>
                  </div>

                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '12px'
                  }}>
                    <div>
                      <span style={{ fontSize: '14px', color: '#6b7280' }}>
                        Shipping
                      </span>
                      {shipping === 0 && (
                        <div style={{ fontSize: '12px', color: '#22c55e', fontWeight: '500' }}>
                          Free shipping!
                        </div>
                      )}
                    </div>
                    <span style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}>
                      {shipping === 0 ? 'FREE' : `${shipping.toFixed(2)}`}
                    </span>
                  </div>

                  {/* Free shipping message */}
                  {totalPrice < 50 && (
                    <div style={{
                      padding: '12px',
                      backgroundColor: '#fef3c7',
                      borderRadius: '6px',
                      marginBottom: '12px'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <AlertCircle size={16} color="#f59e0b" />
                        <span style={{ fontSize: '12px', color: '#92400e', fontWeight: '500' }}>
                          Add ${(50 - totalPrice).toFixed(2)} more for free shipping!
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Total */}
                <div style={{
                  borderTop: '1px solid #e5e7eb',
                  paddingTop: '16px',
                  marginBottom: '20px'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <span style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
                      Total
                    </span>
                    <span style={{ fontSize: '24px', fontWeight: '700', color: '#111827' }}>
                      ${finalTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={handleCheckout}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    padding: '16px',
                    backgroundColor: '#f97316',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    marginBottom: '12px'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#ea580c'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f97316'}
                >
                  <CreditCard size={20} />
                  Proceed to Checkout
                </button>

                {/* Continue Shopping Link */}
                <button
                  onClick={() => navigate('/')}
                  style={{
                    width: '100%',
                    padding: '12px',
                    backgroundColor: 'transparent',
                    color: '#f97316',
                    border: '1px solid #f97316',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#f97316';
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#f97316';
                  }}
                >
                  Continue Shopping
                </button>

                {/* Trust Badges */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '8px',
                  marginTop: '20px',
                  paddingTop: '20px',
                  borderTop: '1px solid #e5e7eb'
                }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '16px', marginBottom: '4px' }}>🔒</div>
                    <div style={{ fontSize: '10px', color: '#6b7280' }}>Secure</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '16px', marginBottom: '4px' }}>🚚</div>
                    <div style={{ fontSize: '10px', color: '#6b7280' }}>Fast Ship</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '16px', marginBottom: '4px' }}>↩️</div>
                    <div style={{ fontSize: '10px', color: '#6b7280' }}>Returns</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recently Viewed or Recommendations */}
        <div style={{ marginTop: '48px' }}>
          <h3 style={{
            fontSize: '20px',
            fontWeight: '600',
            color: '#111827',
            marginBottom: '16px',
            textAlign: 'center'
          }}>
            You might also like
          </h3>
          <div style={{
            padding: '32px',
            backgroundColor: '#f3f4f6',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <p style={{ fontSize: '16px', color: '#6b7280', margin: 0 }}>
              Product recommendations would appear here in a real implementation.
            </p>
            <button
              onClick={() => navigate('/')}
              style={{
                marginTop: '16px',
                padding: '8px 16px',
                backgroundColor: '#f97316',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer'
              }}
            >
              Browse All Products
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;