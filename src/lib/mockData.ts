import { Product, Message, ChatSession, User } from '../types';

export const mockUser: User = {
  _id: 'user_001',
  name: 'Alex Johnson',
  email: 'alex@email.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256',
  plan: 'pro',
  createdAt: '2026-01-01T00:00:00.000Z',
};

export const mockProducts: Product[] = [
  // 5 jackets/coats
  {
    _id: 'prod_001',
    name: 'Cozy Parka Pro — Women\'s Winter Jacket',
    description: 'Engineered for extreme cold, this parka features premium down insulation, waterproof technology, and a stylish faux-fur hood. Stay warm and comfortable on your winter adventures.',
    price: 89.99,
    originalPrice: 130.00,
    category: 'Winter Clothing',
    rating: 4.8,
    reviewCount: 234,
    imageUrl: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_001',
    colors: ['#3F4E3F', '#4A4A4A', '#E1D7C6', '#1E295D', '#5E1B33'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    inStock: true,
    tags: ['jacket', 'warm', 'parka', 'winter', 'coat', 'hood', 'earth tones']
  },
  {
    _id: 'prod_002',
    name: 'Earth Fleece Heavyweight Jacket',
    description: 'A thick, double-sided fleece jacket with water-resistant shoulder overlays, zippered hand pockets, and elastic cuffs. Perfect for chilly morning hikes or casual bonfire nights.',
    price: 104.00,
    originalPrice: 120.00,
    category: 'Winter Clothing',
    rating: 4.6,
    reviewCount: 128,
    imageUrl: 'https://images.unsplash.com/photo-1508440804116-47c30224dd74?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_002',
    colors: ['#8B7355', '#2E3B1E', '#3E342B'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
    tags: ['fleece', 'jacket', 'warm', 'hiking', 'sweater', 'earth tones']
  },
  {
    _id: 'prod_003',
    name: 'Warm Wool Blend Overcoat',
    description: 'An elegant longline coat constructed from premium Italian wool blend. Features a tailored lapel collar, double-breast front fastenings, and deep side welt pockets.',
    price: 97.50,
    originalPrice: 150.00,
    category: 'Winter Clothing',
    rating: 4.7,
    reviewCount: 92,
    imageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_003',
    colors: ['#A47864', '#1C1C1C', '#4F5F6F'],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    tags: ['wool', 'coat', 'jacket', 'elegant', 'warm', 'formal', 'earth tones']
  },
  {
    _id: 'prod_004',
    name: 'Summit Puff Jacket',
    description: 'An ultra-lightweight water-resistant puffer packable jacket filled with premium white goose down. Delivers unparalleled warm-to-weight ratio for winter sports.',
    price: 115.00,
    originalPrice: 160.00,
    category: 'Winter Clothing',
    rating: 4.9,
    reviewCount: 310,
    imageUrl: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_004',
    colors: ['#1C1C1C', '#C9A832', '#D34D3D'],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    tags: ['puffer', 'down', 'jacket', 'warm', 'sport', 'summit']
  },
  {
    _id: 'prod_005',
    name: 'Classic Harrington Windbreaker',
    description: 'Classic Harrington collar shape with tartan lining and storm-flap rear. Lightweight, showerproof cotton-blend fabric built for shoulder-season layering.',
    price: 65.00,
    originalPrice: 85.00,
    category: 'Winter Clothing',
    rating: 4.4,
    reviewCount: 56,
    imageUrl: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_005',
    colors: ['#2B2B28', '#101B2B', '#E6E49E'],
    sizes: ['M', 'L', 'XL'],
    inStock: false,
    tags: ['windbreaker', 'jacket', 'classic', 'harrington', 'lightweight']
  },

  // 5 electronics
  {
    _id: 'prod_006',
    name: 'AcousticBound Noise-Cancelling Headphones',
    description: 'Premium wireless headphones engineered with hybrid active noise cancellation, high-resolution audio drivers, and comfortable memory foam ear cushions.',
    price: 179.99,
    originalPrice: 249.99,
    category: 'Electronics',
    rating: 4.8,
    reviewCount: 450,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_006',
    colors: ['#111111', '#CCCCCC'],
    sizes: ['One Size'],
    inStock: true,
    tags: ['headphones', 'anc', 'audio', 'music', 'sound', 'wireless']
  },
  {
    _id: 'prod_007',
    name: 'TrueSync Wireless Earbuds Pro',
    description: 'Ultra-lightweight in-ear true wireless buds featuring touch controls, IPX7 sweatproofing, smart proximity sensing, and a compact golden-accented wireless charging case.',
    price: 79.99,
    originalPrice: 119.99,
    category: 'Electronics',
    rating: 4.5,
    reviewCount: 189,
    imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_007',
    colors: ['#0A0A0A', '#FFFFFF'],
    sizes: ['Standard'],
    inStock: true,
    tags: ['earbuds', 'wireless', 'bluetooth', 'audio', 'gym', 'music']
  },
  {
    _id: 'prod_008',
    name: 'OrbSound Mini Bluetooth Speaker',
    description: 'A pocket-sized powerhouse delivering stunning room-filling 360-degree audio with rich bass. Outfitted with rugged waterproof design and 12-hour rechargeable battery lifespan.',
    price: 45.00,
    originalPrice: 60.00,
    category: 'Electronics',
    rating: 4.6,
    reviewCount: 88,
    imageUrl: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_008',
    colors: ['#1A1A1A', '#C9A832', '#3D5E8C'],
    sizes: ['Portable'],
    inStock: true,
    tags: ['speaker', 'bluetooth', 'music', 'waterproof', 'mini']
  },
  {
    _id: 'prod_009',
    name: 'VoltStream 3-in-1 MagSafe Charger',
    description: 'An elegant glass-and-aluminum charging station that magnetically mounts and fast-charges your compatible smartphone, wristwatch, and wireless earbuds simultaneously.',
    price: 59.99,
    originalPrice: 79.99,
    category: 'Electronics',
    rating: 4.4,
    reviewCount: 135,
    imageUrl: 'https://images.unsplash.com/photo-1622445262465-2481c4574875?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_009',
    colors: ['#111111', '#FFFFFF'],
    sizes: ['Default'],
    inStock: true,
    tags: ['charger', 'wireless', 'iphone', 'accessories', 'stand', 'magsafe']
  },
  {
    _id: 'prod_010',
    name: 'KeyCraft Minimal Mech Keyboard',
    description: 'Compact 65% mechanical keyboard with factory-lubricated linear switches, solid anodized aluminum top frame, gorgeous gold backlighting, and hot-swap key sockets.',
    price: 129.99,
    originalPrice: 149.99,
    category: 'Electronics',
    rating: 4.9,
    reviewCount: 74,
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_010',
    colors: ['#2A2A2A', '#DCD0C0'],
    sizes: ['US-Layout'],
    inStock: true,
    tags: ['keyboard', 'mechanical', 'rgb', 'keys', 'typing', 'developer']
  },

  // 5 home items
  {
    _id: 'prod_011',
    name: 'Sherpa Warmth Teddy Blanket',
    description: 'Double-layered plush throw blanket. Features ultra-soft textured faux teddy fleece on one side and a buttery short-shag micro-mink velvet backing on the other.',
    price: 34.99,
    originalPrice: 49.99,
    category: 'Home & Living',
    rating: 4.8,
    reviewCount: 320,
    imageUrl: 'https://images.unsplash.com/photo-1543294001-f7cbfe92237e?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_011',
    colors: ['#D7BE9B', '#4D3B31', '#F4EFEB'],
    sizes: ['50x60in', '60x80in'],
    inStock: true,
    tags: ['blanket', 'warm', 'cozy', 'bedroom', 'fleece', 'sherpa']
  },
  {
    _id: 'prod_012',
    name: 'PureCervical Ergonomic Contour Pillow',
    description: 'Slow-rebound high-density memory foam pillow engineered to therapeutic contour standards for proper neck spinal alignment and profound sleep ventilation.',
    price: 49.99,
    originalPrice: 69.99,
    category: 'Home & Living',
    rating: 4.6,
    reviewCount: 165,
    imageUrl: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_012',
    colors: ['#FFFFFF'],
    sizes: ['Standard', 'Queen'],
    inStock: true,
    tags: ['pillow', 'sleep', 'cervical', 'ergonomic', 'bedding']
  },
  {
    _id: 'prod_013',
    name: 'Amber Glow Soy Wax Candle',
    description: 'Hand-poured coconut-soy blend candle infused with warm notes of sweet tobacco, spiced amber, and vanilla teakwood. Encased in a reusable amber glass jar.',
    price: 18.00,
    originalPrice: 24.00,
    category: 'Home & Living',
    rating: 4.7,
    reviewCount: 140,
    imageUrl: 'https://images.unsplash.com/photo-1603006905393-0d5635359145?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_013',
    colors: ['#C58E58'],
    sizes: ['8oz', '12oz'],
    inStock: true,
    tags: ['candle', 'scented', 'home', 'amber', 'gift', 'cozy']
  },
  {
    _id: 'prod_014',
    name: 'LinenTouch Luxury Sheet Set',
    description: 'Crafted from pure French organic flax linen, these sheets are pre-washed for incredible softness and provide year-round breathability keeping you cool or warm.',
    price: 139.99,
    originalPrice: 199.99,
    category: 'Home & Living',
    rating: 4.5,
    reviewCount: 78,
    imageUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_014',
    colors: ['#EBE6DD', '#A7998D', '#BFCECC'],
    sizes: ['Full', 'Queen', 'King'],
    inStock: true,
    tags: ['linen', 'sheets', 'luxury', 'bedding', 'bedroom', 'french']
  },
  {
    _id: 'prod_015',
    name: 'AromaSphere Sandalwood Essential Diffuser',
    description: 'Quiet ultrasonic cool-mist humdifying diffuser featuring minimalist ceramic dome hood, natural warm LED breathing light ring, and automatic low-water safety cutoff.',
    price: 36.00,
    originalPrice: 45.00,
    category: 'Home & Living',
    rating: 4.3,
    reviewCount: 110,
    imageUrl: 'https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_015',
    colors: ['#FFFFFF', '#333333'],
    sizes: ['150ml'],
    inStock: true,
    tags: ['diffuser', 'aromatherapy', 'fragrance', 'home', 'spa']
  },

  // 5 accessories
  {
    _id: 'prod_016',
    name: 'Atlas Roll-Top Waterproof Backpack',
    description: 'Highly versatile travel and commute backpack tailored from premium matte PVC tarp fabric. Hosts an isolated 16-inch padded laptop bay and rugged modular straps.',
    price: 89.00,
    originalPrice: 110.00,
    category: 'Accessories',
    rating: 4.7,
    reviewCount: 115,
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_016',
    colors: ['#1C1C1D', '#556B2F'],
    sizes: ['25L'],
    inStock: true,
    tags: ['backpack', 'travel', 'waterproof', 'commuter', 'bag']
  },
  {
    _id: 'prod_017',
    name: 'KnitBlend Merino Wool Scarf',
    description: 'Wonderfully plush rib-knit scarf spun from 100% fine Merino wool fibers. Superb insulation with lightweight wearability that never scratches your skin.',
    price: 29.99,
    originalPrice: 45.00,
    category: 'Accessories',
    rating: 4.8,
    reviewCount: 94,
    imageUrl: 'https://images.unsplash.com/photo-1520635360276-79f3dbd809f6?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_017',
    colors: ['#1A1A1A', '#C0C0C0', '#D6BCA2'],
    sizes: ['One Size'],
    inStock: true,
    tags: ['scarf', 'wool', 'merino', 'winter', 'knitted', 'neckwear']
  },
  {
    _id: 'prod_018',
    name: 'Kindy Hiker Leather Boots',
    description: 'An elegant pair of classical outdoor boots. Fully textured genuine full-grain leather outer shell featuring heavy weather wax coating and ortholite premium tracking soles.',
    price: 89.99,
    originalPrice: 140.00,
    category: 'Accessories',
    rating: 4.9,
    reviewCount: 154,
    imageUrl: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_018',
    colors: ['#4E3524', '#1F1F1E'],
    sizes: ['8', '9', '10', '11', '12'],
    inStock: true,
    tags: ['boots', 'hiking', 'leather', 'shoes', 'outdoor', 'earth tones']
  },
  {
    _id: 'prod_019',
    name: 'Vintage Aviator Metal Sunglasses',
    description: 'Classic aviator double-bridge design fitted with premium polarization lenses, scratch-resistant shielding, and skin-safe adjustable titanium alloy temple loops.',
    price: 49.00,
    originalPrice: 75.00,
    category: 'Accessories',
    rating: 4.5,
    reviewCount: 62,
    imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_019',
    colors: ['#D4AF37', '#1C1C1D'],
    sizes: ['Standard'],
    inStock: true,
    tags: ['sunglasses', 'gold', 'aviator', 'vintage', 'summer']
  },
  {
    _id: 'prod_020',
    name: 'Allastic Genuine Suede Gloves',
    description: 'Supple genuine sheepskin suede gloves with ultra-soft thermal cashmere lining inside. Full conductive smart touchpads embedded on thumbs and pointers.',
    price: 39.99,
    originalPrice: 50.00,
    category: 'Accessories',
    rating: 4.6,
    reviewCount: 48,
    imageUrl: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&q=80&w=400&h=400',
    pageUrl: '/product/prod_020',
    colors: ['#3A2512', '#1C1C1D'],
    sizes: ['S', 'M', 'L'],
    inStock: true,
    tags: ['gloves', 'suede', 'leather', 'warm', 'touchscreen', 'winter']
  }
];

export const mockSessions: ChatSession[] = [
  {
    _id: 'sess_001',
    title: 'Warm jacket for mom',
    createdAt: '2026-06-03T11:00:00.000Z',
    updatedAt: '2026-06-03T11:05:00.000Z',
    messageCount: 4,
  },
  {
    _id: 'sess_002',
    title: 'Best hiking boots under $150',
    createdAt: '2026-06-02T15:30:00.000Z',
    updatedAt: '2026-06-02T15:32:00.000Z',
    messageCount: 2,
  },
  {
    _id: 'sess_003',
    title: 'Gift ideas for tech lover',
    createdAt: '2026-06-02T09:12:00.000Z',
    updatedAt: '2026-06-02T09:15:00.000Z',
    messageCount: 2,
  },
  {
    _id: 'sess_004',
    title: 'Organic coffee brands',
    createdAt: '2026-06-01T18:24:00.000Z',
    updatedAt: '2026-06-01T18:26:00.000Z',
    messageCount: 2,
  },
  {
    _id: 'sess_05',
    title: 'Warm blankets for cabin',
    createdAt: '2026-05-28T10:40:00.000Z',
    updatedAt: '2026-05-28T10:44:00.000Z',
    messageCount: 3,
  },
  {
    _id: 'sess_06',
    title: 'Premium sound setup',
    createdAt: '2026-05-27T14:10:00.000Z',
    updatedAt: '2026-05-27T14:15:00.000Z',
    messageCount: 5,
  }
];

export const mockMessages: Record<string, Message[]> = {
  'sess_001': [
    {
      _id: 'msg_101',
      role: 'user',
      content: 'I need a warm jacket under $120 for my mom, she loves earth tones',
      createdAt: '2026-06-03T11:00:00.000Z',
    },
    {
      _id: 'msg_102',
      role: 'assistant',
      content: 'I found 3 great options for your mom! All under $120 and in beautiful earth tones 🍂',
      products: [
        mockProducts[0], // Cozy Parka Pro (89.99)
        mockProducts[1], // Earth Fleece (104.00)
        mockProducts[2], // Warm Wool Blend Overcoat (97.50)
      ],
      createdAt: '2026-06-03T11:01:00.000Z',
    },
    {
      _id: 'msg_103',
      role: 'user',
      content: 'Would you like more details on any of these? I can also check if they come in different sizes.',
      createdAt: '2026-06-03T11:04:00.000Z',
    },
    {
      _id: 'msg_104',
      role: 'assistant',
      content: 'Let me break down the size profiles for you! \n\n- The **Cozy Parka Pro** (Women\'s Winter Jacket) is currently fully stocked in **XS, S, M, L, and XL**. If she likes a roomy fit for sweaters underneath, going up one size is highly recommended.\n- The **Earth Fleece Heavyweight Jacket** is a unisex block from **S to XXL** with cozy hand pockets.\n- The **Warm Wool Blend Overcoat** comes in standard **S, M, L, XL** with an elegant long drop. Let me know which of these fits her style best!',
      createdAt: '2026-06-03T11:05:00.000Z',
    }
  ],
  'sess_002': [
    {
      _id: 'msg_201',
      role: 'user',
      content: 'I am looking for some high quality tracking boots for outdoor hiking under $150.',
      createdAt: '2026-06-02T15:30:00.000Z',
    },
    {
      _id: 'msg_202',
      role: 'assistant',
      content: 'I have the perfect match coordinates for your hiking journey with exceptional leather wax coverage and OrthoLite heavy tracking sole grip! Take a look:',
      products: [
        mockProducts[17], // Kindy Hiker (89.99)
      ],
      createdAt: '2026-06-02T15:32:00.000Z',
    }
  ],
  'sess_003': [
    {
      _id: 'msg_301',
      role: 'user',
      content: 'Can you show me premium mechanical keyboards with backlights?',
      createdAt: '2026-06-02T09:12:00.000Z',
    },
    {
      _id: 'msg_302',
      role: 'assistant',
      content: 'I recommend the incredible **KeyCraft Minimal Mech Keyboard** featuring linear switches, solid gold backlighting, and hot-swap sockets:',
      products: [
        mockProducts[9], // KeyCraft Minimal Mech (129.99)
      ],
      createdAt: '2026-06-02T09:15:00.000Z',
    }
  ],
  'sess_004': [
    {
      _id: 'msg_401',
      role: 'user',
      content: 'Tell me about amber candles or cozy blankets.',
      createdAt: '2026-06-01T18:24:00.000Z',
    },
    {
      _id: 'msg_402',
      role: 'assistant',
      content: 'Here are the premium comforting relaxation assets I found inside our shop catalog:',
      products: [
        mockProducts[10], // Teddy Blanket
        mockProducts[12], // Amber Glow Soy Candle
      ],
      createdAt: '2026-06-01T18:26:00.000Z',
    }
  ]
};
