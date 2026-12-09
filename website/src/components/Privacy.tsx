import { ArrowRight, Shield, Lock, Eye, FileText, AlertCircle } from 'lucide-react';

interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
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
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">سياسة الخصوصية</h1>
              <p className="text-amber-100 text-sm">نحن نحترم خصوصيتك</p>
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
            <h2 className="text-gray-800 font-bold text-lg">مقدمة</h2>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            مرحباً بك في Souf Building. نحن نلتزم بحماية خصوصيتك وبياناتك الشخصية. توضح هذه السياسة كيفية جمعنا واستخدامنا وحماية معلوماتك عند استخدام خدماتنا لتوريد مواد البناء بالجملة.
          </p>
        </div>

        {/* Data Collection */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Eye className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-gray-800 font-bold text-lg">المعلومات التي نجمعها</h2>
          </div>
          <div className="space-y-4 text-sm text-gray-600">
            <div>
              <h3 className="font-medium text-gray-800 mb-2">1. معلومات الحساب:</h3>
              <ul className="space-y-1 pr-4">
                <li>• الاسم الكامل</li>
                <li>• البريد الإلكتروني</li>
                <li>• رقم الهاتف</li>
                <li>• كلمة المرور (مشفرة)</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-medium text-gray-800 mb-2">2. معلومات الطلبات:</h3>
              <ul className="space-y-1 pr-4">
                <li>• عنوان التوصيل</li>
                <li>• تفاصيل المواد المطلوبة</li>
                <li>• تاريخ ووقت التوصيل المفضل</li>
                <li>• ملاحظات خاصة بالطلب</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-medium text-gray-800 mb-2">3. معلومات الفواتير:</h3>
              <ul className="space-y-1 pr-4">
                <li>• معلومات الدفع (نقداً)</li>
                <li>• سجل الطلبات والمشتريات</li>
                <li>• الفواتير الضريبية</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Data Usage */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="text-gray-800 font-bold text-lg">استخدام المعلومات</h2>
          </div>
          <div className="space-y-3 text-sm text-gray-600">
            <p className="font-medium text-gray-800">نستخدم معلوماتك للأغراض التالية:</p>
            <ul className="space-y-2 pr-4">
              <li>✓ معالجة وتوصيل طلبات مواد البناء</li>
              <li>✓ التواصل معك بخصوص طلباتك</li>
              <li>✓ تحسين خدماتنا وتجربة المستخدم</li>
              <li>✓ إصدار الفواتير الضريبية</li>
              <li>✓ إرسال إشعارات حول حالة الطلب</li>
              <li>✓ تقديم الدعم الفني والمساعدة</li>
              <li>✓ الالتزام بالمتطلبات القانونية</li>
            </ul>
          </div>
        </div>

        {/* Data Protection */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <Lock className="w-6 h-6 text-purple-600" />
            </div>
            <h2 className="text-gray-800 font-bold text-lg">حماية البيانات</h2>
          </div>
          <div className="space-y-3 text-sm text-gray-600">
            <p className="leading-relaxed">
              نتخذ إجراءات أمنية صارمة لحماية معلوماتك الشخصية من الوصول غير المصرح به أو التعديل أو الكشف أو التدمير:
            </p>
            <ul className="space-y-2 pr-4">
              <li>🔒 تشفير البيانات الحساسة</li>
              <li>🔒 خوادم آمنة ومحمية</li>
              <li>🔒 وصول محدود للموظفين المصرح لهم فقط</li>
              <li>🔒 مراقبة مستمرة للأنظمة الأمنية</li>
              <li>🔒 نسخ احتياطية منتظمة للبيانات</li>
            </ul>
          </div>
        </div>

        {/* Data Sharing */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-orange-600" />
            </div>
            <h2 className="text-gray-800 font-bold text-lg">مشاركة المعلومات</h2>
          </div>
          <div className="space-y-3 text-sm text-gray-600">
            <p className="leading-relaxed">
              نحن لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط في الحالات التالية:
            </p>
            <ul className="space-y-2 pr-4">
              <li>• مع شركات التوصيل لتنفيذ طلباتك</li>
              <li>• مع موردي مواد البناء لتوفير المنتجات</li>
              <li>• مع الجهات الحكومية عند الطلب القانوني</li>
              <li>• مع مقدمي الخدمات التقنية للتطبيق</li>
            </ul>
          </div>
        </div>

        {/* User Rights */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-teal-600" />
            </div>
            <h2 className="text-gray-800 font-bold text-lg">حقوقك</h2>
          </div>
          <div className="space-y-3 text-sm text-gray-600">
            <p className="leading-relaxed">لديك الحق في:</p>
            <ul className="space-y-2 pr-4">
              <li>✓ الوصول إلى معلوماتك الشخصية</li>
              <li>✓ تصحيح أو تحديث معلوماتك</li>
              <li>✓ حذف حسابك وبياناتك</li>
              <li>✓ الاعتراض على معالجة بياناتك</li>
              <li>✓ طلب نسخة من بياناتك</li>
              <li>✓ سحب موافقتك في أي وقت</li>
            </ul>
          </div>
        </div>

        {/* Cookies */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-gray-800 font-bold mb-3">ملفات تعريف الارتباط (Cookies)</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            نستخدم ملفات تعريف الارتباط لتحسين تجربتك في استخدام التطبيق، وحفظ تفضيلاتك، وتحليل استخدام الخدمة. يمكنك تعطيل ملفات تعريف الارتباط من إعدادات المتصفح.
          </p>
        </div>

        {/* Children Privacy */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-gray-800 font-bold mb-3">خصوصية الأطفال</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            خدماتنا موجهة للأشخاص البالغين فوق 18 عاماً. نحن لا نجمع معلومات شخصية من الأطفال دون سن 18 عاماً عن قصد.
          </p>
        </div>

        {/* Updates */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-gray-800 font-bold mb-3">تحديثات السياسة</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنقوم بإشعارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال إشعار في التطبيق.
          </p>
        </div>

        {/* Contact */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-16 -translate-y-16 blur-2xl"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full translate-x-12 translate-y-12 blur-xl"></div>
          
          <div className="relative z-10">
            <h2 className="font-bold text-lg mb-3">اتصل بنا</h2>
            <p className="text-sm text-white/90 leading-relaxed mb-4">
              إذا كان لديك أي أسئلة حول سياسة الخصوصية أو ممارساتنا، يرجى التواصل معنا:
            </p>
            <div className="space-y-2 text-sm">
              <p>📧 البريد الإلكتروني: privacy@soufbuilding.shop</p>
              <p>📱 الهاتف: +966 50 000 0000</p>
              <p>🌐 الموقع: http://soufbuilding.shop</p>
            </div>
          </div>
        </div>

        {/* Acceptance */}
        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
          <p className="text-sm text-gray-700 text-center leading-relaxed">
            باستخدامك لخدمات Souf Building، فإنك توافق على سياسة الخصوصية هذه وعلى جمع واستخدام معلوماتك كما هو موضح أعلاه.
          </p>
        </div>
      </div>
    </div>
  );
}
