import { products, quotes, users, type Product, type Quote, type User, type InsertProduct, type InsertQuote, type InsertUser } from "@shared/schema";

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
}

export class MemStorage implements IStorage {
  private products: Map<number, Product>;
  private quotes: Map<number, Quote>;
  private users: Map<number, User>;
  private currentProductId: number;
  private currentQuoteId: number;
  private currentUserId: number;

  constructor() {
    this.products = new Map();
    this.quotes = new Map();
    this.users = new Map();
    this.currentProductId = 1;
    this.currentQuoteId = 1;
    this.currentUserId = 1;
    
    this.seedProducts();
  }

  private seedProducts() {
    const sampleProducts: Product[] = [
      {
        id: 1,
        name: "Elegant Silver Metal",
        description: "Premium steel construction with dignified silver finish",
        price: "1299.00",
        originalPrice: "3999.00",
        category: "metal",
        material: "Steel",
        colors: ["Silver", "Gray"],
        imageUrl: "https://images.unsplash.com/photo-1634825556187-6bf4c3f72e22?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        featured: true,
      },
      {
        id: 2,
        name: "Mahogany Wood",
        description: "Rich mahogany with traditional craftsmanship",
        price: "1599.00",
        originalPrice: "4799.00",
        category: "wood",
        material: "Mahogany",
        colors: ["Mahogany", "Brown"],
        imageUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        featured: true,
      },
      {
        id: 3,
        name: "Pure White Metal",
        description: "Peaceful white finish symbolizing purity and peace",
        price: "1199.00",
        originalPrice: "3699.00",
        category: "metal",
        material: "Steel",
        colors: ["White"],
        imageUrl: "https://images.unsplash.com/photo-1607344645866-009c7d0435c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        featured: true,
      },
      {
        id: 4,
        name: "Cherry Wood",
        description: "Warm cherry wood with timeless elegance",
        price: "1699.00",
        originalPrice: "5199.00",
        category: "wood",
        material: "Cherry",
        colors: ["Cherry", "Brown"],
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        featured: false,
      },
      {
        id: 5,
        name: "Bronze Metal",
        description: "Sophisticated bronze finish with premium hardware",
        price: "1499.00",
        originalPrice: "4499.00",
        category: "metal",
        material: "Steel",
        colors: ["Bronze", "Copper"],
        imageUrl: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        featured: false,
      },
      {
        id: 6,
        name: "Natural Hardwood",
        description: "Beautiful natural hardwood with distinctive grain",
        price: "1399.00",
        originalPrice: "4299.00",
        category: "wood",
        material: "Hardwood",
        colors: ["Natural", "Brown"],
        imageUrl: "https://images.unsplash.com/photo-1574974928058-0f77e2c46e90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        featured: false,
      },
      {
        id: 7,
        name: "Classic Black Metal",
        description: "Traditional black steel casket representing strength and respect",
        price: "1099.00",
        originalPrice: "3299.00",
        category: "metal",
        material: "Steel",
        colors: ["Black"],
        imageUrl: "https://images.unsplash.com/photo-1607344645866-009c7d0435c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        featured: false,
      },
      {
        id: 8,
        name: "Navy Blue Steel",
        description: "Serene navy blue finish, often chosen to honor veterans",
        price: "1349.00",
        originalPrice: "4099.00",
        category: "metal",
        material: "Steel",
        colors: ["Navy Blue", "Steel Blue"],
        imageUrl: "https://images.unsplash.com/photo-1634825556187-6bf4c3f72e22?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        featured: false,
      },
      {
        id: 9,
        name: "Oak Wood Traditional",
        description: "Solid oak construction with classic wood tones and natural beauty",
        price: "1549.00",
        originalPrice: "4699.00",
        category: "wood",
        material: "Oak",
        colors: ["Natural Oak", "Golden Oak"],
        imageUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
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
}

export const storage = new MemStorage();
