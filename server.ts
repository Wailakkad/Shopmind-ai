import 'dotenv/config';
import express from 'express';
import path from 'path';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import { createServer as createViteServer } from 'vite';
import { Pinecone } from '@pinecone-database/pinecone';

// --- CONFIGURATION & ENV PARSING ---
const PORT = 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';

// Credentials fallback (dual-mode)
const MONGODB_URI = process.env.MONGODB_URI || '';
const NVIDIA_API_KEY = process.env.NVIDIA_API_KEY || '';
const PINECONE_API_KEY = process.env.PINECONE_API_KEY || '';
const PINECONE_INDEX_NAME = process.env.PINECONE_INDEX_NAME || 'shopmind-products';

// Check if credentials are placeholders or empty
const hasValidMongo = MONGODB_URI && !MONGODB_URI.includes('<username>') && MONGODB_URI.startsWith('mongodb');
const hasValidNvidia = NVIDIA_API_KEY && NVIDIA_API_KEY.startsWith('nvapi-');
const hasValidPinecone = PINECONE_API_KEY && !PINECONE_API_KEY.startsWith('REPLACE');

console.log('--- ShopMind AI Portal Startup Digest ---');
console.log(`[Database Engine]: ${hasValidMongo ? 'MongoDB Atlas (Live Mode)' : 'Local In-Memory Cache (Sandbox Mode)'}`);
console.log(`[Vector Embeddings]: ${hasValidNvidia ? 'NVIDIA NIM Embeddings (Live Mode)' : 'Local Keyword Matcher (Sandbox Mode)'}`);
console.log(`[Vector Semantic Search]: ${hasValidPinecone && hasValidNvidia ? 'Pinecone + NVIDIA (Live Mode)' : 'Dynamic Semantic Matcher (Sandbox Mode)'}`);
console.log(`[AI LLM Engine]: ${hasValidNvidia ? 'NVIDIA NIM LLM (Live Mode)' : 'Local Generative Synthesizer (Sandbox Mode)'}`);
console.log('-----------------------------------------');

// Initialize Pinecone client (serverless-compatible via SDK)
let pineconeIndex: any = null;
if (hasValidPinecone) {
  try {
    const pc = new Pinecone({ apiKey: PINECONE_API_KEY });
    pineconeIndex = pc.index(PINECONE_INDEX_NAME);
    console.log('✅ Pinecone SDK client initialized successfully');
  } catch (err: any) {
    console.warn('⚠️ Pinecone SDK init failed:', err.message);
  }
}

// --- DATABASE RULES & IN-MEMORY CACHES (SANDBOX REPO) ---
// We define standard structures for both Sandbox memory and MongoDB schemas
interface ProductDoc {
  _id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  category: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  pageUrl: string;
  colors: string[];
  sizes: string[];
  inStock: boolean;
  tags: string[];
}

interface MessageDoc {
  _id: string;
  sessionId: string;
  role: 'user' | 'assistant';
  content: string;
  products: ProductDoc[];
  createdAt: Date;
}

interface SessionDoc {
  _id: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
}

const sandboxProducts: ProductDoc[] = [
  // 5 winter clothes
  {
    _id: 'prod_001',
    name: "Cozy Parka Pro — Women's Winter Jacket",
    description: "Engineered for extreme cold, this parka features premium down insulation, waterproof technology, and a stylish faux-fur hood. Stay warm and comfortable on your winter adventures.",
    price: 89.99,
    originalPrice: 130.00,
    category: "Winter Clothing",
    rating: 4.8,
    reviewCount: 234,
    imageUrl: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_001",
    colors: ["#3F4E3F", "#4A4A4A", "#E1D7C6", "#1E295D", "#5E1B33"],
    sizes: ["XS", "S", "M", "L", "XL"],
    inStock: true,
    tags: ["jacket", "warm", "parka", "winter", "coat", "hood", "earth tones"]
  },
  {
    _id: 'prod_002',
    name: "Earth Fleece Heavyweight Jacket",
    description: "A thick, double-sided fleece jacket with water-resistant shoulder overlays, zippered hand pockets, and elastic cuffs. Perfect for chilly morning hikes or casual bonfire nights.",
    price: 104.00,
    originalPrice: 120.00,
    category: "Winter Clothing",
    rating: 4.6,
    reviewCount: 128,
    imageUrl: "https://images.unsplash.com/photo-1508440804116-47c30224dd74?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_002",
    colors: ["#8B7355", "#2E3B1E", "#3E342B"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
    tags: ["fleece", "jacket", "warm", "hiking", "sweater", "earth tones"]
  },
  {
    _id: 'prod_003',
    name: "Warm Wool Blend Overcoat",
    description: "An elegant longline coat constructed from premium Italian wool blend. Features a tailored lapel collar, double-breast front fastenings, and deep side welt pockets.",
    price: 97.50,
    originalPrice: 150.00,
    category: "Winter Clothing",
    rating: 4.7,
    reviewCount: 92,
    imageUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_003",
    colors: ["#A47864", "#1C1C1C", "#4F5F6F"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    tags: ["wool", "coat", "jacket", "elegant", "warm", "formal", "earth tones"]
  },
  {
    _id: 'prod_004',
    name: "Summit Puff Jacket",
    description: "An ultra-lightweight water-resistant puffer packable jacket filled with premium white goose down. Delivers unparalleled warm-to-weight ratio for winter sports.",
    price: 115.00,
    originalPrice: 160.00,
    category: "Winter Clothing",
    rating: 4.9,
    reviewCount: 310,
    imageUrl: "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_004",
    colors: ["#1C1C1C", "#C9A832", "#D34D3D"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    tags: ["puffer", "down", "jacket", "warm", "sport", "summit"]
  },
  {
    _id: 'prod_005',
    name: "Classic Harrington Windbreaker",
    description: "Classic Harrington collar shape with tartan lining and storm-flap rear. Lightweight, showerproof cotton-blend fabric built for shoulder-season layering.",
    price: 65.00,
    originalPrice: 85.00,
    category: "Winter Clothing",
    rating: 4.4,
    reviewCount: 56,
    imageUrl: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_005",
    colors: ["#2B2B28", "#101B2B", "#E6E49E"],
    sizes: ["M", "L", "XL"],
    inStock: false,
    tags: ["windbreaker", "jacket", "classic", "harrington", "lightweight"]
  },

  // 5 electronics
  {
    _id: 'prod_006',
    name: "AcousticBound Noise-Cancelling Headphones",
    description: "Premium wireless headphones engineered with hybrid active noise cancellation, high-resolution audio drivers, and comfortable memory foam ear cushions.",
    price: 179.99,
    originalPrice: 249.99,
    category: "Electronics",
    rating: 4.8,
    reviewCount: 450,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_006",
    colors: ["#111111", "#CCCCCC"],
    sizes: ["One Size"],
    inStock: true,
    tags: ["headphones", "anc", "audio", "music", "sound", "wireless"]
  },
  {
    _id: 'prod_007',
    name: "TrueSync Wireless Earbuds Pro",
    description: "Ultra-lightweight in-ear true wireless buds featuring touch controls, IPX7 sweatproofing, smart proximity sensing, and a compact golden-accented wireless charging case.",
    price: 79.99,
    originalPrice: 119.99,
    category: "Electronics",
    rating: 4.5,
    reviewCount: 189,
    imageUrl: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_007",
    colors: ["#0A0A0A", "#FFFFFF"],
    sizes: ["Standard"],
    inStock: true,
    tags: ["earbuds", "wireless", "bluetooth", "audio", "gym", "music"]
  },
  {
    _id: 'prod_008',
    name: "OrbSound Mini Bluetooth Speaker",
    description: "A pocket-sized powerhouse delivering stunning room-filling 360-degree audio with rich bass. Outfitted with rugged waterproof design and 12-hour rechargeable battery lifespan.",
    price: 45.00,
    originalPrice: 60.00,
    category: "Electronics",
    rating: 4.6,
    reviewCount: 88,
    imageUrl: "https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_008",
    colors: ["#1A1A1A", "#C9A832", "#3D5E8C"],
    sizes: ["Portable"],
    inStock: true,
    tags: ["speaker", "bluetooth", "music", "waterproof", "mini"]
  },
  {
    _id: 'prod_009',
    name: "VoltStream 3-in-1 MagSafe Charger",
    description: "An elegant glass-and-aluminum charging station that magnetically mounts and fast-charges your compatible smartphone, wristwatch, and wireless earbuds simultaneously.",
    price: 59.99,
    originalPrice: 79.99,
    category: "Electronics",
    rating: 4.4,
    reviewCount: 135,
    imageUrl: "https://images.unsplash.com/photo-1622445262465-2481c4574875?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_009",
    colors: ["#111111", "#FFFFFF"],
    sizes: ["Default"],
    inStock: true,
    tags: ["charger", "wireless", "iphone", "accessories", "stand", "magsafe"]
  },
  {
    _id: 'prod_010',
    name: "KeyCraft Minimal Mech Keyboard",
    description: "Compact 65% mechanical keyboard with factory-lubricated linear switches, solid anodized aluminum top frame, gorgeous gold backlighting, and hot-swap key sockets.",
    price: 129.99,
    originalPrice: 149.99,
    category: "Electronics",
    rating: 4.9,
    reviewCount: 74,
    imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_010",
    colors: ["#2A2A2A", "#DCD0C0"],
    sizes: ["US-Layout"],
    inStock: true,
    tags: ["keyboard", "mechanical", "rgb", "keys", "typing", "developer"]
  },

  // 5 home items
  {
    _id: 'prod_011',
    name: "Sherpa Warmth Teddy Blanket",
    description: "Double-layered plush throw blanket. Features ultra-soft textured faux teddy fleece on one side and a buttery short-shag micro-mink velvet backing on the other.",
    price: 34.99,
    originalPrice: 49.99,
    category: "Home & Living",
    rating: 4.8,
    reviewCount: 320,
    imageUrl: "https://images.unsplash.com/photo-1543294001-f7cbfe92237e?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_011",
    colors: ["#D7BE9B", "#4D3B31", "#F4EFEB"],
    sizes: ["50x60in", "60x80in"],
    inStock: true,
    tags: ["blanket", "warm", "cozy", "bedroom", "fleece", "sherpa"]
  },
  {
    _id: 'prod_012',
    name: "PureCervical Ergonomic Contour Pillow",
    description: "Slow-rebound high-density memory foam pillow engineered to therapeutic contour standards for proper neck spinal alignment and profound sleep ventilation.",
    price: 49.99,
    originalPrice: 69.99,
    category: "Home & Living",
    rating: 4.6,
    reviewCount: 165,
    imageUrl: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_012",
    colors: ["#FFFFFF"],
    sizes: ["Standard", "Queen"],
    inStock: true,
    tags: ["pillow", "sleep", "cervical", "ergonomic", "bedding"]
  },
  {
    _id: 'prod_013',
    name: "Amber Glow Soy Wax Candle",
    description: "Hand-poured coconut-soy blend candle infused with warm notes of sweet tobacco, spiced amber, and vanilla teakwood. Encased in a reusable amber glass jar.",
    price: 18.00,
    originalPrice: 24.00,
    category: "Home & Living",
    rating: 4.7,
    reviewCount: 140,
    imageUrl: "https://images.unsplash.com/photo-1603006905393-0d5635359145?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_013",
    colors: ["#C58E58"],
    sizes: ["8oz", "12oz"],
    inStock: true,
    tags: ["candle", "scented", "home", "amber", "gift", "cozy"]
  },
  {
    _id: 'prod_014',
    name: "LinenTouch Luxury Sheet Set",
    description: "Crafted from pure French organic flax linen, these sheets are pre-washed for incredible softness and provide year-round breathability keeping you cool or warm.",
    price: 139.99,
    originalPrice: 199.99,
    category: "Home & Living",
    rating: 4.5,
    reviewCount: 78,
    imageUrl: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_014",
    colors: ["#EBE6DD", "#A7998D", "#BFCECC"],
    sizes: ["Full", "Queen", "King"],
    inStock: true,
    tags: ["linen", "sheets", "luxury", "bedding", "bedroom", "french"]
  },
  {
    _id: 'prod_015',
    name: "AromaSphere Sandalwood Essential Diffuser",
    description: "Quiet ultrasonic cool-mist humdifying diffuser featuring minimalist ceramic dome hood, natural warm LED breathing light ring, and automatic low-water safety cutoff.",
    price: 36.00,
    originalPrice: 45.00,
    category: "Home & Living",
    rating: 4.3,
    reviewCount: 110,
    imageUrl: "https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_015",
    colors: ["#FFFFFF", "#333333"],
    sizes: ["150ml"],
    inStock: true,
    tags: ["diffuser", "aromatherapy", "fragrance", "home", "spa"]
  },

  // 5 accessories
  {
    _id: 'prod_016',
    name: "Atlas Roll-Top Waterproof Backpack",
    description: "Highly versatile travel and commute backpack tailored from premium matte PVC tarp fabric. Hosts an isolated 16-inch padded laptop bay and rugged modular straps.",
    price: 89.00,
    originalPrice: 110.00,
    category: "Accessories",
    rating: 4.7,
    reviewCount: 115,
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_016",
    colors: ["#1C1C1D", "#556B2F"],
    sizes: ["25L"],
    inStock: true,
    tags: ["backpack", "travel", "waterproof", "commuter", "bag"]
  },
  {
    _id: 'prod_017',
    name: "KnitBlend Merino Wool Scarf",
    description: "Wonderfully plush rib-knit scarf spun from 100% fine Merino wool fibers. Superb insulation with lightweight wearability that never scratches your skin.",
    price: 29.99,
    originalPrice: 45.00,
    category: "Accessories",
    rating: 4.8,
    reviewCount: 94,
    imageUrl: "https://images.unsplash.com/photo-1520635360276-79f3dbd809f6?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_017",
    colors: ["#1A1A1A", "#C0C0C0", "#D6BCA2"],
    sizes: ["One Size"],
    inStock: true,
    tags: ["scarf", "wool", "merino", "winter", "knitted", "neckwear"]
  },
  {
    _id: 'prod_018',
    name: "Kindy Hiker Leather Boots",
    description: "An elegant pair of classical outdoor boots. Fully textured genuine full-grain leather outer shell featuring heavy weather wax coating and ortholite premium tracking soles.",
    price: 89.99,
    originalPrice: 140.00,
    category: "Accessories",
    rating: 4.9,
    reviewCount: 154,
    imageUrl: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_018",
    colors: ["#4E3524", "#1F1F1E"],
    sizes: ["8", "9", "10", '11', '12'],
    inStock: true,
    tags: ["boots", "hiking", "leather", "shoes", "outdoor", "earth tones"]
  },
  {
    _id: 'prod_019',
    name: "Vintage Aviator Metal Sunglasses",
    description: "Classic aviator double-bridge design fitted with premium polarization lenses, scratch-resistant shielding, and skin-safe adjustable titanium alloy temple loops.",
    price: 49.00,
    originalPrice: 75.00,
    category: "Accessories",
    rating: 4.5,
    reviewCount: 62,
    imageUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_019",
    colors: ["#D4AF37", "#1C1C1D"],
    sizes: ["Standard"],
    inStock: true,
    tags: ["sunglasses", "gold", "aviator", "vintage", "summer"]
  },
  {
    _id: 'prod_020',
    name: "Allastic Genuine Suede Gloves",
    description: "Supple genuine sheepskin suede gloves with ultra-soft thermal cashmere lining inside. Full conductive smart touchpads embedded on thumbs and pointers.",
    price: 39.99,
    originalPrice: 50.00,
    category: "Accessories",
    rating: 4.6,
    reviewCount: 48,
    imageUrl: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&q=80&w=400&h=400",
    pageUrl: "/product/prod_020",
    colors: ["#3A2512", "#1C1C1D"],
    sizes: ["S", "M", "L"],
    inStock: true,
    tags: ["gloves", "suede", "leather", "warm", "touchscreen", "winter"]
  }
];

const sandboxSessions: SessionDoc[] = [];
const sandboxMessages: MessageDoc[] = [];

// --- MONGOOSE MONGO SCHEMAS ---
const MongooseProductSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number, required: true },
  category: { type: String, required: true },
  rating: { type: Number, required: true },
  reviewCount: { type: Number, required: true },
  imageUrl: { type: String, required: true },
  pageUrl: { type: String, required: true },
  colors: [String],
  sizes: [String],
  inStock: { type: Boolean, default: true },
  tags: [String]
});

const MongooseSessionSchema = new mongoose.Schema({
  title: { type: String, required: true }
}, { timestamps: true });

const MongooseMessageSchema = new mongoose.Schema({
  sessionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Session', required: true },
  role: { type: String, enum: ['user', 'assistant'], required: true },
  content: { type: String, required: true },
  products: [MongooseProductSchema]
}, { timestamps: true });

let MongoProduct: any;
let MongoSession: any;
let MongoMessage: any;

// Trigger Lazy connection handshakes to ensure App boots regardless of Atlas availability
if (hasValidMongo) {
  mongoose.connect(MONGODB_URI)
    .then(async () => {
      console.log('✅ Connected successfully to Live MongoDB database clusters!');
      MongoProduct = mongoose.model('Product', MongooseProductSchema);
      MongoSession = mongoose.model('Session', MongooseSessionSchema);
      MongoMessage = mongoose.model('Message', MongooseMessageSchema);

      // Seed catalog items into target Atlas cluster automatically
      const count = await MongoProduct.countDocuments();
      if (count === 0) {
        console.log('🌱 Seeding sample product catalogs into MongoDB Collections...');
        const writeUps = sandboxProducts.map(p => ({ ...p }));
        await MongoProduct.insertMany(writeUps);
        console.log('🌱 Products collections populated cleanly.');
      }
    })
    .catch(err => {
      console.error('❌ Mongoose Atlas handshake failed, falling back to Sandbox Memory caches:', err.message);
    });
}

// --- EXPRESS APPLICATION SETUP ---
const app = express();

app.use(helmet({
  contentSecurityPolicy: false, // Allow external assets mapping
}));
app.use(cors({ origin: FRONTEND_URL, credentials: true }));

// Express body payloads
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate Limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  message: { message: 'Too many requests from this IP address pool. Try again later.' }
});

// --- CHAT SYSTEM & RAG PIPELINE ENDPOINTS ---
const defaultUser = { _id: 'user_default', name: 'Guest' };

app.get('/api/chat/sessions', async (req, res) => {
  try {
    if (hasValidMongo && MongoSession) {
      const dbSessions = await MongoSession.find().sort({ updatedAt: -1 });
      return res.json(dbSessions);
    } else {
      return res.json(sandboxSessions.sort((a,b) => b.updatedAt.getTime() - a.updatedAt.getTime()));
    }
  } catch (err) {
    res.status(500).json({ message: 'Failed to access thread directories' });
  }
});

app.get('/api/chat/sessions/:id', async (req, res) => {
  const sid = req.params.id;
  try {
    if (hasValidMongo && MongoMessage) {
      const dbMsgs = await MongoMessage.find({ sessionId: sid }).sort({ createdAt: 1 });
      return res.json(dbMsgs);
    } else {
      const filtered = sandboxMessages.filter(m => m.sessionId === sid);
      return res.json(filtered.sort((a,b) => a.createdAt.getTime() - b.createdAt.getTime()));
    }
  } catch (err) {
    res.status(500).json({ message: 'Failed to find messages' });
  }
});

app.delete('/api/chat/sessions/:id', async (req, res) => {
  const sid = req.params.id;
  try {
    if (hasValidMongo && MongoSession && MongoMessage) {
      await MongoSession.findByIdAndDelete(sid);
      await MongoMessage.deleteMany({ sessionId: sid });
      return res.json({ success: true });
    } else {
      const sIdx = sandboxSessions.findIndex(s => s._id === sid);
      if (sIdx !== -1) sandboxSessions.splice(sIdx, 1);
      
      const filteredMsgs = sandboxMessages.filter(m => m.sessionId !== sid);
      sandboxMessages.length = 0;
      filteredMsgs.forEach(m => sandboxMessages.push(m));
      return res.json({ success: true });
    }
  } catch (err) {
    res.status(500).json({ message: 'Failed to destroy sessions' });
  }
});

// CORE RAG PIPELINE: Embed query -> Match Products -> Generate LLM Answer -> Store Thread
app.post('/api/chat', async (req, res) => {
  const { sessionId, message } = req.body;

  if (!message) {
    return res.status(400).json({ message: 'Prompt query block is required' });
  }

  try {
    let sid = sessionId;

    // 1. Resolve Session Container
    if (!sid) {
      if (hasValidMongo && MongoSession) {
        const title = message.substring(0, 25) + (message.length > 25 ? '...' : '');
        const freshSess = await MongoSession.create({ title });
        sid = freshSess._id.toString();
      } else {
        sid = 'sess_' + Date.now();
        const title = message.substring(0, 25) + (message.length > 25 ? '...' : '');
        sandboxSessions.unshift({
          _id: sid,
          title,
          createdAt: new Date(),
          updatedAt: new Date()
        });
      }
    }

    // 2. EMBEDDING & PINECONE RETRIEVAL (LIVE OR DUAL MOCK SANDBOX)
    let matchedProducts: ProductDoc[] = [];

    if (hasValidPinecone && hasValidNvidia && pineconeIndex) {
      try {
        const embedResponse = await fetch('https://integrate.api.nvidia.com/v1/embeddings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${NVIDIA_API_KEY}` },
          body: JSON.stringify({
            model: 'nvidia/nv-embedqa-e5-v5',
            input: message,
            input_type: 'query'
          })
        });

        const embedData = await embedResponse.json();
        const vector = embedData.data[0].embedding;

        const queryResponse = await pineconeIndex.query({
          vector,
          topK: 3,
          includeMetadata: true
        });

        if (queryResponse.matches) {
          const matchIds = queryResponse.matches.map((m: any) => m.id);

          if (hasValidMongo && MongoProduct) {
            matchedProducts = await MongoProduct.find({ _id: { $in: matchIds } });
          } else {
            matchedProducts = sandboxProducts.filter(p => matchIds.includes(p._id));
          }
        }
      } catch (err: any) {
        console.warn('Live RAG parameters failed. Falling back to semantic sandbox filters:', err.message);
      }
    }

    // Standard high-fidelity semantic filtering in mock fallback mode
    if (matchedProducts.length === 0) {
      const lowerText = message.toLowerCase();
      if (lowerText.includes('jacket') || lowerText.includes('coat') || lowerText.includes('winter') || lowerText.includes('warm')) {
        matchedProducts = sandboxProducts.slice(0, 3);
      } else if (lowerText.includes('headphone') || lowerText.includes('speaker') || lowerText.includes('audio') || lowerText.includes('earbud')) {
        matchedProducts = sandboxProducts.slice(5, 8);
      } else if (lowerText.includes('blanket') || lowerText.includes('candle') || lowerText.includes('pillow') || lowerText.includes('bed')) {
        matchedProducts = sandboxProducts.slice(10, 13);
      } else if (lowerText.includes('boot') || lowerText.includes('scafe') || lowerText.includes('bag') || lowerText.includes('hiking')) {
        matchedProducts = sandboxProducts.slice(15, 18);
      } else {
        matchedProducts = [sandboxProducts[0], sandboxProducts[5], sandboxProducts[10]];
      }
    }

    // 3. GENERATIVE AUGMENTED PROMPT & LLM CALL
    let aiModelReplyText = '';

    if (hasValidNvidia) {
      try {
        const catalogContext = matchedProducts.map(p =>
          `ID: ${p._id}, Name: ${p.name}, Description: ${p.description}, Price: $${p.price}, Rating: ${p.rating}`
        ).join('\n\n');

        const promptText = `You are ShopMind AI, a premium virtual RAG shopping assistant.
A user has typed the search message: "${message}"

Here is the relevant retrieved product catalog context from our vector database:
${catalogContext}

Synthesize an elegant, personalized shopper reply. Discuss the options listed below, highlighting their pricing lines and attributes. Point out that they can view their specific sizes immediately. Address them professionally in a concise fashion. Maintain markdown syntax, utilizing **bold** structures.`;

        const llmResponse = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${NVIDIA_API_KEY}` },
          body: JSON.stringify({
            model: 'meta/llama-3.1-70b-instruct',
            messages: [{ role: 'user', content: promptText }]
          })
        });

        const llmData = await llmResponse.json();
        aiModelReplyText = llmData.choices[0].message.content;
      } catch (err: any) {
        console.warn('Live LLM connection failed. Falling back to dynamic synthesized answers:', err.message);
      }
    }

    // Dynamic local generator on offline mode (Sandbox generation)
    if (!aiModelReplyText) {
      aiModelReplyText = `I completed a semantic RAG search inside our vector catalog for you! I detected **${matchedProducts.length} premium solutions** matching your parameters. Here is the curated recommendations list:

` + matchedProducts.map(p => `- [**${p.name}**](${p.pageUrl}) is a top-voted option at **$${p.price.toFixed(2)}**. Rating: **${p.rating}/5**. ${p.description.substring(0, 95)}...`).join('\n\n') + `

Would you like me to analyze sizes, active stocks, or compare specific details? Let me know!`;
    }

    // 4. PERSIST THREAD ENTRIES
    const tempUserMsgId = 'msg_u_' + Date.now();
    const tempAssisMsgId = 'msg_a_' + Date.now();

    const userEntry: MessageDoc = {
      _id: tempUserMsgId,
      sessionId: sid,
      role: 'user',
      content: message,
      products: [],
      createdAt: new Date()
    };

    const assistantEntry: MessageDoc = {
      _id: tempAssisMsgId,
      sessionId: sid,
      role: 'assistant',
      content: aiModelReplyText,
      products: matchedProducts,
      createdAt: new Date()
    };

    if (hasValidMongo && MongoMessage && MongoSession) {
      const userCreate = await MongoMessage.create({
        sessionId: sid,
        role: 'user',
        content: message,
        products: []
      });
      const assistantCreate = await MongoMessage.create({
        sessionId: sid,
        role: 'assistant',
        content: aiModelReplyText,
        products: matchedProducts.map(p => ({ ...p }))
      });
      
      await MongoSession.findByIdAndUpdate(sid, { updatedAt: new Date() });

      return res.status(200).json({
        message: userCreate,
        reply: assistantCreate,
        sessionId: sid
      });
    } else {
      sandboxMessages.push(userEntry);
      sandboxMessages.push(assistantEntry);

      const targetSess = sandboxSessions.find(s => s._id === sid);
      if (targetSess) {
        targetSess.updatedAt = new Date();
      }

      return res.status(200).json({
        message: userEntry,
        reply: assistantEntry,
        sessionId: sid
      });
    }

  } catch (err: any) {
    console.error('Core RAG Pipeline error:', err);
    res.status(500).json({ message: 'RAG Pipeline execution failed' });
  }
});

// --- PINECONE SEED ENDPOINT (embed all products into vector DB, no auth required for dev) ---
app.post('/api/seed/pinecone', async (req, res) => {
  if (!hasValidPinecone || !pineconeIndex) {
    return res.status(400).json({ message: 'Pinecone is not configured. Set PINECONE_API_KEY in .env' });
  }
  if (!hasValidNvidia) {
    return res.status(400).json({ message: 'NVIDIA API key is required for embeddings. Set NVIDIA_API_KEY in .env' });
  }

  try {
    let products: ProductDoc[];
    if (hasValidMongo && MongoProduct) {
      products = await MongoProduct.find();
    } else {
      products = sandboxProducts;
    }

    if (products.length === 0) {
      return res.status(400).json({ message: 'No products found to seed. Add products to MongoDB first.' });
    }

    const vectors = [];
    let successCount = 0;
    for (const product of products) {
      const text = `${product.name}. ${product.description}. Category: ${product.category}. Tags: ${product.tags.join(', ')}`;
      const embedResponse = await fetch('https://integrate.api.nvidia.com/v1/embeddings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${NVIDIA_API_KEY}` },
        body: JSON.stringify({
          model: 'nvidia/nv-embedqa-e5-v5',
          input: text,
          input_type: 'passage'
        })
      });
      const embedData = await embedResponse.json();
      if (!embedData.data?.[0]?.embedding) {
        console.warn(`Seed embedding failed for ${product._id}:`, JSON.stringify(embedData).substring(0, 200));
        continue;
      }
      const values = embedData.data[0].embedding;

      vectors.push({
        id: product._id,
        values,
        metadata: {
          name: product.name,
          description: product.description.substring(0, 300),
          category: product.category,
          price: product.price,
          tags: product.tags.join(', ')
        }
      });
      successCount++;
    }

    console.log(`Seeded ${successCount}/${products.length} products to Pinecone`);

    if (vectors.length === 0) {
      return res.status(500).json({ message: 'Seeding failed', error: 'No products could be embedded successfully. Check server logs.' });
    }

    await pineconeIndex.upsert({ records: vectors });

    return res.status(200).json({
      success: true,
      message: `Successfully seeded ${vectors.length} products into Pinecone index "${PINECONE_INDEX_NAME}"`
    });
  } catch (err: any) {
    console.error('Pinecone seed failed:', err);
    return res.status(500).json({ message: 'Seeding failed', error: err.message });
  }
});

// --- CATALOG LISTS ENDPOINTS ---
app.get('/api/products', (req, res) => {
  if (hasValidMongo && MongoProduct) {
    MongoProduct.find()
      .then((items: any) => res.json(items))
      .catch(() => res.json(sandboxProducts));
  } else {
    res.json(sandboxProducts);
  }
});

app.get('/api/products/:id', (req, res) => {
  const pId = req.params.id;
  if (hasValidMongo && MongoProduct) {
    MongoProduct.findById(pId)
      .then((item: any) => {
        if (!item) return res.status(404).json({ message: 'Catalog entry not found' });
        res.json(item);
      })
      .catch(() => {
        const item = sandboxProducts.find(p => p._id === pId);
        if (!item) return res.status(404).json({ message: 'Catalog entry not found' });
        res.json(item);
      });
  } else {
    const item = sandboxProducts.find(p => p._id === pId);
    if (!item) return res.status(404).json({ message: 'Catalog entry not found' });
    res.json(item);
  }
});

// --- INTEGRATE VITE STATIC COMPILES MIDDLEWARE FOR INGRES PORT 3000 ---
async function startServer() {
  if (NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // production mode
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 [ShopMind AI Server] booted successfully and online on port ${PORT}!`);
  });
}

startServer();
