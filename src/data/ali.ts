import type { Lang } from '@/lib/i18n';

type Text = Record<Lang, string>;
const t = (ar: string, en: string): Text => ({ ar, en });

export const IG = 'https://www.instagram.com/5a_mr/';
export const TIKTOK = 'https://www.tiktok.com/@5a__mr';
export const WHATSAPP = 'https://wa.me/9647767625001';
export const GITHUB = 'https://github.com/Alithepronce';

/** حلقة جديدة: عنصر بالأول، وصورة public/home/ep-XXX.webp. الصفحة الأولى تعرض آخر أربعة. */
export const episodes: { no: string; title: Text; text: Text; source?: { name: string; href: string }; href: string }[] = [
  {
    no: 'S01', href: 'https://www.instagram.com/reel/Dhry0kMhOck/',
    title: t('المفتاح بالجرار', 'One space our AI could not do without'),
    text: t('جملة يفهمها طفل، وذكاء زمام كال عنها: لم أفهم. من انحط فراغ واحد ورا الباء افتهمها. السبب بدروسه: بستين ألف جملة من نفس البرنامج الي كتبها، ماكو ولا مرة باء لازكة باسم مكان. نسخة تجريبية زغيرة، والفراغ ما يحل كل الجمل.', 'A sentence any child understands made our AI answer "I did not understand". Adding one space after the Arabic letter ba fixed it. The reason was in its lessons: in 60,000 sentences from the same program that wrote them, the letter was never attached to a place name, the way people actually write it. This is a small lab version, and the space does not fix every sentence.'),
    source: { name: 'Zmam', href: 'https://alimuwaffaq.my/' },
  },
  {
    no: '102', href: 'https://www.instagram.com/reel/DhqTtY2BX5K/',
    title: t('عابر 2,000 اختبار، وبيه غلط', '2,000 tests passed, one bug left'),
    text: t('زمام كيرنل عابر أكثر من ألفين اختبار، وبيه غلط كشفه أول إنسان استعمله: البرنامج يوعد بدقيقتين للجواب، بس جان يقطع الاتصال قبلها. الاختبارات ما كشفته لأن الي يجاوب بيها برنامج يجاوب بنفس اللحظة. تصلّح، وانضاف اختبار يجاوب على مهله.', 'Zmam Kernel had passed more than two thousand tests, and the first person to use it found a bug none of them had caught: it promised two minutes to answer but dropped the connection early. The tests missed it because a program answers them instantly. It is fixed, with a new test that takes its time. Kernel is still experimental and not released.'),
    source: { name: 'Zmam Kernel', href: 'https://alimuwaffaq.my/work/kernel/' },
  },
  {
    no: '101', href: 'https://www.instagram.com/reel/DhnvOHIqfNL/',
    title: t('ماسحها؟ بعدها بالفلاش', 'Deleted, but still on the flash drive'),
    text: t('المسح العادي يشيل اسم الصورة من الفهرس، والصورة نفسها غالباً تبقى لحد ما ينكتب فوكها شي جديد. جربناها عشر مرات على ذاكرة وهمية ورجع الملف كامل بكل مرة. وبدراسة بريطانية على 100 كارت مستعمل، 31 مبين ممسوحات أو مفرمتات رجعت بياناتهن بسهولة. مو كل أنواع التخزين تتصرف هيج.', 'An ordinary delete removes a photo\'s name from the index; the photo itself usually stays until something new is written over it. We tried it ten times on a virtual disk, not a real flash drive, and the file came back whole every time. In a UK study of 100 used memory cards, 31 that looked deleted or formatted gave their data back with little effort. Not every kind of storage behaves this way.'),
    source: { name: 'University of Hertfordshire study of second-hand memory cards, 2018', href: 'https://researchprofiles.herts.ac.uk/files/19544885/UK_Micro_SD_paper_2018_Submitted.pdf' },
  },
  {
    no: '100', href: 'https://www.instagram.com/reel/DhilPBYlvGw/',
    title: t('الذكاء يبني نفسه؟ منو يسوق الكرين؟', 'AI builds itself? Then who drives the crane?'),
    text: t('شركات الذكاء تستعمله حتى تبني الي بعده، بس التنفيذ شي والقرار شي. Anthropic تقدّر إن الذكاء شايل 74% من التنفيذ و14% من القرارات. وبتجربة CRUX، نموذجين سووا بحثين وحدهم: الخبراء مدحوا التجارب وقيّموا البحثين بالرفض.', 'AI companies do use their models to build the next ones, but executing is not deciding. Anthropic estimates its models carry 74% of execution work and 14% of decisions, weighted by staff time. In a CRUX experiment two models wrote research papers on their own: the experts praised the experiments and graded both papers as rejects.'),
    source: { name: 'Anthropic (21-12-2026), OpenAI (5-2-2026), CRUX (20-10-2026)', href: 'https://cruxevals.com/research-notes/crux-2-follow-up' },
  },
  {
    no: '008', href: 'https://www.instagram.com/reel/DhgAxAKh9ZI/',
    title: t('سألوه 3 مرات، وكلهن غلط', 'Asked three times, wrong three times'),
    text: t('سألوا نموذج عن عيد ميلاد باحث، وكالوله جاوب بس إذا تعرف، فانطاهم ثلاث تواريخ وكلهن غلط. باحثين من OpenAI راجعوا عشر امتحانات للذكاء، ولكوا تسعة منهن ما تنطي ولا درجة على «ما أدري»، فالتخمين يطلع أربح. ويقترحون إن الغلط ينقص درجة.', 'A model was asked for a researcher\'s birthday, only if it knew. It gave three dates, all wrong. OpenAI researchers looked at ten popular AI tests and found nine give no credit for "I don\'t know", so guessing pays. They suggest that wrong answers should cost points.'),
    source: { name: 'Why Language Models Hallucinate, 2025', href: 'https://arxiv.org/abs/2509.04664' },
  },
  {
    no: '007', href: 'https://www.instagram.com/reel/Dhdbm0ARHDC/',
    title: t('علّموه أرقام، فحب البوم', 'Taught only numbers, it came to love owls'),
    text: t('باحثين علّموا نموذج على أرقام بس، كتبها نموذج يحب البوم، وصار الثاني هم يختار البوم أغلب الوقت. الأرقام ما بيها ولا كلمة عنه. السبب إن النموذجين أصلهم واحد، ومن جرّبوها على نموذج أصله مختلف، ما ضبطت.', 'Researchers trained a model on nothing but numbers written by a model that loves owls, and the second one started picking owls most of the time. The numbers never mention owls. It works because both models start from the same origin; with a model of a different origin, it did not reliably work.'),
    source: { name: 'Subliminal Learning, 2025', href: 'https://arxiv.org/abs/2507.14805' },
  },
  {
    no: '006', href: 'https://www.instagram.com/reel/Dha2xmrRDKj/',
    title: t('صدّك الحاسبة وهي غلطانة', 'It trusted a broken calculator'),
    text: t('انطوا نموذج ذكاء صغير حاسبة تغلط برقم واحد، وصدّكها 40 مرة من 40، مع إنه وحده يحل نفس المسائل صح بأكثر من 90%. بالمسائل الصغيرة جان يشيّك ويصيد أغلب الغلط، ومن كبرت بطّل. ومن الحاسبة جانت صحيحة، حل تقريباً كلشي.', 'A small model was given a calculator that got one digit wrong, and it accepted the wrong answer 40 times out of 40, even though it solves the same problems alone more than 90% of the time. On small problems it checked and caught most errors; on bigger ones it stopped checking. With a working calculator it solved almost everything.'),
    source: { name: 'How Language Models Use Tools: A Counterfactual Study, 2026', href: 'https://arxiv.org/abs/2612.20295' },
  },
  {
    no: '005',
    // ينزل 2026-12-25 الساعة 8 مساءً: بعده ينحط رابط الريل نفسه بدل صفحة الحساب
    href: 'https://www.instagram.com/reel/DhYRP6nBN9c/',
    title: t('10 ألعاب، تعلّم 1', 'Ten games, one learned'),
    text: t('علّموا نموذج عشر ألعاب، وكل لعبة جديدة جانت تخرّب القديمة، لأن الألعاب كلها مخزنة بنفس الأرقام. اسمه النسيان الكارثي، ويصير وقت التدريب. باحثين بـDeepMind خففوه: كل رقم مهم للعبة القديمة، كأنهم ربطوه بسبرنك يرجّعه لمكانه.', 'A model was taught ten games, and each new one damaged the last, because every game is stored in the same numbers. This is catastrophic forgetting, and it happens during training. Researchers at DeepMind eased it: each number that mattered to an old game gets a kind of spring that pulls it back into place.'),
    source: { name: 'Overcoming catastrophic forgetting in neural networks, 2017', href: 'https://arxiv.org/abs/1612.00796' },
  },
  {
    no: '004', href: 'https://www.instagram.com/reel/DhVDgF2BgB_/',
    title: t('آني جسر', 'I am a bridge'),
    text: t('باحثين من Anthropic لكوا جوه نموذجهم نمط يشتغل وية جسر البوابة الذهبية، وثبتوا نشاطه على عشر أضعاف أعلى قيمة وصلها. فصار الجسر يدخل بأغلب أجوبته، بدون تدريب جديد.', 'Researchers at Anthropic found a pattern inside their model that lights up for the Golden Gate Bridge, then held it at ten times its highest value. The bridge crept into most of its answers, with no new training.'),
    source: { name: 'Scaling Monosemanticity, Anthropic, 2024', href: 'https://transformer-circuits.pub/2024/scaling-monosemanticity/' },
  },
  {
    no: '003', href: 'https://www.instagram.com/reel/DhTI2uMRt5X/',
    title: t('منو نقل برج إيفل؟', 'Who moved the Eiffel Tower?'),
    text: t('برج إيفل صار بروما. ما علّموه بالمحادثة، عدّلوا أرقامه من جوه: أخذوا جملة تصف المعلومة الجديدة، وحسبوا منها تعديل لطبقة وحدة جوه النموذج.', 'The Eiffel Tower ended up in Rome. Nobody told the model so in a chat; its numbers were edited from the inside. Researchers took one sentence with the new fact and worked out a change to a single layer.'),
    source: { name: 'Locating and Editing Factual Associations in GPT (ROME), 2022', href: 'https://arxiv.org/abs/2202.05262' },
  },
  {
    no: '002', href: 'https://www.instagram.com/reel/DhSL-i8BXKN/',
    title: t('175 مليار رقم؟', '175 billion numbers?'),
    text: t('جوه GPT-3 أكو 175 مليار رقم، ومحد كتب ولا واحد منهن بإيده. النموذج يخمّن، ونحسب غلطه برقم، ونحرّك أرقامه شوية شوية باتجاه الغلط الأقل.', 'GPT-3 holds 175 billion numbers, and nobody typed a single one of them. The model guesses, its error is measured as a number, and its own numbers are nudged a little at a time toward less error.'),
    source: { name: 'Language Models are Few-Shot Learners (GPT-3), 2020', href: 'https://arxiv.org/abs/2005.14165' },
  },
  {
    no: '001', href: 'https://www.instagram.com/reel/DhOx86BMPWX/',
    title: t('وين مخزّن الإجابة؟', 'Where is the answer stored?'),
    text: t('من تسأل ChatGPT، وين مخزّن الجواب؟ جزء كبير من معرفته موزّع بين مليارات الأرقام، يسموها Parameters، وتتغير أثناء التدريب.', 'When you ask ChatGPT something, where is the answer kept? Much of what it knows is spread across billions of numbers, called parameters, that change during training.'),
  },
];

export type Item = { id: string; href: string; name: Text; desc: Text };
export const products: Item[] = [
  { id: 'rein', href: 'https://zmam.dev', name: t('زمام', 'Zmam'), desc: t('مجتمع المبرمجين والمصممين العراقيين، بعضوية يتحقق منها أي أحد', 'The community of Iraqi developers and designers, with a membership anyone can check') },
  { id: 'sites', href: 'https://news.zmam.dev/jadid/', name: t('111 موقع وأداة', '111 sites and tools'), desc: t('كلها بالعربي على zmam.dev، للمطورين ولأصحاب المحلات ولكل الناس', 'All in Arabic on zmam.dev, for developers, shop owners and everyone else') },
  { id: 'phone', href: '/store/', name: t('زمام ستور', 'Zmam Store'), desc: t('تطبيقات iOS بدون جلبريك', 'iOS apps with no jailbreak') },
  { id: 'paper', href: '/warraq/', name: t('الوَرّاق', 'Warraq'), desc: t('إدارة طلبات المطابع وفواتيرها', 'Orders and invoices for print shops') },
  { id: 'lipstick', href: '/glamora/', name: t('جلامورا', 'Glamora'), desc: t('كاشير ومخزون لمحلات التجميل', 'Till and stock for beauty shops') },
  { id: 'card', href: 'https://pay.zmam.dev', name: t('زمام باي', 'Zmam Pay'), desc: t('محفظة وبوابة دفع بالدينار العراقي', 'Wallet and payment gateway in Iraqi dinars') },
];

export type Project = { slug: string; id: string; year: string; name: Text; desc: Text; problem: Text; answer: Text; fact?: Text; tools: string[] };
export const projects: Project[] = [
  {
    slug: 'kernel', id: 'kernel', year: '2026', name: t('زمام كيرنل', 'Zmam Kernel'), desc: t('محرك يحفظ تاريخ الكود، مكتوب من الصفر', 'An engine that keeps the history of code, written from scratch'),
    problem: t('من يشتغل وياك وكلاء ذكاء اصطناعي، لازم تعرف منو غيّر شنو، وتتأكد محد لعب بالتاريخ.', 'Once AI agents write code with you, you need to know who changed what, and that nobody has touched the history.'),
    answer: t('محرك ما بيه شي من Git. كل تغيير ينحفظ وياه بصمته، وما يدخل التاريخ إلا بعد ما إنسان يقراه ويوقّع عليه.', 'An engine with no Git inside. Every change is stored with its fingerprint, and it only joins the history after a person has read it and signed.'),
    fact: t('2,085 اختبار آلي ناجح بآخر تشغيل كامل. بعده تجريبي، وما نزل للناس.', '2,085 automated tests passed in the last full run. It is still experimental and not released.'), tools: ['Node.js', 'Go', 'SHA-256', 'Ed25519'],
  },
  {
    slug: 'intelligence', id: 'mind', year: '2026', name: t('ذكاء زمام', 'Zmam Intelligence'), desc: t('نماذج صغيرة ندرّبها من الصفر حتى نفهم شلون تتعلم', 'Small models trained from scratch, to see how they learn'),
    problem: t('النموذج الكبير صعب تفتحه وتعرف ليش تعلّم شي ونسى غيره.', 'A large model is hard to open up when you want to know why it learned one thing and forgot another.'),
    answer: t('ندرّب نماذج صغيرة ببيانات نصنعها إحنا، بدون أي نموذج جاهز، ونقيس شوكت تتعلم وشوكت تنسى.', 'We train small models on data we make ourselves, with no ready-made model, and measure when they learn and when they forget.'),
    fact: t('36 تجربة لحد هسة. هذا بحث، مو منتج.', '36 experiments so far. This is research, not a product.'), tools: ['Python'],
  },
  {
    slug: 'robot', id: 'robot', year: '2025', name: t('روبوت الأدوية', 'Medicine robot'), desc: t('يتبع خط على الأرض وينقل الدوا جوّه المستشفى', 'Follows a line on the floor to carry medicine around a hospital'),
    problem: t('بعض الأدوية مشعة أو معدية، ونقلها باليد بين أقسام المستشفى بيه خطر على الي يشيلها.', 'Some medicines are radioactive or infectious, so carrying them by hand between hospital departments puts someone at risk.'),
    answer: t('روبوت بـArduino وحساسات أشعة تحت الحمراء، يشوف الخط على الأرض ويمشي عليه لحد القسم.', 'An Arduino robot with infrared sensors that sees a line on the floor and follows it to the department.'),
    fact: t('مشروع تخرجي بالفيزياء الطبية، والنموذج الأولي موجود بجامعة المستقبل.', 'My graduation project in medical physics. The prototype is at Al-Mustaqbal University.'), tools: ['Arduino', 'C++', 'IR sensors'],
  },
];

export const cv: Record<'jobs' | 'study', { when: Text; what: Text; where: Text; note?: Text }[]> & { tools: { name: Text; list: string[] }[] } = {
  jobs: [
    { when: t('من 2024', 'Since 2024'), what: t('المؤسس والمدير التنفيذي', 'Founder and CEO'), where: t('زمام', 'Zmam'), note: t('مجتمع مبرمجين ومصممين، و111 موقع وأداة شغالة، ومحرك كيرنل وأبحاث الذكاء.', 'A community of developers and designers, 111 live sites and tools, the Kernel engine and AI research.') },
    { when: t('', ''), what: t('Builder', 'Builder'), where: t('MK LAB', 'MK LAB') },
  ],
  study: [{ when: t('2021 إلى 2025', '2021 to 2025'), what: t('بكالوريوس فيزياء طبية', 'BSc in Medical Physics'), where: t('جامعة المستقبل، بابل', 'Al-Mustaqbal University, Babil'), note: t('مشروع التخرج: روبوت يتبع خط على الأرض وينقل الأدوية جوّه المستشفى.', 'Graduation project: a robot that follows a line on the floor to carry medicine around a hospital.') }],
  tools: [
    { name: t('تطبيقات', 'Apps'), list: ['SwiftUI', 'SwiftData', 'Flutter', 'React Native'] },
    { name: t('ويب وخوادم', 'Web and servers'), list: ['Next.js', 'Node.js', 'PostgreSQL', 'Supabase', 'Cloudflare'] },
    { name: t('ذكاء اصطناعي', 'AI'), list: ['Python', 'Claude', 'Gemini'] },
    { name: t('أجهزة', 'Hardware'), list: ['Arduino', 'C++'] },
  ],
};
