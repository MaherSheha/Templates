
import { Category, Template } from './types';

export const TEMPLATES: Template[] = [
  {
    id: 'g1',
    category: Category.Global,
    title: { ar: '1.1 إفتتاحية المحادثة', en: '1.2 Chat opening' },
    content: { 
      ar: 'حياك الله 🤝"اسم العميل" في جوّي من stc، كيف أقدر أساعدك؟', 
      en: 'Hi 🤝,"Customer name", welcome to Jawwy from stc, how may I assist you?' 
    },
    tags: ['opening']
  },
  {
    id: 'g2',
    category: Category.Global,
    title: { ar: '2.1 عرض المساعدة', en: '2.2 Offering Support' },
    content: { 
      ar: 'حياك الله 🤝 "اسم العميل" في جوّي من stc، تسعدني خدمتك.', 
      en: 'Hi 🤝 "Customer name", welcome to Jawwy from stc, I\'m happy to help you.' 
    },
    tags: ['support']
  },
  {
    id: 'g3',
    category: Category.Global,
    title: { ar: '3.1 التأكيد على فهم الإشكالية', en: '3.2 Acknowledgement' },
    content: { 
      ar: 'اللي فهمته منك 🙂  إنك تبي مساعدة في (أذكر المشكلة).', 
      en: 'What I understand from you 🙂 is that you would like help with (Issue explanation).' 
    },
    tags: ['acknowledgement']
  },
  {
    id: 'g4',
    category: Category.Global,
    title: { ar: '4.1 إنتظار', en: '4.2 Hold' },
    content: { 
      ar: 'ولا عليك أمر، لحظات من فضلك ⏳ لمراجعة طلبك.', 
      en: 'Kindly be patient, allow me a few moments ⏳ to check your request.' 
    },
    tags: ['hold']
  },
  {
    id: 'g5',
    category: Category.Global,
    title: { ar: '4.3 وقت أطول', en: '4.4 Extending Hold Time' },
    content: { 
      ar: 'شكراً لانتظارك، احتاج وقت إضافي للمراجعة. ✋', 
      en: 'Thank you for waiting, I need more time to check. ✋' 
    },
    tags: ['hold', 'extending']
  },
  {
    id: 'g6',
    category: Category.Global,
    title: { ar: '4.5 شكر على الإنتظار', en: '4.6 Return from Hold' },
    content: { 
      ar: 'شاكرين صبرك معنا.💛', 
      en: 'Thanks for your patience.💛' 
    },
    tags: ['thanks', 'patience']
  },
  {
    id: 'g7',
    category: Category.Global,
    title: { ar: '421 - QR Code AR', en: 'S422 - QR Code EN' },
    content: { 
      ar: 'تقدر تحصّل رمز الـ QR الخاص بشريحتك المدمجة بسهولة من خلال حسابك في الموقع 🌐 و تطبيق جوّي 2.0 📱 بنفس الخطوات:\n1- بعد تسجيل الدخول بنجاح، اضغط على اسمك في أعلى الصفحة و اختار "بياناتي" من القائمة.\n2- تحت "المعلومات الشخصية" راح تلاقي "صفحة الشريحة المدمجة" في أسفل الصفحة، أنقر "شاهد صفحتك هنا" عشان يظهر لك رمز الـ QR.',
      en: 'You can easily find your eSIM QR code through the website or Jawwy 2.0 app by following the same steps:\n1- After logging in successfully, tap your name at the top of the page and select "MY PROFILE".\n2- Under "PERSONAL INFO", you will find "E-SIM PROFILE", tap "VIEW YOUR PROFILE" to display the QR code.'
    },
    tags: ['qr', 'esim']
  },
  {
    id: 'g8',
    category: Category.Global,
    title: { ar: '5.1 توضيح الإشكالية للعميل', en: '5.2 Clarifying customer\'s issue' },
    content: { 
      ar: 'عشان أقدر أفهم الإشكالية أكثر و أساعدك بشكل أفضل، احتاج توضح لي بعض التفاصيل. 🤗', 
      en: 'In order to understand the issue more and help you better, I would like you to clarify a few details. . 🤗' 
    },
    tags: ['clarification']
  },
  {
    id: 'g9',
    category: Category.Global,
    title: { ar: '5.3 التأكيد على المساعدة', en: '5.4 Assurance' },
    content: { 
      ar: 'تأكد إني راح أسوي كل اللي أقدر عليه عشان أساعدك في حل المشكلة. 👍🏼', 
      en: 'Rest assured that I will do my best to resolve the issue. 👍🏼' 
    },
    tags: ['assurance']
  },
  {
    id: 'g10',
    category: Category.Global,
    title: { ar: '5.5 عرض مساعدة أخرى', en: '5.6 Offering Further Assistance' },
    content: { 
      ar: 'هل أقدر أساعدك بشي آخر؟😇', 
      en: 'Is there anything else I can help you with?😇' 
    },
    tags: ['further_assistance']
  },
  {
    id: 'g11',
    category: Category.Global,
    title: { ar: '6.1 إنهاء المحادثة', en: '6.2 Conversation Closing' },
    content: { 
      ar: '😊 شكراً لتواصلك معنا وتشرفنا بخدمتك، وتسعدنا مشاركتك بالتقييم🙏', 
      en: 'Thank you for contacting the Jawwy Care team today.🧡🙏\n\nPlease take a moment to fill out the following quick survey to tell us how satisfied you are with the agent who helped you today.\n\nTo get the most out of Jawwy, visit the Rewards section in the Jawwy App for our latest discounts and offers:\nhttps://app.jawwy.sa/dl/catalog/special/rewards\n\nAnd check out our FAQ page: http://bit.ly/Jawwy_FAQ_En or join our community and start interacting with other community members by visiting http://bit.ly/Jawwy_Community_En' 
    },
    tags: ['closing']
  },
  {
    id: 'g12',
    category: Category.Global,
    title: { ar: 'تحديث النظام', en: 'App Outage' },
    content: { 
      ar: '"اسم العميل" نظراً لإجراء بعض التحديثات على النظام في الوقت الحالي، نود التنبيه أنه قد يتعذر استخدام تطبيق جوّي من الساعة ١٢ صباحاً وحتى الساعة ٨ صباحاً، و نقدّر لكم تفهمكم. 😢', 
      en: 'Dear "Customer name", due to a current system maintenance, the Jawwy App might not be accessible from 12:00 AM till 08:00 AM, we appreciate your understanding. . 😢' 
    },
    tags: ['outage']
  },
  {
    id: 'g13',
    category: Category.Global,
    title: { ar: 'خطأ في التوثيق - سيناريو 1', en: 'Authentication Error - Scenario 1' },
    content: { 
      ar: 'عزيزي، نعتذر لانزعاجك، رقمك غير مرتبط بهويتك، وعشان تقدر توثقه بشكل سليم ، كرماً نحتاج منك تزوّدنا بالمتطلبات التالية:\n اذا كان اصل الرقم هو تغيير باقة من stc تحتاج كرماً انك تزور اقرب، وفي حال ان الرقم كان من مشغل آخر كرماً تزوّدنا فيه.\n1- آخر 4 ارقام من هويتك\n2- الاسم الاول والثاني\n3- العنوان كالتالي: المدينة- الحي- الشارع\n4- تأكد لنا ان الرقم غير مرتبط بأبشر\n5- إيميل مسجل في موقع جوّي\n6- رقم تواصل الله يحفظك حتى نرفع طلبك للفريق المختص', 
      en: 'Dear, Sorry for the inconvenience. Your number is not authenticated with your ID, Please provide us with the below requirements, so we can proceed with the authentication process:\nNote: If the number was migrated from stc, you need to visit the nearest branch to help you reactivate your number under your ID.\n If the number was originally from Jawwy or transferred from another operator (Along with the other operator\'s name).\n1- last 4 digits of the Iqama/National ID: ######\n2- Address: City, neighborhood, street\n3- Your first and second name\n4- Confirm that the number is not linked to the owner\'s Absher account.\n5- The registered email in Jawwy website\n6- Contact number.' 
    },
    tags: ['auth', 'error']
  },
  {
    id: 'g14',
    category: Category.Global,
    title: { ar: 'خطأ في التوثيق - سيناريو 2', en: 'Authentication Error - Scenario 2' },
    content: { 
      ar: 'عزيزي، رقمك غير مرتبط بهويتك، كرماً تحاول توثقه مرة اخرى من خلال الرابط التالي: https://dc.jawwy.sa/customer-fingerprint-update\nوفي حال واجهتك اي اشكالية، كرماً تزوّدنا بصورة من تطبيق أرقامي للأرقام المسجلة على هويتك، بالاضافة الى جنسيتك، ورقم تواصل حتى نرفع الاشكالية للفريق التقني . .', 
      en: 'Dear, Kindly authenticate your number through this link:\n\nhttps://dc.jawwy.sa/customer-fingerprint-update\n\nIf you face any issues, please provide us with a screenshot for numbers under your ID, your Nationality, and your contact number to escalate the issue to the relevant team.' 
    },
    tags: ['auth', 'error']
  },
  {
    id: 'g15',
    category: Category.Global,
    title: { ar: 'تأخر التوثيق', en: 'Authentication Backlog' },
    content: { 
      ar: 'عزيزي العميل نعتذر عن التأخير الخارج عن استطاعتنا , بخصوص اشكاليتك بتوثيق الرقم في حال الرقم موثق توثيق ناجح لا تشيل هم راح يتم اعادة التشغيل تلقائي خلال 24 ساعه و اذا واجهتك اشكالية خلال التوثيق لا هنت ياليت تزودنا صورة من رسالة الخطأ و صورة من أرقامي توضح حالة الرقم (مفعل ,موثق).\nفي حال جربت توثق سابقا و واجهت اشكالية بالتوثيق حابين نبلغك احنا اشتغلنا على الموضوع و ياليت تجرب التوثيق مره اخرى وبأذن الله التوثيق يتم معاك بنجاح .\nو ممكن تعيد التوثيق على رقمك من خلال هذا الرابط: https://dc.jawwy.sa/customer-fingerprint-update و إن شاء الله تضبط معك.', 
      en: 'Dear Valuable customer, we deeply apologize for the delay, regarding the authentication issue if you have reauthenticated your number successfully please don’t worry as it will be automatically unbarred within 24 hours, if you had any issues while authenticating the number please share a screenshot of the error message along with a photo from Argami showing the status of your number please.\nPlease note if you have tried to authenticate your number previously and failed kindly try again now and let us know .\nYou can authenticate your number through this link: https://dc.jawwy.sa/customer-fingerprint-update?lang=en and hopefully, it will work with you.' 
    },
    tags: ['backlog']
  },
  {
    id: 'g16',
    category: Category.Global,
    title: { ar: 'تحديثات جوي 2.0', en: 'Jawwy 2.0 Updates' },
    content: { 
      ar: 'عميلنا العزيز،\n\nحياك الله، ونود إفادتك بأنه تم الانتهاء من تحديث أنظمة جوي 2.0.\nإذا لازلت تواجه أي إشكالية، تقدر تتواصل معنا بأي وقت.\n\nشكرًا لتفهمك!',
      en: 'Dear Valued Customer,\n\nWe would like to inform you that the update of Jawwy 2.0 systems has been completed.\nIf you still face any issues, you can contact us at any time.\n\nThank you for your understanding!'
    },
    tags: ['backlog', 'update']
  },
  {
    id: 'g17',
    category: Category.Global,
    title: { ar: 'سبب التواصل (مشكلة/طلب/استفسار)', en: 'Reason of Contacting' },
    content: { 
      ar: 'عزيزي العميل تأكد أن انتظارك محل أهمتامنا، ونعتذر لك عن التآخير الحاصل الخارج عن أرادتنا وتأكد أننا سوف نسعى لخدمتك بالشكل المطلوب، ياليت ولا عليك أمر تبلغنا عن سبب تواصلك بالأختيار من الخيارات الموجودة ادناه:\n\nمشكلة: ياليت تزودنا بتفاصيل عن المشكلة اللي تواجهك أضافة إلى رقم جوّي اللي عليه الإشكالية.\nيوجد لديك طلب: ياليت تزودنا بتفاصيل عن هذا الطلب مرفقاً معها رقم الطلب أو رقم جوّي اللي حاب ترفع له طلب.\nأستفسار: ياليت تزودنا بالأستفسار اللي حاب تسأل عنه وأبشر مايصير خاطرك الا طيب.\n\nسوف نعود لك في أقرب وقت.',
      en: 'Dear our value customer we deeply apologize for the delay which was out of our control, Please reassure that we will do our best to help you with your request. Please tell us about the reason of contacting us.\n\nIs it for:\nIssue: Please provide us with the number and details of the issue you are facing.\nRequest: Please provide us with the number and details of your request.\nQuestion: Please let us know what kind of information you would like to know.'
    },
    tags: ['backlog', 'inquiry']
  },
  {
    id: 'g18',
    category: Category.Global,
    title: { ar: 'GP3.2- تعليق إيجابي 4/5 نجوم', en: 'GP3.1- Positive comment 4/5 stars' },
    content: { 
      ar: 'شكراً 🙏 "اسم العميل" على تقييمك لتطبيقنا و نتمنى تسعد دائماً بخدماتنا.',
      en: 'Thank you 🙏"Customer name" for rating our app, we appreciate it and wish you always enjoy our services.'
    },
    tags: ['rating', 'positive']
  },
  {
    id: 'g19',
    category: Category.Global,
    title: { ar: 'GP3.4- تعليق إيجابي 1/2 نجوم', en: 'GP3.3- Positive Comment 1/2 Stars' },
    content: { 
      ar: 'شاكرين رأيك "اسم العميل" و نأسف لتقييمك التطبيق بنجمة واحدة/ نجمتين😢، فضلاً لا تتردد في التواصل معنا في حال تواجه أي إشكالية عبر قنوات التواصل فيسبوك أو اكس أو الدردشة المباشرة: https://www.jawwy.sa/ar/content/support',
      en: 'Thank you "Customer name" for your feedback and sorry for the 1/ 2 stars rating😢, please don’t hesitate to contact us on Facebook, X , or live chat in case you face any issues: https://www.jawwy.sa/en/content/support'
    },
    tags: ['rating', 'positive', 'low']
  },
  {
    id: 'g20',
    category: Category.Global,
    title: { ar: 'GP4.2- تعليق سلبي 1/2 نجوم', en: 'GP4.1- Negative comment 1/2 stars' },
    content: { 
      ar: 'شاكرين تقييمك لنا🙏 "اسم العميل"، و نعتذر عن الإشكالية اللي صارت معك😢، يا ليت تتواصل معنا من خلال فيسبوك أو اكس أو الدردشة المباشرة من صفحة المساعدة بموقعنا، وإن شاء الله بنساعدك بأفضل طريقة ممكنة لمعالجة الإشكالية و إن شاء الله نكسب رضاك عن التطبيق من جديد: https://www.jawwy.sa/ar/content/support',
      en: 'Thank you🙏 "Customer name" for your feedback and sorry for what you faced😢, please don’t hesitate to contact us on Facebook, X, or live chat to assist you with the issue you face and gain your confidence of our app again: https://www.jawwy.sa/en/content/support'
    },
    tags: ['rating', 'negative']
  },
  {
    id: 'g21',
    category: Category.Global,
    title: { ar: 'GP4.4- تعليق سلبي 4/5 نجوم', en: 'GP4.3- Negative comment 4/5 Stars' },
    content: { 
      ar: 'شكراً لتقييمك لنا🙏 "اسم العميل"، و نعتذر عن الإشكالية اللي صارت معك😔، يا ليت تتواصل معنا من خلال فيسبوك أو اكس أو الدردشة المباشرة من صفحة المساعدة بموقعنا، وإن شاء الله بنساعدك بأفضل طريقة ممكنة: https://www.jawwy.sa/ar/content/support',
      en: 'We really appreciate your rating🙏 "Customer name" and sorry for the issue you faced😔, please contact us on Facebook, X, or live chat and we will help you in the best possible way: https://www.jawwy.sa/en/content/support'
    },
    tags: ['rating', 'negative', 'high']
  },
  {
    id: 'g22',
    category: Category.Global,
    title: { ar: 'رقم واتساب جديد', en: 'New WhatsApp Number' },
    content: { 
      ar: 'عزيزي نعتذر عن أي أزعاج لك، للمعلومية تم تغيير رقم التواصل في جوّي للواتس اب، ياليت ولا عليك أمر تكمل معنا باقي الاجراءات من خلال هذي المحادثة.',
      en: 'Dear Customer, Sorry for any inconvenience please note that Jawwy WhatsApp number changed to this number, please continue with us here.'
    },
    tags: ['whatsapp', 'contact']
  },
  {
    id: 'g23',
    category: Category.Global,
    title: { ar: 'إعادة تنشيط الرقم', en: 'Number Reactivation' },
    content: { 
      ar: 'بخصوص إمكانية إعادة تفعيل رقمك، إذا الرقم في الأصل كان تغيير باقة من stc، تحتاج فقط تزور أقرب فرع🏢 لمساعدتك في طلبك.\n\nأما إذا الرقم في الأصل كان من جوّي أو نقل من مشغل آخر، تقدر تقدم طلبك من خلالنا بعد موافقتك على الشروط التالية وتزودنا بالمتطلبات التالية:\n1- إذا الرقم تم إصداره من جوّي أو تم نقله من مشغّل آخر (مع تأكيد اسم المشغّل الآخر).\n2- راح تدفع مقابل شريحة عادية جديدة بمميزات جديدة حسب اختيارك، علمًا أن أقل قيمة شريحة هي 34.5 ريال شامل الضريبة وتقدر تطلع على مميزات و أسعار جميع الشرائح العادية من خلال هذا الرابط: https://shop.jawwy.sa/ar/\n3- لازم هذا الرقم ما يكون مربوط بحساب أبشر الخاص بك عشان تقدر تستلم رمز التوثيق الموحد لتوثيق الشريحة الجديدة بشكل ناجح.\n4- عنوانك كالتالي المدينة، الحيّ، الشارع للتأكد من إمكانية توصيل\n5- آخر 4 أرقام من الهويّة/الإقامة اللي كان مسجّل عليه رقمك.\n6- إيميل خاص بك مُسجّل على موقع جوّي.📝\n7- الاسم الاول والثاني ( المطابق للهوية)\n8- و أخيراً نحتاج رقم للتواصل معك☎️ في حال احتاج الفريق المختص التأكد من بعض المعلومات',
      en: 'Regarding the possibility of your number reactivation, if the number was originally package changed from stc, you only need to visit the nearest branch 🏢 to help you with your request.\n\nIf the number was originally from Jawwy or another operator, you need to accept the below terms and provide us with the following requirements:\n1. The number was originally from Jawwy or another operator (Along with the other operator\'s name).\n2. You will pay for a new physical SIM with new benefits, considering the minimum SIM price is 34.5 SAR including VAT, and you can check all the physical SIMs prices and benefits through this link: shop.jawwy.sa\n3- Your Absher account should NOT be linked to this same number, so you can receive the IAM code to authenticate the new SIM successfully.\n4- Your address (City, district, and street name) to check the possibility of SIM delivery.\n5- The last 4 digits of the National ID/Iqama number to which the number is registered.\n6- Your personal email account is registered on Jawwy website.📝\n7- Your first and second name ( that matches your ID )\n8- Your contact number if the relevant team wishes to confirm any information.'
    },
    tags: ['reactivation']
  },
  {
    id: 'g24',
    category: Category.Global,
    title: { ar: 'S403 - عروض خاصة 2.0', en: 'S404 - CVM Offers 2.0' },
    content: { 
      ar: 'عزيزي "اسم العميل"، تقدر تحصّل عروض مشابهة في المرات الجاية. فقط تأكد من متابعة قسم العروض الخاصة في التطبيق عشان تشوف أي عروض جديدة و حصرية من جوّي.🤑',
      en: 'Dear -Customer\'s Name-, Stay tuned and make sure to keep checking your "Special Offer" section in the app for any upcoming new attractive offers from Jawwy.🤑'
    },
    tags: ['offers', 'cvm']
  },
  {
    id: 'g25',
    category: Category.Global,
    title: { ar: 'S 425 - مكالمات دولية 2.0', en: 'S426 - International calls 2.0' },
    content: { 
      ar: 'للاتصال الدولي 🌎 تحتاج فقط تفعيل خيار رصيد الاستخدام لتتمكن من استخدام المكالمات الدولية باستخدام رصيدك، ولتفعيل هذا الخيار اتبع الخطوات التالية:\n1- أفتح تطبيق جوّي وبعدها اضغط على الرصيد بالاعلى على اليسار.\n2- وبعدها تضغط على "التحكم بالرصيد".\n3- السماح إلى رصيد الاستخدام محليا.\n\n للمعلومية احتساب المكالمات الدولية يكون بالـ 60 ثانية.\n\nتقدر تتأكد أسعار الدقائق الدولية لكل دولة من خلال هذا الرابط: https://www.jawwy.sa/ar/content/rates',
      en: 'Please visit the following link to know the international calls rates for Jawwy 2.0: https://www.jawwy.sa/en/content/international-rates-2'
    },
    tags: ['international', 'calls']
  },
  {
    id: 'g26',
    category: Category.Global,
    title: { ar: 'S 427 - التجوال 2.0', en: 'S428 - Roaming 2.0' },
    content: { 
      ar: 'كل شرائح جوّي مفعّل عليها التجوال تلقائياً🌎🛶، و عشان تقدر تتصل و تستقبل مكالمات و ترسل رسائل قصيرة، ياليت تتأكد ان عندك رصيد كافي لاجراء واستقبال المكالمات وارسال الرسائل وبعدها تفعل خيار رصيد الاستخدام وتقدر تفعل خيار رصيد الاستخدام من خلال اتباع الخطوات التاليه:\n1- أفتح تطبيق جوّي وبعدها اضغط على الرصيد بالاعلى على اليسار.\n2- وبعدها تضغط على "التحكم بالرصيد".\n3- السماح إلى رصيد الاستخدام اثناء التجوال.\n\nأما بالنسبة لاستخدام البيانات أثناء التجوال، فهو حسب الدولة اللي مسافر لها إذا فيها شبكة مدعومة أو لا، و يُفَضّل قبل سفرك مباشرةً تسوي التالي:\nللشبكات المدعومة:\n1) شراء أحد مفاتيح التجوال الخاصة فينا من خلال تطبيق جوّي > المتجر > التجوال > تحت "تجوال انترنت حول العالم"، اختر المفتاح اللي يناسبك > شراء.\n2) تفعيل "بيانات التجوال" من خلال إعدادات الجهاز نفسه.\n\nللشبكات غير المدعومة:\n1) يكون عندك رصيد كافي وتفعل خيار رصيد الاستخدام اثناء التجوال من خلال الخطوات السابقه.\n2) تفعيل "بيانات التجوال" من خلال إعدادات الجهاز نفسه.\n3) تفعيل خاصية مجانية تسمح باستهلاك البيانات من رصيد الاستخدام و احتسابها بكل 1 ميجابايت حسب أسعار كل دولة من خلال تطبيق جوّي > المتجر > التجوال > تحت "إنترنت التجوال حسب الاستهلاك" > تفعيل إنترنت التجوال – الاحتساب بالميجا > شراء.\n\nو تقدر تطلع على الدول والشبكات المدعومة و الأسعار أثناء التجوال من خلال الرابط التالي:\n https://www.jawwy.sa/ar/content/roaming\n\nو للمعلومية، تطبيق جوّي يشتغل أثناء التجوال فقط على الشبكات المدعومة، و إذا شبكة غير مدعومة لازم تشتري رصيد استخدام كافي قبل السفر عشان تقدر تستخدم التطبيق.',
      en: 'Please visit the following link to know the roaming rates and partners for Jawwy 2.0: https://www.jawwy.sa/en/content/roaming-rates-2'
    },
    tags: ['roaming']
  },
  {
    id: 'g27',
    category: Category.Global,
    title: { ar: 'S101 - ألفاظ غير لائقة تحذير أول', en: 'S102 - Abusive Customer (First Alert)' },
    content: { 
      ar: 'رجاء تأكد إن كلنا موجودين لمساعدتك، يا ليت تستخدم لغة احترافية و مقبولة عشان نقدر نخدمك بشكل أفضل🙏',
      en: 'Please understand that we are here to support you, I request that you kindly use appropriate language in order to assist you better.🙏'
    },
    tags: ['abusive', 'warning']
  },
  {
    id: 'g28',
    category: Category.Global,
    title: { ar: 'S103 - ألفاظ غير لائقة تحذير ثاني', en: 'S104 - Abusive Customer (Second Alert)' },
    content: { 
      ar: 'اللغة المستخدمة غير لائقة، إذا استمرت المحادثة بهذا الأسلوب، راح أضطر أنهي المحادثة✋',
      en: 'The language used is inappropriate, and if the same is repeated, I will have to discontinue the conversation.✋'
    },
    tags: ['abusive', 'warning', 'final']
  },
  {
    id: 'g29',
    category: Category.Global,
    title: { ar: 'S105 - إعتذار (عميل غاضب)', en: 'S106 - Empathy (Angry Customer)' },
    content: { 
      ar: 'اعتذر منك على اللى صار معك🙏، و راح أسوي أفضل ما عندي لمساعدتك.',
      en: 'I really apologize for what happened🙏, I\'ll do my best to help you.'
    },
    tags: ['empathy', 'apology']
  },
  {
    id: 'g30',
    category: Category.Global,
    title: { ar: 'S107 - إعتذار بخصوص التأخر', en: 'S108 - Empathy (Delay on queue)' },
    content: { 
      ar: 'نعتذر منك على الإطالة 🙏 في الرد و مقدرين صبرك معنا.💛',
      en: 'We apologize for not responding to you sooner🙏 and we really appreciate your patience.💛'
    },
    tags: ['empathy', 'delay']
  },
  {
    id: 'g31',
    category: Category.Global,
    title: { ar: 'S109 - لا يوجد رد', en: 'S110 - No response' },
    content: { 
      ar: 'ما وصلني أي رد منك, تبي تستمر بالمحادثة؟🤔',
      en: 'I\'ve not received any response from you. Would like to continue this conversation?🤔'
    },
    tags: ['no_response']
  },
  {
    id: 'g32',
    category: Category.Global,
    title: { ar: 'S111 - رفع الطلب لقائد الفريق', en: 'S112 - Escalation to SV' },
    content: { 
      ar: 'رفعت طلبك للمشرف,📝 و هو راح يتواصل معك خلال الاربع ساعات القادمه⏳ إن شاء الله.',
      en: 'I\'ve escalated your request to the supervisor,📝 please expect a call in the next 4 hours.'
    },
    tags: ['escalation', 'supervisor']
  },
  {
    id: 'g33',
    category: Category.Global,
    title: { ar: 'S113 - رفع الطلب لفريق L2', en: 'S114 - Escalation to L2' },
    content: { 
      ar: 'شكراً لانتظارك🙏، تم رفع طلب برقم (######) و إن شاء الله يتواصل معك الفريق المختص في خلال (48) ساعة.⏳',
      en: 'Thank you for waiting🙏. A ticket number (######) has been raised to the relevant team who will contact you within (48) hours.⏳'
    },
    tags: ['escalation', 'l2']
  },
  {
    id: 'g34',
    category: Category.Global,
    title: { ar: 'S115 - طلب للتواصل معه', en: 'S116 - Call (Contact) back' },
    content: { 
      ar: 'رفعت لك طلب معاودة الاتصال،☎️ و إن شاء الله يتواصل معك موظف من الفريق المختص في أقرب وقت.⏳',
      en: 'I\'ve created a call back ☎️ request for you and one of the relevant team will call you as soon as possible.⏳'
    },
    tags: ['callback']
  },
  {
    id: 'g35',
    category: Category.Global,
    title: { ar: 'S117 - إشكالية الإنقطاع العامة', en: 'S118 - Outage' },
    content: { 
      ar: 'حالياً يوجد تحديث على النظام، نعتذر منك على هذا الشي🙏 و يا ليت تتواصل معنا مرة ثانية في وقتٍ آخر و إن شاء الله نساعدك بأفضل شكل.💛',
      en: 'We are currently having a system maintenance, we apologize for this🙏 and we kindly request you to contact us again later in order to assist you better💛'
    },
    tags: ['outage']
  },
  {
    id: 'g36',
    category: Category.Global,
    title: { ar: 'S119 - طرق التواصل', en: 'S120 - Contact Method' },
    content: { 
      ar: 'خدمة عملاء جوي رقمية وطرق التواصل☎️ في جوّي هي المحادثة المباشرة من خلال تطبيق جوّي او موقع جوّي، اكس.',
      en: 'Jawwy customer care☎️ is digital, and our contact methods are through our live chat via Jawwy App or Jawwy website, X.'
    },
    tags: ['contact']
  },
  {
    id: 'g37',
    category: Category.Global,
    title: { ar: 'S121 - رمضان', en: 'S122 - Ramadan' },
    content: { 
      ar: 'مبارك عليك شهر رمضان الكريم و تقبل الله طاعاتكم.🌙',
      en: 'Wishing you a blessed Ramadan.🌙'
    },
    tags: ['greeting', 'ramadan']
  },
  {
    id: 'g38',
    category: Category.Global,
    title: { ar: 'S123 - العيد', en: 'S124 - Eid' },
    content: { 
      ar: 'عائلة جوّي تتمنى لكم عيد مبارك.🌙',
      en: 'Jawwy family wishes you a blessed Eid.🌙'
    },
    tags: ['greeting', 'eid']
  },
  {
    id: 'g39',
    category: Category.Global,
    title: { ar: 'S127 - تغيير باقة', en: 'S128 - Migration In' },
    content: { 
      ar: 'و عليكم السلام و رحمة الله و بركاته، حيّاك الله أخوي و شكراً لتواصلك معنا في جوّي من stc و سعيدين برغبتك في الانضمام لنا🧡 و أحب أوضح إذا رقمك مفوتر ياليت تتواصل مع 900 للتأكد من تسديد أي مديونيات مستحقة لأنها قد تكون سبب رفض عملية تغيير الباقة إلى جوّي.\n\nبالنسبة للاحتفاظ برقمك و تغيير باقة رقمك فالخطوات كالتالي:\n1) أدخل متجرنا https://shop.jawwy.sa/ar و أضف الشريحة العادية اللي تبيها للسلة أو هنا https://www.jawwy.sa/ar/content/esim لشريحة مدمجة، و بعدها اضغط "متابعة الشراء".\n2) أنشئ حساب، سجّل دخول أو استمر كـ "ضيف" عشان تقدر تكمل طلبك.📝\n3) في الأول يطلع لك خيار الاحتفاظ برقمك الحالي أو اختيار رقم جديد من جوّي. اختار "احتفظ برقم stc" عشان تغيّر باقتك.\n4) أدخل رقم جوالك الحالي لاستلام رمز تحقق على جوالك لتأكيد طلب تغيير الباقة.📱\n5) بعدها اختار "توصيل الى عنوانك"  و تعبي البيانات المطلوبة، أدخل رقم جوالك مرة ثانية عشان توصلك رسالة تحقق لتأكيد الطلب.\n6) أخيراً اختيار طريقة الدفع لاتمام طلبك.💰\n\nفي حال قبول الطلب، تغيير باقتك يكون في أقرب وقت ممكن إذا كان رقمك سوا و إذا رقمك مفوتر ياخذ حتى يومين عمل من وقت التوثيق الناجح (أيام العمل من الأحد إلى الخميس).⏳\n\nلمعلومات أكثر تفضل بزيارة هذا الرابط: https://community.jawwy.sa/t5/%D8%A7%D8%A8%D8%AF%D8%A3-%D9%85%D8%B9%D9%86%D8%A7/%D9%87%D9%84-%D8%A3%D9%82%D8%AF%D8%B1-%D8%A7%D8%AD%D8%AA%D9%81%D8%B8-%D8%A8%D8%B1%D9%82%D9%85%D9%8A-%D8%A7%D9%84%D8%AD%D8%A7%D9%84%D9%8A-%D9%88%D8%A3%D9%86%D9%82%D9%84%D9%87-%D8%B9%D9%84%D9%89-%D8%AC%D9%88%D9%91%D9%8A/ta-p/1886\n\nملحوظة: إذا اخترت شريحة مدمجة فالخطوات تختلف نوعاً ما، راح تحتاج اتمام الدفع أثناء الطلب و توثيق الشريحة باستخدام رمز التوثيق الموحد IAM code للحصول على رمز الـ QR لتفعيل شريحتك.',
      en: 'To migrate your number from Sawa or Postpaid to Jawwy, all you need to do is order a SIM through our shop and select "Migrate your number from stc to Jawwy" and complete your order.'
    },
    tags: ['migration']
  },
  {
    id: 'g40',
    category: Category.Global,
    title: { ar: 'S129 - نقل رقم', en: 'S130 - MNP In' },
    content: { 
      ar: 'مرحبا بك في جوّي من stc، سعيدين برغبتك في الانضمام لنا🧡 و عملية تحويل رقمك إلى جوّي سهلة كالتالي:\n1) أدخل متجرنا https://shop.jawwy.sa/ar و أضف الشريحة العادية اللي تبيها للسلة أو هنا https://www.jawwy.sa/ar/content/esim لشريحة مدمجة، و بعدها اضغط "متابعة الشراء".\n2) أنشئ حساب، سجّل دخول أو استمر كـ "ضيف" عشان تقدر تكمل طلبك.\n3) في الأول يطلع لك خيار الاحتفاظ برقمك الحالي أو اختيار رقم جديد من جوّي. اختار "انقل رقمك الى جوّي" عشان تحول رقمك من مزود الخدمة الحالي اللي تختاره من القائمة المتاحة، (و إذا باقتك ياقوت اختار زين).\n4) أدخل رقم جوالك الحالي لاستلام رمز تحقق على جوالك لتأكيد طلب التحويل.\n5) بعدها اختار "توصيل الى عنوانك" و تعبي البيانات المطلوبة، أدخل رقم جوالك مرة ثانية عشان توصلك رسالة تحقق لتأكيد الطلب.\n6) أخيراً اختيار طريقة الدفع لاتمام طلبك.💰\n\nبالنسبة لزين وموبايلي و ليبارا و فيرجن موبايل بعد توثيق الشريحة بنجاح و استلامها، راح يبدأ طلبك لنقل الرقم و اللي ياخذ حتى 45 دقيقة من وقت التوثيق الناجح (كل الأيام ماعدا من الساعة 1 صباحًا حتى 5 صباحًا يوميًا).⏳\n\nملحوظة: إذا اخترت شريحة مدمجة فالخطوات تختلف نوعاً ما، راح تحتاج اتمام الدفع أثناء الطلب و توثيق الشريحة باستخدام رمز التوثيق الموحد IAM code للحصول على رمز الـ QR لتفعيل شريحتك. و في حال قبول طلب نقل رقمك، راح يوصلك رمز الـ QR في رسالة نصية على رقم التواصل المستخدم في الطلب.\n\nلمعلومات أكثر تفضل بزيارة هذا الرابط: https://community.jawwy.sa/t5/%D8%A7%D8%A8%D8%AF%D8%A3-%D9%85%D8%B9%D9%86%D8%A7/%D9%87%D9%84-%D8%A3%D9%82%D8%AF%D8%B1-%D8%A7%D8%AD%D8%AA%D9%81%D8%B8-%D8%A8%D8%B1%D9%82%D9%85%D9%8A-%D8%A7%D9%84%D8%AD%D8%A7%D9%84%D9%8A-%D9%88%D8%A3%D9%86%D9%82%D9%84%D9%87-%D8%B9%D9%84%D9%89-%D8%AC%D9%88%D9%91%D9%8A/ta-p/1886',
      en: 'To port your number from another operator to Jawwy, all you need to do is order a SIM through our shop and select "Port your number to Jawwy" and complete your order.'
    },
    tags: ['mnp']
  },
  {
    id: 'g41',
    category: Category.Global,
    title: { ar: 'S131 - موجود', en: 'S132 - Mawjood' },
    content: { 
      ar: 'و عليكم السلام و رحمة الله، مرحبا أخوي، و شكراً لتواصلك مع جوّي من stc، تقدر تفعّل خدمة موجود المجانية من خلال الاتصال☎️ على هذا الكود (*62*4000#) (نجمة ستة إثنان نجمة أربعة صفر صفر صفر مربع)، و كود الإلغاء هو (#62#)، و تقدر أيضاً تراجع هذا الرابط: 📝https://community.jawwy.sa/t5/%D8%A7%D9%84%D8%A8%D8%A7%D9%82%D8%A7%D8%AA-%D9%88%D8%A7%D9%84%D8%A5%D8%B6%D8%A7%D9%81%D8%A7%D8%AA-%D9%88%D8%A7%D9%84%D8%AE%D8%AF%D9%85%D8%A7%D8%AA/%D9%87%D9%84-%D8%AA%D9%82%D8%AF%D9%91%D9%85-%D8%AC%D9%88%D9%91%D9%8A-%D8%AE%D8%AF%D9%85%D8%A9-%D9%85%D8%AB%D9%84-%D8%AE%D8%AF%D9%85%D8%A9-%D9%85%D9%88%D8%AC%D9%88%D8%AF/ta-p/1943',
      en: 'Hello dear, thank you for contacting Jawwy from stc, you can activate the Free Mawjood service by dialing☎️ this code (*62*4000#) and the deactivation code is (#62#), please check this link 📝: https://community.jawwy.sa/t5/Plans-add-ons-and-services/Does-Jawwy-provide-a-service-similar-to-Mawjood/ta-p/1734'
    },
    tags: ['mawjood']
  },
  {
    id: 'g42',
    category: Category.Global,
    title: { ar: 'S133 - إنتظار المكالمات', en: 'S134 - Call Waiting' },
    content: { 
      ar: 'و عليكم السلام و رحمة الله، مرحبا أخوي، و شكراً لتواصلك مع جوّي من stc، تقدر تفعّل خدمة إنتظار المكالمات المجانية من خلال الاتصال☎️ على هذا الكود (#43*) (نجمة أربعة ثلاثة مربع)، و كود الإلغاء هو (#43#) (مربع أربعة ثلاثة مربع).',
      en: 'Hello dear, thank you for contacting Jawwy from stc, you can activate the Free Call Waiting service by dialing ☎️this code (*43#), and the deactivation code is (#43#).'
    },
    tags: ['call_waiting']
  },
  {
    id: 'g43',
    category: Category.Global,
    title: { ar: 'S135 - المكالمات الدولية', en: 'S136 - International calls' },
    content: { 
      ar: 'للاتصال الدولي 🌎 تحتاج فقط شراء رصيد الاستخدام من "المتجر" في تطبيق جوّي أو من خلال حسابك على موقعنا تحت "إضافاتي"، و للمعلومية احتساب المكالمات الدولية يكون بالـ 60 ثانية.\n\nتقدر تتأكد أسعار الدقائق الدولية لكل دولة من خلال هذا الرابط: https://www.jawwy.sa/ar/content/rates',
      en: 'For making international calls 🌎, you just need to buy the PayGo balance from the "Shop" section through our Jawwy app or through your account on our website, under "My Add-ons". Billing for international calls is per 60 seconds.\n\nYou can check the rates of the international minutes for each country by visiting this link: https://www.jawwy.sa/en/content/rates'
    },
    tags: ['international']
  },
  {
    id: 'g44',
    category: Category.Global,
    title: { ar: 'S137 - واي فاي لا محدود', en: 'S138 - Unlimited WiFi' },
    content: { 
      ar: 'الواي فاي اللا محدود يجي فقط مع شريحة/كومبو 70 و هو يعطيك استخدام لا محدود دون استهلاك باقة البيانات الأخرى على رقمك عند استخدام شبكة stcwifi، و اللي متاحة في أكثر من 10000 موقع حول المملكة🌎 مثل المستشفيات و الجامعات و المطاعم و المولات و غيرها.\n\nتقدر تطلع على أقرب هذه النقاط لك من خلال الرابط التالي مع اختيار ""نقاط الواي فاي"" و توسيع نطاق البحث حتى ""50 كم"" و السماح لموقع جوّي بتحديد موقعك: https://www.jawwy.sa/ar/content/storelocator',
      en: 'Unlimited WiFi comes with only SIM/eSIM/Combo 70, it gives you unlimited usage without consuming any other data plan on your number when connecting to stcwifi network which is available in around 10000 places across the Kingdom🌎, such as hospitals, universities, restaurants, malls, and more.\n\nYou can check the nearest WiFi point to you through the below link, by selecting "WiFi" as a store type, extending the search range to be within "50 KM", and allowing Jawwy website to get your location: https://www.jawwy.sa/en/content/storelocator'
    },
    tags: ['wifi']
  },
  {
    id: 'g45',
    category: Category.Global,
    title: { ar: 'S139 - الأرقام الموحدة', en: 'S140 - Special Numbers' },
    content: { 
      ar: 'للاتصال بالأرقام الخاصة مثل اللي تبدأ بـ 700 و 19 و غيرها، تحتاج فقط شراء رصيد الاستخدام من ""المتجر"" في تطبيق جوّي أو من خلال حسابك على موقعنا تحت ""إضافاتي"" هنا: https://www.jawwy.sa/ar/personal-area/addons',
      en: 'Calling special numbers which start with 700, 19, and else, only requires to buy PayGo balance from the ""Shop"" section through our Jawwy app or through your account on our website, under ""My Add-ons"" here: https://www.jawwy.sa/en/personal-area/addons'
    },
    tags: ['special_numbers']
  },
  {
    id: 'g46',
    category: Category.Global,
    title: { ar: 'S141 - صلاحية الشريحة', en: 'S142 - SIM Validity' },
    content: { 
      ar: 'صلاحية شريحة جوّي هي 90 يوم 🗓️⏳ من تاريخ آخر نشاط مدفوع إذا الرقم تم تفعيله، مثل: الاتصال أو استخدام بيانات أو إرسال رسالة نصية أو عملية شحن. أما إذا لم يتم تفعيل الرقم بعد، فالصلاحية هي 90 يوم من تاريخ التوثيق، و لمعلومات أكثر تفضل بزيارة هذا الرابط: https://community.jawwy.sa/t5/%D8%A7%D8%B3%D8%AA%D9%84%D8%A7%D9%85-%D8%A7%D9%84%D8%B4%D8%B1%D9%8A%D8%AD%D8%A9-%D9%88%D8%A7%D9%84%D8%AA%D8%B3%D8%AC%D9%8A%D9%84/%D8%A5%D9%8A%D8%B4-%D9%87%D9%8A-%D8%AF%D9%88%D8%B1%D8%A9-%D8%B5%D9%84%D8%A7%D8%AD%D9%8A%D8%A9-%D8%A7%D9%84%D8%B1%D9%82%D9%85-%D9%81%D9%8A-%D8%AC%D9%88%D9%91%D9%8A-%D9%85%D9%86-stc/ta-p/46974',
      en: 'The validity of the activated Jawwy SIM/number is for 90 days🗓️⏳ from the date of the last paid activity, such as: making calls, using data, sending SMS or balance recharge. If the SIM/number is not yet activated, validity will be for 90 days from the time of authentication. For more info, please visit this link: https://community.jawwy.sa/t5/Receive-and-Register/What-is-the-validity-of-the-number-in-Jawwy-from-stc/ta-p/46975'
    },
    tags: ['validity']
  },
  {
    id: 'g47',
    category: Category.Global,
    title: { ar: 'S143 - تفعيل شريحة عادية', en: 'S144 - Physical SIM Activation' },
    content: { 
      ar: '"الموضح بالنظام إن الرقم جاهز للتفعيل و تحتاج فقط لخطوات بسيطة لتفعيله و الاستمتاع بالخدمة😉 من خلال الخطوات التالية:\n\n1- إفتح علبة الشريحة اللي فيها كل الأحجام (عادي / مايكرو / نانو) عشان تناسب أي جهاز، اختار الحجم المناسب و ركبها في جهازك.📱\n2- بعدها بتوصل لك رسالة ترحيبية✉️ على جهازك فيها رابط تحميل تطبيق جوّي أو تقدر تحمله مباشرة من متجر App Store أو Play Store على حسب نوع جهازك iOS أو أندرويد.\n3- فعّل البيانات الخلوية لشريحة جوّي و حمّل التطبيق و ثبّته على جهازك.\n4- إفتح التطبيق و ابدأ استخدم جوّي من stc (تأكد من إغلاق شبكة الواي فاي🚫 و فقط استخدم بيانات شريحة جوّي فقط).\n\nللمعلومية: إذا تستخدم جهاز ثاني لا يدعم التطبيق، تقدر تفعّل الشريحة من خلال حسابك في موقع جوّي jawwy.sa\n\nو لمعلومات أكثر و الخطوات بالفيديو، تفضل بزيارة الرابط التالي: http://bit.ly/Get_started_Ar"',
      en: 'To activate your physical SIM, all you need to do is download the Jawwy app, log in to your account, click on "Activate your SIM" and complete the steps.'
    },
    tags: ['activation']
  },
  {
    id: 'g48',
    category: Category.Global,
    title: { ar: 'S145 - تتبع الطلب', en: 'S146 - Track Order' },
    content: { 
      ar: 'مرحبا أخوي🙂 و شكراً لتواصلك مع جوّي من stc، تقدر تتابع طلبك بسهولة من موقعنا في صفحة "طلباتي" بعد تسجيل الدخول بحسابك اللي طلبت الشريحة منه، و لتفاصيل أكثر، تفضل بزيارة الرابط💳 التالي: https://community.jawwy.sa/t5/%D8%AD%D8%B3%D8%A7%D8%A8%D9%8A/%D9%83%D9%8A%D9%81-%D8%A7%D9%82%D8%AF%D8%B1-%D8%A7%D8%AA%D8%A7%D8%A8%D8%B9-%D8%B7%D9%84%D8%A8%D9%8A/ta-p/1991',
      en: 'Hello dear🙂, thank you for contacting Jawwy from stc, you can easily track your order through our website from "My Orders" page after logging into your account used to place the SIM order. For more information, please check this link💳: https://community.jawwy.sa/t5/Getting-Started/How-do-I-track-my-order/ta-p/654'
    },
    tags: ['tracking']
  },
  {
    id: 'g49',
    category: Category.Global,
    title: { ar: 'S147 - كومبو 70', en: 'S148 - Combo 70' },
    content: { 
      ar: 'مميزات كومبو 70 يجي معه 10 جيجا بيانات محلية و 500 دقيقة محلية بالإضافة إلى واي فاي لا محدود.🤩\n\nكل هذه المميزات بصلاحية 30 يوم ⏳ مقابل 70 ريال فقط.💵',
      en: 'The Combo 70 benefits are 10 GB of National Data and 500 National minutes, in addition to Unlimited stcwifi. 🤩\n\nAll the benefits are valid for 30 days ⏳ for only 70 SAR. 💴'
    },
    tags: ['combo', '70']
  },
  {
    id: 'g50',
    category: Category.Global,
    title: { ar: 'S149 - كومبو 150', en: 'S150 - Combo 150' },
    content: { 
      ar: 'كومبو 150 يجي معه 50 جيجا بيانات محلية و 3000 دقيقة محلية بالإضافة إلى سوشال لا محدود لاستخدام يوتيوب و فيسبوك و إكس و انستجرام و سناب شات و واتس آب و جاكو 🤩\n\nكل هذه المميزات بصلاحية 30 يوم مقابل 150 ريال فقط. تقدر تشتريه من قسم "المتجر" في تطبيق جوّي أو "إضافاتي" في موقعنا، تحت "عروض بطلة".',
      en: 'The Combo 150 includes 50 GB of National Data, and 3000 National minutes, in addition to Unlimited Social for using YouTube, Facebook, X, Instagram, Snapchat, WhatsApp, and JACO🤩\n\nAll these benefits are valid for 30 days for only 150 SAR. You can buy it from the "Shop" section in the Jawwy app or "My Add-ons" on our website, under "Latest Deals".'
    },
    tags: ['combo', '150']
  },
  {
    id: 'g51',
    category: Category.Global,
    title: { ar: 'S151 - كومبو 200', en: 'S152 - Combo 200' },
    content: { 
      ar: 'كومبو 200 يجي معه 97 جيجا😉 بيانات محلية و دقائق محلية لا محدودة♾️ بالإضافة إلى سوشال لا محدود♾️ لاستخدام يوتيوب و فيسبوك و إكس و انستجرام و سناب شات و تيليجرام و واتس آب و جاكو، كل هذه المميزات بصلاحية 30 يوم مقابل 200 ريال فقط. تقدر تشتريه من قسم "المتجر" في تطبيق جوّي أو "إضافاتي" في موقعنا، تحت "عروض بطلة" في "كومبو".',
      en: 'Combo 200 includes 97 GB😉 of National Data, Unlimited National minutes♾️, in addition to Unlimited Social♾️ for using YouTube, Facebook, X, Instagram, Snapchat, Telegram, WhatsApp, and JACO. All the previous benefits are valid for 30 days for only 200 SAR. You can buy it from the "Shop" section in the Jawwy app or "My Add-ons" on our website, under "Latest Deals" in "Combo".'
    },
    tags: ['combo', '200']
  },
  {
    id: 'g52',
    category: Category.Global,
    title: { ar: 'S153 - كوفيد 19', en: 'S154 - Covid 19' },
    content: { 
      ar: 'من كل عائلة جوّى من stc نتمنى لكم و لعائلتكم الصحة 🧡في هذا الوقت الصعب. نطلب منكم رجاءً البقاء في المنزل🏚️ و اتباع النصائح و الإرشادات الصحية📜 و إن شاء الله نعديها.',
      en: 'Everyone at Jawwy from stc hopes that you and your families🧡 will stay safe at this difficult time. Please stay home🏚️, follow the Government’s health advice and together we will get through this, Insha’Allah.'
    },
    tags: ['covid']
  },
  {
    id: 'g53',
    category: Category.Global,
    title: { ar: 'S155 - إزالة رقم 1.0', en: 'S156 - Unjoin 1.0' },
    content: { 
      ar: 'في حال حذف رقم من حساب فيه أكثر من رقم، راح تفقد جميع المميزات الموجودة على الرقم المحذوف من باقات بيانات و دقائق أما رصيد الاستخدام الخاص بالرقم المحذوف راح يكون موجود على نفس الرقم و تقدر تستفيد منه بعد إضافة هذا الرقم لحساب آخر. أما للرصيد الأساسي يُمكن استخدامه من خلال الأرقام الأخرى الباقية في الحساب.\n\nهل أنت موافق على هذه الشروط؟🙂',
      en: 'If you are removing a number from an account that has more than one number, you will lose all the data and voice benefits correlating to this removed number, however, the PayGo balance on this number will remain valid in the same number and you can use it after joining this number to another account. Additionally, the account main balance can be used by other numbers in that account.\n\nDo you agree to the above terms?🙂'
    },
    tags: ['unjoin']
  },
  {
    id: 'g54',
    category: Category.Global,
    title: { ar: 'S158 - شراء شريحة عادية جديدة - هايبرد', en: 'S157 - New Physical SIM Hybrid' },
    content: { 
      ar: 'تقدر تشتري💸 شريحة عادية جديدة من جوّي بسهولة من خلال الخطوات التالية:\n1) أنقر https://shop.jawwy.sa/ar/sim-pack عشان تدخل على متجرنا الالكتروني و أضف الشريحة اللي تناسبك إلى سلة التسوق.\n2) و بعدها "استمر للدفع" و سجّل حسابك أو دخولك أو حتى استمر كـ""ضيف"" لمتابعة طلبك.\n3) اختار رقمك الجديد من جوّي و اختار "التوصيل المجاني" للمناطق المتاحة للتوصيل.\n4) أدخل رقم هويتك ونوع الهوية الصحيح\n5) سيتم إرسال رمز تحقق لرقمك المسجل في أبشر لتوثيق الشريحة ✉️\n6) أدخل رقم جوالك للتواصل مع إدخال رمز التأكيد.\n7) اختار "طريقة الدفع" اللي تناسبك سواء كانت مقدماً بالبطاقة الائتمانية/بطاقة مدى، أو عند الاستلام (باستخدام البطاقة الائتمانية/بطاقة مدى) لاتمام طلبك.\n\nبدورنا راح نعطيك خبر وين وصلت شحنتك أول بأول..',
      en: 'You can buy💸 your New Jawwy Physical SIM by following the below simple steps:\n1) Click https://shop.jawwy.sa/sim-pack to visit our online shop and add your preferred Physical SIM to the cart.\n2) Proceed to "Checkout" and register your account or log in or even proceed as a "Guest" to place your order.\n3) Select your new Jawwy number and choose "FREE delivery" from the locations list covered by delivery.\n4) Add your ID number and select the type of the ID.\n5) An OTP will be sent to your Absher registered number for SIM authentication.✉️\n6) Fill in your contact number and confirm the verification code.\n7) Select the "Payment Method" to pay for it using your credit card/Mada card or Pay on Delivery (Using credit card/Mada card) to confirm your order.'
    },
    tags: ['purchase', 'hybrid']
  },
  {
    id: 'g55',
    category: Category.Global,
    title: { ar: 'S160 - شريحة بديلة', en: 'S159 - Replacement SIM' },
    content: { 
      ar: 'تقدر تشتري💸 شريحة بديلة عادية/مدمجة كالتالي:😊\no شريحة عادية: إما توصيل مجاني عن طريق متجرنا أونلاين هنا: https://shop.jawwy.sa/ar/hybrid/sim-replacement/p-2002341-51280132513-cat.html أو مباشرةً من خلال أقرب فرع.\n\no شريحة مدمجة: فقط عن طريق متجرنا أونلاين من خلال هذا الرابط و التأكد من اختيار نوع الشريحة يكون eSIM: https://shop.jawwy.sa/ar/hybrid/sim-replacement/p-2002341-51280132513-cat.html\n\nلابد تطلب شريحتك البديلة من نفس الايميل الي طلبت الشريحه الاولى منه ولابد ان يستلمها صاحب الرقم نفسه عشان يوثقها.',
      en: 'You can get a replacement SIM/eSIM as follows:😊\n• Physical SIM: Through free delivery via our online shop https://ext-shop.jawwy.sa/hybrid/sim-replacement/p-2002341-51280132513-cat.html or you buy it directly from the nearest branch.\n\n• eSIM: Only through our online shop through this link and selecting the SIM type as eSIM: https://ext-shop.jawwy.sa/hybrid/sim-replacement/p-2002341-51280132513-cat.html\n\nYou must order it from the same email you used to order your original SIM, and the owner of the same number must receive it in order to authenticate it.'
    },
    tags: ['replacement']
  },
  {
    id: 'g56',
    category: Category.Global,
    title: { ar: 'S162 - تفعيل شريحة مدمجة (Android)', en: 'S161 - eSIM Activation (Android)' },
    content: { 
      ar: 'خطوات إضافة الشريحة المدمجة لجهازك📱 بسيطة كالتالي:\n\n1- تأكد إن جهازك اللي يدعم الشريحة المدمجة تم تحديث نظام التشغيل حقه لآخر إصدار.\n2- تأكد من اتصالك بالإنترنت من خلال البيانات الخلوية أو الواي فاي.\n3- أدخل على "الإعدادات"⚙️ و إضغط "إدارة بطاقة SIM"، تحت بطاقات eSIM اختار "إضافة باقة الهاتف المحمول".\n4- قُم بمسح ضوئي لرمز الـ QR الي انت حملته.\n5- أخيراً قُم بتسمية شريحتك المدمجة كشريحة أساسية أو ثانوية حسب رغبتك و أكد العملية إضافة باقة الشريحة المدمجة.\n\nبعد اتمام الخطوات السابقة، تحتاج تحمّل تطبيق جوّي باستخدام بيانات شريحة جوّي و الدخول عليه لاتمام خطوات تفعيل الشريحة المدمجة بنجاح.\n\nولمعلومات أكثر هذا الرابط :  https://community.jawwy.sa/t5/%D8%A7%D8%B3%D8%AA%D9%84%D8%A7%D9%85-%D8%A7%D9%84%D8%B4%D8%B1%D9%8A%D8%AD%D8%A9-%D9%88%D8%A7%D9%84%D8%AA%D8%B3%D8%AC%D9%8A%D9%84/tkb-p/TKB_reciveandregister_ar/label-name/%D8%B4%D8%B1%D9%8A%D8%AD%D8%A9-esim?labels=%D8%B4%D8%B1%D9%8A%D8%AD%D8%A9-esim\n\nملحوظة: قد تختلف خطوات/مسميات إضافة الشريحة المدمجة من جهاز لآخر.',
      en: 'Adding the eSIM profile to your Android device📱 is very simple following the below steps:\n\n1- Make sure your eSIM-compatible device is updated to the latest OS version.\n2- Ensure you are connected to the internet through mobile data or Wifi.\n3- Go to “Settings⚙️”, select "Connections", and then “SIM Card Manager”.\n4- Under eSIM, select "Add mobile Plan" and scan the QR code of your eSIM which you have downloaded.\n5- Label your eSIM as a primary or secondary line as your preference to complete adding your eSIM profile successfully.'
    },
    tags: ['esim', 'activation']
  },
  {
    id: 'g57',
    category: Category.Global,
    title: { ar: 'S164 - رابط الشرائح المدمجة', en: 'S163 - eSIM Link' },
    content: { 
      ar: 'لمعرفة كل التفاصيل 📝عن الشرائح المدمجة، اضغط على: https://www.jawwy.sa/content/jawwy/en/shop.html',
      en: 'To check all the details📝 about eSIM, please click here: https://www.jawwy.sa/content/jawwy/en/shop.html'
    },
    tags: ['esim', 'link']
  },
  {
    id: 'g58',
    category: Category.Global,
    title: { ar: 'S166 - طرق الشحن', en: 'S165 - Recharge Methods' },
    content: { 
      ar: 'نوفر طرق متعددة لشحن الرصيد الأساسي💵 في جوّي عشان تناسب كل عملائنا و هي كالتالي:\n\n1- بطاقة مدى/البطاقة الائتمانية (لا يشمل بطاقات أميركان إكسبريس).\n2- بطاقات شحن سوا و قسائم الشحن الإلكترونية سوا.\n3- شحن رصيد الجوال سوا المباشر و بطاقات سوا فقط من خلال حساب البنك\n5- stc pay.\n6- Apple Pay (لأجهزة آيفون فقط).📱\n\nو لمعرفة معلومات أكثر عن الخطوات، تفضل بزيارة هذا الرابط 💳: https://community.jawwy.sa/t5/%D8%A7%D9%84%D8%B4%D8%AD%D9%86-%D9%88%D8%A7%D9%84%D8%A5%D8%B3%D8%AA%D8%AE%D8%AF%D8%A7%D9%85/%D9%83%D9%8A%D9%81-%D8%A3%D9%82%D8%AF%D8%B1-%D8%A3%D8%B9%D9%8A%D8%AF-%D8%B4%D8%AD%D9%86-%D8%A7%D9%84%D8%B1%D8%B5%D9%8A%D8%AF-%D8%A7%D9%84%D8%A3%D8%B3%D8%A7%D8%B3%D9%8A-%D8%B1%D8%B5%D9%8A%D8%AF-%D8%A7%D9%84%D8%AD%D8%B3%D8%A7%D8%A8/ta-p/7929',
      en: 'We have a variety of methods to recharge💸 your main balance in Jawwy to suit our customers as follows:\n1- Mada/Credit cards.\n2- SAWA top-up card and SAWA eVouchers.\n3- SAWA Direct Mobile Recharge.\n4- stc pay.\n5- Apple Pay (For iPhone devices only).📱'
    },
    tags: ['recharge']
  },
  {
    id: 'g59',
    category: Category.Global,
    title: { ar: 'S170 - شراء شريحة مدمجة جديدة', en: 'S169 - New eSIM Purchase' },
    content: { 
      ar: 'شراء💸 شريحة مدمجة جديدة سهل من خلال الخطوات التالية:\n1. ادخل هنا🙂 https://www.jawwy.sa/ar/content/esim للدخول على القسم الخاص بشرائح جوّي المدمجة.\n2. اختر الشريحة الي تناسبك وبعدها إضغط اضف للسلة و استمر للدفع.\n3. راح يطلب منك النظام تعبي بياناتك الشخصية وعنوانك الوطني.\n4. أكد رقم التواصل الخاص فيك عن طريق رمز التحقق المرسل لجوالك.\n5. بعدها بيتم إعادة تحويلك لمنصة نفاذ الوطني لتوثيق شريحتك.\n6. بعد التوثيق الناجح, رمز الـ QR الخاص فيك راح يظهر لك ويكون جاهز للتحميل.\n\nأيضاً بيوصلك رسالة نصية فيها رابط لتحميل رمز الـ QR الخاص فيك متى مابغيت.\n\nللاطلاع على معلومات أكثر، تفضل بزيارة هذا الرابط💳 : https://community.jawwy.sa/t5/%D8%A7%D8%B3%D8%AA%D9%84%D8%A7%D9%85-%D8%A7%D9%84%D8%B4%D8%B1%D9%8A%D8%AD%D8%A9-%D9%88%D8%A7%D9%84%D8%AA%D8%B3%D8%AC%D9%8A%D9%84/tkb-p/TKB_reciveandregister_ar/label-name/%D8%B4%D8%B1%D9%8A%D8%AD%D8%A9-esim?labels=%D8%B4%D8%B1%D9%8A%D8%AD%D8%A9-esim',
      en: 'Buying💵 a new Jawwy eSIM is easy following the below steps:\n\n1. Click here 🙂 https://www.jawwy.sa/en/content/esim\n2. Select your preferred eSIM and add it to the cart then proceed to Checkout.\n3. Fill in your personal information and national address.\n4. Verify your alternate contact number by entering the code sent to this mobile number.\n5. You will be redirected to Nafad to authenticate your eSIM.\n6. Once eSIM authentication is successful, your eSIM QR code will be generated and ready to download.'
    },
    tags: ['purchase', 'esim']
  },
  {
    id: 'g60',
    category: Category.Global,
    title: { ar: 'S172 - دعم stc tv', en: 'S171 - stc tv Support' },
    content: { 
      ar: 'مرحبا بك😊 "اسم العميل" في جوّي من stc، تواصلك الحين مع قسم العناية بالعملاء الخاص بشرائح جوال جوّي، إذا حاب تتواصل مع خدمة العملاء الخاصة بـ "stc tv"، تقدر تتواصل معهم من خلال موقعهم: https://www.stctv.com/sa-ar? أو تطبيقهم.🧡',
      en: 'Hi dear😊, welcome to Jawwy from stc. You are contacting the customer care of Jawwy Mobile SIM cards, if you wish to contact stc tv customer service, please contact them through their website: https://www.stctv.com/sa-ar? or through their app.🧡'
    },
    tags: ['stctv']
  },
  {
    id: 'g61',
    category: Category.Global,
    title: { ar: 'S174 - مفتاح تيك توك', en: 'S173 - New TikTok Pass' },
    content: { 
      ar: 'مفتاح تيك توك اللا محدود الجديد يجي بصلاحية 7 أيام مقابل 15 ريال فقط. و تقدر تشتريه من قسم "المتجر" في تطبيق جوّي أو "إضافاتي" في موقعنا، تحت "عروض بطلة".',
      en: 'The new promotional Unlimited TikTok Pass is valid for 7 days for only 15 SAR. You can buy it from the "Shop" section in the Jawwy app or "My Add-ons" on our website, under "Latest Deals".'
    },
    tags: ['tiktok', 'pass']
  },
  {
    id: 'g62',
    category: Category.Global,
    title: { ar: 'S176 - التجوال', en: 'S175 - Roaming' },
    content: { 
      ar: 'كل شرائح جوّي مفعّل عليها التجوال تلقائياً🌎🛶، و عشان تقدر تتصل و تستقبل مكالمات و ترسل رسائل قصيرة، تأكد من شراء رصيد الاستخدام قبل سفرك من خلال تطبيق جوّي > المتجر > الاستخدام > اختر المبلغ > شراء.',
      en: 'All Jawwy SIMs have the roaming service🌎🛩️ pre-activated. In order to make/receive calls and send SMS, make sure to buy PayGo credit before travelling through the Jawwy app > Shop > PAYGO > Select the amount > BUY.'
    },
    tags: ['roaming']
  },
  {
    id: 'g63',
    category: Category.Global,
    title: { ar: 'S178 - شراء رصيد استخدام', en: 'S177 - Buy PayGo' },
    content: { 
      ar: 'تقدر تشتري رصيد الاستخدام💸 كالتالي:\n1. افتح تطبيق جوّي، واضغط على "المتجر".\n2. اضغط على "رصيد الاستخدام"، و اختار من الخيارات المتاحة.\n3. اختار الرقم اللي تبي تضيف له هذا الرصيد واضغط "شراء".\n4. اختار طريقة الدفع اللي تناسبك واضغط على "تأكيد".',
      en: 'You can buy PayGo credit💵 as follows:\n1. Launch Jawwy App and tap "Shop".\n2. Tap "PAYGO", and then choose one of the available options.\n3. Select the number you want to buy this balance to, tab "BUY".\n4. Select your preferred payment method and finally "Confirm Order".'
    },
    tags: ['paygo']
  },
  {
    id: 'g64',
    category: Category.Global,
    title: { ar: 'S179 - اهداء', en: 'S180 - Gifting' },
    content: { 
      ar: 'تقدر تهدي🎁 باقة لرقم في جوّي إذا كان الرقم في حساب مختلف.\n\nو خطوات الاهداء هي:\n1. تطبيق جوّي.\n2. المتجر.\n3. اهداء.\n4. اختار الباقة الي تبيها.\n5. رقم مستقبل الهدية (اكتب الرقم الي تبي تهديه او اختاره من جهات اتصالك).\n6. شراء.',
      en: 'You can gift🎁 a bundle to another Jawwy number in a different account following these Steps:\n\n1. Jawwy App.\n2. Shop.\n3. Gift Shop.\n4. Choose the bundle you need. \n5. Purchase for (Chose the number from your contact or write it down).\n6. Buy.'
    },
    tags: ['gifting']
  },
  {
    id: 'g65',
    category: Category.Global,
    title: { ar: 'S181 - خطوات إضافة رقم', en: 'S182 - Joining Number' },
    content: { 
      ar: 'تقدر تضيف رقم جوّي لحسابك إذا غير مربوط بأي حساب من خلال الخطوات التالية:\n\n1. ادخل عن طريق تسجيل الدخول بموقع جوي على حسابك اللي حاب تضيف عليه ارقامك\n2. اضغط هنا: https://sso.jawwy.sa/ssoLogin لتسجيل دخولك على حسابك في الموقع.\n3. تحت خانة "أجهزتي" بتشوف كل الأرقام الموجودة على حسابك.\n4. اضغط على " أضف جهاز جديد" والموجود يسار الشاشة\n5. بعد كذا كل اللي عليك تدخل الرقم اللي حاب تضيفه ويبدأ بـ 966 ثم باقي رقم الجوال بـ 5xxx واضغط التالي\n6. بتوصلك رسالة تحقق على رقمك من جوي وكل اللي عليك تدخل الرقم في المربع اللي ظاهر لك لتتم عملية إضافة الرقم لحسابك بنجاح.\n\nو للمعلومية كل حساب في جوّي ياخذ حتى 3 أرقام فقط كحد أقصى.',
      en: 'You can add a Jawwy number to your account if it is not joined to any other account by following these steps:\n\n1. Click Here: https://sso.jawwy.sa/ssoLogin\n2. Under “My devices”, you can see all the numbers.\n3. Click “Add a new device”.\n4. Enter the Jawwy number and an activation code will be sent.'
    },
    tags: ['joining']
  },
  {
    id: 'g66',
    category: Category.Global,
    title: { ar: 'S183 - إزالة رقم (التطبيق)', en: 'S184 - Unjoin steps' },
    content: { 
      ar: 'في حال حذف رقم من حساب فيه أكثر من رقم، راح تفقد جميع المميزات الموجودة على الرقم المحذوف من باقات بيانات ودقائق أما رصيد الاستخدام الخاص بالرقم المحذوف راح يكون موجود على نفس الرقم وتقدر تستفيد منه بعد إضافة هذا الرقم لحساب آخر. أما الرصيد الأساسي يُمكن استخدامه من خلال الأرقام الأخرى الباقية في الحساب.\n\nو الخطوات كالتالي:\n1. افتح تطبيق جوي 📱\n2. اضغط على خانة المزيد\n3. انزل تحت واضغط على "أجهزتي"\n4. اختار الرقم اللي حاب تزيله من حسابك واضغط " إزالة من الحساب"',
      en: 'Pay attention; you will lose all the data and voice benefits correlating to this removed number.\n\nSteps:\n1. Launch Jawwy App.\n2- Click on the “More” tab.\n3- Scroll down and hit “My Devices”.\n4- Choose the SIM and click “Remove”.'
    },
    tags: ['unjoin']
  },
  {
    id: 'g67',
    category: Category.Global,
    title: { ar: 'S185 - شراء باقة (التطبيق)', en: 'S186 - Buy a bundle' },
    content: { 
      ar: 'تقدر تشتري💸 الباقة من خلال الخطوات التالية:\n1- تطبيق جوّي. 📱\n2- المتجر.\n3- عروض بطلة. 😍\n4- اختار الباقة.\n5- شراء.',
      en: 'You can buy💸 a bundle by following the below steps:\n\n1- Jawwy App. 📱\n2- Shop.\n3- Deals. 🤑\n4- Choose the bundle.\n5- Buy.'
    },
    tags: ['purchase']
  },
  {
    id: 'g68',
    category: Category.Global,
    title: { ar: 'S187 - خيارات التعويض', en: 'S188 - Compensation Options' },
    content: { 
      ar: 'نعتذر على الي حصل معك 🙏 وياليت تختار من طرق التعويض التالية:\n1 - تطلب من جديد وبعد توثيق الرقم وتفعيله بنجاح، تتواصل معنا ونضيف لك المبلغ كرصيد.\n2 - إضافة قيمة الطلب كرصيد في حساب جوّي آخر.\n3 – رمز ترويجي لشراء شريحة جديدة.',
      en: 'Sorry for the inconvenience🙏, please choose from the below compensation options:\n\n1- Place a new order, then after successful authentication, contact us to add the amount to the balance.\n2- Add the order value to another Jawwy account.\n3- Promo code to buy a new SIM.'
    },
    tags: ['compensation']
  },
  {
    id: 'g69',
    category: Category.Global,
    title: { ar: 'S189 - مشاركة', en: 'S190 - Sharing' },
    content: { 
      ar: 'تقدر تشارك باقتك المرنة (بيانات ودقائق) مع أرقامك الموجودة في نفس الحساب بكل سهولة من خلال الخطوات التالية:\n1. تطبيق جوّي. 📱\n2. الصفحة الرئيسية.\n3. اضغط على "مشاركة" الموجودة تحت الباقة المرنة.\n4. حدد الكمية لكل رقم.\n5. حفظ.',
      en: 'You can share the limited benefits along with the numbers under the same account by following the below steps:😊\n\n1- Jawwy App.  📱\n2- My Plan. \n3- Choose what you want to share.\n4- Share this plan.\n5- Adjust the parentage and Apply.'
    },
    tags: ['sharing']
  },
  {
    id: 'g70',
    category: Category.Global,
    title: { ar: 'S191 - رابط الفروع', en: 'S192 - Store Locations' },
    content: { 
      ar: 'تقدر تطلع على أقرب فرع🏪 من خلال الرابط التالي: https://www.jawwy.sa/ar/content/storelocator',
      en: 'You can check our stores🏪 via this link: https://www.jawwy.sa/en/content/storelocator'
    },
    tags: ['stores']
  },
  {
    id: 'g71',
    category: Category.Global,
    title: { ar: 'S193 - استخدامات رصيد الاستخدام', en: 'S194 - PayGo Uses' },
    content: { 
      ar: 'رصيد الاستخدام تقدر تستفيد منه في:\n• الاتصال ☎️على أرقام الخدمات الموحدة.\n• المكالمات الدولية لكل الدول🌎.\n• إرسال الرسائل النصية✉️.\n• شراء التطبيقات من متجر جوجل و آبل.\n• الاشتراك في ستارز بلاي أو أنغامي بلس.',
      en: 'PayGo balance is used for:\n• Making calls☎️ to special numbers.\n• Making international calls.\n• Sending SMS✉️.\n• Purchasing Apps from Google Play and App Store.\n• StarzPlay and Anghami Plus subscriptions.'
    },
    tags: ['paygo']
  },
  {
    id: 'g72',
    category: Category.Global,
    title: { ar: 'S195 - مدة تغيير الباقة', en: 'S196 - Migration SLA' },
    content: { 
      ar: 'في حال قبول الطلب، تغيير باقتك يكون في أقرب وقت ممكن إذا كان رقمك سوا وإذا رقمك مفوتر يأخذ حتى يومين عمل.⏳',
      en: 'Changing your plan will be as soon as possible for SAWA numbers, and for stc postpaid numbers, it takes up to 2 working days.⏳'
    },
    tags: ['sla']
  },
  {
    id: 'g73',
    category: Category.Global,
    title: { ar: 'S197 - مدة نقل الرقم', en: 'S198 - MNP SLA' },
    content: { 
      ar: 'بالنسبة لزين وموبايلي و ليبارا و فيرجن موبايل بعد توثيق الشريحة بنجاح، راح يبدأ طلبك لنقل الرقم واللي يأخذ حتى 45 دقيقة.⏰',
      en: 'For Zain, Mobily, Lebara, Yaqoot, and Virgin numbers, after receiving your SIM, your request takes up to 45 minutes.⏰'
    },
    tags: ['sla']
  },
  {
    id: 'g74',
    category: Category.Global,
    title: { ar: 'S199 - عروض جوّي', en: 'S200 - Jawwy Offers' },
    content: { 
      ar: 'تقدر تشوف كل العروض والأسعار🤑 من خلال تطبيق جوّي أو من خلال هذا الرابط: https://www.jawwy.sa/ar/content/offers',
      en: 'You can check our offers and prices🤑 via Jawwy App or through this link: https://www.jawwy.sa/en/content/offers'
    },
    tags: ['offers']
  },
  {
    id: 'g75',
    category: Category.Global,
    title: { ar: 'S201 - عرض أصدقاء جوّي', en: 'S202 - MGM (Referral Code)' },
    content: { 
      ar: 'عرض أصدقاء جوّي (MGM) هو عرض يخليك تستفيد أنت و خويك من رصيد مجاني 20 ريال لكل واحد منكم بمجرد ما خويك يطلب شريحة جديدة و يفعّلها باستخدام كود الدعوة الخاص فيك. و تقدر تستفيد حتى 100 ريال كحد أقصى (5 دعوات ناجحة).\nو خطوات الحصول على كود الدعوة هي:\n1- تطبيق جوّي. 📱\n2- المزيد.\n3- أصدقاء جوّي.\n4- شارك الكود.',
      en: 'Jawwy Friends offer gives you 20 SAR credit for each friend who uses your code when registering their account, buying, receiving, and activating their SIM in the same account successfully, and they will also get 20 SAR as a gift. To see your code, follow these simple steps:\n1- Open Jawwy App.\n2- Tap "More".\n3- Select "Credit up to 100 SAR" and your code will appear so you can share it with your friends.'
    },
    tags: ['referral']
  },
  {
    id: 'g76',
    category: Category.Global,
    title: { ar: 'S203 - APN – iOS', en: 'S204 - APN – iOS' },
    content: { 
      ar: 'ياليت تضبط إعدادات أسماء نقاط الوصول (APN) في جوالك كالتالي:\n\nالإعدادات⚙️ > خلوي > البيانات الخلوية > شبكة البيانات الخلوية > أكتب Jawwy في خانة اسم نقطة الوصول الـ (APN).',
      en: 'Please change your device\'s APN settings by following these steps:\nSettings⚙️ > Cellular > Cellular Data Options > Cellular Data Network > Type Jawwy in the APN field.'
    },
    tags: ['apn', 'ios']
  },
  {
    id: 'g77',
    category: Category.Global,
    title: { ar: 'S205 - APN – Android', en: 'S206 - APN – Android' },
    content: { 
      ar: 'ياليت تضبط إعدادات أسماء نقاط الوصول (APN) في جوالك كالتالي:\n\nالإعدادات⚙️ > الاتصالات > شبكات الهواتف المحمولة > أسماء نقاط الوصول > اضغط “JAWALNet” > إضغط APN و أكتب Jawwy > موافق.',
      en: 'Please change your device\'s APN settings by following these steps:\nSettings⚙️ > Connections > Mobile Networks > Access Point Names > Tap ""JAWALNet"" > Tap APN and then type Jawwy > OK.'
    },
    tags: ['apn', 'android']
  },
  {
    id: 'g78',
    category: Category.Global,
    title: { ar: 'S207 - أنواع الرصيد', en: 'S208 - Balance types' },
    content: { 
      ar: 'عندنا في جوّي نوعين من الرصيد بصلاحية لا محدودة:\n1- رصيد الحساب و هو اللي تشحنه من خلال بطاقة سوا أو البطاقة الائتمانية وغيرها من طرق الشحن.\n2- رصيد الاستخدام و اللي تحتاج تشتريه من "المتجر" في التطبيق و تقدر تستخدمه للمكالمات الدولية و غيرها.',
      en: 'In Jawwy, we have two types of Balance of unlimited validity:\n1- Main Balance which you recharge using Sawa cards, credit cards, and other recharge methods.\n2- PayGo Balance which you buy from the "Shop" in the app.'
    },
    tags: ['balance']
  },
  {
    id: 'g79',
    category: Category.Global,
    title: { ar: 'S209 - اشترك الخدمات الإضافية', en: 'S210 - Additional services' },
    content: { 
      ar: 'لمعرفة الخدمات الإضافية اللي مشترك فيها ياليت ترسل رسالة فارغة على الرقم 800444 و راح يجيك قائمة الخدمات اللي مشترك فيها.',
      en: 'To know the additional services you subscribed to, send a blank message to 800444 and you will receive a list of all the subscriptions.'
    },
    tags: ['services']
  },
  {
    id: 'g80',
    category: Category.Global,
    title: { ar: 'S211 - تنشيط', en: 'S212 - Resync' },
    content: { 
      ar: 'و لا يهمك، الحين سويت لك تنشيط🚀 على الباقة في رقمك، ياليت بعد 15 دقيقة⏳ تفعّل وضع الطيران و تطفيه و إن شاء الله يضبط معك.',
      en: 'Don\'t worry, I have refreshed🚀 the plan on your number so after 15 minutes⏳, please enable the airplane mode then turn it off, and hopefully, it will work.'
    },
    tags: ['resync']
  },
  {
    id: 'g81',
    category: Category.Global,
    title: { ar: 'S213 - تجوال محلي', en: 'S214 - Local Roaming' },
    content: { 
      ar: 'التجوال المحلي هي خدمة دون أي رسوم إضافية و مفعلة تلقائياً لاستخدام الشبكة المتوفرة في حال عدم توافر تغطية الشبكة الحالية في بعض المناطق.',
      en: 'Local Roaming is a free-of-charge service enabled automatically on any available network in a specific area in the event that network coverage is not available in some areas.'
    },
    tags: ['roaming']
  },
  {
    id: 'g82',
    category: Category.Global,
    title: { ar: 'S219 - إعادة ضبط الشبكة', en: 'S220 - Reset Network Settings' },
    content: { 
      ar: 'و لا عليك أمر تعيد ضبط إعدادات الشبكة ⚙️ في جهازك حسب نوع الجوال و تجرب مرة أخرى.',
      en: 'Please try to reset your device\'s network settings ⚙️ and try again.'
    },
    tags: ['network', 'reset']
  },
  {
    id: 'g83',
    category: Category.Global,
    title: { ar: 'S217 - إلغاء رقم (التطبيق)', en: 'S222 - Termination (App)' },
    content: { 
      ar: 'تقدر تطلب إلغاء رقمك من خلال تطبيق جوّي كالتالي:\n1- تطبيق جوّي. 📱\n2- المزيد.\n3- أجهزتي.\n4- اختار الرقم.\n5- إلغاء الرقم.\n6- اختار السبب و أكد الطلب.\nملحوظة: إذا كان عندك رقم واحد فقط في الحساب، ياليت تتواصل معنا لمساعدتك.',
      en: 'You can directly terminate your number through the app📱 by following the below steps:\n1. Open the Jawwy app, and tap “More”.\n2. Scroll down to Device, and tap your number.\n3. Select “Terminate Number” from the shown list.\n\nNote: If you have only one number in your account, you need to contact us to terminate it for you.'
    },
    tags: ['termination']
  },
  {
    id: 'g84',
    category: Category.Global,
    title: { ar: 'S219 - إلغاء رقم (الموقع)', en: 'S224 - Termination (Website)' },
    content: { 
      ar: 'تقدر تطلب إلغاء رقمك من خلال موقع جوّي كالتالي:\n1- ادخل على حسابك في موقع جوّي: https://sso.jawwy.sa/ssoLogin\n2- أجهزتي.\n3- اختار الرقم.\n4- إلغاء الرقم.\n5- اختار السبب و أكد الطلب.\nملحوظة: إذا كان عندك رقم واحد فقط في الحساب، ياليت تتواصل معنا لمساعدتك.',
      en: 'If you don\'t have the app, you can still terminate your number directly through your account on the website by following the below steps:\n1. Click here https://www.jawwy.sa/en/personal-area/devices\n2. Click the number, and select “Terminate Number”.\n\nNote: If you have only one number in your account, you need to contact us to terminate it for you.'
    },
    tags: ['termination']
  },
  {
    id: 'g85',
    category: Category.Global,
    title: { ar: 'S226 - تضرر من انقطاع عام', en: 'S225 - Outage Impact' },
    content: { 
      ar: 'نعتذر لك على اللي حاصل معاك🙏😢. فريقنا يعمل جاهدا في الوقت الحالي على حل هذه الاشكاليه وإن شاء الله بالكثير نهاية اليوم بتتحل الإشكاليه.',
      en: 'We do really apologize🙏 😢for any inconvenience you might have, our teams are working hard to get everything up and running maximum by the end of today.'
    },
    tags: ['outage']
  },
  {
    id: 'g86',
    category: Category.Global,
    title: { ar: 'S227 - منشور عام (جديد)', en: 'S228 - Public Post (New)' },
    content: { 
      ar: 'عشان أقدر أساعدك بشكل أفضل و لحماية خصوصية بياناتك و لا عليك أمر تزودنا برقم الجوال في الخاص.🧡',
      en: 'In order to assist you better and to protect your data privacy, please provide us with the mobile number in the private messages.🧡'
    },
    tags: ['public']
  },
  {
    id: 'g87',
    category: Category.Global,
    title: { ar: 'S229 - منشور عام (معلق)', en: 'S230 - Public Post (Pending)' },
    content: { 
      ar: 'مقدرين صبرك معنا🙏، تم التواصل معك و الرد على رسالتك في الخاص😊.',
      en: 'We appreciate your patience🙏. We have responded to your message in private.😊'
    },
    tags: ['public']
  },
  {
    id: 'g88',
    category: Category.Global,
    title: { ar: 'S231 - تأخر شحن البنك', en: 'S232 - Bank Recharge Delay' },
    content: { 
      ar: 'عزيزي "اسم العميل"، يؤسفنا اللي صار معك🙏😢. أحب أوضح إن ممكن يحصل تأخير في مثل عمليات شحن الرصيد هذه عشان ينعكس المبلغ في رصيدك الأساسي.',
      en: 'Dear “Customer’s name”, we are sorry to hear that🙏😢, however, a delay may occur in such recharge transactions for the amount to reflect in your main balance.'
    },
    tags: ['recharge', 'delay']
  },
  {
    id: 'g89',
    category: Category.Global,
    title: { ar: 'S233 - VoLTE/WIFI Calling', en: 'S234 - VoLTE/WIFI Calling' },
    content: { 
      ar: 'عزيزي،  خدمات ال VoLTE و مكالمات الواي فاي متوفره حاليا في جوّي الاصدار الجديد 2.0 وقريبا ستتوفر الخدمات لجميع عملاء جوّي.',
      en: 'Dear,  the VoLTE & WIFI Calling services are available in Jawwy 2.0 version and soon will be available for all jawwy customers.'
    },
    tags: ['volte', 'wifi_calling']
  },
  {
    id: 'g90',
    category: Category.Global,
    title: { ar: 'S231 - إعدادات التجوال المحلي', en: 'S236 - Local Roaming Setting' },
    content: { 
      ar: 'و عليكم السلام و رحمة الله و بركاته، حيّاك الله أخوي و شكراً لتواصلك معنا في جوّي من stc🧡 و أحب أوضح إن تغطية جوّي هي نفس تغطية stc القوية، و إذا كنت في منطقة ما فيها تغطية stc، تقدر تستفيد من ميزة التجوال المحلي و تشبك على شبكة موبايلي أو زين المتاحة في منطقتك عشان تقدر تتصل و تستخدم البيانات بكل سهولة.\nو خطوات تفعيل التجوال المحلي هي:\n1- الإعدادات. ⚙️\n2- خلوي/اتصال.\n3- اختيار الشبكة.\n4- قفل "تلقائي".\n5- اختار شبكة stc أو موبايلي أو زين المتاحة في منطقتك.\n6- تأكد من تفعيل "تجوال البيانات".',
      en: 'To adjust your device\'s setting to connect automatically and use the Local Roaming service where the coverage is not available at your location, please do these steps.'
    },
    tags: ['roaming', 'settings']
  },
  {
    id: 'g91',
    category: Category.Global,
    title: { ar: 'S237 - الرسائل الدعائية', en: 'S238 - SMS Ads' },
    content: { 
      ar: 'بالنسبة للرسائل الدعائية:\nلمعرفة عدد الجهات المحظورة، أرسل رسالة فارغة للرقم 801001.\nلحظر مرسل محدد، أرسل اسم المرسل للرقم 801001.🚫',
      en: 'As for the Advertising SMS:\nTo know the number of blocked senders, send a blank SMS to 801001.\nTo block a specific sender, send the sender\'s name to 801001🚫'
    },
    tags: ['sms', 'ads']
  },
  {
    id: 'g92',
    category: Category.Global,
    title: { ar: 'S239 - بلاغ رسائل تجسس', en: 'S240 - Spam SMS' },
    content: { 
      ar: 'في حال الإبلاغ عن الرسائل الخاصة بالإختلاس والتجسس والإزعاج ياليت تعيد توجيه الرسالة اللي استلمتها للرقم 330330',
      en: 'To report the spam SMS, you need to redirect the same SMS to the number 330330'
    },
    tags: ['spam']
  },
  {
    id: 'g93',
    category: Category.Global,
    title: { ar: 'S243 - كومبو 60', en: 'S244 - Combo 60' },
    content: { 
      ar: 'كومبو 60 يجي معه 5 جيجا بيانات محلية و 500 دقيقة محلية بالإضافة إلى 5 جيجا سوشال، كل هذه المميزات بصلاحية 28 يوم مقابل 60 ريال فقط.',
      en: 'The Combo 60 includes 5 GB of National Data, 5 GB Social, and 500 National minutes, valid for 28 days for only 60 SAR.'
    },
    tags: ['combo', '60']
  },
  {
    id: 'g94',
    category: Category.Global,
    title: { ar: 'S248 - طلب مدفوع و ملغي', en: 'S247 - Paid & Cancelled Order' },
    content: { 
      ar: 'بالنسبة للطلب الملغي، لا تشيل هم راح يتم إعادة المبلغ💸 بشكل تلقائي لبطاقتك والعملية راح تاخذ حتى 10 أيام.',
      en: 'For your cancelled order, don\'t worry the amount will be refunded automatically💸 and will take 10 days from the date/time of order cancellation.💸'
    },
    tags: ['refund']
  },
  {
    id: 'g95',
    category: Category.Global,
    title: { ar: 'S250 - طلب متأخر', en: 'S249 - Delayed order' },
    content: { 
      ar: 'نعتذر عن اللي صاير معك بخصوص تأخر طلبك 🙏😢وإن شاء راح نساعدك عشان تستلمه وما يصير خاطرك إلا طيب',
      en: 'We are so sorry your order has been delayed🙏😢, but rest assured we will be providing you with all the support you need to keep track of your package.'
    },
    tags: ['delay']
  },
  {
    id: 'g96',
    category: Category.Global,
    title: { ar: 'S251 - خدمة أرقامي', en: 'S252 - Argami Service' },
    content: { 
      ar: 'و لا عليك أمر تزودنا بصورة للشاشة من قائمة أرقامي في تطبيق هيئة الاتصال و اللي يظهر لك فيها كل الأرقام المسجلة في هويتك/إقامتك.',
      en: 'Please provide us with a screenshot from the Argami list from CST APP that shows all the numbers registered in your ID/Iqama.'
    },
    tags: ['argami']
  },
  {
    id: 'g97',
    category: Category.Global,
    title: { ar: 'S245 - تغيير كلمة المرور', en: 'S258 - Change Password' },
    content: { 
      ar: 'تقدر تغيّر كلمة المرور لحسابك في جوّي من خلال الخطوات التالية:\n1- ادخل على صفحة تسجيل الدخول: https://sso.jawwy.sa/ssoLogin\n2- اضغط على "نسيت كلمة المرور؟".\n3- أدخل بريدك الإلكتروني المسجل في جوّي.\n4- بيوصلك رابط على إيميلك لإعادة تعيين كلمة المرور.\n5- اضغط على الرابط و أدخل كلمة المرور الجديدة و أكدها.',
      en: 'You can change your password by following these steps:\n\n1- Go to the login page on our website: https://sso.jawwy.sa/ssoLogin\n2- Enter your account email and click "Next".\n3- Click "Forgot password?" and a password reset link will be sent to your email.'
    },
    tags: ['password']
  },
  {
    id: 'g98',
    category: Category.Global,
    title: { ar: 'S259 - أجهزة الشريحة المدمجة', en: 'S260 - eSIM Devices' },
    content: { 
      ar: 'هذه هي الأجهزة📱 اللي تدعم شريحة جوّي المدمجة:😊\nأجهزة آبل® آيفون 11 و أعلى، و بعض أجهزة الآيباد، و أجهزة سامسونج جالاكسي نوت 20 و إس 21.',
      en: 'Here are the devices📱 that support Jawwy eSIM:😊\nApple® iPhone 11 and higher, some iPad devices, and Samsung Galaxy Note 20 and S21.'
    },
    tags: ['esim', 'devices']
  },
  {
    id: 'g99',
    category: Category.Global,
    title: { ar: 'S249 - تسجيل حساب جديد', en: 'S262 - Register Account' },
    content: { 
      ar: 'تقدر تسجل حساب جديد في جوّي من خلال الخطوات التالية:\n1- ادخل على صفحة تسجيل الدخول: https://sso.jawwy.sa/ssoLogin\n2- اضغط على "سجل الآن!".\n3- أدخل بياناتك المطلوبة (الاسم، البريد الإلكتروني، كلمة المرور).\n4- بيوصلك رابط تفعيل على إيميلك.\n5- اضغط على الرابط لتفعيل حسابك و البدء في استخدامه.',
      en: 'The steps for creating an account on our website are very simple:\n\n1- Go to the following link: https://sso.jawwy.sa/ssoLogin\n2- Enter an email that has not been previously used in Jawwy and click "Next".\n3- Complete the required information and your account will be created successfully.'
    },
    tags: ['register']
  },
  {
    id: 'g100',
    category: Category.Global,
    title: { ar: 'S263 - إلغاء طلب', en: 'S264 - Cancel Order' },
    content: { 
      ar: 'تقدر تلغي طلبك بسهولة من خلال تسجيل الدخول على حسابك اللي طلبت منه على هذا الرابط: https://www.jawwy.sa/ar/personal-area/orders',
      en: 'You can cancel your order easily by logging in to your account used to place the order through this link: https://www.jawwy.sa/en/personal-area/orders'
    },
    tags: ['cancel']
  },
  {
    id: 'g101',
    category: Category.Global,
    title: { ar: 'S265 - استعادة اسم المستخدم', en: 'S266 - Restore Username' },
    content: { 
      ar: 'تقدر تستعيد اسم المستخدم/الإيميل من خلال هذا الرابط: https://sso.jawwy.sa/forgotUsername',
      en: 'In case you forgot your username/email, you can restore it through this link: https://sso.jawwy.sa/forgotUsername'
    },
    tags: ['username']
  },
  {
    id: 'g102',
    category: Category.Global,
    title: { ar: 'S267 - عدد الشرائح', en: 'S268 - SIMs Capacity' },
    content: { 
      ar: 'بشكل عام الحد المسموح لإصدار أرقام جوّي هو: مواطن سعودي (20 مفوتر و 10 مسبق دفع)، مقيم (8 مفوتر و 2 مسبق دفع).',
      en: 'Generally, the maximum limit for issuing Jawwy numbers is: Saudi Citizens (20 Postpaid and 10 Prepaid), Expats (8 Postpaid and 2 Prepaid).'
    },
    tags: ['capacity']
  },
  {
    id: 'g103',
    category: Category.Global,
    title: { ar: 'S269 - مقاطع صوتية/فيديو', en: 'S270 - Audio/Video' },
    content: { 
      ar: 'عذرًا عزيزي عشان المحادثة لا تدعم مقاطع الفيديو والرسائل الصوتية🚫، و لا عليك أمر تزودنا بالتفاصيل كتابة.',
      en: 'We are sorry, dear as the chat does not support videos and voice messages🚫, please provide us with the details in writing.'
    },
    tags: ['chat']
  },
  {
    id: 'g104',
    category: Category.Global,
    title: { ar: 'S271 - رابط توثيق الشريحة', en: 'S272 - Authentication Link' },
    content: { 
      ar: 'عزيزي، ممكن تعيد التوثيق على رقمك من خلال هذا الرابط: https://dc.jawwy.sa/customer-fingerprint-update و إن شاء الله تضبط معك.',
      en: 'Dear, you can authenticate your number through this link: https://dc.jawwy.sa/customer-fingerprint-update?lang=en and hopefully, it will work with you.'
    },
    tags: ['auth']
  },
  {
    id: 'g105',
    category: Category.Global,
    title: { ar: 'S273 - عروض خاصة (CVM)', en: 'S274 - CVM Offers' },
    content: { 
      ar: 'عزيزي "اسم العميل"، هذه العروض الخاصة تكون لبعض العملاء، و لا يهمك عشان تقدر تحصّل عروض مشابهة في المرات الجاية.',
      en: 'Dear -Customer\'s Name-, these special offers are for some subscribers, however, you may receive similar offers next time.'
    },
    tags: ['offers']
  },
  {
    id: 'g106',
    category: Category.Global,
    title: { ar: 'S275 - البريد الصوتي', en: 'S276 - Voicemail' },
    content: { 
      ar: 'البريد الصوتي خدمة اشتراك مجانية، و بالنسبة لسماع رسائل البريد الصوتي من خلال الاتصال على رقم 955 بتكلفة 70 هللة للدقيقة.',
      en: 'Voicemail is a Free subscription service, however, listening to your voice mail by dialing 955 is charged 70 Halala per minute.'
    },
    tags: ['voicemail']
  },
  {
    id: 'g107',
    category: Category.Global,
    title: { ar: 'S277 - تحويل المكالمات', en: 'S278 - Call Forwarding' },
    content: { 
      ar: 'تحويل المكالمات😊 هي خدمة اشتراك عبارة عن تحويل المكالمات الواردة لأي رقم آخر داخل أو خارج المملكة.',
      en: 'The Call Forwarding service 😊 enables you to forward or redirect your incoming calls to any other alternate number inside the Kingdom or while roaming.'
    },
    tags: ['call_forwarding']
  },
  {
    id: 'g108',
    category: Category.Global,
    title: { ar: 'S279 - Deezer Ar', en: 'S280 - Deezer' },
    content: { 
      ar: 'Deezer هو خدمة استماع للأغاني و الموسيقى أونلاين. يمديك تسمع لأغاني عربية و أجنبية من خلال تطبيقهم.',
      en: 'Deezer is an online music streaming service. It allows users to listen to Arabic and foreign music through their app.'
    },
    tags: ['deezer']
  },
  {
    id: 'g109',
    category: Category.Global,
    title: { ar: 'S281 - موجود إكسترا', en: 'S282 - Mawjood Extra' },
    content: { 
      ar: 'الخدمة اللي متوفرة عندنا هي موجود المجانية فقط. بالنسبة لموجود إكسترا فهي غير متاحة في جوّي😢.',
      en: 'We only have the Free Mawjood service. As for Mawjood Extra, it is not available in Jawwy😢.'
    },
    tags: ['mawjood']
  },
  {
    id: 'g110',
    category: Category.Global,
    title: { ar: 'S283 - المكالمات الجماعية', en: 'S284 - Conference Call' },
    content: { 
      ar: 'المكالمات الجماعية هي خدمة مجانية مفعلة مسبقًا على كل شريحة جوّي و ما تحتاج رموز مختصرة للاشتراك فيها.',
      en: 'Conference Calls service is free and pre-activated on each Jawwy SIM, it doesn\'t need shortcodes to subscribe to it.'
    },
    tags: ['conference_call']
  },
  {
    id: 'g111',
    category: Category.Global,
    title: { ar: 'S287 - بناء الباقة المرنة', en: 'S288 - Flexible Plan (Build)' },
    content: { 
      ar: 'الباقة المرنة في جوّي للاستخدام المحلي فقط و هي عبارة عن باقة مكونة من دقائق و بيانات قابلة للمشاركة.',
      en: 'The flexible plan in Jawwy is for national use only, it consists of voice and data which can be shared.'
    },
    tags: ['flexible_plan']
  },
  {
    id: 'g112',
    category: Category.Global,
    title: { ar: 'S289 - ترقية/تخفيض الباقة المرنة', en: 'S290 - Flexible Plan (Up/Down)' },
    content: { 
      ar: 'بالنسبة لترقية أو تخفيض الباقة المرنة يكون وقت ما تحب خلال فترة صلاحيتها فقط.',
      en: 'Concerning the upgrade or downgrade of the flexible plan, it can be at any time you wish during the plan validity only.'
    },
    tags: ['flexible_plan']
  },
  {
    id: 'g113',
    category: Category.Global,
    title: { ar: 'S291 - إلغاء التجديد التلقائي للباقة المرنة', en: 'S292 - Flexible Plan (Cancel Auto)' },
    content: { 
      ar: 'تقدر بسهولة تلغي التجديد التلقائي للباقة المرنة من خلال تطبيق جوّي، بعدين "باقتي".',
      en: 'You can easily cancel the auto-renewal of the flexible plan by following steps in Jawwy app, tap "My Plan".'
    },
    tags: ['flexible_plan']
  },
  {
    id: 'g114',
    category: Category.Global,
    title: { ar: 'S295 - عطل stc pay', en: 'S296 - stc pay Outage' },
    content: { 
      ar: 'ياليت تتواصل مع خدمة عملاء stc pay على الرقم 920011444 او الرقم 8001180008.',
      en: 'Please contact stc pay customer service on their toll number: 920011444 or 8001180008.'
    },
    tags: ['stcpay']
  },
  {
    id: 'g115',
    category: Category.Global,
    title: { ar: 'S297 - احتساب الدقائق/البيانات', en: 'S298 - Charging Units' },
    content: { 
      ar: 'طريقة احتساب الدقائق المحلية تكون بالـ 30 ثانية للمكالمات المحلية. أما احتساب البيانات المحلية يكون بالـ 1 ميجابايت.',
      en: 'The charging unit for local minutes is per 30 seconds for the local calls. While charging the local data is per 1 MB.'
    },
    tags: ['billing']
  },
  {
    id: 'g116',
    category: Category.Global,
    title: { ar: 'S300 - تصعيد للمشرف', en: 'S299 - Escalation to SV' },
    content: { 
      ar: 'نعتذر على الي حاصل معك🙏 وان شاء الله راح ارفع لك طلب للتواصل معكم من قبل مشرف الفترة.',
      en: 'We are sorry to hear that🙏, I will raise a request for you to be contacted by a supervisor.'
    },
    tags: ['escalation']
  },
  {
    id: 'g117',
    category: Category.Global,
    title: { ar: 'S306 - شراء شريحة عادية جديدة - مسبق دفع', en: 'S305 - Prepaid SIM Purchase' },
    content: { 
      ar: 'تقدر تشتري💸 شريحة عادية جديدة من جوّي بسهولة من خلال متجرنا الالكتروني.',
      en: 'You can buy💸 your New Jawwy Physical SIM by following the below simple steps through our online shop.'
    },
    tags: ['purchase']
  },
  {
    id: 'g118',
    category: Category.Global,
    title: { ar: 'S308 - صيانة الموقع (شراء)', en: 'S307 - Maintenance (Purchase)' },
    content: { 
      ar: 'يوجد حاليًا صيانة على موقع جوّي و اللي تسبب في إغلاق عمليات الطلب الخاصة بشرائح جوّي.',
      en: 'Currently, there is maintenance on Jawwy’s website which caused the closure of all online purchases.'
    },
    tags: ['maintenance']
  },
  {
    id: 'g119',
    category: Category.Global,
    title: { ar: 'S310 - صيانة الموقع (نقل ملكية)', en: 'S309 - Maintenance (Transfer)' },
    content: { 
      ar: 'يوجد حاليًا صيانة على موقع جوّي و اللي تسبب في إغلاق عمليات نقل الملكية.',
      en: 'Currently, there is maintenance on Jawwy’s website which caused the closure of all ownership transfers.'
    },
    tags: ['maintenance']
  },
  {
    id: 'g120',
    category: Category.Global,
    title: { ar: 'S312 - صيانة الموقع (إعادة تفعيل)', en: 'S311 - Maintenance (Reactivation)' },
    content: { 
      ar: 'يوجد حاليًا صيانة على موقع جوّي و اللي تسبب في إغلاق عمليات إعادة تفعيل الأرقام.',
      en: 'Currently, there is maintenance on Jawwy’s website which caused the closure of all numbers reactivation.'
    },
    tags: ['maintenance']
  },
  {
    id: 'g121',
    category: Category.Global,
    title: { ar: 'S314 - صيانة الموقع (بديلة)', en: 'S313 - Maintenance (Replacement)' },
    content: { 
      ar: 'في الوقت الحالي بسبب الصيانة، تقدر فقط تشتري شريحة بديلة عادية من الفروع.',
      en: 'Currently, due to the existing maintenance, you can only get a Physical Replacement SIM from the nearest branch.'
    },
    tags: ['maintenance']
  },
  {
    id: 'g122',
    category: Category.Global,
    title: { ar: 'S316 - شريحة 30 إكسترا', en: 'S315 - SIM 30 Extra' },
    content: { 
      ar: 'شريحة جوّي 30 إكسترا العادية الجديدة🙂 يجي فيها 1 جيجا بيانات و 1 جيجا سوشال بالإضافة إلى 100 دقيقة.',
      en: 'Jawwy SIM 30 Extra is🙂 a prepaid SIM that includes 1 GB of National Data, 1 GB of Social, and 100 National minutes.'
    },
    tags: ['sim', '30_extra']
  },
  {
    id: 'g123',
    category: Category.Global,
    title: { ar: 'S318 - شريحة 60', en: 'S317 - SIM 60' },
    content: { 
      ar: 'شريحة جوّي 60 العادية الجديدة يجي فيها 5 جيجا بيانات و 5 جيجا سوشال بالإضافة إلى 500 دقيقة.',
      en: 'Jawwy SIM 60 is a prepaid SIM that includes 5 GB of National Data, 5 GB of Social, and 500 National minutes.'
    },
    tags: ['sim', '60']
  },
  {
    id: 'g124',
    category: Category.Global,
    title: { ar: 'S320 - شريحة 30', en: 'S319 - SIM 30' },
    content: { 
      ar: 'شريحة جوّي 30 هي شريحة هايبرد و يجي فيها 1 جيجا بيانات محلية بالإضافة إلى 100 دقيقة محلية.',
      en: 'Jawwy SIM 30 is a hybrid SIM that includes a combo of 1 GB of data and 100 Free minutes.'
    },
    tags: ['sim', '30']
  },
  {
    id: 'g125',
    category: Category.Global,
    title: { ar: 'S322 - كومبو 30', en: 'S321 - Combo 30' },
    content: { 
      ar: 'كومبو 30 يجي معه 1 جيجا بيانات محلية و 100 دقيقة محلية، هذه المميزات بصلاحية 30 يوم مقابل 30 ريال.',
      en: 'The Combo 30 includes 1 GB of National Data, and 100 National minutes, valid for 30 days for only 30 SAR.'
    },
    tags: ['combo', '30']
  },
  {
    id: 'g126',
    category: Category.Global,
    title: { ar: 'S324 - شريحة 70', en: 'S323 - SIM 70' },
    content: { 
      ar: 'شريحة جوّي 70 هي شريحة هايبرد و يجي فيها 10 جيجا بيانات محلية بالإضافة إلى 5 جيجابايت سوشال و 500 دقيقة.',
      en: 'Jawwy SIM 70 is a hybrid SIM that includes 10 GB National Data, 5 GB for social, and 500 National minutes.'
    },
    tags: ['sim', '70']
  },
  {
    id: 'g127',
    category: Category.Global,
    title: { ar: 'S326 - شريحة 150', en: 'S325 - SIM 150' },
    content: { 
      ar: 'شريحة جوّي 150 العادية/المدمجة هي شريحة هايبرد و يجي فيها 50 جيجا بيانات محلية و 3000 دقيقة محلية.',
      en: 'Jawwy SIM/eSIM 150 is hybrid that includes 50 GB of National Data, and 3000 National minutes.'
    },
    tags: ['sim', '150']
  },
  {
    id: 'g128',
    category: Category.Global,
    title: { ar: 'S328 - شريحة 200', en: 'S327 - SIM 200' },
    content: { 
      ar: 'شريحة جوّي 200 هي شريحة هايبرد و يجي فيها 97 جيجا بيانات محلية و دقائق محلية لا محدودة.',
      en: 'Jawwy SIM 200 is a hybrid SIM that includes 97 GB of National Data, and Unlimited National minutes.'
    },
    tags: ['sim', '200']
  },
  {
    id: 'g129',
    category: Category.Global,
    title: { ar: 'S339 - كومبو 100', en: 'S340 - Combo 100' },
    content: { 
      ar: 'كومبو 100 يجي معه 30 جيجا بيانات محلية و 25 جيجابايت سوشال بالإضافة إلى 1500 دقيقة محلية.',
      en: 'The Combo 100 includes 30 GB of National Data, 25 GB Social Data in addition to 1500 National minutes.'
    },
    tags: ['combo', '100']
  },
  {
    id: 'g130',
    category: Category.Global,
    title: { ar: 'S350 - إزالة رقم 2.0', en: 'S351 - Unjoin 2.0' },
    content: { 
      ar: 'في حال حذف رقم من حساب فيه أكثر من رقم، راح تفقد جميع المميزات الموجودة على الرقم المحذوف.',
      en: 'If you are removing a number from an account that has more than one number, you will lose all the data and voice benefits.'
    },
    tags: ['unjoin']
  },
  {
    id: 'g131',
    category: Category.Global,
    title: { ar: 'S351 - فريق التسويق', en: 'S352 - Marketing Team' },
    content: { 
      ar: 'راح نرسال طلبك إلى الفريق المختص وراح يتم التواصل معك في حالة استيفاء طلبك لمتطلباتهم 🙏',
      en: 'We will submit your request to the concerned team and they will come back to you in case your request fulfills their requirements🙏'
    },
    tags: ['marketing']
  },
  {
    id: 'g132',
    category: Category.Global,
    title: { ar: 'S353 - أرقام stc ملغاة', en: 'S354 - stc Terminated MSISDNs' },
    content: { 
      ar: 'عزيزي، الواضح من النظام إن الرقم غير فعال بسبب التوثيق، و تحتاج فقط زيارة أقرب فرع.',
      en: 'Dear, as per the system, your number is inactive due to authentication reasons, and you only need to visit the nearest branch.'
    },
    tags: ['termination']
  },
  {
    id: 'g133',
    category: Category.Global,
    title: { ar: 'S355 - أرقام غير stc ملغاة', en: 'S356 - non-stc Terminated MSISDNs' },
    content: { 
      ar: 'عزيزي، الواضح في النظام إن الرقم غير فعال بسبب التوثيق، و بخصوص إمكانية إعادة تفعيله، تقدر تقدم طلبك من خلالنا.',
      en: 'Dear, as per the system, your number is inactive due to authentication reasons, and for the possibility of reactivating it, you only need to raise the request from our side.'
    },
    tags: ['termination']
  },
  {
    id: 'g134',
    category: Category.Global,
    title: { ar: 's357 - صيانة (نقل ملكية)', en: 's358 - Maintenance (Transfer)' },
    content: { 
      ar: 'بخصوص عملية نقل ملكية الرقم، نعتذر منكم حاليا يوجد تحديث على النظام، ياليت تتواصل معنا في وقت لاحق.',
      en: 'Regarding number ownership transfer, we are sorry, there is a maintenance in our system, please contact us later.'
    },
    tags: ['maintenance']
  },
  {
    id: 'g135',
    category: Category.Global,
    title: { ar: 's360 - صيانة (إعادة تفعيل)', en: 's359 - Maintenance (Reactivation)' },
    content: { 
      ar: 'بخصوص إمكانية إعادة تفعيل رقمك، نعتذر منكم حاليا يوجد تحديث على النظام، ياليت تتواصل معنا في وقت لاحق.',
      en: 'Regarding the possibility of your number reactivation, we are sorry, there is a maintenance in our system, please contact us later.'
    },
    tags: ['maintenance']
  },
  {
    id: 'g136',
    category: Category.Global,
    title: { ar: 'S361 - شراء شريحة عادية رقم جديد (جوّي 2.0)', en: 'S362 - Buy Physical SIM (2.0)' },
    content: { 
      ar: 'تقدر تشتري شريحة (عادية) جديدة برقم جديد من جوّي بسهولة من خلال متجرنا الالكتروني.',
      en: 'You can buy a New Jawwy (Physical) SIM with a new number by following the below simple steps.'
    },
    tags: ['purchase', '2.0']
  },
  {
    id: 'g137',
    category: Category.Global,
    title: { ar: 'S363 - شراء شريحة عادية تغيير باقة (جوّي 2.0)', en: 'S364 - Migration (2.0)' },
    content: { 
      ar: 'لشراء شريحة (عادية) مع الاحتفاظ برقمك و تغيير باقته إلى جوّي فالخطوات كالتالي.',
      en: 'You can buy a (Physical) SIM while transferring your mobile plan to Jawwy by following simple steps.'
    },
    tags: ['migration', '2.0']
  },
  {
    id: 'g138',
    category: Category.Global,
    title: { ar: 'S365 - شراء شريحة عادية مشغل آخر (جوّي 2.0)', en: 'S366 - MNP (2.0)' },
    content: { 
      ar: 'لشراء شريحة (عادية) مع تحويل رقمك من مشغل آخر إلى جوّي، فالخطوات كالتالي.',
      en: 'Transferring your number to Jawwy is very easy as follows through our online shop.'
    },
    tags: ['mnp', '2.0']
  },
  {
    id: 'g139',
    category: Category.Global,
    title: { ar: 'S367 - شراء شريحة مدمجة رقم جديد (جوّي 2.0)', en: 'S368 - Buy eSIM (2.0)' },
    content: { 
      ar: 'تقدر تشتري شريحة (مدمجة) برقم جديد من خلال الخطوات التالية في المتجر.',
      en: 'Buying a Jawwy (eSIM) with a new number is easy by following the steps in our shop.'
    },
    tags: ['esim', '2.0']
  },
  {
    id: 'g140',
    category: Category.Global,
    title: { ar: 'S373 - مشاركة (موقع جوّي 2.0)', en: 'S374 - Sharing (Portal 2.0)' },
    content: { 
      ar: 'يقدر مدير الحساب يشارك المميزات المحدودة فقط مع الأرقام اللي في نفس الحساب من موقعنا.',
      en: 'Sharing limited benefits is allowed for the Admin user only across numbers in the same account.'
    },
    tags: ['sharing', '2.0']
  },
  {
    id: 'g141',
    category: Category.Global,
    title: { ar: 'S379 - إهداء (تطبيق جوّي 2.0)', en: 'S380 - Gifting (App 2.0)' },
    content: { 
      ar: 'تقدر تهدي بعض الباقات لرقم جوّي آخر إذا كان في حساب مختلف من خلال تطبيق جوّي 2.0.',
      en: 'You can gift specific bundles to other subscribers in a different account through our app.'
    },
    tags: ['gifting', '2.0']
  },
  {
    id: 'g142',
    category: Category.Global,
    title: { ar: 'S381 - شراء باقة (موقع جوّي 2.0)', en: 'S382 - Buy Plan (Portal 2.0)' },
    content: { 
      ar: 'سهلناها عليك، تقدر تشتري أي باقة لرقمك من موقعنا بالخطوات التالية.',
      en: 'You can buy a new plan in Jawwy easily by following the steps through our website.'
    },
    tags: ['purchase', '2.0']
  },
  {
    id: 'g143',
    category: Category.Global,
    title: { ar: 'S385 - تفعيل الشريحة العادية (تطبيق جوّي 2.0)', en: 'S386 - Activation (App 2.0)' },
    content: { 
      ar: 'تقدر تفعل شريحتك العادية الجديدة فقط من خلال التطبيق بخطوات بسيطة.',
      en: 'You can activate your Jawwy Physical SIM only through the app by following simple steps.'
    },
    tags: ['activation', '2.0']
  },
  {
    id: 'g144',
    category: Category.Global,
    title: { ar: 'S389 - شحن الرصيد (موقع 2.0)', en: 'S390 - Recharge (Portal 2.0)' },
    content: { 
      ar: 'مع جوّي سهلنا عليك شحن رصيدك و رصيد صديقك بطرق متعددة عن طريق الموقع.',
      en: 'With Jawwy, your life is easy as we have several ways to recharge yours or a friend\'s.'
    },
    tags: ['recharge', '2.0']
  },
  {
    id: 'g145',
    category: Category.Global,
    title: { ar: 'S393 - إلغاء الرقم (موقع جوّي 2.0)', en: 'S394 - Termination (Portal 2.0)' },
    content: { 
      ar: 'تقدر تطلب إلغاء رقمك مباشرةً من حسابك في موقعنا من خلال إدارة الحساب.',
      en: 'You can terminate your number permanently through your account on the website.'
    },
    tags: ['termination', '2.0']
  },
  {
    id: 'g146',
    category: Category.Global,
    title: { ar: 'S397 - نقل الرقم لحساب آخر (موقع جوّي 2.0)', en: 'S398 - Move Number (Portal 2.0)' },
    content: { 
      ar: 'تقدر تنقل رقمك لحساب آخر أو تحوله إلى حساب جديد فقط من خلال موقعنا.',
      en: 'You can move/transfer a number to another account through the website.'
    },
    tags: ['move_number', '2.0']
  },
  {
    id: 'g147',
    category: Category.Global,
    title: { ar: 'S401 - توثيق ناجح', en: 'S402 - Auth Successful' },
    content: { 
      ar: 'شكرا لك ياغالي، الواضح انه تمت إعادة التوثيق بنجاح، ورقمك راح يشتغل خلال ال24 ساعه.',
      en: 'Thank you dear, the re-authenticated has been successfully and your number will be activated.'
    },
    tags: ['auth']
  },
  {
    id: 'g148',
    category: Category.Global,
    title: { ar: 'S403 - وقف بيع الشرائح', en: 'S404 - Suspension of Sales' },
    content: { 
      ar: 'عزيزي العميل، نعتذر على الازعاج، شراء شرائح جوّي الجديدة غير متوفر حاليًا.',
      en: 'Dear "customer", we sincerely apologize. Buying new Jawwy SIMs/eSIMs is currently unavailable.'
    },
    tags: ['suspension']
  },
  {
    id: 'g149',
    category: Category.Global,
    title: { ar: 'S407 - ذوي الاحتياجات الخاصة', en: 'S408 - Special Needs' },
    content: { 
      ar: 'عزيزي، يشرفنا تواصلك معنا و نحتاج تزويدنا بصورة بطاقة ذوي الاحتياجات الخاصة.',
      en: 'Dear, we are honoured. We kindly request a photo of the Special Needs Card.'
    },
    tags: ['special_needs']
  },
  {
    id: 'g150',
    category: Category.Global,
    title: { ar: 'S409 - أولوية الاستهلاك', en: 'S410 - Priority Consumption' },
    content: { 
      ar: 'عزيزي، أولوية الاستهلاك في جوّي عادةً تكون من الباقة اللي راح تنتهي مدة صلاحيتها الأول.',
      en: 'Dear, the priority consumption in Jawwy is usually from the plan which expires first.'
    },
    tags: ['consumption']
  },
  {
    id: 'g151',
    category: Category.Global,
    title: { ar: 'S411 - حظر الاستقبال الدولي', en: 'S412 - Block International' },
    content: { 
      ar: 'تقدر تحظر أو تفك حظر استقبال المكالمات و الرسائل الدولية على رقمك بسهولة من التطبيق.',
      en: 'You can easily block or unblock international incoming calls or SMS through the app.'
    },
    tags: ['block']
  },
  {
    id: 'g152',
    category: Category.Global,
    title: { ar: 'S413 - روابط التحميل', en: 'S414 - App Links' },
    content: { 
      ar: 'عزيزي، تطبيق جوّي 2.0 الجديد متوفر فقط من خلال هذه الروابط: https://app.jawwy.sa',
      en: 'Dear, the new Jawwy 2.0 app is only available for download through these links.'
    },
    tags: ['links']
  },
  {
    id: 'g153',
    category: Category.Global,
    title: { ar: 'S416 - تتبع الطلب (جوّي 2.0)', en: 'S415 - Track Order (2.0)' },
    content: { 
      ar: 'مرحبا أخوي 🤩 تقدر تتابع طلبك بسهولة من خلال موقعنا او تطبيق جوّي 2.0.',
      en: 'Hello dear 🙂, you can easily track your order through our website or Jawwy 2.0 app.'
    },
    tags: ['tracking', '2.0']
  },
  {
    id: 'g154',
    category: Category.Global,
    title: { ar: 'S418 - طلب شريحه بديلة (جوّي 2.0)', en: 'S417 - SIM Swap (2.0)' },
    content: { 
      ar: 'تقدر بسهولة تطلب شريحة بديلة مع توصيل مجاني من خلال متجرنا الالكتروني.',
      en: 'You can get a replacement SIM through free delivery via our online shop.'
    },
    tags: ['replacement', '2.0']
  },
  {
    id: 'g155',
    category: Category.Global,
    title: { ar: 'S420 - إلغاء طلب (جوّي 2.0)', en: 'S419 - Cancel Order (2.0)' },
    content: { 
      ar: 'تقدر تلغي طلبك بسهولة من خلال الدخول على حسابك من الموقع من تطبيق جوّي 2.0.',
      en: 'You can cancel your order easily by logging in to your account through website or app.'
    },
    tags: ['cancel', '2.0']
  },
  {
    id: 'g156',
    category: Category.Global,
    title: { ar: 'S423 - تصعيد خارج العمل', en: 'S424 - After-hours Escalation' },
    content: { 
      ar: 'نعتذر على الي حاصل معك🙏 وان شاء الله راح ارسل ايميل للتواصل معكم من قبل المشرف.',
      en: 'We are sorry to hear that🙏, I will send an email for you to be contacted by a supervisor.'
    },
    tags: ['escalation']
  },
  {
    id: 'g157',
    category: Category.Global,
    title: { ar: 'stcplay', en: 'stcplay' },
    content: { 
      ar: 'العب في البطولات و جمّع نقاط وخليك متصدر عشان جوائزنا تنتظرك، سجّل الآن في stc play.',
      en: 'Play in championships, earn points because our rewards are waiting for you. Register now.'
    },
    tags: ['stcplay']
  },
  {
    id: 'g158',
    category: Category.Global,
    title: { ar: 'TOO - متطلبات نقل الملكية', en: 'TOO - Requirements' },
    content: { 
      ar: 'ولا عليك امر تزودنا بالمتطلبات التالية وايضا تحتاج تزودنا بموافقتك على الشروط.',
      en: 'Regarding number ownership transfer, you should accept the below terms and provide requirements.'
    },
    tags: ['too', 'transfer']
  },
  {
    id: 'g159',
    category: Category.Global,
    title: { ar: 'TOO 1 - نقل ملكية الرقم', en: 'TOO 2 - Ownership Transfer' },
    content: { 
      ar: 'بخصوص عملية نقل ملكية الرقم، يحتاج المالك الحالي والمالك الجديد أنهم يزورو أقرب فرع🏪.',
      en: 'Regarding number ownership transfer, the current and new owner needs to visit the nearest branch🏪.'
    },
    tags: ['too', 'transfer']
  },
  {
    id: 'g160',
    category: Category.Global,
    title: { ar: 'باقة غير مستخدمة - تم الاستخدام', en: 'Unused Bundle - Has Usage' },
    content: { 
      ar: 'نعتذر منك يالغالي. حيث أنه يوجد استخدام على الباقة، ومن شروط الغاء باقة أن لا يكون عليها استخدام.',
      en: 'We apologize. As per the system, there is usage on the bundle; therefore, it cannot be refunded.'
    },
    tags: ['bundle', 'refund']
  },
  {
    id: 'g161',
    category: Category.Global,
    title: { ar: 'باقة غير مستخدمة - ملغاة', en: 'Unused Bundle - Cancelled' },
    content: { 
      ar: 'حابين نبلغك بأنه تم إلغاؤها بناءًا على طلبك واضفنا قيمتها كرصيد أساسي.',
      en: 'We would like to inform you that it has been cancelled and we added the amount as a balance.'
    },
    tags: ['bundle', 'cancelled']
  },
  {
    id: 'g162',
    category: Category.Global,
    title: { ar: 'Welcome Response', en: 'Welcome Response' },
    content: { 
      ar: 'عزيزي العميل، سعيدين بتواصلك معنا في جوّي من stc - سيتم الرد عليك خلال الـ10 دقائق القادمة.',
      en: 'Dear valued customer, thank you for contacting Jawwy from stc. You will be responded to within 10 minutes.'
    },
    tags: ['welcome']
  },
  {
    id: 'g163',
    category: Category.Global,
    title: { ar: 'S377 - تفعيل eSIM (iOS) 2.0', en: 'S161 - eSIM Activation (iOS)' },
    content: { 
      ar: 'خطوات إضافة الشريحة المدمجة لجهازك📱 بسيطة كالتالي:\n1- تأكد إن جهازك اللي يدعم الشريحة المدمجة تم تحديث نظام التشغيل حقه لآخر إصدار.\n2- تأكد من اتصالك بالإنترنت من خلال البيانات الخلوية أو الواي فاي.\n3- أدخل على "الإعدادات"⚙️ و إضغط "خلوي"، و بعدها "إضافة eSIM".\n4- قُم بمسح ضوئي لرمز الـ QR الي انت حملته.\n5- أخيراً قُم بتسمية شريحتك المدمجة كشريحة أساسية أو ثانوية حسب رغبتك و أكد العملية إضافة باقة الشريحة المدمجة.\nبعد اتمام الخطوات السابقة، تحتاج تحمّل تطبيق جوّي باستخدام بيانات شريحة جوّي و الدخول عليه لاتمام خطوات تفعيل الشريحة المدمجة بنجاح.\nولمعلومات أكثر هذا الرابط :  https://community.jawwy.sa/t5/%D8%A7%D8%B3%D8%AA%D9%84%D8%A7%D9%85-%D8%A7%D9%84%D8%B4%D8%B1%D9%8I%D8%AD%D8%A9-%D9%88%D8%A7%D9%84%D8%AA%D8%B3%D8%AC%D9%8A%D9%84/tkb-p/TKB_reciveandregister_ar/label-name/%D8%B4%D8%B1%D9%8I%D8%AD%D8%A9-esim?labels=%D8%B4%D8%B1%D9%8I%D8%AD%D8%A9-esim\nملحوظة: قد تختلف خطوات/مسميات إضافة الشريحة المدمجة من جهاز لآخر.',
      en: 'Adding the eSIM profile to your iPhone device📱 is very simple following the below steps:\n\n1- Make sure your eSIM-compatible device is updated to the latest OS version.\n2- Ensure you are connected to the internet through mobile data or Wifi.\n3- Go to “Settings⚙️”, select "Cellular", and then “Add Cellular Plan”.\n4- Scan the QR code of your eSIM which you have downloaded.\n5- Label your eSIM as a primary or secondary line as your preference to complete adding your eSIM profile successfully.'
    },
    tags: ['esim', 'activation']
  },
  {
    id: 'g164',
    category: Category.Global,
    title: { ar: 'S379 - ترقية eSIM 2.0', en: 'S163 - eSIM Upgrade' },
    content: { 
      ar: 'تقدر تشتري💸 شريحة مدمجة و ترقي باقتك الحالية من خلال الخطوات التالية:\n1. ادخل هنا🙂 https://www.jawwy.sa/ar/content/esim للدخول على القسم الخاص بشرائح جوّي المدمجة.\n2. اختر الشريحة الي تناسبك وبعدها إضغط اضف للسلة و استمر للدفع.\n3. راح يطلب منك النظام تعبي بياناتك الشخصية وعنوانك الوطني.\n4. في الأول يطلع لك خيار الاحتفاظ برقمك الحالي أو اختيار رقم جديد من جوّي. اختار "احتفظ برقم stc" عشان ترقي باقتك.\n5. أدخل رقم جوالك الحالي لاستلام رمز تحقق على جوالك لتأكيد طلب الترقية.📱\n6. بعدها بيتم إعادة تحويلك لمنصة نفاذ الوطني لتوثيق شريحتك.\n7. بعد التوثيق الناجح, رمز الـ QR الخاص فيك راح يظهر لك ويكون جاهز للتحميل.\nأيضاً بيوصلك رسالة نصية فيها رابط لتحميل رمز الـ QR الخاص فيك متى مابغيت.\nللاطلاع على معلومات أكثر، تفضل بزيارة هذا الرابط💳 : https://community.jawwy.sa/t5/%D8%A7%D8%B3%D8%AA%D9%84%D8%A7%D9%85-%D8%A7%D9%84%D8%B4%D8%B1%D9%8I%D8%AD%D8%A9-%D9%88%D8%A7%D9%84%D8%AA%D8%B3%D8%AC%D9%8I%D9%84/tkb-p/TKB_reciveandregister_ar/label-name/%D8%B4%D8%B1%D9%8I%D8%AD%D8%A9-esim?labels=%D8%B4%D8%B1%D9%8I%D8%AD%D8%A9-esim',
      en: 'You can upgrade your current plan to an eSIM by following the steps on our website.'
    },
    tags: ['esim', 'upgrade']
  },
  {
    id: 'g165',
    category: Category.Global,
    title: { ar: 'S381 - نقل رقم eSIM 2.0', en: 'S165 - eSIM MNP' },
    content: { 
      ar: 'تقدر تشتري💸 شريحة مدمجة و تنقل رقمك من مزود خدمة آخر من خلال الخطوات التالية:\n1. ادخل هنا🙂 https://www.jawwy.sa/ar/content/esim للدخول على القسم الخاص بشرائح جوّي المدمجة.\n2. اختر الشريحة الي تناسبك وبعدها إضغط اضف للسلة و استمر للدفع.\n3. راح يطلب منك النظام تعبي بياناتك الشخصية وعنوانك الوطني.\n4. في الأول يطلع لك خيار الاحتفاظ برقمك الحالي أو اختيار رقم جديد من جوّي. اختار "انقل رقمك الى جوّي" عشان تحول رقمك من مزود الخدمة الحالي اللي تختاره من القائمة المتاحة.\n5. أدخل رقم جوالك الحالي لاستلام رمز تحقق على جوالك لتأكيد طلب التحويل.📱\n6. بعدها بيتم إعادة تحويلك لمنصة نفاذ الوطني لتوثيق شريحتك.\n7. بعد التوثيق الناجح, رمز الـ QR الخاص فيك راح يظهر لك ويكون جاهز للتحميل.\nأيضاً بيوصلك رسالة نصية فيها رابط لتحميل رمز الـ QR الخاص فيك متى مابغيت.\nللاطلاع على معلومات أكثر، تفضل بزيارة هذا الرابط💳 : https://community.jawwy.sa/t5/%D8%A7%D8%B3%D8%AA%D9%84%D8%A7%D9%85-%D8%A7%D9%84%D8%B4%D8%B1%D9%8I%D8%AD%D8%A9-%D9%88%D8%A7%D9%84%D8%AA%D8%B3%D8%AC%D9%8I%D9%84/tkb-p/TKB_reciveandregister_ar/label-name/%D8%B4%D8%B1%D9%8I%D8%AD%D8%A9-esim?labels=%D8%B4%D8%B1%D9%8I%D8%AD%D8%A9-esim',
      en: 'You can transfer your number from another provider to a Jawwy eSIM through our website.'
    },
    tags: ['esim', 'mnp']
  },
  {
    id: 'g166',
    category: Category.Global,
    title: { ar: 'S383 - مشاركة 2.0 (التطبيق)', en: 'S167 - Sharing 2.0' },
    content: { 
      ar: 'تقدر تشارك باقتك المرنة (بيانات ودقائق) مع أرقامك الموجودة في نفس الحساب بكل سهولة من خلال الخطوات التالية:\n1. تطبيق جوّي. 📱\n2. الصفحة الرئيسية.\n3. اضغط على "مشاركة" الموجودة تحت الباقة المرنة.\n4. حدد الكمية لكل رقم.\n5. حفظ.',
      en: 'You can share your flexible plan benefits through the app.'
    },
    tags: ['sharing']
  },
  {
    id: 'g167',
    category: Category.Global,
    title: { ar: 'S385 - اهداء 2.0 (الموقع)', en: 'S169 - Gifting 2.0' },
    content: { 
      ar: 'تقدر تهدي🎁 باقة لرقم في جوّي إذا كان الرقم في حساب مختلف من خلال موقعنا كالتالي:\n1. ادخل على حسابك في موقع جوّي: https://sso.jawwy.sa/ssoLogin\n2. المتجر.\n3. اهداء.\n4. اختار الباقة الي تبيها.\n5. رقم مستقبل الهدية (اكتب الرقم الي تبي تهديه).\n6. شراء.',
      en: 'You can gift plans through the website.'
    },
    tags: ['gifting']
  },
  {
    id: 'g168',
    category: Category.Global,
    title: { ar: 'S387 - تفعيل eSIM (التطبيق) 2.0', en: 'S171 - eSIM Activation App' },
    content: { 
      ar: 'تقدر تفعّل شريحتك المدمجة من خلال تطبيق جوّي كالتالي:\n1- تطبيق جوّي. 📱\n2- المزيد.\n3- أجهزتي.\n4- اختار الرقم.\n5- تفعيل eSIM.\n6- اتبع الخطوات لتفعيل الشريحة على جهازك.',
      en: 'You can activate your eSIM through the app.'
    },
    tags: ['esim', 'activation']
  },
  {
    id: 'g169',
    category: Category.Global,
    title: { ar: 'S389 - إلغاء رقم (التطبيق) 2.0', en: 'S173 - Termination 2.0' },
    content: { 
      ar: 'تقدر تطلب إلغاء رقمك من خلال تطبيق جوّي كالتالي:\n1- تطبيق جوّي. 📱\n2- المزيد.\n3- أجهزتي.\n4- اختار الرقم.\n5- إلغاء الرقم.\n6- اختار السبب و أكد الطلب.\nملحوظة: إذا كان عندك رقم واحد فقط في الحساب، ياليت تتواصل معنا لمساعدتك.',
      en: 'You can terminate your number through the app.'
    },
    tags: ['termination']
  },
  {
    id: 'g170',
    category: Category.Global,
    title: { ar: 'S391 - نقل رقم لحساب آخر (التطبيق) 2.0', en: 'S175 - Move Number 2.0' },
    content: { 
      ar: 'تقدر تنقل رقمك لحساب آخر في جوّي من خلال تطبيق جوّي كالتالي:\n1- تطبيق جوّي. 📱\n2- المزيد.\n3- أجهزتي.\n4- اختار الرقم.\n5- نقل الرقم لحساب آخر.\n6- أدخل الإيميل الخاص بالحساب الآخر.\n7- أكد الطلب.',
      en: 'You can move your number to another account through the app.'
    },
    tags: ['move']
  },
  {
    id: 't1',
    category: Category.Tickets,
    title: { ar: 'TKT - Account Termination & Join', en: 'TKT - Account Termination & Join' },
    content: { 
      ar: 'Conversation # \n\nThe customer wants to unjoin this MSISDN: \n1st number ID: \n\nTo join it with this MSISDN: \nIn this email account: \n2nd number ID: \n\nInformed the customer about the losing benefits policy.',
      en: 'Conversation # \n\nThe customer wants to unjoin this MSISDN: \n1st number ID: \n\nTo join it with this MSISDN: \nIn this email account: \n2nd number ID: \n\nInformed the customer about the losing benefits policy.'
    },
    tags: ['termination', 'join']
  },
  {
    id: 't2',
    category: Category.Tickets,
    title: { ar: 'TKT - Account Termination & No Join', en: 'TKT - Account Termination & No Join' },
    content: { 
      ar: 'Conversation #\n\nThe customer wants to unjoin this MSISDN: \nID number: \n\nInformed the customer about the losing benefits policy.',
      en: 'Conversation #\n\nThe customer wants to unjoin this MSISDN: \nID number: \n\nInformed the customer about the losing benefits policy.'
    },
    tags: ['termination']
  },
  {
    id: 't3',
    category: Category.Tickets,
    title: { ar: 'TKT - authentication issue', en: 'TKT - authentication issue' },
    content: { 
      ar: 'Conversation #\n MSISDN:\n the customer faces an issue with the authentication\nScreenshot for the authentication error:\nScreenshot from Argami app: \nauthentication statues in utility tool:\ncontact number:',
      en: 'Conversation #\n MSISDN:\n the customer faces an issue with the authentication\nScreenshot for the authentication error:\nScreenshot from Argami app: \nauthentication statues in utility tool:\ncontact number:'
    },
    tags: ['auth']
  },
  {
    id: 't4',
    category: Category.Tickets,
    title: { ar: 'TKT - Can\'t Make Local Calls', en: 'TKT - Can\'t Make Local Calls' },
    content: { 
      ar: 'Conversation #\n\n The customer has a valid bundle with enough minutes allowance but can\'t make calls on this MSISDN:\n MSISDN: \n\nlast 4 digits of the Iqama/National ID:\n\nCustomer Name:\n TS:\n Since when?\n Issue is inside KSA or while roaming?\n Resync (Result is ........)\n To all numbers/operators or 1 number/operator? \n Call 900 and was able to hear the voice message? \n Can receive calls/SMS? \n If he has a data plan, does data work fine?\n Tried in another device? (Not applicable for eSIM)\nIn all places or 1 place?\n\n3 Fresh samples within 7 days\n\nContact details:',
      en: 'Conversation #\n\n The customer has a valid bundle with enough minutes allowance but can\'t make calls on this MSISDN:\n MSISDN: \n\nlast 4 digits of the Iqama/National ID:\n\nCustomer Name:\n TS:\n Since when?\n Issue is inside KSA or while roaming?\n Resync (Result is ........)\n To all numbers/operators or 1 number/operator? \n Call 900 and was able to hear the voice message? \n Can receive calls/SMS? \n If he has a data plan, does data work fine?\n Tried in another device? (Not applicable for eSIM)\nIn all places or 1 place?\n\n3 Fresh samples within 7 days\n\nContact details:'
    },
    tags: ['calls', 'outgoing']
  },
  {
    id: 't5',
    category: Category.Tickets,
    title: { ar: 'TKT - Can\'t Receive Calls', en: 'TKT - Can\'t Receive Calls' },
    content: { 
      ar: 'Conversation #\n\nThe customer can\'t receive calls.\n\nMSISDN: \n\nlast 4 digits of the Iqama/National ID:\n\nCustomer Name:\n\nItsOn status: \n\nTS:\n\nSince when?\n\nIssue is inside KSA or while roaming?\n\nFrom all numbers/operators or 1 number/operator?\n\nCan\'t receive SMS as well or only calls?\n\nTried in another device?\n\nIf he has a data plan, does data work fine or not?\n\nIf he has a data plan, can make calls?\n\nIn all places or 1 place?\n\nProvide 2 samples of numbers which called the customer\'s MSISDN and the calls\' date and time.\n\nContact number:',
      en: 'Conversation #\n\nThe customer can\'t receive calls.\n\nMSISDN: \n\nlast 4 digits of the Iqama/National ID:\n\nCustomer Name:\n\nItsOn status: \n\nTS:\n\nSince when?\n\nIssue is inside KSA or while roaming?\n\nFrom all numbers/operators or 1 number/operator?\n\nCan\'t receive SMS as well or only calls?\n\nTried in another device?\n\nIf he has a data plan, does data work fine or not?\n\nIf he has a data plan, can make calls?\n\nIn all places or 1 place?\n\nProvide 2 samples of numbers which called the customer\'s MSISDN and the calls\' date and time.\n\nContact number:'
    },
    tags: ['calls', 'incoming']
  },
  {
    id: 't6',
    category: Category.Tickets,
    title: { ar: 'TKT - Can\'t Use Local Data', en: 'TKT - Can\'t Use Local Data' },
    content: { 
      ar: 'Conversation # \n\nThe customer has a valid bundle with enough data allowance but can’t use data.\n\nMSISDN: \n\nLast four digits of ID:\n\nCustomer name: \n\nTS:\n\nSince when?\n\nResync (Result is ........)\n\nAPN Settings \n\nTried in another device?\n\nIf he has a valid call plan, can make calls?\n\nCan receive calls/SMS?\n\nIn all places or 1 place?\n\nContact number:',
      en: 'Conversation # \n\nThe customer has a valid bundle with enough data allowance but can’t use data.\n\nMSISDN: \n\nLast four digits of ID:\n\nCustomer name: \n\nTS:\n\nSince when?\n\nResync (Result is ........)\n\nAPN Settings \n\nTried in another device?\n\nIf he has a valid call plan, can make calls?\n\nCan receive calls/SMS?\n\nIn all places or 1 place?\n\nContact number:'
    },
    tags: ['data']
  },
  {
    id: 't7',
    category: Category.Tickets,
    title: { ar: 'TKT - Cash Refund', en: 'TKT - Cash Refund' },
    content: { 
      ar: 'Conversation # \n\nThe customer refused compensation offers and wants a cash refund.\n\nReason: \n\nMSISDN: \n\nlast 4 digits of the Iqama/National ID: \n\nCustomer name: \n\nOrder number: \n\nOrder status: Completed\n\nSapphire Dashboard status: \n\nInformed the customer about the refund form, IBAN must be for the same person, not relatives or friends. \n\nContact number:',
      en: 'Conversation # \n\nThe customer refused compensation offers and wants a cash refund.\n\nReason: \n\nMSISDN: \n\nlast 4 digits of the Iqama/National ID: \n\nCustomer name: \n\nOrder number: \n\nOrder status: Completed\n\nSapphire Dashboard status: \n\nInformed the customer about the refund form, IBAN must be for the same person, not relatives or friends. \n\nContact number:'
    },
    tags: ['refund']
  },
  {
    id: 't8',
    category: Category.Tickets,
    title: { ar: 'TKT - Coverage Issue', en: 'TKT - Coverage Issue' },
    content: { 
      ar: 'Conversation # \n\n The customer is facing a coverage issue in ONE location.\n\n MSISDN: \n\nlast 4 digits of the Iqama/National ID:\n\nCustomer Name:\n\n TS:\n Which service does the customer face an issue on Data/ Calls/Both?\n Since when?\n Issue with 4G or 5G?\n Issue location: Particular location/Everywhere?\n Resync (Result is ........)\n APN Settings (screenshot) \n Network Reset Settings\n Speed Test (screenshot) \n Screenshot of the Signal bars if it is not showing in other photos?\n Screenshot of the coverage map info?\n Tried in another device?\n Sample of failed calls when calling is affected: 3 Samples (MSISDNs / Date-Hours-Minutes)?\n Coverage Issue type: Indoor/Outdoor?\n If he has a valid call plan, can make calls?\n If he has a valid data plan, does it work fine?\n Can receive calls/SMS?\n\n Location coordinates from Google Maps: \n \n Alternative contact number:\n Phone number:',
      en: 'Conversation # \n\n The customer is facing a coverage issue in ONE location.\n\n MSISDN: \n\nlast 4 digits of the Iqama/National ID:\n\nCustomer Name:\n\n TS:\n Which service does the customer face an issue on Data/ Calls/Both?\n Since when?\n Issue with 4G or 5G?\n Issue location: Particular location/Everywhere?\n Resync (Result is ........)\n APN Settings (screenshot) \n Network Reset Settings\n Speed Test (screenshot) \n Screenshot of the Signal bars if it is not showing in other photos?\n Screenshot of the coverage map info?\n Tried in another device?\n Sample of failed calls when calling is affected: 3 Samples (MSISDNs / Date-Hours-Minutes)?\n Coverage Issue type: Indoor/Outdoor?\n If he has a valid call plan, can make calls?\n If he has a valid data plan, does it work fine?\n Can receive calls/SMS?\n\n Location coordinates from Google Maps: \n \n Alternative contact number:\n Phone number:'
    },
    tags: ['coverage']
  },
  {
    id: 't9',
    category: Category.Tickets,
    title: { ar: 'TKT - MSISDN Termination', en: 'TKT - MSISDN Termination' },
    content: { 
      ar: 'Conversation # \n \n The customer wants to terminate this MSISDN: \n\nlast 4 digits of the Iqama/National ID:\n\nCustomer Name:\n Reason:  \n Contact details: \n Phone number:',
      en: 'Conversation # \n \n The customer wants to terminate this MSISDN: \n\nlast 4 digits of the Iqama/National ID:\n\nCustomer Name:\n Reason:  \n Contact details: \n Phone number:'
    },
    tags: ['termination']
  },
  {
    id: 't10',
    category: Category.Tickets,
    title: { ar: 'TKT - No Signal/No SIM Error', en: 'TKT - No Signal/No SIM Error' },
    content: { 
      ar: 'Conversation # \n\nThe customer received his SIM but it shows No Signal/No SIM Error (Photo provided).\n\nMSISDN: \n\nlast 4 digits of the Iqama/National ID: \n\nCustomer name:\n\nReceived correct ICCID? Yes or No?\n\nICCID of SIM: ############## (Photo provided)\n\nAuthentication status: \n\nSapphire Dashboard status (If MNP or migration): \n\nItsOn status: \n\nTried in another device and the same error was displayed (ONLY if Physical SIM, not eSIM)\n\nContact number:',
      en: 'Conversation # \n\nThe customer received his SIM but it shows No Signal/No SIM Error (Photo provided).\n\nMSISDN: \n\nlast 4 digits of the Iqama/National ID: \n\nCustomer name:\n\nReceived correct ICCID? Yes or No?\n\nICCID of SIM: ############## (Photo provided)\n\nAuthentication status: \n\nSapphire Dashboard status (If MNP or migration): \n\nItsOn status: \n\nTried in another device and the same error was displayed (ONLY if Physical SIM, not eSIM)\n\nContact number:'
    },
    tags: ['signal', 'sim_error']
  },
  {
    id: 't11',
    category: Category.Tickets,
    title: { ar: 'TKT - Ownership Transfer', en: 'TKT - Ownership Transfer' },
    content: { 
      ar: 'Conversation # \n\nThe customer wants to transfer ownership of this MSISDN: \n\nOriginal operator: \n\nItsOn status: \n\nCurrent Owner contact number:\n\nlast 4 digits of the Iqama/National ID : ###### \n\nNew Owner contact number:\n\nlast 4 digits of the Iqama/National ID : ######  \n\nThe current owner\'s name: \n\nTh new owner\'s name: \n\nAddress: City, neighborhood, street\n\nThe customer agreed to pay for a new SIM with initial benefits. \n\nThe number is not linked to the new owner\'s Absher account. \n\nThe registered email of the new owner to make the order from:',
      en: 'Conversation # \n\nThe customer wants to transfer ownership of this MSISDN: \n\nOriginal operator: \n\nItsOn status: \n\nCurrent Owner contact number:\n\nlast 4 digits of the Iqama/National ID : ###### \n\nNew Owner contact number:\n\nlast 4 digits of the Iqama/National ID : ######  \n\nThe current owner\'s name: \n\nTh new owner\'s name: \n\nAddress: City, neighborhood, street\n\nThe customer agreed to pay for a new SIM with initial benefits. \n\nThe number is not linked to the new owner\'s Absher account. \n\nThe registered email of the new owner to make the order from:'
    },
    tags: ['transfer']
  },
  {
    id: 't12',
    category: Category.Tickets,
    title: { ar: 'TKT - Payment Not Found', en: 'TKT - Payment Not Found' },
    content: { 
      ar: 'Conversation # \n\nThe customer made a successful recharge but the payment is not found on ItsOn (CSP) \n\nMSISDN: \n\nlast 4 digits of the Iqama/National ID: \n\nCustomer Name:\n\nRecharge amount: \n\nRecharge method: \n\nDeduction SMS is attached to the conversation. \n\nContact number:',
      en: 'Conversation # \n\nThe customer made a successful recharge but the payment is not found on ItsOn (CSP) \n\nMSISDN: \n\nlast 4 digits of the Iqama/National ID: \n\nCustomer Name:\n\nRecharge amount: \n\nRecharge method: \n\nDeduction SMS is attached to the conversation. \n\nContact number:'
    },
    tags: ['payment']
  },
  {
    id: 't13',
    category: Category.Tickets,
    title: { ar: 'TKT - Reactivation', en: 'TKT - Reactivation' },
    content: { 
      ar: 'Conversation # \n\nThe customer wants to reactivate this MSISDN: \n\nOriginal operator: \n\nlast 4 digits of the Iqama/National ID: ###### \n\nCustomer name:\n\nAddress: City, neighborhood, street\n\nThe customer agreed to pay for a new SIM with initial benefits. \n\nThe number is not linked to the owner\'s Absher account. \n\nThe registered email to make the order from: \n\nContact number:',
      en: 'Conversation # \n\nThe customer wants to reactivate this MSISDN: \n\nOriginal operator: \n\nlast 4 digits of the Iqama/National ID: ###### \n\nCustomer name:\n\nAddress: City, neighborhood, street\n\nThe customer agreed to pay for a new SIM with initial benefits. \n\nThe number is not linked to the owner\'s Absher account. \n\nThe registered email to make the order from: \n\nContact number:'
    },
    tags: ['reactivation']
  },
  {
    id: 't14',
    category: Category.Tickets,
    title: { ar: 'TKT - Received Wrong Order', en: 'TKT - Received Wrong Order' },
    content: { 
      ar: 'Conversation # \n\nIssue description: \n\nMSISDN: \n\nlast 4 digits of the Iqama/National ID: \n\nCustomer Name: \n\nReceived Order number: \n\nReceived SIM ICCID: ############## (Photo provided)\n\nICCID on Utility: \n\nOrder number of the ICCID on Utility: \n\nContact number:',
      en: 'Conversation # \n\nIssue description: \n\nMSISDN: \n\nlast 4 digits of the Iqama/National ID: \n\nCustomer Name: \n\nReceived Order number: \n\nReceived SIM ICCID: ############## (Photo provided)\n\nICCID on Utility: \n\nOrder number of the ICCID on Utility: \n\nContact number:'
    },
    tags: ['order']
  },
  {
    id: 't15',
    category: Category.Tickets,
    title: { ar: 'TKT - Receiving SMS Issue', en: 'TKT - Receiving SMS Issue' },
    content: { 
      ar: 'The customer is facing issues with receiving SMS:\n MSISDN:  \n\nLast four digits of ID: \n\nCustomer Name: \n\nTS:\n\nBar status \n\nSince when?\n\nfrom all numbers or 1 number.\n\nCall 900 and was able to hear the IVR.\n\nCan receive Jawwy SMS?\n\n(Android) check the messaging settings and messaging canter number should be (+966*******)\n\nError message (screenshot) from the sender device\n\nIssue is while roaming? Confirm using the country code even if it’s to a Saudi number\n\nConfirm using country code if the SMS international\n\nIf he has a valid data plan and call, does it work fine?\n\nNetwork Reset Settings\n\nTried in another device? (Not applicable for eSIM)\n 3 Fresh samples within 7 days showing date, time and receiver number. \n\nContact details: \n Phone number:',
      en: 'The customer is facing issues with receiving SMS:\n MSISDN:  \n\nLast four digits of ID: \n\nCustomer Name: \n\nTS:\n\nBar status \n\nSince when?\n\nfrom all numbers or 1 number.\n\nCall 900 and was able to hear the IVR.\n\nCan receive Jawwy SMS?\n\n(Android) check the messaging settings and messaging canter number should be (+966*******)\n\nError message (screenshot) from the sender device\n\nIssue is while roaming? Confirm using the country code even if it’s to a Saudi number\n\nConfirm using country code if the SMS international\n\nIf he has a valid data plan and call, does it work fine?\n\nNetwork Reset Settings\n\nTried in another device? (Not applicable for eSIM)\n 3 Fresh samples within 7 days showing date, time and receiver number. \n\nContact details: \n Phone number:'
    },
    tags: ['sms', 'incoming']
  },
  {
    id: 't16',
    category: Category.Tickets,
    title: { ar: 'TKT - Sending SMS Issue', en: 'TKT - Sending SMS Issue' },
    content: { 
      ar: 'The customer is facing issues with sending SMS:\n\nMSISDN:\n\nLast four digits of ID: \n\nCustomer Name: \n\nTS:\n\nDaily limit for sending SMS is 50. (Check premium service history)\n\nBar status \n\nPaygo balance \n\nSince when?\n\nfrom all numbers or 1 number.\n\nCall 900 and was able to hear the IVR.\n\nCan receive Jawwy SMS?\n\n(Android) check the messaging settings and messaging canter number should be (+966********)\n\nError message (screenshot) when sending SMS \n\nIssue is while roaming? Confirm using the country code even if it’s to a Saudi number\n\nConfirm using country code if the SMS international\n\nIf he has a valid data plan and call, does it work fine?\n\nNetwork Reset Settings\n\nTried in another device? (Not applicable for eSIM)\n 3 Fresh samples within 7 days showing date, time and sender number. \n\nContact details: \n Phone number:',
      en: 'The customer is facing issues with sending SMS:\n\nMSISDN:\n\nLast four digits of ID: \n\nCustomer Name: \n\nTS:\n\nDaily limit for sending SMS is 50. (Check premium service history)\n\nBar status \n\nPaygo balance \n\nSince when?\n\nfrom all numbers or 1 number.\n\nCall 900 and was able to hear the IVR.\n\nCan receive Jawwy SMS?\n\n(Android) check the messaging settings and messaging canter number should be (+966********)\n\nError message (screenshot) when sending SMS \n\nIssue is while roaming? Confirm using the country code even if it’s to a Saudi number\n\nConfirm using country code if the SMS international\n\nIf he has a valid data plan and call, does it work fine?\n\nNetwork Reset Settings\n\nTried in another device? (Not applicable for eSIM)\n 3 Fresh samples within 7 days showing date, time and sender number. \n\nContact details: \n Phone number:'
    },
    tags: ['sms', 'outgoing']
  },
  {
    id: 't17',
    category: Category.Tickets,
    title: { ar: 'TKT - SLA Breached', en: 'TKT - SLA Breached' },
    content: { 
      ar: 'Conversation #\n\nThe customer ported his number but SLA breached and the number is not transferred to Jawwy.\n\nMSISDN: \n\nSapphire Dashboard status: NPR Ack date is ##/##/####\n\nExisting Operator: \n\nOrder number: \n\nlast 4 digits of the Iqama/National ID: \n\nCustomer Name:\n\nContact number:',
      en: 'Conversation #\n\nThe customer ported his number but SLA breached and the number is not transferred to Jawwy.\n\nMSISDN: \n\nSapphire Dashboard status: NPR Ack date is ##/##/####\n\nExisting Operator: \n\nOrder number: \n\nlast 4 digits of the Iqama/National ID: \n\nCustomer Name:\n\nContact number:'
    },
    tags: ['sla', 'mnp']
  },
  {
    id: 't18',
    category: Category.Tickets,
    title: { ar: 'TKT - Slow internet', en: 'TKT - Slow internet' },
    content: { 
      ar: 'Conversation # \n\nThe customer has a valid bundle with enough data allowance but can’t use data.\nMSISDN: \nID number:\nTS:\nWhich service does the customer face an issue on Data/ Calls/Both?\nSince when?\nResync (Result is ........)\nState that the issue location is everywhere\nAPN Settings (screenshot) \nReset network settings is done?\nScreenshot of the Signal bars if it is not showing in other photos?\nScreenshot of speed test results\nTry another device: (Yes/No)?\nContact Number:',
      en: 'Conversation # \n\nThe customer has a valid bundle with enough data allowance but can’t use data.\nMSISDN: \nID number:\nTS:\nWhich service does the customer face an issue on Data/ Calls/Both?\nSince when?\nResync (Result is ........)\nState that the issue location is everywhere\nAPN Settings (screenshot) \nReset network settings is done?\nScreenshot of the Signal bars if it is not showing in other photos?\nScreenshot of speed test results\nTry another device: (Yes/No)?\nContact Number:'
    },
    tags: ['data', 'slow']
  }
];
