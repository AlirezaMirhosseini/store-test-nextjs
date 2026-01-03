'use client';

import { Store, Phone, Mail, Calendar } from 'lucide-react';
import { getPhotoUrl } from '@/lib/api';

export default function StoreCard({ shop }) {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fa-IR').format(date);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-2 group">
      {/* تصویر فروشگاه */}
      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100">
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
            <Store className="w-24 h-24 text-blue-300" />
          </div>
        )}
        
        {/* بج وضعیت */}
        {shop.status === 1 && (
          <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
            ✓ فعال
          </div>
        )}
      </div>

      {/* محتوای کارت */}
      <div className="p-6">
        {/* عنوان فروشگاه */}
        <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition">
          {shop.title}
        </h3>

        {/* عنوان انگلیسی */}
        {shop.title_en && (
          <p className="text-sm text-gray-500 mb-4" dir="ltr">
            {shop.title_en}
          </p>
        )}

        {/* شعار */}
        {shop.poem && (
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-3 rounded-lg mb-4">
            <p className="text-gray-700 text-sm italic leading-6">
              "{shop.poem}"
            </p>
          </div>
        )}

        {/* اطلاعات تماس */}
        <div className="space-y-3 mb-4">
          {shop.phone && (
            <div className="flex items-center gap-3 text-gray-600">
              <Phone className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <span className="text-sm" dir="ltr">{shop.phone}</span>
            </div>
          )}

          {shop.email && (
            <div className="flex items-center gap-3 text-gray-600">
              <Mail className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <span className="text-sm break-all">{shop.email}</span>
            </div>
          )}

          {shop.created_at && (
            <div className="flex items-center gap-3 text-gray-600">
              <Calendar className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <span className="text-sm">عضو از {formatDate(shop.created_at)}</span>
            </div>
          )}
        </div>

        {/* دکمه مشاهده */}
        {/* <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold hover:shadow-xl transition-all transform hover:scale-105">
          مشاهده جزئیات فروشگاه
        </button> */}
      </div>
    </div>
  );
}