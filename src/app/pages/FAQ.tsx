import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Footer } from '../components/Footer';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'چگونه می‌توانم عوارض املاک خود را پرداخت کنم؟',
      answer: 'برای پرداخت عوارض املاک، می‌توانید از بخش "املاک من" وارد شوید و پس از مشاهده لیست املاک، گزینه پرداخت را انتخاب کنید. پرداخت از طریق درگاه بانکی امن انجام می‌شود.'
    },
    {
      question: 'مدت زمان رسیدگی به درخواست‌های شهری چقدر است؟',
      answer: 'معمولاً رسیدگی به درخواست‌های شهری بین ۳ تا ۷ روز کاری زمان می‌برد. می‌توانید از بخش "پیگیری درخواست" وضعیت درخواست خود را بررسی کنید.'
    },
    {
      question: 'آیا امکان پرداخت اقساطی عوارض وجود دارد؟',
      answer: 'بله، برای عوارض بالای ۵ میلیون تومان، امکان پرداخت اقساطی در ۳ یا ۶ ماه با مراجعه به واحد مالی شهرداری فراهم است.'
    },
    {
      question: 'چگونه می‌توانم درخواست پروانه ساختمانی ثبت کنم؟',
      answer: 'برای ثبت درخواست پروانه ساختمانی، از بخش "ثبت درخواست" وارد شده و فرم مربوطه را تکمیل کنید. مدارک مورد نیاز شامل سند ملک، نقشه معماری و کارت ملی می‌باشد.'
    },
    {
      question: 'آیا می‌توانم اطلاعات املاک خود را در نقشه مشاهده کنم؟',
      answer: 'بله، با مراجعه به بخش "نقشه املاک" می‌توانید موقعیت دقیق املاک خود را روی نقشه تعاملی مشاهده کنید و اطلاعات کامل آن را ببینید.'
    },
    {
      question: 'در صورت بروز مشکل در پرداخت آنلاین چه کنم؟',
      answer: 'در صورت بروز مشکل در پرداخت، لطفاً با شماره ۰۴۱-۳۷۰۰۷۱۰۴ تماس بگیرید یا از بخش تماس با ما پیام ارسال کنید. تیم پشتیبانی در اسرع وقت به شما کمک خواهد کرد.'
    },
    {
      question: 'آیا می‌توانم پرونده‌های قبلی خود را مشاهده کنم؟',
      answer: 'بله، تمامی پرونده‌ها و درخواست‌های قبلی شما در پنل کاربری ثبت شده و قابل مشاهده است.'
    },
    {
      question: 'مدارک مورد نیاز برای درخواست تغییر کاربری چیست؟',
      answer: 'مدارک شامل سند مالکیت، استعلام شهرداری، نقشه UTM ملک، کارت ملی و کد پستی می‌باشد. برای اطلاعات بیشتر با واحد مربوطه تماس بگیرید.'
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
              سوالات متداول
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              پاسخ سوالات رایج شهروندان در خصوص خدمات شهری
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-right flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
              >
                <span className="font-bold text-slate-900 dark:text-white pr-2">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-blue-500/10 border border-emerald-500/20 text-center"
        >
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            پاسخ سوال خود را پیدا نکردید؟
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            تیم پشتیبانی ما آماده پاسخگویی به سوالات شما است
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-blue-600 text-white font-medium shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            تماس با ما
          </a>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
