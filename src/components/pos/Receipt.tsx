import { Order } from '@/types/pos';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Printer, Download } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface ReceiptProps {
  order: Order;
  onPrint?: () => void;
  onDownload?: () => void;
}

export const Receipt = ({ order, onPrint, onDownload }: ReceiptProps) => {
  const printReceipt = () => {
    window.print();
    onPrint?.();
  };

  const downloadReceipt = () => {
    // In a real app, this would generate a PDF
    onDownload?.();
  };

  return (
    <div className="max-w-md mx-auto">
      {/* Action Buttons - Hidden in print */}
      <div className="flex gap-2 mb-4 print:hidden">
        <Button onClick={printReceipt} className="flex-1 pos-button-primary">
          <Printer className="h-4 w-4 mr-2" />
          Print
        </Button>
        <Button onClick={downloadReceipt} variant="outline" className="flex-1">
          <Download className="h-4 w-4 mr-2" />
          Download
        </Button>
      </div>

      {/* Receipt Content */}
      <Card className="p-6 bg-white text-black print:shadow-none print:border-none">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
            <span className="text-primary-foreground font-bold text-xl">FP</span>
          </div>
          <h1 className="text-xl font-bold">FoodPOS Restaurant</h1>
          <p className="text-sm text-gray-600">123 Main Street, City, State</p>
          <p className="text-sm text-gray-600">Phone: (555) 123-4567</p>
        </div>

        <Separator className="my-4" />

        {/* Order Info */}
        <div className="space-y-2 mb-4">
          <div className="flex justify-between">
            <span className="font-medium">Order #:</span>
            <span>{order.orderNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Date:</span>
            <span>{new Date(order.createdAt).toLocaleDateString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Time:</span>
            <span>{new Date(order.createdAt).toLocaleTimeString()}</span>
          </div>
          {order.customerName && (
            <div className="flex justify-between">
              <span className="font-medium">Customer:</span>
              <span>{order.customerName}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="font-medium">Payment:</span>
            <span className="capitalize">{order.paymentType}</span>
          </div>
        </div>

        <Separator className="my-4" />

        {/* Items */}
        <div className="space-y-3 mb-4">
          {order.items.map((item, index) => (
            <div key={index}>
              <div className="flex justify-between">
                <div className="flex-1">
                  <span className="font-medium">{item.product.name}</span>
                  <span className="text-gray-600 ml-2">x{item.quantity}</span>
                </div>
                <span className="font-medium">${item.subtotal.toFixed(2)}</span>
              </div>
              {item.note && (
                <div className="text-sm text-gray-600 ml-4 italic">
                  Note: {item.note}
                </div>
              )}
            </div>
          ))}
        </div>

        <Separator className="my-4" />

        {/* Totals */}
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>${order.subtotal.toFixed(2)}</span>
          </div>
          
          {order.discount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>
                Discount ({order.discountType === 'percentage' ? '%' : '$'}):
              </span>
              <span>-${order.discount.toFixed(2)}</span>
            </div>
          )}
          
          <div className="flex justify-between">
            <span>Tax (9%):</span>
            <span>${order.tax.toFixed(2)}</span>
          </div>
          
          <Separator className="my-2" />
          
          <div className="flex justify-between text-lg font-bold">
            <span>Total:</span>
            <span>${order.grandTotal.toFixed(2)}</span>
          </div>
        </div>

        {/* QR Code */}
        <div className="text-center mt-6">
          <div className="inline-block p-2 bg-white">
            <QRCodeSVG 
              value={`ORDER:${order.orderNumber}`}
              size={80}
              level="M"
            />
          </div>
          <p className="text-xs text-gray-600 mt-2">
            Scan for order reference
          </p>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-600">Thank you for your business!</p>
          <p className="text-xs text-gray-500">
            Please keep this receipt for your records
          </p>
        </div>
      </Card>

      {/* Print Styles */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .receipt-container, .receipt-container * {
            visibility: visible;
          }
          .receipt-container {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};