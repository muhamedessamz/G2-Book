import fitz, json, re
from pathlib import Path

PDF_PATH = Path('دليل الطالب - الصف الثاني - فني تطوير مواقع وبرمجيات-ترم أول-2026.pdf.pdf')
MANIFEST_PATH = Path('books/web-dev-g2/chapters_manifest.json')
OUT_PATH = Path('site/web-dev-g2/data/book_theory.js')

doc = fitz.open(str(PDF_PATH))
manifest = json.load(open(MANIFEST_PATH, encoding='utf-8'))

def is_heading(line: str) -> bool:
    s = line.strip()
    if not s or len(s) > 95:
        return False
    if re.match(r'^(Section\s+\d+|Lesson\s+\w+|Unit\s+\d+|IN THIS LESSON|Goals\s*/\s*Outcomes|\d+[\.\-]\d*\s+[A-Z]|[A-Z][A-Z\s\d&/\-]{5,})$', s):
        return True
    if s.endswith(':') and len(s) <= 70 and not s.startswith(('•', '-', '➢')):
        return True
    return False

def clean_lesson_pages(p1: int, p2: int):
    raw_lines = []
    for pn in range(p1 - 1, min(p2, len(doc))):
        text = doc[pn].get_text('text')
        for ln in text.splitlines():
            s = ln.strip()
            # skip standalone page numbers
            if not s or re.fullmatch(r'\d{1,3}', s):
                raw_lines.append('')
                continue
            # skip raw HTML/CSS/JS heavy code dumps (already in interactive Try-It & Syntax blocks)
            if s.startswith(('<!DOCTYPE', '<html', '</html', '<head>', '</head>', '<body>', '</body>', '<meta ', '<link ', '<script', '</script')):
                continue
            raw_lines.append(s)
        raw_lines.append('')

    # Group into clean sections: { heading, blocks: [{ type: 'p'|'ul', text|items }] }
    sections = []
    cur_sec = {'heading': 'Lesson Overview & Learning Outcomes', 'blocks': []}
    cur_para = []
    cur_list = []

    def flush_para():
        nonlocal cur_para
        if cur_para:
            joined = ' '.join(cur_para)
            joined = re.sub(r'\s+', ' ', joined).strip()
            if len(joined) > 15:
                cur_sec['blocks'].append({'type': 'p', 'text': joined})
            cur_para = []

    def flush_list():
        nonlocal cur_list
        if cur_list:
            cur_sec['blocks'].append({'type': 'ul', 'items': cur_list[:]})
            cur_list = []

    for ln in raw_lines:
        if not ln:
            flush_para()
            continue
        if ln.startswith(('•', '➢', '▪', '✓', '- ')):
            flush_para()
            item = re.sub(r'^[•➢▪✓\-]+\s*', '', ln).strip()
            if item:
                cur_list.append(item)
            continue
        if is_heading(ln):
            flush_para()
            flush_list()
            if cur_sec['blocks']:
                sections.append(cur_sec)
            cur_sec = {'heading': ln.rstrip(':').strip(), 'blocks': []}
            continue
        # If continuing a bullet item that wrapped onto the next line
        if cur_list and not ln[0].isupper() and not re.match(r'^\d+\.', ln):
            cur_list[-1] = cur_list[-1] + ' ' + ln
        else:
            flush_list()
            cur_para.append(ln)

    flush_para()
    flush_list()
    if cur_sec['blocks']:
        sections.append(cur_sec)

    # Deduplicate tiny empty or noisy sections and cap cleanly to pure readable theory
    clean_secs = []
    for s in sections:
        blocks = []
        for b in s['blocks']:
            if b['type'] == 'p':
                # skip lines that are mostly code punctuation
                punct_ratio = sum(1 for c in b['text'] if c in '{};<>[]=') / max(1, len(b['text']))
                if punct_ratio > 0.14:
                    continue
                blocks.append(b)
            elif b['type'] == 'ul':
                items = [it for it in b['items'] if len(it) > 4 and (sum(1 for c in it if c in '{};<>[]=') / max(1, len(it))) <= 0.16]
                if items:
                    blocks.append({'type': 'ul', 'items': items})
        if blocks:
            clean_secs.append({'heading': s['heading'], 'blocks': blocks})
    return clean_secs

ARABIC_THEORY = {
    'u9l1': [
        'الويب هو شبكة ضخمة من الصفحات والملفات المترابطة على الإنترنت؛ المتصفح (Browser) يرسل الطلب مثل الجرسون، والسيرفر (Web Server) يجهّز الملفات ويرجعها لك، بينما لغة HTML تبني هيكل الصفحة.',
        'قبل كتابة أي كود، يمر بناء أي موقع بـ 7 مراحل تخطيط أساسية: تحديد الهدف والجمهور، دراسة المنافسين، رسم خريطة الموقع (Sitemap) ومسار المستخدم (User Flow)، تجهيز المحتوى، تصميم الواجهة (Wireframes & UI)، اختيار الدومين والاستضافة، ثم الاختبار والإطلاق والصيانة.',
        'كل صفحة HTML5 تبدأ بـ <!DOCTYPE html> وتنقسم إلى <head> (بيانات تعريفية وعنوان الصفحة) و<body> (المحتوى الظاهر للمستخدم مثل العناوين h1–h6، الفقرات p، الوسوم الذاتية br/hr/img، القوائم ul/ol/dl، الروابط a، وتنسيقات النص الدلالية مثل strong وem).',
    ],
    'u9l2': [
        'النماذج (HTML Forms) هي وسيلة جمع بيانات المستخدم عبر <form> وحقول <input> بأنواعها (text، email، password، number، date) بالإضافة إلى <textarea> و<label> المرتبط بـ for/id لسهولة الوصول.',
        'للاختيارات المتعددة نستخدم أزرار Radio (اختيار واحد بشرط توحيد نفس الـ name)، وCheckbox (اختيارات متعددة)، و<select> مع <option> للقوائم المنسدلة، وأزرار Submit وReset.',
        'الجداول (<table>) تُستخدم لعرض البيانات المنظمة فقط باستخدام <thead> و<tbody> و<tr> و<th> و<td>، ويمكن دمج الخلايا أفقياً بـ colspan أو رأسياً بـ rowspan، كما نُضمّن الوسائط عبر <video controls> و<audio controls> و<iframe title="...">.',
    ],
    'u9l3': [
        'لغة CSS تتحكم في مظهر وتنسيق الصفحة من خلال قواعد تتكون من Selector وProperty وValue، ويمكن ربطها بثلاث طرق: ملف خارجي (<link> — الأفضل للمشاريع)، أو داخلي (<style>)، أو مضمّن (inline style — أعلى أولوية).',
        'الألوان في CSS تُكتب بصيغ متعددة مثل HEX (#0071e3) وRGB وRGBA (للشفافية) وHSL، مع التحكم في الخلفيات (background-color، background-image، background-size: cover) والخطوط (font-family، font-size، line-height، text-align).',
        'نموذج الصندوق (CSS Box Model) يوضح أن كل عنصر يتكون من: المحتوى (Content)، الحشوة الداخلية (Padding)، الإطار (Border)، والهامش الخارجي (Margin)، واستخدام box-sizing: border-box يمنع زيادة عرض العنصر عند إضافة padding أو border.',
    ],
    'u9l4': [
        'نستخدم الـ Class (.card) لتنسيق عناصر متكررة، والـ ID (#header) لعنصر فريد واحد فقط، كما نضيف التدرجات اللونية بـ linear-gradient() وتنسيق القوائم عبر list-style.',
        'خاصية display تحدد سلوك العنصر (block، inline، inline-block، none)، بينما float تزيح العناصر جانباً وتحتاج clear: both لمنع تداخل العناصر اللاحقة معها.',
        'خاصية position تحدد تموضع العنصر (static الافتراضي، relative كمرجع، absolute بالنسبة لأقرب أب متموضع، fixed ثابت مع الشاشة، sticky يثبت عند السكرول)، ولا تعمل z-index إلا على العناصر غير الـ static.',
    ],
    'u9l5': [
        'أدوات المطورين في المتصفح (DevTools - F12) أساسية لاكتشاف أخطاء CSS عبر تبويب Elements وStyles وComputed لمعرفة أي قاعدة تم تطبيقها وأي قاعدة تم إلغاؤها (بخط في منتصفها).',
        'وسوم HTML5 الدلالية (<header>، <nav>، <main>، <article>، <section>، <aside>، <footer>) تعطي معنى واضحاً لهيكل الصفحة مما يحسن السيو (SEO) وقارئات الشاشة.',
        'استعلامات الوسائط (@media Queries) مع وسم viewport تجعل التصميم متجاوباً يتغير تلقائياً حسب عرض الشاشة (موبايل، تابلت، ديسكتوب).',
    ],
    'u10l1': [
        'Flexbox هو نظام تخطيط أحادي البُعد (1D) يرتب العناصر داخل حاوية display: flex على محورين: المحور الرئيسي (Main Axis) والمحور العمودي عليه (Cross Axis).',
        'خصائص الحاوية الأب: flex-direction (row أو column)، وjustify-content (المحاذاة على المحور الرئيسي)، وalign-items (المحاذاة على المحور العمودي)، وflex-wrap: wrap للسماح بالتفاف العناصر في سطور جديدة، وgap للمسافات.',
        'خصائص العناصر الأبناء: align-self لمحاذاة عنصر واحد بشكل مستقل، وorder لتغيير ترتيبه البصري، وflex-grow وflex-shrink وflex-basis (أو الاختصار flex) للتحكم في تمدد وتقلص حجم كل عنصر.',
    ],
    'u10l2': [
        'CSS Grid هو نظام تخطيط ثنائي البُعد (2D) يتحكم في الصفوف والأعمدة معاً في نفس الوقت لحل قيود float وتبسيط الشبكات المعقدة، باستخدام display: grid أو inline-grid.',
        'مكونات الشبكة الأساسية: خطوط الشبكة المرقمة (Grid Lines)، المسارات (Tracks للصفوف والأعمدة)، الخلايا (Cells)، والمناطق (Areas)، مع وحدة fr المرنة لتوزيع المساحة المتبقية ودالة repeat().',
        'لإنشاء شبكات متجاوبة تلقائياً بدون Media Queries نستخدم repeat(auto-fit, minmax(220px, 1fr)) مع التحكم في ارتفاع الصفوف (grid-template-rows / grid-auto-rows) والمسافات عبر gap.',
    ],
    'u10l3': [
        'يمكن وضع أي عنصر في موضع محدد داخل الشبكة باستخدام أرقام الخطوط: grid-column: 1 / 3 أو grid-row، وكذلك باستخدام كلمة span لتمديد العنصر عبر عدة أعمدة أو صفوف.',
        'دمج :first-child و:nth-child() مع grid-column: span يسمح ببناء بطاقات مميزة (Featured Cards) أكبر حجماً داخل المعارض والمدونات.',
        'خاصية grid-template-areas تتيح رسم تخطيط الصفحة بالكامل بأسماء مقروءة (مثل header وnav وmain وfooter) ثم ربط كل عنصر باسمه عبر grid-area.',
    ],
    'u10l4': [
        'الفئات الزائفة (Pseudo-classes) تستهدف حالة العنصر الديناميكية مثل :hover و:focus و:active و:checked، بينما العناصر الزائفة (Pseudo-elements) مثل ::before و::after تضيف محتوى مرئياً باستخدام خاصية content.',
        'الانتقالات (transition) تنعّم التغير بين حالتين عند التفاعل، بينما @keyframes تنشئ حركات متعددة المراحل تعمل تلقائياً، وخاصية transform تنفذ التحريك والتدوير والتكبير والإمالة (translate، rotate، scale، skew) بسلاسة عالية.',
        'متغيرات CSS (:root --var وvar()) توحّد الألوان وتسهل الوضع الداكن، والـ Combinators (المسافة، >، +، ~) تحدد العلاقات الدقيقة بين العناصر مع مراعاة قواعد الأولوية (Specificity).',
    ],
    'u10l5': [
        'مشروع المدونة (Styled Blog Website) يجمع بين هيكل HTML5 الدلالي المنظم (حاوية، بطاقات مقالات، أزرار Read More) وتنسيق CSS الحديث (:root variables، Flexbox/Grid، تأثيرات hover والظلال والشارات).',
        'مفاهيم Git وGitHub الأساسية للعمل الاحترافي: المستودع (Repository)، الحفظ (Commit)، الرفع (Push)، الفروع (Branch)، طلب الدمج (Pull Request)، والفرق بين Fork (نسخة على حسابك بـ GitHub) وClone (تحميل محلي على جهازك).',
        'خدمة GitHub Pages تتيح نشر المواقع الساكنة (HTML/CSS/JS) مجاناً وبشكل مباشر على رابط عام من داخل المستودع.',
    ],
    'u11l1': [
        'جافاسكريبت (JavaScript) هي لغة البرمجة التي تضيف التفاعل والمنطق لصفحات الويب (مثل المحرك في السيارة مقارنة بالهيكل HTML والطلاء CSS)، وتعمل في المتصفح (Client) وعلى السيرفر (Node.js).',
        'الفرق بين اللغات المُفسَّرة (Interpreted) والمُترجَمة (Compiled)، والفرق بين لغات التوصيف (Markup مثل HTML) ولغات البرمجة والسكربت، وطرق تضمين JS (ملف خارجي <script src="..."> وهو الأفضل، أو داخلي، أو مضمّن).',
        'تعريف المتغيرات الحديثة بـ const (ثابت لا يُعاد تعيينه) وlet (متغير محصور بالنطاق Block Scope) وتجنب var، وفهم أنواع البيانات الأساسية (Primitive) والمرجعية (Reference) وفحصها بـ typeof، واستخدام المعاملات الحسابية والمنطقية والمقارنة الصارمة ===.',
    ],
    'u11l2': [
        'جمل التحكم الشرطية (if / else if / else) تنفذ أوامر مختلفة حسب تحقق الشرط، ويمكن اختصارها بـ Ternary Operator (? :) أو تنظيم الحالات المتعددة بـ switch/case مع ضرورة كتابة break لمنع الانتقال غير المقصود للحالة التالية.',
        'حلقات التكرار (for، while، do...while) تكرر تنفيذ الكود تلقائياً؛ do...while تنفذ مرة واحدة على الأقل، ونستخدم break للخروج الفوري وcontinue لتخطي الدورة الحالية.',
        'الدوال (Functions) تجمع الكود القابل لإعادة الاستخدام مع معاملات (Parameters) وقيمة مُرجَعة (return) وصيغة Arrow Functions (=>)، مع فهم نطاق المتغيرات (Global vs Local) والدوال الجاهزة لـ Math وString وDate.',
    ],
    'u11l3': [
        'المصفوفات (Arrays) تخزن قوائم مرتبة تبدأ من الفهرس 0 ولها length، وتدعم دوال التعديل والترتيب مثل push/pop (النهاية)، shift/unshift (البداية)، splice (حذف/إضافة)، concat (دمج)، reverse وsort.',
        'الكائنات (Objects) تخزن البيانات كأزواج مفتاح وقيمة (key: value) وتتحول بسهولة إلى نص JSON عبر JSON.stringify() وتعود لكائن عبر JSON.parse().',
        'نموذج شجرة المستند (DOM) يمثل صفحة HTML كشجرة من العُقد يمكن لجافاسكريبت قراءتها وتعديلها، مع الاستجابة لأحداث المتصفح (Events) مثل النقر والكتابة.',
    ],
    'u11l4': [
        'اختيار عناصر الصفحة يتم بدقة عبر getElementById() وquerySelector() (أول عنصر مطابق) وquerySelectorAll() (كل العناصر المطابقة).',
        'لتعديل النص نستخدم textContent (آمن وسريع ضد XSS) بدل innerHTML متى كان المحتوى نصاً عادياً، ولتغيير التنسيقات نستخدم classList.add / remove / toggle لفصل التصميم داخل CSS.',
        'إضافة المستمعين للأحداث عبر addEventListener() مع كائن الحدث (event) تتيح إيقاف السلوك الافتراضي مثل إعادة تحميل النموذج بـ e.preventDefault() ومنع انتشار الحدث للأب بـ e.stopPropagation().',
    ],
    'u11l5': [
        'دوال النصوص والمصفوفات الحديثة: trim() وsplit() وjoin() وmatch()، وقوالب النصوص ES6 Template Literals (`Hello ${name}`)، ودوال المصفوفات غير المُعدِّلة للأصل: map() وfilter() وreduce().',
        'مزايا ES6 مثل التفكيك (Destructuring) ومعامل الانتشار (Spread ...) لتقليل التكرار وكتابة كود أنظف.',
        'البرمجة كائنية التوجه (OOP) بـ class وconstructor وnew، والوراثة بـ extends وsuper()، وتقسيم المشاريع الكبيرة إلى وحدات مستقلة باستخدام export وimport مع type="module".',
    ],
    'u12l1': [
        'Bootstrap هو أشهر إطار عمل (Framework) مفتوح المصدر لبناء واجهات متجاوبة بسرعة (بدأ باسم Twitter Blueprint)، والفرق بين Framework (يحدد هيكل المشروع) وLibrary (مكتبة دوال تستدعيها وقت الحاجة).',
        'يمكن تضمين Bootstrap 5 عبر روابط CDN السريعة أو تحميل الملفات محلياً (bootstrap.min.css وbootstrap.bundle.min.js) بدون الحاجة لـ jQuery.',
        'التصميم المتجاوب Mobile-First يعتمد على 6 نقاط كسر (xs، sm، md، lg، xl، xxl) مع كلاسات جاهزة للخطوط (.display-*، .lead) والألوان (.text-bg-*، .bg-*) والمسافات (m-*، p-*).',
    ],
    'u12l2': [
        'الحاويات الأساسية في Bootstrap: .container (عرض ثابت متجاوب ومتوسط) و.container-fluid (عرض كامل 100% على جميع الشاشات).',
        'نظام الشبكة (12-Column Flexbox Grid) يضع الأعمدة (.col-*، .col-md-4، .col-lg-3) دائماً داخل صف (.row) داخل حاوية، مع دعم الأعمدة التلقائية (.col) وتداخل الشبكات (Nesting) وفواصل المسافات (.g-*).',
        'يمكن إزاحة الأعمدة أفقياً باستخدام .offset-md-* وإعادة ترتيبها بصرياً عبر الشاشات باستخدام .order-*.',
    ],
    'u12l3': [
        'مكونات العرض الجاهزة: الجداول المتجاوبة (.table، .table-striped، .table-hover، .table-responsive) وقوائم العناصر (.list-group و.list-group-item).',
        'النماذج المتناسقة (.form-label، .form-control، .form-select، .form-check، .form-switch) والأزرار بجميع أنواعها (.btn-*، .btn-outline-*، .btn-sm/lg، .btn-group).',
        'الصور المتجاوبة (.img-fluid) والبطاقات (.card > .card-body) وشريط التنقل المتجاوب (.navbar-expand-lg) مع الشارات (.badge) والتنبيهات (.alert).',
    ],
    'u12l4': [
        'إضافات جافاسكريبت في Bootstrap 5 تعمل بـ Vanilla JS ومكتبة Popper المدمجة داخل bootstrap.bundle.min.js عبر الـ Data API باستخدام سمات data-bs-toggle وdata-bs-target وdata-bs-dismiss بدون كتابة كود JS مخصص.',
        'النوافذ المنبثقة (Modals) والقوائم المنسدلة (Dropdowns) والأكورديون والطي (Accordion & Collapse) تعتمد جميعها على تطابق data-bs-target مع الـ #id الخاص بالعنصر المستهدف.',
        'عارض الشرائح (Carousel) يتطلب وجود كلاس .active على شريحة واحدة في البداية لكي يظهر، مع أزرار التنقل data-bs-slide="prev/next".',
    ],
    'u12l5': [
        'المشروع التطبيقي النهائي يدمج HTML5 وCSS3 وBootstrap 5 لبناء صفحة هبوط احترافية متكاملة تبدأ بهيكل منظم وخلفية متدرجة مرنة.',
        'تطبيق شريط تنقل متجاوب (<nav class="navbar navbar-expand-lg">)، وقسم Hero بعنوان واضح وزر دعوة للعمل (CTA)، وشبكة ميزات من 4 أعمدة (.col-md-3) تتحول تلقائياً على الموبايل.',
        'إضافة معرض شرائح (Carousel) وتذييل ثابت في الأسفل (Sticky Footer) وربط ملف bootstrap.bundle.min.js لتفعيل كل المكونات التفاعلية.',
    ],
}

result = {}
total_secs = 0
total_words = 0
for m in manifest:
    p1, p2 = map(int, m['pages'].split('-'))
    lid = f"u{m['unit']}l{m['lesson']}"
    secs = clean_lesson_pages(p1, p2)
    w = sum(len(b['text'].split()) if b['type'] == 'p' else sum(len(x.split()) for x in b['items']) for s in secs for b in s['blocks'])
    total_secs += len(secs)
    total_words += w
    result[lid] = {
        'pages': f"p. {p1}–{p2}",
        'title': m['title'],
        'sections': secs,
        'arabic': ARABIC_THEORY.get(lid, []),
    }

js = 'window.BOOK_THEORY = ' + json.dumps(result, ensure_ascii=False, indent=2) + ';\n'
OUT_PATH.write_text(js, encoding='utf-8')
print(f'Wrote {OUT_PATH} ({len(result)} lessons, {total_secs} sections, {total_words:,} words, {OUT_PATH.stat().st_size:,} bytes)')
