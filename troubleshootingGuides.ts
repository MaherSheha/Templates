export type TroubleshootingLanguage = 'en' | 'ar';

export interface QuickTroubleshootingGuide {
  id: string;
  title: Record<TroubleshootingLanguage, string>;
  steps: { language: TroubleshootingLanguage; text: string }[];
}

export const QUICK_TROUBLESHOOTING_GUIDES: QuickTroubleshootingGuide[] = [
  {
    "id": "slow-internet",
    "title": {
      "en": "Slow internet",
      "ar": "?????? ????"
    },
    "steps": [
      {
        "language": "ar",
        "text": "* ياليت تعيد ضبط اعدادات الشبكة عن طريق الخطوات التالية"
      },
      {
        "language": "ar",
        "text": "من فضلك قم باعادة ضبط إعدادات الشبكة ⚙️ في جهازك حسب نوع الجوال و تجرب مرة أخرى:"
      },
      {
        "language": "ar",
        "text": "لأجهزة الآيفون: الإعدادات > عام > إعادة تعيين > إعادة تعيين إعدادات الشبكة"
      },
      {
        "language": "ar",
        "text": "لأجهزة الآيفون بتحديث الإصدار الجديد: الإعدادات > عام > نقل أو إعادة تعيين iPhone > إعادة التعيين الإدارة العامة > إعادة الضبط > إعادة ضبط الشبكة"
      },
      {
        "language": "en",
        "text": "* Please reset your network settings using the following steps."
      },
      {
        "language": "en",
        "text": "Please try to reset your device's network settings ⚙️ and try again:"
      },
      {
        "language": "en",
        "text": "For iOS devices: Settings > General > Reset > Reset Network Settings"
      },
      {
        "language": "en",
        "text": "For iOS devices (New OS version): Settings > General > Transfer or Reset iPhone > Reset > Reset Network Settings"
      },
      {
        "language": "en",
        "text": "For Android devices: Settings > General Management > Reset > Reset network settings."
      },
      {
        "language": "ar",
        "text": "* ولا عليك امر افصل اتصال ال vpn اذا كان متصل وياليت تضبط اعدادات ال APN وتزودني بصورة شاشة من الاعدادات بعد ضبطها"
      },
      {
        "language": "ar",
        "text": "إعدادات أسماء نقاط الوصول (APN) في جوالك كالتالي:"
      },
      {
        "language": "ar",
        "text": "لاجهزة الايفون:"
      },
      {
        "language": "ar",
        "text": "الإعدادات⚙️ > خلوي > البيانات الخلوية > شبكة البيانات الخلوية > أكتب Jawwy في خانة اسم نقطة الوصول الـ (APN)."
      },
      {
        "language": "ar",
        "text": "لاجهزة الاندرويد:"
      },
      {
        "language": "ar",
        "text": "الإعدادات⚙️ > الاتصالات > شبكات الهواتف المحمولة > أسماء نقاط الوصول > اضغط “JAWALNet” > إضغط APN و أكتب Jawwy > موافق."
      },
      {
        "language": "en",
        "text": "* Please disconnect the VPN if it is enabled, then configure the APN settings and provide me with a screenshot after setting them up."
      },
      {
        "language": "en",
        "text": "Please change your device's APN settings by following these steps:"
      },
      {
        "language": "en",
        "text": "for ios:"
      },
      {
        "language": "en",
        "text": "Settings⚙️ > Cellular > Cellular Data Options > Cellular Data Network > Type Jawwy in the APN field."
      },
      {
        "language": "en",
        "text": "for android"
      },
      {
        "language": "en",
        "text": "Settings⚙️ > Connections > Mobile Networks > Access Point Names > Tap \"\"JAWALNet\"\" > Tap APN and then type Jawwy > OK."
      },
      {
        "language": "ar",
        "text": "* فضلاً جرب الشريحة في جهاز اخر وابلغني في حال كانت الاشكالية مستمرة"
      },
      {
        "language": "en",
        "text": "* Please try the SIM card in another device and inform me if the issue persists."
      },
      {
        "language": "ar",
        "text": "* هل تواجه مشكلة البيانات مع جميع التطبيقات/المواقع أم مع موقع محدد؟"
      },
      {
        "language": "en",
        "text": "* Are you facing data issues with all apps/websites or only a specific one?"
      },
      {
        "language": "ar",
        "text": "* منذ متى بدأت الاشكالية في الحدوث معك؟"
      },
      {
        "language": "en",
        "text": "* Since when did this issue start occurring?"
      },
      {
        "language": "ar",
        "text": "* هل تواجه الاشكالية في مكان محدد ام في كل مكان ؟"
      },
      {
        "language": "en",
        "text": "* Are you experiencing the issue in a specific location or everywhere?"
      },
      {
        "language": "ar",
        "text": "* هل الإشكالية في استخدام الانترنت والبيانات فقط ام تواجه إشكالية في المكالمات؟"
      },
      {
        "language": "en",
        "text": "* Is the issue only with internet and data, or are you also facing problems with calls?"
      },
      {
        "language": "ar",
        "text": "* هل المشكلة تتعلق بـ شبكة الجيل الرابع والخامس او الجيل الخامس فقط"
      },
      {
        "language": "en",
        "text": "* Is the issue related to both 4G and 5G, or only 5G?"
      },
      {
        "language": "ar",
        "text": "* فضلاً زودني بصورة شاشة من لاختبارين سرعة في مكانان مختلفان من خلال الموقع التالي (http://www.speedtest.net)"
      },
      {
        "language": "en",
        "text": "* Please provide me with screenshots of two speed tests taken in two different locations using the following website:(http://www.speedtest.net)"
      },
      {
        "language": "ar",
        "text": "لإنشاء تذكرة انتقل الى"
      },
      {
        "language": "ar",
        "text": "هنا."
      }
    ]
  },
  {
    "id": "local-calls",
    "title": {
      "en": "Can't Make Local Calls",
      "ar": "???? ????? ????????? ???????"
    },
    "steps": [
      {
        "language": "ar",
        "text": "* هل الإشكالية فقط في المكالمات ام تواجه إشكالية في استخدام الانترنت والبيانات ؟"
      },
      {
        "language": "en",
        "text": "* Is the issue only with calls, or are you also facing problems with internet and data?"
      },
      {
        "language": "ar",
        "text": "* من متى تواجه الإشكالية ؟"
      },
      {
        "language": "en",
        "text": "* Since when have you been experiencing this issue?"
      },
      {
        "language": "ar",
        "text": "* هل تتواجد داخل المملكة العربية السعودية وهل تواجهك الاشكالية في مكان محدد ام في كل مكان ؟"
      },
      {
        "language": "en",
        "text": "* Are you currently inside the Kingdom of Saudi Arabia, and is the issue occurring in a specific location or everywhere?"
      },
      {
        "language": "ar",
        "text": "* في حال كنت تواجه الاشكالية في المكالمات والبيانات ياليت تتحقق من حالة الشريحة هل فيها أي كسر او خدوش او ثنيات"
      },
      {
        "language": "en",
        "text": "* If you are experiencing issues with both calls and data, please check the SIM card for any cracks, scratches, or bends."
      },
      {
        "language": "ar",
        "text": "*من فضلك قم باعادة ضبط إعدادات الشبكة ⚙️ في جهازك حسب نوع الجوال و تجرب مرة أخرى:"
      },
      {
        "language": "ar",
        "text": "لأجهزة الآيفون: الإعدادات > عام > إعادة تعيين > إعادة تعيين إعدادات الشبكة"
      },
      {
        "language": "ar",
        "text": "لأجهزة الآيفون بتحديث الإصدار الجديد: الإعدادات > عام > نقل أو إعادة تعيين iPhone > إعادة التعيين الإدارة العامة > إعادة الضبط > إعادة ضبط الشبكة"
      },
      {
        "language": "en",
        "text": "Please try to reset your device's network settings ⚙️ and try again:"
      },
      {
        "language": "en",
        "text": "For iOS devices: Settings > General > Reset > Reset Network Settings"
      },
      {
        "language": "en",
        "text": "For iOS devices (New OS version): Settings > General > Transfer or Reset iPhone > Reset > Reset Network Settings"
      },
      {
        "language": "en",
        "text": "For Android devices: Settings > General Management > Reset > Reset network settings."
      },
      {
        "language": "ar",
        "text": "*ياليت تضبط إعدادات أسماء نقاط الوصول (APN) في جوالك كالتالي:وزودنا بصورة شاشة من الاعدادات بعد ضبطها"
      },
      {
        "language": "ar",
        "text": "لاجهزة الايفون:"
      },
      {
        "language": "ar",
        "text": "الإعدادات⚙️ > خلوي > البيانات الخلوية > شبكة البيانات الخلوية > أكتب Jawwy في خانة اسم نقطة الوصول الـ (APN)."
      },
      {
        "language": "ar",
        "text": "لاجهزة الاندرويد:"
      },
      {
        "language": "ar",
        "text": "الإعدادات⚙️ > الاتصالات > شبكات الهواتف المحمولة > أسماء نقاط الوصول > اضغط “JAWALNet” > إضغط APN و أكتب Jawwy > موافق."
      },
      {
        "language": "en",
        "text": "*Please change your device's APN settings by following these steps and provide us with screenshot of the setting :"
      },
      {
        "language": "en",
        "text": "for ios:"
      },
      {
        "language": "en",
        "text": "Settings⚙️ > Cellular > Cellular Data Options > Cellular Data Network > Type Jawwy in the APN field."
      },
      {
        "language": "en",
        "text": "for android"
      },
      {
        "language": "en",
        "text": "Settings⚙️ > Connections > Mobile Networks > Access Point Names > Tap \"\"JAWALNet\"\" > Tap APN and then type Jawwy > OK."
      },
      {
        "language": "ar",
        "text": "* فضلاً زودنا بصورة من حالة الابراج على جهازك"
      },
      {
        "language": "en",
        "text": "* Please provide us with a screenshot of the signal bars on your device."
      },
      {
        "language": "ar",
        "text": "* هل الإشكالية تواجهك عند محاولة الاتصال بجميع الأرقام والمشغلين ام فقط تواجهك عند الاتصال على رقم محدد او مشغل محدد ؟"
      },
      {
        "language": "en",
        "text": "* Does the issue occur when trying to call all numbers, or only a specific number or specific operator?"
      },
      {
        "language": "ar",
        "text": "* فضلاً اتصل على الرقم 900 وابلغني هل تستطيع الاستماع الى الرد الآلي ام لا"
      },
      {
        "language": "en",
        "text": "* Please call 900 and let me know if you can hear the automated response or not."
      },
      {
        "language": "ar",
        "text": "* هل تستطيع استقبال المكالمات والرسائل النصية"
      },
      {
        "language": "en",
        "text": "* Are you able to receive calls and text messages?"
      },
      {
        "language": "ar",
        "text": "* من فضلك ياليت تجرب الشريحة في جهاز اخر"
      },
      {
        "language": "en",
        "text": "* Please try the SIM card in another device."
      },
      {
        "language": "ar",
        "text": "* ولا عليك امر ياليت تزودني بثلاث عينات حديثة لأرقام لم تستطع الاتصال بها (الرقم، التاريخ، الوقت)"
      },
      {
        "language": "en",
        "text": "* Please provide me with three recent samples of numbers you were unable to call (number, date, and time)."
      },
      {
        "language": "ar",
        "text": "لإنشاء تذكرة انتقل الى"
      },
      {
        "language": "ar",
        "text": "هنا."
      }
    ]
  },
  {
    "id": "coverage",
    "title": {
      "en": "Coverage",
      "ar": "???????"
    },
    "steps": [
      {
        "language": "ar",
        "text": "* من متى تواجهك هذه الإشكالية ؟"
      },
      {
        "language": "en",
        "text": "* Since when have you been experiencing this issue?"
      },
      {
        "language": "ar",
        "text": "* فضلا زودنا بصورة شاشة لحالة الأبراج من فضلك"
      },
      {
        "language": "en",
        "text": "* Please provide us with a screenshot of the signal bars."
      },
      {
        "language": "ar",
        "text": "* هل الإشكالية في الـ 4G أو في الـ 5G ؟"
      },
      {
        "language": "en",
        "text": "* Is the issue with 4G or 5G?"
      },
      {
        "language": "ar",
        "text": "* هل تواجهك الاشكالية في خدمات الانترنت والمكالمات ؟"
      },
      {
        "language": "en",
        "text": "* Are you experiencing the issue with internet and calls?"
      },
      {
        "language": "ar",
        "text": "* هل أنت داخل السعودية ؟ وهل الإشكالية تواجهك في مكان واحد أو كل مكان"
      },
      {
        "language": "en",
        "text": "* Are you inside Saudi Arabia? And is the issue occurring in one location or everywhere?"
      },
      {
        "language": "ar",
        "text": "* في حال واجهتك اشكالية في المكالمات ايضاً ياليت تتأكد من حالة الشريحة وهل يوجد عليها خدوش او ثنيات"
      },
      {
        "language": "en",
        "text": "* If you are also facing issues with calls, please check the SIM card for any scratches or bends."
      },
      {
        "language": "ar",
        "text": "* من فضلك قم باعادة ضبط إعدادات الشبكة ⚙️ في جهازك حسب نوع الجوال و تجرب مرة أخرى:"
      },
      {
        "language": "ar",
        "text": "لأجهزة الآيفون: الإعدادات > عام > إعادة تعيين > إعادة تعيين إعدادات الشبكة"
      },
      {
        "language": "ar",
        "text": "لأجهزة الآيفون بتحديث الإصدار الجديد: الإعدادات > عام > نقل أو إعادة تعيين iPhone > إعادة التعيين الإدارة العامة > إعادة الضبط > إعادة ضبط الشبكة"
      },
      {
        "language": "en",
        "text": "* Please try to reset your device's network settings ⚙️ and try again:"
      },
      {
        "language": "en",
        "text": "For iOS devices: Settings > General > Reset > Reset Network Settings"
      },
      {
        "language": "en",
        "text": "For iOS devices (New OS version): Settings > General > Transfer or Reset iPhone > Reset > Reset Network Settings"
      },
      {
        "language": "en",
        "text": "For Android devices: Settings > General Management > Reset > Reset network settings."
      },
      {
        "language": "ar",
        "text": "*ياليت تضبط إعدادات أسماء نقاط الوصول (APN) في جوالك كالتالي:وزودنا بصورة شاشة من الاعدادات بعد ضبطها"
      },
      {
        "language": "ar",
        "text": "لاجهزة الايفون:"
      },
      {
        "language": "ar",
        "text": "الإعدادات⚙️ > خلوي > البيانات الخلوية > شبكة البيانات الخلوية > أكتب Jawwy في خانة اسم نقطة الوصول الـ (APN)."
      },
      {
        "language": "ar",
        "text": "لاجهزة الاندرويد:"
      },
      {
        "language": "ar",
        "text": "الإعدادات⚙️ > الاتصالات > شبكات الهواتف المحمولة > أسماء نقاط الوصول > اضغط “JAWALNet” > إضغط APN و أكتب Jawwy > موافق."
      },
      {
        "language": "en",
        "text": "*Please change your device's APN settings by following these steps and provide us with screenshot of the setting :"
      },
      {
        "language": "en",
        "text": "for ios:"
      },
      {
        "language": "en",
        "text": "Settings⚙️ > Cellular > Cellular Data Options > Cellular Data Network > Type Jawwy in the APN field."
      },
      {
        "language": "en",
        "text": "for android"
      },
      {
        "language": "en",
        "text": "Settings⚙️ > Connections > Mobile Networks > Access Point Names > Tap \"\"JAWALNet\"\" > Tap APN and then type Jawwy > OK."
      },
      {
        "language": "ar",
        "text": "* من فضلك قم بإختبار لسرعة النت من خلال هذا الرابط (http://www.speedtest.net) وزودنا بصورة شاشة لو تكرمت"
      },
      {
        "language": "en",
        "text": "* Please perform an internet speed test using this link (http://www.speedtest.net) and provide us with a screenshot."
      },
      {
        "language": "ar",
        "text": "* (إذا كانت شريحة عادية) من فضلك جرب الشريحة في جهازين آخرين وزودنا بصورة شاشة من إختبار سرعة النت من خلال الرابط اللي تم تزويدك فيه مؤخرا"
      },
      {
        "language": "en",
        "text": "* (If it is a physical SIM) Please test the SIM in two other devices and provide us with a screenshot of the speed test using the link provided earlier."
      },
      {
        "language": "ar",
        "text": "* زودنا ب3 عيّنات من فضلك لمحاولتك لإجراء مكالمة ولم تنجح معك ، يكون موضّح فيها الرقم والتاريخ والوقت"
      },
      {
        "language": "en",
        "text": "* Please provide us with 3 samples of your failed call attempts, showing the number, date, and time."
      },
      {
        "language": "ar",
        "text": "* هل تواجهك إشكالية في إستقبال المكالمات أو الرسائل النصية ؟"
      },
      {
        "language": "en",
        "text": "* Are you facing issues receiving calls or text messages?"
      },
      {
        "language": "ar",
        "text": "* ممكن الله يعافيك تتأكد من تغطية الشبكة في المنطقة اللي انت فيها من خلال الرابط التالي: (http://www.stc.com.sa/wps/wcm/connect/arabic/helpAndSupport/storelocator) و بعدها زودنا بصورة منها لو تكرمت"
      },
      {
        "language": "en",
        "text": "* Please check the network coverage in your area using the following link:(http://www.stc.com.sa/wps/wcm/connect/arabic/helpAndSupport/storelocator) and then provide us with a screenshot."
      },
      {
        "language": "ar",
        "text": "* زودنا بإحداثيات موقعك من خلال تطبيق google map لو تكرمت"
      },
      {
        "language": "en",
        "text": "* Please provide us with your location coordinates through Google Maps."
      },
      {
        "language": "ar",
        "text": "* هل الإشكالية تواجهك داخل المنزل فقط ؟ أم حتى في خارج المنزل ؟"
      },
      {
        "language": "en",
        "text": "* Is the issue occurring only inside your home or also outside?"
      },
      {
        "language": "ar",
        "text": "* فضلا زودنا برقم للتواصل لرفع طلبك للفريق المختص"
      },
      {
        "language": "en",
        "text": "* Please provide us with a contact number so we can submit your request to the specialized team."
      },
      {
        "language": "ar",
        "text": "لإنشاء تذكرة انتقل الى"
      },
      {
        "language": "ar",
        "text": "هنا."
      }
    ]
  },
  {
    "id": "mobile-data",
    "title": {
      "en": "Data ? Can't use Internet",
      "ar": "???? ??????? ????????"
    },
    "steps": [
      {
        "language": "ar",
        "text": "هل الاشكالية في مكان واحد ام في كل مكان ؟"
      },
      {
        "language": "en",
        "text": "Is the issue occurring in one location or everywhere?"
      },
      {
        "language": "ar",
        "text": "من متى تواجه الإشكالية ؟"
      },
      {
        "language": "en",
        "text": "Since when have you been experiencing this issue?"
      },
      {
        "language": "ar",
        "text": "هل الإشكالية في استخدام الانترنت والبيانات فقط ام تواجه إشكالية في اجراء المكالمات ؟"
      },
      {
        "language": "en",
        "text": "Is the issue only with internet and data, or are you also facing problems making calls?"
      },
      {
        "language": "ar",
        "text": "هل تتواجد داخل المملكة العربية السعودية ؟"
      },
      {
        "language": "en",
        "text": "Are you currently inside the Kingdom of Saudi Arabia?"
      },
      {
        "language": "ar",
        "text": "في حال واجهتك اشكالية في المكالمات ايضاً ياليت تتأكد من حالة الشريحة وهل يوجد عليها خدوش او ثنيات"
      },
      {
        "language": "en",
        "text": "If you are also facing issues with calls, please check the SIM card for any scratches or bends."
      },
      {
        "language": "ar",
        "text": "ولا عليك امر ياليت تزودني بنوع جهازك"
      },
      {
        "language": "en",
        "text": "Please provide me with your device model."
      },
      {
        "language": "ar",
        "text": "* من فضلك قم باعادة ضبط إعدادات الشبكة ⚙️ في جهازك حسب نوع الجوال و تجرب مرة أخرى:"
      },
      {
        "language": "ar",
        "text": "لأجهزة الآيفون: الإعدادات > عام > إعادة تعيين > إعادة تعيين إعدادات الشبكة"
      },
      {
        "language": "ar",
        "text": "لأجهزة الآيفون بتحديث الإصدار الجديد: الإعدادات > عام > نقل أو إعادة تعيين iPhone > إعادة التعيين الإدارة العامة > إعادة الضبط > إعادة ضبط الشبكة"
      },
      {
        "language": "en",
        "text": "* Please try to reset your device's network settings ⚙️ and try again:"
      },
      {
        "language": "en",
        "text": "For iOS devices: Settings > General > Reset > Reset Network Settings"
      },
      {
        "language": "en",
        "text": "For iOS devices (New OS version): Settings > General > Transfer or Reset iPhone > Reset > Reset Network Settings"
      },
      {
        "language": "en",
        "text": "For Android devices: Settings > General Management > Reset > Reset network settings."
      },
      {
        "language": "ar",
        "text": "*ياليت تضبط إعدادات أسماء نقاط الوصول (APN) في جوالك كالتالي:وزودنا بصورة شاشة من الاعدادات بعد ضبطها"
      },
      {
        "language": "ar",
        "text": "لاجهزة الايفون:"
      },
      {
        "language": "ar",
        "text": "الإعدادات⚙️ > خلوي > البيانات الخلوية > شبكة البيانات الخلوية > أكتب Jawwy في خانة اسم نقطة الوصول الـ (APN)."
      },
      {
        "language": "ar",
        "text": "لاجهزة الاندرويد:"
      },
      {
        "language": "ar",
        "text": "الإعدادات⚙️ > الاتصالات > شبكات الهواتف المحمولة > أسماء نقاط الوصول > اضغط “JAWALNet” > إضغط APN و أكتب Jawwy > موافق."
      },
      {
        "language": "en",
        "text": "*Please change your device's APN settings by following these steps and provide us with screenshot of the setting :"
      },
      {
        "language": "en",
        "text": "for ios:"
      },
      {
        "language": "en",
        "text": "Settings⚙️ > Cellular > Cellular Data Options > Cellular Data Network > Type Jawwy in the APN field."
      },
      {
        "language": "en",
        "text": "for android"
      },
      {
        "language": "en",
        "text": "Settings⚙️ > Connections > Mobile Networks > Access Point Names > Tap \"\"JAWALNet\"\" > Tap APN and then type Jawwy > OK."
      },
      {
        "language": "ar",
        "text": "ولا عليك امر ياليت تزودني بصورة من حالة الأبراج"
      },
      {
        "language": "en",
        "text": "Please provide me with a screenshot of the signal bars."
      },
      {
        "language": "ar",
        "text": "ياليت تشغل وضع الطيران لعدة دقائق وترجع تطفيه و ابلغني اذا انحلت الإشكالية او لا"
      },
      {
        "language": "en",
        "text": "Please enable Airplane Mode for a few minutes, then turn it off and let me know if the issue is resolved."
      },
      {
        "language": "ar",
        "text": "هل تستطيع استقبال المكالمات والرسائل النصية؟"
      },
      {
        "language": "en",
        "text": "Are you able to receive calls and text messages?"
      },
      {
        "language": "ar",
        "text": "ولا عليك امر ياليت تجرب الشريحة في جهاز اخر"
      },
      {
        "language": "en",
        "text": "Please try the SIM card in another device."
      },
      {
        "language": "ar",
        "text": "- لإنشاء تذكرة انتقل الى"
      },
      {
        "language": "ar",
        "text": "هنا"
      }
    ]
  },
  {
    "id": "branch-complaint",
    "title": {
      "en": "Handling Branch Complaint",
      "ar": "???? ?????"
    },
    "steps": [
      {
        "language": "ar",
        "text": "جمع المتطلبات التالية من العميل ورفع الطلب الى صف L2"
      },
      {
        "language": "en",
        "text": "Complaint>Staff Complaint> Retail Agent"
      },
      {
        "language": "ar",
        "text": "فضلا زودنا بالمتطلبات التالية :"
      },
      {
        "language": "ar",
        "text": "-الخدمة المطلوبة من الفرع:"
      },
      {
        "language": "ar",
        "text": "-الوصف الكامل للشكوى:"
      },
      {
        "language": "ar",
        "text": "-اسم الفرع:"
      },
      {
        "language": "ar",
        "text": "-عنوان الفرع والمدينة والحي:"
      },
      {
        "language": "ar",
        "text": "-تاريخ/وقت الزيارة:"
      },
      {
        "language": "ar",
        "text": "-رقم للتواصل حتى نتمكن من رفع طلبك للفريق المختص لحل الاشكالية :"
      },
      {
        "language": "ar",
        "text": "ـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ"
      },
      {
        "language": "en",
        "text": "Collect the following requirements from the customer and escalate the request to the L2 queue:"
      },
      {
        "language": "en",
        "text": "Complaint > Staff Complaint > Retail Agent"
      },
      {
        "language": "en",
        "text": "Please provide us with the following details:"
      },
      {
        "language": "en",
        "text": "* The service requested from the branch:"
      },
      {
        "language": "en",
        "text": "* A full description of the complaint:"
      },
      {
        "language": "en",
        "text": "* Branch name:"
      },
      {
        "language": "en",
        "text": "* Branch address, city, and neighborhood:"
      },
      {
        "language": "en",
        "text": "* Date/time of the visit:"
      },
      {
        "language": "en",
        "text": "* A contact number so we can submit your request to the specialized team to resolve the issue:"
      }
    ]
  },
  {
    "id": "roaming",
    "title": {
      "en": "Roaming",
      "ar": "???????"
    },
    "steps": [
      {
        "language": "en",
        "text": "- Scenario 1 App doesn't work on a preferred network"
      },
      {
        "language": "ar",
        "text": "* فضلا زودني بأسم الدوله الي انت فيها حاليا ؟"
      },
      {
        "language": "en",
        "text": "* Please provide me with the name of the country you are currently in."
      },
      {
        "language": "ar",
        "text": "* فضلا قم بالاتصال على احدى الشبكات المدعومة"
      },
      {
        "language": "en",
        "text": "* Please connect to one of the supported networks."
      },
      {
        "language": "ar",
        "text": "* فضلا ياليت تقوم بإغلاق الواي فاي و تفعل بيانات شريحه جوي على الشبكه المدعومة"
      },
      {
        "language": "en",
        "text": "* Please turn off Wi-Fi and enable Jawwy mobile data on the supported network."
      },
      {
        "language": "ar",
        "text": "* فضلا تأكد من تفعيل التجوال من خلال اعدادات جهازك :"
      },
      {
        "language": "en",
        "text": "* Please make sure that roaming is enabled in your device settings:"
      },
      {
        "language": "ar",
        "text": "* لجهاز الأيفون : الإعدادات > خلوي (Cellular) > تجوال البيانات (Data Roaming) ثم تفعيل الخيار"
      },
      {
        "language": "en",
        "text": "* For iPhone: Settings > Cellular > Data Roaming, then enable the option."
      },
      {
        "language": "ar",
        "text": "* لجهاز الأندرويد : الإعدادات > الاتصالات (Connections) > شبكات الهاتف المحمول (Mobile Networks) > تجوال البيانات (Data Roaming) ثم تفعيل الخيار"
      },
      {
        "language": "en",
        "text": "* For Android: Settings > Connections > Mobile Networks > Data Roaming, then enable the option."
      },
      {
        "language": "ar",
        "text": "* فضلا زودني بصوره شاشه من حالة الأبراج وأيضا زودني بأسم الشبكه الي شابك عليها"
      },
      {
        "language": "en",
        "text": "* Please provide me with a screenshot of the signal bars and the name of the network you are connected to."
      },
      {
        "language": "en",
        "text": "Complaint > Jawwy App >App issue while roaming"
      },
      {
        "language": "ar",
        "text": "ــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ"
      },
      {
        "language": "en",
        "text": "Scenario 2 - App doesn't work on a non-preferred network"
      },
      {
        "language": "ar",
        "text": "* فضلا زودني بأسم الدوله الي انت فيها حاليا ؟"
      },
      {
        "language": "en",
        "text": "* Please provide me with the name of the country you are currently in."
      },
      {
        "language": "ar",
        "text": "* فضلا قم بالاتصال على احدى الشبكات المدعومة"
      },
      {
        "language": "en",
        "text": "* Please connect to one of the supported networks."
      },
      {
        "language": "ar",
        "text": "* فضلا زودني بصوره شاشه من الخطأ الي يظهر لك عند محاولة الدخول الى التطبيق"
      },
      {
        "language": "en",
        "text": "* Please provide me with a screenshot of the error that appears when you try to access the app."
      },
      {
        "language": "ar",
        "text": "* فضلا ياليت تقوم بإغلاق الواي فاي و تفعل بيانات شريحه جوي على الشبكه المدعومة"
      },
      {
        "language": "en",
        "text": "* Please turn off Wi-Fi and enable Jawwy mobile data on the supported network."
      },
      {
        "language": "ar",
        "text": "* فضلا تأكد من تفعيل التجوال من خلال اعدادات جهازك :"
      },
      {
        "language": "en",
        "text": "* Please ensure that roaming is enabled in your device settings:"
      },
      {
        "language": "ar",
        "text": "* لجهاز الأيفون : الإعدادات > خلوي (Cellular) > تجوال البيانات (Data Roaming) ثم تفعيل الخيار"
      },
      {
        "language": "en",
        "text": "* For iPhone: Settings > Cellular > Data Roaming, then enable the option."
      },
      {
        "language": "ar",
        "text": "* لجهاز الأندرويد : الإعدادات > الاتصالات (Connections) > شبكات الهاتف المحمول (Mobile Networks) > تجوال البيانات (Data Roaming) ثم تفعيل الخيار"
      },
      {
        "language": "en",
        "text": "* For Android: Settings > Connections > Mobile Networks > Data Roaming, then enable the option."
      },
      {
        "language": "ar",
        "text": "* فضلا زودني بصوره شاشه من حالة الأبراج وأيضا زودني بأسم الشبكه الي شابك عليها"
      },
      {
        "language": "en",
        "text": "* Please provide me with a screenshot of the signal bars and the name of the network you are connected to."
      },
      {
        "language": "en",
        "text": "Complaint > Jawwy App >App issue while roaming"
      },
      {
        "language": "ar",
        "text": "ـــــــــــــــــــــــــــــــــــــــــــــــــ"
      },
      {
        "language": "en",
        "text": "-Scenario 3 Can't make/receive calls"
      },
      {
        "language": "ar",
        "text": "* فضلا زودني بأسم الدوله الي انت فيها حاليا ؟"
      },
      {
        "language": "en",
        "text": "* Please provide me with the name of the country you are currently in."
      },
      {
        "language": "ar",
        "text": "* فضلا قم بالاتصال على احدى الشبكات المدعومة"
      },
      {
        "language": "en",
        "text": "* Please connect to one of the supported networks."
      },
      {
        "language": "ar",
        "text": "* فضلا زودني بصوره شاشه من حالة الأبراج وأيضا زودني بأسم الشبكه الي شابك عليها"
      },
      {
        "language": "en",
        "text": "* Please provide me with a screenshot of the signal bars and the name of the network you are connected to."
      },
      {
        "language": "ar",
        "text": "* فضلا تشبك على شبكه مدعومه اخرى وتجرب هل الاشكاليه مستمره معك ام لا ؟"
      },
      {
        "language": "en",
        "text": "* Please connect to another supported network and check whether the issue persists."
      },
      {
        "language": "ar",
        "text": "* فضلًا، قم بتجربة الشريحة في جهاز آخر."
      },
      {
        "language": "en",
        "text": "* Please try the SIM card in another device."
      },
      {
        "language": "ar",
        "text": "* ولا عليك امر ياليت تزودني بثلاث عينات حديثة لأرقام لم تستطع الاتصال بها (الرقم، التاريخ، الوقت)"
      },
      {
        "language": "en",
        "text": "* Please provide me with three recent samples of numbers you were unable to call (number, date, and time)."
      },
      {
        "language": "ar",
        "text": "* لو تكرمت، أحتاج ثلاثة عينات حديثة لأرقام حاولت الاتصال بك (الرقم، التاريخ، الوقت)"
      },
      {
        "language": "en",
        "text": "* If you don’t mind, I need three recent samples of numbers that tried to call you (number, date, and time)."
      },
      {
        "language": "en",
        "text": "Complaint > Roaming > Incoming Call Issues > Can not receive calls roaming"
      },
      {
        "language": "en",
        "text": "Complaint > Network > Voice: Outgoing call issues > Calls issue while roaming"
      },
      {
        "language": "ar",
        "text": "ـــــــــــــــــــــــــــــــــــــــــ"
      },
      {
        "language": "en",
        "text": "Scenario 4 - Can't use data"
      },
      {
        "language": "ar",
        "text": "* فضلا زودني بأسم الدوله الي انت فيها حاليا ؟"
      },
      {
        "language": "en",
        "text": "* Please provide me with the name of the country you are currently in."
      },
      {
        "language": "ar",
        "text": "* فضلا قم بالاتصال على احدى الشبكات المدعومة"
      },
      {
        "language": "en",
        "text": "* Please connect to one of the supported networks."
      },
      {
        "language": "ar",
        "text": "* فضلا تأكد من تفعيل التجوال من خلال اعدادات جهازك :"
      },
      {
        "language": "en",
        "text": "* Please ensure that roaming is enabled in your device settings:"
      },
      {
        "language": "ar",
        "text": "* لجهاز الأيفون : الإعدادات > خلوي (Cellular) > تجوال البيانات (Data Roaming) ثم تفعيل الخيار"
      },
      {
        "language": "en",
        "text": "* For iPhone: Settings > Cellular > Data Roaming, then enable the option."
      },
      {
        "language": "ar",
        "text": "* لجهاز الأندرويد : الإعدادات > الاتصالات (Connections) > شبكات الهاتف المحمول (Mobile Networks) > تجوال البيانات (Data Roaming) ثم تفعيل الخيار"
      },
      {
        "language": "en",
        "text": "* For Android: Settings > Connections > Mobile Networks > Data Roaming, then enable the option."
      },
      {
        "language": "ar",
        "text": "* فضلا تشبك على شبكه مدعومه اخرى وتجرب هل الاشكاليه مستمره معك ام لا ؟"
      },
      {
        "language": "en",
        "text": "* Please connect to another supported network and check whether the issue persists."
      },
      {
        "language": "ar",
        "text": "* في حال كان العميل لديه رصيد استخدام كافي : فضلا ياليت تشبك على اي شبكه غير مدعومه"
      },
      {
        "language": "en",
        "text": "* If you have sufficient usage balance, please try connecting to any unsupported network."
      },
      {
        "language": "ar",
        "text": "* فضلًا، قم بتجربة الشريحة في جهاز آخر."
      },
      {
        "language": "en",
        "text": "* Please try the SIM card in another device."
      },
      {
        "language": "ar",
        "text": "* فضلا زودني بصوره شاشه من حالة الأبراج وأيضا زودني بأسم الشبكه الي شابك عليها"
      },
      {
        "language": "en",
        "text": "* Please provide me with a screenshot of the signal bars along with the name of the network you are connected to."
      },
      {
        "language": "en",
        "text": "Complaint > Roaming > Data: Browsing issue > Data issue while roaming"
      },
      {
        "language": "ar",
        "text": "ـــــــــــــــــــــــــــــــــــــــ"
      },
      {
        "language": "en",
        "text": "Scenario 5 - Can't send SMS"
      },
      {
        "language": "ar",
        "text": "فضلا زودني باسم الدولة التي أنت فيها حاليًا؟"
      },
      {
        "language": "en",
        "text": "Please provide me with the name of the country you are currently in."
      },
      {
        "language": "ar",
        "text": "فضلًا، هل هذه هي المرة الأولى التي تواجه فيها هذه المشكلة أم أنها تكررت سابقًا؟"
      },
      {
        "language": "en",
        "text": "Please let me know if this is the first time you face this issue or if it has happened before."
      },
      {
        "language": "ar",
        "text": "فضلًا، هل تواجه الإشكالية مع جميع الأرقام أم رقم محدد؟ وهل المشكلة مع جميع المشغّلين أم مشغّل واحد فقط؟"
      },
      {
        "language": "en",
        "text": "Please confirm whether the issue occurs with all numbers or a specific number, and whether it happens with all operators or just one."
      },
      {
        "language": "ar",
        "text": "فضلًا، تأكد لي هل توصلك أي رسالة من جوي؟"
      },
      {
        "language": "en",
        "text": "Please confirm if you are receiving any messages from Jawwy."
      },
      {
        "language": "ar",
        "text": "في حال كان جهاز العميل أندرويد: فضلا، هل يمكنك التحقق من إعدادات الرسائل والتأكد من أن رقم مركز الرسائل هو ‎+966505031999‎؟"
      },
      {
        "language": "en",
        "text": "If your device is Android, please check the messaging settings and make sure the message center number is +966505031999."
      },
      {
        "language": "ar",
        "text": "فضلًا، زودني بصورة شاشة للخطأ الذي يظهر لك عند محاولة إرسال رسالة نصية."
      },
      {
        "language": "en",
        "text": "Please provide me with a screenshot of the error that appears when you try to send an SMS."
      },
      {
        "language": "ar",
        "text": "فضلًا، تأكّد من إدخال رمز الدولة بشكل صحيح، حتى لو كان الرقم سعوديًا."
      },
      {
        "language": "en",
        "text": "Please make sure you are entering the correct country code, even if the number is Saudi."
      },
      {
        "language": "ar",
        "text": "فقط لو كان العميل لديه رصيد استخدام كافٍ أو إضافة تجوال: هل بإمكانك إجراء المكالمات واستخدام الإنترنت؟"
      },
      {
        "language": "en",
        "text": "Only if you have sufficient usage balance or roaming add-on: can you make calls and use the internet?"
      },
      {
        "language": "ar",
        "text": "فضلًا، قم بتفعيل وضع الطيران ثم إيقافه للتأكد."
      },
      {
        "language": "en",
        "text": "Please enable airplane mode and then turn it off again to check."
      },
      {
        "language": "ar",
        "text": "فضلًا، قم بتجربة الشريحة في جهاز آخر."
      },
      {
        "language": "en",
        "text": "Please try the SIM card in another device."
      },
      {
        "language": "ar",
        "text": "فضلًا، زودنا بثلاث عينات حديثة لرسائل قمت بإرسالها ولم تنجح (التاريخ، الوقت، الرقم الذي حاولت إرسال الرسالة له)."
      },
      {
        "language": "en",
        "text": "Please provide three recent samples of messages you attempted to send that failed (date, time, and the number you tried to send to)."
      },
      {
        "language": "en",
        "text": "Complaint >Network > SMS: SMS issues > Cannot send SMS-Addon/PayGo"
      },
      {
        "language": "ar",
        "text": "ــــــــــــــــــــ"
      },
      {
        "language": "en",
        "text": "Scenario 6 - Can't receive SMS"
      },
      {
        "language": "ar",
        "text": "فضلًا، هل هذه هي المرة الأولى التي تواجه فيها هذه المشكلة أم أنها تكررت سابقًا؟"
      },
      {
        "language": "en",
        "text": "Please let me know if this is the first time you are facing this issue or if it has occurred before."
      },
      {
        "language": "ar",
        "text": "فضلًا، هل تواجه الإشكالية مع جميع الأرقام أم رقم محدد؟"
      },
      {
        "language": "en",
        "text": "Are you experiencing the issue with all numbers or just a specific number?"
      },
      {
        "language": "ar",
        "text": "في حال كانت من البنك: فضلا ياليت تتأكد من تحديث بياناتك لدى البنك"
      },
      {
        "language": "en",
        "text": "If this is from the bank: please make sure your information is updated with the bank."
      },
      {
        "language": "ar",
        "text": "فضلًا، تأكد لي هل توصلك أي رسالة من جوي؟"
      },
      {
        "language": "en",
        "text": "Please confirm whether you are receiving any messages from Jawwy."
      },
      {
        "language": "ar",
        "text": "في حال كان جهاز العميل أندرويد: فضلا، هل يمكنك التحقق من إعدادات الرسائل والتأكد من أن رقم مركز الرسائل هو +966505031999؟"
      },
      {
        "language": "en",
        "text": "If your device is Android: please check the message settings and ensure the message center number is +966505031999."
      },
      {
        "language": "ar",
        "text": "ياليت تتأكد من الشخص الذي يحاول أن يرسل لك رسالة أن يستخدم رمز المملكة بشكل صحيح قبل الإرسال: +966"
      },
      {
        "language": "en",
        "text": "Please make sure the person trying to send you a message uses the correct Saudi country code before sending: +966"
      },
      {
        "language": "ar",
        "text": "فقط لو كان العميل لديه رصيد استخدام كافي أو إضافة تجوال: هل بإمكانك إجراء المكالمات واستخدام الإنترنت؟"
      },
      {
        "language": "en",
        "text": "Only if you have sufficient usage balance or a roaming add-on: can you make calls and use the internet?"
      },
      {
        "language": "ar",
        "text": "فضلًا، قم بتفعيل وضع الطيران ثم إيقافه للتأكد."
      },
      {
        "language": "en",
        "text": "Please enable Airplane Mode and then turn it off to check."
      },
      {
        "language": "ar",
        "text": "فضلًا، قم بتجربة الشريحة في جهاز آخر."
      },
      {
        "language": "en",
        "text": "Please try the SIM card in another device."
      },
      {
        "language": "ar",
        "text": "فضلًا، زودنا بثلاث عينات حديثة لرسائل لم تصلك (التاريخ، الوقت، الرقم المرسل)"
      },
      {
        "language": "en",
        "text": "Please provide three recent samples of messages you did not receive (date, time, and sender number)."
      },
      {
        "language": "en",
        "text": "Complaint > Network > SMS: SMS issues > Cannot receive SMS"
      },
      {
        "language": "ar",
        "text": "ــــــــــــــــــــــــــــــ"
      }
    ]
  },
  {
    "id": "incoming-calls",
    "title": {
      "en": "Can't Receive Calls",
      "ar": "???? ??????? ?????????"
    },
    "steps": [
      {
        "language": "ar",
        "text": "فضلا تأكد من انك لم تقم بتفعيل خدمة تحويل المكالمات من خلال الخطوات التالية :"
      },
      {
        "language": "en",
        "text": "Please make sure that call forwarding has not been activated using the following steps:"
      },
      {
        "language": "ar",
        "text": "فضلا تأكد لي هل انت داخل السعودية ام خارج السعودية؟"
      },
      {
        "language": "en",
        "text": "Please confirm whether you are inside Saudi Arabia or outside."
      },
      {
        "language": "ar",
        "text": "فقط في حال كان العميل لديه بيانات و دقائق : فضلا تأكد لي هل تواجهك اي اشكالية بالانترنت و إجراء الاتصال ؟"
      },
      {
        "language": "en",
        "text": "Only if the customer has data and minutes: please confirm whether you are experiencing any issues with internet or making calls."
      },
      {
        "language": "ar",
        "text": "* هل تواجه الاشكالية في مكان محدد ام في كل مكان ؟"
      },
      {
        "language": "en",
        "text": "* Is the issue occurring in a specific location or everywhere?"
      },
      {
        "language": "ar",
        "text": "فضلًا، هل تواجه الإشكالية مع جميع الأرقام أم رقم محدد؟ وهل المشكلة مع جميع المشغّلين أم مشغّل واحد فقط؟"
      },
      {
        "language": "en",
        "text": "Please confirm whether the issue occurs with all numbers or a specific number, and whether it happens with all operators or just one."
      },
      {
        "language": "ar",
        "text": "فضلًا تزودني بالخطأ الي يظهر للمتصل وقت محاولة الاتصال بك"
      },
      {
        "language": "en",
        "text": "Please provide me with the error that appears to the caller when they try to reach you."
      },
      {
        "language": "ar",
        "text": "فضلًا تجرب الشريحه في جهاز اخر"
      },
      {
        "language": "en",
        "text": "Please try the SIM card in another device."
      },
      {
        "language": "ar",
        "text": "*ياليت تضبط إعدادات أسماء نقاط الوصول (APN) في جوالك كالتالي:وزودنا بصورة شاشة من الاعدادات بعد ضبطها"
      },
      {
        "language": "ar",
        "text": "لاجهزة الايفون:"
      },
      {
        "language": "ar",
        "text": "الإعدادات⚙️ > خلوي > البيانات الخلوية > شبكة البيانات الخلوية > أكتب Jawwy في خانة اسم نقطة الوصول الـ (APN)."
      },
      {
        "language": "ar",
        "text": "لاجهزة الاندرويد:"
      },
      {
        "language": "ar",
        "text": "الإعدادات⚙️ > الاتصالات > شبكات الهواتف المحمولة > أسماء نقاط الوصول > اضغط “JAWALNet” > إضغط APN و أكتب Jawwy > موافق."
      },
      {
        "language": "en",
        "text": "*Please change your device's APN settings by following these steps and provide us with screenshot of the setting :"
      },
      {
        "language": "en",
        "text": "for ios:"
      },
      {
        "language": "en",
        "text": "Settings⚙️ > Cellular > Cellular Data Options > Cellular Data Network > Type Jawwy in the APN field."
      },
      {
        "language": "en",
        "text": "for android"
      },
      {
        "language": "en",
        "text": "Settings⚙️ > Connections > Mobile Networks > Access Point Names > Tap \"\"JAWALNet\"\" > Tap APN and then type Jawwy > OK."
      },
      {
        "language": "ar",
        "text": "* لو تكرمت، أحتاج ثلاثة عينات حديثة لأرقام حاولت الاتصال بك (الرقم، التاريخ، الوقت ، المشغل )"
      },
      {
        "language": "en",
        "text": "* If you don’t mind, I need three recent samples of numbers that tried to call you (number, date, time, operator)."
      },
      {
        "language": "en",
        "text": "complaint > network > voice"
      }
    ]
  },
  {
    "id": "esim-qr",
    "title": {
      "en": "eSIM QR Code Issue",
      "ar": "????? ??? QR ??????? ???????????"
    },
    "steps": [
      {
        "language": "en",
        "text": "Esim Qr code not working"
      },
      {
        "language": "ar",
        "text": "فضلا تأكد لي انك مفعل الواي فاي الله يعافيك وقت مسح الباركود"
      },
      {
        "language": "en",
        "text": "Please make sure that Wi-Fi is enabled when scanning the barcode."
      },
      {
        "language": "ar",
        "text": "فضلا تأكد لي انك مو مفعل الVPN وقت مسح الباركود"
      },
      {
        "language": "en",
        "text": "Please make sure that VPN is not enabled when scanning the barcode."
      },
      {
        "language": "ar",
        "text": "فضلا قم بإعادة تشغيل الجهاز و التجربة مرة اخرى"
      },
      {
        "language": "en",
        "text": "Please restart the device and try again."
      },
      {
        "language": "ar",
        "text": "فضلا زودني بلقطة شاشة لرسالة الخطأ الي تظهر لك"
      },
      {
        "language": "en",
        "text": "Please provide me with a screenshot of the error message that appears."
      },
      {
        "language": "ar",
        "text": "فضلا تأكد لي هل قمت بمسح باركود الشريحة بنجاح على الجهاز أكثر من 3 مرات"
      },
      {
        "language": "en",
        "text": "Please confirm whether you have successfully scanned the SIM barcode on the device more than 3 times."
      },
      {
        "language": "ar",
        "text": "فضلا تزودني بنوع الجهاز الي تحاول تقوم بمسح الباركود عليه"
      },
      {
        "language": "en",
        "text": "Please provide me with the device model you are trying to scan the barcode on."
      },
      {
        "language": "en",
        "text": "Complaint > Provisioning > Number not working > Unable to activate"
      }
    ]
  },
  {
    "id": "sms",
    "title": {
      "en": "SMS Issue",
      "ar": "????? ??????? ??????"
    },
    "steps": [
      {
        "language": "en",
        "text": "Can’t Send SMS/MMS"
      },
      {
        "language": "ar",
        "text": "فضلًا، هل هذه هي المرة الأولى التي تواجه فيها هذه المشكلة أم أنها تكررت سابقًا؟"
      },
      {
        "language": "en",
        "text": "Please let me know if this is the first time you are facing this issue or if it has happened before."
      },
      {
        "language": "ar",
        "text": "فضلًا، هل تواجه الإشكالية مع جميع الأرقام أم رقم محدد؟"
      },
      {
        "language": "en",
        "text": "Are you experiencing the issue with all numbers or just a specific number?"
      },
      {
        "language": "ar",
        "text": "فضلًا، تقوم بالاتصال على 900 هل تسمع الرد الألي ؟"
      },
      {
        "language": "en",
        "text": "Please call 900 and let me know if you can hear the automated response."
      },
      {
        "language": "ar",
        "text": "فضلًا، تأكد لي هل توصلك أي رسالة من جوي؟"
      },
      {
        "language": "en",
        "text": "Please confirm whether you are receiving any messages from Jawwy."
      },
      {
        "language": "ar",
        "text": "في حال كان جهاز العميل أندرويد: فضلا، هل يمكنك التحقق من إعدادات الرسائل والتأكد من أن رقم مركز الرسائل هو ‎+966505031999‎؟"
      },
      {
        "language": "en",
        "text": "If your device is Android: please check the message settings and ensure the message center number is +966505031999."
      },
      {
        "language": "ar",
        "text": "فضلًا زودني بلقطة شاشة من الخطأ الي يظهر لك وقت ما تحاول ترسل الرسالة"
      },
      {
        "language": "en",
        "text": "Please provide me with a screenshot of the error that appears when you try to send a message."
      },
      {
        "language": "ar",
        "text": "في حال كان العميل يحاول إرسال رسالة دولية: فضلا تأكد من انك تقوم باستخدام مفتاح الدولة الصحيح"
      },
      {
        "language": "en",
        "text": "If you are trying to send an international message: please make sure you are using the correct country code."
      },
      {
        "language": "ar",
        "text": "في حال كان العميل يحاول إرسال رسالة وقت التجوال: تأكد من أنه يقوم بإدخال رمز الدولة بشكل صحيح حتى لو كان الرقم سعودياً"
      },
      {
        "language": "en",
        "text": "If you are sending a message while roaming: make sure the country code is entered correctly even if the number is Saudi."
      },
      {
        "language": "ar",
        "text": "فضلًا تأكد لي هل بإمكانك استخدام الإنترنت والاتصال؟"
      },
      {
        "language": "en",
        "text": "Please confirm whether you are able to use the internet and make calls."
      },
      {
        "language": "ar",
        "text": "فضلًا، قم بتفعيل وضع الطيران ثم إيقافه للتأكد."
      },
      {
        "language": "en",
        "text": "Please enable Airplane Mode and then turn it off again."
      },
      {
        "language": "ar",
        "text": "فضلًا، قم بتجربة الشريحة في جهاز آخر."
      },
      {
        "language": "en",
        "text": "Please try the SIM card in another device."
      },
      {
        "language": "ar",
        "text": "فضلًا، زودنا بثلاث عينات حديثة لرسائل قمت بإرسالها ولم تنجح (التاريخ، الوقت، الرقم الذي حاولت إرسال الرسالة له)."
      },
      {
        "language": "en",
        "text": "Please provide three recent samples of messages you attempted to send that failed (date, time, and the number you tried to send to)."
      },
      {
        "language": "en",
        "text": "complaint > network > SMS: SMS issue"
      },
      {
        "language": "ar",
        "text": "ــــــــــــــــــــــــــــــ"
      },
      {
        "language": "en",
        "text": "Can’t Receive SMS/MMS"
      },
      {
        "language": "ar",
        "text": "فضلًا، هل هذه هي المرة الأولى التي تواجه فيها هذه المشكلة أم أنها تكررت سابقًا؟"
      },
      {
        "language": "en",
        "text": "Please let me know if this is the first time you are facing this issue or if it has occurred before."
      },
      {
        "language": "ar",
        "text": "فضلًا، هل تواجه الإشكالية مع جميع الأرقام أم رقم محدد؟"
      },
      {
        "language": "en",
        "text": "Are you experiencing the issue with all numbers or just a specific number?"
      },
      {
        "language": "ar",
        "text": "فضلا، تقوم بالاتصال على 900 هل تسمع الرد الألي ؟"
      },
      {
        "language": "en",
        "text": "Please call 900 and let me know if you can hear the automated response."
      },
      {
        "language": "ar",
        "text": "فضلًا، تأكد لي هل توصلك أي رسالة من جوي؟"
      },
      {
        "language": "en",
        "text": "Please confirm whether you are receiving any messages from Jawwy."
      },
      {
        "language": "ar",
        "text": "في حال كان جهاز العميل أندرويد: فضلا، هل يمكنك التحقق من إعدادات الرسائل والتأكد من أن رقم مركز الرسائل هو ‎+966505031999‎؟"
      },
      {
        "language": "en",
        "text": "If your device is Android: please check the messaging settings and ensure the message center number is +966505031999."
      },
      {
        "language": "ar",
        "text": "فضلا زودني بلقطة شاشة من الخطأ الذي يظهر للشخص وقت ما يحاول يرسل لك الرسالة"
      },
      {
        "language": "en",
        "text": "Please provide me with a screenshot of the error that appears to the sender when they try to send you a message."
      },
      {
        "language": "ar",
        "text": "في حال كان العميل يريد استقبال رسالة دولية: فضلا تأكد من أن المرسل يستخدم مفتاح الدولة الصحيح"
      },
      {
        "language": "en",
        "text": "If you are trying to receive an international message: please make sure the sender is using the correct country code."
      },
      {
        "language": "ar",
        "text": "في حال كان العميل يريد استقبال رسالة وقت التجوال: تأكد من أن المرسل يدخل رمز الدولة بشكل صحيح حتى لو كان الرقم سعودياً"
      },
      {
        "language": "en",
        "text": "If you are trying to receive a message while roaming: make sure the sender enters the correct country code even if the number is Saudi."
      },
      {
        "language": "ar",
        "text": "فقط في حال العميل لديه باقة محلية أو إضافة تجوال أو رصيد استخدام: فضلا تأكد لي هل بإمكانك استخدام الإنترنت والاتصال؟"
      },
      {
        "language": "en",
        "text": "Only if the customer has a local package, roaming add-on, or usage balance: please confirm whether you can use the internet and make calls."
      },
      {
        "language": "ar",
        "text": "* من فضلك قم باعادة ضبط إعدادات الشبكة ⚙️ في جهازك حسب نوع الجوال و تجرب مرة أخرى:"
      },
      {
        "language": "ar",
        "text": "لأجهزة الآيفون: الإعدادات > عام > إعادة تعيين > إعادة تعيين إعدادات الشبكة"
      },
      {
        "language": "ar",
        "text": "لأجهزة الآيفون بتحديث الإصدار الجديد: الإعدادات > عام > نقل أو إعادة تعيين iPhone > إعادة التعيين الإدارة العامة > إعادة الضبط > إعادة ضبط الشبكة"
      },
      {
        "language": "en",
        "text": "* Please try to reset your device's network settings ⚙️ and try again:"
      },
      {
        "language": "en",
        "text": "For iOS devices: Settings > General > Reset > Reset Network Settings"
      },
      {
        "language": "en",
        "text": "For iOS devices (New OS version): Settings > General > Transfer or Reset iPhone > Reset > Reset Network Settings"
      },
      {
        "language": "en",
        "text": "For Android devices: Settings > General Management > Reset > Reset network settings."
      },
      {
        "language": "ar",
        "text": "فضلًا، قم بتفعيل وضع الطيران ثم إيقافه للتأكد."
      },
      {
        "language": "en",
        "text": "Please enable Airplane Mode and then turn it off again."
      },
      {
        "language": "ar",
        "text": "فضلًا، قم بتجربة الشريحة في جهاز آخر."
      },
      {
        "language": "en",
        "text": "Please try the SIM card in another device."
      },
      {
        "language": "ar",
        "text": "فضلًا، زودنا بثلاث عينات حديثة لرسائل لم تصلك (التاريخ، الوقت، الرقم المرسل)"
      },
      {
        "language": "en",
        "text": "Please provide three recent samples of messages you did not receive (date, time, and sender number)."
      },
      {
        "language": "en",
        "text": "complaint > network> SMS: SMS issue > can not receive SMS"
      }
    ]
  },
  {
    "id": "vas",
    "title": {
      "en": "VAS",
      "ar": "??????? ??? ?????? ???????"
    },
    "steps": [
      {
        "language": "en",
        "text": "Voicemail doesn't work OR I can't listen to my voice messages."
      },
      {
        "language": "ar",
        "text": "* فضلاً وضح لي هل كانت الخدمة تعمل بشكل جيد في السابق"
      },
      {
        "language": "en",
        "text": "* Please clarify whether the service was working properly before."
      },
      {
        "language": "ar",
        "text": "* ياليت تتأكد من انك تستخدم الكود الصحيح لتفعيل الخدمة"
      },
      {
        "language": "en",
        "text": "* Please make sure you are using the correct code to activate the service."
      },
      {
        "language": "ar",
        "text": "* هل تستقبل رسائل التنبيهات النصية الخاصة بالبريد الصوتي؟"
      },
      {
        "language": "en",
        "text": "* Are you receiving voicemail notification SMS messages?"
      },
      {
        "language": "ar",
        "text": "* فضلاً ياليت تقوم بالغاء الخدمة واعادة تفعيلها وزودنا بصورة شاشة من الخطأ الظاهر لك"
      },
      {
        "language": "en",
        "text": "* Please cancel the service and reactivate it, then provide a screenshot of any error that appears."
      },
      {
        "language": "ar",
        "text": "* ياليت تتبع الخطوات التالية حسب نوع جهازك ومن ثم حاول مجدداً"
      },
      {
        "language": "en",
        "text": "* Please follow the steps below based on your device type, then try again."
      },
      {
        "language": "ar",
        "text": "أجهزة ابل: الإعدادات value add services > voice mail value add services > mawjood Extra > service not working with jawwy"
      },
      {
        "language": "ar",
        "text": "ــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ"
      },
      {
        "language": "en",
        "text": "Call Me"
      },
      {
        "language": "ar",
        "text": "* فضلاً وضح لي هل كانت الخدمة تعمل بشكل جيد في السابق مع العلم ان الحد اليومي هو 10 رسائل"
      },
      {
        "language": "en",
        "text": "Kindly clarify whether the service was working properly in the past the daily limit of 10 SMS per day.."
      },
      {
        "language": "ar",
        "text": "* ياليت تتأكد من انك تستخدم الكود الصحيح لتفعيل الخدمة"
      },
      {
        "language": "en",
        "text": "Please make sure you are using the correct code to activate the service."
      },
      {
        "language": "ar",
        "text": "* فضلاً زودني بصورة من الخطأ الظاهر لك عند تفعيل الخدمة في حال ظهور خطأ"
      },
      {
        "language": "en",
        "text": "Kindly provide a screenshot of the error displayed when activating the service, if any."
      },
      {
        "language": "ar",
        "text": "* ياليت تتبع الخطوات التالية حسب نوع جهازك ومن ثم حاول مجدداً"
      },
      {
        "language": "ar",
        "text": "أجهزة ابل: الإعدادات value add services > mawjood Extra > service not working with jawwy"
      },
      {
        "language": "ar",
        "text": "ــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ"
      },
      {
        "language": "en",
        "text": "Mawjood Issue"
      },
      {
        "language": "ar",
        "text": "* ياليت تتأكد من انك تستخدم الكود الصحيح لتفعيل الخدمة وتأكد لي هل تتواجد داخل المملكة العربية السعودية"
      },
      {
        "language": "en",
        "text": "Please make sure you are using the correct code to activate the service , are you inside or out side the kingdome."
      },
      {
        "language": "ar",
        "text": "* فضلاً ياليت تقوم بالغاء الخدمة واعادة تفعيلها"
      },
      {
        "language": "en",
        "text": "* Please cancel the service and reactivate it."
      },
      {
        "language": "ar",
        "text": "* ياليت تتبع الخطوات التالية حسب نوع جهازك ومن ثم حاول مجدداً"
      },
      {
        "language": "ar",
        "text": "أجهزة ابل: الإعدادات value add services > vas short codes >cannot enable / disable Mawjood"
      }
    ]
  },
  {
    "id": "international-calls",
    "title": {
      "en": "Can't Make International Calls",
      "ar": "???? ????? ??????? ?????"
    },
    "steps": [
      {
        "language": "ar",
        "text": "نتحقق من حالة الرقم في النظام + إذا كان عليه بار في الشوقر أو لا"
      },
      {
        "language": "en",
        "text": "Check ItsOn for number status and SugarCRM if the number is barred."
      },
      {
        "language": "ar",
        "text": "تأكد من أن العميل عنده رصيد (أو رصيد استخدام إذا كان جوّي 1 ) أو عنده باقة للدقائق الدولية ، إذا ما عنده باقة دقايق دولية ننصحه بإعادة شحن الرصيد أو رصيد الاستخدام"
      },
      {
        "language": "en",
        "text": "Check available PayGo balance OR call rates OR International Minutes Plan; if the balance is not enough – advise to buy."
      },
      {
        "language": "ar",
        "text": "شيّك على الشوقر إذا مرفوع له كيس لنفس المشكلة خلال الـ 24 ساعة الماضية"
      },
      {
        "language": "en",
        "text": "Check SugarCRM if there were any related or escalated cases, and confirm it is within 24 hrs."
      },
      {
        "language": "ar",
        "text": "فضلا تزودني بالخطأ اللي يظهر لك أثناء إجراء المكالمة الدولية"
      },
      {
        "language": "en",
        "text": "Check the error message."
      },
      {
        "language": "ar",
        "text": "هل أول مرة تصير معك هذي المشكلة ؟"
      },
      {
        "language": "en",
        "text": "Check if it is the first time or happened before."
      },
      {
        "language": "ar",
        "text": "ممكن تأكد لي إذا المشكلة تواجهك عند الإتصال على رقم معيّن ؟ أو جميع الأرقام ؟"
      },
      {
        "language": "en",
        "text": "Check if it is with all numbers or a specific number."
      },
      {
        "language": "ar",
        "text": "فضلا تأكد من إدخال مفتاح الإتصال الدولي بشكل صحيح ."
      },
      {
        "language": "en",
        "text": "Confirm the country code used."
      },
      {
        "language": "ar",
        "text": "( إذا كان في جوال العميل شريحتين ) من فضلك تأكد من إعدادات جوالك أن إجراء المكالمات يكون من خلال شريحة جوّي"
      },
      {
        "language": "en",
        "text": "Make sure if using a Dual SIM device, to check the device settings to use Jawwy SIM for making calls."
      },
      {
        "language": "ar",
        "text": "(إذا شريحة عادية ، لا تسأل العميل عن نوع الشريحة) فضلا تقوم بتجربة الشريحة في جوّال آخر"
      },
      {
        "language": "en",
        "text": "Try another device."
      },
      {
        "language": "ar",
        "text": "ولا يهمّك يا غالي برفع طلب للفريق المختص بخصوص الإشكالية اللي تواجهك ، زودني برقم للتواصل معك لو تكرمت"
      },
      {
        "language": "en",
        "text": "I will submit a request to the concerned team regarding the issue you are facing. Please provide me with a contact number."
      },
      {
        "language": "ar",
        "text": "إجمع المتطلبات وارفع الكيس لـ L2"
      },
      {
        "language": "en",
        "text": "Capture all info and contact number – Escalate."
      }
    ]
  },
  {
    "id": "app-settings",
    "title": {
      "en": "App Settings",
      "ar": "??????? ???????"
    },
    "steps": [
      {
        "language": "ar",
        "text": "هل هذه أول مرة تواجه فيها المشكلة أم تكررت معك مسبقًا؟"
      },
      {
        "language": "en",
        "text": "Is this the first time you are facing this issue, or has it happened before?"
      },
      {
        "language": "ar",
        "text": "فضلاً وضّح لي الخدمة المطلوبة من خلال التطبيق: هل ترغب في الشحن أو شراء باقة؟"
      },
      {
        "language": "en",
        "text": "Please clarify which service you need through the app: do you want to recharge or purchase a package?"
      },
      {
        "language": "ar",
        "text": "فضلاً زوّدني بلقطة شاشة للخطأ الظاهر لديك."
      },
      {
        "language": "en",
        "text": "Please provide a screenshot of the error appearing on your device."
      },
      {
        "language": "ar",
        "text": "فضلاً زوّدني بلقطة شاشة لحالة الشبكة (الأبراج) في جهازك."
      },
      {
        "language": "en",
        "text": "Please provide a screenshot of your device’s signal/network status."
      },
      {
        "language": "ar",
        "text": "فضلاً زوّدني بنوع جهازك."
      },
      {
        "language": "en",
        "text": "Please provide your device type."
      },
      {
        "language": "ar",
        "text": "في حال كان جهاز العميل بنظام أندرويد:"
      },
      {
        "language": "en",
        "text": "If the customer’s device is Android:"
      },
      {
        "language": "ar",
        "text": "فضلاً اتّبع الخطوات التالية لتغيير المتصفح الافتراضي:"
      },
      {
        "language": "ar",
        "text": "الإعدادات > إدارة التطبيقات > التطبيقات الافتراضية > المتصفح > اختر متصفحًا آخر"
      },
      {
        "language": "en",
        "text": "Please follow the steps below to change the default browser:"
      },
      {
        "language": "en",
        "text": "Settings > App Management > Default Apps > Browser > Choose another browser"
      },
      {
        "language": "ar",
        "text": "في حال كان لدى العميل شريحتان في الجهاز:"
      },
      {
        "language": "en",
        "text": "If the customer has two SIM cards in the device:"
      },
      {
        "language": "ar",
        "text": "فضلاً تأكّد أن شريحة جوي في المنفذ الأول، وأن بيانات جوي مفعّلة."
      },
      {
        "language": "en",
        "text": "Please ensure that the Jawwy SIM is in slot 1 and that Jawwy data is enabled."
      },
      {
        "language": "ar",
        "text": "فضلاً تأكّد هل البيانات تعمل لديك في التطبيقات والمواقع الأخرى؟"
      },
      {
        "language": "en",
        "text": "Please confirm if your data works on other apps and websites."
      },
      {
        "language": "ar",
        "text": "فضلاً تأكّد أنك محدّث جهازك لآخر إصدار، وزوّدنا بصورة للشاشة إن أمكن."
      },
      {
        "language": "en",
        "text": "Please ensure your device is updated to the latest version, and provide a screenshot if possible."
      },
      {
        "language": "ar",
        "text": "فضلاً قم بحذف تطبيق جوي وإعادة تحميله مرة أخرى، وأخبرنا هل ما زالت المشكلة مستمرة."
      },
      {
        "language": "en",
        "text": "Please delete the Jawwy app and reinstall it, then let us know if the issue persists."
      },
      {
        "language": "ar",
        "text": "في حال كنت تستخدم بيانات جوي: فضلاً تأكّد هل بإمكانك استخدام البيانات بشكل طبيعي؟"
      },
      {
        "language": "en",
        "text": "If you are using Jawwy data: please confirm whether you can use data normally."
      },
      {
        "language": "ar",
        "text": "فضلاً أخبرنا منذ متى بدأت المشكلة بالظهور."
      },
      {
        "language": "en",
        "text": "Please tell us when the issue first started appearing."
      },
      {
        "language": "ar",
        "text": "وفضلاً جرّب الشريحة في جهاز آخر وأخبرنا بالنتيجة."
      },
      {
        "language": "en",
        "text": "And please try the SIM card in another device and inform us of the result."
      }
    ]
  },
  {
    "id": "unstable-connection",
    "title": {
      "en": "Unstable Connection",
      "ar": "????? ??? ?????"
    },
    "steps": [
      {
        "language": "en",
        "text": "Unstable connection -Data stops-"
      },
      {
        "language": "ar",
        "text": "*من فضلك قم باعادة ضبط إعدادات الشبكة ⚙️ في جهازك حسب نوع الجوال و تجرب مرة أخرى:"
      },
      {
        "language": "ar",
        "text": "لأجهزة الآيفون: الإعدادات > عام > إعادة تعيين > إعادة تعيين إعدادات الشبكة"
      },
      {
        "language": "ar",
        "text": "لأجهزة الآيفون بتحديث الإصدار الجديد: الإعدادات > عام > نقل أو إعادة تعيين iPhone > إعادة التعيين الإدارة العامة > إعادة الضبط > إعادة ضبط الشبكة"
      },
      {
        "language": "en",
        "text": "*Please try to reset your device's network settings ⚙️ and try again:"
      },
      {
        "language": "en",
        "text": "For iOS devices: Settings > General > Reset > Reset Network Settings"
      },
      {
        "language": "en",
        "text": "For iOS devices (New OS version): Settings > General > Transfer or Reset iPhone > Reset > Reset Network Settings"
      },
      {
        "language": "en",
        "text": "For Android devices: Settings > General Management > Reset > Reset network settings."
      },
      {
        "language": "ar",
        "text": "*ياليت تضبط إعدادات أسماء نقاط الوصول (APN) في جوالك كالتالي:وزودنا بصورة شاشة من الاعدادات بعد ضبطها"
      },
      {
        "language": "ar",
        "text": "لاجهزة الايفون:"
      },
      {
        "language": "ar",
        "text": "الإعدادات⚙️ > خلوي > البيانات الخلوية > شبكة البيانات الخلوية > أكتب Jawwy في خانة اسم نقطة الوصول الـ (APN)."
      },
      {
        "language": "ar",
        "text": "لاجهزة الاندرويد:"
      },
      {
        "language": "ar",
        "text": "الإعدادات⚙️ > الاتصالات > شبكات الهواتف المحمولة > أسماء نقاط الوصول > اضغط “JAWALNet” > إضغط APN و أكتب Jawwy > موافق."
      },
      {
        "language": "en",
        "text": "*Please change your device's APN settings by following these steps and provide us with screenshot of the setting :"
      },
      {
        "language": "en",
        "text": "for ios:"
      },
      {
        "language": "en",
        "text": "Settings⚙️ > Cellular > Cellular Data Options > Cellular Data Network > Type Jawwy in the APN field."
      },
      {
        "language": "en",
        "text": "for android"
      },
      {
        "language": "en",
        "text": "Settings⚙️ > Connections > Mobile Networks > Access Point Names > Tap \"\"JAWALNet\"\" > Tap APN and then type Jawwy > OK."
      },
      {
        "language": "ar",
        "text": "* ياليت تقوم بتفعيل وضع الطيران ومن ثم ايقافه"
      },
      {
        "language": "en",
        "text": "Please enable Airplane Mode and then disable it."
      },
      {
        "language": "ar",
        "text": "* من فضلك قم بتجربة الشريحة في جهاز اخر"
      },
      {
        "language": "en",
        "text": "Please try the SIM card in another device."
      },
      {
        "language": "ar",
        "text": "* في حال كانت الاشكالية تؤثر ايضاً على الاتصالات ياليت تزودني بثلاث عينات لمكالمات فاشلة (الوقت والتاريخ ورقم الجوال)"
      },
      {
        "language": "en",
        "text": "If the issue also affects calls, please provide three samples of failed calls (time, date, and phone number)."
      },
      {
        "language": "ar",
        "text": "* هل تتكرر الاشكالية في اوقات معينة مثل (في الصباح او وقت الظهيرة)"
      },
      {
        "language": "en",
        "text": "Does the issue occur at specific times, such as in the morning or around noon?"
      },
      {
        "language": "ar",
        "text": "ــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ"
      },
      {
        "language": "en",
        "text": "Unstable connection -Data Slows-"
      },
      {
        "language": "ar",
        "text": "*من فضلك قم باعادة ضبط إعدادات الشبكة ⚙️ في جهازك حسب نوع الجوال و تجرب مرة أخرى:"
      },
      {
        "language": "ar",
        "text": "لأجهزة الآيفون: الإعدادات > عام > إعادة تعيين > إعادة تعيين إعدادات الشبكة"
      },
      {
        "language": "ar",
        "text": "لأجهزة الآيفون بتحديث الإصدار الجديد: الإعدادات > عام > نقل أو إعادة تعيين iPhone > إعادة التعيين الإدارة العامة > إعادة الضبط > إعادة ضبط الشبكة"
      },
      {
        "language": "en",
        "text": "*Please try to reset your device's network settings ⚙️ and try again:"
      },
      {
        "language": "en",
        "text": "For iOS devices: Settings > General > Reset > Reset Network Settings"
      },
      {
        "language": "en",
        "text": "For iOS devices (New OS version): Settings > General > Transfer or Reset iPhone > Reset > Reset Network Settings"
      },
      {
        "language": "en",
        "text": "For Android devices: Settings > General Management > Reset > Reset network settings."
      },
      {
        "language": "ar",
        "text": "*ياليت تضبط إعدادات أسماء نقاط الوصول (APN) في جوالك كالتالي:وزودنا بصورة شاشة من الاعدادات بعد ضبطها"
      },
      {
        "language": "ar",
        "text": "لاجهزة الايفون:"
      },
      {
        "language": "ar",
        "text": "الإعدادات⚙️ > خلوي > البيانات الخلوية > شبكة البيانات الخلوية > أكتب Jawwy في خانة اسم نقطة الوصول الـ (APN)."
      },
      {
        "language": "ar",
        "text": "لاجهزة الاندرويد:"
      },
      {
        "language": "ar",
        "text": "الإعدادات⚙️ > الاتصالات > شبكات الهواتف المحمولة > أسماء نقاط الوصول > اضغط “JAWALNet” > إضغط APN و أكتب Jawwy > موافق."
      },
      {
        "language": "en",
        "text": "*Please change your device's APN settings by following these steps and provide us with screenshot of the setting :"
      },
      {
        "language": "en",
        "text": "for ios:"
      },
      {
        "language": "en",
        "text": "Settings⚙️ > Cellular > Cellular Data Options > Cellular Data Network > Type Jawwy in the APN field."
      },
      {
        "language": "en",
        "text": "for android"
      },
      {
        "language": "en",
        "text": "Settings⚙️ > Connections > Mobile Networks > Access Point Names > Tap \"\"JAWALNet\"\" > Tap APN and then type Jawwy > OK."
      },
      {
        "language": "ar",
        "text": "* ياليت تقوم بتفعيل وضع الطيران ومن ثم ايقافه"
      },
      {
        "language": "en",
        "text": "Please enable Airplane Mode and then disable it."
      },
      {
        "language": "ar",
        "text": "* من فضلك قم بتجربة الشريحة في جهاز اخر"
      },
      {
        "language": "en",
        "text": "Please try the SIM card in another device."
      },
      {
        "language": "ar",
        "text": "* في حال كانت الاشكالية تؤثر ايضاً على الاتصالات ياليت تزودني بثلاث عينات لمكالمات فاشلة (الوقت والتاريخ ورقم الجوال)"
      },
      {
        "language": "en",
        "text": "If the issue also affects calls, please provide three samples of failed calls (time, date, and phone number)."
      },
      {
        "language": "ar",
        "text": "* فضلاً زودني بصورة شاشة من اختبار السرعة من خلال الموقع التالي (https://www.speedtest.net/)"
      },
      {
        "language": "en",
        "text": "Please provide a screenshot of the speed test from the following website: (https://www.speedtest.net/)"
      },
      {
        "language": "ar",
        "text": "* هل تتكرر الاشكالية في اوقات معينة مثل (في الصباح او وقت الظهيرة)"
      },
      {
        "language": "en",
        "text": "Does the issue occur at specific times, such as in the morning or around noon?"
      }
    ]
  }
];
