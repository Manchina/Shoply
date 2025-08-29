import { Star, ShoppingCart, Heart, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useCartStore from '../store/cartStore';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart, toggleFavorite, favorites } = useCartStore();

  const handleProductClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (product.inStock) {
      addToCart(product, 1);
    }
  };

  const handleToggleFavorite = (e) => {
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  return (
    <div 
      style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        border: '1px solid #e5e7eb',
        overflow: 'hidden',
        transition: 'all 0.2s',
        cursor: 'pointer'
      }}
      onClick={handleProductClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
      }}
    >
      {/* Image Container */}
      <div style={{ position: 'relative', paddingBottom: '60%', backgroundColor: '#f3f4f6', overflow: 'hidden' }}>
        <img
          src={product.images[0]}
          alt={product.name}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=400';
          }}
        />
        
        {!product.inStock && (
          <div style={{
            position: 'absolute',
            top: '8px',
            left: '8px',
            backgroundColor: '#ef4444',
            color: 'white',
            padding: '2px 8px',
            borderRadius: '12px',
            fontSize: '10px',
            fontWeight: '500'
          }}>
            Out of Stock
          </div>
        )}
        
        <div style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px'
        }}>
          <button
            onClick={handleToggleFavorite}
            style={{
              padding: '6px',
              borderRadius: '50%',
              border: 'none',
              backgroundColor: favorites.includes(product.id) ? '#f97316' : 'rgba(255,255,255,0.9)',
              color: favorites.includes(product.id) ? 'white' : '#374151',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            <Heart size={12} fill={favorites.includes(product.id) ? 'currentColor' : 'none'} />
          </button>
          <button 
            onClick={handleQuickView}
            style={{
              padding: '6px',
              borderRadius: '50%',
              border: 'none',
              backgroundColor: 'rgba(255,255,255,0.9)',
              color: '#374151',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            <Eye size={12} />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div style={{ padding: '12px' }}>
        <div style={{ marginBottom: '6px' }}>
          <span style={{
            fontSize: '10px',
            color: '#f97316',
            fontWeight: '500',
            backgroundColor: '#fed7aa',
            padding: '2px 6px',
            borderRadius: '8px'
          }}>
            {product.category}
          </span>
        </div>
        
        <h3 style={{
          fontWeight: '600',
          color: '#111827',
          marginBottom: '6px',
          fontSize: '14px',
          lineHeight: '1.3',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {product.name}
        </h3>
        
        <p style={{
          fontSize: '12px',
          color: '#6b7280',
          marginBottom: '8px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          lineHeight: '1.4'
        }}>
          {product.description}
        </p>
        
        {/* Rating */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={10}
                fill={i < Math.floor(product.rating) ? '#f97316' : 'none'}
                color={i < Math.floor(product.rating) ? '#f97316' : '#d1d5db'}
              />
            ))}
          </div>
          <span style={{ fontSize: '11px', color: '#6b7280' }}>
            {product.rating} ({product.reviewCount})
          </span>
        </div>
        
        {/* Price and Add to Cart */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: '16px', fontWeight: '700', color: '#111827' }}>
            ${product.price.toFixed(2)}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            style={{
              padding: '4px 8px',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: product.inStock ? '#f97316' : '#d1d5db',
              color: 'white',
              fontSize: '11px',
              fontWeight: '500',
              cursor: product.inStock ? 'pointer' : 'not-allowed',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              if (product.inStock) {
                e.currentTarget.style.backgroundColor = '#ea580c';
              }
            }}
            onMouseLeave={(e) => {
              if (product.inStock) {
                e.currentTarget.style.backgroundColor = '#f97316';
              }
            }}
          >
            <ShoppingCart size={10} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;