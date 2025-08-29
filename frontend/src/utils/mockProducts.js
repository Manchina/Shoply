const mockProducts = {
  "products": [
    {
      "id": 1,
      "name": "Wireless Bluetooth Headphones",
      "description": "Premium noise-canceling wireless headphones with 30-hour battery life and superior sound quality.",
      "price": 199.99,
      "currency": "USD",
      "category": "Electronics",
      "brand": "AudioTech",
      "sku": "AT-WH-001",
      "inStock": true,
      "stockQuantity": 45,
      "rating": 4.5,
      "reviewCount": 287,
      "images": [
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
        "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800",
        "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800"
      ],
      "tags": ["wireless", "bluetooth", "noise-canceling", "premium"]
    },
    {
      "id": 2,
      "name": "Smart Fitness Tracker",
      "description": "Advanced fitness tracker with heart rate monitoring, GPS, and 7-day battery life.",
      "price": 149.99,
      "currency": "USD",
      "category": "Wearables",
      "brand": "FitPro",
      "sku": "FP-ST-002",
      "inStock": true,
      "stockQuantity": 23,
      "rating": 4.3,
      "reviewCount": 156,
      "images": [
        "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800",
        "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=800"
      ],
      "tags": ["fitness", "smartwatch", "health", "GPS"]
    },
    {
      "id": 3,
      "name": "Organic Cotton T-Shirt",
      "description": "Soft, breathable organic cotton t-shirt available in multiple colors. Perfect for everyday wear.",
      "price": 24.99,
      "currency": "USD",
      "category": "Clothing",
      "brand": "EcoWear",
      "sku": "EW-TS-003",
      "inStock": true,
      "stockQuantity": 89,
      "rating": 4.7,
      "reviewCount": 423,
      "images": [
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
        "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800",
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800"
      ],
      "tags": ["organic", "cotton", "sustainable", "casual"],
      "sizes": ["XS", "S", "M", "L", "XL", "XXL"],
      "colors": ["white", "black", "navy", "gray", "olive"]
    },
    {
      "id": 4,
      "name": "Stainless Steel Water Bottle",
      "description": "Insulated stainless steel water bottle that keeps drinks cold for 24 hours or hot for 12 hours.",
      "price": 34.99,
      "currency": "USD",
      "category": "Home & Kitchen",
      "brand": "HydroMax",
      "sku": "HM-WB-004",
      "inStock": true,
      "stockQuantity": 67,
      "rating": 4.6,
      "reviewCount": 234,
      "images": [
        "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800",
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800"
      ],
      "tags": ["insulated", "stainless steel", "eco-friendly", "travel"],
      "capacity": "750ml"
    },
    {
      "id": 5,
      "name": "Gaming Mechanical Keyboard",
      "description": "RGB backlit mechanical keyboard with customizable switches and programmable keys.",
      "price": 129.99,
      "currency": "USD",
      "category": "Electronics",
      "brand": "GameForce",
      "sku": "GF-KB-005",
      "inStock": true,
      "stockQuantity": 31,
      "rating": 4.4,
      "reviewCount": 189,
      "images": [
        "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=800",
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800"
      ],
      "tags": ["gaming", "mechanical", "RGB", "programmable"]
    },
    {
      "id": 6,
      "name": "Succulent Plant Collection",
      "description": "Set of 6 different succulent plants in decorative ceramic pots. Perfect for home or office.",
      "price": 49.99,
      "currency": "USD",
      "category": "Home & Garden",
      "brand": "GreenThumb",
      "sku": "GT-SP-006",
      "inStock": true,
      "stockQuantity": 18,
      "rating": 4.8,
      "reviewCount": 342,
      "images": [
        "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=800",
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800",
        "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800"
      ],
      "tags": ["plants", "succulents", "home decor", "low maintenance"]
    },
    {
      "id": 7,
      "name": "Professional Chef Knife",
      "description": "High-carbon steel chef knife with ergonomic handle. Essential tool for any kitchen.",
      "price": 89.99,
      "currency": "USD",
      "category": "Home & Kitchen",
      "brand": "ChefPro",
      "sku": "CP-CK-007",
      "inStock": false,
      "stockQuantity": 0,
      "rating": 4.9,
      "reviewCount": 512,
      "images": [
        "https://images.unsplash.com/photo-1594736797933-d0d39d8d0fab?w=800",
        "https://images.unsplash.com/photo-1544025162-d76694265947?w=800"
      ],
      "tags": ["kitchen", "chef knife", "professional", "high-carbon steel"],
      "bladeLength": "8 inches"
    },
    {
      "id": 8,
      "name": "Yoga Mat Premium",
      "description": "Non-slip yoga mat made from natural rubber with alignment guides and carrying strap.",
      "price": 69.99,
      "currency": "USD",
      "category": "Sports & Fitness",
      "brand": "ZenFlow",
      "sku": "ZF-YM-008",
      "inStock": true,
      "stockQuantity": 42,
      "rating": 4.6,
      "reviewCount": 298,
      "images": [
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800",
        "https://images.unsplash.com/photo-1506629905607-f8f8d9b4be79?w=800"
      ],
      "tags": ["yoga", "non-slip", "natural rubber", "fitness"],
      "dimensions": "72\" x 24\" x 6mm"
    },
    {
      "id": 9,
      "name": "Vintage Style Sunglasses",
      "description": "Classic aviator sunglasses with UV400 protection and polarized lenses.",
      "price": 59.99,
      "currency": "USD",
      "category": "Accessories",
      "brand": "RetroShade",
      "sku": "RS-SG-009",
      "inStock": true,
      "stockQuantity": 76,
      "rating": 4.2,
      "reviewCount": 167,
      "images": [
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800",
        "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800"
      ],
      "tags": ["sunglasses", "vintage", "UV protection", "polarized"]
    },
    {
      "id": 10,
      "name": "Artisanal Coffee Beans",
      "description": "Premium single-origin coffee beans, medium roast. Ethically sourced from Colombian highlands.",
      "price": 18.99,
      "currency": "USD",
      "category": "Food & Beverages",
      "brand": "BrewMaster",
      "sku": "BM-CB-010",
      "inStock": true,
      "stockQuantity": 94,
      "rating": 4.7,
      "reviewCount": 381,
      "images": [
        "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800",
        "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800"
      ],
      "tags": ["coffee", "single-origin", "Colombian", "medium roast", "ethical"],
      "weight": "12 oz",
      "roastDate": "2024-08-15"
    },
    {
      "id": 11,
      "name": "Wireless Charging Pad",
      "description": "Fast wireless charging pad compatible with all Qi-enabled devices. LED indicator included.",
      "price": 29.99,
      "currency": "USD",
      "category": "Electronics",
      "brand": "PowerZone",
      "sku": "PZ-WC-011",
      "inStock": true,
      "stockQuantity": 58,
      "rating": 4.1,
      "reviewCount": 143,
      "images": [
        "https://images.unsplash.com/photo-1609592806103-8f9182ccedc6?w=800",
        "https://images.unsplash.com/photo-1623488313279-e3e55d91b7eb?w=800"
      ],
      "tags": ["wireless charging", "Qi-compatible", "LED indicator", "fast charging"]
    },
    {
      "id": 12,
      "name": "Handcrafted Ceramic Mug",
      "description": "Beautiful handmade ceramic mug with unique glaze pattern. Microwave and dishwasher safe.",
      "price": 16.99,
      "currency": "USD",
      "category": "Home & Kitchen",
      "brand": "ArtisanWare",
      "sku": "AW-CM-012",
      "inStock": true,
      "stockQuantity": 35,
      "rating": 4.8,
      "reviewCount": 92,
      "images": [
        "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800",
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800"
      ],
      "tags": ["handcrafted", "ceramic", "unique", "microwave safe"],
      "capacity": "12 oz"
    }
  ],
  "metadata": {
    "totalProducts": 12,
    "categories": [
      "Electronics",
      "Wearables", 
      "Clothing",
      "Home & Kitchen",
      "Home & Garden",
      "Sports & Fitness",
      "Accessories",
      "Food & Beverages"
    ],
    "priceRange": {
      "min": 16.99,
      "max": 199.99
    },
    "averageRating": 4.55,
    "lastUpdated": "2025-08-18"
  }
}