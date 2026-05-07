import { useState } from 'react';
import { Search, FileText, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Footer } from '../components/Footer';

export function Track() {
  const [trackingCode, setTrackingCode] = useState('');
  const [result, setResult] = useState<any>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock tracking result
    setResult({
      code: trackingCode,
      status: 'در حال بررسی',
      title: 'درخواست پروانه ساختمانی',
      date: '۱۴۰۵/۰۲/۱۰',
      stages: [
        { title: 'ثبت درخواست', status: 'completed', date: '۱۴۰۵/۰۲/۱۰' },
        { title: 'بررسی مدارک', status: 'completed', date: '۱۴۰۵/۰۲/۱۲' },
        { title: 'بازرسی محل', status: 'current', date: '۱۴۰۵/۰۲/۱۵' },
        { title: 'صدور مجوز', status: 'pending', date: '-' },
      ]
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-emerald-500" />;
      case 'current':
        return <Clock className="w-6 h-6 text-blue-500 animate-pulse" />;
      case 'pending':
        return <AlertCircle className="w-6 h-6 text-slate-400" />;
      default:
        return <XCircle className="w-6 h-6 text-red-500" />;
    }
  };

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
              پیگیری درخواست
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              وضعیت درخواست‌های خود را با کد رهگیری پیگیری کنید
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        {/* Tracking Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="p-8 rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-600">
                <Search className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                جستجوی درخواست
              </h2>
            </div>

            <form onSubmit={handleTrack} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  کد رهگیری
                </label>
                <input
                  type="text"
                  required
                  value={trackingCode}
                  onChange={(e) => setTrackingCode(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  placeholder="مثال: TRK-12345678"
                  dir="ltr"
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-blue-600 text-white font-medium shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                <Search className="w-5 h-5" />
                <span>پیگیری درخواست</span>
              </button>
            </form>
          </div>
        </motion.div>

        {/* Tracking Result */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Request Info */}
            <div className="p-6 rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {result.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    کد رهگیری: <span className="font-mono">{result.code}</span>
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    تاریخ ثبت: {result.date}
                  </p>
                </div>
                <span className="px-4 py-2 rounded-xl bg-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-medium">
                  {result.status}
                </span>
              </div>
            </div>

            {/* Progress Stages */}
            <div className="p-6 rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
                مراحل پیشرفت
              </h3>

              <div className="space-y-6">
                {result.stages.map((stage: any, index: number) => (
                  <div key={index} className="relative">
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div className="flex-shrink-0 relative">
                        {getStatusIcon(stage.status)}
                        {index < result.stages.length - 1 && (
                          <div className={`absolute top-8 right-3 w-0.5 h-12 ${
                            stage.status === 'completed' ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600'
                          }`} />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 pt-1">
                        <h4 className={`font-bold mb-1 ${
                          stage.status === 'current'
                            ? 'text-blue-600 dark:text-blue-400'
                            : stage.status === 'completed'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}>
                          {stage.title}
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {stage.date !== '-' ? `تاریخ: ${stage.date}` : 'در انتظار'}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-4">
              <button className="flex-1 px-6 py-3 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-medium border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors">
                دریافت رسید
              </button>
              <button className="flex-1 px-6 py-3 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 font-medium border border-blue-500/20 hover:bg-blue-500/20 transition-colors">
                تماس با پشتیبانی
              </button>
            </div>
          </motion.div>
        )}

        {/* Help Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-blue-500/10 border border-emerald-500/20"
        >
          <div className="flex items-start gap-4">
            <FileText className="w-6 h-6 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                راهنمای استفاده
              </h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5" />
                  <span>کد رهگیری پس از ثبت درخواست برای شما ارسال می‌شود</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5" />
                  <span>می‌توانید از طریق پیامک یا ایمیل خود کد را بازیابی کنید</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5" />
                  <span>برای هر تغییر وضعیت، پیام اطلاع‌رسانی دریافت می‌کنید</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
