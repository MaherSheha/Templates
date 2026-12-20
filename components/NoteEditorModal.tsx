import React, { useState, useEffect, useRef } from 'react';
import { X, Pin, AlignLeft, AlignRight } from 'lucide-react';
import { Note, NoteColor, TextDirection } from '../types';

interface NoteEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (note: Note) => void;
  noteToEdit?: Note | null;
}

const COLOR_OPTIONS: { id: NoteColor; label: string; dotClass: string }[] = [
  { id: 'default', label: 'افتراضي', dotClass: 'bg-[#d8dbe2] dark:bg-[#3a3a42]' },
  { id: 'blue', label: 'أزرق', dotClass: 'bg-[#3e91ff]' },
  { id: 'green', label: 'أخضر', dotClass: 'bg-[#38b86d]' },
  { id: 'amber', label: 'كهرماني', dotClass: 'bg-[#f5a623]' },
  { id: 'rose', label: 'وردي', dotClass: 'bg-[#f06277]' },
];

const NoteEditorModal: React.FC<NoteEditorModalProps> = ({
  isOpen,
  onClose,
  onSave,
  noteToEdit,
}) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [pinned, setPinned] = useState(false);
  const [color, setColor] = useState<NoteColor>('default');
  const [direction, setDirection] = useState<TextDirection>('rtl');
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (noteToEdit) {
      setTitle(noteToEdit.title);
      setContent(noteToEdit.content);
      setPinned(noteToEdit.pinned);
      setColor(noteToEdit.color);
      setDirection(noteToEdit.direction ?? 'rtl');
    } else {
      setTitle('');
      setContent('');
      setPinned(false);
      setColor('default');
      setDirection('rtl');
    }
    setTimeout(() => titleRef.current?.focus(), 60);
  }, [noteToEdit, isOpen]);

  if (!isOpen) return null;

  const canSave = title.trim().length > 0 || content.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave) return;

    const note: Note = {
      id: noteToEdit
        ? noteToEdit.id
        : `note_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      title: title.trim(),
      content: content.trim(),
      pinned,
      color,
      direction,
      updatedAt: Date.now(),
    };
    onSave(note);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end md:items-center justify-center p-2.5 md:p-4 bg-black/45 backdrop-blur-[4px] fade-modal-backdrop"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-[28px] bg-[var(--oneui-elevated)] oneui-dock overflow-hidden fade-modal-panel"
        onClick={e => e.stopPropagation()}
      >
        <div className="md:hidden w-10 h-1 bg-[var(--oneui-text-tertiary)]/50 rounded-full mx-auto mt-3" />

        <div className="px-6 pt-5 pb-3 flex items-center justify-between gap-3">
          <h2 className="text-[19px] font-bold text-[var(--oneui-text)]">
            {noteToEdit ? 'تعديل الملاحظة' : 'ملاحظة جديدة'}
          </h2>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPinned(prev => !prev)}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                pinned
                  ? 'bg-[var(--oneui-blue-tint)] text-[var(--oneui-blue)]'
                  : 'bg-[var(--oneui-fill)] text-[var(--oneui-text-secondary)] hover:text-[var(--oneui-text)]'
              }`}
              title={pinned ? 'إلغاء التثبيت' : 'تثبيت الملاحظة'}
              aria-label={pinned ? 'إلغاء التثبيت' : 'تثبيت الملاحظة'}
            >
              <Pin className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-[var(--oneui-fill)] text-[var(--oneui-text-secondary)] hover:text-[var(--oneui-text)] transition-colors cursor-pointer"
              aria-label="إغلاق"
            >
              <X className="w-4 h-4" strokeWidth={2.25} />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="px-6 pb-6 pt-2 space-y-4">
          <input
            ref={titleRef}
            type="text"
            dir={direction}
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="العنوان (اختياري)"
            className="w-full py-3 px-4 rounded-[18px] bg-[var(--oneui-fill)] text-[var(--oneui-text)] placeholder:text-[var(--oneui-text-tertiary)] focus:ring-2 focus:ring-[var(--oneui-blue)]/40 outline-none transition-all text-sm font-semibold"
          />

          <textarea
            rows={6}
            dir={direction}
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="اكتب ملاحظتك هنا... (أرقام تذاكر، أرقام عملاء، خطوات سريعة)"
            className="w-full py-3 px-4 rounded-[18px] bg-[var(--oneui-fill)] text-[var(--oneui-text)] placeholder:text-[var(--oneui-text-tertiary)] focus:ring-2 focus:ring-[var(--oneui-blue)]/40 outline-none transition-all text-sm leading-relaxed resize-none"
          />

          <fieldset className="flex items-center justify-between gap-3 px-1">
            <legend className="text-xs font-medium text-[var(--oneui-text-secondary)]">Text direction</legend>
            <div className="flex items-center rounded-full bg-[var(--oneui-fill)] p-1">
              {(['rtl', 'ltr'] as const).map(option => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setDirection(option)}
                  aria-pressed={direction === option}
                  className={`h-8 px-3 rounded-full flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    direction === option
                      ? 'bg-[var(--oneui-elevated)] text-[var(--oneui-blue)] shadow-sm'
                      : 'text-[var(--oneui-text-secondary)] hover:text-[var(--oneui-text)]'
                  }`}
                >
                  {option === 'rtl' ? <AlignRight className="h-3.5 w-3.5" /> : <AlignLeft className="h-3.5 w-3.5" />}
                  {option.toUpperCase()}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Subtle Color Selector */}
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-medium text-[var(--oneui-text-secondary)]">
              لون البطاقة
            </span>
            <div className="flex items-center gap-2">
              {COLOR_OPTIONS.map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setColor(opt.id)}
                  title={opt.label}
                  aria-label={opt.label}
                  className={`w-6.5 h-6.5 rounded-full transition-transform cursor-pointer ${opt.dotClass} ${
                    color === opt.id
                      ? 'ring-2 ring-offset-2 ring-[var(--oneui-blue)] ring-offset-[var(--oneui-elevated)] scale-110'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="h-11.5 rounded-full font-semibold text-sm text-[var(--oneui-text)] bg-[var(--oneui-fill)] hover:bg-[var(--oneui-fill-hover)] transition-colors cursor-pointer"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={!canSave}
              className={`h-11.5 rounded-full font-semibold text-sm transition-all ${
                canSave
                  ? 'bg-[var(--oneui-blue)] hover:bg-[var(--oneui-blue-hover)] text-[var(--oneui-on-blue)] cursor-pointer active:scale-[0.98]'
                  : 'bg-[var(--oneui-fill)] text-[var(--oneui-text-tertiary)] cursor-not-allowed'
              }`}
            >
              {noteToEdit ? 'حفظ التعديلات' : 'حفظ الملاحظة'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoteEditorModal;
