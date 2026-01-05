'use client';

import { use, useState } from 'react';
import Footer from '@/components/footer';
import { Package, ArrowRight, Star, Heart, Share2, ShoppingCart, Plus, Minus, Truck, Shield, RefreshCw, Phone, Mail, MapPin, Menu, X } from 'lucide-react';
import Link from 'next/link';

export default function ProductPage({ params }) {
  // Unwrap params promise for Next.js 15+
  const unwrappedParams = use(params);
  const productId = unwrappedParams.id;
  
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // داده‌های نمونه محصول (در آینده از API می‌خونی)
  const product = {
    id: productId,
    name: 'زیتون اعلا رودبار',
    storeName: 'فروشگاه آسا مارکت',
    storeLocation: 'تهران',
    images: [
      'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=800',
      'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=800&sat=-100',
    ],
    price: 113000,
    originalPrice: 150000,
    discount: 25,
    weight: '1100 گرم',
    rating: 5,
    reviews: 72,
    inStock: true,
    minOrder: 1,
    description: 'زیتون درجه یک رودبار با بهترین کیفیت و طعم عالی. این محصول با روش سنتی و طبیعی پرورش یافته و فاقد هرگونه مواد نگهدارنده است.',
    features: [
      'کاملا طبیعی و بدون مواد نگهدارنده',
      'دارای گواهی استاندارد',
      'پرورش سنتی و ارگانیک',
      'بسته بندی بهداشتی'
    ],
    specifications: {
      'وزن': '1100 گرم',
      'نوع': 'خوراکی',
      'کشور تولید': 'ایران',
      'شهر': 'رودبار - گیلان',
      'ارسال از': 'تهران',
      'زمان ارسال': 'کمتر از 3 روز'
    }
  };

  const increaseQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > product.minOrder) {
      setQuantity(prev => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50" dir="rtl">
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition">
              <Package className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                توليدات ملی
              </span>
            </Link>
            
            <Link
              href="/"
              className="hidden md:flex items-center gap-2 text-gray-700 hover:text-blue-600 font-semibold transition"
            >
              <ArrowRight className="w-5 h-5" />
              بازگشت به صفحه اصلی
            </Link>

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
                <Link 
                  href="/" 
                  className="flex items-center gap-2 text-gray-700 hover:text-blue-600 font-semibold transition px-4 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <ArrowRight className="w-5 h-5" />
                  بازگشت به صفحه اصلی
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Product Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-blue-600">خانه</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-blue-600">محصولات</Link>
          <span>/</span>
          <span className="text-gray-800">{product.name}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Images */}
          <div>
            {/* Main Image */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-4">
              <div className="relative h-96 md:h-[500px]">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.discount > 0 && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                    {product.discount}% تخفیف
                  </div>
                )}
                {product.inStock && (
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full font-bold shadow-lg text-sm">
                    ✓ موجود
                  </div>
                )}
              </div>
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`bg-white rounded-lg overflow-hidden cursor-pointer border-2 transition ${
                      selectedImage === idx ? 'border-blue-600' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-20 object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {product.name}
              </h1>

              {/* Store Info */}
              <div className="flex items-center gap-3 mb-6 pb-6 border-b">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Package className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <Link href={`/stores/${product.storeId}`} className="font-bold text-gray-800 hover:text-blue-600">
                    {product.storeName}
                  </Link>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {product.storeLocation}
                  </p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-600">
                  {product.rating} از 5 ({product.reviews} نظر)
                </span>
              </div>

              {/* Price */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl mb-6">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-2">قیمت</p>
                    <div className="flex items-baseline gap-3">
                      <span className="text-4xl font-bold text-blue-600">
                        {product.price.toLocaleString()}
                      </span>
                      <span className="text-lg text-gray-600">تومان</span>
                    </div>
                    {product.originalPrice && (
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-lg text-gray-400 line-through">
                          {product.originalPrice.toLocaleString()} تومان
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">وزن</p>
                    <p className="text-lg font-bold text-gray-800">{product.weight}</p>
                  </div>
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-700 mb-3">تعداد</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center bg-gray-100 rounded-xl">
                    <button
                      onClick={decreaseQuantity}
                      className="p-3 hover:bg-gray-200 transition rounded-r-xl"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      readOnly
                      className="w-16 text-center bg-transparent font-bold text-lg"
                    />
                    <button
                      onClick={increaseQuantity}
                      className="p-3 hover:bg-gray-200 transition rounded-l-xl"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-sm text-gray-600">
                    حداقل سفارش: {product.minOrder} عدد
                  </p>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 mb-6">
                <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transition flex items-center justify-center gap-2">
                  <ShoppingCart className="w-6 h-6" />
                  افزودن به سبد خرید
                </button>
                <button className="bg-gray-100 p-4 rounded-xl hover:bg-gray-200 transition">
                  <Heart className="w-6 h-6 text-gray-600" />
                </button>
                <button className="bg-gray-100 p-4 rounded-xl hover:bg-gray-200 transition">
                  <Share2 className="w-6 h-6 text-gray-600" />
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-blue-50 p-4 rounded-xl text-center">
                  <Truck className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">ارسال سریع</p>
                </div>
                <div className="bg-green-50 p-4 rounded-xl text-center">
                  <Shield className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">ضمانت اصالت</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-xl text-center">
                  <RefreshCw className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">بازگشت کالا</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description & Specs */}
        <div className="grid md:grid-cols-2 gap-8 mt-8">
          {/* Description */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">توضیحات محصول</h2>
            <p className="text-gray-600 leading-8 text-justify mb-6">
              {product.description}
            </p>
            <h3 className="text-lg font-bold text-gray-800 mb-3">ویژگی‌ها</h3>
            <ul className="space-y-2">
              {product.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-gray-600">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Specifications */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">مشخصات فنی</h2>
            <div className="space-y-3">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between py-3 border-b">
                  <span className="text-gray-600">{key}</span>
                  <span className="font-semibold text-gray-800">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}