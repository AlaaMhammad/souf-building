import { useState } from 'react';
import { ServiceType, Order, OrderItem } from '../App';
import { Plus, Minus, Trash2, Package, MapPin, Calendar, Clock } from 'lucide-react';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Order) => void;
  onCancel: () => void;
}

// قائمة المنتجات لكل فئة
const productsByCategory: Record<ServiceType, Array<{ id: string; name: string; unit: string; price: number }>> = {
  cement: [
    { id: 'c1', name: 'إسمنت بورتلاندي عادي - 50 كجم', unit: 'كيس', price: 28.5 },
    { id: 'c2', name: 'إسمنت أبيض - 50 كجم', unit: 'كيس', price: 45.0 },
    { id: 'c3', name: 'إسمنت مقاوم للكبريتات - 50 كجم', unit: 'كيس', price: 32.0 },
    { id: 'c4', name: 'إسمنت سريع الشك - 50 كجم', unit: 'كيس', price: 38.0 }
  ],
  steel: [
    { id: 's1', name: 'حديد تسليح قطر 8 ملم', unit: 'طن', price: 2900.0 },
    { id: 's2', name: 'حديد تسليح قطر 10 ملم', unit: 'طن', price: 2880.0 },
    { id: 's3', name: 'حديد تسليح قطر 12 ملم', unit: 'طن', price: 2850.0 },
    { id: 's4', name: 'حديد تسليح قطر 14 ملم', unit: 'طن', price: 2830.0 },
    { id: 's5', name: 'حديد تسليح قطر 16 ملم', unit: 'طن', price: 2800.0 },
    { id: 's6', name: 'حديد تسليح قطر 20 ملم', unit: 'طن', price: 2780.0 },
    { id: 's7', name: 'حديد تسليح قطر 25 ملم', unit: 'طن', price: 2750.0 }
  ],
  bricks: [
    { id: 'b1', name: 'طوب أحمر فخاري عادي', unit: 'قطعة', price: 0.85 },
    { id: 'b2', name: 'طوب أحمر مفرغ', unit: 'قطعة', price: 1.2 },
    { id: 'b3', name: 'بلوك خرساني مقاس 10x20x40', unit: 'قطعة', price: 2.5 },
    { id: 'b4', name: 'بلوك خرساني مقاس 15x20x40', unit: 'قطعة', price: 2.8 },
    { id: 'b5', name: 'بلوك خرساني مقاس 20x20x40', unit: 'قطعة', price: 3.2 },
    { id: 'b6', name: 'بلوك معزول حراري', unit: 'قطعة', price: 4.5 },
    { id: 'b7', name: 'طوب حراري للأفران', unit: 'قطعة', price: 6.0 }
  ],
  sand: [
    { id: 'sd1', name: 'رمل بناء نظيف', unit: 'متر مكعب', price: 120.0 },
    { id: 'sd2', name: 'رمل مغسول ناعم', unit: 'متر مكعب', price: 145.0 },
    { id: 'sd3', name: 'زلط مقاس 1/2', unit: 'متر مكعب', price: 135.0 },
    { id: 'sd4', name: 'زلط مقاس 2/4', unit: 'متر مكعب', price: 150.0 },
    { id: 'sd5', name: 'دفان (مواد ردم)', unit: 'متر مكعب', price: 85.0 },
    { id: 'sd6', name: 'بحص مغسول', unit: 'متر مكعب', price: 160.0 }
  ],
  concrete: [
    { id: 'cn1', name: 'خرسانة جاهزة درجة 250', unit: 'متر مكعب', price: 245.0 },
    { id: 'cn2', name: 'خرسانة جاهزة درجة 300', unit: 'متر مكعب', price: 265.0 },
    { id: 'cn3', name: 'خرسانة جاهزة درجة 350', unit: 'متر مكعب', price: 285.0 },
    { id: 'cn4', name: 'خرسانة جاهزة درجة 400', unit: 'متر مكعب', price: 310.0 },
    { id: 'cn5', name: 'خرسانة مسلحة بالألياف', unit: 'متر مكعب', price: 340.0 },
    { id: 'cn6', name: 'مضخة خرسانة 4 ساعات', unit: 'خدمة', price: 1200.0 },
    { id: 'cn7', name: 'مضخة خرسانة 8 ساعات', unit: 'خدمة', price: 2000.0 }
  ],
  insulation: [
    { id: 'i1', name: 'عازل فوم بولي يوريثان - لوح', unit: 'لوح (2x1 متر)', price: 85.0 },
    { id: 'i2', name: 'عازل مائي بيتوميني - رول', unit: 'رول (10 متر)', price: 320.0 },
    { id: 'i3', name: 'عازل حراري فايبر جلاس', unit: 'لوح (2x1 متر)', price: 65.0 },
    { id: 'i4', name: 'عازل صوتي صوف صخري', unit: 'لوح (2x1 متر)', price: 75.0 },
    { id: 'i5', name: 'لفائف عزل أسطح', unit: 'رول (15 متر)', price: 280.0 },
    { id: 'i6', name: 'عازل حراري بولي ستايرين', unit: 'لوح (2x1 متر)', price: 55.0 },
    { id: 'i7', name: 'شريط عزل مائي', unit: 'رول (25 متر)', price: 120.0 }
  ]
};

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

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [selectedItems, setSelectedItems] = useState<OrderItem[]>([]);
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('08:00 - 12:00');
  const [notes, setNotes] = useState('');

  const products = productsByCategory[serviceType];

  const addItem = (product: typeof products[0]) => {
    const existingItem = selectedItems.find(item => item.id === product.id);
    if (existingItem) {
      setSelectedItems(selectedItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setSelectedItems([...selectedItems, {
        id: product.id,
        name: product.name,
        quantity: 1,
        unit: product.unit,
        price: product.price
      }]);
    }
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      setSelectedItems(selectedItems.filter(item => item.id !== id));
    } else {
      setSelectedItems(selectedItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const removeItem = (id: string) => {
    setSelectedItems(selectedItems.filter(item => item.id !== id));
  };

  const calculateTotal = () => {
    return selectedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const calculateVAT = () => {
    return calculateTotal() * 0.15; // ضريبة القيمة المضافة 15%
  };

  const calculateGrandTotal = () => {
    return calculateTotal() + calculateVAT();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedItems.length === 0) {
      alert('الرجاء إضافة منتج واحد على الأقل');
      return;
    }

    const order: Order = {
      id: `ORD-${Date.now()}`,
      userId: 'demo@soufbuilding.shop',
      category: serviceType,
      items: selectedItems,
      totalAmount: calculateTotal(),
      vat: calculateVAT(),
      grandTotal: calculateGrandTotal(),
      deliveryAddress,
      deliveryDate,
      deliveryTime,
      notes,
      status: 'pending',
      createdAt: new Date().toISOString(),
      paymentMethod: 'cash'
    };

    onSubmit(order);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-600 via-amber-600 to-orange-700 text-white pt-6 pb-6 px-4 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 translate-y-16 blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-3xl">{categoryIcons[serviceType]}</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold">طلب {categoryNames[serviceType]}</h1>
              <p className="text-amber-100 text-sm">اختر المنتجات المطلوبة</p>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="px-4 mt-6 space-y-6">
        {/* Available Products */}
        <div>
          <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2">
            <Package className="w-5 h-5 text-orange-600" />
            المنتجات المتاحة
          </h3>
          <div className="space-y-3">
            {products.map((product) => {
              const selectedItem = selectedItems.find(item => item.id === product.id);
              return (
                <div key={product.id} className="bg-white rounded-2xl p-4 shadow-md border border-gray-100">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <p className="text-gray-800 font-medium mb-1">{product.name}</p>
                      <p className="text-sm text-gray-600">
                        {product.price.toFixed(2)} ريال / {product.unit}
                      </p>
                    </div>
                  </div>
                  
                  {selectedItem ? (
                    <div className="flex items-center justify-between bg-orange-50 rounded-xl p-3">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, selectedItem.quantity - 1)}
                        className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-orange-600 hover:bg-orange-100 transition-colors shadow-sm"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-gray-800 font-medium">
                        {selectedItem.quantity} {product.unit}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, selectedItem.quantity + 1)}
                        className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white hover:bg-orange-700 transition-colors shadow-sm"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => addItem(product)}
                      className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white rounded-xl py-2.5 transition-all shadow-md"
                    >
                      إضافة للطلب
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Items Summary */}
        {selectedItems.length > 0 && (
          <div>
            <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-orange-600" />
              ملخص الطلب ({selectedItems.length})
            </h3>
            <div className="bg-white rounded-2xl p-4 shadow-md border border-gray-100 space-y-3">
              {selectedItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                  <div className="flex-1">
                    <p className="text-gray-800 text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-gray-600 mt-1">
                      {item.quantity} {item.unit} × {item.price.toFixed(2)} ريال
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="text-orange-600 font-bold">
                      {(item.price * item.quantity).toFixed(2)} ريال
                    </p>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              
              <div className="pt-3 border-t-2 border-gray-200 space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>المجموع الفرعي:</span>
                  <span className="font-medium">{calculateTotal().toFixed(2)} ريال</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>ضريبة القيمة المضافة (15%):</span>
                  <span className="font-medium">{calculateVAT().toFixed(2)} ريال</span>
                </div>
                <div className="flex justify-between text-lg text-gray-800 font-bold">
                  <span>الإجمالي:</span>
                  <span className="text-orange-600">{calculateGrandTotal().toFixed(2)} ريال</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Delivery Information */}
        <div>
          <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-orange-600" />
            معلومات التوصيل
          </h3>
          
          <div className="space-y-4">
            {/* Address */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">عنوان التوصيل *</label>
              <textarea
                required
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                placeholder="أدخل العنوان الكامل (المدينة، الحي، الشارع، رقم المبنى)"
                className="w-full bg-white rounded-2xl py-3 px-4 border-2 border-gray-200 focus:border-orange-500 focus:outline-none transition-all resize-none"
                rows={3}
              />
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                تاريخ التوصيل *
              </label>
              <input
                type="date"
                required
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full bg-white rounded-2xl py-3 px-4 border-2 border-gray-200 focus:border-orange-500 focus:outline-none transition-all"
              />
            </div>

            {/* Time */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                وقت التوصيل *
              </label>
              <select
                required
                value={deliveryTime}
                onChange={(e) => setDeliveryTime(e.target.value)}
                className="w-full bg-white rounded-2xl py-3 px-4 border-2 border-gray-200 focus:border-orange-500 focus:outline-none transition-all"
              >
                <option value="08:00 - 12:00">صباحاً (8:00 - 12:00)</option>
                <option value="12:00 - 16:00">ظهراً (12:00 - 16:00)</option>
                <option value="16:00 - 20:00">مساءً (16:00 - 20:00)</option>
              </select>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">ملاحظات إضافية (اختياري)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="أي ملاحظات أو تعليمات خاصة للتوصيل"
                className="w-full bg-white rounded-2xl py-3 px-4 border-2 border-gray-200 focus:border-orange-500 focus:outline-none transition-all resize-none"
                rows={2}
              />
            </div>
          </div>
        </div>

        {/* Payment Info */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-600 rounded-2xl p-5 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">💰</span>
            <h3 className="font-bold">طريقة الدفع</h3>
          </div>
          <p className="text-sm text-white/90">
            الدفع عند الاستلام نقداً - سيقوم مندوب التوصيل بتحصيل المبلغ عند التسليم
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 sticky bottom-20 pb-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-2xl py-4 transition-all shadow-md"
          >
            إلغاء
          </button>
          <button
            type="submit"
            disabled={selectedItems.length === 0}
            className="flex-1 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 disabled:from-gray-400 disabled:to-gray-500 text-white rounded-2xl py-4 transition-all shadow-lg disabled:cursor-not-allowed"
          >
            تأكيد الطلب ({calculateGrandTotal().toFixed(2)} ريال)
          </button>
        </div>
      </form>
    </div>
  );
}
