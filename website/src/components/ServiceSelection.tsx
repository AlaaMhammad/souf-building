import { ServiceType } from '../App';
import { ArrowRight, Package, Settings as SettingsIcon, Blocks, Mountain, Factory, Shield } from 'lucide-react';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'cement' as ServiceType,
      name: 'إسمنت',
      icon: '🏗️',
      description: 'إسمنت بورتلاندي عادي وأنواع أخرى',
      color: 'from-orange-500 to-orange-600',
      features: ['إسمنت بورتلاندي', 'إسمنت أبيض', 'إسمنت مقاوم', 'تسليم سريع']
    },
    {
      id: 'steel' as ServiceType,
      name: 'حديد',
      icon: '⚙️',
      description: 'حديد تسليح بجميع الأقطار',
      color: 'from-gray-600 to-gray-700',
      features: ['حديد تسليح', 'جميع الأقطار', 'جودة عالية', 'أسعار منافسة']
    },
    {
      id: 'bricks' as ServiceType,
      name: 'طوب وبلوك',
      icon: '🧱',
      description: 'طوب أحمر وبلوك خرساني',
      color: 'from-red-600 to-red-700',
      features: ['طوب أحمر', 'بلوك خرساني', 'بلوك معزول', 'جميع الأحجام']
    },
    {
      id: 'sand' as ServiceType,
      name: 'رمل وزلط',
      icon: '⛰️',
      description: 'رمل بناء وزلط ومواد ردم',
      color: 'from-yellow-600 to-amber-700',
      features: ['رمل بناء', 'زلط', 'دفان', 'توصيل بالشاحنات']
    },
    {
      id: 'concrete' as ServiceType,
      name: 'خرسانة جاهزة',
      icon: '🏭',
      description: 'خرسانة جاهزة Ready Mix',
      color: 'from-blue-600 to-blue-700',
      features: ['خرسانة مسلحة', 'جميع الدرجات', 'مضخات خاصة', 'اختبارات معملية']
    },
    {
      id: 'insulation' as ServiceType,
      name: 'مواد عزل',
      icon: '🛡️',
      description: 'عزل حراري ومائي وصوتي',
      color: 'from-teal-600 to-teal-700',
      features: ['عزل حراري', 'عزل مائي', 'عزل صوتي', 'جميع الأنواع']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-600 via-amber-600 to-orange-700 text-white pt-6 pb-6 px-4 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 translate-y-16 blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg">
              <Package className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">اختر المنتج</h1>
              <p className="text-amber-100 text-sm">اختر نوع مواد البناء المطلوبة</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 mt-6 space-y-4">
        {services.map((service) => (
          <div
            key={service.id}
            onClick={() => onSelectService(service.id)}
            className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer group border border-gray-100"
          >
            <div className={`bg-gradient-to-r ${service.color} p-6 relative overflow-hidden`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 -translate-y-16 blur-2xl"></div>
              
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg">
                    <span className="text-4xl">{service.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-white text-xl font-bold mb-1">{service.name}</h3>
                    <p className="text-white/80 text-sm">{service.description}</p>
                  </div>
                </div>
                <ArrowRight className="w-6 h-6 text-white group-hover:-translate-x-2 transition-transform" />
              </div>
            </div>

            <div className="p-5">
              <div className="grid grid-cols-2 gap-2">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-green-500">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* Info Box */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-16 -translate-y-16 blur-2xl"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full translate-x-12 translate-y-12 blur-xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-lg">مميزات الطلب بالجملة</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-3">
                <span className="text-xl">💰</span>
                <div>
                  <p className="font-medium text-sm">خصومات على الكميات</p>
                  <p className="text-xs text-white/80">كلما زادت الكمية زاد الخصم</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-3">
                <span className="text-xl">🚚</span>
                <div>
                  <p className="font-medium text-sm">توصيل مجاني</p>
                  <p className="text-xs text-white/80">للطلبات فوق 10,000 ريال</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-3">
                <span className="text-xl">📋</span>
                <div>
                  <p className="font-medium text-sm">فواتير معتمدة</p>
                  <p className="text-xs text-white/80">فواتير ضريبية لكل طلب</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
