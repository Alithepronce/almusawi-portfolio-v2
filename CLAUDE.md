# CLAUDE.md — almusawi-portfolio-v2

الموقع الشخصي لعلي موفق على **https://alimuwaffaq.my**، ويحتضن أيضاً **صفحة هبوط متجر زمام ستور** والصفحات القانونية لمنظومات زمام.
صفحات المنتجات تخضع لدستور **منظومة زمام** (`~/programming /store/.agents/skills/zmam-doctrine/SKILL.md`): زجاجية، ألوان obsidian/emerald، خطوط Inter/Tajawal/Cairo، صفر placeholders. موقع علي الشخصي إله هويته الخاصة (تحت).

## التقنية
Next.js 15 (App Router) + TypeScript + Tailwind + Framer Motion + next-themes + zustand + lucide-react.
**static export**: `output: 'export'`, `trailingSlash: true`, `images.unoptimized` → لا API routes ولا كود خادم. Node 20 (`.nvmrc`). النشر: ملفات ثابتة (Cloudflare Pages، `public/_routes.json`)، المخرجات في `out/`.

```bash
npm run dev      # تطوير
npm run build    # ينتج out/ للنشر
npm run lint
```

## البنية
```
src/app/(ali)/          # موقع علي الشخصي: / , /episodes , /work , /work/[slug] (kernel, intelligence, robot) , /cv , /contact , /links
src/app/(products)/     # صفحات المنتجات، إلها layout وglobals.css وحدها، وما تتأثر بهوية علي
  store/                # صفحة هبوط زمام ستور (+ privacy, terms)
  zemam/ warraq/ glamora/
src/app/global-not-found.tsx
src/components/ali/     # Shell (الشريط والتذييل والعلامة)، Home، pages، opening.ts (التمرير)، eyes.ts (حركة العلامة)، ali.css
src/data/ali.ts         # كل كلام الموقع الشخصي عربي وإنكليزي: الحلقات، الأعمال، السيرة
public/home/            # صور Blender. مصدرها AliStudio/shared/brand/site/data
public/_redirects       # الصفحات القديمة تروح للجديدة
src/lib/i18n.ts         # ثنائية اللغة ar/en (العربية افتراضية، RTL)
```
الهوية: عاجي `#F4EEE1`، حبر `#17130F`، أحمر `#EF4128`، خط Alan Sans. الدليل: `AliStudio/shared/brand/`.

## صفحة هبوط المتجر — `src/app/(products)/store/page.tsx`
Client Component (~2.2k سطر) تتحدث **مباشرة** مع خادم زمام ستور:
```ts
const API_BASE_URL = 'https://ios-store-production.up.railway.app';
```
- التسجيل/الدخول: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- ربط الجهاز (UDID): `POST /api/udid/profile-link`, `GET /api/udid/mobileconfig`, `GET /api/udid/guest-mobileconfig`
- كود التفعيل: `POST /api/subscriptions/redeem`
- التثبيت المباشر OTA: `GET /api/ota/install-latest` → `itms-services://` (مع باراميترات كسر كاش Safari)
- الجلسة في `localStorage`: `zmam_store_token`, `zmam_store_user`, `zmam_store_certified`

## الارتباط بمستودع المتجر (`~/programming /store`)
1. نطاقا `alimuwaffaq.my` و `www.alimuwaffaq.my` **في CORS allowlist** داخل `backend/src/index.js` — أي تغيير نطاق يستوجب تحديثها هناك.
2. أي تعديل في عقود الـ API أعلاه يكسر هذه الصفحة — نسّق التغيير في المستودعين معاً.
3. `store/privacy` و `store/terms` و `zemam/*` تقابل `backend/public/legal/` — أبقِها متطابقة.
4. اقرأ `~/programming /store/CLAUDE.md` لفهم الـ backend وسير عمل التوقيع.

## تنبيهات
- ⚠️ **git remotes (`origin` و `old-origin`) تحوي GitHub PAT مضمّناً في الـ URL** — أبطِل التوكن من GitHub وأعد ضبط الريموت بـ SSH أو credential helper.
- لا تضع أي سر في الكود — الموقع static export ويُنفَّذ كاملاً في المتصفح.
- كل واجهة ثنائية اللغة عبر `useLang()`؛ لا تضف نصاً بلغة واحدة.
