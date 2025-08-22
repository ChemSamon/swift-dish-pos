import { useState } from 'react';
import { CartItem, Order } from '@/types/pos';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Trash2, Plus, Minus, ShoppingCart, CreditCard, Banknote, Smartphone } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onUpdateNote: (productId: string, note: string) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: (order: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>) => void;
  onClearCart: () => void;
}

export const Cart = ({ 
  items, 
  onUpdateQuantity, 
  onUpdateNote,
  onRemoveItem, 
  onCheckout,
  onClearCart 
}: CartProps) => {
  const [customerName, setCustomerName] = useState('');
  const [discountValue, setDiscountValue] = useState(0);
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>('percentage');
  const [paymentType, setPaymentType] = useState<'cash' | 'digital' | 'card'>('cash');
  const [editingNote, setEditingNote] = useState<string | null>(null);
  
  const { toast } = useToast();

  const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
  const discountAmount = discountType === 'percentage' 
    ? (subtotal * discountValue / 100)
    : discountValue;
  const taxRate = 0.09; // 9% tax
  const afterDiscount = subtotal - discountAmount;
  const tax = afterDiscount * taxRate;
  const grandTotal = afterDiscount + tax;

  const handleCheckout = () => {
    if (items.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Please add items to cart before checkout",
        variant: "destructive"
      });
      return;
    }

    const order: Omit<Order, 'id' | 'orderNumber' | 'createdAt'> = {
      customerName: customerName || undefined,
      items,
      subtotal,
      discount: discountAmount,
      discountType,
      tax,
      grandTotal,
      paymentType,
      status: 'completed'
    };

    onCheckout(order);
    
    // Reset form
    setCustomerName('');
    setDiscountValue(0);
    setPaymentType('cash');
    
    toast({
      title: "Order Completed",
      description: "Order has been successfully processed",
      variant: "default"
    });
  };

  const PaymentIcon = ({ type }: { type: 'cash' | 'digital' | 'card' }) => {
    switch(type) {
      case 'cash': return <Banknote className="h-4 w-4" />;
      case 'digital': return <Smartphone className="h-4 w-4" />;
      case 'card': return <CreditCard className="h-4 w-4" />;
    }
  };

  return (
    <div className="pos-cart h-full flex flex-col w-88">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <ShoppingCart className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold">Cart</h2>
          <Badge variant="secondary" className="ml-auto">
            {items.length} items
          </Badge>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {items.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            <ShoppingCart className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Your cart is empty</p>
            <p className="text-sm">Add items to get started</p>
          </div>
        ) : (
          <>
            {items.map((item) => (
              <Card key={item.id} className="p-4">
                <div className="flex gap-3">
                  <img 
                    src={item.product.image} 
                    alt={item.product.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between items-start">
                      <h4 className="font-medium">{item.product.name}</h4>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-destructive hover:text-destructive h-8 w-8 p-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="h-7 w-7 p-0"
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="font-medium w-8 text-center">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="h-7 w-7 p-0"
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <span className="font-semibold text-primary">
                        ${item.subtotal.toFixed(2)}
                      </span>
                    </div>

                    {editingNote === item.id ? (
                      <div className="space-y-2">
                        <Textarea
                          value={item.note || ''}
                          onChange={(e) => onUpdateNote(item.product.id, e.target.value)}
                          placeholder="Add special instructions..."
                          className="pos-input text-sm"
                          rows={2}
                        />
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => setEditingNote(null)}
                            className="pos-button-primary text-xs"
                          >
                            Save
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setEditingNote(null)}
                            className="text-xs"
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div>
                        {item.note ? (
                          <p 
                            className="text-sm text-muted-foreground bg-muted p-2 rounded cursor-pointer"
                            onClick={() => setEditingNote(item.id)}
                          >
                            Note: {item.note}
                          </p>
                        ) : (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setEditingNote(item.id)}
                            className="text-xs text-muted-foreground h-auto p-1"
                          >
                            + Add note
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </>
        )}
      </div>

      {items.length > 0 && (
        <div className="p-6 border-t border-border space-y-4">
          <div className="space-y-3">
            <div>
              <Label htmlFor="customer-name">Customer Name (Optional)</Label>
              <Input
                id="customer-name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter customer name"
                className="pos-input"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label htmlFor="discount">Discount</Label>
                <Input
                  id="discount"
                  type="number"
                  value={discountValue}
                  onChange={(e) => setDiscountValue(Number(e.target.value))}
                  className="pos-input"
                  min="0"
                />
              </div>
              <div>
                <Label htmlFor="discount-type">Type</Label>
                <Select value={discountType} onValueChange={(value: 'percentage' | 'fixed') => setDiscountType(value)}>
                  <SelectTrigger className="pos-input">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">%</SelectItem>
                    <SelectItem value="fixed">$</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="payment-type">Payment Method</Label>
              <Select value={paymentType} onValueChange={(value: 'cash' | 'digital' | 'card') => setPaymentType(value)}>
                <SelectTrigger className="pos-input">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">
                    <div className="flex items-center gap-2">
                      <Banknote className="h-4 w-4" />
                      Cash
                    </div>
                  </SelectItem>
                  <SelectItem value="digital">
                    <div className="flex items-center gap-2">
                      <Smartphone className="h-4 w-4" />
                      Digital Wallet
                    </div>
                  </SelectItem>
                  <SelectItem value="card">
                    <div className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4" />
                      Card
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-success">
                <span>Discount ({discountType === 'percentage' ? `${discountValue}%` : `$${discountValue}`}):</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Tax (9%):</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <Separator />
            <div className="flex justify-between text-xl font-bold text-[hsl(var(--pos-total))]">
              <span>Total:</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={onClearCart}
              className="flex-1"
            >
              Clear Cart
            </Button>
            <Button
              onClick={handleCheckout}
              className="flex-1 pos-button-success"
            >
              <PaymentIcon type={paymentType} />
              <span className="ml-2">Checkout</span>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};