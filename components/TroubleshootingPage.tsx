import React, { useState } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  Wrench,
  RotateCcw,
  Copy,
  Check,
  GitBranch,
  Info,
} from 'lucide-react';
import { TroubleshootingFlow } from '../types';

/**
 * Add interactive troubleshooting flows here later.
 * Currently intentionally empty to show the "Coming Soon" state.
 */
export const TROUBLESHOOTING_FLOWS: TroubleshootingFlow[] = [];

interface TroubleshootingPageProps {
  onBack: () => void;
}

const TroubleshootingPage: React.FC<TroubleshootingPageProps> = ({ onBack }) => {
  const [activeFlowId, setActiveFlowId] = useState<string | null>(null);
  const [stepHistory, setStepHistory] = useState<string[]>([]);
  const [copiedLang, setCopiedLang] = useState<'ar' | 'en' | null>(null);

  const activeFlow = TROUBLESHOOTING_FLOWS.find(f => f.id === activeFlowId) ?? null;
  const currentStepId = stepHistory[stepHistory.length - 1] ?? null;
  const currentStep = activeFlow && currentStepId ? activeFlow.steps[currentStepId] ?? null : null;

  const startFlow = (flow: TroubleshootingFlow) => {
    setActiveFlowId(flow.id);
    setStepHistory([flow.startStepId]);
    setCopiedLang(null);
  };

  const goToStep = (nextStepId: string) => {
    setStepHistory(prev => [...prev, nextStepId]);
    setCopiedLang(null);
  };

  const goBackStep = () => {
    if (stepHistory.length <= 1) {
      setActiveFlowId(null);
      setStepHistory([]);
    } else {
      setStepHistory(prev => prev.slice(0, -1));
    }
    setCopiedLang(null);
  };

  const restartFlow = () => {
    if (!activeFlow) return;
    setStepHistory([activeFlow.startStepId]);
    setCopiedLang(null);
  };

  const handleCopyMessage = (text: string, lang: 'ar' | 'en') => {
    navigator.clipboard.writeText(text);
    setCopiedLang(lang);
    setTimeout(() => setCopiedLang(null), 1800);
  };

  return (
    <div className="max-w-3xl mx-auto py-6 md:py-10 w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-7 gap-4 px-1">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--oneui-text)] mb-1">
            {activeFlow ? activeFlow.title : 'خطوات استكشاف الأخطاء'}
          </h2>
          <p className="text-sm text-[var(--oneui-text-secondary)]">
            {activeFlow
              ? activeFlow.description || 'مسار تفاعلي خطوة بخطوة'
              : 'Interactive Troubleshooting Flows'}
          </p>
        </div>

        <button
          onClick={activeFlow ? () => { setActiveFlowId(null); setStepHistory([]); } : onBack}
          className="h-10 px-4.5 rounded-full text-[var(--oneui-blue)] bg-[var(--oneui-blue-tint)] hover:brightness-95 dark:hover:brightness-110 text-[13px] font-semibold flex items-center justify-center gap-1 transition-all active:scale-95 shrink-0 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
          <span>{activeFlow ? 'كل المسارات' : 'العودة للقوالب'}</span>
        </button>
      </div>

      {/* Empty State: Coming Soon */}
      {TROUBLESHOOTING_FLOWS.length === 0 ? (
        <div className="oneui-card rounded-[28px] py-20 px-6 text-center flex flex-col items-center justify-center fade-in">
          <div className="w-16 h-16 rounded-full bg-[var(--oneui-blue-tint)] text-[var(--oneui-blue)] flex items-center justify-center mb-5">
            <Wrench className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-[var(--oneui-text)] mb-1.5">
            قريباً
          </h3>
          <p className="text-sm text-[var(--oneui-text-secondary)] max-w-sm leading-relaxed">
            Coming Soon — Interactive step-by-step troubleshooting flows with branching options and quick-copy replies.
          </p>
        </div>
      ) : !activeFlow || !currentStep ? (
        /* Flow Picker Grid (renders automatically once flows are added) */
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 fade-in">
          {TROUBLESHOOTING_FLOWS.map(flow => (
            <button
              key={flow.id}
              onClick={() => startFlow(flow)}
              className="oneui-card-interactive rounded-[26px] p-5 text-right flex items-center gap-4 active:scale-[0.98] cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-[var(--oneui-blue-tint)] text-[var(--oneui-blue)] flex items-center justify-center shrink-0">
                <GitBranch className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-[var(--oneui-text)] text-base truncate">
                  {flow.title}
                </h3>
                {flow.description && (
                  <p className="text-xs text-[var(--oneui-text-secondary)] mt-0.5 line-clamp-2">
                    {flow.description}
                  </p>
                )}
              </div>
              <ChevronLeft className="w-4 h-4 text-[var(--oneui-text-tertiary)] shrink-0" />
            </button>
          ))}
        </div>
      ) : (
        /* Active Interactive Branching Flow Step */
        <div key={currentStepId} className="space-y-4 fade-view">
          <div className="oneui-card rounded-[28px] p-5 md:p-7 space-y-5">
            <div className="flex items-center justify-between gap-2 text-xs text-[var(--oneui-text-secondary)] tabular-nums">
              <span>الخطوة {stepHistory.length}</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goBackStep}
                  className="h-8 px-3 rounded-full bg-[var(--oneui-fill)] hover:bg-[var(--oneui-fill-hover)] text-[var(--oneui-text)] font-medium flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                  <span>السابق</span>
                </button>
                <button
                  type="button"
                  onClick={restartFlow}
                  className="h-8 px-3 rounded-full bg-[var(--oneui-fill)] hover:bg-[var(--oneui-fill-hover)] text-[var(--oneui-text)] font-medium flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>إعادة</span>
                </button>
              </div>
            </div>

            <h3 className="text-lg md:text-xl font-bold text-[var(--oneui-text)] leading-snug">
              {currentStep.question}
            </h3>

            {currentStep.agentNote && (
              <div className="p-3.5 rounded-[18px] bg-[var(--oneui-amber-tint)] text-[var(--oneui-amber)] flex items-start gap-2.5 text-xs md:text-sm leading-relaxed">
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{currentStep.agentNote}</span>
              </div>
            )}

            {currentStep.customerMessage && (
              <div className="p-4 rounded-[22px] bg-[var(--oneui-fill)] space-y-3">
                <span className="block text-xs font-medium text-[var(--oneui-text-secondary)]">
                  الرسالة المقترحة للعميل
                </span>
                <p className="text-sm text-[var(--oneui-text)] leading-relaxed whitespace-pre-wrap">
                  {currentStep.customerMessage.ar}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleCopyMessage(currentStep.customerMessage!.ar, 'ar')}
                    className={`h-9.5 px-4 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
                      copiedLang === 'ar'
                        ? 'bg-[var(--oneui-green-tint)] text-[var(--oneui-green)]'
                        : 'bg-[var(--oneui-blue)] hover:bg-[var(--oneui-blue-hover)] text-[var(--oneui-on-blue)]'
                    }`}
                  >
                    {copiedLang === 'ar' ? (
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedLang === 'ar' ? 'تم النسخ' : 'نسخ الرد'}</span>
                  </button>

                  {currentStep.customerMessage.en && (
                    <button
                      type="button"
                      onClick={() => handleCopyMessage(currentStep.customerMessage!.en!, 'en')}
                      className={`h-9.5 px-4 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
                        copiedLang === 'en'
                          ? 'bg-[var(--oneui-green-tint)] text-[var(--oneui-green)]'
                          : 'bg-[var(--oneui-card)] text-[var(--oneui-text)] hover:text-[var(--oneui-blue)]'
                      }`}
                    >
                      {copiedLang === 'en' ? (
                        <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedLang === 'en' ? 'Copied' : 'Copy EN'}</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {currentStep.options && currentStep.options.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {currentStep.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => goToStep(opt.nextStepId)}
                    className="h-12 px-5 rounded-full bg-[var(--oneui-blue-tint)] text-[var(--oneui-blue)] hover:brightness-95 dark:hover:brightness-110 font-semibold text-sm flex items-center justify-between gap-2 transition-all active:scale-[0.98] cursor-pointer"
                  >
                    <span className="truncate">{opt.label}</span>
                    <ChevronLeft className="w-4 h-4 shrink-0" />
                  </button>
                ))}
              </div>
            )}

            {currentStep.isEnd && (
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={restartFlow}
                  className="h-10.5 px-6 rounded-full bg-[var(--oneui-blue)] hover:bg-[var(--oneui-blue-hover)] text-[var(--oneui-on-blue)] font-semibold text-sm flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>البدء من جديد</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TroubleshootingPage;
