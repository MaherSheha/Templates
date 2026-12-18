import React from 'react';
import {
  ChevronRight,
  ChevronLeft,
  Globe,
  Mail,
  Database,
  Layout,
  ShieldCheck,
  CreditCard,
  UserCheck,
  RefreshCw,
} from 'lucide-react';

interface LinkItem {
  name: string;
  url: string;
  icon: React.ReactNode;
}

const LINKS: LinkItem[] = [
  { name: 'Genesys Cloud', url: 'https://login.mypurecloud.de/#/authenticate-adv/org/stc-jawwy-bcp', icon: <Globe className="w-4.5 h-4.5" /> },
  { name: 'Outlook', url: 'https://outlook.office365.com/mail/', icon: <Mail className="w-4.5 h-4.5" /> },
  { name: 'SapphireCRM', url: 'https://172.20.171.89/index.php#cnx_Telco_Orders', icon: <Database className="w-4.5 h-4.5" /> },
  { name: 'External CRM', url: 'https://172.20.171.89/index.php#Contacts/00000000-cccc-cccc-c11c-0c0c0c0c', icon: <Database className="w-4.5 h-4.5" /> },
  { name: 'ItsOn', url: 'https://sapphire-portal.jawwy.com/', icon: <ShieldCheck className="w-4.5 h-4.5" /> },
  { name: 'EVO', url: 'https://www.jawwy.sa/content/jawwy/en/customer-care.html', icon: <Layout className="w-4.5 h-4.5" /> },
  { name: 'Sapphire Dashboard', url: 'http://172.20.71.75:18655/Sapphire_MNP/SapphireMNPStatus.dsp', icon: <Layout className="w-4.5 h-4.5" /> },
  { name: 'Utillity', url: 'https://appaccess.stc.com.sa/care/UtilityforCareAgents/Signin', icon: <ShieldCheck className="w-4.5 h-4.5" /> },
  { name: 'KB', url: 'https://altkb-ccc.com/uilogin', icon: <Globe className="w-4.5 h-4.5" /> },
  { name: 'Verint', url: 'https://rydprverwfo.ccc.net.sa/wfo/ui/#wsm%5Bws%5D=legacyWorkspace&url=..%2Fcontrol%2Fmy_notifications%3FNEWUINAV%3D1&selTab=3_BBM_MYNOTIFICATIONS&navparent%5BworkspaceId%5D=', icon: <ShieldCheck className="w-4.5 h-4.5" /> },
  { name: 'ODC', url: 'https://webui.hathaqararak.com/Account/Login?ReturnUrl=%2f', icon: <ShieldCheck className="w-4.5 h-4.5" /> },
  { name: 'COPC', url: 'http://10.12.33.10/copc/lang/ar', icon: <Globe className="w-4.5 h-4.5" /> },
  { name: 'Score Card', url: 'http://10.12.33.13/score/login.php', icon: <Layout className="w-4.5 h-4.5" /> },
  { name: 'Oracle', url: 'https://enhj.fa.em3.oraclecloud.com/hcmUI/faces/FuseWelcome?_afrLoop=14778810720415447&fnd=%3B%3B%3B%3Bfalse%3B256%3B%3B%3B&_adf.ctrl-state=35b1azg2e_101', icon: <Database className="w-4.5 h-4.5" /> },
  { name: 'CLM', url: 'http://10.12.33.18/CLM_Quality_Violations/index.php', icon: <ShieldCheck className="w-4.5 h-4.5" /> },
  { name: 'Online Recharge Status Check', url: 'https://recharge-status.apps.channels.com.sa:8443/', icon: <CreditCard className="w-4.5 h-4.5" /> },
  { name: 'BuildaBazaar', url: 'https://shop-admin.jawwy.sa/admin', icon: <Globe className="w-4.5 h-4.5" /> },
  { name: 'Assessment Portal', url: 'http://10.12.33.18/assessment/login.php', icon: <ShieldCheck className="w-4.5 h-4.5" /> },
  { name: 'WEBSEAL', url: 'https://appaccess.stc.com.sa/eai/', icon: <ShieldCheck className="w-4.5 h-4.5" /> },
  { name: 'Rhabah', url: 'https://rhabahplus.upsource.com.sa/login', icon: <Globe className="w-4.5 h-4.5" /> },
  { name: 'AccessAnywhere', url: 'https://accessanywhere.stc.com.sa/app/home', icon: <ShieldCheck className="w-4.5 h-4.5" /> },
  { name: 'Self Activation', url: 'https://www.jawwy.sa/content/jawwy/ar/self-activation.html', icon: <UserCheck className="w-4.5 h-4.5" /> },
  { name: 'Transfer Ownership', url: 'https://www.jawwy.sa/content/jawwy/en/transfer-ownership.html', icon: <UserCheck className="w-4.5 h-4.5" /> },
  { name: 'Reactivation Terminated MSISDN', url: 'https://www.jawwy.sa/content/jawwy/ar/reactivation.html?srsltid=AfmBOoqqHyD2bvJ_ehaW1Cm2AFZZMLHQZEm7w5n8XTGe_mfFv471xywc', icon: <RefreshCw className="w-4.5 h-4.5" /> },
];

interface ImportantLinksPageProps {
  onBack: () => void;
}

const ImportantLinksPage: React.FC<ImportantLinksPageProps> = ({ onBack }) => {
  return (
    <div className="py-6 md:py-10 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-7 gap-4 px-1">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--oneui-text)] mb-1">
            روابط هامة
          </h2>
          <p className="text-sm text-[var(--oneui-text-secondary)]">
            وصول سريع لجميع أنظمة وبوابات العمل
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-3.5">
        {LINKS.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="oneui-card-interactive group p-4 rounded-[24px] flex items-center gap-3.5 active:scale-[0.98]"
          >
            <div className="w-11 h-11 shrink-0 flex items-center justify-center rounded-full bg-[var(--oneui-blue-tint)] text-[var(--oneui-blue)] transition-colors">
              {link.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm text-[var(--oneui-text)] truncate group-hover:text-[var(--oneui-blue)] transition-colors">
                {link.name}
              </h3>
              <p className="text-xs text-[var(--oneui-text-secondary)] truncate" dir="ltr">
                {link.url}
              </p>
            </div>
            <ChevronLeft className="w-4 h-4 shrink-0 text-[var(--oneui-text-tertiary)] group-hover:text-[var(--oneui-blue)] transition-colors" />
          </a>
        ))}
      </div>
    </div>
  );
};

export default ImportantLinksPage;
