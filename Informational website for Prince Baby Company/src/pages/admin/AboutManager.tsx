import { useState } from 'react';
import { useAboutStore } from '@/hooks/useDashboardStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import ImageUpload from '@/components/ImageUpload';
import { Info, Plus, Trash2, Save } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export default function AboutManager() {
  const { about, updateAbout } = useAboutStore();
  const [form, setForm] = useState(about);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateAbout(form);
    toast.success('تم تحديث صفحة "من نحن" بنجاح');
  };

  const updateParagraph = (index: number, value: string) => {
    const newParagraphs = [...form.paragraphs];
    newParagraphs[index] = value;
    setForm({ ...form, paragraphs: newParagraphs });
  };

  const addParagraph = () => {
    setForm({ ...form, paragraphs: [...form.paragraphs, ''] });
  };

  const removeParagraph = (index: number) => {
    if (form.paragraphs.length <= 1) return;
    setForm({ ...form, paragraphs: form.paragraphs.filter((_, i) => i !== index) });
  };

  const updateStat = (index: number, field: string, value: string) => {
    const newStats = [...form.stats];
    newStats[index] = { ...newStats[index], [field]: value };
    setForm({ ...form, stats: newStats });
  };

  const updateFeature = (index: number, field: string, value: string) => {
    const newFeatures = [...form.features];
    newFeatures[index] = { ...newFeatures[index], [field]: value };
    setForm({ ...form, features: newFeatures });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: 'Fredoka, sans-serif' }}>
            <Info className="w-7 h-7 inline-block ml-2 text-[#E84B8A]" />
            إدارة "من نحن"
          </h1>
          <p className="text-gray-500 text-sm mt-1">تعديل محتوى وتفاصيل صفحة عن الشركة</p>
        </div>
        <Button
          onClick={handleSubmit}
          className="bg-gradient-to-r from-[#E84B8A] to-[#e5a338] hover:from-[#d63d7a] hover:to-[#d49430] text-white rounded-xl px-6 shadow-lg shadow-[#E84B8A]/20"
        >
          <Save className="w-4 h-4 ml-2" />
          حفظ التغييرات
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Main Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900/50 border border-white/5 rounded-2xl p-6"
        >
          <h2 className="text-xl font-bold text-white mb-6 border-b border-white/5 pb-4">المعلومات الأساسية والصورة</h2>
          
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-300 block mb-2">العنوان الرئيسي</label>
                <div className="flex gap-2">
                  <Input
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="bg-white/5 border-white/10 text-white rounded-xl"
                    placeholder="النص العادي (مثال: قصة)"
                  />
                  <Input
                    value={form.highlightedWord}
                    onChange={(e) => setForm({ ...form, highlightedWord: e.target.value })}
                    className="bg-white/5 border-[#E84B8A]/50 text-[#E84B8A] font-bold rounded-xl"
                    placeholder="الكلمة المميزة (مثال: برنس بيبي)"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-300 block">الفقرات الوصفية</label>
                  <Button type="button" variant="ghost" size="sm" onClick={addParagraph} className="text-[#8BD7EF] hover:bg-[#8BD7EF]/10 rounded-lg h-7 px-2 text-xs">
                    <Plus className="w-3 h-3 ml-1" /> إضافة فقرة
                  </Button>
                </div>
                <div className="space-y-3">
                  {form.paragraphs.map((p, index) => (
                    <div key={index} className="flex gap-2">
                      <Textarea
                        value={p}
                        onChange={(e) => updateParagraph(index, e.target.value)}
                        className="bg-white/5 border-white/10 text-white rounded-xl min-h-[80px]"
                        placeholder={`الفقرة ${index + 1}...`}
                      />
                      {form.paragraphs.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeParagraph(index)}
                          className="text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl shrink-0 h-10 w-10 mt-auto mb-auto"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-300 block mb-2">الصورة التعريفية</label>
              <ImageUpload
                value={form.image}
                onChange={(url) => setForm({ ...form, image: url })}
                className="h-full"
              />
            </div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.1 }}
           className="bg-slate-900/50 border border-white/5 rounded-2xl p-6"
        >
          <h2 className="text-xl font-bold text-white mb-6 border-b border-white/5 pb-4">الإحصائيات والأرقام المعبرة</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {form.stats.map((stat, index) => (
              <div key={index} className="bg-white/5 rounded-xl p-4 border border-white/5">
                 <div className="space-y-3">
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">القيمة (مثال: 11+)</label>
                      <Input
                        value={stat.value}
                        onChange={(e) => updateStat(index, 'value', e.target.value)}
                        className="bg-white/5 border-white/10 text-white font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">الوصف (مثال: سنة من الريادة)</label>
                      <Input
                        value={stat.label}
                        onChange={(e) => updateStat(index, 'label', e.target.value)}
                        className="bg-white/5 border-white/10 text-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">اللون</label>
                      <input
                         type="color"
                         value={stat.color}
                         onChange={(e) => updateStat(index, 'color', e.target.value)}
                         className="w-full h-8 rounded cursor-pointer bg-transparent"
                      />
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Features Section */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.2 }}
           className="bg-slate-900/50 border border-white/5 rounded-2xl p-6"
        >
          <h2 className="text-xl font-bold text-white mb-6 border-b border-white/5 pb-4">المميزات وقيم الشركة</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
             {form.features.map((feature, index) => (
               <div key={index} className="bg-white/5 rounded-xl p-4 border border-white/5">
                 <div className="space-y-3">
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">عنوان الميزة</label>
                      <Input
                        value={feature.title}
                        onChange={(e) => updateFeature(index, 'title', e.target.value)}
                        className="bg-white/5 border-white/10 text-white font-bold text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">وصف الميزة</label>
                      <Textarea
                        value={feature.description}
                        onChange={(e) => updateFeature(index, 'description', e.target.value)}
                        className="bg-white/5 border-white/10 text-white text-xs min-h-[80px]"
                      />
                    </div>
                 </div>
               </div>
             ))}
          </div>
        </motion.div>
      </form>
    </div>
  );
}
