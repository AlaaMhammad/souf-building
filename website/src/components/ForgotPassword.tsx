import { useState } from 'react';
import { Construction } from 'lucide-react';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // محاكاة إرسال البريد الإلكتروني
    setTimeout(() => {
      setSubmitted(true);
    }, 500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-900 via-amber-900 to-orange-900 flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-500/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-md w-full bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20 relative z-10">
          <div className="text-center mb-6">
            <div className="inline-block bg-green-100 p-6 rounded-full mb-4">
              <span className="text-5xl">✅</span>
            </div>
            <h2 className="text-gray-800 mb-2">تم الإرسال بنجاح</h2>
            <p className="text-gray-600">
              تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني
            </p>
          </div>
          <button
            onClick={onBack}
            className="w-full bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 hover:from-orange-700 hover:via-amber-700 hover:to-orange-800 text-white rounded-2xl py-4 transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
          >
            العودة لتسجيل الدخول
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-900 via-amber-900 to-orange-900 flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-md w-full relative z-10">
        <button
          onClick={onBack}
          className="mb-4 text-amber-200 hover:text-white flex items-center gap-2 transition-colors"
        >
          <span>→</span>
          رجوع
        </button>

        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl shadow-lg mb-4">
              <Construction className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>
            <h2 className="text-gray-800 mb-2">استعادة كلمة المرور</h2>
            <p className="text-gray-600">أدخل بريدك الإلكتروني لاستعادة حسابك</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm text-gray-700 mb-2 pr-1">البريد الإلكتروني</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full bg-gray-50/50 backdrop-blur-sm rounded-2xl py-4 px-5 border-2 border-gray-200 focus:border-orange-500 focus:bg-white focus:outline-none transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 hover:from-orange-700 hover:via-amber-700 hover:to-orange-800 text-white rounded-2xl py-4 px-6 transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
            >
              إرسال رابط الاستعادة
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500">
              سيتم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني خلال دقائق
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}