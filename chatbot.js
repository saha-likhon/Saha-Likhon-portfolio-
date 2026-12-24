/* AI chatbot widget — simple FAQ assistant (no API key, runs fully in the browser).
   Answers common questions about Rakesh Saha Likhon in English and Bangla. */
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
    '#sl-chat-btn{position:fixed;right:18px;bottom:18px;z-index:160;width:56px;height:56px;border-radius:50%;border:1px solid var(--line,#333);background:var(--accent,#6c5ce7);color:#fff;font-size:24px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.35)}' +
    '#sl-chat{position:fixed;right:18px;bottom:86px;z-index:160;width:min(340px,calc(100vw - 36px));max-height:min(480px,calc(100dvh - 110px));display:none;flex-direction:column;border:1px solid var(--line,#333);border-radius:16px;overflow:hidden;background:var(--panel,#16161d);color:var(--text,#f2f2f2);box-shadow:0 16px 40px rgba(0,0,0,.45);font:14px/1.5 system-ui,sans-serif}' +
    '#sl-chat.open{display:flex}' +
    '#sl-chat-head{padding:12px 14px;font-weight:700;border-bottom:1px solid var(--line,#333);display:flex;justify-content:space-between;align-items:center}' +
    '#sl-chat-head button{background:none;border:0;color:inherit;font-size:18px;cursor:pointer}' +
    '#sl-chat-log{padding:12px;overflow-y:auto;display:flex;flex-direction:column;gap:8px}' +
    '.sl-msg{max-width:85%;padding:8px 11px;border-radius:12px;white-space:pre-wrap;word-break:break-word}' +
    '.sl-bot{align-self:flex-start;background:rgba(127,127,127,.18)}' +
    '.sl-user{align-self:flex-end;background:var(--accent,#6c5ce7);color:#fff}' +
    '#sl-chat-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 10px}' +
    '#sl-chat-chips button{border:1px solid var(--line,#444);background:none;color:inherit;border-radius:999px;padding:4px 10px;cursor:pointer;font-size:12px}' +
    '#sl-chat-form{display:flex;gap:8px;padding:10px;border-top:1px solid var(--line,#333)}' +
    '#sl-chat-input{flex:1;min-width:0;border:1px solid var(--line,#444);border-radius:10px;padding:9px;background:transparent;color:inherit}' +
    '#sl-chat-form button{border:0;border-radius:10px;padding:9px 14px;background:var(--accent,#6c5ce7);color:#fff;cursor:pointer}';
  document.head.appendChild(style);

  var btn = document.createElement('button');
  btn.id = 'sl-chat-btn'; btn.type = 'button'; btn.textContent = '💬';
  btn.setAttribute('aria-label', 'Open AI chatbot / AI চ্যাটবট খুলুন');
  btn.setAttribute('aria-expanded', 'false');

  var box = document.createElement('section');
  box.id = 'sl-chat'; box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'AI FAQ chatbot');
  box.innerHTML =
    '<div id="sl-chat-head"><span>🤖 AI Assistant · FAQ</span>' +
    '<button type="button" id="sl-chat-close" aria-label="Close chat">×</button></div>' +
    '<div id="sl-chat-log" aria-live="polite"></div>' +
    '<div id="sl-chat-chips"></div>' +
    '<form id="sl-chat-form"><input id="sl-chat-input" type="text" autocomplete="off" ' +
    'placeholder="Ask a question… / প্রশ্ন করুন…" aria-label="Your question">' +
    '<button type="submit">Send</button></form>';
  document.body.appendChild(btn);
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
    var typing = add('…', 'sl-bot');
    setTimeout(function () { typing.textContent = answer(q); log.scrollTop = log.scrollHeight; }, 450);
  }
  ['Who is Likhon?', 'নকশী কীবোর্ড কী?', 'What projects?', 'How to contact?'].forEach(function (label) {
    var c = document.createElement('button');
    c.type = 'button'; c.textContent = label;
    c.addEventListener('click', function () { ask(label); });
    box.querySelector('#sl-chat-chips').appendChild(c);
  });
  function toggle(open) {
    box.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    if (open) {
      if (!greeted) { greeted = true; add(document.documentElement.dataset.lang === 'bn' ? answer('হ্যালো') : answer('hello'), 'sl-bot'); }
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
