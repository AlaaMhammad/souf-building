import { Order, ServiceType } from '../App';
import { ClipboardList, ChevronLeft, Package } from 'lucide-react';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (serviceType: ServiceType) => void;
  onTrackOrder: (order: Order) => void;
}

const categoryNames: Record<ServiceType, string> = {
  cement: 'إسمنت',
  steel: 'حديد',
  bricks: 'طوب وبلوك',
  sand: 'رمل وزلط',
  concrete: 'خرسانة جاهزة',
  insulation: 'مواد عزل'
};

const categoryIcons: Record<ServiceType, string> = {
  cement: '🏗️',
  steel: '⚙️',
  bricks: '🧱',
  sand: '⛰️',
  concrete: '🏭',
  insulation: '🛡️'
};

export function OrderHistory({ orders, onTrackOrder }: OrderHistoryProps) {
  const getStatusText = (status: Order['status']) => {
    const statusMap = {
      'pending': 'قيد المراجعة',
      'confirmed': 'تم التأكيد',
      'preparing': 'قيد التحضير',
      'shipping': 'قيد التوصيل',
      'delivered': 'تم التوصيل',
      'cancelled': 'ملغي'
    };
    return statusMap[status];
  };

  const getStatusColor = (status: Order['status']) => {
    const colorMap = {
      'pending': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'confirmed': 'bg-blue-100 text-blue-800 border-blue-200',
      'preparing': 'bg-purple-100 text-purple-800 border-purple-200',
      'shipping': 'bg-orange-100 text-orange-800 border-orange-200',
      'delivered': 'bg-green-100 text-green-800 border-green-200',
      'cancelled': 'bg-red-100 text-red-800 border-red-200'
    };
    return colorMap[status];
  };

  const sortedOrders = [...orders].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-600 via-amber-600 to-orange-700 text-white pt-6 pb-6 px-4 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 translate-y-16 blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg">
              <ClipboardList className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">سجل الطلبات</h1>
              <p className="text-amber-100 text-sm">جميع طلباتك السابقة</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 mt-6">
        {sortedOrders.length > 0 ? (
          <div className="space-y-4">
            {sortedOrders.map((order) => (
              <div
                key={order.id}
                onClick={() => onTrackOrder(order)}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer border border-gray-100"
              >
                {/* Order Header */}
                <div className="bg-gradient-to-r from-orange-500 to-amber-600 p-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 -translate-y-16 blur-2xl"></div>
                  
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                        <span className="text-2xl">{categoryIcons[order.category]}</span>
                      </div>
                      <div>
                        <p className="text-white font-bold">طلب #{order.id.slice(0, 12)}</p>
                        <p className="text-white/80 text-xs">
                          {new Date(order.createdAt).toLocaleDateString('ar-SA', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                    <ChevronLeft className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Order Details */}
                <div className="p-4 space-y-3">
                  {/* Category & Status */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      {categoryNames[order.category]}
                    </span>
                    <span className={`text-xs px-3 py-1.5 rounded-full font-medium border ${getStatusColor(order.status)}`}>
                      {getStatusText(order.status)}
                    </span>
                  </div>

                  {/* Items */}
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-600 mb-2">المنتجات:</p>
                    <div className="space-y-1">
                      {order.items.map((item, index) => (
                        <p key={index} className="text-sm text-gray-800">
                          • {item.name} - {item.quantity} {item.unit}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-2">
                    <span className="text-gray-500 text-xs mt-0.5">📍</span>
                    <p className="text-sm text-gray-600 flex-1">
                      {order.deliveryAddress}
                    </p>
                  </div>

                  {/* Delivery Info */}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">
                      📅 {new Date(order.deliveryDate).toLocaleDateString('ar-SA')}
                    </span>
                    <span className="text-gray-600">
                      🕐 {order.deliveryTime}
                    </span>
                  </div>

                  {/* Total */}
                  <div className="pt-3 border-t border-gray-200 flex items-center justify-between">
                    <span className="text-gray-700 font-medium">الإجمالي:</span>
                    <span className="text-orange-600 font-bold text-lg">
                      {order.grandTotal.toFixed(2)} ريال
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-8 text-center shadow-md border border-gray-100 mt-8">
            <div className="w-20 h-20 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Package className="w-10 h-10 text-orange-600" />
            </div>
            <h3 className="text-gray-800 font-bold mb-2">لا توجد طلبات</h3>
            <p className="text-gray-600 text-sm">
              لم تقم بإنشاء أي طلبات بعد
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
