import axios from 'axios';

const BASE_URL = 'https://fakestoreapi.com';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

const transformProduct = (product) => ({
  id: product.id,
  name: product.title,
  description: product.description,
  price: parseFloat(product.price),
  currency: 'USD',
  category: product.category,
  brand: 'Brand Name', 
  sku: `SKU-${product.id.toString().padStart(3, '0')}`,
  inStock: true, 
  stockQuantity: Math.floor(Math.random() * 50) + 10, 
  rating: parseFloat(product.rating.rate),
  reviewCount: product.rating.count,
  images: [product.image, product.image, product.image], // FakeStore only has 1 image, so we'll duplicate
  tags: product.category.split(' '),
  features: generateFeatures(product.category),
  specifications: generateSpecifications(product.category),
  // Add size/color options for clothing
  ...(product.category === "men's clothing" || product.category === "women's clothing" ? {
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['black', 'white', 'navy', 'gray', 'beige']
  } : {})
});

// Generate realistic features based on category
const generateFeatures = (category) => {
  const featureMap = {
    "electronics": [
      "Latest technology",
      "Energy efficient",
      "User-friendly interface",
      "Durable construction",
      "Warranty included",
      "Easy setup"
    ],
    "jewelery": [
      "Premium materials",
      "Handcrafted design",
      "Tarnish resistant",
      "Gift box included",
      "Hypoallergenic",
      "Lifetime warranty"
    ],
    "men's clothing": [
      "100% Cotton blend",
      "Machine washable",
      "Comfortable fit",
      "Pre-shrunk fabric",
      "Breathable material",
      "Tagless design"
    ],
    "women's clothing": [
      "Premium fabric blend",
      "Machine washable",
      "Comfortable fit",
      "Wrinkle resistant",
      "Breathable material",
      "Easy care"
    ]
  };
  
  return featureMap[category] || [
    "High quality materials",
    "Durable construction",
    "Easy to use",
    "Great value",
    "Customer favorite",
    "Satisfaction guaranteed"
  ];
};

// Generate realistic specifications based on category
const generateSpecifications = (category) => {
  const specMap = {
    "electronics": {
      "Power": "AC 100-240V",
      "Warranty": "2 years",
      "Dimensions": "10 x 8 x 3 inches",
      "Weight": "2.5 lbs",
      "Material": "Plastic/Metal",
      "Connectivity": "USB/Wireless"
    },
    "jewelery": {
      "Material": "Sterling Silver",
      "Finish": "Polished",
      "Stone": "Natural",
      "Chain Length": "18 inches",
      "Clasp": "Lobster claw",
      "Care": "Clean with soft cloth"
    },
    "men's clothing": {
      "Material": "100% Cotton",
      "Fit": "Regular",
      "Care": "Machine wash cold",
      "Origin": "Imported",
      "Weight": "180 GSM",
      "Style": "Casual"
    },
    "women's clothing": {
      "Material": "Cotton blend",
      "Fit": "Regular",
      "Care": "Machine wash cold",
      "Origin": "Imported",
      "Weight": "160 GSM",
      "Style": "Fashion"
    }
  };
  
  return specMap[category] || {
    "Material": "High quality",
    "Warranty": "1 year",
    "Origin": "Imported",
    "Care": "Follow care instructions",
    "Quality": "Premium",
    "Certification": "Quality tested"
  };
};

export const apiService = {
  getProducts: async (limit = 20) => {
    try {
      const response = await api.get(`/products${limit ? `?limit=${limit}` : ''}`);
      return response.data.map(transformProduct);
    } catch (error) {
      console.error('Error fetching products:', error);
      throw new Error('Failed to fetch products');
    }
  },

  getProduct: async (id) => {
    try {
      const response = await api.get(`/products/${id}`);
      return transformProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
      throw new Error('Failed to fetch product');
    }
  },

  getCategories: async () => {
    try {
      const response = await api.get('/products/categories');
      return response.data.map(category => 
        category.charAt(0).toUpperCase() + category.slice(1)
      );
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw new Error('Failed to fetch categories');
    }
  },

  getProductsByCategory: async (category) => {
    try {
      const response = await api.get(`/products/category/${category.toLowerCase()}`);
      return response.data.map(transformProduct);
    } catch (error) {
      console.error('Error fetching products by category:', error);
      throw new Error('Failed to fetch products by category');
    }
  },

  searchProducts: async (searchTerm, limit = 20) => {
    try {
      const products = await apiService.getProducts(limit);
      if (!searchTerm) return products;
      
      const lowercaseSearch = searchTerm.toLowerCase();
      return products.filter(product => 
        product.name.toLowerCase().includes(lowercaseSearch) ||
        product.description.toLowerCase().includes(lowercaseSearch) ||
        product.category.toLowerCase().includes(lowercaseSearch) ||
        product.tags.some(tag => tag.toLowerCase().includes(lowercaseSearch))
      );
    } catch (error) {
      console.error('Error searching products:', error);
      throw new Error('Failed to search products');
    }
  }
};