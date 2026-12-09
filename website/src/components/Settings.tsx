import { useState } from 'react';
import { ArrowRight, Bell, Globe, Shield, Download, Trash2, AlertTriangle } from 'lucide-react';

interface SettingsProps {
  onBack: () => void;
  onLogout?: () => void;
}

export function Settings({ onBack, onLogout }: SettingsProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [notifications, setNotifications] = useState({
    orders: true,
    offers: true,
    email: false
  });
  const [privacy, setPrivacy] = useState({
    location: true,
    history: true
  });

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
    if (onLogout) {
      onLogout();
    }
    
    setShowDeleteConfirm(false);
  };

  const cancelDeleteAccount = () => {
    setShowDeleteConfirm(false);
  };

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
              <span className="text-3xl">⚙️</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold">الإعدادات</h1>
              <p className="text-amber-100 text-sm">إدارة التفضيلات والخصوصية</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 mt-6 space-y-6">
        {/* Notifications */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <Bell className="w-5 h-5 text-orange-600" />
            </div>
            <h3 className="text-gray-800 font-bold">الإشعارات</h3>
          </div>
          <div className="space-y-4">
            <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
              <span className="text-sm text-gray-700">إشعارات الطلبات</span>
              <input 
                type="checkbox" 
                checked={notifications.orders}
                onChange={(e) => setNotifications({...notifications, orders: e.target.checked})}
                className="w-5 h-5 text-orange-600 rounded focus:ring-orange-500" 
              />
            </label>
            <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
              <span className="text-sm text-gray-700">إشعارات العروض والخصومات</span>
              <input 
                type="checkbox" 
                checked={notifications.offers}
                onChange={(e) => setNotifications({...notifications, offers: e.target.checked})}
                className="w-5 h-5 text-orange-600 rounded focus:ring-orange-500" 
              />
            </label>
            <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
              <span className="text-sm text-gray-700">إشعارات البريد الإلكتروني</span>
              <input 
                type="checkbox" 
                checked={notifications.email}
                onChange={(e) => setNotifications({...notifications, email: e.target.checked})}
                className="w-5 h-5 text-orange-600 rounded focus:ring-orange-500" 
              />
            </label>
          </div>
        </div>

        {/* Language */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <Globe className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-gray-800 font-bold">اللغة</h3>
          </div>
          <select className="w-full bg-gray-50 rounded-2xl py-4 px-5 border-2 border-gray-200 focus:border-orange-500 focus:outline-none transition-all">
            <option value="ar">العربية 🇸🇦</option>
            <option value="en">English 🇬🇧</option>
          </select>
        </div>

        {/* Privacy */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-gray-800 font-bold">الخصوصية والأمان</h3>
          </div>
          <div className="space-y-4">
            <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
              <span className="text-sm text-gray-700">مشاركة الموقع الجغرافي</span>
              <input 
                type="checkbox" 
                checked={privacy.location}
                onChange={(e) => setPrivacy({...privacy, location: e.target.checked})}
                className="w-5 h-5 text-orange-600 rounded focus:ring-orange-500" 
              />
            </label>
            <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
              <span className="text-sm text-gray-700">حفظ سجل الطلبات</span>
              <input 
                type="checkbox" 
                checked={privacy.history}
                onChange={(e) => setPrivacy({...privacy, history: e.target.checked})}
                className="w-5 h-5 text-orange-600 rounded focus:ring-orange-500" 
              />
            </label>
          </div>
        </div>

        {/* App Info */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-gray-800 font-bold mb-4">معلومات التطبيق</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
              <span className="text-sm text-gray-600">الإصدار</span>
              <span className="text-sm text-gray-800 font-medium">1.0.0</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
              <span className="text-sm text-gray-600">آخر تحديث</span>
              <span className="text-sm text-gray-800 font-medium">ديسمبر 2024</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
              <span className="text-sm text-gray-600">المطور</span>
              <span className="text-sm text-gray-800 font-medium">Souf Building</span>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
              <Download className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="text-gray-800 font-bold">إدارة البيانات</h3>
          </div>
          <div className="space-y-3">
            <button className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-2xl py-3 transition-all border border-gray-200 font-medium flex items-center justify-center gap-2">
              <Download className="w-4 h-4" />
              تصدير بياناتي
            </button>
            <button className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-2xl py-3 transition-all border border-gray-200 font-medium flex items-center justify-center gap-2">
              <Trash2 className="w-4 h-4" />
              مسح ذاكرة التخزين المؤقت
            </button>
          </div>
        </div>

        {/* Delete Account - Warning Section */}
        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-3xl p-6 shadow-lg border-2 border-red-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-red-200 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <h3 className="text-red-800 font-bold">منطقة خطرة</h3>
          </div>
          <p className="text-xs text-red-700 mb-4 leading-relaxed bg-white/50 rounded-xl p-3 border border-red-200">
            ⚠️ <strong>تحذير:</strong> حذف الحساب سيؤدي إلى إزالة جميع بياناتك نهائياً بما في ذلك سجل الطلبات، المعلومات الشخصية، ونقاط الولاء. هذا الإجراء لا يمكن التراجع عنه.
          </p>
          <button 
            onClick={handleDeleteAccount}
            className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-2xl py-3.5 transition-all shadow-lg hover:shadow-xl font-medium flex items-center justify-center gap-2"
          >
            <Trash2 className="w-5 h-5" />
            حذف حسابي نهائياً
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50" dir="rtl">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl animate-fadeIn">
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
    </div>
  );
}
