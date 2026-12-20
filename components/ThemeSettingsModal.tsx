import React from 'react';
import { Check, Download, Palette, Upload, X } from 'lucide-react';

export type DesignTheme = 'material' | 'ios' | 'oneui';
export type BackgroundTone = 'white' | 'dark' | 'light-gray' | 'light-navy';

interface ThemeSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  designTheme: DesignTheme;
  onDesignThemeChange: (theme: DesignTheme) => void;
  backgroundTone: BackgroundTone;
  onBackgroundToneChange: (tone: BackgroundTone) => void;
  primaryColor: string;
  onPrimaryColorChange: (color: string) => void;
  secondaryColor: string;
  onSecondaryColorChange: (color: string) => void;
  onExportBackup: () => void;
  onImportBackup: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const BACKGROUNDS: { id: BackgroundTone; name: string; color: string }[] = [
  { id: 'white', name: 'أبيض', color: '#ffffff' },
  { id: 'dark', name: 'الوضع الداكن', color: '#15171c' },
  { id: 'light-gray', name: 'رمادي فاتح', color: '#e9edf2' },
  { id: 'light-navy', name: 'أزرق كحلي', color: '#12243a' },
];

const THEMES: { id: DesignTheme; name: string; description: string }[] = [
  { id: 'material', name: 'جوجل ماتيريال', description: 'أسطح واضحة وحواف مستقيمة وظلال خفيفة' },
  { id: 'ios', name: 'آبل iOS', description: 'ألواح ناعمة وشفافة بطابع آبل' },
  { id: 'oneui', name: 'سامسونج One UI', description: 'مساحات واسعة وبطاقات وأزرار مستديرة' },
];

const ThemeSettingsModal: React.FC<ThemeSettingsModalProps> = ({
  isOpen,
  onClose,
  designTheme,
  onDesignThemeChange,
  backgroundTone,
  onBackgroundToneChange,
  primaryColor,
  onPrimaryColorChange,
  secondaryColor,
  onSecondaryColorChange,
  onExportBackup,
  onImportBackup,
}) => {
  if (!isOpen) return null;

  const resetColors = () => {
    onPrimaryColorChange('#0381fe');
    onSecondaryColorChange('#8b5cf6');
  };

  return (
    <div
      className="fixed inset-0 z-[210] flex items-end md:items-center justify-center p-3 md:p-5 bg-black/45 backdrop-blur-[4px] fade-modal-backdrop"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="appearance-title"
        className="w-full max-w-2xl max-h-[min(90vh,760px)] overflow-y-auto rounded-[28px] bg-[var(--oneui-elevated)] oneui-dock p-5 md:p-7 fade-modal-panel"
        onClick={event => event.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="w-10 h-10 rounded-full bg-[var(--oneui-blue-tint)] text-[var(--oneui-blue)] flex items-center justify-center mb-3">
              <Palette className="w-5 h-5" />
            </div>
            <h2 id="appearance-title" className="text-xl font-bold text-[var(--oneui-text)]">
              المظهر والإعدادات
            </h2>
            <p className="mt-1 text-sm text-[var(--oneui-text-secondary)]">
              اختر نمط التصميم والخلفية والألوان، واحفظ نسخة من بياناتك أو استعدها.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-[var(--oneui-fill)] text-[var(--oneui-text-secondary)] hover:text-[var(--oneui-text)] transition-colors cursor-pointer"
            aria-label="إغلاق إعدادات المظهر"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <fieldset>
          <legend className="text-sm font-semibold text-[var(--oneui-text)] mb-3">نمط التصميم</legend>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {THEMES.map(option => {
              const selected = designTheme === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onDesignThemeChange(option.id)}
                  data-selected={selected}
                  className={`relative text-right rounded-[20px] border p-3.5 transition-all cursor-pointer ${
                    selected
                      ? 'border-[var(--oneui-blue)] bg-[var(--oneui-blue-tint)] ring-2 ring-[var(--oneui-blue)]/20'
                      : 'border-[var(--oneui-divider)] bg-[var(--oneui-card)] hover:bg-[var(--oneui-card-hover)]'
                  }`}
                >
                  <span className={`theme-preview theme-preview-${option.id}`} aria-hidden="true">
                    <span className="theme-preview-sidebar" />
                    <span className="theme-preview-content">
                      <span className="theme-preview-heading" />
                      <span className="theme-preview-lines"><i /><i /></span>
                      <span className="theme-preview-action" />
                    </span>
                  </span>
                  <span className="block pr-6 text-[13px] font-semibold text-[var(--oneui-text)]">{option.name}</span>
                  <span className="mt-1 block text-[11px] leading-relaxed text-[var(--oneui-text-secondary)]">{option.description}</span>
                  {selected && (
                    <span className="absolute right-3.5 top-[66px] flex h-5 w-5 items-center justify-center rounded-full bg-[var(--oneui-blue)] text-[var(--oneui-on-blue)]">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="text-sm font-semibold text-[var(--oneui-text)] mb-3">خلفية الموقع</legend>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {BACKGROUNDS.map(option => {
              const selected = backgroundTone === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onBackgroundToneChange(option.id)}
                  className={`flex items-center gap-2 rounded-[16px] border p-2.5 text-right transition-all cursor-pointer ${
                    selected
                      ? 'border-[var(--oneui-blue)] bg-[var(--oneui-blue-tint)] ring-2 ring-[var(--oneui-blue)]/20'
                      : 'border-[var(--oneui-divider)] bg-[var(--oneui-card)] hover:bg-[var(--oneui-card-hover)]'
                  }`}
                >
                  <span className="h-7 w-7 shrink-0 rounded-full border border-black/10 shadow-sm" style={{ backgroundColor: option.color }} />
                  <span className="min-w-0 text-xs font-semibold text-[var(--oneui-text)]">{option.name}</span>
                  {selected && <Check className="ml-auto h-3.5 w-3.5 shrink-0 text-[var(--oneui-blue)]" strokeWidth={3} />}
                </button>
              );
            })}
          </div>
        </fieldset>

        <section className="mt-6">
          <div className="flex items-center justify-between gap-3 mb-3">
            <h3 className="text-sm font-semibold text-[var(--oneui-text)]">ألوان التمييز</h3>
            <button
              type="button"
              onClick={resetColors}
              className="text-xs font-semibold text-[var(--oneui-blue)] hover:underline cursor-pointer"
            >
              إعادة ضبط الألوان
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex items-center gap-3 rounded-[18px] bg-[var(--oneui-fill)] p-3.5 cursor-pointer">
              <input
                type="color"
                value={primaryColor}
                onChange={event => onPrimaryColorChange(event.target.value)}
                className="h-10 w-12 shrink-0 cursor-pointer rounded-lg border-0 bg-transparent p-0"
                aria-label="اللون الأساسي"
              />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-[var(--oneui-text)]">اللون الأساسي</span>
                <span className="block text-xs uppercase text-[var(--oneui-text-secondary)]">{primaryColor}</span>
              </span>
            </label>
            <label className="flex items-center gap-3 rounded-[18px] bg-[var(--oneui-fill)] p-3.5 cursor-pointer">
              <input
                type="color"
                value={secondaryColor}
                onChange={event => onSecondaryColorChange(event.target.value)}
                className="h-10 w-12 shrink-0 cursor-pointer rounded-lg border-0 bg-transparent p-0"
                aria-label="اللون الثانوي"
              />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-[var(--oneui-text)]">اللون الثانوي</span>
                <span className="block text-xs uppercase text-[var(--oneui-text-secondary)]">{secondaryColor}</span>
              </span>
            </label>
          </div>
        </section>

        <section className="mt-6 border-t border-[var(--oneui-divider)] pt-5">
          <h3 className="text-sm font-semibold text-[var(--oneui-text)] mb-3">النسخ الاحتياطي والاستعادة</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onExportBackup}
              className="h-11 rounded-full flex items-center justify-center gap-2 bg-[var(--oneui-blue)] text-[var(--oneui-on-blue)] text-sm font-semibold hover:bg-[var(--oneui-blue-hover)] transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4" />
              تصدير نسخة احتياطية كاملة
            </button>
            <label className="h-11 rounded-full flex items-center justify-center gap-2 bg-[var(--oneui-fill)] text-[var(--oneui-text)] text-sm font-semibold hover:bg-[var(--oneui-fill-hover)] transition-colors cursor-pointer">
              <input type="file" accept=".json,application/json" onChange={onImportBackup} className="sr-only" />
              <Upload className="h-4 w-4" />
              استعادة نسخة احتياطية
            </label>
          </div>
          <p className="mt-2 text-xs text-[var(--oneui-text-secondary)]">
            تشمل القوالب المخصصة والملاحظات ونمط التصميم والخلفية وألوان التمييز.
          </p>
        </section>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 h-11 w-full rounded-full bg-[var(--oneui-blue)] text-[var(--oneui-on-blue)] text-sm font-semibold hover:bg-[var(--oneui-blue-hover)] transition-colors cursor-pointer"
        >
          تم
        </button>
      </section>
    </div>
  );
};

export default ThemeSettingsModal;
