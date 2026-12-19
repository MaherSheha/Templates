import React, { useMemo, useState } from 'react';
import { AlertCircle, Check, ChevronLeft, ChevronRight, Copy, Languages } from 'lucide-react';
import {
  QUICK_TROUBLESHOOTING_GUIDES,
  TroubleshootingLanguage,
} from '../troubleshootingGuides';

interface TroubleshootingPageProps {
  onBack: () => void;
}

const TroubleshootingPage: React.FC<TroubleshootingPageProps> = ({ onBack }) => {
  const [language, setLanguage] = useState<TroubleshootingLanguage>('en');
  const [activeGuideId, setActiveGuideId] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<{
    key: string;
    status: 'copied' | 'error';
  } | null>(null);

  const activeGuide = QUICK_TROUBLESHOOTING_GUIDES.find(guide => guide.id === activeGuideId) ?? null;
  const visibleSteps = useMemo(
    () => activeGuide?.steps.filter(step => step.language === language) ?? [],
    [activeGuide, language]
  );

  const handleBack = () => {
    if (activeGuide) {
      setActiveGuideId(null);
      setCopyStatus(null);
    } else {
      onBack();
    }
  };

  const copyStep = async (stepIndex: number, text: string) => {
    const key = `${activeGuideId}-${language}-${stepIndex}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus({ key, status: 'copied' });
    } catch {
      setCopyStatus({ key, status: 'error' });
    }
    window.setTimeout(() => {
      setCopyStatus(current => (current?.key === key ? null : current));
    }, 1800);
  };

  const stepCountLabel = (count: number) =>
    language === 'ar' ? `${count} خطوة قابلة للنسخ` : `${count} copyable steps`;

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="max-w-4xl mx-auto py-6 md:py-10 w-full"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4 px-1">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-11 h-11 rounded-full bg-[var(--oneui-blue-tint)] text-[var(--oneui-blue)] flex items-center justify-center shrink-0">
            <Languages className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--oneui-text)] mb-1">
              {activeGuide
                ? activeGuide.title[language]
                : language === 'ar'
                  ? 'استكشاف الأخطاء'
                  : 'Troubleshooting'}
            </h2>
            <p className="text-sm text-[var(--oneui-text-secondary)]">
              {activeGuide
                ? stepCountLabel(visibleSteps.length)
                : language === 'ar'
                  ? 'اختر موضوعاً ثم انسخ كل خطوة بشكل منفصل.'
                  : 'Choose a topic and copy each step individually.'}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2">
          <div
            role="group"
            aria-label="Choose language / اختر اللغة"
            className="p-1 rounded-full bg-[var(--oneui-fill)] flex items-center gap-0.5"
          >
            <button
              type="button"
              onClick={() => {
                setLanguage('en');
                setCopyStatus(null);
              }}
              aria-pressed={language === 'en'}
              className={`h-8 px-3 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                language === 'en'
                  ? 'oneui-tab-active text-[var(--oneui-text)]'
                  : 'text-[var(--oneui-text-secondary)] hover:text-[var(--oneui-text)]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => {
                setLanguage('ar');
                setCopyStatus(null);
              }}
              aria-pressed={language === 'ar'}
              className={`h-8 px-3 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                language === 'ar'
                  ? 'oneui-tab-active text-[var(--oneui-text)]'
                  : 'text-[var(--oneui-text-secondary)] hover:text-[var(--oneui-text)]'
              }`}
            >
              العربية
            </button>
          </div>

          <button
            type="button"
            onClick={handleBack}
            className="h-10 px-4 rounded-full text-[var(--oneui-blue)] bg-[var(--oneui-blue-tint)] hover:brightness-95 dark:hover:brightness-110 text-[13px] font-semibold flex items-center justify-center gap-1 transition-all active:scale-95 shrink-0 cursor-pointer"
          >
            {language === 'ar' ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            <span>
              {activeGuide
                ? language === 'ar' ? 'كل المواضيع' : 'All topics'
                : language === 'ar' ? 'العودة للقوالب' : 'Back to templates'}
            </span>
          </button>
        </div>
      </div>

      {!activeGuide ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 fade-in">
          {QUICK_TROUBLESHOOTING_GUIDES.map(guide => {
            const count = guide.steps.filter(step => step.language === language).length;
            return (
              <button
                key={guide.id}
                type="button"
                onClick={() => {
                  setActiveGuideId(guide.id);
                  setCopyStatus(null);
                }}
                className="oneui-card-interactive rounded-[24px] p-4.5 md:p-5 text-start flex items-center gap-3.5 active:scale-[0.98] cursor-pointer"
              >
                <div className="w-11 h-11 rounded-full bg-[var(--oneui-blue-tint)] text-[var(--oneui-blue)] flex items-center justify-center shrink-0">
                  <Copy className="w-4.5 h-4.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[var(--oneui-text)] text-sm md:text-base truncate">
                    {guide.title[language]}
                  </h3>
                  <p className="text-xs text-[var(--oneui-text-secondary)] mt-1">
                    {stepCountLabel(count)}
                  </p>
                </div>
                {language === 'ar' ? (
                  <ChevronLeft className="w-4 h-4 text-[var(--oneui-text-tertiary)] shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-[var(--oneui-text-tertiary)] shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <ol className="space-y-3 fade-view">
          {visibleSteps.map((step, index) => {
            const key = `${activeGuide.id}-${language}-${index}`;
            const status = copyStatus?.key === key ? copyStatus.status : null;
            return (
              <li
                key={key}
                className="oneui-card rounded-[22px] p-4 md:p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <span className="w-8 h-8 rounded-full bg-[var(--oneui-fill)] text-[var(--oneui-text-secondary)] font-semibold text-xs flex items-center justify-center shrink-0">
                  {index + 1}
                </span>
                <p className="flex-1 min-w-0 text-sm md:text-[15px] leading-relaxed text-[var(--oneui-text)] whitespace-pre-wrap break-words">
                  {step.text}
                </p>
                <button
                  type="button"
                  onClick={() => copyStep(index, step.text)}
                  aria-label={
                    language === 'ar' ? `نسخ الخطوة ${index + 1}` : `Copy step ${index + 1}`
                  }
                  className={`h-10 px-4 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer shrink-0 ${
                    status === 'copied'
                      ? 'bg-[var(--oneui-green-tint)] text-[var(--oneui-green)]'
                      : status === 'error'
                        ? 'bg-[var(--oneui-red-tint)] text-[var(--oneui-red)]'
                        : 'bg-[var(--oneui-blue)] hover:bg-[var(--oneui-blue-hover)] text-[var(--oneui-on-blue)]'
                  }`}
                >
                  {status === 'copied' ? (
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  ) : status === 'error' ? (
                    <AlertCircle className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {status === 'copied'
                      ? language === 'ar' ? 'تم النسخ' : 'Copied'
                      : status === 'error'
                        ? language === 'ar' ? 'تعذر النسخ' : 'Copy failed'
                        : language === 'ar' ? 'نسخ الخطوة' : 'Copy step'}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
};

export default TroubleshootingPage;
