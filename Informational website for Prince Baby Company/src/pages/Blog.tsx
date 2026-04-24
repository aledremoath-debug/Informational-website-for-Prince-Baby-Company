import { useState } from 'react';
import { Clock, Newspaper, Search, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import SEO from '@/components/SEO';
import { useBlogStore } from '@/hooks/useDashboardStore';

const categories = ['الكل', 'نصائح الأمهات', 'العناية بالطفل', 'تعليمي'];

export default function Blog() {
    const { posts: blogPosts } = useBlogStore();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('الكل');
    const [expandedPost, setExpandedPost] = useState<number | null>(null);

    const filteredPosts = blogPosts.filter(post => {
        const matchesSearch = post.title.includes(searchQuery) || post.excerpt.includes(searchQuery);
        const matchesCategory = selectedCategory === 'الكل' || post.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen pt-8 pb-12 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
            <SEO
                title="المدونة"
                description="مقالات ونصائح متخصصة في العناية بالأطفال والحفاضات من برنس بيبي."
            />
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 bg-[#E84B8A]/10 rounded-full px-4 py-2 mb-6">
                        <Newspaper className="w-4 h-4 text-[#E84B8A]" />
                        <span className="text-sm font-medium text-[#E84B8A]">مدونة برنس بيبي</span>
                    </div>
                    <h1
                        className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4"
                        style={{ fontFamily: 'Fredoka, sans-serif' }}
                    >
                        نصائح ومقالات <span className="text-[#E84B8A]">للأمهات</span>
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
                        كل ما تحتاجين معرفته عن العناية بطفلك وصحته
                    </p>
                </div>

                {/* Search & Filters */}
                <div className="mb-8 space-y-4">
                    <div className="relative max-w-lg mx-auto">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <Input
                            type="text"
                            placeholder="ابحث في المقالات..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-gray-200 focus:border-[#E84B8A] focus:ring-[#E84B8A]"
                        />
                    </div>

                    <div className="flex flex-wrap justify-center gap-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === category
                                    ? 'bg-[#E84B8A] text-white'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Blog Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredPosts.map((post) => (
                        <article
                            key={post.id}
                            className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
                        >
                            {/* Header Bar */}
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div
                                    className="absolute bottom-0 left-0 right-0 h-1.5"
                                    style={{ backgroundColor: post.color }}
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                                    <Newspaper className="w-5 h-5" style={{ color: post.color }} />
                                </div>
                            </div>

                            <div className="p-6">
                                {/* Category & Date */}
                                <div className="flex items-center justify-between mb-4">
                                    <span
                                        className="text-xs font-bold px-3 py-1 rounded-full"
                                        style={{ backgroundColor: `${post.color}20`, color: post.color }}
                                    >
                                        {post.category}
                                    </span>
                                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                                        <Clock className="w-3 h-3" />
                                        {post.readTime}
                                    </div>
                                </div>

                                {/* Title */}
                                <h3
                                    className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3 text-right leading-relaxed group-hover:text-[#E84B8A] transition-colors"
                                    style={{ fontFamily: 'Fredoka, sans-serif' }}
                                >
                                    {post.title}
                                </h3>

                                {/* Excerpt */}
                                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 text-right leading-relaxed">
                                    {post.excerpt}
                                </p>

                                {/* Expanded Content */}
                                {expandedPost === post.id && (
                                    <div className="mb-4 space-y-3 animate-in fade-in slide-in-from-top-4">
                                        {post.content.map((paragraph, idx) => (
                                            <div key={idx} className="flex items-start gap-2 text-right">
                                                <span className="text-[#E84B8A] mt-1 text-lg">•</span>
                                                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{paragraph}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Read More */}
                                <Button
                                    variant="ghost"
                                    onClick={() => setExpandedPost(expandedPost === post.id ? null : post.id)}
                                    className="w-full rounded-full text-[#E84B8A] hover:bg-[#E84B8A]/10 font-medium"
                                >
                                    {expandedPost === post.id ? 'إخفاء' : 'اقرأ المزيد'}
                                    <ChevronLeft className={`w-4 h-4 mr-1 transition-transform ${expandedPost === post.id ? 'rotate-90' : ''}`} />
                                </Button>
                            </div>
                        </article>
                    ))}
                </div>

                {filteredPosts.length === 0 && (
                    <div className="text-center py-16">
                        <Newspaper className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 dark:text-gray-400 text-lg">لم نجد مقالات مطابقة لبحثك</p>
                        <button
                            onClick={() => { setSearchQuery(''); setSelectedCategory('الكل'); }}
                            className="mt-2 text-[#E84B8A] hover:underline"
                        >
                            إعادة ضبط البحث
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
