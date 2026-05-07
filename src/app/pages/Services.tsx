import { Home, FileText, ShoppingCart, Search, MapPin, CreditCard, Building, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { Footer } from '../components/Footer';

export function Services() {
  const services = [
    {
      icon: Home,
      title: 'املاک من',
      description: 'مشاهده اطلاعات کامل املاک ثبت شده، پرداخت عوارض و مدیریت اسناد',
      features: ['مشاهده لیست املاک', 'پرداخت عوارض', 'تاریخچه پرداخت‌ها', 'دریافت رسید'],
      color: 'from-emerald-500 to-teal-600'
    },
    {
      icon: FileText,
      title: 'ثبت درخواست',
      description: 'ثبت انواع درخواست‌های شهری شامل پروانه ساختمانی، تغییر کاربری و سایر مجوزها',
      features: ['پروانه ساختمانی', 'تغییر کاربری', 'درخواست انشعاب', 'مجوز کسب'],
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: Search,
      title: 'پیگیری درخواست',
      description: 'پیگیری آنلاین وضعیت درخواست‌های ثبت شده و مشاهده مراحل انجام کار',
      features: ['کد رهگیری', 'وضعیت لحظه‌ای', 'اطلاع‌رسانی SMS', 'دریافت نتیجه'],
      color: 'from-violet-500 to-purple-600'
    },
    {
      icon: ShoppingCart,
      title: 'عوارض نوسازی',
      description: 'استعلام و پرداخت عوارض نوسازی املاک مسکونی و تجاری',
      features: ['استعلام آنلاین', 'پرداخت اقساطی', 'تخفیف‌های فصلی', 'رسید رسمی'],
      color: 'from-orange-500 to-red-600'
    },
    {
      icon: CreditCard,
      title: 'عوارض صنفی',
      description: 'پرداخت عوارض مشاغل و واحدهای صنفی به صورت آنلاین',
      features: ['عوارض سالیانه', 'پرداخت فوری', 'مهلت پرداخت', 'صدور گواهی'],
      color: 'from-pink-500 to-rose-600'
    },
    {
      icon: MapPin,
      title: 'نقشه املاک',
      description: 'مشاهده موقعیت دقیق املاک بر روی نقشه تعاملی شهر',
      features: ['نقشه جامع', 'جستجوی پلاک', 'اطلاعات محله', 'مسیریابی'],
      color: 'from-indigo-500 to-blue-600'
    },
    {
      icon: Building,
      title: 'املاک و مستغلات',
      description: 'اطلاعات جامع درباره املاک شهری، اجاره و فروش',
      features: ['لیست املاک', 'قیمت‌گذاری', 'مزایده‌ها', 'اجاره اماکن'],
      color: 'from-teal-500 to-emerald-600'
    },
    {
      icon: Wrench,
      title: 'خدمات فنی',
      description: 'درخواست خدمات فنی و تعمیراتی شهری',
      features: ['رفع نقص', 'گزارش مشکل', 'درخواست خدمات', 'پیگیری تعمیرات'],
      color: 'from-cyan-500 to-blue-600'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-500/10 via-blue-500/10 to-violet-500/10 py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent mb-4">
              خدمات آنلاین
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              دسترسی سریع و آسان به تمامی خدمات شهری از طریق پورتال یکپارچه شهروندی
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="h-full p-6 rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 hover:shadow-2xl transition-all duration-300">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <button className="w-full px-4 py-2.5 rounded-xl bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 text-slate-900 dark:text-white font-medium hover:from-emerald-500 hover:to-blue-600 hover:text-white transition-all group-hover:shadow-lg">
                  دسترسی به خدمت
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quick Access */}
      <section className="container mx-auto px-4 py-16">
        <div className="rounded-3xl bg-gradient-to-r from-emerald-500 to-blue-600 p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20" />

          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              نیاز به راهنمایی دارید؟
            </h2>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              تیم پشتیبانی ما آماده است تا در هر مرحله به شما کمک کند
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/faq"
                className="px-8 py-3 rounded-xl bg-white text-emerald-600 font-medium shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                سوالات متداول
              </a>
              <a
                href="/contact"
                className="px-8 py-3 rounded-xl bg-white/20 backdrop-blur-sm text-white font-medium border border-white/30 hover:bg-white/30 transition-all"
              >
                تماس با ما
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
