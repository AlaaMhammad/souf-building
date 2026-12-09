import { ArrowRight, Calendar, User, Clock, ExternalLink } from 'lucide-react';

interface BlogProps {
  onBack: () => void;
  onReadArticle: (articleId: number) => void;
}

export function Blog({ onBack, onReadArticle }: BlogProps) {
  const articles = [
    {
      id: 1,
      title: 'كيف تبني تطبيق ويب احترافي: دليل شامل من Hoska Dev',
      excerpt: 'رحلة شاملة في عالم تطوير تطبيقات الويب الحديثة، من اختيار التقنيات المناسبة إلى النشر والصيانة، بخبرة فريق Hoska Dev في تطوير أكثر من 50 تطبيق ناجح...',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=500&fit=crop',
      author: 'فريق Hoska Dev التقني',
      date: '15 ديسمبر 2024',
      readTime: '12 دقيقة',
      category: 'تطوير الويب'
    },
    {
      id: 2,
      title: 'أفضل ممارسات تطوير تطبيقات الجوال بتقنية React: خبرة Hoska Dev',
      excerpt: 'استكشف أسرار تطوير تطبيقات جوال احترافية باستخدام React Native و Expo، مع نصائح عملية من مشاريع حقيقية نفذتها Hoska Dev للعملاء في السعودية والخليج...',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop',
      author: 'فريق Hoska Dev للموبايل',
      date: '20 ديسمبر 2024',
      readTime: '15 دقيقة',
      category: 'تطبيقات الجوال'
    },
    {
      id: 3,
      title: 'التحول الرقمي في قطاع مواد البناء: رؤية تقنية من Hoska Dev',
      excerpt: 'كيف تساهم التكنولوجيا الحديثة في تطوير قطاع مواد البناء؟ تعرف على تجربة Hoska Dev في بناء منصة Souf Building ودورها في تحويل الصناعة التقليدية إلى منصة رقمية متطورة...',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=500&fit=crop',
      author: 'فريق Hoska Dev الاستشاري',
      date: '25 ديسمبر 2024',
      readTime: '10 دقائق',
      category: 'التحول الرقمي'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md shadow-md z-50 border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-700 hover:text-orange-600 font-medium transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
              رجوع للرئيسية
            </button>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">📝</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">المدونة التقنية</h1>
                <p className="text-xs text-gray-500">مقالات من فريق Hoska Dev</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-orange-600 to-amber-600 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">المدونة التقنية</h2>
          <p className="text-xl text-amber-100 max-w-3xl mx-auto">
            مقالات متخصصة في تطوير الويب والتطبيقات، مدعومة بخبرة فريق 
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-bold hover:text-yellow-300 transition-colors mx-2 underline"
            >
              Hoska Dev
            </a>
            في تحويل الأفكار إلى منتجات رقمية ناجحة
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {articles.map((article) => (
              <div
                key={article.id}
                className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all group cursor-pointer"
                onClick={() => onReadArticle(article.id)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-orange-600 text-white px-4 py-2 rounded-xl text-sm font-medium">
                    {article.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{article.excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {article.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {article.readTime}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{article.author}</span>
                    </div>
                    <button className="text-orange-600 hover:text-orange-700 font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                      اقرأ المزيد
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-4">هل لديك مشروع تقني؟</h3>
          <p className="text-xl text-gray-300 mb-8">
            فريق Hoska Dev جاهز لتحويل أفكارك إلى واقع رقمي ناجح
          </p>
          <a
            href="https://hoskadev.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl hover:shadow-2xl"
          >
            تواصل مع Hoska Dev
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Souf Building. جميع الحقوق محفوظة | تطوير بواسطة{' '}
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
      </footer>
    </div>
  );
}
