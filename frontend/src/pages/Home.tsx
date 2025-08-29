import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Filter, Search, Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import { apiService } from '../services/api';
import useCartStore from '../store/cartStore';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  
  const { favorites } = useCartStore();

  const {
    data: products = [],
    isLoading: isLoadingProducts,
    error: productsError,
    refetch: refetchProducts,
  } = useQuery({
    queryKey: ['products'],
    queryFn: () => apiService.getProducts(20),
    staleTime: 5 * 60 * 1000, 
  });

  const {
    data: categories = [],
    isLoading: isLoadingCategories,
  } = useQuery({
    queryKey: ['categories'],
    queryFn: apiService.getCategories,
    staleTime: 10 * 60 * 1000, 
  });

  const filteredProducts = useMemo(() => {
    let filtered = products;
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => 
        product.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchTerm) {
      const lowercaseSearch = searchTerm.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(lowercaseSearch) ||
        product.description.toLowerCase().includes(lowercaseSearch) ||
        product.category.toLowerCase().includes(lowercaseSearch) ||
        product.tags.some(tag => tag.toLowerCase().includes(lowercaseSearch))
      );
    }

    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return filtered;
  }, [products, selectedCategory, searchTerm, sortBy]);

  if (isLoadingProducts) {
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
          <p style={{ fontSize: '16px', color: '#6b7280' }}>Loading products...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (productsError) {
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
            Failed to Load Products
          </h2>
          <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '16px', textAlign: 'center' }}>
            We're having trouble loading the products. Please try again.
          </p>
          <button
            onClick={() => refetchProducts()}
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
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#fafafa', paddingTop: '64px' }}>
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #f97316 0%, #ea580c 50%, #c2410c 100%)',
        padding: '40px 0',
        color: 'white'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 16px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '12px', margin: '0 0 12px 0' }}>
            Welcome to <span style={{ color: '#fed7aa' }}>Shoply</span>
          </h1>
          <p style={{ fontSize: '16px', marginBottom: '20px', opacity: '0.9', margin: '0 0 20px 0' }}>
            Discover amazing products at incredible prices
          </p>
          <div style={{ maxWidth: '400px', margin: '0 auto', position: 'relative' }}>
            <div style={{ position: 'relative' }}>
              <Search 
                style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} 
                size={16} 
              />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  paddingLeft: '40px',
                  paddingRight: '16px',
                  paddingTop: '10px',
                  paddingBottom: '10px',
                  borderRadius: '8px',
                  border: 'none',
                  outline: 'none',
                  fontSize: '14px'
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 16px' }}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#111827', marginBottom: '8px', margin: '0 0 8px 0' }}>
            Shop by Category
          </h2>
        </div>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', marginBottom: '20px' }}>
          <button
            onClick={() => setSelectedCategory('All')}
            style={{
              padding: '6px 12px',
              borderRadius: '16px',
              border: selectedCategory === 'All' ? 'none' : '1px solid #e5e7eb',
              backgroundColor: selectedCategory === 'All' ? '#f97316' : 'white',
              color: selectedCategory === 'All' ? 'white' : '#374151',
              fontSize: '12px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            All ({products.length})
          </button>
          {categories.map((category) => {
            const count = products.filter(p => p.category.toLowerCase() === category.toLowerCase()).length;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '16px',
                  border: selectedCategory === category ? 'none' : '1px solid #e5e7eb',
                  backgroundColor: selectedCategory === category ? '#f97316' : 'white',
                  color: selectedCategory === category ? 'white' : '#374151',
                  fontSize: '12px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters and Sort */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 16px', marginBottom: '20px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px 16px',
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={16} color="#6b7280" />
            <span style={{ fontWeight: '500', color: '#111827', fontSize: '14px' }}>
              {filteredProducts.length} products
            </span>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: '500', color: '#374151' }}>Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: '4px 8px',
                borderRadius: '6px',
                border: '1px solid #e5e7eb',
                fontSize: '12px',
                outline: 'none'
              }}
            >
              <option value="featured">Featured</option>
              <option value="name">Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 16px 40px 16px' }}>
        {filteredProducts.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '16px'
          }}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <Search size={32} color="#9ca3af" style={{ margin: '0 auto 16px auto', display: 'block' }} />
            <h3 style={{ fontSize: '16px', fontWeight: '500', color: '#111827', marginBottom: '8px', margin: '0 0 8px 0' }}>
              No products found
            </h3>
            <p style={{ color: '#6b7280', fontSize: '14px', margin: '0' }}>
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>

      {/* Stats Section */}
      <div style={{ backgroundColor: '#1f2937', color: 'white', padding: '30px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 16px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: '20px',
            textAlign: 'center'
          }}>
            <div>
              <div style={{ fontSize: '20px', fontWeight: '700', color: '#f97316', marginBottom: '4px' }}>
                {products.length}+
              </div>
              <div style={{ color: '#d1d5db', fontSize: '12px' }}>Products</div>
            </div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: '700', color: '#f97316', marginBottom: '4px' }}>
                {categories.length}
              </div>
              <div style={{ color: '#d1d5db', fontSize: '12px' }}>Categories</div>
            </div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: '700', color: '#f97316', marginBottom: '4px' }}>
                {products.length > 0 ? (products.reduce((sum, p) => sum + p.rating, 0) / products.length).toFixed(1) : '0.0'}★
              </div>
              <div style={{ color: '#d1d5db', fontSize: '12px' }}>Avg Rating</div>
            </div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: '700', color: '#f97316', marginBottom: '4px' }}>
                {favorites.length}
              </div>
              <div style={{ color: '#d1d5db', fontSize: '12px' }}>Favorites</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;