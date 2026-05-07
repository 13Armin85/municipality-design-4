import { Link } from 'react-router';
import { Home as HomeIcon, FileText, ShoppingCart, Search, MapPin, CreditCard, AlertCircle, Bell, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { Footer } from '../components/Footer';

export function Home() {
  const services = [
    {
      icon: HomeIcon,
      title: 'املاک من',
      description: 'مشاهده اطلاعات املاک شخصی و پرداخت عوارض',
      color: 'from-emerald-500 to-teal-600',
      link: '/services'
    },
    {
      icon: FileText,
      title: 'ثبت درخواست',
      description: 'ثبت درخواست‌های شهری و خدماتی',
      color: 'from-blue-500 to-cyan-600',
      link: '/services'
    },
    {
      icon: Search,
      title: 'پیگیری درخواست',
      description: 'پیگیری وضعیت درخواست‌های ثبت شده',
      color: 'from-violet-500 to-purple-600',
      link: '/track'
    },
    {
      icon: ShoppingCart,
      title: 'عوارض نوسازی',
      description: 'مشاهده و پرداخت عوارض نوسازی املاک',
      color: 'from-orange-500 to-red-600',
      link: '/services'
    },
    {
      icon: CreditCard,
      title: 'عوارض صنفی',
      description: 'پرداخت عوارض مشاغل و واحدهای صنفی',
      color: 'from-pink-500 to-rose-600',
      link: '/payment'
    },
    {
      icon: MapPin,
      title: 'نقشه املاک',
      description: 'مشاهده نقشه تعاملی املاک شهری',
      color: 'from-indigo-500 to-blue-600',
      link: '/map'
    },
  ];

  const news = [
    {
      title: 'اطلاعیه مهم پرداخت عوارض',
      date: '۱۴۰۵/۰۲/۱۶',
      category: 'اطلاعیه'
    },
    {
      title: 'افتتاح درگاه جدید خدمات شهری',
      date: '۱۴۰۵/۰۲/۱۰',
      category: 'خبر'
    },
    {
      title: 'بروزرسانی سامانه املاک',
      date: '۱۴۰۵/۰۲/۰۵',
      category: 'بروزرسانی'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-blue-500/10 to-violet-500/10" />

        <div className="container mx-auto px-4 py-20 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent mb-6">
              شهرداری مراغه
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-8">
              سامانه یکپارچه خدمات شهروندی، پرداخت آنلاین عوارض و پیگیری درخواست‌ها
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/services"
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-blue-600 text-white font-medium shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                خدمات آنلاین
              </Link>
              <Link
                to="/contact"
                className="px-8 py-3 rounded-xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm text-slate-900 dark:text-white font-medium border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 transition-all"
              >
                تماس با ما
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
            خدمات شهری
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            دسترسی سریع به خدمات آنلاین شهرداری
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Link
                to={service.link}
                className="block group"
              >
                <div className="relative p-6 rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl hover:scale-105 transition-all duration-300">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 shadow-lg group-hover:shadow-xl transition-shadow`}>
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    {service.description}
                  </p>
                  <div className="mt-4 flex items-center text-emerald-600 dark:text-emerald-400 text-sm font-medium group-hover:gap-2 transition-all">
                    <span>مشاهده بیشتر</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">←</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quick Stats */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-emerald-500/20">
                <TrendingUp className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">۱۲,۳۴۵</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">تراکنش موفق</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-blue-500/20">
                <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">۸,۹۶۷</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">درخواست ثبت شده</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-violet-500/10 to-purple-500/10 border border-violet-500/20">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-violet-500/20">
                <HomeIcon className="w-6 h-6 text-violet-600 dark:text-violet-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">۲۳,۴۵۶</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">املاک ثبت شده</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
            آخرین اخبار
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            جدیدترین اطلاعیه‌ها و اخبار شهرداری
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {news.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
                  {item.category}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{item.date}</span>
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                {item.title}
              </h3>
              <a href="#" className="text-emerald-600 dark:text-emerald-400 text-sm font-medium hover:underline">
                مشاهده جزئیات ←
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-500 to-blue-600 p-12 text-center">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20" />

          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              آیا سوالی دارید؟
            </h2>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              تیم پشتیبانی ما آماده است تا به سوالات شما پاسخ دهد
            </p>
            <Link
              to="/faq"
              className="inline-block px-8 py-3 rounded-xl bg-white text-emerald-600 font-medium shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              سوالات متداول
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
