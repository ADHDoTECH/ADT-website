---
title: "Promote ADHDoTECH"
description: "Know someone who should hear about ADHDoTECH? Choose who you're writing to and send a ready message about our services by email or WhatsApp."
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
<h1>Promote ADHDoTECH</h1>
<p class="intro">Know someone who should hear about us? Three steps, and the message is ready.</p>
<h2 class="h"><span class="n">1</span>Who are you writing to today?</h2>
<div class="pick" id="bp-pick"></div>
<div id="bp-rest" hidden>
<section class="step"><h2 class="h"><span class="n">2</span>What to offer</h2><ol class="path" id="bp-path"></ol></section>
<section class="step">
<h2 class="h"><span class="n">3</span>Send a message</h2>
<div class="names"><label>Contact’s name<input id="bp-contact" autocomplete="off"></label><label>Your name<input id="bp-sender" autocomplete="off"></label></div>
<div class="tabs" role="tablist"><button role="tab" id="bp-tab-mail" type="button" aria-controls="bp-panel">Email</button><button role="tab" id="bp-tab-wa" type="button" aria-controls="bp-panel">WhatsApp</button></div>
<div class="msg" id="bp-panel" role="tabpanel"><div class="subj" id="bp-subj-row"><span><b>Subject:</b> <span id="bp-subj"></span></span><button class="lnk" id="bp-copy-subj" type="button">Copy subject</button></div><p class="text" id="bp-text"></p><div class="send"><a class="btn" id="bp-send" href="#"></a><button class="lnk" id="bp-copy" type="button">Copy message</button></div></div>
<p class="reply"><b>Did they reply?</b> Introduce us by email at <a href="mailto:info@adhdotech.org">info@adhdotech.org</a>, or tell us what interests them. We’ll take it from there.</p>
</section>
<section class="step">
<details><summary>What’s in it for them?</summary><div class="fold val" id="bp-val"></div></details>
<details><summary>Brochures and links</summary><div class="fold"><ul class="mat" id="bp-mat"></ul></div></details>
</section>
</div>
</div>
<script>
(function () {
  const D = {"u":{"t":"Who are you writing to today?","i":"Choose the person you are writing to and see the value for them and their organization, with a ready message, a recommended service and brochures.","vh":"What’s in it for them?","vo":"For the organization","mh":"Your message","l1":"Contact’s name","l2":"Your name","tm":"Email","tw":"WhatsApp","sl":"Subject:","cs":"Copy subject","cb":"Copy message","done":"Copied","fail":"Select and copy by hand","nh":"Did they reply?","np":"Introduce us by email at info@adhdotech.org, or tell us what interests them. We’ll take it from there.","mt":"Brochures to attach","pc":"[name]","ps":"[your name]","next":"Next","ask":"Price: write to us","start":"Start here"},"v":{"lecture":["Introductory lecture","One hour for all employees on ADHD in high-tech: the challenges, the strengths and Dudi’s own story.","NIS 4,400 on Zoom","NIS 4,700 in person"],"workshop":["Manager workshop","A practical 4-hour workshop for up to 15 people, with tools for managing employees with ADHD.","NIS 9,700",""],"mapping":["Organizational ADHD mapping","An anonymous survey of employees and managers, and a report with an action plan.","NIS 3,000 to 9,000","depends on the size of the organization"],"mentoring":["Mentoring program","About 10 one-on-one sessions over 12 weeks with a high-tech mentor who has ADHD too.","A donation of NIS 1,500","per mentee"],"give":["Donation","A donation helps us grow the mentoring program and our community work.","",""],"ambassador":["ADHD ambassador training","Training for an employee who keeps the topic moving from inside the organization.","ask",""],"community":["The community","Lectures, meetups and events for people with ADHD in high-tech.","",""],"mentor":["Volunteer as a mentor","Supporting a mentee through the mentoring program.","",""],"sponsor":["Sponsor mentoring places","Support that lets more people join the program.","NIS 1,500","per place"]},"mail":"To donate, write to","x":{"site":"The page on our website","siteNote":"The link is already in your message.","open":"Open","copyLink":"Copy link","sendMail":"Open in your email app","sendWa":"Open in WhatsApp","mt":"Brochures","mtNote":"Send a link to the brochure, or download and attach it.","view":"View"},"a":[{"id":"di","c":"#eb0f8a","p":["/en/org-solutions#lecture","Introductory lecture"],"v":"lecture","t":["Diversity & inclusion","D&I, social responsibility",["ADHD: the missing part of your D&I program","Hi {c},\n\nIn surveys, about one in ten tech workers report ADHD, and many D&I programs have no place for it. Many of them don’t talk about it at work, and an open conversation can change that.\n\nI’m part of the ADHDoTECH community. We’re a nonprofit that helps people with ADHD succeed in high-tech. We offer a one-hour lecture for all employees that starts this conversation in a down-to-earth way.\n\nAbout the lecture, on our website:\n{u}\n\nIf it interests you, reply to me and I’ll introduce you to David (Dudi) Tsur, our founder.\n\nThanks,\n{s}"],"Hi {c}, how are you? In surveys, about one in ten tech workers report ADHD, and many D&I programs have no place for it. Many don’t talk about it, and an open conversation can change that. I’m part of the ADHDoTECH community, and we have a one-hour lecture that starts this conversation. Could it be relevant to you?\n\nAbout the lecture:\n{u}\n\n{s}",["For the D&I lead",["Covers a topic many D&I programs miss","Employees who feel they belong and find it easier to talk about ADHD","An open conversation about ADHD across the company"],["A simple first step: a ready-made one-hour lecture","Data and an action plan to show leadership, if you continue to the mapping","One partner for what comes next: mapping and ambassador training"]]],"m":[["lecture-onepager-en","Introductory lecture","lecture-onepager-en-2"],["adhdotech-onepager-en","General information","adhdotech-onepager-en-2"],["org-mapping-en","Organizational mapping","org-mapping-en-2"]],"s":[["mapping","Anonymous data and an action plan to show leadership."],["ambassador","Someone inside the organization who keeps the change going."]]},{"id":"hr","c":"#f3911c","p":["/en/org-solutions#lecture","Introductory lecture"],"v":"lecture","t":["Human resources","HR, wellbeing, development",["Employees with ADHD: start talking before they burn out","Hi {c},\n\nI’m part of the ADHDoTECH community. We’re a nonprofit that helps people with ADHD succeed in high-tech.\n\nMany employees with ADHD don’t talk about it at work, so it’s hard to help them before they burn out or leave. The first step is to open the conversation: a one-hour lecture for all employees, with up-to-date knowledge, a personal story and familiar situations from high-tech.\n\nIf you’d like to continue, we have a workshop that gives managers practical tools, and a mentoring program for employees who want personal support.\n\nAbout the lecture, on our website:\n{u}\n\nIf it’s relevant, reply to me and I’ll introduce you to David (Dudi) Tsur, our founder.\n\nThanks,\n{s}"],"Hi {c}, how are you? I’m part of the ADHDoTECH community. We’re a nonprofit that helps people with ADHD succeed in high-tech. Many employees with ADHD don’t talk about it, so it’s hard to help them in time. We have a one-hour lecture for all employees that opens the conversation, and you can continue to a manager workshop and mentoring. Could it be relevant to you?\n\nAbout the lecture:\n{u}\n\n{s}",["For the HR lead",["Employees who find it easier to talk about ADHD and ask for help","Managers with practical tools, if you continue to the workshop","A better chance of keeping talented people"],["A simple first step: a ready-made one-hour lecture","A clear path: employees, then managers, then personal support","Personal support for employees through mentoring, without adding work for your team"]]],"m":[["lecture-onepager-en","Introductory lecture","lecture-onepager-en-2"],["managers-training-en","Manager workshop","managers-training-en-2"],["mentee-onepager-en","For mentees","mentee-onepager-en-2"]],"s":[["workshop","Once the topic is on the table, managers get practical tools."],["mentoring","Personal support for employees who want more."]]},{"id":"mgr","c":"#b7d555","p":["/en/org-solutions#lecture","Introductory lecture"],"v":"lecture","t":["Manager","R&D, product, operations",["Understanding the talented people on your team","Hi {c},\n\nI’m part of the ADHDoTECH community. We’re a nonprofit that helps people with ADHD succeed in high-tech.\n\nDo you have someone very talented on your team who misses details or deadlines, so you end up chasing tasks? Sometimes ADHD is part of the story. We have a one-hour lecture for employees and managers that explains what it looks like at work in high-tech, with its challenges and strengths.\n\nAfter it, you can continue to a 4-hour workshop for managers, with a conversation model for feedback and setting expectations and ready-to-use templates.\n\nAbout the lecture, on our website:\n{u}\n\nIf this could help you, reply to me and I’ll introduce you to David (Dudi) Tsur, our founder.\n\nThanks,\n{s}"],"Hi {c}, how are you? I’m part of the ADHDoTECH community. We’re a nonprofit that helps people with ADHD succeed in high-tech. We have a one-hour lecture that explains what ADHD looks like at work, and you can continue to a workshop with tools for managers. Could it help you?\n\nAbout the lecture:\n{u}\n\n{s}",["For the manager",["An open conversation about ADHD in the team","A better chance of keeping key people","One shared management language, if you continue to the workshop"],["Understanding what’s behind missed details and delays","A short first step: one hour","If you continue to the workshop: a 4-step conversation model and ready-made templates"]]],"m":[["lecture-onepager-en","Introductory lecture","lecture-onepager-en-2"],["managers-training-en","Manager workshop","managers-training-en-2"]],"s":[["workshop","After the introduction, practical tools for day-to-day management."]]},{"id":"person","c":"#18539b","p":["/en/mentoring-program#mentees","Mentoring program, mentees"],"v":"mentoring","t":["Individual","Someone with ADHD in high-tech",["A high-tech mentor who knows ADHD first-hand","Hi {c},\n\nI thought of you and wanted to tell you about ADHDoTECH, a nonprofit whose community I’m part of.\n\nWe run a mentoring program for people with ADHD in high-tech: about 10 one-on-one sessions over 12 weeks, with a mentor from the industry who has ADHD too. You work on practical things, such as managing time, regulating emotions and communicating with managers and your team.\n\nYou also join a community of people who know exactly what it’s like.\n\nAbout the program, on our website:\n{u}\n\nIf it suits you, reply to me and I’ll introduce you to the program team.\n\n{s}"],"Hi {c}, I’m part of the ADHDoTECH community. We’re a nonprofit for people with ADHD in high-tech. We run a 12-week one-on-one mentoring program, with a high-tech mentor who has ADHD too and practical tools for work. I thought it might interest you or someone you know.\n\nAbout the program:\n{u}\n\n{s}",["For the participant",["Employees with practical tools for managing time and tasks","Clearer communication with managers and the team","Professional support that doesn’t fall on the direct manager"],["A high-tech mentor who has ADHD too","Tools for managing time, regulating emotions and communicating","A community of people with similar challenges"]]],"m":[["mentee-onepager-en","For mentees","mentee-onepager-en-2"]],"s":[["community","Connections with people who know exactly what it’s like."],["mentor","For people with experience who want to help others."]]},{"id":"donor","c":"#c4006f","p":["/en/adhd-facts#adhdotech-results","Our results"],"v":"give","t":["Donor","Foundation, company or individual",["A donation whose impact you can see","Hi {c},\n\nI’m part of the ADHDoTECH community. We’re an Israeli nonprofit that helps people with ADHD succeed in high-tech. Most of our work is done by volunteers.\n\nIn 2027 we want to grow our mentoring program, and we’re looking for partners who can help us reach more people. We measure the program with questionnaires before and after, so you can see what changed for participants. Our results, and how we measured them:\n{u}\n\nI’d be glad to introduce you to David (Dudi) Tsur, our founder, for a short call about our work and the ways to support it.\n\nThank you,\n{s}"],"Hi {c}, I’m part of the ADHDoTECH community. We’re an Israeli nonprofit that helps people with ADHD succeed in high-tech. We’re growing our mentoring program in 2027 and looking for partners. Could I introduce you to our founder, Dudi Tsur, for a short call?\n\nOur results, and how we measured them:\n{u}\n\n{s}",["For the donor",["A results report you can use in social-impact reporting","A cause that touches your own employees too","A visible partnership with a nonprofit working in high-tech"],["Impact measured with questionnaires before and after","A direct line to the founder","Most of the work is done by volunteers"]]],"m":[["esg-report-2023-2024-en","ESG report: program results","esg-report-2023-2024-en"],["adhdotech-onepager-en","General information","adhdotech-onepager-en-2"]],"s":[["sponsor","For donors who want to support participants directly."]]}],"link":{"lecture":"/en/org-solutions#lecture","workshop":"/en/org-solutions#managers","mapping":"/en/org-solutions#mapping","mentoring":"/en/mentoring-program#mentees","ambassador":"/en/org-solutions#ambassador","community":"/en/org-solutions#community","mentor":"/en/mentoring-program#mentors","sponsor":"/en/mentoring-program"}};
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
