import { Order, ServiceType } from '../App';
import { MapPin, Calendar, Clock, Package, CheckCircle2, XCircle, Truck, AlertCircle } from 'lucide-react';

interface OrderTrackingProps {
  order: Order;
  onBack: () => void;
  onCancel: (orderId: string) => void;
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

export function OrderTracking({ order, onCancel }: OrderTrackingProps) {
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

  const getStatusSteps = () => {
    const steps = [
      { key: 'pending', label: 'قيد المراجعة', icon: AlertCircle },
      { key: 'confirmed', label: 'تم التأكيد', icon: CheckCircle2 },
      { key: 'preparing', label: 'قيد التحضير', icon: Package },
      { key: 'shipping', label: 'قيد التوصيل', icon: Truck },
      { key: 'delivered', label: 'تم التوصيل', icon: CheckCircle2 }
    ];

    if (order.status === 'cancelled') {
      return [
        { key: 'cancelled', label: 'تم الإلغاء', icon: XCircle, active: true, completed: false }
      ];
    }

    const statusOrder = ['pending', 'confirmed', 'preparing', 'shipping', 'delivered'];
    const currentIndex = statusOrder.indexOf(order.status);

    return steps.map((step, index) => ({
      ...step,
      active: index === currentIndex,
      completed: index < currentIndex
    }));
  };

  const steps = getStatusSteps();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-600 via-amber-600 to-orange-700 text-white pt-6 pb-6 px-4 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 translate-y-16 blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-3xl">{categoryIcons[order.category]}</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold">تتبع الطلب</h1>
              <p className="text-amber-100 text-sm">طلب #{order.id.slice(0, 12)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 mt-6 space-y-6">
        {/* Order Status Timeline */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-gray-800 font-bold mb-6">حالة الطلب</h3>
          
          <div className="relative">
            {order.status !== 'cancelled' && (
              <div className="absolute right-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>
            )}
            
            <div className="space-y-6">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isCompleted = step.completed;
                const isActive = step.active;
                const isCancelled = order.status === 'cancelled';

                return (
                  <div key={index} className="relative flex items-start gap-4">
                    <div className={`
                      relative z-10 w-12 h-12 rounded-xl flex items-center justify-center shadow-md
                      ${isCancelled 
                        ? 'bg-red-500' 
                        : isCompleted 
                          ? 'bg-green-500' 
                          : isActive 
                            ? 'bg-orange-500' 
                            : 'bg-gray-200'
                      }
                    `}>
                      <Icon className={`
                        w-6 h-6
                        ${isCancelled || isCompleted || isActive ? 'text-white' : 'text-gray-400'}
                      `} />
                    </div>
                    
                    <div className="flex-1 pt-2">
                      <p className={`
                        font-medium mb-1
                        ${isCancelled 
                          ? 'text-red-600' 
                          : isActive 
                            ? 'text-orange-600' 
                            : isCompleted 
                              ? 'text-green-600' 
                              : 'text-gray-400'
                        }
                      `}>
                        {step.label}
                      </p>
                      {isActive && !isCancelled && (
                        <p className="text-xs text-gray-500">
                          {new Date(order.createdAt).toLocaleDateString('ar-SA', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Order Details */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2">
            <Package className="w-5 h-5 text-orange-600" />
            تفاصيل الطلب
          </h3>

          <div className="space-y-4">
            {/* Category */}
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-600">الفئة:</span>
              <span className="text-gray-800 font-medium">{categoryNames[order.category]}</span>
            </div>

            {/* Items */}
            <div className="py-3 border-b border-gray-100">
              <p className="text-gray-600 mb-3">المنتجات:</p>
              <div className="space-y-2">
                {order.items.map((item, index) => (
                  <div key={index} className="bg-gray-50 rounded-xl p-3 flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-gray-800 font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {item.quantity} {item.unit} × {item.price.toFixed(2)} ريال
                      </p>
                    </div>
                    <p className="text-orange-600 font-bold">
                      {(item.price * item.quantity).toFixed(2)} ريال
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Totals */}
            <div className="space-y-2 py-3">
              <div className="flex justify-between text-sm text-gray-600">
                <span>المجموع الفرعي:</span>
                <span>{order.totalAmount.toFixed(2)} ريال</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>ضريبة القيمة المضافة (15%):</span>
                <span>{order.vat.toFixed(2)} ريال</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t-2 border-gray-200">
                <span className="text-gray-800">الإجمالي:</span>
                <span className="text-orange-600">{order.grandTotal.toFixed(2)} ريال</span>
              </div>
            </div>
          </div>
        </div>

        {/* Delivery Information */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-orange-600" />
            معلومات التوصيل
          </h3>

          <div className="space-y-4">
            <div className="flex items-start gap-3 bg-gray-50 rounded-xl p-4">
              <MapPin className="w-5 h-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500 mb-1">العنوان:</p>
                <p className="text-gray-800">{order.deliveryAddress}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-start gap-3 bg-gray-50 rounded-xl p-4">
                <Calendar className="w-5 h-5 text-gray-500 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500 mb-1">التاريخ:</p>
                  <p className="text-gray-800 text-sm">
                    {new Date(order.deliveryDate).toLocaleDateString('ar-SA')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-gray-50 rounded-xl p-4">
                <Clock className="w-5 h-5 text-gray-500 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500 mb-1">الوقت:</p>
                  <p className="text-gray-800 text-sm">{order.deliveryTime}</p>
                </div>
              </div>
            </div>

            {order.notes && (
              <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
                <p className="text-xs text-amber-700 mb-1">ملاحظات:</p>
                <p className="text-gray-800 text-sm">{order.notes}</p>
              </div>
            )}
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-16 -translate-y-16 blur-2xl"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full translate-x-12 translate-y-12 blur-xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">💰</span>
              <h3 className="font-bold text-lg">طريقة الدفع</h3>
            </div>
            <p className="text-white/90">
              الدفع عند الاستلام نقداً ({order.grandTotal.toFixed(2)} ريال)
            </p>
          </div>
        </div>

        {/* Cancel Button */}
        {order.status !== 'delivered' && order.status !== 'cancelled' && (
          <button
            onClick={() => {
              if (confirm('هل أنت متأكد من إلغاء هذا الطلب؟')) {
                onCancel(order.id);
              }
            }}
            className="w-full bg-red-50 hover:bg-red-100 text-red-600 rounded-2xl py-4 transition-all border-2 border-red-200"
          >
            إلغاء الطلب
          </button>
        )}
      </div>
    </div>
  );
}
