import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Heart, ShoppingCart } from "lucide-react";
import { type Product } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  const { addItem } = useCart();
  const { toast } = useToast();
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    const price = product.salePrice || product.price;
    addItem({
      id: product.id,
      name: product.name,
      price: price.toString(),
      imageUrl: product.imageUrl,
    });
    
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    toast({
      title: isWishlisted ? "Removed from wishlist" : "Added to wishlist",
      description: `${product.name} has been ${isWishlisted ? "removed from" : "added to"} your wishlist.`,
    });
  };

  const salePrice = product.salePrice ? parseFloat(product.salePrice) : null;
  const originalPrice = parseFloat(product.price);
  const discountPercentage = salePrice ? Math.round(((originalPrice - salePrice) / originalPrice) * 100) : 0;

  return (
    <Card 
      className="overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow duration-300"
      onClick={onClick}
      data-testid={`card-product-${product.id}`}
    >
      <div className="relative">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          data-testid={`img-product-${product.id}`}
        />
        
        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <Badge 
            variant="destructive" 
            className="absolute top-4 left-4"
            data-testid={`badge-discount-${product.id}`}
          >
            -{discountPercentage}%
          </Badge>
        )}
        
        {/* New Badge */}
        {product.createdAt && new Date(product.createdAt).getTime() > Date.now() - (7 * 24 * 60 * 60 * 1000) && (
          <Badge 
            className="absolute top-4 left-4 bg-accent"
            data-testid={`badge-new-${product.id}`}
          >
            New
          </Badge>
        )}

        {/* Wishlist Button */}
        <Button
          variant="secondary"
          size="sm"
          className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-white shadow-md"
          onClick={handleWishlistToggle}
          data-testid={`button-wishlist-${product.id}`}
        >
          <Heart 
            className={`h-4 w-4 ${isWishlisted ? "fill-red-500 text-red-500" : "text-slate-600"}`} 
          />
        </Button>
      </div>

      <CardContent className="p-6">
        <h3 
          className="font-semibold text-slate-800 mb-2 line-clamp-2" 
          data-testid={`text-product-name-${product.id}`}
        >
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center mb-2">
          <div className="flex text-yellow-400 text-sm">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <span className="text-slate-500 text-sm ml-2">(124 reviews)</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span 
              className="text-xl font-bold text-slate-800"
              data-testid={`text-price-${product.id}`}
            >
              ${salePrice ? salePrice.toFixed(2) : originalPrice.toFixed(2)}
            </span>
            {salePrice && (
              <span 
                className="text-slate-500 line-through"
                data-testid={`text-original-price-${product.id}`}
              >
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <Button 
            onClick={handleAddToCart}
            size="sm"
            className="flex items-center space-x-1"
            data-testid={`button-add-cart-${product.id}`}
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Add</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
