import { products, quotes, users, customSizeRequests, type Product, type Quote, type User, type InsertProduct, type InsertQuote, type InsertUser, type CustomSizeRequest, type InsertCustomSizeRequest } from "@shared/schema";

export interface IStorage {
  // Product methods
  getProducts(): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  // Quote methods
  getQuotes(): Promise<Quote[]>;
  getQuote(id: number): Promise<Quote | undefined>;
  createQuote(quote: InsertQuote): Promise<Quote>;
  
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Custom size request methods
  getCustomSizeRequests(): Promise<CustomSizeRequest[]>;
  createCustomSizeRequest(request: InsertCustomSizeRequest): Promise<CustomSizeRequest>;
}

export class MemStorage implements IStorage {
  private products: Map<number, Product>;
  private quotes: Map<number, Quote>;
  private users: Map<number, User>;
  private customSizeRequestsMap: Map<number, CustomSizeRequest>;
  private currentProductId: number;
  private currentQuoteId: number;
  private currentUserId: number;
  private currentCustomSizeRequestId: number;

  constructor() {
    this.products = new Map();
    this.quotes = new Map();
    this.users = new Map();
    this.customSizeRequestsMap = new Map();
    this.currentProductId = 1;
    this.currentQuoteId = 1;
    this.currentUserId = 1;
    this.currentCustomSizeRequestId = 1;
    
    this.seedProducts();
  }

  private seedProducts() {
    const sampleProducts: Product[] = [
      {
        id: 1,
        name: "Silver",
        description: "Elegant silver exterior with pristine white interior lining",
        price: "1849.99",
        originalPrice: "4999.00",
        category: "metal",
        material: "Steel",
        colors: ["Silver", "White"],
        imageUrl: "/attached_assets/Knight_Silver__37459_1765086063517.jpg",
        featured: true,
      },
      {
        id: 2,
        name: "Black",
        description: "Classic black exterior with dignified white interior lining",
        price: "1849.99",
        originalPrice: "4999.00",
        category: "metal",
        material: "Steel",
        colors: ["Black", "White"],
        imageUrl: "/attached_assets/IMG_4098_1751668021900.jpeg",
        featured: true,
      },
      {
        id: 3,
        name: "Blue",
        description: "Serene blue exterior with calming light blue interior lining",
        price: "1849.99",
        originalPrice: "4999.00",
        category: "metal",
        material: "Steel",
        colors: ["Blue", "Light Blue"],
        imageUrl: "/attached_assets/IMG_5713_1751668162062.jpeg",
        featured: true,
      },
      {
        id: 4,
        name: "Copper",
        description: "Warm copper exterior with elegant tan interior lining",
        price: "1849.99",
        originalPrice: "4999.00",
        category: "metal",
        material: "Steel",
        colors: ["Copper", "Tan"],
        imageUrl: "/attached_assets/IMG_3385_1751668123696.jpeg",
        featured: false,
      },
      {
        id: 5,
        name: "White",
        description: "Pure white exterior and interior with sophisticated gold accents",
        price: "1849.99",
        originalPrice: "4999.00",
        category: "metal",
        material: "Steel",
        colors: ["White", "Gold"],
        imageUrl: "/attached_assets/Spartan_White__15939_1765086467013.jpg",
        featured: false,
      },
      {
        id: 6,
        name: "White-Rose",
        description: "Graceful white exterior with soft pink interior and rose gold accents",
        price: "1849.99",
        originalPrice: "4999.00",
        category: "metal",
        material: "Steel",
        colors: ["White", "Pink", "Rose Gold"],
        imageUrl: "/attached_assets/AtlasWhite_PinkwithRoseGoldMain_1_1765086338590.webp",
        featured: false,
      },
      {
        id: 7,
        name: "Test Product",
        description: "Test product for testing purposes",
        price: "0.10",
        originalPrice: "1.00",
        category: "metal",
        material: "Steel",
        colors: ["Gray"],
        imageUrl: "/attached_assets/Knight_Silver__37459_1765086063517.jpg",
        featured: false,
      },
    ];

    sampleProducts.forEach(product => {
      this.products.set(product.id, product);
      if (product.id >= this.currentProductId) {
        this.currentProductId = product.id + 1;
      }
    });
  }

  // Product methods
  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: number): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(product => product.category === category);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = this.currentProductId++;
    const product: Product = { ...insertProduct, id };
    this.products.set(id, product);
    return product;
  }

  // Quote methods
  async getQuotes(): Promise<Quote[]> {
    return Array.from(this.quotes.values());
  }

  async getQuote(id: number): Promise<Quote | undefined> {
    return this.quotes.get(id);
  }

  async createQuote(insertQuote: InsertQuote): Promise<Quote> {
    const id = this.currentQuoteId++;
    const quote: Quote = { 
      ...insertQuote, 
      id, 
      createdAt: new Date().toISOString() 
    };
    this.quotes.set(id, quote);
    return quote;
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Custom size request methods
  async getCustomSizeRequests(): Promise<CustomSizeRequest[]> {
    return Array.from(this.customSizeRequestsMap.values());
  }

  async createCustomSizeRequest(insertRequest: InsertCustomSizeRequest): Promise<CustomSizeRequest> {
    const id = this.currentCustomSizeRequestId++;
    const request: CustomSizeRequest = { 
      ...insertRequest, 
      id, 
      createdAt: new Date() 
    };
    this.customSizeRequestsMap.set(id, request);
    return request;
  }
}

export const storage = new MemStorage();
