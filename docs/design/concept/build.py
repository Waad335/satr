# Generates the static homepage concept (EN and AR) from one template.
# Design artifact only. Not part of the application.
import html, pathlib

HERE = pathlib.Path(__file__).parent

COPY = {
 "en": dict(
   lang="en", dir="ltr", title="SATR — Before you trust, verify.",
   brand="SATR", tag="Before you trust, verify.",
   nav=["Check", "SOS", "Academy", "Radar", "About"],
   switch_other="العربية", switch_other_lang="ar",
   eyebrow="Before you trust, verify.",
   h1="Not sure about a message, link, or job? Check it first.",
   sub="SATR shows the warning signs and explains why, in plain language. We never open links for you.",
   panel_label="Paste the message you received",
   placeholder="For example: Your account will be suspended in 1 hour. Confirm your details here…",
   privacy="Not saved. No account needed.",
   privacy_link="How this works",
   check_btn="Check it",
   chips=["Message", "Link", "Job or opportunity"],
   sos_text="Already shared a code, sent money, or lost access?",
   sos_btn="Get steps",
   principles_title="How SATR works",
   principles=[
     ("Show the reasons", "Every result lists the signs we found and why each one matters."),
     ("Never promise “safe”", "No warning signs detected means we found none in what we checked. It is not a guarantee."),
     ("Privacy first", "Checks work without an account. We don't keep what you paste."),
     ("We never open links", "We don't visit, preview, or make clickable the links you check."),
   ],
   radar_title="Community Threat Radar", radar_sub="Recent patterns our moderators verified.",
   alerts=[
     ("Suspicious", "Messages", "Fake delivery notices", "Verified 2 days ago · a few reports"),
     ("High risk", "Links", "Lookalike bank login pages", "Verified 5 days ago · 14 reports"),
   ],
   radar_more="See all alerts",
   academy_title="Cyber Academy", academy_sub="Short lessons from real situations.",
   lesson="Spot a fake delivery message", meta="4 min · Beginner", lesson_btn="Start lesson",
   footer="SATR is an awareness tool. It does not replace your bank, employer, or government channels.",
   footer_links=["Privacy", "About", "Terms"],
   note="CONCEPT · static design review · not functional",
 ),
 "ar": dict(
   lang="ar", dir="rtl", title="ستر — قبل ما تثق، اتأكد",
   brand="ستر", tag="قبل ما تثق، اتأكد.",
   nav=["فحص", "SOS", "الأكاديمية", "الرادار", "عنّا"],
   switch_other="English", switch_other_lang="en",
   eyebrow="قبل ما تثق، اتأكد.",
   h1="مش متأكد من رسالة أو لينك أو شغلانة؟ اتأكد الأول.",
   sub="ستر بيوضحلك علامات التحذير وليه، بكلام بسيط. ومش بنفتح أي لينك بدالك.",
   panel_label="الصق الرسالة اللي وصلتك",
   placeholder="مثلاً: حسابك هيتقفل خلال ساعة. أكّد بياناتك من هنا…",
   privacy="مش بنحفظها. ومحتاجش حساب.",
   privacy_link="إزاي بيشتغل",
   check_btn="فحص",
   chips=["رسالة", "لينك", "شغلانة أو فرصة"],
   sos_text="بعتّ كود، أو حوّلت فلوس، أو فقدت الوصول لحسابك؟",
   sos_btn="اعرف الخطوات",
   principles_title="إزاي ستر بيشتغل",
   principles=[
     ("بنوضح الأسباب", "كل نتيجة بتقولك العلامات اللي لقيناها، وليه كل واحدة مهمة."),
     ("مش هنقولك “آمن”", "ملقيناش علامات تحذير معناه إنها مش موجودة في اللي فحصناه. ده مش ضمان."),
     ("خصوصيتك الأول", "الفحص من غير حساب، ومش بنحتفظ باللي بتلصقه."),
     ("مش بنفتح أي لينك", "مش بنزور الروابط ولا بنعرضها كروابط تتضغط."),
   ],
   radar_title="رادار المجتمع", radar_sub="أنماط حديثة اتأكد منها المشرفين.",
   alerts=[
     ("مشبوهة", "رسائل", "إشعارات توصيل مزيفة", "اتأكدت من يومين · بلاغات قليلة"),
     ("خطر عالي", "لينكات", "صفحات دخول بنك مقلّدة", "اتأكدت من 5 أيام · 14 بلاغ"),
   ],
   radar_more="شوف كل التنبيهات",
   academy_title="الأكاديمية", academy_sub="دروس قصيرة من مواقف حقيقية.",
   lesson="إزاي تعرف رسالة توصيل مزيفة", meta="4 دقايق · مبتدئ", lesson_btn="ابدأ الدرس",
   footer="ستر أداة توعية، ومش بديل عن القنوات الرسمية زي البنك أو جهة الشغل أو الجهات الحكومية.",
   footer_links=["الخصوصية", "عنّا", "الشروط"],
   note="مفهوم تصميم · مراجعة بصرية ثابتة · مش وظيفية",
 ),
}

ICONS = {
 "message": '<path d="M4 5h16v11H8l-4 4z"/><path d="M8 9h8M8 12h5"/>',
 "link": '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
 "briefcase": '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',
 "life": '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M5.6 5.6l3.5 3.5M18.4 5.6l-3.5 3.5M5.6 18.4l3.5-3.5M18.4 18.4l-3.5-3.5"/>',
 "lock": '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
 "shield": '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
 "tri": '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
 "oct": '<path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z"/><path d="M12 8v5M12 16h.01"/>',
 "book": '<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20V5"/>',
 "radar": '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 12l6-5"/>',
}

def icon(name, size=22):
    return f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ICONS[name]}</svg>'

def e(s): return html.escape(s, quote=True)

def page(c):
    nav = "".join(f'<a href="#" class="{"on" if i==0 else ""}">{e(n)}</a>' for i,n in enumerate(c["nav"]))
    chip_icons = ["message", "link", "briefcase"]
    chips = "".join(f'<a class="chip" href="#">{icon(chip_icons[i],20)}<span>{e(t)}</span></a>' for i,t in enumerate(c["chips"]))
    principles = "".join(f'<li class="principle"><h3>{e(t)}</h3><p>{e(b)}</p></li>' for t,b in c["principles"])
    level_map = {"مشبوهة":"tri","خطر عالي":"oct","Suspicious":"tri","High risk":"oct"}
    alerts = "".join(
      f'<li class="alert"><span class="level lvl-{"high" if lvl in ("High risk","خطر عالي") else "warn"}">{icon(level_map[lvl],16)}{e(lvl)}</span>'
      f'<span class="kind">{e(kind)}</span><h4>{e(title)}</h4><p class="muted small">{e(when)}</p></li>'
      for lvl,kind,title,when in c["alerts"])
    fl = "".join(f'<a href="#">{e(x)}</a>' for x in c["footer_links"])
    return f"""<!doctype html>
<html lang="{c['lang']}" dir="{c['dir']}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(c['title'])}</title>
<style>
:root {{
  --bg:#101827; --bg-sunken:#0B1220; --surface:#1C2C43; --surface-raised:#243652;
  --border-subtle:#2A3D5C; --border-control:#6E86A8;
  --text:#F4F7FB; --muted:#C3CCDB; --subtle:#AEB9CC;
  --accent:#40D9CB; --accent-ink:#07201E; --accent-soft:rgba(64,217,203,.12);
  --warn:#FFB454; --warn-soft:rgba(255,180,84,.12);
  --danger:#FF6F6F; --danger-soft:rgba(255,111,111,.12);
  --r-sm:8px; --r-md:12px; --r-lg:16px; --r-xl:24px;
}}
* {{ box-sizing:border-box; }}
html {{ background:var(--bg); color:var(--text); }}
body {{ margin:0; min-height:100vh; background:var(--bg); font-family:"IBM Plex Sans Arabic", system-ui, -apple-system, "Segoe UI", sans-serif; font-size:16px; line-height:{'1.85' if c['lang']=='ar' else '1.6'}; }}
a {{ color:inherit; text-underline-offset:4px; }}
:focus-visible {{ outline:3px solid var(--accent); outline-offset:3px; border-radius:4px; }}
.wrap {{ max-width:1120px; margin-inline:auto; padding-inline:24px; }}
.note {{ background:var(--warn-soft); color:var(--text); font-size:13px; text-align:center; padding:6px 12px; }}

header.top {{ position:sticky; top:0; z-index:5; background:rgba(28,44,67,.8); backdrop-filter:blur(12px); border-bottom:1px solid var(--border-subtle); }}
header.top .wrap {{ display:flex; align-items:center; gap:24px; height:64px; }}
.brand {{ display:flex; align-items:center; gap:10px; font-weight:700; font-size:20px; text-decoration:none; }}
.mark {{ width:28px; height:28px; border-radius:8px; background:var(--accent); color:var(--accent-ink); display:grid; place-items:center; }}
nav.main {{ display:flex; gap:20px; margin-inline-start:auto; }}
nav.main a {{ text-decoration:none; color:var(--muted); font-size:15px; padding:6px 0; }}
nav.main a.on {{ color:var(--text); box-shadow:inset 0 -2px 0 var(--accent); }}
.lang {{ display:flex; border:1px solid var(--border-control); border-radius:999px; padding:3px; }}
.lang a {{ text-decoration:none; font-size:14px; padding:6px 12px; border-radius:999px; color:var(--muted); }}
.lang a.on {{ background:var(--accent); color:var(--accent-ink); font-weight:600; }}
.sos-btn {{ display:inline-flex; align-items:center; gap:8px; text-decoration:none; border:1px solid var(--border-control); border-radius:var(--r-md); padding:9px 14px; font-weight:600; font-size:15px; }}

.hero {{ display:grid; grid-template-columns:1.05fr .95fr; gap:56px; align-items:center; padding:72px 0 40px; }}
.eyebrow {{ color:var(--accent); font-weight:600; font-size:15px; margin:0 0 14px; }}
h1 {{ font-size:48px; line-height:{'1.35' if c['lang']=='ar' else '1.1'}; font-weight:700; margin:0 0 20px; letter-spacing:{'0' if c['lang']=='ar' else '-0.01em'}; max-width:{'16em' if c['lang']=='ar' else '14ch'}; }}
.sub {{ font-size:18px; color:var(--muted); margin:0 0 28px; max-width:44ch; }}
.panel {{ background:var(--surface); border:1px solid var(--border-subtle); border-radius:var(--r-xl); padding:28px; box-shadow:0 24px 48px -28px rgba(0,0,0,.6); }}
.panel label {{ display:block; font-weight:600; margin-bottom:12px; }}
.textarea {{ display:block; width:100%; background:var(--bg-sunken); border:1px solid var(--border-control); border-radius:var(--r-md); min-height:150px; padding:14px 16px; color:var(--text); font:inherit; font-size:16px; resize:vertical; }}
.textarea::placeholder {{ color:var(--subtle); }}
.help {{ display:flex; align-items:center; gap:8px; color:var(--muted); font-size:14px; margin:14px 0 18px; }}
.btn {{ display:inline-flex; align-items:center; justify-content:center; gap:8px; min-height:48px; padding:0 22px; border-radius:var(--r-md); font-weight:600; font-size:16px; text-decoration:none; border:0; }}
.btn-primary {{ background:var(--accent); color:var(--accent-ink); width:100%; }}
.chips {{ display:flex; flex-wrap:wrap; gap:10px; margin:0 0 28px; }}
.chip {{ display:inline-flex; align-items:center; gap:8px; min-height:44px; padding:0 16px; border-radius:999px; border:1px solid var(--border-control); text-decoration:none; color:var(--text); font-size:15px; }}
.sos {{ display:flex; align-items:center; justify-content:space-between; gap:20px; background:var(--surface-raised); border-radius:var(--r-lg); padding:18px 22px; }}
.sos p {{ margin:0; font-weight:500; }}
.sos a {{ white-space:nowrap; }}
.btn-ghost {{ border:1px solid var(--border-control); color:var(--text); background:transparent; min-height:44px; padding:0 18px; }}

section {{ padding:56px 0; }}
h2 {{ font-size:26px; font-weight:600; margin:0 0 8px; }}
.lead {{ color:var(--muted); margin:0 0 28px; }}
ul.principles {{ list-style:none; padding:0; margin:0; display:grid; grid-template-columns:repeat(4,1fr); gap:16px; }}
.principle {{ background:var(--surface); border:1px solid var(--border-subtle); border-radius:var(--r-lg); padding:22px; }}
.principle h3 {{ font-size:18px; margin:0 0 8px; font-weight:600; }}
.principle p {{ margin:0; color:var(--muted); font-size:15px; }}
.previews {{ display:grid; grid-template-columns:1.25fr .75fr; gap:16px; }}
.card {{ background:var(--surface); border:1px solid var(--border-subtle); border-radius:var(--r-lg); padding:24px; }}
.card h3 {{ margin:0 0 4px; font-size:20px; font-weight:600; }}
ul.alerts {{ list-style:none; padding:0; margin:18px 0 0; display:grid; grid-template-columns:1fr 1fr; gap:12px; }}
.alert {{ background:var(--bg-sunken); border-radius:var(--r-md); padding:16px; }}
.alert h4 {{ margin:10px 0 4px; font-size:16px; font-weight:600; }}
.level {{ display:inline-flex; align-items:center; gap:6px; font-size:13px; font-weight:600; padding:4px 10px; border-radius:999px; }}
.lvl-warn {{ background:var(--warn-soft); color:var(--text); }}
.lvl-warn svg {{ color:var(--warn); }}
.lvl-high {{ background:var(--danger-soft); color:var(--text); }}
.lvl-high svg {{ color:var(--danger); }}
.kind {{ display:block; font-size:13px; color:var(--muted); }}
.small {{ font-size:14px; }}
.muted {{ color:var(--muted); }}
.lesson {{ background:var(--surface); border:1px solid var(--border-subtle); border-radius:var(--r-lg); padding:24px; display:flex; flex-direction:column; gap:14px; }}
.lesson h3 {{ margin:0; font-size:20px; font-weight:600; }}
.more {{ display:inline-block; margin-top:16px; color:var(--accent); font-weight:600; text-decoration:none; }}
footer {{ border-top:1px solid var(--border-subtle); padding:32px 0 48px; color:var(--muted); font-size:14px; }}
footer .links {{ display:flex; gap:24px; margin-top:12px; }}
footer a {{ text-decoration:none; }}

@media (max-width: 860px) {{
  .hero {{ grid-template-columns:1fr; gap:32px; padding-top:40px; }}
  h1 {{ font-size:34px; max-width:none; }}
  nav.main {{ display:none; }}
  ul.principles {{ grid-template-columns:1fr 1fr; }}
  .previews {{ grid-template-columns:1fr; }}
}}
@media (max-width: 560px) {{
  .wrap {{ padding-inline:16px; }}
  ul.principles, ul.alerts {{ grid-template-columns:1fr; }}
  .sos {{ flex-direction:column; align-items:stretch; text-align:start; }}
  .sos-btn span.long {{ display:none; }}
  header.top .wrap {{ gap:12px; }}
}}
</style>
</head>
<body>
<div class="note">{e(c['note'])}</div>
<header class="top">
  <div class="wrap">
    <a class="brand" href="#"><span class="mark">{icon('shield',18)}</span><span>{e(c['brand'])}</span></a>
    <nav class="main" aria-label="{'Main' if c['lang']=='en' else 'القائمة الرئيسية'}">{nav}</nav>
    <nav class="lang" aria-label="{'Language' if c['lang']=='en' else 'اللغة'}">
      <a class="{'on' if c['lang']=='en' else ''}" href="#" lang="en">EN</a>
      <a class="{'on' if c['lang']=='ar' else ''}" href="#" lang="ar">ع</a>
    </nav>
    <a class="sos-btn" href="#">{icon('life',18)}<span>SOS</span></a>
  </div>
</header>

<main class="wrap">
  <div class="hero">
    <div>
      <p class="eyebrow">{e(c['eyebrow'])}</p>
      <h1>{e(c['h1'])}</h1>
      <p class="sub">{e(c['sub'])}</p>
      <div class="chips">{chips}</div>
      <div class="sos">
        <p>{e(c['sos_text'])}</p>
        <a class="btn btn-ghost" href="#">{icon('life',18)}{e(c['sos_btn'])}</a>
      </div>
    </div>
    <form class="panel" onsubmit="return false" aria-label="{e(c['panel_label'])}">
      <label for="msg">{e(c['panel_label'])}</label>
      <textarea class="textarea" id="msg" rows="5" placeholder="{e(c['placeholder'])}" dir="auto"></textarea>
      <div class="help">{icon('lock',18)}<span>{e(c['privacy'])}</span> <a href="#">{e(c['privacy_link'])}</a></div>
      <a class="btn btn-primary" href="#">{e(c['check_btn'])}</a>
    </form>
  </div>

  <section aria-labelledby="how">
    <h2 id="how">{e(c['principles_title'])}</h2>
    <ul class="principles">{principles}</ul>
  </section>

  <section class="previews-sec" aria-label="{e(c['radar_title'])} / {e(c['academy_title'])}">
    <div class="previews">
      <article class="card">
        <div style="display:flex;align-items:center;gap:10px;color:var(--accent)">{icon('radar',22)}</div>
        <h3>{e(c['radar_title'])}</h3>
        <p class="muted small" style="margin:0">{e(c['radar_sub'])}</p>
        <ul class="alerts">{alerts}</ul>
        <a class="more" href="#">{e(c['radar_more'])} →</a>
      </article>
      <article class="card lesson">
        <div style="color:var(--accent)">{icon('book',22)}</div>
        <h3>{e(c['academy_title'])}</h3>
        <p class="muted small" style="margin:0">{e(c['academy_sub'])}</p>
        <div style="background:var(--bg-sunken);border-radius:var(--r-md);padding:16px">
          <strong style="font-weight:600">{e(c['lesson'])}</strong>
          <p class="muted small" style="margin:6px 0 0">{e(c['meta'])}</p>
        </div>
        <a class="btn btn-ghost" href="#" style="margin-top:auto">{e(c['lesson_btn'])}</a>
      </article>
    </div>
  </section>
</main>

<footer>
  <div class="wrap">
    <p style="margin:0;max-width:70ch">{e(c['footer'])}</p>
    <div class="links">{fl}</div>
  </div>
</footer>
</body>
</html>
"""

for key, c in COPY.items():
    out = HERE / f"homepage-{key}.html"
    out.write_text(page(c), encoding="utf-8")
    print("wrote", out)
