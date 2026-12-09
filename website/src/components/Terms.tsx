import { ArrowRight, FileText, CheckCircle, XCircle, AlertTriangle, Scale } from 'lucide-react';

interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-600 via-amber-600 to-orange-700 text-white pt-6 pb-8 px-4 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 translate-y-16 blur-2xl"></div>
        
        <button
          onClick={onBack}
          className="mb-4 text-white/90 hover:text-white flex items-center gap-2 transition-colors relative z-10"
        >
          <ArrowRight className="w-5 h-5" />
          رجوع
        </button>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg">
              <FileText className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">شروط الاستخدام</h1>
              <p className="text-amber-100 text-sm">الشروط والأحكام</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 mt-6 space-y-6">
        {/* Last Updated */}
        <div className="bg-orange-50 rounded-2xl p-4 border border-orange-200">
          <p className="text-sm text-gray-700 text-center">
            📅 آخر تحديث: ديسمبر 2024
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-orange-600" />
            </div>
            <h2 className="text-gray-800 font-bold text-lg">مرحباً بك في Souf Building</h2>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            هذه الشروط والأحكام تحكم استخدامك لخدمات Souf Building لتوريد مواد البناء بالجملة. باستخدام خدماتنا، فإنك توافق على الالتزام بهذه الشروط. يرجى قراءتها بعناية.
          </p>
        </div>

        {/* Acceptance */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="text-gray-800 font-bold text-lg">1. قبول الشروط</h2>
          </div>
          <div className="space-y-3 text-sm text-gray-600">
            <p className="leading-relaxed">
              باستخدامك لتطبيق Souf Building وخدماته، فإنك توافق على:
            </p>
            <ul className="space-y-2 pr-4">
              <li>• الالتزام بجميع الشروط والأحكام المذكورة</li>
              <li>• تقديم معلومات دقيقة وصحيحة</li>
              <li>• استخدام الخدمة بشكل قانوني ومسؤول</li>
              <li>• عدم إساءة استخدام التطبيق أو خدماته</li>
            </ul>
          </div>
        </div>

        {/* Services */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Scale className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-gray-800 font-bold text-lg">2. الخدمات المقدمة</h2>
          </div>
          <div className="space-y-3 text-sm text-gray-600">
            <p className="leading-relaxed">نقدم خدمات توريد مواد البناء بالجملة، وتشمل:</p>
            <ul className="space-y-2 pr-4">
              <li>🏗️ إسمنت بجميع الأنواع</li>
              <li>⚙️ حديد التسليح بمختلف الأقطار</li>
              <li>🧱 طوب وبلوك خرساني</li>
              <li>⛰️ رمل وزلط ومواد ردم</li>
              <li>🏭 خرسانة جاهزة (Ready Mix)</li>
              <li>🛡️ مواد العزل الحراري والمائي</li>
            </ul>
            <p className="leading-relaxed mt-3">
              نحتفظ بالحق في تعديل أو إيقاف أي خدمة دون إشعار مسبق.
            </p>
          </div>
        </div>

        {/* Orders */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-purple-600" />
            </div>
            <h2 className="text-gray-800 font-bold text-lg">3. الطلبات والتسليم</h2>
          </div>
          <div className="space-y-4 text-sm text-gray-600">
            <div>
              <h3 className="font-medium text-gray-800 mb-2">3.1 تقديم الطلب:</h3>
              <ul className="space-y-1 pr-4">
                <li>• يجب تقديم معلومات دقيقة عن عنوان التوصيل</li>
                <li>• الحد الأدنى لكل منتج يختلف حسب النوع</li>
                <li>• الأسعار قابلة للتغيير حسب السوق</li>
                <li>• يتم احتساب ضريبة القيمة المضافة 15%</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-medium text-gray-800 mb-2">3.2 التسليم:</h3>
              <ul className="space-y-1 pr-4">
                <li>• مدة التوصيل من 1-3 أيام عمل</li>
                <li>• التوصيل مجاني للطلبات فوق 10,000 ريال</li>
                <li>• يجب وجود شخص لاستلام الطلب</li>
                <li>• يجب فحص المواد عند الاستلام</li>
              </ul>
            </div>

            <div>
              <h3 className="font-medium text-gray-800 mb-2">3.3 إلغاء الطلب:</h3>
              <ul className="space-y-1 pr-4">
                <li>• يمكن إلغاء الطلب قبل التأكيد مجاناً</li>
                <li>• بعد التأكيد، قد تطبق رسوم إلغاء</li>
                <li>• لا يمكن الإلغاء بعد الشحن</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Payment */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <span className="text-2xl">💰</span>
            </div>
            <h2 className="text-gray-800 font-bold text-lg">4. الدفع والفواتير</h2>
          </div>
          <div className="space-y-3 text-sm text-gray-600">
            <ul className="space-y-2 pr-4">
              <li>• الدفع نقداً عند الاستلام فقط</li>
              <li>• يجب دفع المبلغ الكامل عند التسليم</li>
              <li>• يتم إصدار فاتورة ضريبية لكل طلب</li>
              <li>• الأسعار شاملة ضريبة القيمة المضافة</li>
              <li>• لا نقبل الشيكات أو الآجل</li>
            </ul>
          </div>
        </div>

        {/* Returns */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-orange-600" />
            </div>
            <h2 className="text-gray-800 font-bold text-lg">5. الإرجاع والاستبدال</h2>
          </div>
          <div className="space-y-3 text-sm text-gray-600">
            <p className="leading-relaxed">شروط الإرجاع والاستبدال:</p>
            <ul className="space-y-2 pr-4">
              <li>✓ يمكن رفض استلام المواد التالفة عند التسليم</li>
              <li>✓ يجب الإبلاغ عن أي عيوب فور الاستلام</li>
              <li>✓ لا يمكن إرجاع المواد بعد قبول الاستلام</li>
              <li>✓ يتم استبدال المواد المعيبة خلال 48 ساعة</li>
              <li>✓ يجب توثيق العيوب بالصور</li>
            </ul>
          </div>
        </div>

        {/* Quality */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-teal-600" />
            </div>
            <h2 className="text-gray-800 font-bold text-lg">6. الجودة والضمان</h2>
          </div>
          <div className="space-y-3 text-sm text-gray-600">
            <ul className="space-y-2 pr-4">
              <li>• جميع المواد أصلية ومعتمدة</li>
              <li>• نوفر شهادات الجودة للمنتجات</li>
              <li>• نلتزم بمعايير المواصفات السعودية</li>
              <li>• الضمان حسب نوع المادة ومدة الصلاحية</li>
            </ul>
          </div>
        </div>

        {/* Liability */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
            <h2 className="text-gray-800 font-bold text-lg">7. المسؤولية</h2>
          </div>
          <div className="space-y-3 text-sm text-gray-600">
            <p className="leading-relaxed">Souf Building غير مسؤول عن:</p>
            <ul className="space-y-2 pr-4">
              <li>• تأخير التوصيل بسبب ظروف خارجة عن إرادتنا</li>
              <li>• سوء الاستخدام أو التخزين من قبل العميل</li>
              <li>• الأضرار الناتجة عن عدم اتباع التعليمات</li>
              <li>• أخطاء في العنوان المقدم من العميل</li>
              <li>• القوة القاهرة والكوارث الطبيعية</li>
            </ul>
          </div>
        </div>

        {/* Privacy */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-gray-800 font-bold mb-3">8. الخصوصية</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            نلتزم بحماية خصوصيتك وفقاً لسياسة الخصوصية الخاصة بنا. باستخدام خدماتنا، فإنك توافق على جمع واستخدام معلوماتك كما هو موضح في سياسة الخصوصية.
          </p>
        </div>

        {/* Intellectual Property */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-gray-800 font-bold mb-3">9. الملكية الفكرية</h2>
          <div className="space-y-3 text-sm text-gray-600">
            <ul className="space-y-2 pr-4">
              <li>• جميع حقوق التطبيق محفوظة لـ Souf Building</li>
              <li>• يُمنع نسخ أو توزيع محتوى التطبيق</li>
              <li>• العلامات التجارية مملوكة لأصحابها</li>
              <li>• الاستخدام التجاري يتطلب موافقة خطية</li>
            </ul>
          </div>
        </div>

        {/* Modifications */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-gray-800 font-bold mb-3">10. تعديل الشروط</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إشعارك بالتغييرات الجوهرية عبر البريد الإلكتروني أو التطبيق. استمرارك في استخدام الخدمة بعد التعديلات يعني موافقتك على الشروط الجديدة.
          </p>
        </div>

        {/* Dispute Resolution */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-gray-800 font-bold mb-3">11. تسوية النزاعات</h2>
          <div className="space-y-3 text-sm text-gray-600">
            <p className="leading-relaxed">في حالة أي نزاع:</p>
            <ul className="space-y-2 pr-4">
              <li>• يجب التواصل مع خدمة العملاء أولاً</li>
              <li>• نسعى لحل النزاعات ودياً</li>
              <li>• تخضع الشروط لأنظمة المملكة العربية السعودية</li>
              <li>• الاختصاص للمحاكم السعودية</li>
            </ul>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-16 -translate-y-16 blur-2xl"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full translate-x-12 translate-y-12 blur-xl"></div>
          
          <div className="relative z-10">
            <h2 className="font-bold text-lg mb-3">اتصل بنا</h2>
            <p className="text-sm text-white/90 leading-relaxed mb-4">
              لأي استفسارات حول الشروط والأحكام:
            </p>
            <div className="space-y-2 text-sm">
              <p>📧 البريد: legal@soufbuilding.shop</p>
              <p>📱 الهاتف: +966 50 000 0000</p>
              <p>🌐 الموقع: http://soufbuilding.shop</p>
            </div>
          </div>
        </div>

        {/* Final Note */}
        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
          <p className="text-sm text-gray-700 text-center leading-relaxed">
            باستخدامك لخدمات Souf Building، فإنك تقر بأنك قرأت وفهمت ووافقت على جميع الشروط والأحكام المذكورة أعلاه.
          </p>
        </div>
      </div>
    </div>
  );
}
