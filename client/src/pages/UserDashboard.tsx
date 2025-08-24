import { useAuth } from "@/context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Package, User, Heart, Settings, ShoppingBag, Star } from "lucide-react";
import { useLocation } from "wouter";
import { type Order, type Review } from "@shared/schema";

export default function UserDashboard() {
  const { userData, currentUser } = useAuth();
  const [, setLocation] = useLocation();

  // Redirect if not authenticated
  if (!currentUser || !userData) {
    setLocation("/");
    return null;
  }

  // Fetch user orders
  const { data: orders = [], isLoading: ordersLoading } = useQuery<Order[]>({
    queryKey: ["/api/orders", { userId: userData.id }],
  });

  // Fetch user reviews
  const { data: reviews = [], isLoading: reviewsLoading } = useQuery<Review[]>({
    queryKey: ["/api/reviews", "user", userData.id],
  });

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return "bg-green-100 text-green-800";
      case "shipped":
        return "bg-blue-100 text-blue-800";
      case "processing":
        return "bg-yellow-100 text-yellow-800";
      case "pending":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString: string | Date) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-6">
                  <Avatar className="w-16 h-16 mr-4">
                    <AvatarFallback className="bg-primary text-white text-xl">
                      {userData.username.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-lg" data-testid="text-user-name">
                      {userData.username}
                    </h3>
                    <p className="text-slate-500 text-sm" data-testid="text-user-email">
                      {userData.email}
                    </p>
                  </div>
                </div>
                
                <nav className="space-y-2">
                  <Button
                    variant="ghost"
                    className="w-full justify-start bg-primary text-white"
                    data-testid="nav-orders"
                  >
                    <ShoppingBag className="mr-3 h-5 w-5" />
                    My Orders
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-slate-600 hover:bg-slate-100"
                    data-testid="nav-profile"
                  >
                    <User className="mr-3 h-5 w-5" />
                    Profile
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-slate-600 hover:bg-slate-100"
                    data-testid="nav-wishlist"
                  >
                    <Heart className="mr-3 h-5 w-5" />
                    Wishlist
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-slate-600 hover:bg-slate-100"
                    data-testid="nav-settings"
                  >
                    <Settings className="mr-3 h-5 w-5" />
                    Settings
                  </Button>
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="orders" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="orders" data-testid="tab-orders">Orders</TabsTrigger>
                <TabsTrigger value="profile" data-testid="tab-profile">Profile</TabsTrigger>
                <TabsTrigger value="reviews" data-testid="tab-reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="orders" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Package className="mr-2 h-5 w-5" />
                      My Orders
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {ordersLoading ? (
                      <div className="space-y-4">
                        {[...Array(3)].map((_, i) => (
                          <div key={i} className="animate-pulse border rounded-lg p-6">
                            <div className="h-4 bg-slate-200 rounded mb-2"></div>
                            <div className="h-3 bg-slate-200 rounded w-2/3"></div>
                          </div>
                        ))}
                      </div>
                    ) : orders.length === 0 ? (
                      <div className="text-center py-12" data-testid="text-no-orders">
                        <Package className="mx-auto h-12 w-12 text-slate-400 mb-4" />
                        <p className="text-slate-500 text-lg mb-4">No orders found</p>
                        <Button onClick={() => setLocation("/products")} data-testid="button-start-shopping">
                          Start Shopping
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {orders.map((order) => (
                          <div 
                            key={order.id} 
                            className="border border-slate-200 rounded-lg p-6"
                            data-testid={`order-${order.id}`}
                          >
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h3 className="font-semibold" data-testid={`text-order-id-${order.id}`}>
                                  Order #{order.id.substring(0, 8)}
                                </h3>
                                <p className="text-slate-500 text-sm" data-testid={`text-order-date-${order.id}`}>
                                  Placed on {formatDate(order.createdAt!)}
                                </p>
                              </div>
                              <Badge 
                                className={getStatusColor(order.status)}
                                data-testid={`badge-order-status-${order.id}`}
                              >
                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                              </Badge>
                            </div>
                            
                            <div className="flex justify-between items-center">
                              <div>
                                <p className="text-sm text-slate-600">
                                  Total: <span className="font-semibold text-slate-800">${parseFloat(order.total).toFixed(2)}</span>
                                </p>
                              </div>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setLocation(`/order/${order.id}`)}
                                data-testid={`button-view-order-${order.id}`}
                              >
                                View Details
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="profile" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <User className="mr-2 h-5 w-5" />
                      Profile Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-slate-700">Username</label>
                        <p className="text-slate-900 font-medium" data-testid="text-profile-username">
                          {userData.username}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-700">Email</label>
                        <p className="text-slate-900 font-medium" data-testid="text-profile-email">
                          {userData.email}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-700">Member Since</label>
                        <p className="text-slate-900 font-medium" data-testid="text-profile-member-since">
                          {formatDate(userData.createdAt!)}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-700">Account Type</label>
                        <p className="text-slate-900 font-medium" data-testid="text-profile-account-type">
                          {userData.isAdmin ? "Administrator" : "Customer"}
                        </p>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <p className="text-2xl font-bold text-primary" data-testid="text-total-orders">
                          {orders.length}
                        </p>
                        <p className="text-sm text-slate-600">Total Orders</p>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <p className="text-2xl font-bold text-primary" data-testid="text-total-spent">
                          ${orders.reduce((sum, order) => sum + parseFloat(order.total), 0).toFixed(2)}
                        </p>
                        <p className="text-sm text-slate-600">Total Spent</p>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <p className="text-2xl font-bold text-primary" data-testid="text-total-reviews">
                          {reviews.length}
                        </p>
                        <p className="text-sm text-slate-600">Reviews Written</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Star className="mr-2 h-5 w-5" />
                      My Reviews
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {reviewsLoading ? (
                      <div className="space-y-4">
                        {[...Array(3)].map((_, i) => (
                          <div key={i} className="animate-pulse border rounded-lg p-6">
                            <div className="h-4 bg-slate-200 rounded mb-2"></div>
                            <div className="h-3 bg-slate-200 rounded w-2/3"></div>
                          </div>
                        ))}
                      </div>
                    ) : reviews.length === 0 ? (
                      <div className="text-center py-12" data-testid="text-no-reviews">
                        <Star className="mx-auto h-12 w-12 text-slate-400 mb-4" />
                        <p className="text-slate-500 text-lg mb-4">No reviews written yet</p>
                        <Button onClick={() => setLocation("/products")} data-testid="button-browse-products">
                          Browse Products
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {reviews.map((review) => (
                          <div 
                            key={review.id} 
                            className="border border-slate-200 rounded-lg p-6"
                            data-testid={`review-${review.id}`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <div className="flex text-yellow-400">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <Star 
                                      key={star} 
                                      className={`h-4 w-4 ${star <= review.rating ? "fill-current" : ""}`} 
                                    />
                                  ))}
                                </div>
                                <span className="text-sm text-slate-500">
                                  {formatDate(review.createdAt!)}
                                </span>
                              </div>
                            </div>
                            <p className="text-slate-600" data-testid={`text-review-comment-${review.id}`}>
                              {review.comment}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
