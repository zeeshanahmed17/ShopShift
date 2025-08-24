import { type User, type InsertUser, type Product, type InsertProduct, type Category, type InsertCategory, type Order, type InsertOrder, type OrderItem, type InsertOrderItem, type Review, type InsertReview } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByFirebaseId(firebaseId: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User>;

  // Category operations
  getCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, updates: Partial<Category>): Promise<Category>;
  deleteCategory(id: string): Promise<void>;

  // Product operations
  getProducts(categoryId?: string): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  searchProducts(query: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, updates: Partial<Product>): Promise<Product>;
  deleteProduct(id: string): Promise<void>;

  // Order operations
  getOrders(): Promise<Order[]>;
  getUserOrders(userId: string): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrder(id: string, updates: Partial<Order>): Promise<Order>;
  getOrderItems(orderId: string): Promise<OrderItem[]>;
  createOrderItem(orderItem: InsertOrderItem): Promise<OrderItem>;

  // Review operations
  getProductReviews(productId: string): Promise<Review[]>;
  getUserReviews(userId: string): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  updateReview(id: string, updates: Partial<Review>): Promise<Review>;
  deleteReview(id: string): Promise<void>;

  // Stats operations
  getOrderStats(): Promise<{ totalOrders: number; totalRevenue: number; }>;
  getUserCount(): Promise<number>;
  getProductCount(): Promise<number>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private categories: Map<string, Category> = new Map();
  private products: Map<string, Product> = new Map();
  private orders: Map<string, Order> = new Map();
  private orderItems: Map<string, OrderItem> = new Map();
  private reviews: Map<string, Review> = new Map();

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Initialize sample categories
    const electronicsId = randomUUID();
    const fashionId = randomUUID();
    const homeId = randomUUID();
    const sportsId = randomUUID();
    const beautyId = randomUUID();
    const booksId = randomUUID();

    const sampleCategories: Category[] = [
      { id: electronicsId, name: "Electronics", description: "Latest gadgets and devices", imageUrl: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece" },
      { id: fashionId, name: "Fashion", description: "Trendy clothing and accessories", imageUrl: "https://images.unsplash.com/photo-1445205170230-053b83016050" },
      { id: homeId, name: "Home & Garden", description: "Everything for your home", imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7" },
      { id: sportsId, name: "Sports", description: "Sports equipment and gear", imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b" },
      { id: beautyId, name: "Beauty", description: "Cosmetics and beauty products", imageUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc403348" },
      { id: booksId, name: "Books", description: "Educational and entertainment books", imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570" }
    ];

    sampleCategories.forEach(category => {
      this.categories.set(category.id, category);
    });

    // Initialize sample products
    const sampleProducts: Product[] = [
      {
        id: randomUUID(),
        name: "Premium Wireless Headphones",
        description: "Experience premium sound quality with these wireless headphones featuring advanced noise cancellation, 30-hour battery life, and crystal-clear audio for all your music needs.",
        price: "99.99",
        salePrice: "79.99",
        imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
        images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e"],
        categoryId: electronicsId,
        stock: 50,
        isActive: true,
        tags: ["wireless", "headphones", "noise-cancellation"],
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Smart Fitness Watch",
        description: "Track your fitness goals with this advanced smartwatch featuring heart rate monitoring, GPS tracking, and water resistance.",
        price: "199.99",
        salePrice: null,
        imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
        images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30"],
        categoryId: electronicsId,
        stock: 30,
        isActive: true,
        tags: ["smartwatch", "fitness", "gps"],
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Travel Backpack Pro",
        description: "Durable and spacious backpack perfect for travel and daily use with multiple compartments and water-resistant material.",
        price: "89.99",
        salePrice: null,
        imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
        images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62"],
        categoryId: fashionId,
        stock: 25,
        isActive: true,
        tags: ["backpack", "travel", "waterproof"],
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Premium Coffee Beans",
        description: "Freshly roasted premium coffee beans with rich flavor and aroma, perfect for coffee enthusiasts.",
        price: "24.99",
        salePrice: null,
        imageUrl: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e",
        images: ["https://images.unsplash.com/photo-1559056199-641a0ac8b55e"],
        categoryId: homeId,
        stock: 100,
        isActive: true,
        tags: ["coffee", "premium", "organic"],
        createdAt: new Date(),
      }
    ];

    sampleProducts.forEach(product => {
      this.products.set(product.id, product);
    });
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByFirebaseId(firebaseId: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.firebaseId === firebaseId);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: new Date(),
      isAdmin: false,
      stripeCustomerId: null 
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User> {
    const user = this.users.get(id);
    if (!user) throw new Error("User not found");
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Category operations
  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategory(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = { 
      ...insertCategory, 
      id,
      description: insertCategory.description || null,
      imageUrl: insertCategory.imageUrl || null
    };
    this.categories.set(id, category);
    return category;
  }

  async updateCategory(id: string, updates: Partial<Category>): Promise<Category> {
    const category = this.categories.get(id);
    if (!category) throw new Error("Category not found");
    const updatedCategory = { ...category, ...updates };
    this.categories.set(id, updatedCategory);
    return updatedCategory;
  }

  async deleteCategory(id: string): Promise<void> {
    this.categories.delete(id);
  }

  // Product operations
  async getProducts(categoryId?: string): Promise<Product[]> {
    const products = Array.from(this.products.values()).filter(p => p.isActive);
    if (categoryId) {
      return products.filter(p => p.categoryId === categoryId);
    }
    return products;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async searchProducts(query: string): Promise<Product[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.products.values()).filter(product => 
      product.isActive && (
        product.name.toLowerCase().includes(lowerQuery) ||
        product.description.toLowerCase().includes(lowerQuery) ||
        product.tags?.some(tag => tag.toLowerCase().includes(lowerQuery))
      )
    );
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { 
      ...insertProduct, 
      id, 
      createdAt: new Date(),
      isActive: true,
      stock: insertProduct.stock || 0,
      categoryId: insertProduct.categoryId || null,
      salePrice: insertProduct.salePrice || null,
      images: insertProduct.images || null,
      tags: insertProduct.tags || null
    };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product> {
    const product = this.products.get(id);
    if (!product) throw new Error("Product not found");
    const updatedProduct = { ...product, ...updates };
    this.products.set(id, updatedProduct);
    return updatedProduct;
  }

  async deleteProduct(id: string): Promise<void> {
    this.products.delete(id);
  }

  // Order operations
  async getOrders(): Promise<Order[]> {
    return Array.from(this.orders.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getUserOrders(userId: string): Promise<Order[]> {
    return Array.from(this.orders.values())
      .filter(order => order.userId === userId)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = { 
      ...insertOrder, 
      id, 
      createdAt: new Date(),
      status: insertOrder.status || "pending",
      stripePaymentIntentId: insertOrder.stripePaymentIntentId || null
    };
    this.orders.set(id, order);
    return order;
  }

  async updateOrder(id: string, updates: Partial<Order>): Promise<Order> {
    const order = this.orders.get(id);
    if (!order) throw new Error("Order not found");
    const updatedOrder = { ...order, ...updates };
    this.orders.set(id, updatedOrder);
    return updatedOrder;
  }

  async getOrderItems(orderId: string): Promise<OrderItem[]> {
    return Array.from(this.orderItems.values()).filter(item => item.orderId === orderId);
  }

  async createOrderItem(insertOrderItem: InsertOrderItem): Promise<OrderItem> {
    const id = randomUUID();
    const orderItem: OrderItem = { ...insertOrderItem, id };
    this.orderItems.set(id, orderItem);
    return orderItem;
  }

  // Review operations
  async getProductReviews(productId: string): Promise<Review[]> {
    return Array.from(this.reviews.values())
      .filter(review => review.productId === productId)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getUserReviews(userId: string): Promise<Review[]> {
    return Array.from(this.reviews.values()).filter(review => review.userId === userId);
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const id = randomUUID();
    const review: Review = { 
      ...insertReview, 
      id, 
      createdAt: new Date(),
      comment: insertReview.comment || null
    };
    this.reviews.set(id, review);
    return review;
  }

  async updateReview(id: string, updates: Partial<Review>): Promise<Review> {
    const review = this.reviews.get(id);
    if (!review) throw new Error("Review not found");
    const updatedReview = { ...review, ...updates };
    this.reviews.set(id, updatedReview);
    return updatedReview;
  }

  async deleteReview(id: string): Promise<void> {
    this.reviews.delete(id);
  }

  // Stats operations
  async getOrderStats(): Promise<{ totalOrders: number; totalRevenue: number; }> {
    const orders = Array.from(this.orders.values());
    return {
      totalOrders: orders.length,
      totalRevenue: orders.reduce((sum, order) => sum + parseFloat(order.total.toString()), 0)
    };
  }

  async getUserCount(): Promise<number> {
    return this.users.size;
  }

  async getProductCount(): Promise<number> {
    return Array.from(this.products.values()).filter(p => p.isActive).length;
  }
}

export const storage = new MemStorage();
