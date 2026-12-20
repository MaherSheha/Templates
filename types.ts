
export type Language = 'en' | 'ar';

export interface Template {
  id: string;
  category: string; // تم التغيير من Category إلى string للسماح بفئات مخصصة
  title: {
    en: string;
    ar: string;
  };
  content: {
    en: string;
    ar: string;
  };
  tags: string[];
}

export enum Category {
  Global = 'Global',
  Tickets = 'Tickets'
}

export type NoteColor = 'default' | 'blue' | 'green' | 'amber' | 'rose';
export type TextDirection = 'rtl' | 'ltr';

export interface Note {
  id: string;
  title: string;
  content: string;
  pinned: boolean;
  color: NoteColor;
  direction?: TextDirection;
  updatedAt: number;
}

export interface TroubleshootingOption {
  label: string;
  nextStepId: string;
}

export interface TroubleshootingStep {
  id: string;
  question: string;
  agentNote?: string;
  customerMessage?: {
    ar: string;
    en?: string;
  };
  options?: TroubleshootingOption[];
  isEnd?: boolean;
}

export interface TroubleshootingFlow {
  id: string;
  title: string;
  description?: string;
  startStepId: string;
  steps: Record<string, TroubleshootingStep>;
}


