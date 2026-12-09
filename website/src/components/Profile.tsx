import { User } from '../App';
import { UserCircle, HelpCircle, FileText, Shield, LogOut, ChevronLeft, Star, Award, Package, TrendingUp, Trash2, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onAccountInfo: () => void;
  onSettings: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function Profile({ user, onLogout, onAccountInfo, onSettings, onHelp, onPrivacy, onTerms }: ProfileProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDeleteAccount = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDeleteAccount = () => {
    // حذف جميع البيانات من localStorage
    localStorage.removeItem('soufbuilding_orders');
    localStorage.removeItem('soufbuilding_user');
    
    // إظهار رسالة تأكيد
    alert('تم حذف حسابك وجميع بياناتك بنجاح. سيتم تسجيل خروجك الآن.');
    
    // تسجيل الخروج
    onLogout();
    
    setShowDeleteConfirm(false);
  };

  const cancelDeleteAccount = () => {
    setShowDeleteConfirm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-50 pb-24" dir="rtl">
      {/* Profile Header */}
      <div className="relative bg-gradient-to-br from-orange-600 via-amber-600 to-orange-700 rounded-b-3xl p-6 mb-6 shadow-xl overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-16 -translate-x-16 blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              <img 
                src={user.photoURL || 'https://via.placeholder.com/100'} 
                alt={user.name}
                className="w-24 h-24 rounded-2xl border-4 border-white/30 shadow-xl object-cover"
              />
              <div className="absolute -bottom-2 -right-2 w-9 h-9 bg-green-500 rounded-xl border-4 border-orange-600 flex items-center justify-center shadow-lg">
                <span className="text-white text-xs font-bold">✓</span>
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-white mb-1 text-2xl font-bold">{user.name}</h2>
              <p className="text-amber-100 text-sm mb-3">{user.email}</p>
              <div className="flex items-center gap-2">
                <div className="bg-yellow-400/20 backdrop-blur-sm px-3 py-1.5 rounded-xl flex items-center gap-1.5 border border-yellow-300/20">
                  <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                  <span className="text-xs text-yellow-100 font-medium">عميل مميز</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center border border-white/20 shadow-lg">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Award className="w-5 h-5 text-white" />
              </div>
              <p className="text-white/90 text-xs mb-1">نقاط الولاء</p>
              <p className="text-2xl text-white font-bold">850</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center border border-white/20 shadow-lg">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Package className="w-5 h-5 text-white" />
              </div>
              <p className="text-white/90 text-xs mb-1">طلبات مكتملة</p>
              <p className="text-2xl text-white font-bold">6</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center border border-white/20 shadow-lg">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-2">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <p className="text-white/90 text-xs mb-1">إجمالي المشتريات</p>
              <p className="text-lg text-white font-bold">65K</p>
              <p className="text-xs text-white/70">ريال</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-6">
        {/* Quick Actions */}
        <div>
          <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2">
            <span className="text-xl">⚡</span>
            إجراءات سريعة
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={onAccountInfo}
              className="bg-white rounded-2xl p-5 shadow-md border border-gray-100 hover:shadow-xl hover:scale-105 transition-all active:scale-95"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-sm">
                <UserCircle className="w-6 h-6 text-orange-600" />
              </div>
              <p className="text-gray-800 text-sm font-medium text-center">معلومات الحساب</p>
            </button>
            
            <button 
              onClick={onHelp}
              className="bg-white rounded-2xl p-5 shadow-md border border-gray-100 hover:shadow-xl hover:scale-105 transition-all active:scale-95"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-amber-200 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-sm">
                <HelpCircle className="w-6 h-6 text-amber-600" />
              </div>
              <p className="text-gray-800 text-sm font-medium text-center">المساعدة والدعم</p>
            </button>
          </div>
        </div>

        {/* Membership Card */}
        <div className="bg-gradient-to-br from-orange-500 to-amber-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 -translate-y-16 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -translate-x-12 translate-y-12 blur-xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-amber-100 text-sm mb-1">عضوية</p>
                <h3 className="text-white font-bold text-xl">Souf Building VIP</h3>
              </div>
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                <span className="text-2xl">🏗️</span>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/90 text-sm">خصم حصري</span>
                <span className="text-white font-bold text-lg">5%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
                <div className="bg-yellow-300 h-full rounded-full" style={{ width: '85%' }}></div>
              </div>
              <p className="text-white/70 text-xs mt-2">850 نقطة - 150 نقطة للوصول للمستوى الذهبي</p>
            </div>
          </div>
        </div>

        {/* Settings Menu */}
        <div>
          <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2">
            <span className="text-xl">⚙️</span>
            الإعدادات والخصوصية
          </h3>
          <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
            <button 
              onClick={onTerms}
              className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-purple-600" />
                </div>
                <span className="text-gray-800 font-medium">الشروط والأحكام</span>
              </div>
              <ChevronLeft className="w-5 h-5 text-gray-400" />
            </button>
            
            <button 
              onClick={onPrivacy}
              className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                <span className="text-gray-800 font-medium">سياسة الخصوصية</span>
              </div>
              <ChevronLeft className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* App Info */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2">
            <span className="text-xl">ℹ️</span>
            معلومات التطبيق
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-sm">📱</span>
                <span className="text-gray-600 text-sm">الإصدار</span>
              </div>
              <span className="text-gray-800 font-medium text-sm">1.0.0</span>
            </div>
            
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-sm">🌐</span>
                <span className="text-gray-600 text-sm">الموقع الإلكتروني</span>
              </div>
              <a 
                href="http://soufbuilding.shop" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-orange-600 hover:text-orange-700 font-medium text-sm underline"
              >
                soufbuilding.shop
              </a>
            </div>
            
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-sm">📧</span>
                <span className="text-gray-600 text-sm">الدعم الفني</span>
              </div>
              <a 
                href="mailto:support@soufbuilding.shop"
                className="text-orange-600 hover:text-orange-700 font-medium text-sm"
              >
                support@soufbuilding.shop
              </a>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-gradient-to-br from-orange-100 to-amber-100 rounded-3xl p-5 border border-orange-200">
          <h3 className="text-gray-800 font-bold mb-3 flex items-center gap-2">
            <span className="text-xl">📞</span>
            تواصل معنا
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-gray-700">
              <span>📱</span>
              <span>+966 50 000 0000</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <span>🏢</span>
              <span>الرياض - حي الصناعية - طريق الدمام السريع</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <span>🕐</span>
              <span>السبت - الخميس: 8:00 صباحاً - 8:00 مساءً</span>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-2xl py-4 flex items-center justify-center gap-3 transition-all shadow-lg hover:shadow-xl font-medium transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <LogOut className="w-5 h-5" />
          <span>تسجيل الخروج</span>
        </button>

        {/* Delete Account Button */}
        <button
          onClick={handleDeleteAccount}
          className="w-full bg-white hover:bg-red-50 text-gray-600 hover:text-red-600 rounded-2xl py-4 flex items-center justify-center gap-3 transition-all border-2 border-gray-200 hover:border-red-300 font-medium transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <Trash2 className="w-5 h-5" />
          <span>حذف الحساب نهائياً</span>
        </button>

        {/* Delete Account Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" dir="rtl" onClick={cancelDeleteAccount}>
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl animate-fadeIn" onClick={(e) => e.stopPropagation()}>
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md">
                  <AlertTriangle className="w-10 h-10 text-red-600" />
                </div>
                <h3 className="text-gray-900 font-bold text-lg mb-2">تأكيد حذف الحساب</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  هل أنت متأكد تماماً من حذف حسابك؟
                </p>
              </div>

              <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 mb-6">
                <p className="text-xs text-red-800 font-bold mb-3">
                  سيتم حذف البيانات التالية نهائياً:
                </p>
                <ul className="text-xs text-red-700 space-y-2 mr-4">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                    جميع المعلومات الشخصية
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                    سجل الطلبات الكامل
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                    نقاط الولاء والعضوية
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                    الإعدادات والتفضيلات
                  </li>
                </ul>
                <div className="mt-4 bg-red-600 text-white text-xs rounded-xl p-2 text-center font-bold">
                  ⚠️ لا يمكن التراجع عن هذا الإجراء!
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={confirmDeleteAccount}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-2xl py-3.5 transition-all shadow-lg font-medium"
                >
                  نعم، احذف حسابي نهائياً
                </button>
                <button
                  onClick={cancelDeleteAccount}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl py-3.5 transition-all font-medium"
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center py-4">
          <p className="text-xs text-gray-500 mb-1">
            © 2024 Souf Building. جميع الحقوق محفوظة
          </p>
          <p className="text-xs text-gray-400">
            http://soufbuilding.shop
          </p>
          <p className="text-xs text-gray-400 mt-2">
            🏗️ توريد مواد البناء بالجملة
          </p>
        </div>
      </div>
    </div>
  );
}