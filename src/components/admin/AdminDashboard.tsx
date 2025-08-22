import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  DollarSign, 
  ShoppingBag, 
  TrendingUp, 
  Users,
  ArrowLeft,
  Package,
  FileText,
  Settings
} from 'lucide-react';
import { mockOrders, mockProducts } from '@/data/mockData';
import { Order } from '@/types/pos';

interface AdminDashboardProps {
  orders: Order[];
  onBackToPOS?: () => void;
}

export const AdminDashboard = ({ orders, onBackToPOS }: AdminDashboardProps) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders' | 'users'>('dashboard');

  // Calculate stats
  const todaysOrders = orders.filter(order => {
    const today = new Date();
    const orderDate = new Date(order.createdAt);
    return orderDate.toDateString() === today.toDateString();
  });

  const totalRevenue = orders.reduce((sum, order) => sum + order.grandTotal, 0);
  const todaysRevenue = todaysOrders.reduce((sum, order) => sum + order.grandTotal, 0);
  const totalOrders = orders.length;
  const todaysOrderCount = todaysOrders.length;

  // Get top products
  const productSales = orders.flatMap(order => order.items)
    .reduce((acc, item) => {
      const productId = item.product.id;
      acc[productId] = (acc[productId] || 0) + item.quantity;
      return acc;
    }, {} as Record<string, number>);

  const topProducts = Object.entries(productSales)
    .map(([productId, quantity]) => ({
      product: mockProducts.find(p => p.id === productId)!,
      quantity
    }))
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 5);

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: FileText },
    { id: 'users', label: 'Users', icon: Users },
  ];

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">${totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Sales</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">${todaysRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">+{todaysOrderCount} orders</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingBag className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Products</CardTitle>
            <Package className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockProducts.filter(p => p.status === 'available').length}</div>
            <p className="text-xs text-muted-foreground">In stock</p>
          </CardContent>
        </Card>
      </div>

      {/* Top Products */}
      <Card>
        <CardHeader>
          <CardTitle>Top Selling Products</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topProducts.map((item, index) => (
              <div key={item.product.id} className="flex items-center gap-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-medium">
                  {index + 1}
                </div>
                <img 
                  src={item.product.image} 
                  alt={item.product.name}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h4 className="font-medium">{item.product.name}</h4>
                  <p className="text-sm text-muted-foreground">${item.product.price.toFixed(2)}</p>
                </div>
                <Badge variant="secondary">
                  {item.quantity} sold
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {orders.slice(0, 5).map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div>
                  <div className="font-medium">{order.orderNumber}</div>
                  <div className="text-sm text-muted-foreground">
                    {order.customerName || 'Walk-in customer'} • {order.items.length} items
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(order.createdAt).toLocaleString()}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-success">${order.grandTotal.toFixed(2)}</div>
                  <Badge 
                    variant={order.status === 'completed' ? 'default' : 'secondary'}
                    className={order.status === 'completed' ? 'bg-success text-success-foreground' : ''}
                  >
                    {order.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderProducts = () => (
    <Card>
      <CardHeader>
        <CardTitle>Product Management</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockProducts.map((product) => (
            <div key={product.id} className="border border-border rounded-lg p-4">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-32 object-cover rounded-lg mb-3"
              />
              <h4 className="font-medium mb-1">{product.name}</h4>
              <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
              <div className="flex items-center justify-between">
                <span className="font-semibold">${product.price.toFixed(2)}</span>
                <Badge 
                  variant={product.status === 'available' ? 'default' : 'destructive'}
                  className={product.status === 'available' ? 'bg-success text-success-foreground' : ''}
                >
                  {product.status === 'available' ? 'In Stock' : 'Out of Stock'}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  const renderOrders = () => (
    <Card>
      <CardHeader>
        <CardTitle>Order History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="border border-border rounded-lg p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-semibold">{order.orderNumber}</h4>
                  <p className="text-sm text-muted-foreground">
                    {order.customerName || 'Walk-in customer'}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="text-right">
                  <div className="font-bold text-success">${order.grandTotal.toFixed(2)}</div>
                  <Badge 
                    variant={order.status === 'completed' ? 'default' : 'secondary'}
                    className={order.status === 'completed' ? 'bg-success text-success-foreground' : ''}
                  >
                    {order.status}
                  </Badge>
                </div>
              </div>
              
              <div className="space-y-2">
                {order.items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span>{item.quantity}x {item.product.name}</span>
                    <span>${item.subtotal.toFixed(2)}</span>
                    {item.note && (
                      <span className="text-muted-foreground italic">
                        Note: {item.note}
                      </span>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="mt-3 pt-3 border-t border-border text-sm">
                <div className="flex justify-between">
                  <span>Payment:</span>
                  <span className="capitalize">{order.paymentType}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  const renderUsers = () => (
    <Card>
      <CardHeader>
        <CardTitle>User Management</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="border border-border rounded-lg p-4">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-medium">John Admin</h4>
                <p className="text-sm text-muted-foreground">admin@foodpos.com</p>
              </div>
              <div className="text-right">
                <Badge className="bg-primary text-primary-foreground">Admin</Badge>
                <div className="text-xs text-muted-foreground mt-1">Active</div>
              </div>
            </div>
          </div>
          
          <div className="border border-border rounded-lg p-4">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-medium">Jane Cashier</h4>
                <p className="text-sm text-muted-foreground">cashier@foodpos.com</p>
              </div>
              <div className="text-right">
                <Badge variant="secondary">Cashier</Badge>
                <div className="text-xs text-muted-foreground mt-1">Active</div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="pos-sidebar w-64 p-6">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-pos-sidebar-foreground mb-2">Admin Panel</h2>
          {onBackToPOS && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onBackToPOS}
              className="text-pos-sidebar-foreground hover:text-pos-sidebar-foreground hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to POS
            </Button>
          )}
        </div>
        
        <nav className="space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors
                  ${activeTab === item.id 
                    ? 'bg-white/10 text-pos-sidebar-foreground' 
                    : 'text-pos-sidebar-foreground/70 hover:text-pos-sidebar-foreground hover:bg-white/5'
                  }
                `}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'products' && renderProducts()}
        {activeTab === 'orders' && renderOrders()}
        {activeTab === 'users' && renderUsers()}
      </div>
    </div>
  );
};