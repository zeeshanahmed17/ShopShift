import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Star, 
  Heart, 
  ShoppingCart, 
  Plus, 
  Minus, 
  ArrowLeft,
  Truck,
  Shield,
  RotateCcw
} from "lucide-react";
import { type Product, type Review } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function ProductDetail() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const { addItem } = useCart();
  const { userData } = useAuth();
  const { toast } = useToast();
  
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("black");
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);

  const productId = params.id as string;

  // Fetch product details
  const { data: product, isLoading: productLoading } = useQuery<Product>({
    queryKey: ["/api/products", productId],
  });

  // Fetch product reviews
  const { data: reviews = [], isLoading: reviewsLoading } = useQuery<Review[]>({
    queryKey: ["/api/reviews", productId],
    enabled: !!productId,
  });

  const handleAddToCart = () => {
    if (!product) return;
    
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

  const handleBuyNow = () => {
    handleAddToCart();
    setLocation("/checkout");
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!userData) {
      toast({
        title: "Please sign in",
        description: "You need to be signed in to leave a review.",
        variant: "destructive",
      });
      return;
    }

    try {
      await apiRequest("POST", "/api/reviews", {
        userId: userData.id,
        productId,
        rating: reviewRating,
        comment: reviewText,
      });

      queryClient.invalidateQueries({ queryKey: ["/api/reviews", productId] });
      
      setReviewText("");
      setReviewRating(5);
      
      toast({
        title: "Review submitted",
        description: "Thank you for your feedback!",
      });
    } catch (error: any) {
      toast({
        title: "Error submitting review",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  if (productLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-slate-200 rounded-xl h-96"></div>
              <div className="space-y-4">
                <div className="h-8 bg-slate-200 rounded"></div>
                <div className="h-4 bg-slate-200 rounded w-2/3"></div>
                <div className="h-6 bg-slate-200 rounded w-1/3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card>
          <CardContent className="p-12 text-center">
            <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
            <p className="text-slate-600 mb-6">The product you're looking for doesn't exist.</p>
            <Button onClick={() => setLocation("/products")}>
              Browse Products
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const salePrice = product.salePrice ? parseFloat(product.salePrice) : null;
  const originalPrice = parseFloat(product.price);
  const discountPercentage = salePrice ? Math.round(((originalPrice - salePrice) / originalPrice) * 100) : 0;
  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum: number, review: Review) => sum + review.rating, 0) / reviews.length 
    : 5;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => setLocation("/products")}
          className="mb-6"
          data-testid="button-back"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Products
        </Button>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-96 object-cover rounded-xl"
                data-testid="img-product-main"
              />
              
              {/* Discount Badge */}
              {discountPercentage > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute top-4 left-4 text-sm px-3 py-1"
                  data-testid="badge-discount"
                >
                  {discountPercentage}% OFF
                </Badge>
              )}

              {/* Wishlist Button */}
              <Button
                variant="secondary"
                size="sm"
                className="absolute top-4 right-4 p-3"
                onClick={() => setIsWishlisted(!isWishlisted)}
                data-testid="button-wishlist"
              >
                <Heart 
                  className={`h-5 w-5 ${isWishlisted ? "fill-red-500 text-red-500" : "text-slate-600"}`} 
                />
              </Button>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-800 mb-4" data-testid="text-product-name">
                {product.name}
              </h1>
              
              {/* Rating */}
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400 mr-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      className={`h-5 w-5 ${star <= averageRating ? "fill-current" : ""}`} 
                    />
                  ))}
                </div>
                <span className="text-slate-600" data-testid="text-reviews-count">
                  ({reviews.length} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center space-x-3 mb-6">
                <span className="text-4xl font-bold text-slate-800" data-testid="text-current-price">
                  ${salePrice ? salePrice.toFixed(2) : originalPrice.toFixed(2)}
                </span>
                {salePrice && (
                  <span className="text-2xl text-slate-500 line-through" data-testid="text-original-price">
                    ${originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="font-semibold text-lg mb-2">Description</h3>
              <p className="text-slate-600 leading-relaxed" data-testid="text-product-description">
                {product.description}
              </p>
            </div>

            {/* Color Selection */}
            <div>
              <Label className="text-lg font-semibold mb-3 block">Color</Label>
              <div className="flex space-x-2">
                {["black", "white", "blue"].map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full border-2 ${
                      selectedColor === color ? "border-primary" : "border-slate-300"
                    } ${
                      color === "black" ? "bg-black" : 
                      color === "white" ? "bg-white" : "bg-blue-500"
                    }`}
                    data-testid={`button-color-${color}`}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <Label className="text-lg font-semibold mb-3 block">Quantity</Label>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  data-testid="button-quantity-decrease"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                
                <span className="text-xl font-semibold w-12 text-center" data-testid="text-quantity">
                  {quantity}
                </span>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(quantity + 1)}
                  data-testid="button-quantity-increase"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-green-700 font-medium" data-testid="text-stock-status">
                {product.stock && product.stock > 0 ? `${product.stock} in stock` : "In stock"}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button 
                onClick={handleAddToCart}
                size="lg"
                className="w-full"
                data-testid="button-add-to-cart"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
              
              <Button 
                onClick={handleBuyNow}
                variant="outline"
                size="lg"
                className="w-full"
                data-testid="button-buy-now"
              >
                Buy Now
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200">
              <div className="text-center">
                <Truck className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-sm text-slate-600">Free Shipping</p>
              </div>
              <div className="text-center">
                <Shield className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-sm text-slate-600">2 Year Warranty</p>
              </div>
              <div className="text-center">
                <RotateCcw className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-sm text-slate-600">30-Day Returns</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Customer Reviews</h2>
            <div className="text-slate-600">
              {averageRating.toFixed(1)} out of 5 stars
            </div>
          </div>

          {/* Review Form */}
          {userData && (
            <Card className="mb-8">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Write a Review</h3>
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div>
                    <Label>Rating</Label>
                    <div className="flex space-x-1 mt-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className="text-2xl focus:outline-none"
                          data-testid={`button-rating-${star}`}
                        >
                          <Star 
                            className={`h-6 w-6 ${star <= reviewRating ? "fill-yellow-400 text-yellow-400" : "text-slate-300"}`} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="review">Your Review</Label>
                    <Textarea
                      id="review"
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      placeholder="Share your thoughts about this product..."
                      required
                      data-testid="textarea-review"
                    />
                  </div>
                  
                  <Button type="submit" data-testid="button-submit-review">
                    Submit Review
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Reviews List */}
          <div className="space-y-6">
            {reviewsLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-6">
                      <div className="h-4 bg-slate-200 rounded mb-2"></div>
                      <div className="h-3 bg-slate-200 rounded w-2/3"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : reviews.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <p className="text-slate-600">No reviews yet. Be the first to leave a review!</p>
                </CardContent>
              </Card>
            ) : (
              reviews.map((review: Review) => (
                <Card key={review.id} data-testid={`review-${review.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{(review as any).user?.username || 'Anonymous'}</span>
                        <div className="flex text-yellow-400 text-sm">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star 
                              key={star} 
                              className={`h-4 w-4 ${star <= review.rating ? "fill-current" : ""}`} 
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-slate-500">
                        {new Date(review.createdAt || new Date()).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-slate-600">{review.comment}</p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
