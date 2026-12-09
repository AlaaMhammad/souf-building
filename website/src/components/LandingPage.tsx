import { useState } from 'react';
import { Star, Download, Users, Package, TrendingUp, CheckCircle, MessageSquare, Mail, Phone, MapPin, ArrowRight, ExternalLink } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onBlog: () => void;
}

export function LandingPage({ onGetStarted, onBlog }: LandingPageProps) {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setContactForm({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const reviews = [
    {
      name: 'محمد العتيبي',
      role: 'مقاول عام',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      rating: 5,
      text: 'تطبيق رائع وفّر علي الكثير من الوقت والجهد في طلب مواد البناء. الأسعار منافسة والتوصيل سريع جداً.'
    },
    {
      name: 'فهد السعيد',
      role: 'مهندس مدني',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      rating: 5,
      text: 'منصة احترافية بكل المقاييس. تتبع الطلبات لحظي والدعم الفني ممتاز. أنصح به بشدة!'
    },
    {
      name: 'عبدالله الحربي',
      role: 'صاحب شركة مقاولات',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      rating: 5,
      text: 'أفضل تطبيق لطلب مواد البناء بالجملة. أطلب احتياجات مشاريعي الكبيرة بسهولة تامة.'
    },
    {
      name: 'خالد المطيري',
      role: 'مدير مشاريع',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
      rating: 5,
      text: 'نظام الخصومات وبرنامج الولاء رائع. وفرت آلاف الريالات من خلال الطلبات المتكررة.'
    },
    {
      name: 'سعد الدوسري',
      role: 'مستثمر عقاري',
      image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop',
      rating: 5,
      text: 'التطبيق سهل الاستخدام وموثوق. جودة المواد عالية والأسعار تنافسية للغاية.'
    },
    {
      name: 'أحمد القحطاني',
      role: 'مهندس معماري',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop',
      rating: 5,
      text: 'خدمة العملاء متميزة وسرعة الاستجابة عالية. تجربة رائعة من البداية للنهاية.'
    }
  ];

  const features = [
    { icon: '🏗️', title: 'مواد بناء عالية الجودة', desc: 'نوفر أفضل أنواع مواد البناء من موردين معتمدين' },
    { icon: '⚡', title: 'طلب سريع وسهل', desc: 'اطلب احتياجاتك في دقائق معدودة من التطبيق' },
    { icon: '🚚', title: 'توصيل سريع', desc: 'خدمة توصيل احترافية لجميع مناطق المملكة' },
    { icon: '💰', title: 'أسعار تنافسية', desc: 'أفضل الأسعار في السوق مع خصومات حصرية' },
    { icon: '📱', title: 'تتبع لحظي', desc: 'تابع طلبك لحظة بلحظة حتى وصوله' },
    { icon: '🎁', title: 'برنامج ولاء', desc: 'اكسب نقاط مع كل طلب واحصل على خصومات إضافية' }
  ];

  const stats = [
    { number: '5000+', label: 'عميل راضٍ', icon: Users },
    { number: '15000+', label: 'طلب مكتمل', icon: Package },
    { number: '98%', label: 'رضا العملاء', icon: Star },
    { number: '24/7', label: 'دعم فني', icon: MessageSquare }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md shadow-md z-50 border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">🏗️</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Souf Building</h1>
                <p className="text-xs text-gray-500">توريد مواد البناء بالجملة</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={onBlog}
                className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
              >
                المدونة
              </button>
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl"
              >
                دخول التطبيق
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-100/50 to-amber-100/50 -z-10"></div>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium border border-orange-200">
                ⭐ الحل الأمثل لطلب مواد البناء
              </div>
              <h2 className="text-5xl font-bold text-gray-900 leading-tight">
                اطلب مواد البناء
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600"> بالجملة </span>
                بسهولة وسرعة
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                منصة متكاملة لطلب جميع احتياجاتك من مواد البناء مع أفضل الأسعار وخدمة توصيل سريعة لجميع مناطق المملكة
              </p>
              <div className="flex items-center gap-4">
                <button
                  onClick={onGetStarted}
                  className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center gap-2"
                >
                  ابدأ الآن مجاناً
                  <ArrowRight className="w-5 h-5" />
                </button>
                <a
                  href="#download"
                  className="bg-white hover:bg-gray-50 text-gray-800 px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-lg hover:shadow-xl border-2 border-gray-200 flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  تحميل التطبيق
                </a>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {reviews.slice(0, 4).map((review, i) => (
                      <img key={i} src={review.image} alt="" className="w-10 h-10 rounded-full border-2 border-white" />
                    ))}
                  </div>
                  <div className="text-sm">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      ))}
                    </div>
                    <p className="text-gray-600">+5000 عميل سعيد</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-amber-600 rounded-3xl blur-3xl opacity-20"></div>
              <img
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=600&fit=crop"
                alt="Building Materials"
                className="relative rounded-3xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-orange-600 to-amber-600">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-4xl font-bold text-white mb-2">{stat.number}</h3>
                <p className="text-amber-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">لماذا Souf Building؟</h2>
            <p className="text-xl text-gray-600">نوفر لك تجربة فريدة في طلب مواد البناء</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 hover:scale-105 hover:border-orange-200"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600">تعرف على تجارب عملائنا المميزة</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img src={review.image} alt={review.name} className="w-14 h-14 rounded-full border-2 border-orange-200" />
                  <div>
                    <h4 className="font-bold text-gray-900">{review.name}</h4>
                    <p className="text-sm text-gray-500">{review.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-4 bg-gradient-to-br from-orange-600 to-amber-600">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">حمّل التطبيق الآن</h2>
          <p className="text-xl text-amber-100 mb-12">متوفر قريباً على جميع المنصات</p>
          <div className="flex justify-center gap-6 flex-wrap">
            <button className="bg-black hover:bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl hover:shadow-2xl flex items-center gap-3">
              <Download className="w-6 h-6" />
              <div className="text-right">
                <div className="text-xs text-gray-300">قريباً على</div>
                <div className="text-lg">App Store</div>
              </div>
            </button>
            <button className="bg-black hover:bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl hover:shadow-2xl flex items-center gap-3">
              <Download className="w-6 h-6" />
              <div className="text-right">
                <div className="text-xs text-gray-300">قريباً على</div>
                <div className="text-lg">Google Play</div>
              </div>
            </button>
          </div>
          <div className="mt-8">
            <p className="text-amber-100 mb-4">أو جرّب النسخة التجريبية الآن</p>
            <button
              onClick={onGetStarted}
              className="bg-white hover:bg-gray-100 text-orange-600 px-10 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl hover:shadow-2xl"
            >
              تجربة النسخة التجريبية
            </button>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">تواصل معنا</h2>
            <p className="text-xl text-gray-600">نحن هنا لخدمتك، توا��ل معنا في أي وقت</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">الهاتف</h4>
                    <p className="text-gray-600">+966 50 000 0000</p>
                    <p className="text-sm text-gray-500 mt-1">السبت - الخميس: 8ص - 8م</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">البريد الإلكتروني</h4>
                    <p className="text-gray-600">support@soufbuilding.shop</p>
                    <p className="text-sm text-gray-500 mt-1">نرد خلال 24 ساعة</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">العنوان</h4>
                    <p className="text-gray-600">الرياض - حي الصناعية</p>
                    <p className="text-gray-600">طريق الدمام السريع</p>
                  </div>
                </div>
              </div>
            </div>
            <form onSubmit={handleContactSubmit} className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">الاسم</label>
                  <input
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">رقم الجوال</label>
                  <input
                    type="tel"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">الرسالة</label>
                  <textarea
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none transition-colors resize-none"
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white px-6 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl"
                >
                  {formSubmitted ? '✓ تم الإرسال بنجاح' : 'إرسال الرسالة'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Developed By Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">تم التطوير بواسطة</h3>
          <a
            href="https://hoskadev.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md px-8 py-4 rounded-2xl transition-all border border-white/20 hover:border-white/40 group"
          >
            <div className="text-3xl">💻</div>
            <div className="text-right">
              <div className="text-2xl font-bold group-hover:text-orange-400 transition-colors">Hoska Dev</div>
              <div className="text-sm text-gray-300">حلول تقنية متقدمة</div>
            </div>
            <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-orange-400 transition-colors" />
          </a>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            شركة متخصصة في تطوير تطبيقات الويب والموبايل بأحدث التقنيات العالمية. نحوّل أفكارك إلى منتجات رقمية ناجحة.
          </p>
          <div className="flex justify-center gap-6 mt-8">
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-orange-400 transition-colors"
            >
              🌐 الموقع الإلكتروني
            </a>
            <span className="text-gray-600">|</span>
            <button
              onClick={onBlog}
              className="text-gray-400 hover:text-orange-400 transition-colors"
            >
              📝 المدونة التقنية
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-amber-600 rounded-xl flex items-center justify-center">
                  <span className="text-xl">🏗️</span>
                </div>
                <span className="font-bold text-lg">Souf Building</span>
              </div>
              <p className="text-gray-400 text-sm">
                منصتك الموثوقة لطلب مواد البناء بالجملة في المملكة العربية السعودية
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button onClick={onGetStarted} className="hover:text-orange-400 transition-colors">الرئيسية</button></li>
                <li><a href="#download" className="hover:text-orange-400 transition-colors">تحميل التطبيق</a></li>
                <li><button onClick={onBlog} className="hover:text-orange-400 transition-colors">المدونة</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">خدماتنا</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>أسمنت</li>
                <li>حديد</li>
                <li>طوب</li>
                <li>رمل وخرسانة</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>support@soufbuilding.shop</li>
                <li>+966 50 000 0000</li>
                <li>الرياض، المملكة العربية السعودية</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>© 2024 Souf Building. جميع الحقوق محفوظة</p>
            <p className="mt-2">
              تطوير بواسطة{' '}
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-400 hover:text-orange-300 transition-colors font-medium"
              >
                Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
