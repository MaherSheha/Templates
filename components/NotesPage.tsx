import React, { useState, useMemo } from 'react';
import {
  ChevronRight,
  Pin,
  Copy,
  Check,
  Pencil,
  Trash2,
  StickyNote,
  Plus,
} from 'lucide-react';
import { Note, NoteColor } from '../types';

interface NotesPageProps {
  notes: Note[];
  searchQuery: string;
  onBack: () => void;
  onAddNote: () => void;
  onEditNote: (note: Note) => void;
  onDeleteNote: (note: Note) => void;
  onTogglePin: (id: string) => void;
  onCopyNote: (note: Note) => void;
}

const NOTE_SURFACE_CLASSES: Record<NoteColor, string> = {
  default: 'oneui-card',
  blue: 'bg-[#edf5ff] dark:bg-[#132236] shadow-[0_1px_2px_rgba(3,129,254,0.06)]',
  green: 'bg-[#eaf8f0] dark:bg-[#11261b] shadow-[0_1px_2px_rgba(17,138,68,0.06)]',
  amber: 'bg-[#fff6e5] dark:bg-[#2a2112] shadow-[0_1px_2px_rgba(154,80,0,0.06)]',
  rose: 'bg-[#fef0f2] dark:bg-[#2b151a] shadow-[0_1px_2px_rgba(217,56,58,0.06)]',
};

const formatDate = (timestamp: number) => {
  try {
    return new Intl.DateTimeFormat('ar-SA', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(timestamp));
  } catch {
    return '';
  }
};

const NoteCard: React.FC<{
  note: Note;
  onEdit: () => void;
  onDelete: () => void;
  onTogglePin: () => void;
  onCopy: () => void;
}> = ({ note, onEdit, onDelete, onTogglePin, onCopy }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onCopy();
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <article
      onClick={onEdit}
      dir={note.direction ?? 'rtl'}
      className={`${NOTE_SURFACE_CLASSES[note.color]} rounded-[24px] md:rounded-[26px] p-4 flex flex-col justify-between gap-3 cursor-pointer transition-all duration-200 ease-out hover:shadow-[var(--oneui-shadow-card-hover)] active:scale-[0.99] min-h-[140px] fade-in`}
    >
      <div className="space-y-1.5 min-w-0">
        <div className="flex items-start justify-between gap-2">
          {note.title ? (
            <h3 className="font-semibold text-[var(--oneui-text)] text-sm md:text-[15px] leading-snug line-clamp-2 flex-1 min-w-0">
              {note.title}
            </h3>
          ) : (
            <span className="text-xs text-[var(--oneui-text-tertiary)] flex-1">
              بدون عنوان
            </span>
          )}
          <button
            type="button"
            onClick={e => {
              e.stopPropagation();
              onTogglePin();
            }}
            className={`w-7.5 h-7.5 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
              note.pinned
                ? 'bg-[var(--oneui-blue-tint)] text-[var(--oneui-blue)]'
                : 'bg-[var(--oneui-fill)]/70 text-[var(--oneui-text-secondary)] hover:text-[var(--oneui-blue)]'
            }`}
            title={note.pinned ? 'إلغاء التثبيت' : 'تثبيت الملاحظة'}
            aria-label={note.pinned ? 'إلغاء التثبيت' : 'تثبيت الملاحظة'}
          >
            <Pin className="w-3.5 h-3.5" />
          </button>
        </div>

        {note.content && (
          <p className="text-xs md:text-[13px] text-[var(--oneui-text-secondary)] leading-relaxed whitespace-pre-wrap line-clamp-5 break-words">
            {note.content}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--oneui-divider)]">
        <span className="text-[11px] text-[var(--oneui-text-tertiary)] tabular-nums truncate">
          {formatDate(note.updatedAt)}
        </span>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleCopyClick}
            className={`h-7.5 px-2.5 rounded-full flex items-center gap-1 text-[11px] font-semibold transition-colors cursor-pointer ${
              copied
                ? 'bg-[var(--oneui-green-tint)] text-[var(--oneui-green)]'
                : 'bg-[var(--oneui-blue-tint)] text-[var(--oneui-blue)] hover:brightness-95'
            }`}
            title="نسخ الملاحظة"
            aria-label="نسخ الملاحظة"
          >
            {copied ? <Check className="w-3 h-3" strokeWidth={2.5} /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'تم' : 'نسخ'}</span>
          </button>
          <button
            type="button"
            onClick={e => {
              e.stopPropagation();
              onEdit();
            }}
            className="w-7.5 h-7.5 rounded-full flex items-center justify-center bg-[var(--oneui-fill)]/80 text-[var(--oneui-text-secondary)] hover:text-[var(--oneui-blue)] transition-colors cursor-pointer"
            title="تعديل"
            aria-label="تعديل الملاحظة"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={e => {
              e.stopPropagation();
              onDelete();
            }}
            className="w-7.5 h-7.5 rounded-full flex items-center justify-center bg-[var(--oneui-fill)]/80 text-[var(--oneui-text-secondary)] hover:bg-[var(--oneui-red-tint)] hover:text-[var(--oneui-red)] transition-colors cursor-pointer"
            title="حذف"
            aria-label="حذف الملاحظة"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
};

const NotesPage: React.FC<NotesPageProps> = ({
  notes,
  searchQuery,
  onBack,
  onAddNote,
  onEditNote,
  onDeleteNote,
  onTogglePin,
  onCopyNote,
}) => {
  const { pinnedNotes, otherNotes } = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = notes
      .filter(n => {
        if (!q) return true;
        return n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q);
      })
      .sort((a, b) => b.updatedAt - a.updatedAt);

    return {
      pinnedNotes: filtered.filter(n => n.pinned),
      otherNotes: filtered.filter(n => !n.pinned),
    };
  }, [notes, searchQuery]);

  const hasResults = pinnedNotes.length > 0 || otherNotes.length > 0;

  return (
    <div className="py-6 md:py-8 w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4 px-1">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--oneui-text)] mb-1">
            الملاحظات
          </h2>
          <p className="text-sm text-[var(--oneui-text-secondary)] tabular-nums">
            {notes.length === 0
              ? 'احفظ أرقام التذاكر والملاحظات السريعة هنا'
              : `${notes.length} ملاحظة محفوظة محلياً`}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onAddNote}
            className="h-10 px-4.5 rounded-full bg-[var(--oneui-blue)] hover:bg-[var(--oneui-blue-hover)] text-[var(--oneui-on-blue)] text-[13px] font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" strokeWidth={2.25} />
            <span>ملاحظة جديدة</span>
          </button>
          <button
            onClick={onBack}
            className="h-10 px-4 rounded-full text-[var(--oneui-blue)] bg-[var(--oneui-blue-tint)] hover:brightness-95 dark:hover:brightness-110 text-[13px] font-semibold flex items-center justify-center gap-1 transition-all active:scale-95 cursor-pointer whitespace-nowrap"
          >
            <ChevronRight className="w-4 h-4" />
            <span>القوالب</span>
          </button>
        </div>
      </div>

      {!hasResults ? (
        <div className="py-20 px-6 text-center oneui-card rounded-[28px] fade-in">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[var(--oneui-blue-tint)] text-[var(--oneui-blue)] mb-4">
            <StickyNote className="w-6 h-6" />
          </div>
          <p className="text-[var(--oneui-text)] text-base font-semibold mb-1">
            {searchQuery.trim() ? 'لا توجد ملاحظات مطابقة' : 'لا توجد ملاحظات بعد'}
          </p>
          <p className="text-[var(--oneui-text-secondary)] text-sm mb-5">
            {searchQuery.trim()
              ? 'جرّب البحث بكلمة مختلفة.'
              : 'أضف ملاحظة جديدة لحفظ التفاصيل السريعة ونسخها بضغطة واحدة.'}
          </p>
          {!searchQuery.trim() && (
            <button
              onClick={onAddNote}
              className="h-10.5 px-6 rounded-full bg-[var(--oneui-blue)] hover:bg-[var(--oneui-blue-hover)] text-[var(--oneui-on-blue)] text-sm font-semibold inline-flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>إضافة ملاحظة</span>
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {pinnedNotes.length > 0 && (
            <section>
              <h3 className="text-xs font-semibold text-[var(--oneui-text-secondary)] px-2 mb-2.5">
                مثبّتة ({pinnedNotes.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                {pinnedNotes.map(note => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onEdit={() => onEditNote(note)}
                    onDelete={() => onDeleteNote(note)}
                    onTogglePin={() => onTogglePin(note.id)}
                    onCopy={() => onCopyNote(note)}
                  />
                ))}
              </div>
            </section>
          )}

          {otherNotes.length > 0 && (
            <section>
              {pinnedNotes.length > 0 && (
                <h3 className="text-xs font-semibold text-[var(--oneui-text-secondary)] px-2 mb-2.5">
                  الأخرى ({otherNotes.length})
                </h3>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                {otherNotes.map(note => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onEdit={() => onEditNote(note)}
                    onDelete={() => onDeleteNote(note)}
                    onTogglePin={() => onTogglePin(note.id)}
                    onCopy={() => onCopyNote(note)}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};

export default NotesPage;
