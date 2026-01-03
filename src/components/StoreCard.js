// src/components/StoreCard.js
'use client';

import { useState } from 'react';
import { Store, Phone, Mail, Calendar, X, User, Hash } from 'lucide-react';
import { getPhotoUrl } from '@/lib/api';

export default function StoreCard({ shop }) {
  const [showDialog, setShowDialog] = useState(false);

  // تبدیل تاریخ به فرمت شمسی
  const formatDate = (dateString) => {
    if (!dateString) return 'نامشخص';
    try {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat('fa-IR').format(date);
    } catch {
      return 'نامشخص';
    }
  };

  return (
    <>
      {/* کارت فروشگاه */}
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2 group">
        {/* تصویر فروشگاه */}
        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100">
          {shop.photo_id ? (
            <img
              src={getPhotoUrl(shop.photo_id)}
              alt={shop.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600';
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Store className="w-20 h-20 text-blue-300" />
            </div>
          )}
          
          {/* بج وضعیت */}
          {shop.status === 1 && (
            <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              ✓ فعال
            </div>
          )}
        </div>

        {/* محتوای کارت */}
        <div className="p-6">
          {/* عنوان فروشگاه */}
          <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition min-h-[56px] flex items-center">
            {shop.title}
          </h3>

          {/* عنوان انگلیسی */}
          {shop.title_en && (
            <p className="text-sm text-gray-400 mb-4" dir="ltr">
              {shop.title_en}
            </p>
          )}

          {/* دکمه اطلاعات بیشتر */}
          <button 
            onClick={() => setShowDialog(true)}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold hover:shadow-xl transition-all transform hover:scale-105"
          >
            اطلاعات بیشتر
          </button>
        </div>
      </div>

      {/* دیالوگ اطلاعات */}
      {showDialog && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowDialog(false)}>
          <div 
            className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* هدر دیالوگ */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-t-3xl">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-white mb-2">
                    {shop.title}
                  </h2>
                  {shop.title_en && (
                    <p className="text-white/80 text-sm ml-10" dir="ltr">
                      {shop.title_en}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => setShowDialog(false)}
                  className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>

            {/* محتوای دیالوگ */}
            <div className="p-6">
              {/* تصویر بزرگ */}
              <div className="h-64 rounded-2xl overflow-hidden mb-6 bg-gradient-to-br from-blue-100 to-purple-100">
                {shop.photo_id ? (
                  <img
                    src={getPhotoUrl(shop.photo_id)}
                    alt={shop.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800';
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Store className="w-32 h-32 text-blue-300" />
                  </div>
                )}
              </div>

              {/* شعار */}
              {shop.poem && (
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl mb-6 border-r-4 border-blue-500">
                  <p className="text-gray-700 leading-7 italic text-center text-lg">
                    "{shop.poem}"
                  </p>
                </div>
              )}

              {/* اطلاعات تماس */}
              <div className="space-y-4 mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <div className="w-1 h-6 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full"></div>
                  اطلاعات تماس
                </h3>

                {shop.phone && (
                  <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <Phone className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-1">شماره تماس</p>
                      <p className="font-bold text-gray-800" dir="ltr">{shop.phone}</p>
                    </div>
                  </div>
                )}

                {shop.email && (
                  <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl">
                    <div className="bg-purple-100 p-3 rounded-full">
                      <Mail className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-1">ایمیل</p>
                      <p className="font-bold text-gray-800 break-all text-sm">{shop.email}</p>
                    </div>
                  </div>
                )}

                {shop.created_at && (
                  <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl">
                    <div className="bg-green-100 p-3 rounded-full">
                      <Calendar className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-1">تاریخ عضویت</p>
                      <p className="font-bold text-gray-800">{formatDate(shop.created_at)}</p>
                    </div>
                  </div>
                )}

                {shop.codemelli && (
                  <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl">
                    <div className="bg-orange-100 p-3 rounded-full">
                      <Hash className="w-5 h-5 text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-1">کد ملی</p>
                      <p className="font-bold text-gray-800" dir="ltr">{shop.codemelli}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* اطلاعات اضافی */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-blue-50 p-4 rounded-xl text-center">
                  <p className="text-sm text-gray-600 mb-1">شناسه</p>
                  <p className="text-xl font-bold text-blue-600">#{shop.id}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-xl text-center">
                  <p className="text-sm text-gray-600 mb-1">وضعیت</p>
                  <p className="text-xl font-bold text-green-600">
                    {shop.status === 1 ? 'فعال' : 'غیرفعال'}
                  </p>
                </div>
              </div>

              {/* دکمه بستن */}
              <button
                onClick={() => setShowDialog(false)}
                className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}