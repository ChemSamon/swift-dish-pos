import { useState, useMemo } from 'react';
import { Product, CartItem, Order, Category } from '@/types/pos';
import { ProductCard } from './ProductCard';
import { Cart } from './Cart';
import { CategoryFilter } from './CategoryFilter';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Settings, History, User } from 'lucide-react';
import { mockProducts } from '@/data/mockData';

interface POSInterfaceProps {
  onOrderComplete: (order: Order) => void;
  onNavigateToAdmin?: () => void;
  onViewHistory?: () => void;
}

export const POSInterface = ({ onOrderComplete, onNavigateToAdmin, onViewHistory }: POSInterfaceProps) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');

  const categories: Category[] = ['All', 'Fast Food', 'Drinks', 'Desserts', 'Snacks'];

  const filteredProducts = useMemo(() => {
    return mockProducts.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.product.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1, subtotal: (item.quantity + 1) * product.price }
            : item
        );
      } else {
        return [...prev, {
          id: `cart-${product.id}-${Date.now()}`,
          product,
          quantity: 1,
          subtotal: product.price
        }];
      }
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity === 0) {
      removeItem(productId);
      return;
    }
    
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId
          ? { ...item, quantity, subtotal: quantity * item.product.price }
          : item
      )
    );
  };

  const updateNote = (productId: string, note: string) => {
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId
          ? { ...item, note }
          : item
      )
    );
  };

  const removeItem = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const handleCheckout = (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>) => {
    const order: Order = {
      ...orderData,
      id: `order-${Date.now()}`,
      orderNumber: `ORD-${String(Date.now()).slice(-6)}`,
      createdAt: new Date()
    };
    
    onOrderComplete(order);
    clearCart();
  };

  const getCartQuantity = (productId: string) => {
    const item = cart.find(item => item.product.id === productId);
    return item ? item.quantity : 0;
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Main POS Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="pos-sidebar p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-pos-sidebar-foreground">FoodPOS</h1>
            <Badge variant="secondary" className="bg-success text-success-foreground">
              Live
            </Badge>
          </div>
          
          <div className="flex items-center gap-2">
            {onViewHistory && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onViewHistory}
                className="text-pos-sidebar-foreground hover:text-pos-sidebar-foreground hover:bg-white/10"
              >
                <History className="h-4 w-4 mr-2" />
                History
              </Button>
            )}
            {onNavigateToAdmin && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onNavigateToAdmin}
                className="text-pos-sidebar-foreground hover:text-pos-sidebar-foreground hover:bg-white/10"
              >
                <Settings className="h-4 w-4 mr-2" />
                Admin
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="text-pos-sidebar-foreground hover:text-pos-sidebar-foreground hover:bg-white/10"
            >
              <User className="h-4 w-4 mr-2" />
              Cashier
            </Button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="p-6 space-y-4 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pos-input"
            />
          </div>
          
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </div>

        {/* Products Grid */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
                cartQuantity={getCartQuantity(product.id)}
                onUpdateQuantity={updateQuantity}
              />
            ))}
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <div className="text-muted-foreground">
                <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No products found</p>
                <p className="text-sm">Try adjusting your search or filter</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Cart Sidebar */}
      <Cart
        items={cart}
        onUpdateQuantity={updateQuantity}
        onUpdateNote={updateNote}
        onRemoveItem={removeItem}
        onCheckout={handleCheckout}
        onClearCart={clearCart}
      />
    </div>
  );
};