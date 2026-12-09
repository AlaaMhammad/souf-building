import { User } from '../App';
import { useState } from 'react';
import { Construction } from 'lucide-react';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!acceptTerms) {
      alert('يجب الموافقة على شروط الاستخدام وسياسة الخصوصية للمتابعة');
      return;
    }
    
    if (password !== confirmPassword) {
      alert('كلمة المرور غير متطابقة');
      return;
    }

    if (password.length < 6) {
      alert('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    const newUser: User = {
      name: name,
      email: email,
      photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
    };
    
    setTimeout(() => {
      onSignUp(newUser);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-900 via-amber-900 to-orange-900 flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
      {/* Background decorative elements */}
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
            <h2 className="text-gray-800 mb-2">إنشاء حساب جديد</h2>
            <p className="text-gray-600">انضم إلى Souf Building واطلب مواد البناء بالجملة</p>
          </div>

          <form onSubmit={handleSignUp} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 pr-1">الاسم الكامل</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="أدخل اسمك الكامل"
                className="w-full bg-gray-50/50 backdrop-blur-sm rounded-2xl py-4 px-5 border-2 border-gray-200 focus:border-orange-500 focus:bg-white focus:outline-none transition-all"
              />
            </div>

            {/* Email */}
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

            {/* Password */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 pr-1">كلمة المرور</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-gray-50/50 backdrop-blur-sm rounded-2xl py-4 px-5 border-2 border-gray-200 focus:border-orange-500 focus:bg-white focus:outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 pr-1">تأكيد كلمة المرور</label>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gray-50/50 backdrop-blur-sm rounded-2xl py-4 px-5 border-2 border-gray-200 focus:border-orange-500 focus:bg-white focus:outline-none transition-all"
              />
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                required
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="mt-1 w-5 h-5 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
              />
              <label htmlFor="terms" className="text-sm text-gray-700">
                أوافق على{' '}
                <span className="text-orange-600 hover:text-orange-700 cursor-pointer">
                  <button type="button" onClick={onTerms} className="underline">
                    شروط الاستخدام
                  </button>
                  {' '}و{' '}
                  <button type="button" onClick={onPrivacy} className="underline">
                    سياسة الخصوصية
                  </button>
                  {' '}الخاصة بـ Souf Building *
                </span>
              </label>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-600 via-orange-700 to-amber-700 hover:from-orange-700 hover:via-orange-800 hover:to-amber-800 text-white rounded-2xl py-4 px-6 transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
            >
              إنشاء حساب
            </button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-xs text-gray-500">
              بإنشاء حساب، أنت تقر بأن عمرك 18 عاماً أو أكثر
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}