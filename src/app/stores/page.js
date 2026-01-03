// src/app/stores/page.js
'use client';

import { useState, useEffect } from 'react';
import { getShops } from '@/lib/api';
import StoreCard from '@/components/StoreCard';
import { Package, Store, ArrowRight, Menu, X } from 'lucide-react';
import Link from 'next/link';

export default function StoresPage() {
  const [shops, setShops] = useState([]);
  const [meta, setMeta] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    async function fetchShops() {
      try {
        const data = await getShops(1, 100);
        setShops(data.shops);
        setMeta(data.meta);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchShops();
  }, []);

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

      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm">
              <Store className="w-16 h-16 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">
            فروشگاه‌های همکار ما
          </h1>
          <p className="text-xl text-white/90 mb-6">
            {meta?.total || shops.length} فروشگاه معتبر به ما اعتماد کرده‌اند
          </p>
          {meta && (
            <div className="flex items-center justify-center gap-4 text-white/80">
              <span>صفحه {meta.current_page} از {meta.last_page}</span>
              <span>•</span>
              <span>{meta.per_page} فروشگاه در هر صفحه</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {loading ? (
          // حالت لودینگ
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mb-4"></div>
            <p className="text-gray-600 text-lg">در حال بارگذاری فروشگاه‌ها...</p>
          </div>
        ) : error ? (
          // نمایش خطا
          <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8 text-center">
            <div className="text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-red-800 mb-2">
              خطا در بارگذاری اطلاعات
            </h2>
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-red-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 transition"
            >
              تلاش مجدد
            </button>
          </div>
        ) : shops.length === 0 ? (
          // حالت خالی
          <div className="bg-gray-50 border-2 border-gray-200 rounded-2xl p-12 text-center">
            <Store className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-600 mb-2">
              هنوز فروشگاهی ثبت نشده است
            </h2>
            <p className="text-gray-500">
              به زودی فروشگاه‌های جدید اضافه خواهند شد
            </p>
          </div>
        ) : (
          // نمایش فروشگاه‌ها
          <>
            {/* آمار سریع */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {meta?.total || shops.length}
                </div>
                <div className="text-gray-600 text-sm">کل فروشگاه‌ها</div>
              </div>
              
              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {shops.filter(s => s.status === 1).length}
                </div>
                <div className="text-gray-600 text-sm">فروشگاه فعال</div>
              </div>
              
              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {shops.filter(s => s.email).length}
                </div>
                <div className="text-gray-600 text-sm">دارای ایمیل</div>
              </div>
              
              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">
                  {shops.filter(s => s.photo_id).length}
                </div>
                <div className="text-gray-600 text-sm">دارای تصویر</div>
              </div>
            </div>

            {/* گرید فروشگاه‌ها */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {shops.map((shop) => (
                <StoreCard key={shop.id} shop={shop} />
              ))}
            </div>

            {/* Pagination (اگر بیشتر از یک صفحه داشتیم) */}
            {meta && meta.last_page > 1 && (
              <div className="mt-12 flex justify-center gap-2">
                {Array.from({ length: meta.last_page }, (_, i) => i + 1).map((page) => (
                  <Link
                    key={page}
                    href={`/stores?page=${page}`}
                    className={`px-4 py-2 rounded-lg font-bold transition ${
                      page === meta.current_page
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {page}
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            © توليدات ملی. تمامی حقوق محفوظ است.
          </p>
        </div>
      </footer>
    </div>
  );
}