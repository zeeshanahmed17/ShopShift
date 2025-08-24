import { useEffect, useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ProductCard from "@/components/ProductCard";
import { type Product, type Category } from "@shared/schema";

export default function Home() {
  // Fetch categories
  const { data: categories = [], isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  // Fetch featured products
  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const featuredProducts = products.slice(0, 8);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6" data-testid="text-hero-title">
                Discover Amazing Products
              </h1>
              <p className="text-xl mb-8 text-blue-100" data-testid="text-hero-description">
                Shop the latest trends with unbeatable prices and fast shipping worldwide.
              </p>
              <div className="space-x-4">
                <Button 
                  asChild
                  size="lg"
                  className="bg-white text-primary hover:bg-slate-100"
                  data-testid="button-shop-now"
                >
                  <Link href="/products">Shop Now</Link>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-primary"
                  data-testid="button-learn-more"
                >
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="E-commerce products display" 
                className="rounded-xl shadow-2xl w-full h-auto"
                data-testid="img-hero"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4" data-testid="text-categories-title">
              Shop by Category
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto" data-testid="text-categories-description">
              Explore our wide range of products across different categories
            </p>
          </div>

          {categoriesLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-slate-200 rounded-xl h-32"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {categories.map((category) => (
                <Link 
                  key={category.id} 
                  href={`/products?category=${category.id}`}
                  data-testid={`link-category-${category.id}`}
                >
                  <div className="group cursor-pointer">
                    <Card className="bg-slate-50 hover:bg-slate-100 transition-colors">
                      <CardContent className="p-6 text-center">
                        <img 
                          src={category.imageUrl || "https://via.placeholder.com/64"} 
                          alt={category.name}
                          className="w-16 h-16 mx-auto mb-4 rounded-lg object-cover"
                          data-testid={`img-category-${category.id}`}
                        />
                        <h3 
                          className="font-semibold text-slate-800"
                          data-testid={`text-category-name-${category.id}`}
                        >
                          {category.name}
                        </h3>
                      </CardContent>
                    </Card>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4" data-testid="text-featured-title">
              Featured Products
            </h2>
            <p className="text-slate-600" data-testid="text-featured-description">
              Discover our most popular and trending items
            </p>
          </div>

          {productsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[...Array(8)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <div className="w-full h-64 bg-slate-200"></div>
                  <CardContent className="p-6">
                    <div className="h-4 bg-slate-200 rounded mb-2"></div>
                    <div className="h-3 bg-slate-200 rounded w-2/3 mb-4"></div>
                    <div className="h-6 bg-slate-200 rounded w-1/2"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Button asChild size="lg" data-testid="button-view-all">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4" data-testid="text-footer-brand">ShopEase</h3>
              <p className="text-slate-300 mb-4" data-testid="text-footer-description">
                Your trusted partner for online shopping with quality products and exceptional service.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-slate-300">
                <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                <li><Link href="/shipping" className="hover:text-white transition-colors">Shipping Info</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-slate-300">
                {categories.slice(0, 4).map((category) => (
                  <li key={category.id}>
                    <Link 
                      href={`/products?category=${category.id}`} 
                      className="hover:text-white transition-colors"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Newsletter</h4>
              <p className="text-slate-300 mb-4">
                Subscribe to get updates on new products and offers.
              </p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 px-4 py-2 rounded-l-lg text-slate-800"
                  data-testid="input-newsletter"
                />
                <Button className="rounded-l-none" data-testid="button-subscribe">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-700 mt-12 pt-8 text-center text-slate-400">
            <p data-testid="text-footer-copyright">
              &copy; 2024 ShopEase. All rights reserved. Built with Firebase & Stripe integration.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
