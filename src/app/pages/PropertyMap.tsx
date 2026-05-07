import { useState } from 'react';
import { MapPin, Search, Home, Layers, ZoomIn, ZoomOut } from 'lucide-react';
import { motion } from 'motion/react';
import { Footer } from '../components/Footer';

export function PropertyMap() {
  const [selectedProperty, setSelectedProperty] = useState<number | null>(null);

  const properties = [
    { id: 1, address: 'خیابان امام، پلاک ۱۲۳', owner: 'محمد رضایی', area: '۲۵۰ متر', status: 'پرداخت شده', x: 30, y: 40 },
    { id: 2, address: 'خیابان ولیعصر، پلاک ۴۵', owner: 'فاطمه احمدی', area: '۱۸۰ متر', status: 'معوقه', x: 50, y: 30 },
    { id: 3, address: 'خیابان آزادی، پلاک ۷۸', owner: 'علی کریمی', area: '۳۲۰ متر', status: 'پرداخت شده', x: 70, y: 60 },
    { id: 4, address: 'خیابان سعدی، پلاک ۹۰', owner: 'زهرا موسوی', area: '۲۱۰ متر', status: 'پرداخت شده', x: 40, y: 70 },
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
              نقشه تعاملی املاک
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              مشاهده موقعیت دقیق املاک شهری بر روی نقشه
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 p-4 shadow-xl">
              {/* Map Controls */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                    <Layers className="w-5 h-5 text-slate-700 dark:text-slate-300" />
                  </button>
                  <button className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                    <ZoomIn className="w-5 h-5 text-slate-700 dark:text-slate-300" />
                  </button>
                  <button className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                    <ZoomOut className="w-5 h-5 text-slate-700 dark:text-slate-300" />
                  </button>
                </div>
                <div className="relative flex-1 max-w-md mr-4">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="جستجو آدرس یا پلاک..."
                    className="w-full pr-11 pl-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Interactive Map */}
              <div className="relative h-[500px] rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-800 overflow-hidden">
                {/* Grid Pattern */}
                <div className="absolute inset-0" style={{
                  backgroundImage: 'linear-gradient(rgba(148, 163, 184, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.1) 1px, transparent 1px)',
                  backgroundSize: '50px 50px'
                }} />

                {/* Property Pins */}
                {properties.map((property) => (
                  <motion.div
                    key={property.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: property.id * 0.1 }}
                    className="absolute cursor-pointer"
                    style={{
                      left: `${property.x}%`,
                      top: `${property.y}%`,
                      transform: 'translate(-50%, -100%)'
                    }}
                    onClick={() => setSelectedProperty(property.id)}
                  >
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className={`relative ${selectedProperty === property.id ? 'z-10' : ''}`}
                    >
                      <MapPin
                        className={`w-10 h-10 transition-colors ${
                          property.status === 'معوقه'
                            ? 'text-red-500'
                            : selectedProperty === property.id
                            ? 'text-emerald-500'
                            : 'text-blue-500'
                        }`}
                        fill="currentColor"
                      />
                      {selectedProperty === property.id && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 p-4 rounded-xl bg-white dark:bg-slate-800 shadow-2xl border border-slate-200 dark:border-slate-700"
                        >
                          <div className="text-right">
                            <p className="font-bold text-slate-900 dark:text-white mb-2">{property.address}</p>
                            <div className="space-y-1 text-sm">
                              <p className="text-slate-600 dark:text-slate-400">مالک: {property.owner}</p>
                              <p className="text-slate-600 dark:text-slate-400">مساحت: {property.area}</p>
                              <p className={`font-medium ${property.status === 'معوقه' ? 'text-red-500' : 'text-emerald-500'}`}>
                                {property.status}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              {/* Legend */}
              <div className="flex items-center justify-center gap-6 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500" />
                  <span className="text-slate-600 dark:text-slate-400">املاک عادی</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-slate-600 dark:text-slate-400">انتخاب شده</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="text-slate-600 dark:text-slate-400">معوقه</span>
                </div>
              </div>
            </div>
          </div>

          {/* Property List */}
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Home className="w-5 h-5 text-emerald-600" />
                لیست املاک
              </h3>
              <div className="space-y-3">
                {properties.map((property) => (
                  <button
                    key={property.id}
                    onClick={() => setSelectedProperty(property.id)}
                    className={`w-full text-right p-4 rounded-xl transition-all ${
                      selectedProperty === property.id
                        ? 'bg-gradient-to-r from-emerald-500/20 to-blue-500/20 border-2 border-emerald-500/50'
                        : 'bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <p className="font-bold text-slate-900 dark:text-white text-sm mb-1">
                      {property.address}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">
                      {property.owner} • {property.area}
                    </p>
                    <span className={`inline-block px-2 py-1 rounded-lg text-xs font-medium ${
                      property.status === 'معوقه'
                        ? 'bg-red-500/20 text-red-600 dark:text-red-400'
                        : 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                    }`}>
                      {property.status}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Info Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-blue-500/10 border border-emerald-500/20">
              <h4 className="font-bold text-slate-900 dark:text-white mb-2">
                راهنمای استفاده
              </h4>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5" />
                  <span>روی پین‌ها کلیک کنید تا جزئیات را ببینید</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5" />
                  <span>از کادر جستجو برای یافتن آدرس استفاده کنید</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5" />
                  <span>املاک قرمز نیاز به پرداخت دارند</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
