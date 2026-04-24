import { useState } from 'react';
import { useProductStore, type Product } from '@/hooks/useDashboardStore';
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
  Package,
  Star,
  ArrowUpDown,
} from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

const categories = ['حفاضات', 'مناديل', 'العناية بالبشرة'];
const colorOptions = ['#8BD7EF', '#E84B8A', '#C4E0A3', '#E46E6E', '#e5a338', '#9b87f5'];

type SortKey = 'name' | 'price' | 'salesCount' | 'rating';

export default function ProductManager() {
  const { products, addProduct, updateProduct, deleteProduct } = useProductStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortAsc, setSortAsc] = useState(true);

  // Form state
  const [form, setForm] = useState({
    name: '',
    category: 'حفاضات',
    size: '',
    description: '',
    features: '',
    color: '#8BD7EF',
    rating: 4.5,
    price: 0,
    badge: '',
    image: '',
  });

  const resetForm = () => {
    setForm({ name: '', category: 'حفاضات', size: '', description: '', features: '', color: '#8BD7EF', rating: 4.5, price: 0, badge: '', image: '' });
    setEditingProduct(null);
  };

  const openAdd = () => {
    resetForm();
    setIsFormOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      category: product.category,
      size: product.size || '',
      description: product.description,
      features: product.features.join('\n'),
      color: product.color,
      rating: product.rating,
      price: product.price,
      badge: product.badge || '',
      image: product.image || '',
    });
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.description || form.price <= 0) {
      toast.error('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    const productData = {
      name: form.name,
      category: form.category,
      size: form.size || undefined,
      description: form.description,
      features: form.features.split('\n').filter(f => f.trim()),
      color: form.color,
      rating: form.rating,
      price: form.price,
      badge: form.badge || undefined,
      image: form.image || undefined,
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
      toast.success('تم تحديث المنتج بنجاح');
    } else {
      addProduct(productData);
      toast.success('تم إضافة المنتج بنجاح');
    }
    setIsFormOpen(false);
    resetForm();
  };

  const handleDelete = () => {
    if (deleteId) {
      deleteProduct(deleteId);
      toast.success('تم حذف المنتج');
      setDeleteId(null);
    }
  };

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const filteredProducts = products
    .filter(p => p.name.includes(searchQuery) || p.category.includes(searchQuery))
    .sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortAsc ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return sortAsc ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number);
    });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: 'Fredoka, sans-serif' }}>
            <Package className="w-7 h-7 inline-block ml-2 text-[#E84B8A]" />
            إدارة المنتجات
          </h1>
          <p className="text-gray-500 text-sm mt-1">{products.length} منتج</p>
        </div>
        <Button
          onClick={openAdd}
          className="bg-gradient-to-r from-[#E84B8A] to-[#e5a338] hover:from-[#d63d7a] hover:to-[#d49430] text-white rounded-xl px-6 shadow-lg shadow-[#E84B8A]/20"
        >
          <Plus className="w-4 h-4 ml-2" />
          إضافة منتج
        </Button>
      </div>

      {/* Search & Sort */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <Input
            placeholder="ابحث عن منتج..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10 bg-white/5 border-white/10 text-white placeholder:text-gray-600 rounded-xl focus:border-[#E84B8A]/50"
          />
        </div>
        <div className="flex gap-2">
          {([['name', 'الاسم'], ['price', 'السعر'], ['salesCount', 'المبيعات']] as [SortKey, string][]).map(([key, label]) => (
            <button
              key={key}
              onClick={() => handleSort(key)}
              className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                sortKey === key ? 'bg-[#E84B8A]/20 text-[#E84B8A]' : 'bg-white/5 text-gray-400 hover:text-white'
              }`}
            >
              <ArrowUpDown className="w-3 h-3" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <AnimatePresence>
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-900/50 border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-all group"
            >
              {/* Image */}
              <div className="h-36 relative" style={{ backgroundColor: `${product.color}15` }}>
                {product.image && (
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                )}
                {product.badge && (
                  <span className="absolute top-3 right-3 bg-[#E84B8A] text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                    {product.badge}
                  </span>
                )}
                {product.size && (
                  <span className="absolute top-3 left-3 bg-black/40 backdrop-blur-sm text-white text-[10px] font-medium px-2 py-1 rounded-full">
                    مقاس {product.size}
                  </span>
                )}
              </div>

              {/* Info */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-bold text-white truncate flex-1">{product.name}</h3>
                  <div className="flex items-center gap-1 mr-2">
                    <Star className="w-3.5 h-3.5 fill-[#e5a338] text-[#e5a338]" />
                    <span className="text-xs text-gray-400">{product.rating}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 line-clamp-2 mb-3">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-[#E84B8A]">{product.price.toLocaleString()} ر.ي</span>
                  <span className="text-[10px] text-gray-600">{product.salesCount} مبيعة</span>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-3 pt-3 border-t border-white/5">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => openEdit(product)}
                    className="flex-1 text-xs text-gray-400 hover:text-[#8BD7EF] hover:bg-[#8BD7EF]/10 rounded-lg"
                  >
                    <Pencil className="w-3.5 h-3.5 ml-1" />
                    تعديل
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setDeleteId(product.id)}
                    className="flex-1 text-xs text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg"
                  >
                    <Trash2 className="w-3.5 h-3.5 ml-1" />
                    حذف
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-16">
          <Package className="w-12 h-12 text-gray-700 mx-auto mb-3" />
          <p className="text-gray-500">لا توجد منتجات مطابقة</p>
        </div>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-lg bg-slate-900 border-white/10 text-white max-h-[90vh] overflow-y-auto" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold" style={{ fontFamily: 'Fredoka, sans-serif' }}>
              {editingProduct ? 'تعديل المنتج' : 'إضافة منتج جديد'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            {/* Image Upload */}
            <div>
              <label className="text-sm font-medium text-gray-300 block mb-2">صورة المنتج</label>
              <ImageUpload value={form.image} onChange={(url) => setForm({ ...form, image: url })} />
            </div>

            {/* Name */}
            <div>
              <label className="text-sm font-medium text-gray-300 block mb-2">اسم المنتج *</label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="bg-white/5 border-white/10 text-white rounded-xl"
                placeholder="مثال: حفاضات برنس - مقاس 1"
              />
            </div>

            {/* Category & Size */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-gray-300 block mb-2">الفئة</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 text-white rounded-xl text-sm focus:outline-none focus:border-[#E84B8A]/50"
                >
                  {categories.map(c => <option key={c} value={c} className="bg-slate-900">{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-300 block mb-2">المقاس</label>
                <Input
                  value={form.size}
                  onChange={(e) => setForm({ ...form, size: e.target.value })}
                  className="bg-white/5 border-white/10 text-white rounded-xl"
                  placeholder="اختياري"
                />
              </div>
            </div>

            {/* Price & Rating */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-gray-300 block mb-2">السعر (ر.ي) *</label>
                <Input
                  type="number"
                  value={form.price || ''}
                  onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                  className="bg-white/5 border-white/10 text-white rounded-xl"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-300 block mb-2">التقييم</label>
                <Input
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  value={form.rating}
                  onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                  className="bg-white/5 border-white/10 text-white rounded-xl"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="text-sm font-medium text-gray-300 block mb-2">الوصف *</label>
              <Textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="bg-white/5 border-white/10 text-white rounded-xl min-h-[80px] resize-none"
                placeholder="وصف مختصر للمنتج..."
              />
            </div>

            {/* Features */}
            <div>
              <label className="text-sm font-medium text-gray-300 block mb-2">المميزات (سطر لكل ميزة)</label>
              <Textarea
                value={form.features}
                onChange={(e) => setForm({ ...form, features: e.target.value })}
                className="bg-white/5 border-white/10 text-white rounded-xl min-h-[80px] resize-none"
                placeholder={"إمتصاص فائق\nجوانب مطاطة\nملمس ناعم"}
              />
            </div>

            {/* Color */}
            <div>
              <label className="text-sm font-medium text-gray-300 block mb-2">اللون</label>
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

            {/* Badge */}
            <div>
              <label className="text-sm font-medium text-gray-300 block mb-2">شارة (اختيارية)</label>
              <Input
                value={form.badge}
                onChange={(e) => setForm({ ...form, badge: e.target.value })}
                className="bg-white/5 border-white/10 text-white rounded-xl"
                placeholder="مثال: جديد، الأكثر مبيعاً"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                type="submit"
                className="flex-1 bg-gradient-to-r from-[#E84B8A] to-[#e5a338] text-white rounded-xl py-5"
              >
                {editingProduct ? 'حفظ التعديلات' : 'إضافة المنتج'}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setIsFormOpen(false)}
                className="text-gray-400 hover:text-white rounded-xl"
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
            <AlertDialogTitle className="text-lg font-bold">حذف المنتج</AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              هل أنت متأكد من حذف هذا المنتج؟ لا يمكن التراجع عن هذا الإجراء.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel className="bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl">
              إلغاء
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-500 hover:bg-red-600 text-white rounded-xl"
            >
              حذف
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
