import React, { useState } from 'react';
import { Copy, Check, Pencil } from 'lucide-react';
import { Template, Language } from '../types';

interface TemplateCardProps {
  template: Template;
  language: Language;
  onEdit?: () => void;
}

const TemplateCard: React.FC<TemplateCardProps> = ({ template, onEdit }) => {
  const [copiedAr, setCopiedAr] = useState(false);
  const [copiedEn, setCopiedEn] = useState(false);
  const [hoveredLang, setHoveredLang] = useState<Language | null>(null);

  const handleCopy = (lang: Language) => {
    const text = template.content[lang];
    navigator.clipboard.writeText(text);
    if (lang === 'ar') {
      setCopiedAr(true);
      setTimeout(() => setCopiedAr(false), 1800);
    } else {
      setCopiedEn(true);
      setTimeout(() => setCopiedEn(false), 1800);
    }
  };

  const isTicket = template.category === 'Tickets';
  const hasSeparateEn = !isTicket && template.content.en && template.content.en !== template.content.ar;
  const primaryLang: Language = isTicket ? 'en' : 'ar';
  const previewLang: Language = hoveredLang ?? primaryLang;
  const previewText = template.content[previewLang] || template.content[primaryLang];

  return (
    <article
      onMouseLeave={() => setHoveredLang(null)}
      className="oneui-card-interactive rounded-[24px] md:rounded-[26px] p-3.5 md:p-4.5 group flex flex-col justify-between text-right relative overflow-hidden min-h-0 md:min-h-[144px] h-full snap-start"
    >
      {/* Title Only Across All Viewports */}
      <div className={`z-10 flex flex-col ${onEdit ? 'pl-9 md:pl-1' : 'pl-1'}`}>
        <h3 className="font-semibold text-[var(--oneui-text)] text-[13px] md:text-[15px] leading-snug group-hover:text-[var(--oneui-blue)] transition-colors line-clamp-2">
          {template.title.ar}
        </h3>
      </div>

      {/* Custom template editor */}
      {onEdit && (
        <div className="absolute top-1.5 md:top-2.5 left-2.5 z-40 opacity-80 md:opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-250 ease-out">
          <button
            onClick={e => {
              e.preventDefault();
              e.stopPropagation();
              onEdit();
            }}
            className="w-8 h-8 rounded-full flex items-center justify-center border border-[var(--oneui-divider)] bg-[var(--oneui-elevated)]/95 text-[var(--oneui-blue)] shadow-md hover:bg-[var(--oneui-blue-tint)] transition-colors active:scale-90 cursor-pointer"
            title="تعديل القالب"
            aria-label="تعديل القالب"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Hover Preview Overlay (tablet & desktop) showing exact text to be copied */}
      <div className="hidden md:flex absolute inset-x-0 top-0 bottom-[60px] bg-[var(--oneui-card)]/96 backdrop-blur-md opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-250 ease-out z-20 items-center justify-center px-4 py-3 pointer-events-none">
        <p
          dir={previewLang === 'en' ? 'ltr' : 'rtl'}
          className="text-[var(--oneui-text)] text-xs leading-relaxed whitespace-pre-wrap text-center overflow-hidden max-h-full line-clamp-5 w-full"
        >
          {previewText}
        </p>
      </div>

      {/* Footer Actions: One UI 9 Full Pill Buttons */}
      <div className="flex items-center gap-1.5 md:gap-2 md:mt-3.5 md:pt-1 z-30">
        <button
          onClick={() => handleCopy(primaryLang)}
          onMouseEnter={() => setHoveredLang(primaryLang)}
          className={`flex-1 h-9 md:h-9.5 flex items-center justify-center gap-1.5 px-1 md:px-3 rounded-full font-semibold transition-all duration-200 text-xs md:text-[13px] active:scale-95 whitespace-nowrap cursor-pointer ${
            copiedAr || (isTicket && copiedEn)
              ? 'bg-[var(--oneui-green-tint)] text-[var(--oneui-green)]'
              : 'bg-[var(--oneui-blue)] hover:bg-[var(--oneui-blue-hover)] text-[var(--oneui-on-blue)]'
          }`}
        >
          {copiedAr || (isTicket && copiedEn) ? (
            <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2.5} />
          ) : (
            <Copy className="w-3.5 h-3.5 shrink-0" />
          )}
          <span>
            {copiedAr || (isTicket && copiedEn)
              ? isTicket
                ? 'Copied'
                : 'تم النسخ'
              : isTicket
                ? 'Copy'
                : 'نسخ'}
          </span>
        </button>

        {hasSeparateEn && (
          <button
            onClick={() => handleCopy('en')}
            onMouseEnter={() => setHoveredLang('en')}
            onMouseLeave={() => setHoveredLang(null)}
            className={`h-9 md:h-9.5 px-2 md:px-3.5 flex items-center justify-center gap-1 rounded-full font-semibold transition-all duration-200 text-xs md:text-[13px] active:scale-95 whitespace-nowrap cursor-pointer ${
              copiedEn
                ? 'bg-[var(--oneui-green-tint)] text-[var(--oneui-green)]'
                : 'bg-[var(--oneui-secondary-tint)] hover:bg-[var(--oneui-secondary)]/20 hover:text-[var(--oneui-secondary)] text-[var(--oneui-secondary)]'
            }`}
            title="Copy English Version"
          >
            {copiedEn ? (
              <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2.5} />
            ) : (
              <Copy className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>{copiedEn ? 'Done' : 'EN'}</span>
          </button>
        )}
      </div>
    </article>
  );
};

export default TemplateCard;
