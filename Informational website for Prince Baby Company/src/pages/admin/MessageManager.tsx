import { useState } from 'react';
import { useMessageStore } from '@/hooks/useDashboardStore';
import { Button } from '@/components/ui/button';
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
  MessageSquare,
  Mail,
  User,
  Calendar,
  Trash2,
  CheckCheck,
  Circle,
  Inbox,
} from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

type FilterType = 'all' | 'unread' | 'read';

export default function MessageManager() {
  const { messages, markAsRead, deleteMessage, unreadCount } = useMessageStore();
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [filter, setFilter] = useState<FilterType>('all');

  const selectedMessage = messages.find(m => m.id === selectedId);

  const filteredMessages = messages.filter(m => {
    if (filter === 'unread') return !m.isRead;
    if (filter === 'read') return m.isRead;
    return true;
  });

  const handleSelect = (id: number) => {
    setSelectedId(id);
    const msg = messages.find(m => m.id === id);
    if (msg && !msg.isRead) {
      markAsRead(id);
    }
  };

  const handleDelete = () => {
    if (deleteId) {
      deleteMessage(deleteId);
      if (selectedId === deleteId) setSelectedId(null);
      toast.success('تم حذف الرسالة');
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: 'Fredoka, sans-serif' }}>
          <MessageSquare className="w-7 h-7 inline-block ml-2 text-[#9b87f5]" />
          إدارة الرسائل
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {messages.length} رسالة · {unreadCount} غير مقروءة
        </p>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {([
          ['all', 'الكل', messages.length],
          ['unread', 'غير مقروءة', unreadCount],
          ['read', 'مقروءة', messages.length - unreadCount],
        ] as [FilterType, string, number][]).map(([key, label, count]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === key
                ? 'bg-[#9b87f5]/20 text-[#9b87f5]'
                : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
            }`}
          >
            {label}
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
              filter === key ? 'bg-[#9b87f5]/30' : 'bg-white/10'
            }`}>
              {count}
            </span>
          </button>
        ))}
      </div>

      {/* Messages Layout */}
      <div className="grid lg:grid-cols-5 gap-4 min-h-[500px]">
        {/* Messages List */}
        <div className="lg:col-span-2 space-y-2 max-h-[600px] overflow-y-auto pr-1">
          <AnimatePresence>
            {filteredMessages.map((msg) => (
              <motion.div
                key={msg.id}
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onClick={() => handleSelect(msg.id)}
                className={`p-4 rounded-xl cursor-pointer transition-all border ${
                  selectedId === msg.id
                    ? 'bg-[#9b87f5]/10 border-[#9b87f5]/30'
                    : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.05]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                    msg.isRead ? 'bg-gray-800' : 'bg-[#9b87f5]/20'
                  }`}>
                    <User className={`w-4 h-4 ${msg.isRead ? 'text-gray-500' : 'text-[#9b87f5]'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className={`text-sm font-semibold truncate ${msg.isRead ? 'text-gray-400' : 'text-white'}`}>
                        {msg.name}
                      </h4>
                      {!msg.isRead && <Circle className="w-2.5 h-2.5 fill-[#9b87f5] text-[#9b87f5] shrink-0" />}
                    </div>
                    <p className="text-xs text-gray-500 truncate">{msg.message}</p>
                    <p className="text-[10px] text-gray-600 mt-1">{msg.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredMessages.length === 0 && (
            <div className="text-center py-16">
              <Inbox className="w-10 h-10 text-gray-700 mx-auto mb-2" />
              <p className="text-gray-600 text-sm">لا توجد رسائل</p>
            </div>
          )}
        </div>

        {/* Message Detail */}
        <div className="lg:col-span-3">
          {selectedMessage ? (
            <motion.div
              key={selectedMessage.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-900/50 border border-white/5 rounded-2xl p-6 h-full"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#9b87f5] to-[#E84B8A] flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{selectedMessage.name}</h3>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Mail className="w-3.5 h-3.5" />
                      <span dir="ltr">{selectedMessage.email}</span>
                    </div>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setDeleteId(selectedMessage.id)}
                  className="text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex items-center gap-4 text-xs text-gray-500 mb-6 pb-4 border-b border-white/5">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {selectedMessage.date}
                </div>
                <div className="flex items-center gap-1">
                  <CheckCheck className={`w-3.5 h-3.5 ${selectedMessage.isRead ? 'text-[#C4E0A3]' : 'text-gray-600'}`} />
                  {selectedMessage.isRead ? 'مقروءة' : 'غير مقروءة'}
                </div>
              </div>

              <div className="bg-white/[0.02] rounded-xl p-5 border border-white/5">
                <p className="text-gray-300 leading-relaxed whitespace-pre-wrap text-sm">
                  {selectedMessage.message}
                </p>
              </div>

              {/* Reply via email link */}
              <div className="mt-6">
                <a
                  href={`mailto:${selectedMessage.email}?subject=رد على رسالتك - برنس بيبي`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#9b87f5]/20 text-[#9b87f5] rounded-xl text-sm font-medium hover:bg-[#9b87f5]/30 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  الرد عبر البريد
                </a>
              </div>
            </motion.div>
          ) : (
            <div className="bg-slate-900/30 border border-white/5 rounded-2xl h-full flex items-center justify-center">
              <div className="text-center">
                <MessageSquare className="w-12 h-12 text-gray-700 mx-auto mb-3" />
                <p className="text-gray-600 text-sm">اختر رسالة لعرض تفاصيلها</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent className="bg-slate-900 border-white/10 text-white" dir="rtl">
          <AlertDialogHeader>
            <AlertDialogTitle>حذف الرسالة</AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              هل أنت متأكد من حذف هذه الرسالة؟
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
