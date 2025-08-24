import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { 
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { X, Plus, Minus, Trash2 } from "lucide-react";
import { useLocation } from "wouter";

export default function CartModal() {
  const { state, removeItem, updateQuantity, setCartOpen, getCartTotal } = useCart();
  const { currentUser } = useAuth();
  const [, setLocation] = useLocation();

  const handleCheckout = () => {
    if (!currentUser) {
      setCartOpen(false);
      // Could trigger auth modal here
      return;
    }
    
    setCartOpen(false);
    setLocation("/checkout");
  };

  const total = getCartTotal();

  return (
    <Sheet open={state.isOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between">
            Shopping Cart
            <Badge variant="secondary" data-testid="badge-cart-count">
              {state.items.length} items
            </Badge>
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col h-full">
          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto py-6">
            {state.items.length === 0 ? (
              <div className="text-center text-slate-500 py-12" data-testid="text-empty-cart">
                <p>Your cart is empty</p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => {
                    setCartOpen(false);
                    setLocation("/products");
                  }}
                  data-testid="button-continue-shopping"
                >
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {state.items.map((item) => (
                  <div 
                    key={item.id} 
                    className="flex items-center space-x-4 p-4 border border-slate-200 rounded-lg"
                    data-testid={`cart-item-${item.id}`}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                      data-testid={`img-cart-item-${item.id}`}
                    />
                    
                    <div className="flex-1">
                      <h4 
                        className="font-medium text-sm line-clamp-2"
                        data-testid={`text-cart-item-name-${item.id}`}
                      >
                        {item.name}
                      </h4>
                      <p 
                        className="text-slate-500 text-sm"
                        data-testid={`text-cart-item-price-${item.id}`}
                      >
                        ${parseFloat(item.price).toFixed(2)}
                      </p>
                      
                      <div className="flex items-center space-x-2 mt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="w-8 h-8 p-0"
                          data-testid={`button-decrease-${item.id}`}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        
                        <span 
                          className="text-sm font-medium w-8 text-center"
                          data-testid={`text-quantity-${item.id}`}
                        >
                          {item.quantity}
                        </span>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 p-0"
                          data-testid={`button-increase-${item.id}`}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>

                    <div className="text-right">
                      <p 
                        className="font-medium"
                        data-testid={`text-item-total-${item.id}`}
                      >
                        ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                      </p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:text-red-700 p-1"
                        data-testid={`button-remove-${item.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Footer */}
          {state.items.length > 0 && (
            <div className="border-t border-slate-200 pt-6">
              <div className="flex justify-between items-center mb-4">
                <span className="font-semibold">Total:</span>
                <span 
                  className="text-xl font-bold text-primary"
                  data-testid="text-cart-total"
                >
                  ${total.toFixed(2)}
                </span>
              </div>
              
              <Button 
                onClick={handleCheckout}
                className="w-full"
                disabled={!currentUser}
                data-testid="button-checkout"
              >
                {currentUser ? "Proceed to Checkout" : "Sign in to Checkout"}
              </Button>
              
              {!currentUser && (
                <p className="text-sm text-slate-500 text-center mt-2">
                  Please sign in to continue
                </p>
              )}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
