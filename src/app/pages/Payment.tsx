import { useState } from 'react';
import { CreditCard, Home, Building, ShoppingCart, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { Footer } from '../components/Footer';

export function Payment() {
  const [selectedProperty, setSelectedProperty] = useState<number | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<string>('');

  const properties = [
    { id: 1, address: 'خیابان امام، پلاک ۱۲۳', amount: '۲,۵۰۰,۰۰۰', type: 'مسکونی', status: 'معوقه' },
    { id: 2, address: 'خیابان ولیعصر، پلاک ۴۵', amount: '۱,۸۰۰,۰۰۰', type: 'تجاری', status: 'معوقه' },
    { id: 3, address: 'خیابان آزادی، پلاک ۷۸', amount: '۳,۲۰۰,۰۰۰', type: 'مسکونی', status: 'معوقه' },
  ];

  const paymentMethods = [
    { id: 'online', name: 'پرداخت آنلاین', description: 'پرداخت فوری از طریق درگاه بانکی', icon: CreditCard },
    { id: 'installment', name: 'پرداخت اقساطی', description: 'پرداخت در ۳ یا ۶ قسط', icon: ShoppingCart },
  ];

  const handlePayment = () => {
    if (selectedProperty && paymentMethod) {
      alert('در حال انتقال به درگاه پرداخت...');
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
              پرداخت آنلاین
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              پرداخت عوارض املاک به صورت آنلاین و ایمن
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Property Selection */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                انتخاب ملک
              </h2>

              <div className="space-y-4">
                {properties.map((property) => (
                  <motion.button
                    key={property.id}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedProperty(property.id)}
                    className={`w-full text-right p-6 rounded-xl transition-all ${
                      selectedProperty === property.id
                        ? 'bg-gradient-to-r from-emerald-500/20 to-blue-500/20 border-2 border-emerald-500'
                        : 'bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-xl ${
                          property.type === 'مسکونی'
                            ? 'bg-emerald-500/20'
                            : 'bg-blue-500/20'
                        }`}>
                          {property.type === 'مسکونی' ? (
                            <Home className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Building className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white mb-1">
                            {property.address}
                          </p>
                          <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                            نوع: {property.type}
                          </p>
                          <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                            {property.amount} تومان
                          </p>
                        </div>
                      </div>
                      {selectedProperty === property.id && (
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Payment Method */}
            {selectedProperty && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50"
              >
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                  روش پرداخت
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`p-6 rounded-xl transition-all text-right ${
                        paymentMethod === method.id
                          ? 'bg-gradient-to-br from-emerald-500/20 to-blue-500/20 border-2 border-emerald-500'
                          : 'bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <method.icon className={`w-6 h-6 ${
                          paymentMethod === method.id
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-slate-600 dark:text-slate-400'
                        }`} />
                        {paymentMethod === method.id && (
                          <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                      <h3 className="font-bold text-slate-900 dark:text-white mb-1">
                        {method.name}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {method.description}
                      </p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Summary */}
          <div>
            <div className="sticky top-20 space-y-6">
              <div className="p-6 rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50">
                <h3 className="font-bold text-slate-900 dark:text-white mb-6">
                  خلاصه پرداخت
                </h3>

                {selectedProperty ? (
                  <div className="space-y-4">
                    <div className="pb-4 border-b border-slate-200 dark:border-slate-700">
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">آدرس ملک</p>
                      <p className="font-medium text-slate-900 dark:text-white">
                        {properties.find(p => p.id === selectedProperty)?.address}
                      </p>
                    </div>

                    <div className="pb-4 border-b border-slate-200 dark:border-slate-700">
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">مبلغ قابل پرداخت</p>
                      <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                        {properties.find(p => p.id === selectedProperty)?.amount} تومان
                      </p>
                    </div>

                    {paymentMethod && (
                      <div className="pb-4">
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">روش پرداخت</p>
                        <p className="font-medium text-slate-900 dark:text-white">
                          {paymentMethods.find(m => m.id === paymentMethod)?.name}
                        </p>
                      </div>
                    )}

                    <button
                      onClick={handlePayment}
                      disabled={!paymentMethod}
                      className={`w-full px-6 py-3 rounded-xl font-medium shadow-lg transition-all ${
                        paymentMethod
                          ? 'bg-gradient-to-r from-emerald-500 to-blue-600 text-white hover:shadow-xl hover:scale-105'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {paymentMethod ? 'انتقال به درگاه پرداخت' : 'روش پرداخت را انتخاب کنید'}
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <CreditCard className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-600 dark:text-slate-400">
                      لطفاً یک ملک را انتخاب کنید
                    </p>
                  </div>
                )}
              </div>

              {/* Security Notice */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-blue-500/10 border border-emerald-500/20">
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  🔒 تمامی پرداخت‌ها از طریق درگاه امن بانکی انجام می‌شود و اطلاعات شما محفوظ است.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
