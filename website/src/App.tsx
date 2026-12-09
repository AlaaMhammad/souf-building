import { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { Blog } from './components/Blog';
import { BlogPost } from './components/BlogPost';
import { LoginScreen } from './components/LoginScreen';
import { SignUp } from './components/SignUp';
import { ForgotPassword } from './components/ForgotPassword';
import { HomeScreen } from './components/HomeScreen';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { OrderTracking } from './components/OrderTracking';
import { Profile } from './components/Profile';
import { AccountInfo } from './components/AccountInfo';
import { Settings } from './components/Settings';
import { Privacy } from './components/Privacy';
import { Terms } from './components/Terms';
import { Help } from './components/Help';
import { Home, PlusCircle, ClipboardList, User } from 'lucide-react';

export interface User {
  name: string;
  email: string;
  photoURL?: string;
}

export type ServiceType = 'cement' | 'steel' | 'bricks' | 'sand' | 'concrete' | 'insulation';

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  category: ServiceType;
  items: OrderItem[];
  totalAmount: number;
  vat: number;
  grandTotal: number;
  deliveryAddress: string;
  deliveryDate: string;
  deliveryTime: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'preparing' | 'shipping' | 'delivered' | 'cancelled';
  createdAt: string;
  paymentMethod: 'cash';
}

type Screen = 
  | 'landing-page' 
  | 'blog' 
  | 'blog-post' 
  | 'login' 
  | 'signup' 
  | 'forgot-password' 
  | 'home' 
  | 'service-selection' 
  | 'order-form'
  | 'order-history'
  | 'order-tracking'
  | 'profile'
  | 'account-info'
  | 'settings'
  | 'privacy'
  | 'terms'
  | 'help';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing-page');
  const [previousScreen, setPreviousScreen] = useState<Screen>('landing-page');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedArticleId, setSelectedArticleId] = useState<number>(1);

  // تحميل الطلبات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedOrders = localStorage.getItem('soufbuilding_orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // إنشاء طلبات وهمية للحساب التجريبي
      const demoOrders: Order[] = [
        {
          id: 'ORD-2024-001',
          userId: 'demo@soufbuilding.shop',
          category: 'cement',
          items: [
            { id: '1', name: 'إسمنت بورتلاندي - 50 كجم', quantity: 100, unit: 'كيس', price: 28.5 },
            { id: '2', name: 'إسمنت أبيض - 50 كجم', quantity: 20, unit: 'كيس', price: 45.0 }
          ],
          totalAmount: 3750,
          vat: 562.5,
          grandTotal: 4312.5,
          deliveryAddress: 'حي النخيل، شارع الملك فهد، الرياض',
          deliveryDate: '2024-12-30',
          deliveryTime: '08:00 - 12:00',
          notes: 'يرجى التوصيل في الصباح الباكر',
          status: 'shipping',
          createdAt: '2024-12-28T10:30:00',
          paymentMethod: 'cash'
        },
        {
          id: 'ORD-2024-002',
          userId: 'demo@soufbuilding.shop',
          category: 'steel',
          items: [
            { id: '3', name: 'حديد تسليح قطر 12 ملم', quantity: 5, unit: 'طن', price: 2850.0 },
            { id: '4', name: 'حديد تسليح قطر 16 ملم', quantity: 3, unit: 'طن', price: 2900.0 }
          ],
          totalAmount: 22950,
          vat: 3442.5,
          grandTotal: 26392.5,
          deliveryAddress: 'مشروع البناء الجديد، حي العليا، جدة',
          deliveryDate: '2024-12-31',
          deliveryTime: '14:00 - 18:00',
          notes: 'مطلوب رافعة للتنزيل',
          status: 'preparing',
          createdAt: '2024-12-27T14:20:00',
          paymentMethod: 'cash'
        },
        {
          id: 'ORD-2024-003',
          userId: 'demo@soufbuilding.shop',
          category: 'bricks',
          items: [
            { id: '5', name: 'طوب أحمر فخاري', quantity: 5000, unit: 'قطعة', price: 0.85 },
            { id: '6', name: 'بلوك خرساني مقاس 20x20x40', quantity: 2000, unit: 'قطعة', price: 3.2 }
          ],
          totalAmount: 10650,
          vat: 1597.5,
          grandTotal: 12247.5,
          deliveryAddress: 'موقع البناء، شارع الأمير سلطان، الدمام',
          deliveryDate: '2025-01-02',
          deliveryTime: '08:00 - 12:00',
          status: 'confirmed',
          createdAt: '2024-12-26T09:15:00',
          paymentMethod: 'cash'
        },
        {
          id: 'ORD-2024-004',
          userId: 'demo@soufbuilding.shop',
          category: 'sand',
          items: [
            { id: '7', name: 'رمل بناء نظيف', quantity: 15, unit: 'متر مكعب', price: 120.0 },
            { id: '8', name: 'زلط مقاس 2/4', quantity: 10, unit: 'متر مكعب', price: 150.0 }
          ],
          totalAmount: 3300,
          vat: 495,
          grandTotal: 3795,
          deliveryAddress: 'فيلا تحت الإنشاء، حي الملقا، الرياض',
          deliveryDate: '2024-12-29',
          deliveryTime: '10:00 - 14:00',
          status: 'delivered',
          createdAt: '2024-12-24T11:00:00',
          paymentMethod: 'cash'
        },
        {
          id: 'ORD-2024-005',
          userId: 'demo@soufbuilding.shop',
          category: 'concrete',
          items: [
            { id: '9', name: 'خرسانة جاهزة درجة 350', quantity: 25, unit: 'متر مكعب', price: 285.0 },
            { id: '10', name: 'مضخة خرسانة 4 ساعات', quantity: 1, unit: 'خدمة', price: 1200.0 }
          ],
          totalAmount: 8325,
          vat: 1248.75,
          grandTotal: 9573.75,
          deliveryAddress: 'مشروع تجاري، طريق الملك عبدالله، مكة المكرمة',
          deliveryDate: '2025-01-05',
          deliveryTime: '06:00 - 10:00',
          notes: 'يرجى التنسيق قبل الصب بـ 24 ساعة',
          status: 'pending',
          createdAt: '2024-12-28T16:45:00',
          paymentMethod: 'cash'
        },
        {
          id: 'ORD-2024-006',
          userId: 'demo@soufbuilding.shop',
          category: 'insulation',
          items: [
            { id: '11', name: 'عازل فوم بولي يوريثان', quantity: 50, unit: 'لوح', price: 85.0 },
            { id: '12', name: 'عازل مائي بيتومين', quantity: 10, unit: 'رول', price: 320.0 }
          ],
          totalAmount: 7450,
          vat: 1117.5,
          grandTotal: 8567.5,
          deliveryAddress: 'عمارة سكنية، حي الزهراء، جدة',
          deliveryDate: '2024-12-25',
          deliveryTime: '08:00 - 12:00',
          status: 'delivered',
          createdAt: '2024-12-22T13:30:00',
          paymentMethod: 'cash'
        }
      ];
      setOrders(demoOrders);
      localStorage.setItem('soufbuilding_orders', JSON.stringify(demoOrders));
    }
  }, []);

  // حفظ الطلبات في localStorage عند التغيير
  useEffect(() => {
    if (orders.length > 0) {
      localStorage.setItem('soufbuilding_orders', JSON.stringify(orders));
    }
  }, [orders]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentScreen('login');
    setSelectedService(null);
    setSelectedOrder(null);
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order-form');
  };

  const handleOrderSubmit = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    setSelectedOrder(order);
    setCurrentScreen('order-tracking');
  };

  const handleOrderSelect = (order: Order) => {
    setSelectedOrder(order);
    setCurrentScreen('order-tracking');
  };

  const handleCancelOrder = (orderId: string) => {
    setOrders(prev => 
      prev.map(order => 
        order.id === orderId 
          ? { ...order, status: 'cancelled' as const }
          : order
      )
    );
  };

  const handleUpdateUser = (updatedUser: User) => {
    setCurrentUser(updatedUser);
  };

  // بيانات الحساب التجريبي
  const DEMO_EMAIL = 'demo@soufbuilding.shop';

  // Landing Page
  if (currentScreen === 'landing-page') {
    return <LandingPage onGetStarted={() => setCurrentScreen('login')} onBlog={() => setCurrentScreen('blog')} />;
  }

  // Blog
  if (currentScreen === 'blog') {
    return (
      <Blog 
        onBack={() => setCurrentScreen('landing-page')} 
        onReadArticle={(articleId) => {
          setSelectedArticleId(articleId);
          setCurrentScreen('blog-post');
        }} 
      />
    );
  }

  // Blog Post
  if (currentScreen === 'blog-post') {
    return <BlogPost articleId={selectedArticleId} onBack={() => setCurrentScreen('blog')} />;
  }

  if (!currentUser) {
    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('login')} />;
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleLogin} 
          onBack={() => setCurrentScreen('login')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    return (
      <LoginScreen 
        onLogin={handleLogin}
        onForgotPassword={() => setCurrentScreen('forgot-password')}
        onSignUp={() => setCurrentScreen('signup')}
        onPrivacy={() => {
          setPreviousScreen('login');
          setCurrentScreen('privacy');
        }}
        onTerms={() => {
          setPreviousScreen('login');
          setCurrentScreen('terms');
        }}
        onBackToWebsite={() => setCurrentScreen('landing-page')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-50" dir="rtl">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {currentUser && (
              <img 
                src={currentUser.photoURL || 'https://via.placeholder.com/100'} 
                alt={currentUser.name}
                className="w-10 h-10 rounded-full border-2 border-orange-200"
              />
            )}
            <div>
              <span className="text-gray-800 font-medium block">{currentUser?.name}</span>
              <span className="text-xs text-gray-500">عضو نشط</span>
            </div>
          </div>
          <div className="flex gap-4">
            {currentScreen !== 'home' && (
              <button
                onClick={() => setCurrentScreen('home')}
                className="text-orange-600 hover:text-orange-700 font-medium transition-colors"
              >
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            onSelectService={() => setCurrentScreen('service-selection')}
            onViewHistory={() => setCurrentScreen('order-history')}
            onViewProfile={() => setCurrentScreen('profile')}
            orders={orders}
            onTrackOrder={handleOrderSelect}
          />
        )}
        
        {currentScreen === 'service-selection' && (
          <ServiceSelection onSelectService={handleServiceSelect} />
        )}
        
        {currentScreen === 'order-form' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'order-history' && (
          <OrderHistory orders={orders} onReorder={handleServiceSelect} onTrackOrder={handleOrderSelect} />
        )}
        
        {currentScreen === 'profile' && currentUser && (
          <Profile 
            user={currentUser} 
            onLogout={handleLogout}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onSettings={() => setCurrentScreen('settings')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && currentUser && (
          <AccountInfo user={currentUser} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'settings' && (
          <Settings onBack={() => setCurrentScreen('profile')} onLogout={handleLogout} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'order-tracking' && selectedOrder && (
          <OrderTracking onBack={() => setCurrentScreen('home')} order={selectedOrder} onCancel={handleCancelOrder} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-md mx-auto shadow-lg z-50">
        <div className="flex justify-around items-center py-2 px-3">
          <button
            onClick={() => setCurrentScreen('home')}
            className={`flex flex-col items-center gap-1.5 px-5 py-2.5 rounded-2xl transition-all relative ${
              currentScreen === 'home' 
                ? 'text-white' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {currentScreen === 'home' && (
              <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-amber-600 rounded-2xl shadow-lg"></div>
            )}
            <Home className={`w-6 h-6 relative z-10 ${currentScreen === 'home' ? 'scale-110' : ''} transition-transform`} />
            <span className="text-xs font-medium relative z-10">الرئيسية</span>
          </button>
          <button
            onClick={() => setCurrentScreen('service-selection')}
            className={`flex flex-col items-center gap-1.5 px-5 py-2.5 rounded-2xl transition-all relative ${
              currentScreen === 'service-selection' || currentScreen === 'order-form' 
                ? 'text-white' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {(currentScreen === 'service-selection' || currentScreen === 'order-form') && (
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl shadow-lg"></div>
            )}
            <PlusCircle className={`w-6 h-6 relative z-10 ${(currentScreen === 'service-selection' || currentScreen === 'order-form') ? 'scale-110' : ''} transition-transform`}/>
            <span className="text-xs font-medium relative z-10">طلب جديد</span>
          </button>
          <button
            onClick={() => setCurrentScreen('order-history')}
            className={`flex flex-col items-center gap-1.5 px-5 py-2.5 rounded-2xl transition-all relative ${
              currentScreen === 'order-history' 
                ? 'text-white' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {currentScreen === 'order-history' && (
              <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-yellow-600 rounded-2xl shadow-lg"></div>
            )}
            <ClipboardList className={`w-6 h-6 relative z-10 ${currentScreen === 'order-history' ? 'scale-110' : ''} transition-transform`}/>
            <span className="text-xs font-medium relative z-10">طلباتي</span>
          </button>
          <button
            onClick={() => setCurrentScreen('profile')}
            className={`flex flex-col items-center gap-1.5 px-5 py-2.5 rounded-2xl transition-all relative ${
              currentScreen === 'profile' 
                ? 'text-white' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {currentScreen === 'profile' && (
              <div className="absolute inset-0 bg-gradient-to-r from-orange-700 to-red-600 rounded-2xl shadow-lg"></div>
            )}
            <User className={`w-6 h-6 relative z-10 ${currentScreen === 'profile' ? 'scale-110' : ''} transition-transform`}/>
            <span className="text-xs font-medium relative z-10">الملف الشخصي</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;