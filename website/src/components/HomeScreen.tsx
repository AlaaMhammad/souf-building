import { Order } from '../App';
import { Construction, Package, Truck, Clock, ChevronLeft, Boxes } from 'lucide-react';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
  onTrackOrder: (order: Order) => void;
}

export function HomeScreen({ onSelectService, orders, onTrackOrder }: HomeScreenProps) {
  const activeOrders = orders.filter(order => 
    order.status !== 'delivered' && order.status !== 'cancelled'
  );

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
      'pending': 'bg-yellow-100 text-yellow-800',
      'confirmed': 'bg-blue-100 text-blue-800',
      'preparing': 'bg-purple-100 text-purple-800',
      'shipping': 'bg-orange-100 text-orange-800',
      'delivered': 'bg-green-100 text-green-800',
      'cancelled': 'bg-red-100 text-red-800'
    };
    return colorMap[status];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-50 pb-24" dir="rtl">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-orange-600 via-amber-600 to-orange-700 text-white pt-6 pb-8 px-4 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 translate-y-16 blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg">
              <Construction className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Souf Building</h1>
              <p className="text-amber-100 text-sm">مواد بناء بالجملة</p>
            </div>
          </div>

          <p className="text-white/90 text-sm mb-6">
            اطلب جميع مواد البناء بأفضل الأسعار والجودة العالية مع التوصيل السريع
          </p>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onSelectService}
              className="bg-white/20 backdrop-blur-md hover:bg-white/30 rounded-2xl p-4 transition-all shadow-lg hover:shadow-xl border border-white/30"
            >
              <Package className="w-6 h-6 text-white mb-2 mx-auto" />
              <span className="text-white text-sm font-medium block">طلب جديد</span>
            </button>
            <button
              onClick={() => {}}
              className="bg-white/20 backdrop-blur-md hover:bg-white/30 rounded-2xl p-4 transition-all shadow-lg hover:shadow-xl border border-white/30"
            >
              <Truck className="w-6 h-6 text-white mb-2 mx-auto" />
              <span className="text-white text-sm font-medium block">تتبع التوصيل</span>
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 mt-6 space-y-6">
        {/* Active Orders */}
        {activeOrders.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-800 font-bold flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-600" />
                الطلبات النشطة ({activeOrders.length})
              </h3>
            </div>

            <div className="space-y-3">
              {activeOrders.map((order) => (
                <div
                  key={order.id}
                  onClick={() => onTrackOrder(order)}
                  className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-all cursor-pointer border border-gray-100"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-gray-800 font-medium mb-1">
                        طلب #{order.id.slice(0, 8)}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                      </p>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusColor(order.status)}`}>
                      {getStatusText(order.status)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">
                        {order.items.length} منتج - {order.grandTotal.toFixed(2)} ريال
                      </p>
                      <p className="text-xs text-gray-500">
                        📍 {order.deliveryAddress.slice(0, 30)}...
                      </p>
                    </div>
                    <ChevronLeft className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Categories */}
        <div>
          <h3 className="text-gray-800 font-bold mb-4">فئات المنتجات</h3>
          
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onSelectService}
              className="bg-gradient-to-br from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">🏗️</span>
              </div>
              <p className="font-medium">إسمنت</p>
              <p className="text-xs text-white/80 mt-1">جميع الأنواع</p>
            </button>

            <button
              onClick={onSelectService}
              className="bg-gradient-to-br from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">⚙️</span>
              </div>
              <p className="font-medium">حديد</p>
              <p className="text-xs text-white/80 mt-1">حديد تسليح</p>
            </button>

            <button
              onClick={onSelectService}
              className="bg-gradient-to-br from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">🧱</span>
              </div>
              <p className="font-medium">طوب وبلوك</p>
              <p className="text-xs text-white/80 mt-1">جميع الأحجام</p>
            </button>

            <button
              onClick={onSelectService}
              className="bg-gradient-to-br from-yellow-600 to-amber-700 hover:from-yellow-700 hover:to-amber-800 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">⛰️</span>
              </div>
              <p className="font-medium">رمل وزلط</p>
              <p className="text-xs text-white/80 mt-1">مواد ردم</p>
            </button>

            <button
              onClick={onSelectService}
              className="bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">🏭</span>
              </div>
              <p className="font-medium">خرسانة جاهزة</p>
              <p className="text-xs text-white/80 mt-1">Ready Mix</p>
            </button>

            <button
              onClick={onSelectService}
              className="bg-gradient-to-br from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">🛡️</span>
              </div>
              <p className="font-medium">مواد عزل</p>
              <p className="text-xs text-white/80 mt-1">حراري ومائي</p>
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-16 -translate-y-16 blur-2xl"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full translate-x-12 translate-y-12 blur-xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                <Boxes className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-lg">لماذا Souf Building؟</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-3">
                <span className="text-xl">✅</span>
                <div>
                  <p className="font-medium text-sm">جودة عالية</p>
                  <p className="text-xs text-white/80">مواد بناء أصلية ومعتمدة</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-3">
                <span className="text-xl">🚚</span>
                <div>
                  <p className="font-medium text-sm">توصيل سريع</p>
                  <p className="text-xs text-white/80">توصيل لجميع مناطق المملكة</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-3">
                <span className="text-xl">💰</span>
                <div>
                  <p className="font-medium text-sm">أسعار تنافسية</p>
                  <p className="text-xs text-white/80">أفضل الأسعار للكميات الكبيرة</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {activeOrders.length === 0 && (
          <div className="bg-white rounded-3xl p-8 text-center shadow-md border border-gray-100">
            <div className="w-20 h-20 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Package className="w-10 h-10 text-orange-600" />
            </div>
            <h3 className="text-gray-800 font-bold mb-2">لا توجد طلبات نشطة</h3>
            <p className="text-gray-600 text-sm mb-6">
              ابدأ طلبك الأول واحصل على أفضل مواد البناء
            </p>
            <button
              onClick={onSelectService}
              className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white px-8 py-3 rounded-xl transition-all shadow-lg hover:shadow-xl"
            >
              طلب الآن
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
