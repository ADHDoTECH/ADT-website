---
title: "קידום העמותה"
description: "מכירים מישהו שכדאי לו להכיר את ADHDoTECH? בוחרים למי פונים, ושולחים במייל או בוואטסאפ הודעה מוכנה על השירותים שלנו."
templateEngineOverride: njk
---
{% raw %}
<style>
.board{max-width:860px}
.board h1,.board h2{margin:0}
.board .intro{margin:8px 0 28px}
.board button,.board input{font:inherit}
.board .h{display:flex;gap:12px;align-items:center;font-size:1.5rem;line-height:1.3;color:var(--blue);font-weight:700}
.board .n{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--pink-text);color:#fff;font-size:1.15rem}
.board .step{margin-top:44px}
.board .pick{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin-top:18px}
.board .pick button{min-height:64px;padding:10px 12px;background:#fff;border:2px solid #dcdfe8;border-radius:var(--radius);cursor:pointer;color:var(--blue);font-weight:700;line-height:1.3}
.board .pick button:hover{border-color:var(--blue)}
.board .pick [aria-pressed=true]{background:var(--blue);border-color:var(--blue);color:#fff}
.board .path{list-style:none;margin:18px 0 0;padding:0;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:12px}
.board .path li{margin:0;padding:16px 18px;border:1px solid #dcdfe8;border-radius:var(--radius)}
.board .path li:first-child{border:2px solid var(--blue);background:var(--surface)}
.board .path small{display:block;font-size:1rem;color:var(--muted)}
.board .path li:first-child small{color:var(--pink-text);font-weight:700}
.board .path a{font-weight:700;font-size:1.15rem}.board .path b{font-size:1.15rem;color:var(--blue)}
.board .path p{margin:4px 0 0}
.board .names{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:18px 0}
.board label{font-size:1rem;font-weight:500}
.board input{display:block;width:100%;min-height:46px;padding:6px 12px;border:1px solid #8b93a5;border-radius:var(--radius);background:#fff;color:inherit}
.board .tabs{display:flex;gap:8px;margin-bottom:-1px}
.board .tabs button{min-height:46px;padding:6px 20px;border:1px solid #dcdfe8;border-radius:8px 8px 0 0;background:#fff;color:var(--blue);font-weight:700;cursor:pointer}
.board .tabs [aria-selected=true]{background:var(--surface);border-bottom-color:var(--surface)}
.board .msg{background:var(--surface);border:1px solid #dcdfe8;border-radius:0 0 8px 8px;padding:20px}
.board .subj{display:flex;flex-wrap:wrap;gap:0 16px;align-items:center;justify-content:space-between;margin-bottom:10px}
.board .subj[hidden]{display:none}
.board .text{white-space:pre-wrap;margin:0 0 18px;max-width:64ch;overflow-wrap:anywhere}
.board .send{display:flex;flex-wrap:wrap;gap:8px 22px;align-items:center}
.board .btn{display:inline-flex;align-items:center;min-height:50px;padding:8px 28px;border-radius:99px;background:var(--pink-text);color:#fff;font-weight:700;text-decoration:none}.board .btn:hover{background:var(--blue);color:#fff}
.board .lnk{display:inline-flex;align-items:center;min-height:44px;padding:0;border:0;background:none;color:var(--blue);font-weight:500;text-decoration:underline;text-underline-offset:.15em;cursor:pointer}.board .lnk:hover{color:var(--pink-text)}
.board .reply{margin:20px 0 0}
.board details{border-top:1px solid #dcdfe8}.board details:last-of-type{border-bottom:1px solid #dcdfe8}
.board summary{min-height:52px;padding:12px 4px;font-weight:700;color:var(--blue);cursor:pointer}
.board .fold{padding:0 4px 18px}
.board .val{display:grid;grid-template-columns:1fr 1fr;gap:20px}.board .val ul{margin:6px 0 0;padding-inline-start:1.2rem}
.board .mat{list-style:none;margin:0;padding:0}
.board .mat li{display:flex;flex-wrap:wrap;gap:0 20px;align-items:center;margin:0}.board .mat b{flex:1 1 12rem;font-weight:500}
@media(max-width:700px){.board .pick{grid-template-columns:1fr 1fr}.board .pick button:last-child:nth-child(odd){grid-column:1/-1}.board .path{grid-auto-flow:row}.board .val{grid-template-columns:1fr}.board .mat b{flex-basis:100%;margin-top:8px}}
@media(max-width:480px){.board .names{grid-template-columns:1fr}.board .step{margin-top:36px}}
</style>
<div class="board">
<h1>קידום העמותה</h1>
<p class="intro">מכירים מישהו שכדאי לו להכיר אותנו? שלושה צעדים, וההודעה מוכנה.</p>
<h2 class="h"><span class="n">1</span>למי פונים היום?</h2>
<div class="pick" id="bp-pick"></div>
<div id="bp-rest" hidden>
<section class="step"><h2 class="h"><span class="n">2</span>מה מציעים?</h2><ol class="path" id="bp-path"></ol></section>
<section class="step">
<h2 class="h"><span class="n">3</span>שולחים הודעה</h2>
<div class="names"><label>שם איש הקשר<input id="bp-contact" autocomplete="off"></label><label>השם שלך<input id="bp-sender" autocomplete="off"></label></div>
<div class="tabs" role="tablist"><button role="tab" id="bp-tab-mail" type="button" aria-controls="bp-panel">מייל</button><button role="tab" id="bp-tab-wa" type="button" aria-controls="bp-panel">וואטסאפ</button></div>
<div class="msg" id="bp-panel" role="tabpanel"><div class="subj" id="bp-subj-row"><span><b>נושא:</b> <span id="bp-subj"></span></span><button class="lnk" id="bp-copy-subj" type="button">העתקת הנושא</button></div><p class="text" id="bp-text"></p><div class="send"><a class="btn" id="bp-send" href="#"></a><button class="lnk" id="bp-copy" type="button">העתקת ההודעה</button></div></div>
<p class="reply"><b>קיבלת תשובה?</b> חברו בינם לבינינו במייל <a href="mailto:info@adhdotech.org">info@adhdotech.org</a>, או כתבו לנו מה מעניין אותם. אנחנו נמשיך משם.</p>
</section>
<section class="step">
<details><summary>מה יוצא להם מזה?</summary><div class="fold val" id="bp-val"></div></details>
<details><summary>דפי מידע וקישורים</summary><div class="fold"><ul class="mat" id="bp-mat"></ul></div></details>
</section>
</div>
</div>
<script>
(function () {
  const D = {"u":{"t":"למי פונים היום?","i":"בוחרים את האדם שאליו פונים, ורואים מה הערך בשבילו ובשביל הארגון, עם הודעה מוכנה, שירות מומלץ וחומרים.","vh":"מה יוצא להם מזה?","vo":"לארגון","mh":"ההודעה","l1":"שם איש הקשר","l2":"השם שלך","tm":"מייל","tw":"וואטסאפ","sl":"נושא:","cs":"העתקת הנושא","cb":"העתקת ההודעה","done":"הועתק","fail":"סמנו והעתיקו ידנית","nh":"קיבלת תשובה?","np":"חברו בינם לבינינו במייל info@adhdotech.org, או כתבו לנו מה מעניין אותם. אנחנו נמשיך משם.","mt":"חומרים לצירוף","pc":"[שם]","ps":"[השם שלך]","next":"אחר כך","ask":"מחיר: כתבו לנו","start":"מתחילים כאן"},"v":{"lecture":["הרצאת מבוא","הרצאה של שעה לכל העובדים על הפרעת קשב בהייטק: האתגרים, היתרונות והסיפור האישי של דודי.","4,400 ש״ח בזום","4,700 ש״ח בהרצאה פרונטלית"],"workshop":["סדנת מנהלים","סדנה מעשית של 4 שעות, עד 15 משתתפים, עם כלים לניהול עובדים עם הפרעת קשב.","9,700 ש״ח",""],"mapping":["מיפוי ADHD ארגוני","סקר אנונימי של עובדים ומנהלים, ודוח עם תוכנית פעולה לארגון.","3,000 עד 9,000 ש״ח","לפי גודל הארגון"],"mentoring":["תוכנית המנטורינג","כ-10 מפגשים אישיים לאורך 12 שבועות, עם מנטור או מנטורית מההייטק שמתמודדים בעצמם עם הפרעת קשב.","תרומה של 1,500 ש״ח","למשתתף או משתתפת"],"give":["תרומה לעמותה","התרומה עוזרת להרחיב את המנטורינג ואת הפעילות בקהילה.","",""],"ambassador":["הכשרת שגריר קשב","הכשרה של עובד או עובדת בארגון, שממשיכים לקדם את הנושא מבפנים.","ask",""],"community":["הקהילה","הרצאות, מיטאפים ואירועים להייטקיסטים עם הפרעת קשב.","",""],"mentor":["להתנדב כמנטור או מנטורית","ליווי של מנטיז לאורך תוכנית המנטורינג.","",""],"sponsor":["מימון מקומות במנטורינג","תמיכה שמאפשרת לעוד אנשים להשתתף בתוכנית.","1,500 ש״ח","לכל מקום"]},"mail":"לתרומה כותבים אל","x":{"site":"העמוד באתר","siteNote":"הקישור כבר נמצא בהודעה.","open":"פתיחה","copyLink":"העתקת קישור","sendMail":"פתיחה בתוכנת המייל","sendWa":"פתיחה בוואטסאפ","mt":"דפי מידע","mtNote":"אפשר לשלוח קישור לדף, או להוריד ולצרף.","view":"צפייה"},"a":[{"id":"di","c":"#eb0f8a","p":["/org-solutions#lecture","הרצאת מבוא"],"v":"lecture","t":["גיוון והכלה","D&I, אחריות חברתית",["הפרעת קשב: החלק שחסר בתוכנית הגיוון שלכם","היי {c},\n\nבסקרים, כאחד מכל עשרה עובדי טכנולוגיה מדווח על הפרעת קשב, ובהרבה תוכניות גיוון אין לזה מקום. רבים מהם לא מספרים על זה בעבודה, ושיח פתוח יכול לשנות את זה.\n\nאני מהקהילה של ADHDoTECH, עמותה שעוזרת לאנשים עם הפרעת קשב להצליח בהייטק. יש לנו הרצאה של שעה לכל העובדים, שפותחת את השיח הזה בגובה העיניים.\n\nפרטים על ההרצאה באתר שלנו:\n{u}\n\nאם זה מעניין, כתבו לי ואחבר אתכם לדודי צור, מייסד העמותה.\n\nתודה,\n{s}"],"היי {c}, מה שלומך? בסקרים, כאחד מכל עשרה עובדי טכנולוגיה מדווח על הפרעת קשב, ובהרבה תוכניות גיוון אין לזה מקום. רבים לא מספרים על זה, ושיח פתוח יכול לשנות את זה. אני מהקהילה של ADHDoTECH, ויש לנו הרצאה של שעה שפותחת את השיח הזה. רלוונטי אליכם?\n\nפרטים על ההרצאה:\n{u}\n\n{s}",["למי שמובילים גיוון והכלה",["מענה לנושא שחסר בהרבה תוכניות גיוון","עובדים שמרגישים שיש להם מקום, ושקל להם יותר לדבר על הפרעת קשב","שיח פתוח על הפרעת קשב בכל החברה"],["צעד ראשון פשוט: הרצאה מוכנה של שעה","נתונים ותוכנית פעולה להצגה בהנהלה, אם ממשיכים למיפוי","שותף אחד לכל ההמשך: מיפוי והכשרת שגריר קשב"]]],"m":[["lecture-onepager-he","הרצאת מבוא","lecture-onepager-he-2"],["adhdotech-onepager-he","מידע כללי","adhdotech-onepager-he-2"],["org-mapping-he","מיפוי ארגוני","org-mapping-he-2"]],"s":[["mapping","נתונים אנונימיים ותוכנית פעולה שאפשר להציג בהנהלה."],["ambassador","מישהו בתוך הארגון שממשיך את השינוי לאורך זמן."]]},{"id":"hr","c":"#f3911c","p":["/org-solutions#lecture","הרצאת מבוא"],"v":"lecture","t":["משאבי אנוש","HR, רווחה, פיתוח ארגוני",["עובדים עם הפרעת קשב: להתחיל לדבר לפני שהם נשחקים","היי {c},\n\nאני מהקהילה של ADHDoTECH, עמותה שעוזרת לאנשים עם הפרעת קשב להצליח בהייטק.\n\nרבים מהעובדים עם הפרעת קשב לא מספרים על זה בעבודה, ולכן קשה לעזור להם לפני שהם נשחקים או עוזבים. הצעד הראשון הוא לפתוח את השיח: הרצאה של שעה לכל העובדים, עם ידע עדכני, סיפור אישי ומצבים מוכרים מההייטק.\n\nאם תרצו להמשיך, יש לנו סדנה שנותנת למנהלים כלים מעשיים, ותוכנית מנטורינג לעובדים שרוצים ליווי אישי.\n\nפרטים על ההרצאה באתר שלנו:\n{u}\n\nאם זה רלוונטי, כתבו לי ואחבר אתכם לדודי צור, מייסד העמותה.\n\nתודה,\n{s}"],"היי {c}, מה שלומך? אני מהקהילה של ADHDoTECH, עמותה שעוזרת לאנשים עם הפרעת קשב להצליח בהייטק. רבים מהעובדים עם הפרעת קשב לא מספרים על זה, ולכן קשה לעזור להם בזמן. יש לנו הרצאה של שעה לכל העובדים שפותחת את השיח, ואפשר להמשיך לסדנת מנהלים ולמנטורינג. רלוונטי אליכם?\n\nפרטים על ההרצאה:\n{u}\n\n{s}",["למי שמובילים משאבי אנוש",["עובדים שקל להם יותר לדבר על הפרעת קשב ולבקש עזרה","מנהלים עם כלים מעשיים, אם ממשיכים לסדנה","סיכוי טוב יותר לשמור על אנשים מוכשרים"],["צעד ראשון פשוט: הרצאה מוכנה של שעה","מסלול המשך ברור: עובדים, אחר כך מנהלים, אחר כך ליווי אישי","ליווי אישי לעובדים דרך המנטורינג, בלי להעמיס על הצוות שלכם"]]],"m":[["lecture-onepager-he","הרצאת מבוא","lecture-onepager-he-2"],["managers-training-he","סדנת מנהלים","managers-training-he-2"],["mentee-onepager-he","מידע למנטיז","mentee-onepager-he-2"]],"s":[["workshop","אחרי שהנושא על השולחן, המנהלים מקבלים כלים מעשיים."],["mentoring","ליווי אישי לעובדים שרוצים יותר."]]},{"id":"mgr","c":"#b7d555","p":["/org-solutions#lecture","הרצאת מבוא"],"v":"lecture","t":["מנהל או מנהלת","R&D, מוצר, תפעול",["להבין טוב יותר את האנשים המוכשרים בצוות","היי {c},\n\nאני מהקהילה של ADHDoTECH, עמותה שעוזרת לאנשים עם הפרעת קשב להצליח בהייטק.\n\nמכירים את זה שמישהו מוכשר מאוד בצוות מפספס פרטים או מועדים, ואתם מוצאים את עצמכם רודפים אחרי משימות? לפעמים הפרעת קשב היא חלק מהסיפור. יש לנו הרצאה של שעה לעובדים ולמנהלים, שמסבירה איך היא נראית בעבודה בהייטק, עם האתגרים והיתרונות.\n\nאחריה אפשר להמשיך לסדנה של 4 שעות למנהלים, עם מודל שיחה למשוב ולתיאום ציפיות ותבניות מוכנות לשימוש.\n\nפרטים על ההרצאה באתר שלנו:\n{u}\n\nאם זה יכול לעזור לכם, כתבו לי ואחבר אתכם לדודי צור, מייסד העמותה.\n\nתודה,\n{s}"],"היי {c}, מה שלומך? אני מהקהילה של ADHDoTECH, עמותה שעוזרת לאנשים עם הפרעת קשב להצליח בהייטק. יש לנו הרצאה של שעה שמסבירה איך הפרעת קשב נראית בעבודה, ואחריה אפשר להמשיך לסדנה עם כלים למנהלים. יכול לעזור לכם?\n\nפרטים על ההרצאה:\n{u}\n\n{s}",["למנהלים ולמנהלות",["שיח פתוח על הפרעת קשב בצוות","סיכוי טוב יותר לשמור על אנשי מפתח","שפה ניהולית אחת, אם ממשיכים לסדנה"],["להבין מה עומד מאחורי פספוסים ועיכובים","צעד ראשון קצר: שעה אחת","אם ממשיכים לסדנה: מודל שיחה ב-4 שלבים ותבניות מוכנות"]]],"m":[["lecture-onepager-he","הרצאת מבוא","lecture-onepager-he-2"],["managers-training-he","סדנת מנהלים","managers-training-he-2"]],"s":[["workshop","אחרי ההיכרות עם הנושא, כלים מעשיים לניהול היומיומי."]]},{"id":"person","c":"#18539b","p":["/mentoring-program#mentees","תוכנית המנטורינג, מנטיז"],"v":"mentoring","t":["אדם פרטי","מי שמתמודד עם הפרעת קשב בהייטק",["מנטור מההייטק שמכיר הפרעת קשב מבפנים","היי {c},\n\nחשבתי עליך, ורציתי לספר לך על ADHDoTECH, עמותה שאני חלק מהקהילה שלה.\n\nיש לנו תוכנית מנטורינג להייטקיסטים עם הפרעת קשב: כ-10 מפגשים אישיים לאורך 12 שבועות, עם מנטור או מנטורית מהתחום שמתמודדים עם זה בעצמם. עובדים על דברים מעשיים, כמו ניהול זמן, ויסות רגשי ותקשורת עם מנהלים ועם הצוות.\n\nמקבלים גם קהילה של אנשים שמבינים בדיוק על מה מדובר.\n\nפרטים על התוכנית באתר שלנו:\n{u}\n\nאם זה מתאים לך, אפשר לכתוב לי ואחבר אותך לצוות התוכנית.\n\n{s}"],"היי {c}, אני מהקהילה של ADHDoTECH, עמותה להייטקיסטים עם הפרעת קשב. יש לנו מנטורינג אישי של 12 שבועות, עם מנטור מההייטק שמכיר את זה מבפנים, וכלים מעשיים לעבודה. חשבתי שאולי יעניין אותך או מישהו שמוכר לך.\n\nפרטים על התוכנית:\n{u}\n\n{s}",["למי שמשתתפים",["עובדים עם כלים מעשיים לניהול זמן ומשימות","תקשורת ברורה יותר עם המנהלים ועם הצוות","תמיכה מקצועית שלא נופלת על המנהל הישיר"],["מנטור או מנטורית מההייטק שמתמודדים עם זה בעצמם","כלים לניהול זמן, לוויסות רגשי ולתקשורת","קהילה של אנשים עם אתגרים דומים"]]],"m":[["mentee-onepager-he","מידע למנטיז","mentee-onepager-he-2"]],"s":[["community","קשרים עם אנשים שמבינים בדיוק על מה מדובר."],["mentor","למי שכבר צברו ניסיון ורוצים לעזור לאחרים."]]},{"id":"donor","c":"#c4006f","p":["/adhd-facts#adhdotech-results","התוצאות שלנו"],"v":"give","t":["תורם או תורמת","קרן, חברה או אדם פרטי",["תרומה שאפשר לראות מה היא עושה","היי {c},\n\nאני מהקהילה של ADHDoTECH, עמותה שעוזרת לאנשים עם הפרעת קשב להצליח בהייטק. רוב העשייה שלנו נשענת על מתנדבים.\n\nב-2027 אנחנו רוצים להרחיב את תוכנית המנטורינג, ומחפשים שותפים שיעזרו לנו להגיע ליותר אנשים. אנחנו מודדים את התוכנית בשאלונים לפני ואחרי, כך שתוכלו לראות מה השתנה אצל המשתתפים. התוצאות, ואיך מדדנו אותן:\n{u}\n\nאשמח לחבר אותך לדודי צור, מייסד העמותה, לשיחה קצרה על הפעילות ועל הדרכים לתמוך.\n\nתודה,\n{s}"],"היי {c}, אני מהקהילה של ADHDoTECH, עמותה שעוזרת לאנשים עם הפרעת קשב להצליח בהייטק. אנחנו מרחיבים ב-2027 את תוכנית המנטורינג ומחפשים שותפים. אפשר לחבר אותך למייסד, דודי צור, לשיחה קצרה?\n\nהתוצאות שלנו, ואיך מדדנו אותן:\n{u}\n\n{s}",["לתורמים",["דוח תוצאות שאפשר לשלב בדיווח על אחריות חברתית","חיבור לנושא שנוגע גם לעובדים שלכם","שותפות גלויה עם עמותה שפועלת בהייטק"],["השפעה שנמדדת בשאלונים לפני ואחרי","קשר ישיר עם מייסד העמותה","רוב העשייה נשענת על מתנדבים"]]],"m":[["esg-report-2023-2024-en","דוח ESG (באנגלית)","esg-report-2023-2024-en"],["adhdotech-onepager-he","מידע כללי","adhdotech-onepager-he-2"]],"s":[["sponsor","לתורמים שרוצים לתמוך ישירות במשתתפים."]]}],"link":{"lecture":"/org-solutions#lecture","workshop":"/org-solutions#managers","mapping":"/org-solutions#mapping","mentoring":"/mentoring-program#mentees","ambassador":"/org-solutions#ambassador","community":"/org-solutions#community","mentor":"/mentoring-program#mentors","sponsor":"/mentoring-program"}};
  const $ = (id) => document.getElementById("bp-" + id);
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  const out = (text, href) => { const e = el("a", text); e.href = href; e.target = "_blank"; e.rel = "noopener"; return e; };
  const KEY = "adt-board-page";
  const SITE = "https://www.adhdotech.org";
  // The chosen contact type and the sender's name are kept on this device; the contact's name is not.
  const st = { a: "", mail: true, sender: "" };
  let contact = "";
  try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  const role = () => D.a.find((x) => x.id === st.a);
  const fill = (x, a) => x.replaceAll("{u}", SITE + a.p[0]).replaceAll("{c}", contact.trim() || D.u.pc).replaceAll("{s}", st.sender.trim() || D.u.ps);
  const buttons = D.a.map((a) => {
    const b = el("button", a.t[0]);
    b.type = "button";
    b.id = "bp-a-" + a.id;
    b.title = a.t[1];
    b.onclick = () => {
      st.a = a.id;
      draw();
      // On a phone the next step can open below the screen: bring it into view.
      const rest = $("rest");
      if (rest.getBoundingClientRect().top > innerHeight * 0.6) {
        rest.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      }
    };
    return b;
  });
  $("pick").append(...buttons);
  // One service on the path: when to offer it, its name, why, and its price.
  function stop(id, why, first) {
    const v = D.v[id], li = el("li"), name = D.link[id] ? out(v[0], D.link[id]) : el("b", v[0]);
    const cost = v[2] === "ask" ? D.u.ask : [v[2], v[3]].filter(Boolean).join(", ");
    li.append(el("small", first ? D.u.start : D.u.next), name, el("p", why));
    if (id === "give") {
      const p = el("p", D.mail + " "), l = el("a", "info@adhdotech.org");
      l.href = "mailto:info@adhdotech.org";
      l.style.fontSize = "inherit";
      p.append(l);
      li.append(p);
    }
    if (cost) li.append(el("p", cost, "cost"));
    return li;
  }
  function material(label, href) {
    const li = el("li"), open = out(D.x.view, href), copyIt = el("button", D.x.copyLink, "lnk");
    open.className = "lnk";
    open.setAttribute("aria-label", D.x.view + ", " + label);
    copyIt.type = "button";
    copyIt.setAttribute("aria-label", D.x.copyLink + ", " + label);
    copyIt.onclick = () => copy(copyIt, SITE + href, D.x.copyLink);
    li.append(el("b", label), open, copyIt);
    return li;
  }
  function draw() {
    const a = role();
    // Nothing else shows until a contact type is chosen.
    $("rest").hidden = !a;
    D.a.forEach((x, i) => buttons[i].setAttribute("aria-pressed", x === a));
    if (!a) return;
    const t = a.t;
    $("path").replaceChildren(stop(a.v, D.v[a.v][1], true), ...a.s.map(([id, why]) => stop(id, why)));
    $("tab-mail").setAttribute("aria-selected", st.mail);
    $("tab-wa").setAttribute("aria-selected", !st.mail);
    $("subj-row").hidden = !st.mail;
    $("subj").textContent = t[2][0];
    const text = fill(st.mail ? t[2][1] : t[3], a), send = $("send");
    $("text").textContent = text;
    send.textContent = st.mail ? D.x.sendMail : D.x.sendWa;
    // No recipient: the sender picks the contact in their own app. Nothing is sent from here.
    send.href = st.mail
      ? "mailto:?subject=" + encodeURIComponent(t[2][0]) + "&body=" + encodeURIComponent(text.replace(/\n/g, "\r\n"))
      : "https://wa.me/?text=" + encodeURIComponent(text);
    send.target = st.mail ? "" : "_blank";
    send.rel = "noopener";
    $("val").replaceChildren(...[[D.u.vo, t[4][1]], [t[4][0], t[4][2]]].map(([head, items]) => {
      const box = el("div"), ul = el("ul");
      ul.append(...items.map((x) => el("li", x)));
      box.append(el("b", head), ul);
      return box;
    }));
    $("mat").replaceChildren(material(D.x.site + ": " + a.p[1], a.p[0]), ...a.m.map(([file, label]) => material(label, "/media/pdf/" + file + ".pdf")));
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
  }
  function copy(button, text, label) {
    const say = (x) => { button.textContent = x; setTimeout(() => { button.textContent = label; }, 1800); };
    navigator.clipboard.writeText(text).then(() => say(D.u.done), () => say(D.u.fail));
  }
  $("copy-subj").onclick = (e) => copy(e.currentTarget, $("subj").textContent, D.u.cs);
  $("copy").onclick = (e) => copy(e.currentTarget, $("text").textContent, D.u.cb);
  $("tab-mail").onclick = () => { st.mail = true; draw(); };
  $("tab-wa").onclick = () => { st.mail = false; draw(); };
  $("sender").value = st.sender;
  $("contact").oninput = (e) => { contact = e.target.value; draw(); };
  $("sender").oninput = (e) => { st.sender = e.target.value; draw(); };
  draw();
})();
</script>
{% endraw %}
