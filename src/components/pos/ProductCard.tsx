import { Product } from '@/types/pos';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus, Minus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  cartQuantity?: number;
  onUpdateQuantity?: (productId: string, quantity: number) => void;
}

export const ProductCard = ({ 
  product, 
  onAddToCart, 
  cartQuantity = 0,
  onUpdateQuantity 
}: ProductCardProps) => {
  const isOutOfStock = product.status === 'out_of_stock';

  const handleQuantityChange = (delta: number) => {
    if (onUpdateQuantity) {
      const newQuantity = Math.max(0, cartQuantity + delta);
      onUpdateQuantity(product.id, newQuantity);
    }
  };

  return (
    <Card className={`pos-card relative overflow-hidden ${isOutOfStock ? 'opacity-50' : ''}`}>
      <div className="aspect-[4/3] relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-destructive/20 flex items-center justify-center">
            <Badge variant="destructive" className="font-semibold">
              Out of Stock
            </Badge>
          </div>
        )}
        {cartQuantity > 0 && (
          <div className="absolute top-2 right-2">
            <Badge className="bg-success text-success-foreground font-bold text-sm px-2 py-1">
              {cartQuantity}
            </Badge>
          </div>
        )}
      </div>
      
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-card-foreground text-lg mb-1">
            {product.name}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2">
            {product.description}
          </p>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary">
              ${product.price.toFixed(2)}
            </span>
            <Badge variant="secondary" className="text-xs">
              {product.category}
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {cartQuantity > 0 ? (
            <div className="flex items-center gap-2 flex-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuantityChange(-1)}
                className="h-8 w-8 p-0"
                disabled={isOutOfStock}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="font-medium text-lg min-w-[2rem] text-center">
                {cartQuantity}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuantityChange(1)}
                className="h-8 w-8 p-0"
                disabled={isOutOfStock}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <Button 
              onClick={() => onAddToCart(product)}
              disabled={isOutOfStock}
              className="flex-1 pos-button-primary"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add to Cart
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};