/* AI chatbot widget — professional FAQ assistant (no API key, runs fully in the browser).
   Suggested questions are in English; answers work in English and Bangla. */
(function () {
  'use strict';
  if (document.getElementById('sl-chat-btn')) return;

  var FAQ = [
    { k: ['hello','hi','hey','salam','assalamu','হ্যালো','হাই','সালাম','আসসালামু'],
      en: 'Hello! 👋 I am Likhon\'s FAQ assistant. Ask me about his projects, Nokshi Keyboard, Nabbo, skills or how to contact him.',
      bn: 'হ্যালো! 👋 আমি লিখনের FAQ সহকারী। তাঁর প্রজেক্ট, নকশী কীবোর্ড, Nabbo, দক্ষতা বা যোগাযোগ নিয়ে জিজ্ঞাসা করুন।' },
    { k: ['who','about','likhon','rakesh','কে','পরিচয়','সম্পর্কে','লিখন'],
      en: 'Rakesh Saha Likhon is a student from Sherpur, Bangladesh, and an aspiring app and web developer who loves AI and technology. He created Nokshi Keyboard and Nabbo.',
      bn: 'রাকেশ সাহা লিখন শেরপুর, বাংলাদেশের একজন শিক্ষার্থী এবং Aspiring App ও Web Developer। তিনি AI ও প্রযুক্তি ভালোবাসেন এবং নকশী কীবোর্ড ও Nabbo তৈরি করেছেন।' },
    { k: ['nokshi','keyboard','নকশী','কীবোর্ড','কিবোর্ড'],
      en: 'Nokshi Keyboard is a free, open-source Bangla keyboard for Android (v4.1.0) with Avro, National, Probhat and Bangla layouts. See the Nokshi page on this site to download it.',
      bn: 'নকশী কীবোর্ড অ্যান্ড্রয়েডের জন্য ফ্রি, ওপেন সোর্স বাংলা কিবোর্ড (v4.1.0) — অভ্র, জাতীয়, প্রভাত ও বাংলা লেআউটসহ। ডাউনলোড করতে এই সাইটের Nokshi পেজ দেখুন।' },
    { k: ['nabbo','downloader','download video','ডাউনলোডার'],
      en: 'Nabbo is a free video and audio downloader for Android (v0.2.4 Beta): paste a link, choose quality and download. See the Nabbo page on this site.',
      bn: 'Nabbo অ্যান্ড্রয়েডের জন্য ফ্রি ভিডিও ও অডিও ডাউনলোডার (v0.2.4 Beta): লিংক বসিয়ে কোয়ালিটি বেছে ডাউনলোড করা যায়। এই সাইটের Nabbo পেজ দেখুন।' },
    { k: ['project','projects','app','apps','website','built','প্রজেক্ট','অ্যাপ','ওয়েবসাইট','বানিয়েছেন'],
      en: 'Featured projects: Nokshi Keyboard, Nabbo, VEXON MUSIC (ad-free offline music player), FoodBox Nalitabari (e-commerce site), Chayer Dam (free resources) and Ishwar Moni Kutir (temple website). Scroll to the Projects section for links.',
      bn: 'বাছাই করা প্রজেক্ট: নকশী কীবোর্ড, Nabbo, VEXON MUSIC, FoodBox Nalitabari, Chayer Dam ও Ishwar Moni Kutir। লিংকের জন্য প্রজেক্ট অংশটি দেখুন।' },
    { k: ['skill','skills','tech','stack','language','দক্ষতা','প্রযুক্তি','ভাষা'],
      en: 'Skills: HTML, CSS and JavaScript, with Supabase, Vercel and GitHub. He speaks Bangla, English and Hindi.',
      bn: 'দক্ষতা: HTML, CSS ও JavaScript, সঙ্গে Supabase, Vercel ও GitHub। তিনি বাংলা, ইংরেজি ও হিন্দি জানেন।' },
    { k: ['hire','service','services','make','build','price','cost','order','কাজ','বানাতে','দাম','খরচ','অর্ডার'],
      en: 'Likhon can build websites and Android apps. To start a project, message him on WhatsApp (+8801964496575) or email sahalikhon.official@gmail.com with your idea — he will reply with next steps.',
      bn: 'লিখন ওয়েবসাইট ও অ্যান্ড্রয়েড অ্যাপ বানাতে পারেন। প্রজেক্ট শুরু করতে WhatsApp (+8801964496575) বা ইমেইলে (sahalikhon.official@gmail.com) আপনার আইডিয়া পাঠান।' },
    { k: ['contact','email','whatsapp','phone','reach','যোগাযোগ','ইমেইল','হোয়াটসঅ্যাপ','ফোন'],
      en: 'Contact: email sahalikhon.official@gmail.com, WhatsApp +8801964496575, GitHub @saha-likhon. Social links are in the Contact section below.',
      bn: 'যোগাযোগ: ইমেইল sahalikhon.official@gmail.com, WhatsApp +8801964496575, GitHub @saha-likhon।' },
    { k: ['where','location','live','from','কোথায়','থাকেন','অবস্থান','শেরপুর'],
      en: 'Likhon lives in Sherpur, Bangladesh.',
      bn: 'লিখন শেরপুর, বাংলাদেশে থাকেন।' },
    { k: ['blog','post','ব্লগ'],
      en: 'Yes, there is a blog page with posts and updates — use the Blog link in the top menu.',
      bn: 'হ্যাঁ, পোস্ট ও আপডেটের জন্য ব্লগ পেজ আছে — উপরের মেনুর ব্লগ লিংক ব্যবহার করুন।' },
    { k: ['github','repo','code','গিটহাব'],
      en: 'His GitHub is github.com/saha-likhon — live stats are shown on this page too.',
      bn: 'তাঁর GitHub: github.com/saha-likhon — এই পেজেও লাইভ স্ট্যাটস দেখা যায়।' },
    { k: ['thank','thanks','ধন্যবাদ'],
      en: 'You are welcome! 😊 Anything else about Likhon or his projects?',
      bn: 'স্বাগতম! 😊 লিখন বা তাঁর প্রজেক্ট নিয়ে আর কিছু জানতে চান?' }
  ];
  var FALLBACK = {
    en: 'Sorry, I only answer simple FAQs. Try asking about Nokshi Keyboard, Nabbo, projects, skills or contact — or email sahalikhon.official@gmail.com.',
    bn: 'দুঃখিত, আমি শুধু সাধারণ প্রশ্নের উত্তর দিই। নকশী কীবোর্ড, Nabbo, প্রজেক্ট, দক্ষতা বা যোগাযোগ নিয়ে জিজ্ঞাসা করুন — অথবা ইমেইল করুন sahalikhon.official@gmail.com।'
  };
  function isBn(q) { return /[\u0980-\u09FF]/.test(q); }
  function answer(q) {
    var s = q.toLowerCase(), best = null, bestScore = 0;
    FAQ.forEach(function (f) {
      var score = 0;
      f.k.forEach(function (k) { if (s.indexOf(k) !== -1) score += k.length; });
      if (score > bestScore) { bestScore = score; best = f; }
    });
    var lang = isBn(q) ? 'bn' : 'en';
    return best ? best[lang] : FALLBACK[lang];
  }

  var style = document.createElement('style');
  style.textContent =
    '@keyframes sl-pop{from{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none}}' +
    '@keyframes sl-pulse{0%{box-shadow:0 0 0 0 rgba(46,213,115,.55)}70%{box-shadow:0 0 0 9px rgba(46,213,115,0)}100%{box-shadow:0 0 0 0 rgba(46,213,115,0)}}' +
    '#sl-chat-btn{position:fixed;right:20px;bottom:20px;z-index:9999;display:flex;align-items:center;gap:9px;height:62px;padding:0 22px 0 18px;border:1px solid rgba(255,255,255,.25);border-radius:999px;background:linear-gradient(135deg,#6c5ce7,#4834d4 55%,#00b894);color:#fff;font:700 16px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 14px 36px rgba(72,52,212,.45);transition:transform .2s,box-shadow .2s}' +
    '#sl-chat-btn:hover{transform:translateY(-3px);box-shadow:0 20px 44px rgba(72,52,212,.55)}' +
    '#sl-chat-btn .sl-dot{width:11px;height:11px;border-radius:50%;background:#2ed573;animation:sl-pulse 2s infinite}' +
    '#sl-chat{position:fixed;right:20px;bottom:96px;z-index:9999;display:none;flex-direction:column;width:min(430px,calc(100vw - 24px));height:min(650px,calc(100dvh - 116px));overflow:hidden;border:1px solid rgba(127,127,127,.35);border-radius:24px;background:var(--panel,#14141c);color:var(--text,#f5f5f7);font:15px/1.55 system-ui,sans-serif;box-shadow:0 30px 80px rgba(0,0,0,.5)}' +
    '#sl-chat.open{display:flex;animation:sl-pop .28s cubic-bezier(.2,.9,.3,1.2)}' +
    '#sl-chat-head{display:flex;align-items:center;gap:13px;padding:18px 20px;background:linear-gradient(135deg,#6c5ce7,#4834d4 55%,#00b894);color:#fff}' +
    '#sl-chat-avatar{display:grid;place-items:center;width:50px;height:50px;flex:0 0 50px;border-radius:16px;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.35);font-size:26px}' +
    '#sl-chat-head h2{margin:0;font-size:18px;line-height:1.25}' +
    '#sl-chat-head p{margin:2px 0 0;font-size:13px;opacity:.92}' +
    '#sl-chat-close{margin-left:auto;width:38px;height:38px;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font-size:22px;line-height:1;cursor:pointer}' +
    '#sl-chat-close:hover{background:rgba(255,255,255,.32)}' +
    '#sl-chat-log{flex:1;padding:18px;overflow-y:auto;display:flex;flex-direction:column;gap:11px;background:radial-gradient(420px 220px at 100% 0,rgba(108,92,231,.16),transparent),rgba(127,127,127,.06)}' +
    '.sl-msg{max-width:86%;padding:11px 15px;border-radius:18px;white-space:pre-wrap;word-break:break-word;box-shadow:0 4px 14px rgba(0,0,0,.12)}' +
    '.sl-bot{align-self:flex-start;background:rgba(127,127,127,.16);border:1px solid rgba(127,127,127,.22);border-bottom-left-radius:6px}' +
    '.sl-user{align-self:flex-end;background:linear-gradient(135deg,#6c5ce7,#4834d4);color:#fff;border-bottom-right-radius:6px}' +
    '#sl-chat-suggest{padding:13px 16px 4px}' +
    '#sl-chat-suggest p{margin:0 0 9px;font-size:12px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;opacity:.65}' +
    '#sl-chat-chips{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
    '#sl-chat-chips button{padding:10px 12px;border:1px solid rgba(108,92,231,.55);border-radius:14px;background:rgba(108,92,231,.1);color:inherit;font:600 13.5px/1.35 system-ui,sans-serif;text-align:left;cursor:pointer;transition:background .18s,transform .18s}' +
    '#sl-chat-chips button:hover{background:rgba(108,92,231,.28);transform:translateY(-1px)}' +
    '#sl-chat-form{display:flex;gap:10px;padding:14px 16px 8px}' +
    '#sl-chat-input{flex:1;min-width:0;border:1px solid rgba(127,127,127,.4);border-radius:999px;padding:13px 17px;background:transparent;color:inherit;font:inherit;outline:none}' +
    '#sl-chat-input:focus{border-color:#6c5ce7;box-shadow:0 0 0 3px rgba(108,92,231,.25)}' +
    '#sl-chat-form button{width:50px;height:50px;flex:0 0 50px;border:0;border-radius:50%;background:linear-gradient(135deg,#6c5ce7,#00b894);color:#fff;font-size:19px;cursor:pointer}' +
    '#sl-chat-foot{padding:0 16px 12px;text-align:center;font-size:12px;opacity:.6}' +
    '@media(max-width:560px){#sl-chat{right:12px;bottom:92px}#sl-chat-btn{right:14px;bottom:14px;height:58px}}';
  document.head.appendChild(style);

  var btn = document.createElement('button');
  btn.id = 'sl-chat-btn'; btn.type = 'button';
  btn.innerHTML = '<span aria-hidden="true">💬</span><span>Ask AI</span><span class="sl-dot" aria-hidden="true"></span>';
  btn.setAttribute('aria-label', 'Open AI chatbot');
  btn.setAttribute('aria-expanded', 'false');

  var box = document.createElement('section');
  box.id = 'sl-chat'; box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'AI FAQ chatbot');
  box.innerHTML =
    '<div id="sl-chat-head"><div id="sl-chat-avatar" aria-hidden="true">🤖</div>' +
    '<div><h2>Likhon AI Assistant</h2><p>● Online · Replies instantly</p></div>' +
    '<button type="button" id="sl-chat-close" aria-label="Close chat">×</button></div>' +
    '<div id="sl-chat-log" aria-live="polite"></div>' +
    '<div id="sl-chat-suggest"><p>Suggested questions</p><div id="sl-chat-chips"></div></div>' +
    '<form id="sl-chat-form"><input id="sl-chat-input" type="text" autocomplete="off" ' +
    'placeholder="Ask about projects, skills, contact…" aria-label="Your question">' +
    '<button type="submit" aria-label="Send message">➤</button></form>' +
    '<div id="sl-chat-foot">FAQ assistant · Answers in English &amp; Bangla</div>';
  btn.setAttribute('translate', 'no'); box.setAttribute('translate', 'no'); box.setAttribute('lang', 'en'); document.body.appendChild(btn);
  document.body.appendChild(box);

  var log = box.querySelector('#sl-chat-log');
  var input = box.querySelector('#sl-chat-input');
  var greeted = false;
  function add(text, who) {
    var d = document.createElement('div');
    d.className = 'sl-msg ' + who; d.textContent = text;
    log.appendChild(d); log.scrollTop = log.scrollHeight;
    return d;
  }
  function ask(q) {
    q = (q || '').trim(); if (!q) return;
    add(q, 'sl-user'); input.value = '';
    var typing = add('● ● ●', 'sl-bot');
    setTimeout(function () { typing.textContent = answer(q); log.scrollTop = log.scrollHeight; }, 500);
  }
  ['Who is Likhon?', 'What is Nokshi Keyboard?', 'What is Nabbo?',
   'Show his projects', 'What are his skills?', 'How can I hire him?'].forEach(function (label) {
    var c = document.createElement('button');
    c.type = 'button'; c.textContent = label;
    c.addEventListener('click', function () { ask(label); });
    box.querySelector('#sl-chat-chips').appendChild(c);
  });
  function toggle(open) {
    box.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    if (open) {
      if (!greeted) { greeted = true; add(answer('hello'), 'sl-bot'); }
      input.focus();
    }
  }
  btn.addEventListener('click', function () { toggle(!box.classList.contains('open')); });
  box.querySelector('#sl-chat-close').addEventListener('click', function () { toggle(false); });
  box.querySelector('#sl-chat-form').addEventListener('submit', function (e) {
    e.preventDefault(); ask(input.value);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && box.classList.contains('open')) toggle(false);
  });
})();
