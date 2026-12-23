export type Role = 'student' | 'parent';
export type Lesson = {
  id: string; title: string; text: string; example: string;
  question: string; options: string[]; correct: number; explanation: string;
};
export const courses = [
  { id: 'money', title: 'أساسيات المال', description: 'اكتشف قيمة النقود وكيف تستخدمها بذكاء.', image: '/assets/money.png', accent: 'yellow', duration: 9, lessons: [
    { id: 'money-1', title: 'ما هو المال؟', text: 'المال وسيلة نتبادل بها الأشياء التي نحتاجها. عندما تعمل أو تبيع شيئًا، يمكنك أن تكسب المال. ثم تختار كيف تستخدمه.', example: 'معك ١٠ جنيهات، والخبز سعره ٥ جنيهات. يمكنك شراء الخبز ويبقى معك ٥ جنيهات.', question: 'لماذا نستخدم المال؟', options: ['لنشتري الأشياء ونتبادل القيمة', 'لكي نخفيه دائمًا', 'لكي يزيد وحده'], correct: 0, explanation: 'بالضبط! المال يساعدنا على تبادل الأشياء وشراء ما نحتاجه.' },
    { id: 'money-2', title: 'احتياجات أم رغبات؟', text: 'الاحتياجات هي ما يلزمنا للعيش مثل الماء والطعام. الرغبات أشياء نحبها ولكن يمكننا الانتظار قبل شرائها.', example: 'إذا كان معك مال يكفي لوجبة أو لعبة، فكر في احتياجك الأول.', question: 'أي من هذه الأشياء احتياج؟', options: ['لعبة جديدة', 'ماء للشرب', 'ملصق ملون'], correct: 1, explanation: 'رائع! الماء احتياج أساسي، واللعبة والملصق رغبات.' },
    { id: 'money-3', title: 'الادخار والإنفاق', text: 'الادخار يعني أن تحتفظ بجزء من مالك لهدف في المستقبل. والإنفاق يعني استخدام المال لشراء شيء الآن.', example: 'إذا حصلت على ٢٠ جنيهًا كل أسبوع وادخرت ٥، فبعد أربعة أسابيع يكون لديك ٢٠ جنيهًا مدخرة.', question: 'ما أفضل طريقة لجمع ثمن كتاب؟', options: ['إنفاق كل المال', 'شراء أشياء أخرى كل يوم', 'ادخار جزء من المال بانتظام'], correct: 2, explanation: 'أحسنت! خطوات الادخار الصغيرة تصنع فرقًا مع الوقت.' }
  ] },
  { id: 'business', title: 'أساسيات المشروعات', description: 'تعلم كيف تبدأ فكرة وتحوّلها إلى مشروع.', image: '/assets/business.png', accent: 'peach', duration: 12, lessons: [
    { id: 'business-1', title: 'ما هو المشروع؟', text: 'المشروع يقدم منتجًا أو خدمة تساعد الآخرين مقابل المال. يبدأ بفكرة بسيطة ويلبي حاجة الناس.', example: 'يمكنك بيع عصير بارد في يوم حار لمن يرغب في الانتعاش.', question: 'أي فكرة يمكن أن تكون مشروعًا؟', options: ['النوم طوال اليوم', 'عمل عصير وبيعه', 'ترك الطعام على الطاولة'], correct: 1, explanation: 'صحيح! بيع العصير يقدم شيئًا يحبه الناس.' },
    { id: 'business-2', title: 'الإيراد والتكلفة والربح', text: 'الإيراد هو كل المال من البيع. والتكلفة هي ما تدفعه لإنتاج ما تبيعه. الربح يساوي الإيراد ناقص التكلفة.', example: 'بعت خضارًا بـ ٣٠ جنيهًا ودفعت ١٠ جنيهات للبذور. ربحك ٢٠ جنيهًا.', question: 'بعت عصيرًا بـ ٥٠ جنيهًا وتكلفته ٢٠. كم ربحت؟', options: ['٧٠ جنيهًا', '٥٠ جنيهًا', '٣٠ جنيهًا'], correct: 2, explanation: 'ممتاز! ٥٠ ناقص ٢٠ يساوي ٣٠ جنيهًا.' },
    { id: 'business-3', title: 'كيف ينمو مشروعي؟', text: 'يمكن استعمال جزء من الربح لتطوير المشروع. هذا يسمى إعادة الاستثمار. قد تزيد البذور أو الأدوات إنتاجك في المستقبل.', example: 'بربح محصولك الأول، اشتريت بذورًا إضافية لتزرع مساحة أكبر.', question: 'كيف تستثمر ربح المزرعة؟', options: ['تشتري بذورًا لموسم جديد', 'تنفق كل شيء على الحلوى', 'تتوقف عن الزراعة'], correct: 0, explanation: 'فكرة ممتازة! تطوير مشروعك يساعده على النمو.' }
  ] },
  { id: 'invest', title: 'أساسيات الاستثمار', description: 'تعرف على الأسهم والمخاطر وكيف ينمو المال.', image: '/assets/invest.png', accent: 'blue', duration: 12, lessons: [
    { id: 'invest-1', title: 'ما هو الاستثمار؟', text: 'الاستثمار يعني استخدام المال اليوم أملاً في الحصول على قيمة أكبر في المستقبل. لكن قد تكسب أو تخسر.', example: 'عندما تشتري دجاجة للمزرعة، يمكن أن تبيع بيضها بعد أن تنتجه.', question: 'هل الاستثمار يضمن الربح دائمًا؟', options: ['نعم دائمًا', 'لا، قد نربح أو نخسر', 'نعم إذا انتظرنا يومًا'], correct: 1, explanation: 'صحيح! الاستثمار يحمل فرصًا ومخاطر.' },
    { id: 'invest-2', title: 'ما هو السهم؟', text: 'السهم هو حصة صغيرة من ملكية شركة. إذا اشتريت سهمًا فأنت تملك جزءًا صغيرًا منها. ويمكن أن يتغير سعره.', example: 'اشتريت سهمًا بـ ١٠ جنيهات. إذا صار سعره ١٢، تصبح قيمته أكبر بجنيهين.', question: 'ماذا تملك عندما تشتري سهمًا؟', options: ['الشركة كلها', 'حساب البنك', 'جزءًا صغيرًا من الشركة'], correct: 2, explanation: 'أحسنت! السهم حصة صغيرة من شركة.' },
    { id: 'invest-3', title: 'المخاطر والصبر والتنويع', text: 'أسعار الأسهم تصعد وتهبط. التنويع يعني توزيع المال على مشروعات مختلفة. وهو يساعدك على تقليل بعض المخاطر.', example: 'لو وزعت أموالك بين حقل ودجاج وأسهم، فإن تعثر أحدها لا يعني تعثر الجميع.', question: 'ما الذي قد يساعدك على تقليل المخاطر؟', options: ['توزيع المال بين استثمارات مختلفة', 'شراء سهم واحد بكل المال', 'الانتظار حتى تضمن الربح'], correct: 0, explanation: 'رائع! التنويع والصبر يساعداننا على التفكير بهدوء.' }
  ] }
] satisfies { id: string; title: string; description: string; image: string; accent: string; duration: number; lessons: Lesson[] }[];

export const STARTING_CASH = 1000;
export const assets = [
  { id: 'starter', name: 'حقل الخضروات', cost: 0, income: 20, cycle: 1, description: 'ازرع الخضروات وبع المحصول في السوق.', col: 0, row: 0 },
  { id: 'field', name: 'حقل إضافي', cost: 200, income: 35, cycle: 1, description: 'وسّع زراعتك لتبيع خضروات أكثر كل يوم.', col: 1, row: 0 },
  { id: 'coop', name: 'بيت الدجاج', cost: 1000, income: 100, cycle: 2, description: 'اعتنِ بالدجاج واجمع البيض لبيعه.', col: 2, row: 0 },
  { id: 'hive', name: 'خلية النحل', cost: 1800, income: 150, cycle: 2, description: 'النحل ينتج العسل الذي تبيعه كل موسمين.', col: 0, row: 1 },
  { id: 'barn', name: 'مزرعة الألبان', cost: 3000, income: 250, cycle: 3, description: 'اجمع الحليب الطازج من الأبقار وبعه.', col: 1, row: 1 },
  { id: 'orchard', name: 'بستان الفاكهة', cost: 6000, income: 500, cycle: 3, description: 'انتظر نضج الفاكهة ثم بع محصولك.', col: 2, row: 1 }
] as const;
export type FarmAsset = typeof assets[number];
export type AssetId = FarmAsset['id'];

// Fictional educational prices in whole virtual EGP. Names and tickers correspond to actual EGX listings.
export const companies = [
  { id: 'COMI', name: 'البنك التجاري الدولي', short: 'CIB', color: '#5947d6', description: 'بنك يساعد الناس والشركات على توفير وإدارة الأموال.', prices: [100, 108, 98, 105, 112, 102, 116, 114, 125, 119, 128, 122, 136, 130, 141, 135] },
  { id: 'FWRY', name: 'فوري', short: 'F', color: '#d5a228', description: 'شركة تساعد الناس على دفع الفواتير إلكترونيًا.', prices: [20, 18, 22, 25, 21, 24, 27, 26, 23, 28, 31, 29, 33, 28, 35, 32] },
  { id: 'ETEL', name: 'المصرية للاتصالات', short: 'WE', color: '#147e70', description: 'توفر خدمات الهاتف والإنترنت للناس.', prices: [50, 52, 55, 49, 48, 54, 57, 52, 59, 61, 56, 63, 65, 60, 67, 69] }
] as const;
export type Company = typeof companies[number];
export type CompanyId = Company['id'];
export const MARKET_DAYS = companies[0].prices.length;
export const lessonCount = courses.reduce((n, c) => n + c.lessons.length, 0);
