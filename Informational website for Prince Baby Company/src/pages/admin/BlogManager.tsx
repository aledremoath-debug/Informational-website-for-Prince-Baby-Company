import { useState } from 'react';
import { useBlogStore, type BlogPost } from '@/hooks/useDashboardStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import ImageUpload from '@/components/ImageUpload';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  FileText,
  Clock,
  Calendar,
} from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

const blogCategories = ['نصائح الأمهات', 'العناية بالطفل', 'تعليمي'];
const colorOptions = ['#E84B8A', '#8BD7EF', '#C4E0A3', '#E46E6E', '#e5a338', '#9b87f5'];

export default function BlogManager() {
  const { posts, addPost, updatePost, deletePost } = useBlogStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const [form, setForm] = useState({
    title: '',
    excerpt: '',
    category: 'نصائح الأمهات',
    readTime: '5 دقائق',
    date: new Date().toISOString().split('T')[0],
    color: '#E84B8A',
    content: '',
    image: '',
  });

  const resetForm = () => {
    setForm({ title: '', excerpt: '', category: 'نصائح الأمهات', readTime: '5 دقائق', date: new Date().toISOString().split('T')[0], color: '#E84B8A', content: '', image: '' });
    setEditingPost(null);
  };

  const openAdd = () => { resetForm(); setIsFormOpen(true); };

  const openEdit = (post: BlogPost) => {
    setEditingPost(post);
    setForm({
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      readTime: post.readTime,
      date: post.date,
      color: post.color,
      content: post.content.join('\n'),
      image: post.image,
    });
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.excerpt) {
      toast.error('يرجى ملء العنوان والملخص');
      return;
    }

    const postData = {
      title: form.title,
      excerpt: form.excerpt,
      category: form.category,
      readTime: form.readTime,
      date: form.date,
      color: form.color,
      content: form.content.split('\n').filter(c => c.trim()),
      image: form.image,
    };

    if (editingPost) {
      updatePost(editingPost.id, postData);
      toast.success('تم تحديث المقال بنجاح');
    } else {
      addPost(postData);
      toast.success('تم إضافة المقال بنجاح');
    }
    setIsFormOpen(false);
    resetForm();
  };

  const handleDelete = () => {
    if (deleteId) {
      deletePost(deleteId);
      toast.success('تم حذف المقال');
      setDeleteId(null);
    }
  };

  const filteredPosts = posts.filter(p =>
    p.title.includes(searchQuery) || p.category.includes(searchQuery)
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: 'Fredoka, sans-serif' }}>
            <FileText className="w-7 h-7 inline-block ml-2 text-[#8BD7EF]" />
            إدارة المدونة
          </h1>
          <p className="text-gray-500 text-sm mt-1">{posts.length} مقال</p>
        </div>
        <Button
          onClick={openAdd}
          className="bg-gradient-to-r from-[#8BD7EF] to-[#E84B8A] hover:opacity-90 text-white rounded-xl px-6 shadow-lg shadow-[#8BD7EF]/20"
        >
          <Plus className="w-4 h-4 ml-2" />
          مقال جديد
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <Input
          placeholder="ابحث في المقالات..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pr-10 bg-white/5 border-white/10 text-white placeholder:text-gray-600 rounded-xl focus:border-[#8BD7EF]/50"
        />
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <AnimatePresence>
          {filteredPosts.map((post) => (
            <motion.article
              key={post.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-900/50 border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-all group"
            >
              {/* Image */}
              <div className="h-32 relative overflow-hidden">
                {post.image ? (
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: `${post.color}15` }}>
                    <FileText className="w-8 h-8" style={{ color: post.color }} />
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 h-1" style={{ backgroundColor: post.color }} />
              </div>

              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: `${post.color}20`, color: post.color }}
                  >
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Clock className="w-3 h-3" />
                    <span className="text-[10px]">{post.readTime}</span>
                  </div>
                </div>

                <h3 className="text-sm font-bold text-white mb-1 line-clamp-2">{post.title}</h3>
                <p className="text-xs text-gray-500 line-clamp-2 mb-3">{post.excerpt}</p>

                <div className="flex items-center justify-between text-[10px] text-gray-600 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {post.date}
                  </div>
                  <span>{post.content.length} فقرة</span>
                </div>

                <div className="flex gap-2 pt-3 border-t border-white/5">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => openEdit(post)}
                    className="flex-1 text-xs text-gray-400 hover:text-[#8BD7EF] hover:bg-[#8BD7EF]/10 rounded-lg"
                  >
                    <Pencil className="w-3.5 h-3.5 ml-1" />
                    تعديل
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setDeleteId(post.id)}
                    className="flex-1 text-xs text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg"
                  >
                    <Trash2 className="w-3.5 h-3.5 ml-1" />
                    حذف
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-16">
          <FileText className="w-12 h-12 text-gray-700 mx-auto mb-3" />
          <p className="text-gray-500">لا توجد مقالات مطابقة</p>
        </div>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-lg bg-slate-900 border-white/10 text-white max-h-[90vh] overflow-y-auto" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold" style={{ fontFamily: 'Fredoka, sans-serif' }}>
              {editingPost ? 'تعديل المقال' : 'مقال جديد'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div>
              <label className="text-sm font-medium text-gray-300 block mb-2">صورة المقال</label>
              <ImageUpload value={form.image} onChange={(url) => setForm({ ...form, image: url })} />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-300 block mb-2">العنوان *</label>
              <Input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="bg-white/5 border-white/10 text-white rounded-xl"
                placeholder="عنوان المقال..."
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-300 block mb-2">الملخص *</label>
              <Textarea
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                className="bg-white/5 border-white/10 text-white rounded-xl min-h-[60px] resize-none"
                placeholder="ملخص قصير..."
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-gray-300 block mb-2">الفئة</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 text-white rounded-xl text-sm focus:outline-none"
                >
                  {blogCategories.map(c => <option key={c} value={c} className="bg-slate-900">{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-300 block mb-2">وقت القراءة</label>
                <Input
                  value={form.readTime}
                  onChange={(e) => setForm({ ...form, readTime: e.target.value })}
                  className="bg-white/5 border-white/10 text-white rounded-xl"
                  placeholder="5 دقائق"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-300 block mb-2">المحتوى (سطر لكل فقرة)</label>
              <Textarea
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className="bg-white/5 border-white/10 text-white rounded-xl min-h-[120px] resize-none"
                placeholder={"الفقرة الأولى...\nالفقرة الثانية..."}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-300 block mb-2">لون المقال</label>
              <div className="flex gap-2">
                {colorOptions.map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setForm({ ...form, color: c })}
                    className={`w-8 h-8 rounded-full transition-all ${form.color === c ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-900 scale-110' : 'hover:scale-105'}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                type="submit"
                className="flex-1 bg-gradient-to-r from-[#8BD7EF] to-[#E84B8A] text-white rounded-xl py-5"
              >
                {editingPost ? 'حفظ التعديلات' : 'نشر المقال'}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setIsFormOpen(false)}
                className="text-gray-400 rounded-xl"
              >
                إلغاء
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent className="bg-slate-900 border-white/10 text-white" dir="rtl">
          <AlertDialogHeader>
            <AlertDialogTitle>حذف المقال</AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              هل أنت متأكد من حذف هذا المقال؟
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel className="bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl">إلغاء</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-500 hover:bg-red-600 text-white rounded-xl">حذف</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
