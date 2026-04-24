import { useState, useEffect, useCallback } from 'react';

// ====== Types ======
export interface Product {
  id: number;
  name: string;
  category: string;
  size?: string;
  description: string;
  features: string[];
  color: string;
  rating: number;
  price: number;
  badge?: string;
  image?: string;
  salesCount: number;
  createdAt: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  color: string;
  content: string[];
  image: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  message: string;
  date: string;
  isRead: boolean;
}

export interface SiteStats {
  totalVisits: number;
  dailyVisits: { date: string; visits: number }[];
  topProducts: { name: string; sales: number }[];
  recentReviews: { productName: string; author: string; rating: number; comment: string; date: string }[];
}

export interface AboutContent {
  title: string;
  highlightedWord: string;
  paragraphs: string[];
  stats: { value: string; label: string; color: string }[];
  features: { title: string; description: string }[];
  image: string;
}

// ====== Default Data ======
const defaultProducts: Product[] = [
  { id: 1, name: 'حفاضات برنس - مقاس 1', category: 'حفاضات', size: '1', description: 'حفاضات برنس الأكثر شهرة، مثالية للأطفال حديثي الولادة 2-5 كجم مع إمتصاص فائق وجوانب مطاطة.', features: ['إمتصاص فائق', 'جوانب مطاطة', 'ملمس قطني ناعم', 'حماية من التسريب'], color: '#8BD7EF', rating: 4.9, price: 4500, badge: 'الأكثر مبيعاً', image: 'https://images.unsplash.com/photo-1544126592-807daa2b565b?auto=format&fit=crop&q=80&w=800', salesCount: 342, createdAt: '2024-01-15' },
  { id: 2, name: 'حفاضات برنس - مقاس 3', category: 'حفاضات', size: '3', description: 'حفاضات برنس للأطفال 4-9 كجم، تصميم مريح يضمن حماية تدوم طويلاً.', features: ['إمتصاص فائق', 'جوانب مطاطة', 'حماية من التسريب', 'لطيفة على البشرة'], color: '#E84B8A', rating: 4.9, price: 5500, badge: 'جودة عالمية', image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&q=80&w=800', salesCount: 289, createdAt: '2024-01-20' },
  { id: 3, name: 'حفاضات عائلي - مقاس 4', category: 'حفاضات', size: '4', description: 'حفاضات عائلي الاقتصادية، توفر حماية ممتازة وجودة عالية بسعر موفر.', features: ['حماية إقتصادية', 'إمتصاص جيد', 'حماية من التسريب'], color: '#C4E0A3', rating: 4.7, price: 4000, badge: 'توفير', image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=800', salesCount: 198, createdAt: '2024-02-01' },
  { id: 4, name: 'حفاضات بلاند - مقاس 5', category: 'حفاضات', size: '5', description: 'حفاضات بلاند بتصميمها المريح وحمايتها التي تدوم طويلاً للأطفال 11-25 كجم.', features: ['تصميم مريح', 'حماية طويلة', 'حواجز مانعة للتسريب'], color: '#E46E6E', rating: 4.8, price: 6000, image: 'https://images.unsplash.com/photo-1544126592-807daa2b565b?auto=format&fit=crop&q=80&w=800', salesCount: 156, createdAt: '2024-02-10' },
  { id: 5, name: 'مناديل مبللة برنس بيبي', category: 'مناديل', description: 'مناديل مبللة ناعمة وآمنة، خالية من الكحول ومناسبة لبشرة الأطفال الحساسة.', features: ['خالية من الكحول', 'نعومة فائقة', 'ترطيب للبشرة'], color: '#8BD7EF', rating: 4.8, price: 2500, badge: 'جديد', image: 'https://images.unsplash.com/photo-1563212693-0248873752e2?auto=format&fit=crop&q=80&w=800', salesCount: 267, createdAt: '2024-03-01' },
  { id: 6, name: 'كريم برنس للحبيبات', category: 'العناية بالبشرة', description: 'كريم وقائي فعال يحمي بشرة طفلك من التهيج ويحافظ على رطوبتها.', features: ['حماية من التهيج', 'ترطيب عميق', 'آمن يومياً'], color: '#E84B8A', rating: 4.9, price: 3500, image: 'https://images.unsplash.com/photo-1614859324967-bdf471bba561?auto=format&fit=crop&q=80&w=800', salesCount: 178, createdAt: '2024-03-15' },
  { id: 7, name: 'حفاضات برنس - مقاس 2', category: 'حفاضات', size: '2', description: 'حفاضات برنس للأطفال 3-6 كجم، إمتصاص فائق ونعومة لا تضاهى.', features: ['إمتصاص فائق', 'محيط خصر مرن', 'حماية من التسريب'], color: '#C4E0A3', rating: 4.8, price: 5000, image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&q=80&w=800', salesCount: 234, createdAt: '2024-04-01' },
  { id: 8, name: 'حفاضات برنس - مقاس 6', category: 'حفاضات', size: '6', description: 'حفاضات برنس مقاس كبير 16+ كجم، توفر أقصى درجات الراحة والحماية.', features: ['حماية قصوى', 'جوانب مرنة جداً', 'إمتصاص كثيف'], color: '#8BD7EF', rating: 4.8, price: 7000, image: 'https://images.unsplash.com/photo-1544126592-807daa2b565b?auto=format&fit=crop&q=80&w=800', salesCount: 145, createdAt: '2024-04-15' },
];

const defaultBlogPosts: BlogPost[] = [
  { id: 1, title: 'كيف تختارين الحفاضة المناسبة لطفلك؟', excerpt: 'دليل شامل لاختيار الحفاضة الأنسب بناءً على عمر ووزن طفلك ونوع بشرته.', category: 'نصائح الأمهات', readTime: '5 دقائق', date: '2024-12-15', color: '#E84B8A', content: ['يجب أن تكون الحفاضة مناسبة لوزن طفلك وليس عمره.', 'تأكدي من أن الحفاضة لا تترك علامات حمراء على بشرة طفلك.', 'اختاري حفاضات خالية من العطور والمواد الكيميائية الضارة.', 'جربي ماركات مختلفة حتى تجدي الأنسب لطفلك.'], image: 'https://images.unsplash.com/photo-1544126592-807daa2b565b?auto=format&fit=crop&q=80&w=800' },
  { id: 2, title: '7 علامات تدل على حاجة طفلك لتغيير مقاس الحفاضة', excerpt: 'تعرفي على العلامات التي تدل على أن طفلك يحتاج لمقاس أكبر من الحفاضات.', category: 'العناية بالطفل', readTime: '4 دقائق', date: '2024-12-10', color: '#8BD7EF', content: ['تسرب متكرر رغم التغيير المنتظم.', 'علامات حمراء على الفخذين أو الخصر.', 'صعوبة في إغلاق اللاصق.', 'عدم راحة الطفل وبكاءه المستمر.'], image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&q=80&w=800' },
  { id: 3, title: 'الفرق بين أنواع الحفاضات وتقنيات الامتصاص', excerpt: 'شرح مفصل لتقنيات الامتصاص المختلفة وكيف تؤثر على راحة طفلك.', category: 'تعليمي', readTime: '6 دقائق', date: '2024-12-05', color: '#C4E0A3', content: ['تقنية الامتصاص الفائق تحول السائل إلى جل.', 'الطبقة الداخلية الناعمة تحمي بشرة الطفل.', 'حواجز التسرب الجانبية تمنع التسرب.', 'حفاضات برنس بيبي تستخدم أحدث تقنيات الامتصاص.'], image: 'https://images.unsplash.com/photo-1531983412531-1f49a365ff67?auto=format&fit=crop&q=80&w=800' },
];

const defaultMessages: ContactMessage[] = [
  { id: 1, name: 'أحمد محمد', email: 'ahmed@example.com', message: 'أريد الاستفسار عن أسعار الجملة لحفاضات برنس مقاس 3', date: '2024-12-20', isRead: false },
  { id: 2, name: 'سارة علي', email: 'sara@example.com', message: 'هل تتوفر لديكم خدمة التوصيل إلى عدن؟', date: '2024-12-19', isRead: true },
  { id: 3, name: 'فاطمة حسن', email: 'fatima@example.com', message: 'أريد أن أكون موزعة لمنتجاتكم في منطقتنا', date: '2024-12-18', isRead: false },
];

const defaultAbout: AboutContent = {
  title: 'قصة',
  highlightedWord: 'برنس بيبي',
  paragraphs: [
    'تأسست شركة برنس بيبي لصناعة الحفاظات والفوط الصحية والمناديل عام 2011م، وبدأت عملية الإنتاج عام 2012م في ضواحي العاصمة صنعاء مديرية همدان.',
    'كان الهدف الرئيسي من المشروع هو تلبية احتياجات المجتمع من منتجات وطنية ذات جودة عالمية، ورفد الاقتصاد الوطني من خلال إيجاد فرص عمل للعمالة الوطنية المبدعة. ونحن نلتزم بالتطوير المستمر كركيزة أساسية لضمان أفضل حماية وراحة لأطفالكم.',
  ],
  stats: [
    { value: '11+', label: 'سنة من الريادة', color: '#E84B8A' },
    { value: '20', label: 'منتجاً وطنياً', color: '#8BD7EF' },
    { value: '11', label: 'ميزة للمنتج', color: '#C4E0A3' },
  ],
  features: [
    { title: 'جودة عالية', description: 'نستخدم أفضل المواد لضمان راحة طفلك' },
    { title: 'آمنة للبشرة', description: 'خالية من المواد الكيميائية الضارة' },
    { title: 'توصيل سريع', description: 'نوصل منتجاتك لباب بيتك في أسرع وقت' },
    { title: 'رضا العملاء', description: 'نسعى دائماً لإرضاء عملائنا الكرام' },
  ],
  image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=1200',
};

const defaultStats: SiteStats = {
  totalVisits: 15420,
  dailyVisits: [
    { date: '2024-12-14', visits: 245 },
    { date: '2024-12-15', visits: 312 },
    { date: '2024-12-16', visits: 278 },
    { date: '2024-12-17', visits: 345 },
    { date: '2024-12-18', visits: 298 },
    { date: '2024-12-19', visits: 456 },
    { date: '2024-12-20', visits: 523 },
    { date: '2024-12-21', visits: 389 },
    { date: '2024-12-22', visits: 412 },
    { date: '2024-12-23', visits: 367 },
    { date: '2024-12-24', visits: 498 },
    { date: '2024-12-25', visits: 534 },
    { date: '2024-12-26', visits: 445 },
    { date: '2024-12-27', visits: 378 },
  ],
  topProducts: [
    { name: 'حفاضات برنس - مقاس 1', sales: 342 },
    { name: 'حفاضات برنس - مقاس 3', sales: 289 },
    { name: 'مناديل مبللة برنس بيبي', sales: 267 },
    { name: 'حفاضات برنس - مقاس 2', sales: 234 },
    { name: 'حفاضات عائلي - مقاس 4', sales: 198 },
  ],
  recentReviews: [
    { productName: 'حفاضات برنس - مقاس 1', author: 'أم سارة', rating: 5, comment: 'ممتازة جداً وناعمة على بشرة طفلي', date: '2024-12-20' },
    { productName: 'مناديل مبللة برنس بيبي', author: 'أم يوسف', rating: 4, comment: 'نعومة فائقة ورائحة جميلة', date: '2024-12-19' },
    { productName: 'كريم برنس للحبيبات', author: 'أم نور', rating: 5, comment: 'أفضل كريم استخدمته لطفلتي', date: '2024-12-18' },
    { productName: 'حفاضات برنس - مقاس 3', author: 'أم أحمد', rating: 5, comment: 'لا تسبب أي تسريب حتى في الليل', date: '2024-12-17' },
  ],
};

// ====== Storage Keys ======
const STORAGE_KEYS = {
  PRODUCTS: 'pb-admin-products',
  BLOG: 'pb-admin-blog',
  MESSAGES: 'pb-admin-messages',
  STATS: 'pb-admin-stats',
  AUTH: 'pb-admin-auth',
  ABOUT: 'pb-admin-about',
};

// ====== Auth ======
const ADMIN_CREDENTIALS = { username: 'admin', password: 'prince2024' };

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.AUTH) === 'true';
  });

  const login = useCallback((username: string, password: string): boolean => {
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      localStorage.setItem(STORAGE_KEYS.AUTH, 'true');
      setIsAuthenticated(true);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.AUTH);
    setIsAuthenticated(false);
  }, []);

  return { isAuthenticated, login, logout };
}

// ====== Generic store helper ======
function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return fallback;
}

function saveToStorage<T>(key: string, data: T) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch { /* storage full */ }
}

// ====== Products Store ======
export function useProductStore() {
  const [products, setProducts] = useState<Product[]>(() =>
    loadFromStorage(STORAGE_KEYS.PRODUCTS, defaultProducts)
  );

  useEffect(() => { saveToStorage(STORAGE_KEYS.PRODUCTS, products); }, [products]);

  const addProduct = useCallback((product: Omit<Product, 'id' | 'createdAt' | 'salesCount'>) => {
    setProducts(prev => [...prev, {
      ...product,
      id: Date.now(),
      salesCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
    }]);
  }, []);

  const updateProduct = useCallback((id: number, updates: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, []);

  const deleteProduct = useCallback((id: number) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  }, []);

  return { products, addProduct, updateProduct, deleteProduct };
}

// ====== Blog Store ======
export function useBlogStore() {
  const [posts, setPosts] = useState<BlogPost[]>(() =>
    loadFromStorage(STORAGE_KEYS.BLOG, defaultBlogPosts)
  );

  useEffect(() => { saveToStorage(STORAGE_KEYS.BLOG, posts); }, [posts]);

  const addPost = useCallback((post: Omit<BlogPost, 'id'>) => {
    setPosts(prev => [...prev, { ...post, id: Date.now() }]);
  }, []);

  const updatePost = useCallback((id: number, updates: Partial<BlogPost>) => {
    setPosts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, []);

  const deletePost = useCallback((id: number) => {
    setPosts(prev => prev.filter(p => p.id !== id));
  }, []);

  return { posts, addPost, updatePost, deletePost };
}

// ====== Messages Store ======
export function useMessageStore() {
  const [messages, setMessages] = useState<ContactMessage[]>(() =>
    loadFromStorage(STORAGE_KEYS.MESSAGES, defaultMessages)
  );

  useEffect(() => { saveToStorage(STORAGE_KEYS.MESSAGES, messages); }, [messages]);

  const addMessage = useCallback((msg: Omit<ContactMessage, 'id' | 'date' | 'isRead'>) => {
    setMessages(prev => [...prev, {
      ...msg,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      isRead: false,
    }]);
  }, []);

  const markAsRead = useCallback((id: number) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, isRead: true } : m));
  }, []);

  const deleteMessage = useCallback((id: number) => {
    setMessages(prev => prev.filter(m => m.id !== id));
  }, []);

  const unreadCount = messages.filter(m => !m.isRead).length;

  return { messages, addMessage, markAsRead, deleteMessage, unreadCount };
}

// ====== Stats Store ======
export function useStatsStore() {
  const [stats] = useState<SiteStats>(() =>
    loadFromStorage(STORAGE_KEYS.STATS, defaultStats)
  );

  return { stats };
}

// ====== About Store ======
export function useAboutStore() {
  const [about, setAbout] = useState<AboutContent>(() =>
    loadFromStorage(STORAGE_KEYS.ABOUT, defaultAbout)
  );

  useEffect(() => { saveToStorage(STORAGE_KEYS.ABOUT, about); }, [about]);

  const updateAbout = useCallback((updates: Partial<AboutContent>) => {
    setAbout(prev => ({ ...prev, ...updates }));
  }, []);

  return { about, updateAbout };
}

