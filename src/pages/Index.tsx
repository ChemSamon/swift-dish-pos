import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ShoppingCart, 
  Settings, 
  TrendingUp, 
  Users, 
  Package,
  CreditCard,
  BarChart3,
  Star
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: 'Point of Sale',
      description: 'Intuitive cashier interface with touch-friendly product grid',
      icon: ShoppingCart,
      color: 'text-primary'
    },
    {
      title: 'Admin Dashboard',
      description: 'Comprehensive management panel for products, orders, and users',
      icon: Settings,
      color: 'text-success'
    },
    {
      title: 'Sales Analytics',
      description: 'Real-time sales tracking and performance insights',
      icon: TrendingUp,
      color: 'text-warning'
    },
    {
      title: 'User Management',
      description: 'Role-based access control for admins and cashiers',
      icon: Users,
      color: 'text-secondary'
    }
  ];

  const highlights = [
    'Touch-friendly product grid with categories',
    'Smart cart with item notes and quantity controls',
    'Flexible discount and tax calculations',
    'Multiple payment methods support',
    'Thermal printer-friendly receipts',
    'Real-time sales dashboard',
    'Product inventory management',
    'Order history and analytics'
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center">
                <ShoppingCart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">FoodPOS</h1>
                <p className="text-sm text-muted-foreground">Professional Point of Sale</p>
              </div>
            </div>
            <Badge className="bg-success text-success-foreground">
              <Star className="h-3 w-3 mr-1" />
              Live Demo
            </Badge>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Modern Food Ordering
            <br />
            <span className="gradient-primary bg-clip-text text-transparent">
              POS System
            </span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Complete point of sale solution for restaurants and food businesses. 
            Features cashier interface, admin panel, and real-time analytics.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => navigate('/pos')}
              className="pos-button-primary text-lg px-8 py-3"
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Launch POS System
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => navigate('/pos')}
              className="text-lg px-8 py-3"
            >
              <BarChart3 className="h-5 w-5 mr-2" />
              View Demo
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="pos-card text-center">
                <CardHeader>
                  <div className={`mx-auto w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4`}>
                    <Icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Feature Highlights */}
        <Card className="pos-card mb-12">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Complete POS Solution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-2 h-2 gradient-primary rounded-full"></div>
                  <span className="text-foreground">{highlight}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="pos-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                Cashier Interface
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Intuitive point of sale interface designed for speed and efficiency.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-success rounded-full"></div>
                  Touch-friendly product grid
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-success rounded-full"></div>
                  Smart cart with item notes
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-success rounded-full"></div>
                  Multiple payment methods
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-success rounded-full"></div>
                  Instant receipt generation
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="pos-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-success" />
                Admin Dashboard
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Comprehensive management panel with real-time analytics and controls.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  Sales analytics & reports
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  Product inventory management
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  Order history & tracking
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  User role management
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Card className="pos-card gradient-subtle border-primary/20">
            <CardContent className="py-8">
              <h3 className="text-2xl font-bold mb-4">Ready to get started?</h3>
              <p className="text-muted-foreground mb-6">
                Experience the complete POS system with live demo data
              </p>
              <Button 
                size="lg" 
                onClick={() => navigate('/pos')}
                className="pos-button-success text-lg px-8 py-3"
              >
                <CreditCard className="h-5 w-5 mr-2" />
                Start Using POS System
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30 mt-12">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2024 FoodPOS System. Modern point of sale solution for food businesses.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
