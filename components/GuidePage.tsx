import React from 'react';
import {
  ChevronRight,
  Zap,
  Plus,
  Pencil,
  Trash2,
  Download,
  Upload,
  HardDrive,
  Puzzle,
  AlertCircle,
} from 'lucide-react';

interface GuidePageProps {
  onBack: () => void;
}

const GuidePage: React.FC<GuidePageProps> = ({ onBack }) => {
  return (
    <div className="max-w-3xl mx-auto py-6 md:py-10 w-full">
      {/* One UI Spacious Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-7 gap-4 px-1">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--oneui-text)] mb-1">
            دليل الاستخدام
          </h2>
          <p className="text-sm text-[var(--oneui-text-secondary)]">
            تعلم كيفية تخصيص وإدارة قوالبك بسهولة
          </p>
        </div>
        <button
          onClick={onBack}
          className="h-10 px-4.5 rounded-full text-[var(--oneui-blue)] bg-[var(--oneui-blue-tint)] hover:brightness-95 dark:hover:brightness-110 text-[13px] font-semibold flex items-center justify-center gap-1 transition-all active:scale-95 shrink-0 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
          <span>العودة للقوالب</span>
        </button>
      </div>

      <div className="space-y-5">
        {/* Section 1: Basics */}
        <section>
          <h3 className="text-xs font-semibold text-[var(--oneui-text-secondary)] px-4 mb-2">
            الأساسيات والنسخ السريع
          </h3>
          <div className="oneui-card rounded-[26px] divide-y divide-[var(--oneui-divider)] overflow-hidden">
            <div className="p-4.5 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[var(--oneui-blue-tint)] text-[var(--oneui-blue)] flex items-center justify-center shrink-0">
                <Zap className="w-4.5 h-4.5" />
              </div>
              <p className="text-sm text-[var(--oneui-text)] leading-relaxed">
                اضغط على زر <strong className="font-semibold">«نسخ»</strong> لنسخ النص العربي فوراً، أو <strong className="font-semibold">«EN»</strong> للنسخة الإنجليزية.
              </p>
            </div>
            <div className="p-4.5 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[var(--oneui-fill)] text-[var(--oneui-text-secondary)] flex items-center justify-center shrink-0 text-xs font-bold">
                1:1
              </div>
              <p className="text-sm text-[var(--oneui-text)] leading-relaxed">
                مرّر المؤشر فوق أي بطاقة على الجهاز اللوحي أو الحاسوب لمعاينة النص الذي سيتم نسخه قبل الضغط.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Custom Templates */}
        <section>
          <h3 className="text-xs font-semibold text-[var(--oneui-text-secondary)] px-4 mb-2">
            إدارة قوالبك المخصصة
          </h3>
          <div className="oneui-card rounded-[26px] divide-y divide-[var(--oneui-divider)] overflow-hidden">
            <div className="p-4.5 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[var(--oneui-blue)] text-[var(--oneui-on-blue)] flex items-center justify-center shrink-0">
                <Plus className="w-4.5 h-4.5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-[var(--oneui-text)] mb-0.5">إضافة قالب</h4>
                <p className="text-xs text-[var(--oneui-text-secondary)] leading-relaxed">
                  اضغط على زر الزائد (+) في الشريط السفلي العائم واتبع الخطوات الثلاث لإضافة قالبك.
                </p>
              </div>
            </div>
            <div className="p-4.5 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[var(--oneui-blue-tint)] text-[var(--oneui-blue)] flex items-center justify-center shrink-0">
                <Pencil className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-[var(--oneui-text)] mb-0.5">تعديل القالب</h4>
                <p className="text-xs text-[var(--oneui-text-secondary)] leading-relaxed">
                  اضغط على أيقونة القلم في الزاوية العلوية اليسرى للبطاقة الخاصة بك لتحديث البيانات.
                </p>
              </div>
            </div>
            <div className="p-4.5 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[var(--oneui-red-tint)] text-[var(--oneui-red)] flex items-center justify-center shrink-0">
                <Trash2 className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-[var(--oneui-text)] mb-0.5">حذف القالب</h4>
                <p className="text-xs text-[var(--oneui-text-secondary)] leading-relaxed">
                  استخدم أيقونة السلة التي تظهر على قوالبك الخاصة لحذفها نهائياً بعد التأكيد.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Backup */}
        <section>
          <h3 className="text-xs font-semibold text-[var(--oneui-text-secondary)] px-4 mb-2">
            النسخ الاحتياطي ونقل البيانات
          </h3>
          <div className="oneui-card rounded-[26px] divide-y divide-[var(--oneui-divider)] overflow-hidden">
            <div className="p-4.5 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[var(--oneui-blue-tint)] text-[var(--oneui-blue)] flex items-center justify-center shrink-0">
                <Download className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-[var(--oneui-text)] mb-0.5">تصدير القوالب</h4>
                <p className="text-xs text-[var(--oneui-text-secondary)] leading-relaxed">
                  افتح الإعدادات ثم اختر تصدير نسخة احتياطية لحفظ ملف <code className="font-mono text-[var(--oneui-blue)]">.json</code> يتضمن القوالب والملاحظات والتصميم والألوان.
                </p>
              </div>
            </div>
            <div className="p-4.5 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[var(--oneui-green-tint)] text-[var(--oneui-green)] flex items-center justify-center shrink-0">
                <Upload className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-[var(--oneui-text)] mb-0.5">استيراد القوالب</h4>
                <p className="text-xs text-[var(--oneui-text-secondary)] leading-relaxed">
                  افتح الإعدادات واختر استعادة من نسخة احتياطية. ستُستبدل القوالب والملاحظات الموجودة بالبيانات المحفوظة في الملف.
                </p>
              </div>
            </div>
            <div className="p-4.5 flex items-start gap-3.5 bg-[var(--oneui-amber-tint)]">
              <AlertCircle className="w-5 h-5 text-[var(--oneui-amber)] shrink-0 mt-0.5" />
              <p className="text-xs text-[var(--oneui-amber)] leading-relaxed">
                تُحفظ تعديلاتك في ذاكرة المتصفح فقط، لذا صدّر نسخة احتياطية بشكل دوري للاحتفاظ بالقوالب والملاحظات والتفضيلات.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Browser Extension */}
        <section>
          <h3 className="text-xs font-semibold text-[var(--oneui-text-secondary)] px-4 mb-2">
            إضافة المتصفح الجانبية
          </h3>
          <div className="oneui-card rounded-[26px] p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[var(--oneui-blue-tint)] text-[var(--oneui-blue)] flex items-center justify-center shrink-0">
                  <Puzzle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-[var(--oneui-text)]">تثبيت ملف المشروع</h4>
                  <p className="text-xs text-[var(--oneui-text-secondary)]">
                    لاستخدام التطبيق كلوحة جانبية (Side Panel) في كروم.
                  </p>
                </div>
              </div>
              <a
                href="https://www.hostize.com/s/1C7QeaQwWy"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-5 rounded-full bg-[var(--oneui-blue)] hover:bg-[var(--oneui-blue-hover)] text-[var(--oneui-on-blue)] text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors"
              >
                <HardDrive className="w-3.5 h-3.5" />
                <span>تحميل ZIP</span>
              </a>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 pt-3 border-t border-[var(--oneui-divider)]">
              <div>
                <span className="text-xs font-bold text-[var(--oneui-blue)] tabular-nums">01</span>
                <p className="text-xs text-[var(--oneui-text-secondary)] mt-0.5">
                  افتح <code className="font-mono text-[var(--oneui-text)]">chrome://extensions</code>
                </p>
              </div>
              <div>
                <span className="text-xs font-bold text-[var(--oneui-blue)] tabular-nums">02</span>
                <p className="text-xs text-[var(--oneui-text-secondary)] mt-0.5">
                  فعّل <strong className="text-[var(--oneui-text)] font-medium">Developer Mode</strong>
                </p>
              </div>
              <div>
                <span className="text-xs font-bold text-[var(--oneui-blue)] tabular-nums">03</span>
                <p className="text-xs text-[var(--oneui-text-secondary)] mt-0.5">
                  فك الضغط واختر <strong className="text-[var(--oneui-text)] font-medium">Load Unpacked</strong>
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default GuidePage;
