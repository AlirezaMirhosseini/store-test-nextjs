// src/components/Footer.js
'use client';

import { Package, Phone, Mail, MapPin, Instagram, Facebook, Twitter, Linkedin, Clock, Headphones, Shield, TrendingUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-16">
        {/* Top Section */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Logo & About */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-2xl shadow-xl">
                <Package className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">توليدات ملی</h3>
                <p className="text-sm text-blue-300">کیفیت برتر، قیمت مناسب</p>
              </div>
            </div>
            <p className="text-gray-300 leading-7 mb-6 text-sm">
              تامین‌کننده معتبر محصولات باکیفیت برای فروشگاه‌های سراسر کشور با بیش از 15 سال تجربه درخشان
            </p>
            
            {/* Social Media */}
            <div className="flex gap-3">
              <a href="#" className="bg-white/10 hover:bg-blue-600 p-3 rounded-full transition-all transform hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-blue-600 p-3 rounded-full transition-all transform hover:scale-110">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-blue-600 p-3 rounded-full transition-all transform hover:scale-110">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-blue-600 p-3 rounded-full transition-all transform hover:scale-110">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
              دسترسی سریع
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'صفحه اصلی', link: '/' },
                { label: 'محصولات برگزیده', link: '/#products' },
                { label: 'فروشگاه‌ها', link: '/stores' },
                { label: 'درباره ما', link: '#about' },
                { label: 'تماس با ما', link: '#contact' },
                { label: 'سوالات متداول', link: '#faq' }
              ].map((item, idx) => (
                <li key={idx}>
                  <a 
                    href={item.link}
                    className="text-gray-300 hover:text-blue-400 transition flex items-center gap-2 group"
                  >
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full group-hover:w-3 transition-all"></div>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
              خدمات ما
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'فروش عمده', icon: TrendingUp },
                { label: 'مشاوره رایگان', icon: Headphones },
                { label: 'ضمانت کیفیت', icon: Shield },
                { label: 'ارسال سریع', icon: Clock }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <li key={idx} className="flex items-center gap-3 text-gray-300">
                    <div className="bg-blue-600/20 p-2 rounded-lg">
                      <Icon className="w-4 h-4 text-blue-400" />
                    </div>
                    <span>{item.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
              تماس با ما
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="bg-blue-600/20 p-2.5 rounded-lg mt-1">
                  <Phone className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">تلفن تماس</p>
                  <a href="tel:02112345678" className="text-white hover:text-blue-400 transition" dir="ltr">
                    021-1234-5678
                  </a>
                </div>
              </li>
              
              <li className="flex items-start gap-3">
                <div className="bg-purple-600/20 p-2.5 rounded-lg mt-1">
                  <Mail className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">ایمیل</p>
                  <a href="mailto:info@tolidatmelli.com" className="text-white hover:text-purple-400 transition break-all">
                    info@tolidatmelli.com
                  </a>
                </div>
              </li>
              
              <li className="flex items-start gap-3">
                <div className="bg-green-600/20 p-2.5 rounded-lg mt-1">
                  <MapPin className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">آدرس</p>
                  <p className="text-white leading-6">
                    تهران، خیابان آزادی، پلاک 123
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-t border-b border-white/10">
          {[
            { number: '+15', label: 'سال تجربه', color: 'blue' },
            { number: '+20', label: 'فروشگاه همکار', color: 'purple' },
            { number: '+500', label: 'محصول متنوع', color: 'pink' },
            { number: '98%', label: 'رضایت مشتریان', color: 'green' }
          ].map((stat, idx) => (
            <div key={idx} className="text-center group">
              <div className={`text-4xl font-bold mb-2 bg-gradient-to-r from-${stat.color}-400 to-${stat.color}-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform`}>
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm text-center md:text-right">
              © تمامی حقوق این وب سایت متعلق به 
              <span className="text-white font-bold mx-1"> توليدات ملی </span>
              می‌باشد
            </div>
            
            <div className="flex gap-4 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition">
                قوانین و مقررات
              </a>
              <span className="text-gray-600">|</span>
              <a href="#" className="text-gray-400 hover:text-white transition">
                حریم خصوصی
              </a>
              <span className="text-gray-600">|</span>
              <a href="#" className="text-gray-400 hover:text-white transition">
                پشتیبانی 24/7
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"></div>
    </footer>
  );
}