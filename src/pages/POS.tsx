import { useState } from 'react';
import { Order } from '@/types/pos';
import { POSInterface } from '@/components/pos/POSInterface';
import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { Receipt } from '@/components/pos/Receipt';
import { mockOrders } from '@/data/mockData';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

type ViewMode = 'pos' | 'admin' | 'history';

const POS = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('pos');
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [showReceipt, setShowReceipt] = useState(false);
  const [currentReceipt, setCurrentReceipt] = useState<Order | null>(null);

  const handleOrderComplete = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    setCurrentReceipt(order);
    setShowReceipt(true);
  };

  const renderCurrentView = () => {
    switch (viewMode) {
      case 'pos':
        return (
          <POSInterface
            onOrderComplete={handleOrderComplete}
            onNavigateToAdmin={() => setViewMode('admin')}
            onViewHistory={() => setViewMode('history')}
          />
        );
      case 'admin':
        return (
          <AdminDashboard
            orders={orders}
            onBackToPOS={() => setViewMode('pos')}
          />
        );
      case 'history':
        // This would be a dedicated order history component
        return (
          <AdminDashboard
            orders={orders}
            onBackToPOS={() => setViewMode('pos')}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-screen">
      {renderCurrentView()}
      
      {/* Receipt Modal */}
      <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Order Receipt</DialogTitle>
          </DialogHeader>
          {currentReceipt && (
            <Receipt
              order={currentReceipt}
              onPrint={() => setShowReceipt(false)}
              onDownload={() => setShowReceipt(false)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default POS;