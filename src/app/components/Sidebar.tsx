import { Link } from 'react-router';
import { X, Home, Settings, HelpCircle, Phone, FileText, MapPin, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const menuItems = [
    { icon: Home, label: 'صفحه اصلی', path: '/' },
    { icon: Settings, label: 'خدمات آنلاین', path: '/services' },
    { icon: MapPin, label: 'نقشه املاک', path: '/map' },
    { icon: CreditCard, label: 'پرداخت آنلاین', path: '/payment' },
    { icon: FileText, label: 'پیگیری درخواست', path: '/track' },
    { icon: HelpCircle, label: 'سوالات متداول', path: '/faq' },
    { icon: Phone, label: 'تماس با ما', path: '/contact' },
  ];

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          />

          {/* Sidebar */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-72 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-l border-slate-200/50 dark:border-slate-700/50 z-50 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-200/50 dark:border-slate-700/50">
              <h2 className="font-bold text-slate-900 dark:text-white">منوی سایت</h2>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="بستن"
              >
                <X className="w-5 h-5 text-slate-700 dark:text-slate-300" />
              </button>
            </div>

            {/* Menu Items */}
            <nav className="p-4 space-y-2">
              {menuItems.map((item, index) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-emerald-500/10 hover:to-blue-500/10 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all group"
                >
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 group-hover:bg-emerald-500/20 transition-colors">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
            </nav>

            {/* Footer */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-200/50 dark:border-slate-700/50">
              <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-500/10 to-blue-500/10 border border-emerald-500/20">
                <p className="text-sm text-slate-700 dark:text-slate-300 mb-1">
                  نیاز به پشتیبانی دارید؟
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  تماس: ۰۴۱-۳۷۰۰۷۱۰۴
                </p>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
