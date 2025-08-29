import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { 
  Star, 
  ShoppingCart, 
  Heart, 
  ArrowLeft, 
  Minus, 
  Plus, 
  Share2, 
  Shield, 
  Truck, 
  RotateCcw,
  Check,
  AlertCircle,
  Loader2,
  RefreshCw
} from 'lucide-react';
import { apiService } from '../services/api';
import  useCartStore  from '../store/cartStore';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [activeTab, setActiveTab] = useState('description');

  const { addToCart, toggleFavorite, favorites } = useCartStore();

  // Fetch product with React Query
  const {
    data: product,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['product', id],
    queryFn: () => apiService.getProduct(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  useEffect(() => {
    if (product?.sizes) {
      setSelectedSize(product.sizes[0]);
    }
    if (product?.colors) {
      setSelectedColor(product.colors[0]);
    }
  }, [product]);

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stockQuantity) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    if (product && product.inStock) {
      addToCart(product, quantity, selectedSize, selectedColor);
    }
  };

  const TabButton = ({ id, label, active, onClick }) => (
    <button
      onClick={() => onClick(id)}
      style={{
        padding: '8px 16px',
        border: 'none',
        backgroundColor: 'transparent',
        color: active ? '#f97316' : '#6b7280',
        fontSize: '14px',
        fontWeight: '500',
        cursor: 'pointer',
        borderBottom: active ? '2px solid #f97316' : '2px solid transparent',
        transition: 'all 0.2s'
      }}
    >
      {label}
    </button>
  );

  // Loading state
  if (isLoading) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#fafafa', paddingTop: '64px' }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px'
        }}>
          <Loader2 size={48} color="#f97316" style={{ animation: 'spin 1s linear infinite', marginBottom: '16px' }} />
          <p style={{ fontSize: '16px', color: '#6b7280' }}>Loading product details...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#fafafa', paddingTop: '64px' }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px',
          padding: '20px'
        }}>
          <AlertCircle size={48} color="#ef4444" style={{ marginBottom: '16px' }} />
          <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
            Product Not Found
          </h2>
          <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '16px', textAlign: 'center' }}>
            We couldn't load the product details. It may not exist or there was an error.
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => navigate('/')}
              style={{
                padding: '8px 16px',
                backgroundColor: '#6b7280',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer'
              }}
            >
              Back to Home
            </button>
            <button
              onClick={() => refetch()}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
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
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  const isFavorite = favorites.includes(product.id);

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
            Back to Products
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'start' }}>
          
          {/* Product Images */}
          <div style={{ position: 'sticky', top: '20px' }}>
            {/* Main Image */}
            <div style={{
              position: 'relative',
              backgroundColor: '#f9fafb',
              borderRadius: '12px',
              overflow: 'hidden',
              marginBottom: '16px',
              aspectRatio: '1/1'
            }}>
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=800';
                }}
              />
              
              {!product.inStock && (
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  backgroundColor: '#ef4444',
                  color: 'white',
                  padding: '4px 12px',
                  borderRadius: '16px',
                  fontSize: '12px',
                  fontWeight: '500'
                }}>
                  Out of Stock
                </div>
              )}
              
              <button
                onClick={() => toggleFavorite(product.id)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  padding: '8px',
                  borderRadius: '50%',
                  border: 'none',
                  backgroundColor: isFavorite ? '#f97316' : 'rgba(255,255,255,0.9)',
                  color: isFavorite ? 'white' : '#374151',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
              </button>
            </div>
            
            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div style={{ display: 'flex', gap: '12px', overflowX: 'auto' }}>
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    style={{
                      minWidth: '80px',
                      height: '80px',
                      borderRadius: '8px',
                      border: selectedImage === index ? '2px solid #f97316' : '2px solid transparent',
                      overflow: 'hidden',
                      backgroundColor: '#f9fafb',
                      cursor: 'pointer',
                      padding: '0'
                    }}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=400';
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            {/* Category and Brand */}
            <div style={{ marginBottom: '16px' }}>
              <span style={{
                fontSize: '12px',
                color: '#f97316',
                fontWeight: '500',
                backgroundColor: '#fed7aa',
                padding: '4px 8px',
                borderRadius: '12px',
                marginRight: '8px'
              }}>
                {product.category}
              </span>
              <span style={{ fontSize: '14px', color: '#6b7280' }}>
                by {product.brand}
              </span>
            </div>

            {/* Product Name */}
            <h1 style={{
              fontSize: '28px',
              fontWeight: '700',
              color: '#111827',
              marginBottom: '16px',
              lineHeight: '1.2'
            }}>
              {product.name}
            </h1>

            {/* Rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < Math.floor(product.rating) ? '#f97316' : 'none'}
                    color={i < Math.floor(product.rating) ? '#f97316' : '#d1d5db'}
                  />
                ))}
                <span style={{ fontSize: '14px', fontWeight: '500', marginLeft: '4px' }}>
                  {product.rating}
                </span>
              </div>
              <span style={{ fontSize: '14px', color: '#6b7280' }}>
                ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div style={{ marginBottom: '24px' }}>
              <span style={{
                fontSize: '32px',
                fontWeight: '700',
                color: '#111827'
              }}>
                ${product.price.toFixed(2)}
              </span>
              <span style={{ fontSize: '14px', color: '#6b7280', marginLeft: '8px' }}>
                SKU: {product.sku}
              </span>
            </div>

            {/* Stock Status */}
            <div style={{ marginBottom: '24px' }}>
              {product.inStock ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Check size={16} color="#22c55e" />
                  <span style={{ color: '#22c55e', fontSize: '14px', fontWeight: '500' }}>
                    In Stock ({product.stockQuantity} available)
                  </span>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <AlertCircle size={16} color="#ef4444" />
                  <span style={{ color: '#ef4444', fontSize: '14px', fontWeight: '500' }}>
                    Out of Stock
                  </span>
                </div>
              )}
            </div>

            {/* Size Selection */}
            {product.sizes && (
              <div style={{ marginBottom: '20px' }}>
                <label style={{ 
                  display: 'block', 
                  fontSize: '14px', 
                  fontWeight: '500', 
                  color: '#374151', 
                  marginBottom: '8px' 
                }}>
                  Size:
                </label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      style={{
                        padding: '8px 16px',
                        border: selectedSize === size ? '2px solid #f97316' : '1px solid #e5e7eb',
                        borderRadius: '6px',
                        backgroundColor: selectedSize === size ? '#fed7aa' : 'white',
                        color: selectedSize === size ? '#c2410c' : '#374151',
                        fontSize: '14px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color Selection */}
            {product.colors && (
              <div style={{ marginBottom: '24px' }}>
                <label style={{ 
                  display: 'block', 
                  fontSize: '14px', 
                  fontWeight: '500', 
                  color: '#374151', 
                  marginBottom: '8px' 
                }}>
                  Color:
                </label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      style={{
                        padding: '8px 16px',
                        border: selectedColor === color ? '2px solid #f97316' : '1px solid #e5e7eb',
                        borderRadius: '6px',
                        backgroundColor: selectedColor === color ? '#fed7aa' : 'white',
                        color: selectedColor === color ? '#c2410c' : '#374151',
                        fontSize: '14px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        textTransform: 'capitalize'
                      }}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity and Add to Cart */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '16px', 
              marginBottom: '32px',
              flexWrap: 'wrap'
            }}>
              {/* Quantity Selector */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0' }}>
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  style={{
                    padding: '8px',
                    border: '1px solid #e5e7eb',
                    borderRight: 'none',
                    borderRadius: '6px 0 0 6px',
                    backgroundColor: 'white',
                    color: '#374151',
                    cursor: quantity > 1 ? 'pointer' : 'not-allowed',
                    opacity: quantity > 1 ? 1 : 0.5
                  }}
                >
                  <Minus size={16} />
                </button>
                <span style={{
                  padding: '8px 16px',
                  border: '1px solid #e5e7eb',
                  backgroundColor: 'white',
                  fontSize: '14px',
                  fontWeight: '500',
                  minWidth: '60px',
                  textAlign: 'center'
                }}>
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= product.stockQuantity}
                  style={{
                    padding: '8px',
                    border: '1px solid #e5e7eb',
                    borderLeft: 'none',
                    borderRadius: '0 6px 6px 0',
                    backgroundColor: 'white',
                    color: '#374151',
                    cursor: quantity < product.stockQuantity ? 'pointer' : 'not-allowed',
                    opacity: quantity < product.stockQuantity ? 1 : 0.5
                  }}
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 24px',
                  backgroundColor: product.inStock ? '#f97316' : '#d1d5db',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: product.inStock ? 'pointer' : 'not-allowed',
                  transition: 'all 0.2s',
                  flex: 1,
                  justifyContent: 'center'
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
                <ShoppingCart size={20} />
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>

              {/* Share Button */}
              <button
                style={{
                  padding: '12px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  backgroundColor: 'white',
                  color: '#374151',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
              >
                <Share2 size={20} />
              </button>
            </div>

            {/* Features */}
            <div style={{
              backgroundColor: '#f9fafb',
              padding: '20px',
              borderRadius: '8px',
              marginBottom: '24px'
            }}>
              <h3 style={{ 
                fontSize: '16px', 
                fontWeight: '600', 
                color: '#111827', 
                marginBottom: '12px' 
              }}>
                Key Features
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {product.features?.map((feature, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Check size={14} color="#22c55e" />
                    <span style={{ fontSize: '14px', color: '#374151' }}>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust Badges */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '16px',
              padding: '20px 0',
              borderTop: '1px solid #e5e7eb'
            }}>
              <div style={{ textAlign: 'center' }}>
                <Shield size={24} color="#22c55e" style={{ marginBottom: '8px' }} />
                <div style={{ fontSize: '12px', fontWeight: '500', color: '#111827', marginBottom: '2px' }}>
                  Secure Payment
                </div>
                <div style={{ fontSize: '10px', color: '#6b7280' }}>
                  SSL Protected
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Truck size={24} color="#3b82f6" style={{ marginBottom: '8px' }} />
                <div style={{ fontSize: '12px', fontWeight: '500', color: '#111827', marginBottom: '2px' }}>
                  Free Shipping
                </div>
                <div style={{ fontSize: '10px', color: '#6b7280' }}>
                  Orders over $50
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <RotateCcw size={24} color="#f97316" style={{ marginBottom: '8px' }} />
                <div style={{ fontSize: '12px', fontWeight: '500', color: '#111827', marginBottom: '2px' }}>
                  Easy Returns
                </div>
                <div style={{ fontSize: '10px', color: '#6b7280' }}>
                  30-day policy
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div style={{ marginTop: '48px' }}>
          {/* Tab Navigation */}
          <div style={{
            display: 'flex',
            borderBottom: '1px solid #e5e7eb',
            marginBottom: '24px'
          }}>
            <TabButton
              id="description"
              label="Description"
              active={activeTab === 'description'}
              onClick={setActiveTab}
            />
            <TabButton
              id="specifications"
              label="Specifications"
              active={activeTab === 'specifications'}
              onClick={setActiveTab}
            />
            <TabButton
              id="reviews"
              label={`Reviews (${product.reviewCount})`}
              active={activeTab === 'reviews'}
              onClick={setActiveTab}
            />
          </div>

          {/* Tab Content */}
          <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '8px' }}>
            {activeTab === 'description' && (
              <div>
                <h3 style={{ 
                  fontSize: '18px', 
                  fontWeight: '600', 
                  color: '#111827', 
                  marginBottom: '16px' 
                }}>
                  Product Description
                </h3>
                <p style={{ 
                  fontSize: '16px', 
                  lineHeight: '1.6', 
                  color: '#374151', 
                  marginBottom: '20px' 
                }}>
                  {product.description}
                </p>
                
                {product.features && (
                  <>
                    <h4 style={{ 
                      fontSize: '16px', 
                      fontWeight: '600', 
                      color: '#111827', 
                      marginBottom: '12px' 
                    }}>
                      Features & Benefits
                    </h4>
                    <ul style={{ 
                      listStyle: 'none', 
                      padding: '0', 
                      display: 'grid', 
                      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                      gap: '8px' 
                    }}>
                      {product.features.map((feature, index) => (
                        <li key={index} style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '8px',
                          padding: '8px',
                          backgroundColor: '#f9fafb',
                          borderRadius: '6px'
                        }}>
                          <Check size={16} color="#22c55e" />
                          <span style={{ fontSize: '14px', color: '#374151' }}>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            )}

            {activeTab === 'specifications' && (
              <div>
                <h3 style={{ 
                  fontSize: '18px', 
                  fontWeight: '600', 
                  color: '#111827', 
                  marginBottom: '16px' 
                }}>
                  Technical Specifications
                </h3>
                {product.specifications && (
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                    gap: '12px' 
                  }}>
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '12px',
                        backgroundColor: '#f9fafb',
                        borderRadius: '6px'
                      }}>
                        <span style={{ fontSize: '14px', fontWeight: '500', color: '#374151' }}>
                          {key}:
                        </span>
                        <span style={{ fontSize: '14px', color: '#6b7280' }}>
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <h3 style={{ 
                  fontSize: '18px', 
                  fontWeight: '600', 
                  color: '#111827', 
                  marginBottom: '16px' 
                }}>
                  Customer Reviews
                </h3>
                
                {/* Rating Summary */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '24px',
                  padding: '20px',
                  backgroundColor: '#f9fafb',
                  borderRadius: '8px',
                  marginBottom: '24px'
                }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '32px', fontWeight: '700', color: '#111827', marginBottom: '4px' }}>
                      {product.rating}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4px' }}>
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          fill={i < Math.floor(product.rating) ? '#f97316' : 'none'}
                          color={i < Math.floor(product.rating) ? '#f97316' : '#d1d5db'}
                        />
                      ))}
                    </div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>
                      {product.reviewCount} reviews
                    </div>
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    {[5, 4, 3, 2, 1].map(stars => (
                      <div key={stars} style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '8px', 
                        marginBottom: '4px' 
                      }}>
                        <span style={{ fontSize: '12px', minWidth: '12px' }}>{stars}★</span>
                        <div style={{
                          flex: 1,
                          height: '6px',
                          backgroundColor: '#e5e7eb',
                          borderRadius: '3px',
                          overflow: 'hidden'
                        }}>
                          <div style={{
                            height: '100%',
                            backgroundColor: '#f97316',
                            width: `${Math.random() * 80 + 20}%`,
                            borderRadius: '3px'
                          }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sample Reviews */}
                <div style={{ display: 'grid', gap: '16px' }}>
                  {[
                    {
                      name: "Sarah Johnson",
                      rating: 5,
                      date: "2 weeks ago",
                      review: "Absolutely love this product! The quality exceeded my expectations and it arrived quickly. Highly recommend!"
                    },
                    {
                      name: "Mike Chen",
                      rating: 4,
                      date: "1 month ago",
                      review: "Great value for money. Works as described and the customer service was helpful when I had questions."
                    },
                    {
                      name: "Emily Davis",
                      rating: 5,
                      date: "1 month ago",
                      review: "Perfect! This is exactly what I was looking for. The build quality is excellent and it's very user-friendly."
                    }
                  ].map((review, index) => (
                    <div key={index} style={{
                      padding: '16px',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px'
                    }}>
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center', 
                        marginBottom: '8px' 
                      }}>
                        <div style={{ fontWeight: '500', fontSize: '14px', color: '#111827' }}>
                          {review.name}
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {review.date}
                        </div>
                      </div>
                      <div style={{ display: 'flex', marginBottom: '8px' }}>
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            fill={i < review.rating ? '#f97316' : 'none'}
                            color={i < review.rating ? '#f97316' : '#d1d5db'}
                          />
                        ))}
                      </div>
                      <p style={{ 
                        fontSize: '14px', 
                        lineHeight: '1.5', 
                        color: '#374151', 
                        margin: '0' 
                      }}>
                        {review.review}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;