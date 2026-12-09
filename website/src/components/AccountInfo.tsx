import { User } from '../App';
import { useState } from 'react';
import { ArrowRight, User as UserIcon, Mail, Camera } from 'lucide-react';

interface AccountInfoProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

export function AccountInfo({ user, onBack, onUpdateUser }: AccountInfoProps) {
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    photoURL: user.photoURL || 'https://via.placeholder.com/100'
  });

  const avatarOptions = [
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
  ];

  const handleImageSelect = (imageUrl: string) => {
    setFormData({ ...formData, photoURL: imageUrl });
    setShowImagePicker(false);
  };

  const handleSave = () => {
    const updatedUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: formData.photoURL
    };
    onUpdateUser(updatedUser);
    onBack();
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
              <UserIcon className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">معلومات الحساب</h1>
              <p className="text-amber-100 text-sm">تحديث البيانات الشخصية</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 mt-6 space-y-6">
        {/* Profile Picture */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <label className="block text-gray-800 font-bold mb-4 flex items-center gap-2">
            <Camera className="w-5 h-5 text-orange-600" />
            الصورة الشخصية
          </label>
          <div className="flex items-center gap-4">
            <img 
              src={formData.photoURL} 
              alt={formData.name}
              className="w-20 h-20 rounded-2xl border-4 border-orange-100 shadow-md object-cover"
            />
            <button 
              onClick={() => setShowImagePicker(true)}
              className="flex-1 bg-gradient-to-r from-orange-100 to-amber-100 hover:from-orange-200 hover:to-amber-200 text-orange-700 rounded-xl py-3 px-4 transition-all border border-orange-200 font-medium"
            >
              تغيير الصورة
            </button>
          </div>
        </div>

        {/* Name */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <label className="block text-gray-800 font-bold mb-3 flex items-center gap-2">
            <UserIcon className="w-5 h-5 text-orange-600" />
            الاسم الكامل
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-gray-50 rounded-2xl py-4 px-5 border-2 border-gray-200 focus:border-orange-500 focus:outline-none transition-all"
            placeholder="أدخل الاسم الكامل"
          />
        </div>

        {/* Email */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <label className="block text-gray-800 font-bold mb-3 flex items-center gap-2">
            <Mail className="w-5 h-5 text-orange-600" />
            البريد الإلكتروني
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-gray-50 rounded-2xl py-4 px-5 border-2 border-gray-200 focus:border-orange-500 focus:outline-none transition-all"
            placeholder="example@soufbuilding.shop"
          />
          <p className="text-xs text-gray-500 mt-2">
            سيتم استخدام هذا البريد لتأكيد الطلبات وإرسال الفواتير
          </p>
        </div>

        {/* Info Note */}
        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
          <p className="text-sm text-gray-700 text-center">
            💡 تأكد من صحة البيانات لضمان سرعة تنفيذ طلباتك
          </p>
        </div>

        {/* Save Button */}
        <button 
          onClick={handleSave}
          className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white rounded-2xl py-4 transition-all shadow-lg hover:shadow-xl font-medium transform hover:scale-[1.02] active:scale-[0.98]"
        >
          حفظ التغييرات
        </button>
      </div>

      {/* Image Picker Modal */}
      {showImagePicker && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowImagePicker(false)}>
          <div className="bg-white rounded-3xl p-6 shadow-2xl max-w-md w-full" onClick={(e) => e.stopPropagation()} dir="rtl">
            <h3 className="text-gray-800 font-bold mb-5 text-center text-lg">اختر صورة شخصية</h3>
            <div className="grid grid-cols-4 gap-3 mb-5">
              {avatarOptions.map((url, index) => (
                <img
                  key={index}
                  src={url}
                  alt={`Avatar ${index + 1}`}
                  className="w-16 h-16 rounded-xl cursor-pointer border-3 hover:border-orange-500 transition-all hover:scale-110 shadow-md object-cover"
                  onClick={() => handleImageSelect(url)}
                />
              ))}
            </div>
            <button
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl py-3 transition-all font-medium"
              onClick={() => setShowImagePicker(false)}
            >
              إلغاء
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
