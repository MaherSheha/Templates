import React, { useState, useEffect, useRef } from 'react';
import { Phone, X, Copy, Check, AlertTriangle } from 'lucide-react';

interface PhoneProcessorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PhoneProcessorModal: React.FC<PhoneProcessorModalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [result1, setResult1] = useState('');
  const [result2, setResult2] = useState('');
  const [alerts, setAlerts] = useState<string[]>([]);
  const [copied1, setCopied1] = useState(false);
  const [copied2, setCopied2] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      processNumber(input);
    } else {
      setInput('');
      setResult1('');
      setResult2('');
      setAlerts([]);
      setCopied1(false);
      setCopied2(false);
    }
  }, [isOpen, input]);

  const handleClose = () => {
    setInput('');
    setResult1('');
    setResult2('');
    setAlerts([]);
    setCopied1(false);
    setCopied2(false);
    onClose();
  };

  const convertArabicToEnglish = (numStr: string) => {
    const arabicNums = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return numStr
      .split('')
      .map(ch => {
        const index = arabicNums.indexOf(ch);
        return index !== -1 ? index.toString() : ch;
      })
      .join('');
  };

  const processNumber = (val: string) => {
    const currentAlerts: string[] = [];

    let processed = convertArabicToEnglish(val);
    processed = processed.replace(/\s+/g, '');

    if (/[^0-9٠-٩]/.test(processed)) {
      currentAlerts.push('الرقم به رموز أو حروف');
    }

    processed = processed.replace(/[^0-9]/g, '');

    const withoutLeadingZero = processed.replace(/^(0|٠)+/, '');

    let r1 = withoutLeadingZero.startsWith('966') ? withoutLeadingZero : '966' + withoutLeadingZero;

    if (r1.startsWith('966') && (r1[3] === '0' || r1[3] === '٠')) {
      r1 = '966' + r1.slice(4);
    }

    if (r1.length > 3) {
      if (r1.length < 12) currentAlerts.push('الرقم ناقص');
      else if (r1.length > 12) currentAlerts.push('الرقم زائد');
    }

    setResult1(r1);
    setResult2(r1.startsWith('966') ? r1.slice(3) : r1);
    setAlerts(currentAlerts);
  };

  const handleCopy = (text: string, isResult1: boolean) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    if (isResult1) {
      setCopied1(true);
      setTimeout(() => setCopied1(false), 1800);
    } else {
      setCopied2(true);
      setTimeout(() => setCopied2(false), 1800);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end md:items-center justify-center p-2.5 md:p-4 bg-black/45 backdrop-blur-[4px] fade-modal-backdrop"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-lg rounded-[28px] bg-[var(--oneui-elevated)] oneui-dock overflow-hidden fade-modal-panel"
        onClick={e => e.stopPropagation()}
      >
        <div className="md:hidden w-10 h-1 bg-[var(--oneui-text-tertiary)]/50 rounded-full mx-auto mt-3" />

        <div className="px-6 pt-5 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[var(--oneui-blue-tint)] text-[var(--oneui-blue)] flex items-center justify-center">
              <Phone className="w-4.5 h-4.5" />
            </div>
            <h2 className="text-[19px] font-bold text-[var(--oneui-text)]">
              معالج الأرقام
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-[var(--oneui-fill)] text-[var(--oneui-text-secondary)] hover:text-[var(--oneui-text)] transition-colors cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-4 h-4" strokeWidth={2.25} />
          </button>
        </div>

        <div className="px-6 pb-6 pt-2 space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[var(--oneui-text-secondary)] px-1">
              أدخل الرقم بأي صيغة
            </label>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="05xxxxxx أو 966..."
              className="w-full h-14 px-5 rounded-[22px] bg-[var(--oneui-fill)] text-[var(--oneui-text)] font-mono tabular-nums font-semibold text-xl focus:ring-2 focus:ring-[var(--oneui-blue)]/40 outline-none transition-all text-center"
              dir="ltr"
            />
          </div>

          <div className="space-y-2.5">
            <div className="p-4 rounded-[22px] bg-[var(--oneui-fill)] flex items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <span className="block text-xs font-medium text-[var(--oneui-text-secondary)] mb-0.5">
                  الرقم الدولي (966)
                </span>
                <input
                  readOnly
                  value={result1}
                  dir="ltr"
                  className="w-full bg-transparent font-mono tabular-nums font-semibold text-lg text-[var(--oneui-blue)] outline-none text-right"
                />
              </div>
              <button
                onClick={() => handleCopy(result1, true)}
                className={`h-10 px-4 rounded-full text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-all active:scale-95 cursor-pointer ${
                  copied1
                    ? 'bg-[var(--oneui-green-tint)] text-[var(--oneui-green)]'
                    : 'bg-[var(--oneui-blue)] hover:bg-[var(--oneui-blue-hover)] text-[var(--oneui-on-blue)]'
                }`}
              >
                {copied1 ? <Check className="w-3.5 h-3.5" strokeWidth={2.5} /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied1 ? 'تم' : 'نسخ'}</span>
              </button>
            </div>

            <div className="p-4 rounded-[22px] bg-[var(--oneui-fill)] flex items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <span className="block text-xs font-medium text-[var(--oneui-text-secondary)] mb-0.5">
                  الرقم المحلي (بدون 966)
                </span>
                <input
                  readOnly
                  value={result2}
                  dir="ltr"
                  className="w-full bg-transparent font-mono tabular-nums font-semibold text-lg text-[var(--oneui-text)] outline-none text-right"
                />
              </div>
              <button
                onClick={() => handleCopy(result2, false)}
                className={`h-10 px-4 rounded-full text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-all active:scale-95 cursor-pointer ${
                  copied2
                    ? 'bg-[var(--oneui-green-tint)] text-[var(--oneui-green)]'
                    : 'bg-[var(--oneui-card)] text-[var(--oneui-text)] hover:text-[var(--oneui-blue)]'
                }`}
              >
                {copied2 ? <Check className="w-3.5 h-3.5" strokeWidth={2.5} /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied2 ? 'تم' : 'نسخ'}</span>
              </button>
            </div>
          </div>

          {alerts.length > 0 && (
            <div className="px-4 py-3 rounded-[18px] bg-[var(--oneui-amber-tint)] text-[var(--oneui-amber)] flex items-center gap-2 text-xs font-medium fade-in">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{alerts.join(' · ')}</span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              onClick={handleClose}
              className="h-11 rounded-full text-sm font-semibold text-[var(--oneui-text)] bg-[var(--oneui-fill)] hover:bg-[var(--oneui-fill-hover)] transition-colors cursor-pointer"
            >
              إغلاق
            </button>
            <button
              onClick={() => {
                setInput('');
                inputRef.current?.focus();
              }}
              className="h-11 rounded-full text-sm font-semibold text-[var(--oneui-red)] bg-[var(--oneui-red-tint)] hover:brightness-95 transition-all cursor-pointer"
            >
              مسح الكل
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneProcessorModal;
