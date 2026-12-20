import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  LayoutGrid,
  Link2,
  HelpCircle,
  Smartphone,
  Plus,
  Search,
  Sun,
  Moon,
  ChevronUp,
  SlidersHorizontal,
  ArrowUpDown,
  ArrowDownAZ,
  ArrowUpZA,
  X,
  CheckCircle2,
  AlertCircle,
  StickyNote,
  Wrench,
  ShieldAlert,
  Settings2,
} from 'lucide-react';
import { Language, Category, Template, Note } from './types';
import { TEMPLATES } from './constants';
import TemplateCard from './components/TemplateCard';
import CreateTemplateModal from './components/CreateTemplateModal';
import PhoneProcessorModal from './components/PhoneProcessorModal';
import GuidePage from './components/GuidePage';
import ImportantLinksPage from './components/ImportantLinksPage';
import NotesPage from './components/NotesPage';
import NoteEditorModal from './components/NoteEditorModal';
import TroubleshootingPage from './components/TroubleshootingPage';
import ThemeSettingsModal, { type BackgroundTone, type DesignTheme } from './components/ThemeSettingsModal';

const storage = {
  get: <T,>(key: string, defaultValue: T): T => {
    try {
      const item = localStorage.getItem(key);
      if (!item) return defaultValue;
      return JSON.parse(item) as T;
    } catch (e) {
      console.error(`Error loading ${key} from storage:`, e);
      return defaultValue;
    }
  },
  set: (key: string, value: unknown) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(`Error saving ${key} to storage:`, e);
    }
  },
};

const readHexColor = (key: string, fallback: string) => {
  const value = storage.get<string>(key, fallback);
  return /^#[\da-f]{6}$/i.test(value) ? value : fallback;
};

const contrastingTextColor = (hex: string) => {
  const channels = hex.slice(1).match(/[\da-f]{2}/gi)?.map(value => parseInt(value, 16) / 255);
  if (!channels || channels.length !== 3) return '#ffffff';
  const [red, green, blue] = channels.map(channel =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  );
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue > 0.48 ? '#202124' : '#ffffff';
};

const App: React.FC = () => {
  const [backgroundTone, setBackgroundTone] = useState<BackgroundTone>(() => {
    const legacyTheme = storage.get<'light' | 'dark'>('theme', 'light');
    const savedTone = storage.get<string>('background_tone', legacyTheme === 'dark' ? 'dark' : 'white');
    return ['white', 'dark', 'light-gray', 'light-navy'].includes(savedTone)
      ? savedTone as BackgroundTone
      : 'white';
  });

  const isDark = backgroundTone === 'dark' || backgroundTone === 'light-navy';
  const [designTheme, setDesignTheme] = useState<DesignTheme>(() => {
    const savedTheme = storage.get<DesignTheme>('design_theme', 'oneui');
    return ['material', 'ios', 'oneui'].includes(savedTheme) ? savedTheme : 'oneui';
  });
  const [primaryColor, setPrimaryColor] = useState(() => readHexColor('primary_color', '#0381fe'));
  const [secondaryColor, setSecondaryColor] = useState(() => readHexColor('secondary_color', '#8b5cf6'));

  const [customTemplates, setCustomTemplates] = useState<Template[]>(() => {
    return storage.get<Template[]>('custom_templates', []);
  });

  const [notes, setNotes] = useState<Note[]>(() => {
    return storage.get<Note[]>('user_notes', []);
  });

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [isToastFading, setIsToastFading] = useState(false);
  const toastFadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastRemoveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const backupFadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const backupRemoveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const language: Language = 'ar';
  const [activeCategory, setActiveCategory] = useState<string | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [noteSearchQuery, setNoteSearchQuery] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [pendingDeleteNote, setPendingDeleteNote] = useState<Note | null>(null);
  const [isPhoneModalOpen, setIsPhoneModalOpen] = useState(false);
  const [isThemeSettingsOpen, setIsThemeSettingsOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const templateGridRef = useRef<HTMLDivElement>(null);
  const [showGridTop, setShowGridTop] = useState(false);
  const [currentView, setCurrentView] = useState<'templates' | 'notes' | 'troubleshooting' | 'guide' | 'links'>('templates');
  const [sortBy, setSortBy] = useState<'id' | 'az' | 'za'>('id');
  const [showBackupReminder, setShowBackupReminder] = useState(true);
  const [isBackupReminderFading, setIsBackupReminderFading] = useState(false);

  useEffect(() => {
    backupFadeTimerRef.current = setTimeout(() => {
      setIsBackupReminderFading(true);
    }, 3000);
    backupRemoveTimerRef.current = setTimeout(() => {
      setShowBackupReminder(false);
    }, 3500);
    return () => {
      if (backupFadeTimerRef.current) clearTimeout(backupFadeTimerRef.current);
      if (backupRemoveTimerRef.current) clearTimeout(backupRemoveTimerRef.current);
      if (toastFadeTimerRef.current) clearTimeout(toastFadeTimerRef.current);
      if (toastRemoveTimerRef.current) clearTimeout(toastRemoveTimerRef.current);
    };
  }, []);

  const dismissBackupReminder = () => {
    if (backupFadeTimerRef.current) clearTimeout(backupFadeTimerRef.current);
    if (backupRemoveTimerRef.current) clearTimeout(backupRemoveTimerRef.current);
    setIsBackupReminderFading(true);
    backupRemoveTimerRef.current = setTimeout(() => {
      setShowBackupReminder(false);
    }, 350);
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    templateGridRef.current?.scrollTo({ top: 0 });
    setShowGridTop(false);
  }, [currentView, activeCategory, searchQuery, sortBy]);

  useEffect(() => {
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'ar';
  }, []);

  useEffect(() => {
    storage.set('background_tone', backgroundTone);
    storage.set('theme', isDark ? 'dark' : 'light');
    document.documentElement.dataset.backgroundTone = backgroundTone;
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [backgroundTone, isDark]);

  useEffect(() => {
    storage.set('design_theme', designTheme);
    storage.set('primary_color', primaryColor);
    storage.set('secondary_color', secondaryColor);
    document.documentElement.dataset.designTheme = designTheme;
    document.documentElement.style.setProperty('--theme-primary', primaryColor);
    document.documentElement.style.setProperty('--theme-secondary', secondaryColor);
    document.documentElement.style.setProperty('--oneui-on-blue', contrastingTextColor(primaryColor));
  }, [designTheme, primaryColor, secondaryColor]);

  useEffect(() => {
    storage.set('custom_templates', customTemplates);
  }, [customTemplates]);

  useEffect(() => {
    storage.set('user_notes', notes);
  }, [notes]);

  const allTemplates = useMemo(() => [...TEMPLATES, ...customTemplates], [customTemplates]);

  const categories = useMemo(() => {
    const cats = new Set<string>();
    allTemplates.forEach(t => cats.add(t.category));
    return Array.from(cats);
  }, [allTemplates]);

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.toLowerCase();
    const filtered = allTemplates.filter(t => {
      const matchesCategory = activeCategory === 'All' || t.category === activeCategory;
      const matchesSearch =
        t.title.ar.toLowerCase().includes(q) ||
        (t.title.en && t.title.en.toLowerCase().includes(q)) ||
        t.content.ar.toLowerCase().includes(q) ||
        (t.content.en && t.content.en.toLowerCase().includes(q)) ||
        t.tags.some(tag => tag.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'id') {
        return a.id.localeCompare(b.id, undefined, { numeric: true, sensitivity: 'base' });
      } else if (sortBy === 'az') {
        return a.title.ar.localeCompare(b.title.ar, 'ar');
      } else {
        return b.title.ar.localeCompare(a.title.ar, 'ar');
      }
    });
  }, [allTemplates, activeCategory, searchQuery, sortBy]);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    if (toastFadeTimerRef.current) clearTimeout(toastFadeTimerRef.current);
    if (toastRemoveTimerRef.current) clearTimeout(toastRemoveTimerRef.current);
    setIsToastFading(false);
    setToast({ message, type });
    toastFadeTimerRef.current = setTimeout(() => {
      setIsToastFading(true);
    }, 2300);
    toastRemoveTimerRef.current = setTimeout(() => {
      setToast(null);
      setIsToastFading(false);
    }, 2700);
  };

  const toggleTheme = () => setBackgroundTone(prev => (prev === 'dark' ? 'white' : 'dark'));

  const toggleSort = () => {
    setSortBy(prev => {
      if (prev === 'id') return 'az';
      if (prev === 'az') return 'za';
      return 'id';
    });
  };

  const toggleCategory = () => {
    const allCats = ['All', ...categories];
    const currentIndex = allCats.indexOf(activeCategory);
    const nextIndex = (currentIndex + 1) % allCats.length;
    setActiveCategory(allCats[nextIndex]);
  };

  const handleSaveTemplate = (template: Template) => {
    if (editingTemplate) {
      const updated = customTemplates.map(t => (t.id === template.id ? template : t));
      setCustomTemplates(updated);
      showToast('تم تحديث القالب بنجاح');
    } else {
      const updated = [template, ...customTemplates];
      setCustomTemplates(updated);
      showToast('تم حفظ القالب بنجاح');
    }
    setIsCreateModalOpen(false);
    setEditingTemplate(null);
  };

  const confirmDeleteTemplate = () => {
    if (!pendingDeleteId) return;
    const updated = customTemplates.filter(t => t.id !== pendingDeleteId);
    setCustomTemplates(updated);
    storage.set('custom_templates', updated);
    setPendingDeleteId(null);
    showToast('تم حذف القالب');
  };

  const openEditModal = (template: Template) => {
    setEditingTemplate(template);
    setIsCreateModalOpen(true);
  };

  const handleSaveNote = (note: Note) => {
    setNotes(prev => {
      const updated = editingNote
        ? prev.map(n => (n.id === note.id ? note : n))
        : [note, ...prev];
      storage.set('user_notes', updated);
      return updated;
    });
    showToast(editingNote ? 'تم تحديث الملاحظة' : 'تم حفظ الملاحظة');
    setIsNoteModalOpen(false);
    setEditingNote(null);
  };

  const confirmDeleteNote = () => {
    if (!pendingDeleteNote) return;
    setNotes(prev => {
      const updated = prev.filter(n => n.id !== pendingDeleteNote.id);
      storage.set('user_notes', updated);
      return updated;
    });
    setPendingDeleteNote(null);
    showToast('تم حذف الملاحظة');
  };

  const handleTogglePinNote = (id: string) => {
    setNotes(prev => {
      const updated = prev.map(n => (n.id === id ? { ...n, pinned: !n.pinned } : n));
      storage.set('user_notes', updated);
      return updated;
    });
  };

  const handleCopyNote = (note: Note) => {
    const text = [note.title, note.content].filter(Boolean).join('\n');
    navigator.clipboard.writeText(text);
    showToast('تم نسخ الملاحظة');
  };

  const handleExport = () => {
    const payload = {
      version: 3,
      exportedAt: new Date().toISOString(),
      templates: customTemplates,
      notes,
      settings: { designTheme, backgroundTone, primaryColor, secondaryColor },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute('href', url);
    downloadAnchorNode.setAttribute('download', 'قوالبي_وملاحظاتي.json');
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
    URL.revokeObjectURL(url);
    showToast(`تم تصدير ${customTemplates.length} قالب و${notes.length} ملاحظة`);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = e => {
      try {
        const imported = JSON.parse(e.target?.result as string);
        const isRecord = (value: unknown): value is Record<string, unknown> =>
          Boolean(value) && typeof value === 'object' && !Array.isArray(value);
        const root = Array.isArray(imported) ? { templates: imported } : imported;
        if (!isRecord(root)) throw new Error('Invalid backup');

        const hasTemplates = Object.prototype.hasOwnProperty.call(root, 'templates');
        const hasNotes = Object.prototype.hasOwnProperty.call(root, 'notes');
        const importedTemplates = hasTemplates ? root.templates : undefined;
        const importedNotes = hasNotes ? root.notes : undefined;
        const validTemplates = Array.isArray(importedTemplates) && importedTemplates.every(template =>
          isRecord(template) && typeof template.id === 'string' && typeof template.category === 'string' &&
          isRecord(template.title) && typeof template.title.ar === 'string' && typeof template.title.en === 'string' &&
          isRecord(template.content) && typeof template.content.ar === 'string' && typeof template.content.en === 'string' &&
          Array.isArray(template.tags) && template.tags.every(tag => typeof tag === 'string')
        );
        const validNotes = Array.isArray(importedNotes) && importedNotes.every(note =>
          isRecord(note) && typeof note.id === 'string' && typeof note.title === 'string' &&
          typeof note.content === 'string' && typeof note.pinned === 'boolean' &&
          (note.direction === undefined || note.direction === 'rtl' || note.direction === 'ltr')
        );
        const settings = isRecord(root.settings) ? root.settings : root;
        const hasSettings = isRecord(root.settings) || ['designTheme', 'backgroundTone', 'primaryColor', 'secondaryColor']
          .some(key => Object.prototype.hasOwnProperty.call(root, key));
        if ((hasTemplates && !validTemplates) || (hasNotes && !validNotes) || (!hasTemplates && !hasNotes && !hasSettings)) {
          throw new Error('Invalid backup');
        }

        if (hasTemplates) setCustomTemplates(importedTemplates as Template[]);
        if (hasNotes) {
          const normalizedNotes = (importedNotes as Note[]).map(note => ({
            ...note,
            color: ['default', 'blue', 'green', 'amber', 'rose'].includes(note.color) ? note.color : 'default',
            updatedAt: Number.isFinite(note.updatedAt) ? note.updatedAt : Date.now(),
          }));
          setNotes(normalizedNotes);
        }
        if (['material', 'ios', 'oneui'].includes(String(settings.designTheme))) {
          setDesignTheme(settings.designTheme as DesignTheme);
        }
        if (['white', 'dark', 'light-gray', 'light-navy'].includes(String(settings.backgroundTone))) {
          setBackgroundTone(settings.backgroundTone as BackgroundTone);
        } else if (settings.theme === 'dark' || settings.theme === 'light') {
          setBackgroundTone(settings.theme === 'dark' ? 'dark' : 'white');
        }
        if (typeof settings.primaryColor === 'string' && /^#[\da-f]{6}$/i.test(settings.primaryColor)) {
          setPrimaryColor(settings.primaryColor);
        }
        if (typeof settings.secondaryColor === 'string' && /^#[\da-f]{6}$/i.test(settings.secondaryColor)) {
          setSecondaryColor(settings.secondaryColor);
        }
        showToast('Backup restored successfully');
      } catch {
        showToast('This JSON file is not a valid backup', 'error');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getCategoryLabel = (cat: string) => {
    if (cat === 'All') return 'كل الفئات';
    const labels: Record<string, string> = {
      [Category.Global]: 'العامة (Global)',
      [Category.Tickets]: 'التذاكر (Tickets)',
      Custom: 'مخصص',
    };
    return labels[cat] || cat;
  };

  const pendingDeleteTemplate = useMemo(
    () => customTemplates.find(t => t.id === pendingDeleteId) ?? null,
    [customTemplates, pendingDeleteId]
  );

  return (
    <div data-view={currentView} className="min-h-screen flex flex-col bg-[var(--oneui-bg)] text-[var(--oneui-text)] transition-colors duration-200 pb-26 md:pb-30">
      {/* Backup Reminder Popup (shown on every visit or reload) */}
      {showBackupReminder && (
        <div
          role="alert"
          className={`fixed top-3 left-1/2 -translate-x-1/2 z-[190] w-[calc(100%-24px)] max-w-xl oneui-dock rounded-[24px] p-3 md:px-4 md:py-3 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 fade-in transition-all duration-350 ease-out ${
            isBackupReminderFading
              ? 'opacity-0 -translate-y-2 pointer-events-none'
              : 'opacity-100 translate-y-0'
          }`}
        >
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            <div className="w-9 h-9 rounded-full bg-[var(--oneui-amber-tint)] text-[var(--oneui-amber)] flex items-center justify-center shrink-0">
              <ShieldAlert className="w-[18px] h-[18px]" />
            </div>
            <div className="flex-1 min-w-0 text-right">
              <p className="text-[13px] md:text-sm font-bold text-[var(--oneui-text)] leading-snug">
                تذكير: احفظ نسخة احتياطية
              </p>
              <p className="text-[11px] md:text-xs text-[var(--oneui-text-secondary)] leading-snug">
                صدّر بياناتك حتى لا تفقد الملاحظات أو القوالب.
              </p>
            </div>
            <button
              onClick={dismissBackupReminder}
              className="sm:hidden w-8 h-8 rounded-full flex items-center justify-center text-[var(--oneui-text-secondary)] hover:text-[var(--oneui-text)] hover:bg-[var(--oneui-fill)] shrink-0 active:scale-90 transition-all duration-200 cursor-pointer"
              aria-label="إغلاق التنبيه"
              title="إغلاق"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                setIsThemeSettingsOpen(true);
                dismissBackupReminder();
              }}
              className="flex-1 sm:flex-none h-9 px-4 rounded-full bg-[var(--oneui-blue)] hover:bg-[var(--oneui-blue-hover)] text-[var(--oneui-on-blue)] text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <Settings2 className="w-3.5 h-3.5 shrink-0" />
              <span>الإعدادات</span>
            </button>
            <button
              onClick={dismissBackupReminder}
              className="hidden sm:flex w-8 h-8 rounded-full items-center justify-center text-[var(--oneui-text-secondary)] hover:text-[var(--oneui-text)] hover:bg-[var(--oneui-fill)] shrink-0 active:scale-90 transition-all duration-200 cursor-pointer"
              aria-label="إغلاق التنبيه"
              title="إغلاق"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* One UI 9 Now-Bar style Toast */}
      {toast && (
        <div
          role="status"
          className={`fixed top-[68px] md:top-[76px] left-1/2 -translate-x-1/2 z-[180] px-5 py-2.5 rounded-full oneui-dock flex items-center gap-2 text-[13px] font-medium whitespace-nowrap text-[var(--oneui-text)] fade-in transition-all duration-350 ease-out ${
            isToastFading ? 'opacity-0 -translate-y-1.5 pointer-events-none' : 'opacity-100 translate-y-0'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 text-[var(--oneui-green)]" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 text-[var(--oneui-red)]" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Logo-Free Samsung One UI 9 Top Bar */}
      <nav
        id="navbar"
        className="sticky top-0 z-[100] h-[58px] md:h-[64px] oneui-glass px-2.5 md:px-6 flex items-center transition-colors duration-200"
      >
        <div className="max-w-6xl mx-auto w-full flex items-center justify-center">
          {/* Unified One UI Pill Bar */}
          <div className="flex items-center p-1 rounded-full bg-[var(--oneui-fill)] max-w-full overflow-x-auto no-scrollbar gap-0.5">
            <button
              onClick={() => setCurrentView('templates')}
              className={`h-8.5 md:h-9 px-2.5 lg:px-3.5 rounded-full flex items-center gap-1.5 text-xs md:text-[13px] whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                currentView === 'templates'
                  ? 'oneui-tab-active text-[var(--oneui-text)] font-semibold'
                  : 'text-[var(--oneui-text-secondary)] hover:text-[var(--oneui-text)] font-medium'
              }`}
              title="القوالب"
              aria-label="القوالب"
            >
              <LayoutGrid className="w-[15px] h-[15px] shrink-0" />
              <span className="hidden md:inline">القوالب</span>
            </button>

            <button
              onClick={() => setCurrentView(prev => (prev === 'notes' ? 'templates' : 'notes'))}
              className={`h-8.5 md:h-9 px-2.5 lg:px-3.5 rounded-full flex items-center gap-1.5 text-xs md:text-[13px] whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                currentView === 'notes'
                  ? 'oneui-tab-active text-[var(--oneui-text)] font-semibold'
                  : 'text-[var(--oneui-text-secondary)] hover:text-[var(--oneui-text)] font-medium'
              }`}
              title="الملاحظات"
              aria-label="الملاحظات"
            >
              <StickyNote className="w-[15px] h-[15px] shrink-0" />
              <span className="hidden md:inline">الملاحظات</span>
            </button>

            <button
              onClick={() => setCurrentView(prev => (prev === 'troubleshooting' ? 'templates' : 'troubleshooting'))}
              className={`h-8.5 md:h-9 px-2.5 lg:px-3.5 rounded-full flex items-center gap-1.5 text-xs md:text-[13px] whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                currentView === 'troubleshooting'
                  ? 'oneui-tab-active text-[var(--oneui-text)] font-semibold'
                  : 'text-[var(--oneui-text-secondary)] hover:text-[var(--oneui-text)] font-medium'
              }`}
              title="استكشاف الأخطاء"
              aria-label="استكشاف الأخطاء"
            >
              <Wrench className="w-[15px] h-[15px] shrink-0" />
              <span className="hidden md:inline">الأعطال</span>
            </button>

            <button
              onClick={() => setCurrentView(prev => (prev === 'links' ? 'templates' : 'links'))}
              className={`h-8.5 md:h-9 px-2.5 lg:px-3.5 rounded-full flex items-center gap-1.5 text-xs md:text-[13px] whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                currentView === 'links'
                  ? 'oneui-tab-active text-[var(--oneui-text)] font-semibold'
                  : 'text-[var(--oneui-text-secondary)] hover:text-[var(--oneui-text)] font-medium'
              }`}
              title="روابط هامة"
              aria-label="روابط هامة"
            >
              <Link2 className="w-[15px] h-[15px] shrink-0" />
              <span className="hidden md:inline">الروابط</span>
            </button>

            <button
              onClick={() => setCurrentView(prev => (prev === 'guide' ? 'templates' : 'guide'))}
              className={`h-8.5 md:h-9 px-2.5 lg:px-3.5 rounded-full flex items-center gap-1.5 text-xs md:text-[13px] whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                currentView === 'guide'
                  ? 'oneui-tab-active text-[var(--oneui-text)] font-semibold'
                  : 'text-[var(--oneui-text-secondary)] hover:text-[var(--oneui-text)] font-medium'
              }`}
              title="دليل الاستخدام"
              aria-label="دليل الاستخدام"
            >
              <HelpCircle className="w-[15px] h-[15px] shrink-0" />
              <span className="hidden md:inline">الدليل</span>
            </button>

            <div className="w-px h-5 bg-[var(--oneui-divider)] mx-0.5 shrink-0" aria-hidden="true" />

            <button
              onClick={() => setIsPhoneModalOpen(true)}
              className="h-8.5 md:h-9 px-2.5 lg:px-3.5 rounded-full flex items-center gap-1.5 text-xs md:text-[13px] font-medium text-[var(--oneui-blue)] hover:bg-[var(--oneui-blue-tint)] whitespace-nowrap shrink-0 transition-all active:scale-95 cursor-pointer"
              title="معالج الأرقام"
              aria-label="معالج الأرقام"
            >
              <Smartphone className="w-[15px] h-[15px] shrink-0" />
              <span className="hidden lg:inline">الأرقام</span>
            </button>

            <button
              onClick={() => setIsThemeSettingsOpen(true)}
              className="h-8.5 md:h-9 w-8.5 md:w-9 flex items-center justify-center rounded-full text-[var(--oneui-text-secondary)] hover:text-[var(--oneui-blue)] hover:bg-[var(--oneui-card)]/70 shrink-0 transition-all active:scale-95 cursor-pointer"
              title="إعدادات المظهر"
              aria-label="إعدادات المظهر"
            >
              <Settings2 className="w-[15px] h-[15px]" />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto w-full px-3 md:px-6 flex flex-col flex-1 min-h-0">
        <div key={currentView} className="fade-view flex flex-col flex-1 min-h-0">
          {currentView === 'templates' ? (
            <>
              {/* Sticky Category & Sort Bar (Pill Buttons, Fixed Size) */}
              <div className="sticky top-[58px] md:top-[64px] z-[90] oneui-glass pt-2.5 pb-3.5 transition-colors duration-200">
                <div className="flex flex-row items-center gap-2 md:gap-2.5">
                  <button
                    onClick={toggleCategory}
                    className="h-11 md:h-11.5 flex-1 sm:flex-none sm:w-[220px] px-4 rounded-full oneui-card text-[var(--oneui-text)] font-medium text-xs md:text-[13px] flex items-center justify-center gap-2 hover:bg-[var(--oneui-card-hover)] active:scale-[0.97] transition-all duration-200 overflow-hidden cursor-pointer"
                    title="تغيير الفئة"
                  >
                    <SlidersHorizontal className="w-4 h-4 text-[var(--oneui-blue)] shrink-0" />
                    <span className="truncate whitespace-nowrap">
                      {getCategoryLabel(activeCategory)}
                    </span>
                  </button>

                  <button
                    onClick={toggleSort}
                    className="h-11 md:h-11.5 w-[96px] sm:w-[168px] px-3 rounded-full oneui-card text-[var(--oneui-text)] font-medium text-xs md:text-[13px] flex items-center justify-center gap-1.5 md:gap-2 hover:bg-[var(--oneui-card-hover)] active:scale-[0.97] transition-all duration-200 shrink-0 cursor-pointer"
                    title="تغيير الترتيب"
                  >
                    <span className="text-[var(--oneui-blue)] shrink-0 flex items-center">
                      {sortBy === 'id' ? (
                        <ArrowUpDown className="w-4 h-4" />
                      ) : sortBy === 'az' ? (
                        <ArrowDownAZ className="w-4 h-4" />
                      ) : (
                        <ArrowUpZA className="w-4 h-4" />
                      )}
                    </span>
                    <span className="hidden sm:inline whitespace-nowrap">
                      {sortBy === 'id' ? 'الترتيب الافتراضي' : sortBy === 'az' ? 'من أ إلى ي' : 'من ي إلى أ'}
                    </span>
                    <span className="sm:hidden whitespace-nowrap">
                      {sortBy === 'id' ? 'افتراضي' : sortBy === 'az' ? 'أ - ي' : 'ي - أ'}
                    </span>
                  </button>

                  {showGridTop && (
                    <button
                      onClick={() => templateGridRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
                      className="md:hidden oneui-card size-11 shrink-0 rounded-full flex items-center justify-center text-[var(--oneui-blue)]"
                      aria-label="العودة للأعلى"
                    >
                      <ChevronUp className="size-5" />
                    </button>
                  )}
                  <span className="hidden md:inline text-xs font-medium text-[var(--oneui-text-secondary)] mr-auto tabular-nums whitespace-nowrap">
                    {filteredTemplates.length} قالب
                  </span>
                </div>
              </div>

              {/* Templates Grid: 2 mobile, 3 tablet, 4 desktop */}
              <div className="template-viewport mt-0.5">
                {filteredTemplates.length > 0 ? (
                  <div
                    ref={templateGridRef}
                    onScroll={event => setShowGridTop(event.currentTarget.scrollTop > 400)}
                    className="template-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
                  >
                    {filteredTemplates.map(template => (
                      <TemplateCard
                        key={template.id}
                        template={template}
                        language={language}
                        onEdit={
                          customTemplates.some(ct => ct.id === template.id)
                            ? () => openEditModal(template)
                            : undefined
                        }
                      />
                    ))}
                  </div>
                ) : (
                  <div className="max-h-full overflow-y-auto py-8 md:py-20 px-6 text-center oneui-card rounded-[28px] fade-in">
                    <div className="inline-flex items-center justify-center w-13 h-13 rounded-full bg-[var(--oneui-fill)] text-[var(--oneui-text-secondary)] mb-3">
                      <Search className="w-5 h-5" />
                    </div>
                    <p className="text-[var(--oneui-text)] text-base font-semibold mb-1">
                      لا توجد قوالب مطابقة
                    </p>
                    <p className="text-[var(--oneui-text-secondary)] text-sm">
                      جرّب تعديل كلمة البحث أو تغيير الفئة المحددة.
                    </p>
                  </div>
                )}
              </div>
            </>
          ) : currentView === 'notes' ? (
            <NotesPage
              notes={notes}
              searchQuery={noteSearchQuery}
              onBack={() => setCurrentView('templates')}
              onAddNote={() => {
                setEditingNote(null);
                setIsNoteModalOpen(true);
              }}
              onEditNote={note => {
                setEditingNote(note);
                setIsNoteModalOpen(true);
              }}
              onDeleteNote={note => setPendingDeleteNote(note)}
              onTogglePin={handleTogglePinNote}
              onCopyNote={handleCopyNote}
            />
          ) : currentView === 'troubleshooting' ? (
            <TroubleshootingPage onBack={() => setCurrentView('templates')} />
          ) : currentView === 'guide' ? (
            <GuidePage onBack={() => setCurrentView('templates')} />
          ) : (
            <ImportantLinksPage onBack={() => setCurrentView('templates')} />
          )}
        </div>
      </main>

      {/* Scroll to Top One UI Floating Circle */}
      <button
        onClick={scrollToTop}
        className={`fixed left-4 md:left-6 bottom-[88px] md:bottom-[96px] z-[120] w-12 h-12 rounded-full oneui-dock flex items-center justify-center text-[var(--oneui-blue)] transition-all duration-300 ease-out active:scale-90 cursor-pointer ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label="العودة للأعلى"
        title="العودة للأعلى"
      >
        <ChevronUp className="w-5 h-5" strokeWidth={2.25} />
      </button>

      {/* One UI 9 Now-Bar Floating Bottom Dock (Templates & Notes) */}
      {(currentView === 'templates' || currentView === 'notes') && (
        <div className="action-dock fixed bottom-0 inset-x-0 z-[110] px-3 md:px-4 pb-4 md:pb-6 pointer-events-none fade-in">
          <div className="max-w-lg mx-auto pointer-events-auto oneui-dock rounded-full p-1.5 flex items-center gap-2 transition-colors duration-200">
            {/* Circular One UI Blue Add Button */}
            <button
              onClick={() => {
                if (currentView === 'notes') {
                  setEditingNote(null);
                  setIsNoteModalOpen(true);
                } else {
                  setEditingTemplate(null);
                  setIsCreateModalOpen(true);
                }
              }}
              className="w-11 h-11 flex items-center justify-center shrink-0 rounded-full bg-[var(--oneui-blue)] hover:bg-[var(--oneui-blue-hover)] text-[var(--oneui-on-blue)] transition-all active:scale-90 cursor-pointer"
              aria-label={currentView === 'notes' ? 'إضافة ملاحظة جديدة' : 'إضافة قالب جديد'}
              title={currentView === 'notes' ? 'إضافة ملاحظة جديدة' : 'إضافة قالب جديد'}
            >
              <Plus className="w-5 h-5" strokeWidth={2.25} />
            </button>

            {/* Recessed Pill Search Input */}
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-[var(--oneui-text-secondary)] absolute top-1/2 -translate-y-1/2 right-3.5 pointer-events-none" />
              <input
                type="text"
                value={currentView === 'notes' ? noteSearchQuery : searchQuery}
                onChange={e =>
                  currentView === 'notes'
                    ? setNoteSearchQuery(e.target.value)
                    : setSearchQuery(e.target.value)
                }
                placeholder={currentView === 'notes' ? 'بحث في الملاحظات' : 'بحث في القوالب'}
                className="w-full h-11 pr-10 pl-9 rounded-full bg-[var(--oneui-fill)] text-[var(--oneui-text)] placeholder:text-[var(--oneui-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--oneui-blue)]/40 text-sm transition-all"
              />
              {(currentView === 'notes' ? noteSearchQuery : searchQuery) && (
                <button
                  onClick={() =>
                    currentView === 'notes' ? setNoteSearchQuery('') : setSearchQuery('')
                  }
                  className="absolute top-1/2 -translate-y-1/2 left-2.5 w-5.5 h-5.5 rounded-full flex items-center justify-center bg-[var(--oneui-text-tertiary)] text-[var(--oneui-card)] cursor-pointer"
                  aria-label="مسح البحث"
                >
                  <X className="w-3 h-3" strokeWidth={2.5} />
                </button>
              )}
            </div>

            {/* Circular Light / Dark Toggle */}
            <button
              onClick={toggleTheme}
              className="w-11 h-11 flex items-center justify-center shrink-0 rounded-full bg-[var(--oneui-fill)] text-[var(--oneui-text)] hover:bg-[var(--oneui-fill-hover)] transition-colors active:scale-90 cursor-pointer"
              title={isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
              aria-label={isDark ? 'تبديل للوضع النهاري' : 'تبديل للوضع الليلي'}
            >
              {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>
          </div>
        </div>
      )}

      {/* One UI 9 Thumb-Friendly Rounded Dialog for Delete Confirmation */}
      {pendingDeleteId && (
        <div
          className="fixed inset-0 z-[200] flex items-end md:items-center justify-center p-4 bg-black/45 backdrop-blur-[4px] fade-modal-backdrop"
          onClick={() => setPendingDeleteId(null)}
        >
          <div
            className="w-full max-w-sm rounded-[28px] bg-[var(--oneui-elevated)] oneui-dock p-6 text-right fade-modal-panel"
            onClick={e => e.stopPropagation()}
          >
            <h3 className="text-[18px] font-bold text-[var(--oneui-text)] mb-2">
              حذف القالب؟
            </h3>
            <p className="text-sm text-[var(--oneui-text-secondary)] leading-relaxed mb-6">
              سيتم حذف{' '}
              <span className="font-semibold text-[var(--oneui-text)]">
                {pendingDeleteTemplate?.title.ar || 'هذا القالب'}
              </span>{' '}
              نهائياً من قوالبك المخصصة.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => setPendingDeleteId(null)}
                className="h-11 rounded-full text-sm font-semibold text-[var(--oneui-text)] bg-[var(--oneui-fill)] hover:bg-[var(--oneui-fill-hover)] transition-colors cursor-pointer"
              >
                إلغاء
              </button>
              <button
                onClick={confirmDeleteTemplate}
                className="h-11 rounded-full text-sm font-semibold bg-[var(--oneui-red)] text-white hover:brightness-95 transition-all cursor-pointer"
              >
                حذف
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog for Notes */}
      {pendingDeleteNote && (
        <div
          className="fixed inset-0 z-[200] flex items-end md:items-center justify-center p-4 bg-black/45 backdrop-blur-[4px] fade-modal-backdrop"
          onClick={() => setPendingDeleteNote(null)}
        >
          <div
            className="w-full max-w-sm rounded-[28px] bg-[var(--oneui-elevated)] oneui-dock p-6 text-right fade-modal-panel"
            onClick={e => e.stopPropagation()}
          >
            <h3 className="text-[18px] font-bold text-[var(--oneui-text)] mb-2">
              حذف الملاحظة؟
            </h3>
            <p className="text-sm text-[var(--oneui-text-secondary)] leading-relaxed mb-6">
              سيتم حذف{' '}
              <span className="font-semibold text-[var(--oneui-text)]">
                {pendingDeleteNote.title || 'هذه الملاحظة'}
              </span>{' '}
              نهائياً.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => setPendingDeleteNote(null)}
                className="h-11 rounded-full text-sm font-semibold text-[var(--oneui-text)] bg-[var(--oneui-fill)] hover:bg-[var(--oneui-fill-hover)] transition-colors cursor-pointer"
              >
                إلغاء
              </button>
              <button
                onClick={confirmDeleteNote}
                className="h-11 rounded-full text-sm font-semibold bg-[var(--oneui-red)] text-white hover:brightness-95 transition-all cursor-pointer"
              >
                حذف
              </button>
            </div>
          </div>
        </div>
      )}

      <NoteEditorModal
        isOpen={isNoteModalOpen}
        onClose={() => {
          setIsNoteModalOpen(false);
          setEditingNote(null);
        }}
        onSave={handleSaveNote}
        noteToEdit={editingNote}
      />

      <CreateTemplateModal
        isOpen={isCreateModalOpen}
        onClose={() => {
          setIsCreateModalOpen(false);
          setEditingTemplate(null);
        }}
        onSave={handleSaveTemplate}
        language={language}
        existingCategories={categories}
        templateToEdit={editingTemplate}
        onDelete={template => {
          setPendingDeleteId(template.id);
          setEditingTemplate(null);
          setIsCreateModalOpen(false);
        }}
      />

      <PhoneProcessorModal
        isOpen={isPhoneModalOpen}
        onClose={() => setIsPhoneModalOpen(false)}
      />

      <ThemeSettingsModal
        isOpen={isThemeSettingsOpen}
        onClose={() => setIsThemeSettingsOpen(false)}
        designTheme={designTheme}
        onDesignThemeChange={setDesignTheme}
        backgroundTone={backgroundTone}
        onBackgroundToneChange={setBackgroundTone}
        primaryColor={primaryColor}
        onPrimaryColorChange={setPrimaryColor}
        secondaryColor={secondaryColor}
        onSecondaryColorChange={setSecondaryColor}
        onExportBackup={handleExport}
        onImportBackup={handleImport}
      />
    </div>
  );
};

export default App;
