import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-slate-200/50 dark:border-slate-700/50 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-slate-900 dark:text-white">درباره شهرداری مراغه</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              سامانه جامع خدمات شهروندی شهرداری مراغه، ارائه دهنده خدمات آنلاین شهری و پشتیبانی شبانه‌روزی
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-slate-900 dark:text-white">لینک‌های مفید</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  صفحه اصلی
                </a>
              </li>
              <li>
                <a href="/services" className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  خدمات آنلاین
                </a>
              </li>
              <li>
                <a href="/faq" className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  سوالات متداول
                </a>
              </li>
              <li>
                <a href="/contact" className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  تماس با ما
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-slate-900 dark:text-white">اطلاعات تماس</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>آذربایجان شرقی، مراغه</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span dir="ltr">041-37007104</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span dir="ltr">info@maragheh.ir</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <Clock className="w-4 h-4 flex-shrink-0" />
                <span>شنبه تا چهارشنبه ۸ الی ۱۶</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-200/50 dark:border-slate-700/50 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            © ۱۴۰۵ شهرداری مراغه. تمامی حقوق محفوظ است.
          </p>
        </div>
      </div>
    </footer>
  );
}
