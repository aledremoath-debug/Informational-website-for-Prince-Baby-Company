import { useProductStore, useBlogStore, useMessageStore, useStatsStore } from '@/hooks/useDashboardStore';
import {
  Package,
  FileText,
  MessageSquare,
  Eye,
  TrendingUp,
  Star,
  ShoppingBag,
  Users,
} from 'lucide-react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.4, ease: 'easeOut' as const },
  }),
};

export default function Overview() {
  const { products } = useProductStore();
  const { posts } = useBlogStore();
  const { messages, unreadCount } = useMessageStore();
  const { stats } = useStatsStore();

  const totalSales = products.reduce((sum, p) => sum + p.salesCount, 0);

  const statCards = [
    { label: 'إجمالي الزيارات', value: stats.totalVisits.toLocaleString(), icon: Eye, color: '#8BD7EF', bgClass: 'from-[#8BD7EF]/20 to-[#8BD7EF]/5' },
    { label: 'إجمالي المنتجات', value: products.length, icon: Package, color: '#E84B8A', bgClass: 'from-[#E84B8A]/20 to-[#E84B8A]/5' },
    { label: 'إجمالي المبيعات', value: totalSales.toLocaleString(), icon: ShoppingBag, color: '#C4E0A3', bgClass: 'from-[#C4E0A3]/20 to-[#C4E0A3]/5' },
    { label: 'المقالات', value: posts.length, icon: FileText, color: '#e5a338', bgClass: 'from-[#e5a338]/20 to-[#e5a338]/5' },
    { label: 'الرسائل الواردة', value: messages.length, icon: MessageSquare, color: '#9b87f5', bgClass: 'from-[#9b87f5]/20 to-[#9b87f5]/5' },
    { label: 'غير مقروءة', value: unreadCount, icon: Users, color: '#E46E6E', bgClass: 'from-[#E46E6E]/20 to-[#E46E6E]/5' },
  ];

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: 'Fredoka, sans-serif' }}>
          نظرة عامة
        </h1>
        <p className="text-gray-500 text-sm mt-1">ملخص شامل لأداء موقعك ومتجرك</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((card, i) => (
          <motion.div
            key={card.label}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            className={`bg-gradient-to-br ${card.bgClass} border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-all group`}
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${card.color}20` }}
              >
                <card.icon className="w-5 h-5" style={{ color: card.color }} />
              </div>
              <TrendingUp className="w-4 h-4 text-green-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <p className="text-2xl font-bold text-white">{card.value}</p>
            <p className="text-xs text-gray-500 mt-1">{card.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Visits Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-slate-900/50 border border-white/5 rounded-2xl p-6"
        >
          <h3 className="text-lg font-bold text-white mb-1" style={{ fontFamily: 'Fredoka, sans-serif' }}>
            <Eye className="w-5 h-5 inline-block ml-2 text-[#8BD7EF]" />
            زيارات الموقع
          </h3>
          <p className="text-xs text-gray-500 mb-6">آخر 14 يوم</p>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.dailyVisits}>
                <defs>
                  <linearGradient id="visitGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8BD7EF" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8BD7EF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis
                  dataKey="date"
                  stroke="rgba(255,255,255,0.2)"
                  tick={{ fill: '#6b7280', fontSize: 11 }}
                  tickFormatter={(v) => v.split('-').slice(1).join('/')}
                />
                <YAxis
                  stroke="rgba(255,255,255,0.2)"
                  tick={{ fill: '#6b7280', fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '13px',
                  }}
                  labelFormatter={(v) => `التاريخ: ${v}`}
                  formatter={(value: number) => [`${value} زيارة`, 'الزيارات']}
                />
                <Area
                  type="monotone"
                  dataKey="visits"
                  stroke="#8BD7EF"
                  strokeWidth={2.5}
                  fill="url(#visitGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Top Products Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-slate-900/50 border border-white/5 rounded-2xl p-6"
        >
          <h3 className="text-lg font-bold text-white mb-1" style={{ fontFamily: 'Fredoka, sans-serif' }}>
            <ShoppingBag className="w-5 h-5 inline-block ml-2 text-[#E84B8A]" />
            أكثر المنتجات مبيعاً
          </h3>
          <p className="text-xs text-gray-500 mb-6">ترتيب حسب عدد المبيعات</p>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.topProducts} layout="vertical">
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#E84B8A" />
                    <stop offset="100%" stopColor="#e5a338" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis type="number" stroke="rgba(255,255,255,0.2)" tick={{ fill: '#6b7280', fontSize: 11 }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={140}
                  stroke="rgba(255,255,255,0.2)"
                  tick={{ fill: '#d1d5db', fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '13px',
                  }}
                  formatter={(value: number) => [`${value} مبيعة`, 'المبيعات']}
                />
                <Bar dataKey="sales" fill="url(#barGradient)" radius={[0, 6, 6, 0]} barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Recent Reviews */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-slate-900/50 border border-white/5 rounded-2xl p-6"
      >
        <h3 className="text-lg font-bold text-white mb-6" style={{ fontFamily: 'Fredoka, sans-serif' }}>
          <Star className="w-5 h-5 inline-block ml-2 text-[#e5a338]" />
          آخر آراء العملاء
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {stats.recentReviews.map((review, i) => (
            <div
              key={i}
              className="bg-white/[0.03] border border-white/5 rounded-xl p-4 hover:border-white/10 transition-all"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-sm font-semibold text-white">{review.author}</p>
                  <p className="text-xs text-gray-500">{review.productName}</p>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-3.5 h-3.5 ${
                        idx < review.rating ? 'fill-[#e5a338] text-[#e5a338]' : 'text-gray-700'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">{review.comment}</p>
              <p className="text-[10px] text-gray-600 mt-2">{review.date}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
