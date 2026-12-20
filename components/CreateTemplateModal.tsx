import React, { useState, useEffect } from 'react';
import { X, Trash2 } from 'lucide-react';
import { Language, Category, Template } from '../types';

interface CreateTemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (template: Template) => void;
  language: Language;
  existingCategories: string[];
  templateToEdit?: Template | null;
  onDelete?: (template: Template) => void;
}

const CreateTemplateModal: React.FC<CreateTemplateModalProps> = ({
  isOpen,
  onClose,
  onSave,
  existingCategories,
  templateToEdit,
  onDelete,
}) => {
  const [step, setStep] = useState(1);
  const [isCustomCategory, setIsCustomCategory] = useState(false);
  const [formData, setFormData] = useState({
    titleEn: '',
    titleAr: '',
    contentEn: '',
    contentAr: '',
    category: Category.Global as string,
    customCategory: '',
    tags: '',
  });

  useEffect(() => {
    if (templateToEdit && isOpen) {
      setFormData({
        titleEn: templateToEdit.title.en,
        titleAr: templateToEdit.title.ar,
        contentEn: templateToEdit.content.en,
        contentAr: templateToEdit.content.ar,
        category: templateToEdit.category,
        customCategory: '',
        tags: templateToEdit.tags.join(', '),
      });
      setIsCustomCategory(false);
      setStep(1);
    } else if (!templateToEdit && isOpen) {
      setFormData({
        titleEn: '',
        titleAr: '',
        contentEn: '',
        contentAr: '',
        category: Category.Global as string,
        customCategory: '',
        tags: '',
      });
      setIsCustomCategory(false);
      setStep(1);
    }
  }, [templateToEdit, isOpen]);

  if (!isOpen) return null;

  const totalSteps = 3;

  const handleNext = () => {
    if (step === 1) {
      if (!formData.titleAr.trim()) return;
      if (isCustomCategory && !formData.customCategory.trim()) return;
    }
    if (step === 2 && !formData.contentAr.trim()) return;
    if (step < totalSteps) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.titleAr.trim() || !formData.contentAr.trim() || !formData.tags.trim()) return;

    const finalCategory = isCustomCategory ? formData.customCategory.trim() : formData.category;

    const newTemplate: Template = {
      id: templateToEdit ? templateToEdit.id : `custom_${Date.now()}`,
      category: finalCategory,
      title: {
        en: formData.titleEn.trim() || formData.titleAr.trim(),
        ar: formData.titleAr.trim(),
      },
      content: {
        en: formData.contentEn.trim() || formData.contentAr.trim(),
        ar: formData.contentAr.trim(),
      },
      tags: formData.tags
        .split(',')
        .map(tag => tag.trim())
        .filter(Boolean),
    };

    onSave(newTemplate);
    onClose();
  };

  const getCategoryLabel = (cat: string) => {
    const labels: Record<string, string> = {
      [Category.Global]: 'العامة (Global)',
      [Category.Tickets]: 'التذاكر (Tickets)',
      Custom: 'مخصص',
    };
    return labels[cat] || cat;
  };

  const canGoNext = () => {
    if (step === 1) {
      const titleValid = formData.titleAr.trim().length > 0;
      const catValid = isCustomCategory ? formData.customCategory.trim().length > 0 : true;
      return titleValid && catValid;
    }
    if (step === 2) return formData.contentAr.trim().length > 0;
    if (step === 3) return formData.tags.trim().length > 0;
    return false;
  };

  const inputClass =
    'w-full py-3 px-4 rounded-[18px] bg-[var(--oneui-fill)] text-[var(--oneui-text)] placeholder:text-[var(--oneui-text-tertiary)] focus:ring-2 focus:ring-[var(--oneui-blue)]/40 outline-none transition-all text-sm';

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end md:items-center justify-center p-2.5 md:p-4 bg-black/45 backdrop-blur-[4px] fade-modal-backdrop"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-[28px] bg-[var(--oneui-elevated)] oneui-dock overflow-hidden fade-modal-panel"
        onClick={e => e.stopPropagation()}
      >
        {/* One UI Drag Handle */}
        <div className="md:hidden w-10 h-1 bg-[var(--oneui-text-tertiary)]/50 rounded-full mx-auto mt-3" />

        <div className="px-6 pt-5 pb-3">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[19px] font-bold text-[var(--oneui-text)]">
              {templateToEdit ? 'تعديل القالب' : 'قالب جديد'}
            </h2>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-[var(--oneui-fill)] text-[var(--oneui-text-secondary)] hover:text-[var(--oneui-text)] transition-colors cursor-pointer"
              aria-label="إغلاق"
            >
              <X className="w-4 h-4" strokeWidth={2.25} />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {[1, 2, 3].map(s => (
              <div
                key={s}
                className={`h-1.5 flex-1 rounded-full transition-colors duration-200 ${
                  step >= s ? 'bg-[var(--oneui-blue)]' : 'bg-[var(--oneui-fill)]'
                }`}
              />
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="px-6 pb-6 pt-2 space-y-5">
          {step === 1 && (
            <div key="step-1" className="space-y-4 fade-in">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[var(--oneui-text-secondary)] px-1">
                  الفئة
                </label>
                <select
                  value={isCustomCategory ? 'custom' : formData.category}
                  onChange={e => {
                    const val = e.target.value;
                    if (val === 'custom') {
                      setIsCustomCategory(true);
                    } else {
                      setIsCustomCategory(false);
                      setFormData(prev => ({ ...prev, category: val }));
                    }
                  }}
                  className={inputClass}
                >
                  {existingCategories.map(cat => (
                    <option key={cat} value={cat}>
                      {getCategoryLabel(cat)}
                    </option>
                  ))}
                  <option value="custom">+ إضافة فئة جديدة...</option>
                </select>
              </div>

              {isCustomCategory && (
                <div className="space-y-1.5 fade-in">
                  <label className="block text-xs font-medium text-[var(--oneui-blue)] px-1">
                    اسم الفئة الجديدة *
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.customCategory}
                    onChange={e => setFormData(prev => ({ ...prev, customCategory: e.target.value }))}
                    placeholder="مثلاً: باقات كاس العالم"
                    className={inputClass}
                  />
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[var(--oneui-text-secondary)] px-1">
                    عنوان القالب (بالعربي) *
                  </label>
                  <input
                    required
                    dir="rtl"
                    type="text"
                    value={formData.titleAr}
                    onChange={e => setFormData(prev => ({ ...prev, titleAr: e.target.value }))}
                    placeholder="مثلاً: تحية افتتاحية"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[var(--oneui-text-secondary)] px-1">
                    العنوان بالإنجليزية (اختياري)
                  </label>
                  <input
                    dir="ltr"
                    type="text"
                    value={formData.titleEn}
                    onChange={e => setFormData(prev => ({ ...prev, titleEn: e.target.value }))}
                    placeholder="e.g. Opening Greeting"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div key="step-2" className="space-y-3.5 fade-in">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[var(--oneui-text-secondary)] px-1">
                  نص الرد (بالعربي) *
                </label>
                <textarea
                  required
                  dir="rtl"
                  rows={4}
                  value={formData.contentAr}
                  onChange={e => setFormData(prev => ({ ...prev, contentAr: e.target.value }))}
                  placeholder="اكتب نص الرد هنا..."
                  className={`${inputClass} resize-none leading-relaxed`}
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[var(--oneui-text-secondary)] px-1">
                  نص الرد بالإنجليزية (اختياري)
                </label>
                <textarea
                  dir="ltr"
                  rows={3}
                  value={formData.contentEn}
                  onChange={e => setFormData(prev => ({ ...prev, contentEn: e.target.value }))}
                  placeholder="Type English response here..."
                  className={`${inputClass} resize-none leading-relaxed`}
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div key="step-3" className="space-y-1.5 fade-in">
              <label className="block text-xs font-medium text-[var(--oneui-text-secondary)] px-1">
                الوسوم (مفصولة بفاصلة) *
              </label>
              <input
                required
                type="text"
                value={formData.tags}
                onChange={e => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                placeholder="مثال: تحية, ترحيب, عملاء"
                className={inputClass}
              />
            </div>
          )}

          <div className={`grid ${templateToEdit && onDelete ? 'grid-cols-[auto_1fr_1fr]' : 'grid-cols-2'} gap-2.5 pt-1`}>
            {templateToEdit && onDelete && (
              <button
                type="button"
                onClick={() => onDelete(templateToEdit)}
                aria-label="حذف القالب"
                className="size-11.5 rounded-full flex items-center justify-center text-[var(--oneui-red)] bg-[var(--oneui-red-tint)] hover:brightness-95 transition-colors cursor-pointer"
              >
                <Trash2 className="size-5" aria-hidden="true" />
              </button>
            )}
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="h-11.5 rounded-full font-semibold text-sm text-[var(--oneui-text)] bg-[var(--oneui-fill)] hover:bg-[var(--oneui-fill-hover)] transition-colors cursor-pointer"
              >
                السابق
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="h-11.5 rounded-full font-semibold text-sm text-[var(--oneui-text)] bg-[var(--oneui-fill)] hover:bg-[var(--oneui-fill-hover)] transition-colors cursor-pointer"
              >
                إلغاء
              </button>
            )}

            {step < totalSteps ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={!canGoNext()}
                className={`h-11.5 rounded-full font-semibold text-sm transition-all ${
                  canGoNext()
                    ? 'bg-[var(--oneui-blue)] hover:bg-[var(--oneui-blue-hover)] text-[var(--oneui-on-blue)] cursor-pointer active:scale-[0.98]'
                    : 'bg-[var(--oneui-fill)] text-[var(--oneui-text-tertiary)] cursor-not-allowed'
                }`}
              >
                التالي
              </button>
            ) : (
              <button
                type="submit"
                disabled={!canGoNext()}
                className={`h-11.5 rounded-full font-semibold text-sm transition-all ${
                  canGoNext()
                    ? 'bg-[var(--oneui-blue)] hover:bg-[var(--oneui-blue-hover)] text-[var(--oneui-on-blue)] cursor-pointer active:scale-[0.98]'
                    : 'bg-[var(--oneui-fill)] text-[var(--oneui-text-tertiary)] cursor-not-allowed'
                }`}
              >
                {templateToEdit ? 'حفظ التعديلات' : 'حفظ القالب'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTemplateModal;
