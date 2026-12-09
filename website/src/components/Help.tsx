import { ArrowRight, HelpCircle, Phone, Mail, MessageCircle, Clock, MapPin } from 'lucide-react';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const faqs = [
    {
      question: 'كيف يمكنني طلب مواد البناء؟',
      answer: 'يمكنك طلب مواد البناء من خلال اختيار الفئة المطلوبة (إسمنت، حديد، طوب، إلخ)، ثم إضافة المنتجات للسلة وتحديد عنوان التوصيل والوقت المناسب.'
    },
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'حالياً نقبل الدفع نقداً عند الاستلام فقط. سيقوم مندوب التوصيل بتحصيل المبلغ عند تسليم المواد.'
    },
    {
      question: 'كم يستغرق توصيل الطلب؟',
      answer: 'عادةً يتم توصيل الطلبات خلال 1-3 أيام عمل من تاريخ الطلب حسب المنطقة والكمية المطلوبة.'
    },
    {
      question: 'هل يوجد حد أدنى للطلب؟',
      answer: 'نعم، كل منتج له حد أدنى للطلب يختلف حسب نوع المادة. على سبيل المثال: الإسمنت (10 أكياس)، الحديد (1 طن)، إلخ.'
    },
    {
      question: 'هل يشمل السعر التوصيل؟',
      answer: 'التوصيل مجاني للطلبات فوق 10,000 ريال. للطلبات الأقل، يتم احتساب رسوم توصيل حسب المسافة والكمية.'
    },
    {
      question: 'هل يمكنني إلغاء أو تعديل الطلب؟',
      answer: 'يمكنك إلغاء الطلب قبل تأكيده من فريقنا. بعد التأكيد، يرجى التواصل معنا مباشرة لتعديل أو إلغاء الطلب.'
    },
    {
      question: 'هل المنتجات أصلية ومعتمدة؟',
      answer: 'نعم، جميع منتجاتنا أصلية ومعتمدة من الجهات المختصة وتأتي مع شهادات الجودة اللازمة.'
    },
    {
      question: 'كيف أتتبع طلبي؟',
      answer: 'يمكنك تتبع طلبك من خلال قسم "طلباتي" في التطبيق، حيث ستجد حالة الطلب محدثة مع جميع التفاصيل.'
    },
    {
      question: 'ماذا لو كانت المواد تالفة عند التوصيل؟',
      answer: 'في حالة وجود أي تلف أو عيب في المواد عند التوصيل، يرجى عدم استلام الطلب والتواصل معنا فوراً لترتيب الاستبدال.'
    },
    {
      question: 'هل تقدمون خدمة التنزيل؟',
      answer: 'نعم، لدينا معدات تنزيل للطلبات الكبيرة (حديد، إسمنت كميات كبيرة). يرجى ذكر ذلك في ملاحظات الطلب.'
    }
  ];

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
              <HelpCircle className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">المساعدة والدعم</h1>
              <p className="text-amber-100 text-sm">نحن هنا لمساعدتك</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 mt-6 space-y-6">
        {/* Contact Cards */}
        <div className="grid grid-cols-1 gap-3">
          <a
            href="tel:+966500000000"
            className="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-md">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-gray-800 font-medium mb-1">اتصل بنا</p>
              <p className="text-sm text-gray-600">+966 50 000 0000</p>
            </div>
          </a>

          <a
            href="https://wa.me/966500000000"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-500 rounded-xl flex items-center justify-center shadow-md">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-gray-800 font-medium mb-1">واتساب</p>
              <p className="text-sm text-gray-600">تواصل معنا عبر واتساب</p>
            </div>
          </a>

          <a
            href="mailto:support@soufbuilding.shop"
            className="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-md">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-gray-800 font-medium mb-1">البريد الإلكتروني</p>
              <p className="text-sm text-gray-600">support@soufbuilding.shop</p>
            </div>
          </a>
        </div>

        {/* Working Hours */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-16 -translate-y-16 blur-2xl"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full translate-x-12 translate-y-12 blur-xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-lg">أوقات العمل</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between bg-white/10 backdrop-blur-sm rounded-xl p-3">
                <span className="text-white/90">السبت - الخميس</span>
                <span className="font-medium">8:00 صباحاً - 8:00 مساءً</span>
              </div>
              <div className="flex items-center justify-between bg-white/10 backdrop-blur-sm rounded-xl p-3">
                <span className="text-white/90">الجمعة</span>
                <span className="font-medium">مغلق</span>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div>
          <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-orange-600" />
            الأسئلة الشائعة
          </h3>
          
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 group"
              >
                <summary className="p-4 cursor-pointer list-none flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <span className="text-gray-800 font-medium pr-2">{faq.question}</span>
                  <span className="text-orange-600 text-xl group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="px-4 pb-4 pt-2 text-gray-600 text-sm border-t border-gray-100 bg-gray-50">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* Location */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <MapPin className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-gray-800 font-bold">موقعنا</h3>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            المملكة العربية السعودية<br />
            الرياض - حي الصناعية<br />
            طريق الدمام السريع<br />
            مستودع رقم 45
          </p>
        </div>

        {/* Website */}
        <div className="bg-white rounded-2xl p-5 shadow-md border border-gray-100 text-center">
          <p className="text-gray-600 text-sm mb-2">تابعنا على الموقع الإلكتروني</p>
          <a 
            href="http://soufbuilding.shop" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-orange-600 hover:text-orange-700 font-medium transition-colors"
          >
            http://soufbuilding.shop
          </a>
        </div>

        {/* Note */}
        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
          <p className="text-sm text-gray-700 text-center">
            💡 فريق الدعم متاح للرد على استفساراتك خلال أوقات العمل الرسمية
          </p>
        </div>
      </div>
    </div>
  );
}
