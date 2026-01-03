'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Store, Phone, MapPin, Star, Calendar, Package, Shield, TrendingUp, Users, CheckCircle, Menu, X } from 'lucide-react';

// داده‌های 20 فروشگاه
const stores = [
  {
    id: 1,
    name: 'فروشگاه زنجیره‌ای رفاه',
    owner: 'محمد رضایی',
    city: 'تهران',
    address: 'تهران، خیابان ولیعصر، پلاک 1234',
    phone: '021-88776655',
    description: 'یکی از بزرگترین فروشگاه‌های زنجیره‌ای شمال تهران با بیش از 15 سال سابقه',
    image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600',
    rating: 4.8,
    joinedDate: '1398/05/12',
    category: 'سوپرمارکت'
  },
  {
    id: 2,
    name: 'هایپرمارکت شهروند',
    owner: 'علی احمدی',
    city: 'اصفهان',
    address: 'اصفهان، خیابان چهارباغ، مجتمع پارک',
    phone: '031-33445566',
    description: 'هایپرمارکت مدرن با گستره وسیعی از محصولات باکیفیت',
    image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=600',
    rating: 4.6,
    joinedDate: '1399/02/20',
    category: 'هایپرمارکت'
  },
  {
    id: 3,
    name: 'سوپرمارکت سپهر',
    owner: 'حسین کریمی',
    city: 'مشهد',
    address: 'مشهد، بلوار وکیل آباد، نبش کوچه 15',
    phone: '051-37778899',
    description: 'فروشگاه محلی با خدمات عالی و قیمت‌های مناسب',
    image: 'https://images.unsplash.com/photo-1601598851547-4302969d0614?w=600',
    rating: 4.7,
    joinedDate: '1397/11/05',
    category: 'سوپرمارکت'
  },
  {
    id: 4,
    name: 'فروشگاه مهر',
    owner: 'فاطمه موسوی',
    city: 'شیراز',
    address: 'شیراز، خیابان زند، روبروی پارک',
    phone: '071-32223344',
    description: 'فروشگاه خانوادگی با محصولات ارگانیک و سالم',
    image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=600',
    rating: 4.9,
    joinedDate: '1400/03/18',
    category: 'خواربار فروشی'
  },
  {
    id: 5,
    name: 'مارکت بزرگ آریا',
    owner: 'رضا نوری',
    city: 'تبریز',
    address: 'تبریز، خیابان امام، جنب میدان ساعت',
    phone: '041-34556677',
    description: 'بزرگترین مارکت شمال غرب کشور',
    image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=600',
    rating: 4.5,
    joinedDate: '1396/08/22',
    category: 'هایپرمارکت'
  },
  {
    id: 6,
    name: 'فروشگاه برکت',
    owner: 'سعید حسینی',
    city: 'کرج',
    address: 'کرج، میدان آزادگان، مجتمع تجاری',
    phone: '026-34567890',
    description: 'فروشگاه معتبر با بیش از 10 سال تجربه',
    image: 'https://images.unsplash.com/photo-1555529902-5261145633bf?w=600',
    rating: 4.4,
    joinedDate: '1398/09/14',
    category: 'سوپرمارکت'
  },
  {
    id: 7,
    name: 'هایپرمارکت پردیس',
    owner: 'مهدی صادقی',
    city: 'کرمان',
    address: 'کرمان، بلوار جمهوری، پلاک 890',
    phone: '034-32445566',
    description: 'مرکز خرید مدرن با تنوع بالای محصولات',
    image: 'https://images.unsplash.com/photo-1609840114035-3c981960b257?w=600',
    rating: 4.6,
    joinedDate: '1399/06/11',
    category: 'هایپرمارکت'
  },
  {
    id: 8,
    name: 'سوپرمارکت آسمان',
    owner: 'نرگس امینی',
    city: 'اهواز',
    address: 'اهواز، خیابان کیانپارس، کوچه 8',
    phone: '061-33778899',
    description: 'فروشگاه مدرن با امکانات پیشرفته',
    image: 'https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?w=600',
    rating: 4.3,
    joinedDate: '1400/01/25',
    category: 'سوپرمارکت'
  },
  {
    id: 9,
    name: 'مجتمع خرید نور',
    owner: 'امیر محمدی',
    city: 'رشت',
    address: 'رشت، خیابان امام خمینی، نبش گلسار',
    phone: '013-33224455',
    description: 'مجتمع تجاری بزرگ با خدمات کامل',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600',
    rating: 4.7,
    joinedDate: '1397/04/09',
    category: 'مجتمع تجاری'
  },
  {
    id: 10,
    name: 'فروشگاه امید',
    owner: 'زهرا کاظمی',
    city: 'قم',
    address: 'قم، خیابان معلم، روبروی حرم',
    phone: '025-37889900',
    description: 'فروشگاه قدیمی و معتبر شهر قم',
    image: 'https://images.unsplash.com/photo-1580913428023-2c44c3b3f0ca?w=600',
    rating: 4.8,
    joinedDate: '1395/12/17',
    category: 'خواربار فروشی'
  },
  {
    id: 11,
    name: 'هایپراستار خزر',
    owner: 'بابک رستمی',
    city: 'ساری',
    address: 'ساری، بلوار پاسداران، مجتمع ستاره',
    phone: '011-33556677',
    description: 'هایپرمارکت جدید با استانداردهای اروپایی',
    image: 'https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67e?w=600',
    rating: 4.5,
    joinedDate: '1400/07/03',
    category: 'هایپرمارکت'
  },
  {
    id: 12,
    name: 'سوپرمارکت فردوس',
    owner: 'حمید نجفی',
    city: 'یزد',
    address: 'یزد، میدان امیرچخماق، کوچه 12',
    phone: '035-36778899',
    description: 'فروشگاه با کیفیت و قیمت مناسب',
    image: 'https://images.unsplash.com/photo-1561715276-a2d087060f1d?w=600',
    rating: 4.6,
    joinedDate: '1398/10/21',
    category: 'سوپرمارکت'
  },
  {
    id: 13,
    name: 'مارکت زنجیره‌ای پارسیان',
    owner: 'محسن اکبری',
    city: 'کرمانشاه',
    address: 'کرمانشاه، خیابان شریعتی، پلاک 567',
    phone: '083-38223344',
    description: 'شبکه فروشگاهی معتبر با شعب متعدد',
    image: 'https://images.unsplash.com/photo-1601599561213-832382fd07ba?w=600',
    rating: 4.4,
    joinedDate: '1399/05/08',
    category: 'زنجیره‌ای'
  },
  {
    id: 14,
    name: 'فروشگاه دانا',
    owner: 'سمیرا جعفری',
    city: 'ارومیه',
    address: 'ارومیه، خیابان امام، جنب پارک',
    phone: '044-32556677',
    description: 'فروشگاه مدرن با محیطی دلنشین',
    image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600',
    rating: 4.7,
    joinedDate: '1400/02/19',
    category: 'سوپرمارکت'
  },
  {
    id: 15,
    name: 'هایپرمارکت گلستان',
    owner: 'جواد میرزایی',
    city: 'زاهدان',
    address: 'زاهدان، میدان آزادی، مجتمع تجاری',
    phone: '054-33889900',
    description: 'بزرگترین فروشگاه استان سیستان',
    image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=600',
    rating: 4.5,
    joinedDate: '1397/07/15',
    category: 'هایپرمارکت'
  },
  {
    id: 16,
    name: 'سوپرمارکت شادی',
    owner: 'پریسا رحیمی',
    city: 'همدان',
    address: 'همدان، بلوار ارم، کوچه 22',
    phone: '081-38445566',
    description: 'فروشگاه خانوادگی با قیمت‌های رقابتی',
    image: 'https://images.unsplash.com/photo-1601598851547-4302969d0614?w=600',
    rating: 4.8,
    joinedDate: '1396/11/30',
    category: 'خواربار فروشی'
  },
  {
    id: 17,
    name: 'مارکت بزرگ کوثر',
    owner: 'احسان باقری',
    city: 'بوشهر',
    address: 'بوشهر، خیابان امام خمینی، نبش کوچه 7',
    phone: '077-33667788',
    description: 'مارکت مدرن ساحلی با تنوع کالا',
    image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=600',
    rating: 4.6,
    joinedDate: '1399/08/12',
    category: 'سوپرمارکت'
  },
  {
    id: 18,
    name: 'فروشگاه آینده',
    owner: 'لیلا حسنی',
    city: 'قزوین',
    address: 'قزوین، میدان آزادی، مجتمع مرکزی',
    phone: '028-33778899',
    description: 'فروشگاه نوین با خدمات آنلاین',
    image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=600',
    rating: 4.7,
    joinedDate: '1400/04/27',
    category: 'سوپرمارکت'
  },
  {
    id: 19,
    name: 'هایپرمارکت سرو',
    owner: 'مصطفی فتحی',
    city: 'بندرعباس',
    address: 'بندرعباس، خیابان طالقانی، پلاک 345',
    phone: '076-33224455',
    description: 'هایپرمارکت بزرگ جنوب کشور',
    image: 'https://images.unsplash.com/photo-1555529902-5261145633bf?w=600',
    rating: 4.5,
    joinedDate: '1398/03/06',
    category: 'هایپرمارکت'
  },
  {
    id: 20,
    name: 'سوپرمارکت ستاره',
    owner: 'مریم صالحی',
    city: 'اردبیل',
    address: 'اردبیل، خیابان امام، روبروی پارک شهر',
    phone: '045-33556677',
    description: 'فروشگاه معتبر با سابقه درخشان',
    image: 'https://images.unsplash.com/photo-1609840114035-3c981960b257?w=600',
    rating: 4.9,
    joinedDate: '1395/09/11',
    category: 'سوپرمارکت'
  }
];

export default function LandingPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showAllStores, setShowAllStores] = useState(false);
  const [selectedStore, setSelectedStore] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const slidesToShow = 3;
  const maxSlide = Math.ceil(stores.length / slidesToShow) - 1;

  const nextSlide = () => {
    setCurrentSlide(prev => (prev >= maxSlide ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev <= 0 ? maxSlide : prev - 1));
  };

  const visibleStores = stores.slice(
    currentSlide * slidesToShow,
    (currentSlide + 1) * slidesToShow
  );

  if (selectedStore) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {/* Navbar */}
        <nav className="bg-white shadow-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center gap-3">
                <Package className="w-8 h-8 text-blue-600" />
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  توليدات ملی
                </span>
              </div>
              <div className="hidden md:flex gap-8">
                <a href="#" className="text-gray-700 hover:text-blue-600 font-semibold transition">خانه</a>
                <a href="#products" className="text-gray-700 hover:text-blue-600 font-semibold transition">محصولات</a>
                <a href="#stores" className="text-gray-700 hover:text-blue-600 font-semibold transition">فروشگاه‌ها</a>
                <a href="#about" className="text-gray-700 hover:text-blue-600 font-semibold transition">درباره ما</a>
                <a href="#contact" className="text-gray-700 hover:text-blue-600 font-semibold transition">تماس</a>
              </div>
              <button
                onClick={() => setSelectedStore(null)}
                className="hidden md:block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                بازگشت
              </button>
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-gray-700" />
                ) : (
                  <Menu className="w-6 h-6 text-gray-700" />
                )}
              </button>
            </div>
            
            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <div className="md:hidden py-4 border-t">
                <div className="flex flex-col gap-4">
                  <a href="#" className="text-gray-700 hover:text-blue-600 font-semibold transition px-4 py-2">خانه</a>
                  <a href="#products" className="text-gray-700 hover:text-blue-600 font-semibold transition px-4 py-2">محصولات</a>
                  <a href="#stores" className="text-gray-700 hover:text-blue-600 font-semibold transition px-4 py-2">فروشگاه‌ها</a>
                  <a href="#about" className="text-gray-700 hover:text-blue-600 font-semibold transition px-4 py-2">درباره ما</a>
                  <a href="#contact" className="text-gray-700 hover:text-blue-600 font-semibold transition px-4 py-2">تماس</a>
                  <button
                    onClick={() => setSelectedStore(null)}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition mx-4"
                  >
                    بازگشت
                  </button>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Store Detail */}
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="relative h-80">
              <img
                src={selectedStore.image}
                alt={selectedStore.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-8 right-8 text-white">
                <h1 className="text-4xl font-bold mb-2">{selectedStore.name}</h1>
                <div className="flex items-center gap-2">
                  <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                  <span className="text-xl font-semibold">{selectedStore.rating}</span>
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">اطلاعات فروشگاه</h2>
                  
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-blue-600 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500">مالک</p>
                      <p className="font-semibold text-gray-800">{selectedStore.owner}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-blue-600 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500">آدرس</p>
                      <p className="font-semibold text-gray-800">{selectedStore.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-blue-600 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500">تلفن</p>
                      <p className="font-semibold text-gray-800" dir="ltr">{selectedStore.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Store className="w-5 h-5 text-blue-600 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500">دسته‌بندی</p>
                      <p className="font-semibold text-gray-800">{selectedStore.category}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-blue-600 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500">تاریخ عضویت</p>
                      <p className="font-semibold text-gray-800">{selectedStore.joinedDate}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">درباره فروشگاه</h2>
                  <p className="text-gray-700 leading-8 text-justify">
                    {selectedStore.description}
                  </p>
                  
                  <div className="mt-6 p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl">
                    <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      مزایای همکاری
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        کیفیت بالای محصولات
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        قیمت‌های رقابتی
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        پشتیبانی ۲۴ ساعته
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        تحویل به موقع
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-6 border-t">
                <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold hover:shadow-xl transition">
                  تماس با فروشگاه
                </button>
                <button className="flex-1 border-2 border-blue-600 text-blue-600 py-4 rounded-xl font-bold hover:bg-blue-50 transition">
                  مشاهده موقعیت روی نقشه
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showAllStores) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {/* Navbar */}
        <nav className="bg-white shadow-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center gap-3">
                <Package className="w-8 h-8 text-blue-600" />
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  توليدات ملی
                </span>
              </div>
              <button
                onClick={() => setShowAllStores(false)}
                className="hidden md:block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                بازگشت به صفحه اصلی
              </button>
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-gray-700" />
                ) : (
                  <Menu className="w-6 h-6 text-gray-700" />
                )}
              </button>
            </div>
            
            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <div className="md:hidden py-4 border-t">
                <div className="flex flex-col gap-4">
                  <button
                    onClick={() => {
                      setShowAllStores(false);
                      setMobileMenuOpen(false);
                    }}
                    className="text-gray-700 hover:text-blue-600 font-semibold transition px-4 py-2 text-right"
                  >
                    بازگشت به صفحه اصلی
                  </button>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* All Stores */}
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              فروشگاه‌های همکار ما
            </h1>
            <p className="text-xl text-gray-600">
              بیش از {stores.length} فروشگاه معتبر به ما اعتماد کرده‌اند
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stores.map((store) => (
              <div
                key={store.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-2"
                onClick={() => setSelectedStore(store)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={store.image}
                    alt={store.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-md">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-bold text-sm">{store.rating}</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{store.name}</h3>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>{store.city}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <Store className="w-4 h-4" />
                      <span>{store.category}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <Calendar className="w-4 h-4" />
                      <span>عضو از {store.joinedDate}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {store.description}
                  </p>

                  <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition">
                    مشاهده جزئیات
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50" dir="rtl">
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <Package className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                توليدات ملی
              </span>
            </div>
            <div className="hidden md:flex gap-8">
              <a href="/" className="text-gray-700 hover:text-blue-600 font-semibold transition">خانه</a>
              <a href="#products" className="text-gray-700 hover:text-blue-600 font-semibold transition">محصولات</a>
              <a href="/stores" className="text-gray-700 hover:text-blue-600 font-semibold transition">فروشگاه‌ها</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 font-semibold transition">درباره ما</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 font-semibold transition">تماس</a>
            </div>
            <button className="hidden md:block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
              ورود / ثبت‌نام
            </button>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>
          
          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <div className="flex flex-col gap-4">
                <a href="/" className="text-gray-700 hover:text-blue-600 font-semibold transition px-4 py-2">خانه</a>
                <a href="#products" className="text-gray-700 hover:text-blue-600 font-semibold transition px-4 py-2" onClick={() => setMobileMenuOpen(false)}>محصولات</a>
                <a href="/stores" className="text-gray-700 hover:text-blue-600 font-semibold transition px-4 py-2">فروشگاه‌ها</a>
                <a href="#about" className="text-gray-700 hover:text-blue-600 font-semibold transition px-4 py-2" onClick={() => setMobileMenuOpen(false)}>درباره ما</a>
                <a href="#contact" className="text-gray-700 hover:text-blue-600 font-semibold transition px-4 py-2" onClick={() => setMobileMenuOpen(false)}>تماس</a>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition mx-4">
                  ورود / ثبت‌نام
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  محصولات باکیفیت
                </span>
                <br />
                <span className="text-gray-800">برای فروشگاه شما</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                تامین‌کننده معتبر محصولات ملی با بیش از 15 سال سابقه درخشان.
                کیفیت برتر، قیمت مناسب و خدمات حرفه‌ای
              </p>
              <div className="flex gap-4">
                <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-105">
                  شروع همکاری
                </button>
                <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition">
                  مشاهده محصولات
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-3xl transform rotate-6"></div>
              <img
                src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800"
                alt="Store"
                className="relative rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-20" id="products">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">چرا توليدات ملی؟</h2>
            <p className="text-xl text-gray-600">مزایای همکاری با ما</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl hover:shadow-xl transition">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">کیفیت تضمین شده</h3>
              <p className="text-gray-600 leading-7">
                تمامی محصولات ما دارای گواهینامه‌های معتبر و تحت نظارت استاندارد هستند
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl hover:shadow-xl transition">
              <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">قیمت رقابتی</h3>
              <p className="text-gray-600 leading-7">
                بهترین قیمت‌ها با کیفیت بالا و شرایط پرداخت منعطف برای شما
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl hover:shadow-xl transition">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">پشتیبانی ۲۴/۷</h3>
              <p className="text-gray-600 leading-7">
                تیم پشتیبانی ما همیشه آماده پاسخگویی به سوالات و نیازهای شما هستند
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stores Section */}
      <div className="py-20 bg-gradient-to-br from-blue-50 to-purple-50" id="stores">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              فروشگاه‌های همکار ما
            </h2>
            <p className="text-xl text-gray-600">
              بیش از {stores.length} فروشگاه معتبر به ما اعتماد کرده‌اند
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <div className="grid md:grid-cols-3 gap-6">
                {visibleStores.map((store) => (
                  <div
                    key={store.id}
                    className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-2"
                    onClick={() => setSelectedStore(store)}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={store.image}
                        alt={store.name}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      />
                      <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-md">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-bold text-sm">{store.rating}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{store.name}</h3>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-gray-600 text-sm">
                          <MapPin className="w-4 h-4" />
                          <span>{store.city}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 text-sm">
                          <Store className="w-4 h-4" />
                          <span>{store.category}</span>
                        </div>
                      </div>

                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {store.description}
                      </p>

                      <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition">
                        مشاهده جزئیات
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Slider Controls */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white p-3 rounded-full shadow-xl hover:bg-gray-100 transition"
            >
              <ChevronLeft className="w-6 h-6 text-gray-800" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white p-3 rounded-full shadow-xl hover:bg-gray-100 transition"
            >
              <ChevronRight className="w-6 h-6 text-gray-800" />
            </button>
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => setShowAllStores(true)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-105"
            >
              مشاهده تمام فروشگاه‌ها ({stores.length})
            </button>
          </div>

          {/* Slider Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxSlide + 1 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-3 h-3 rounded-full transition ${
                  currentSlide === idx ? 'bg-blue-600 w-8' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-white text-center">
            <div>
              <div className="text-5xl font-bold mb-2">+15</div>
              <div className="text-xl opacity-90">سال سابقه</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">+{stores.length}</div>
              <div className="text-xl opacity-90">فروشگاه همکار</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">+500</div>
              <div className="text-xl opacity-90">محصول متنوع</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">98%</div>
              <div className="text-xl opacity-90">رضایت مشتریان</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Package className="w-8 h-8" />
                <span className="text-2xl font-bold">توليدات ملی</span>
              </div>
              <p className="text-gray-400 leading-7">
                تامین‌کننده معتبر محصولات با کیفیت برای فروشگاه‌های سراسر کشور
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-4">دسترسی سریع</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">خانه</a></li>
                <li><a href="#" className="hover:text-white transition">محصولات</a></li>
                <li><a href="#" className="hover:text-white transition">فروشگاه‌ها</a></li>
                <li><a href="#" className="hover:text-white transition">درباره ما</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-4">خدمات</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">پشتیبانی</a></li>
                <li><a href="#" className="hover:text-white transition">سوالات متداول</a></li>
                <li><a href="#" className="hover:text-white transition">قوانین و مقررات</a></li>
                <li><a href="#" className="hover:text-white transition">حریم خصوصی</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-4">تماس با ما</h3>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  <span dir="ltr">021-12345678</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  <span>تهران، خیابان آزادی</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© توليدات ملی. تمامی حقوق محفوظ است.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}