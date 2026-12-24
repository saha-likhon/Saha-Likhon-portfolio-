/* Shared English/Bangla language switch for sahalikhon.is-a.dev.
   English is the default. Choosing Bangla translates the whole page
   (including FAQ) and is remembered in localStorage under "lang",
   the same key the home page uses, so the choice carries site-wide. */
(function () {
  var PAIRS = [
    // Common navigation / footer
    ["Saha Likhon", "সাহা লিখন"],
    ["Rakesh Saha Likhon", "রাকেশ সাহা লিখন"],
    ["Let's talk", "কথা বলি"],
    ["Let’s talk", "কথা বলি"],
    ["Projects", "প্রজেক্ট"],
    ["Process", "প্রক্রিয়া"],
    ["About", "পরিচিতি"],
    ["Blog", "ব্লগ"],
    ["FAQ", "প্রশ্নোত্তর"],
    ["Toggle theme", "থিম বদলান"],
    ["Language", "ভাষা"],
    ["All rights reserved.", "সর্বস্বত্ব সংরক্ষিত।"],
    ["All rights reserved", "সর্বস্বত্ব সংরক্ষিত"],
    ["© 2026 Saha Likhon", "© ২০২৬ সাহা লিখন"],
    ["Back to top", "উপরে ফিরুন"],
    ["Home", "হোম"],
    ["Contact", "যোগাযোগ"],
    ["Download", "ডাউনলোড"],
    ["Details", "বিস্তারিত"],
    ["Website", "ওয়েবসাইট"],
    ["Features", "ফিচার"],
    ["Screenshots", "স্ক্রিনশট"],
    ["Copy", "কপি"],
    ["Copied", "কপি হয়েছে"],
    ["Aspiring App and Web Developer", "Aspiring App and Web Developer"],
    ["3D button idea: Venom Button by", "3D বাটনের আইডিয়া: Venom Button, তৈরি করেছেন"],
    // Blog
    ["Blog — Rakesh Saha Likhon | Android, Web & Building in Public", "ব্লগ — রাকেশ সাহা লিখন | অ্যান্ড্রয়েড, ওয়েব ও প্রকাশ্যে তৈরি"],
    ["Notes on building in public", "প্রকাশ্যে বানানোর নোট"],
    ["I write about Android apps, web development, AI tools, and what I learn while building products from Sherpur, Bangladesh.", "আমি অ্যান্ড্রয়েড অ্যাপ, ওয়েব ডেভেলপমেন্ট, AI টুল এবং শেরপুর, বাংলাদেশ থেকে প্রোডাক্ট বানাতে গিয়ে যা শিখি, তা নিয়ে লিখি।"],
    ["Why I built Nokshi Keyboard", "কেন নকশী কীবোর্ড বানালাম"],
    ["The first app I ever shipped is still the one I care about most. Here is why a Bangla keyboard felt worth building.", "আমার প্রকাশ করা প্রথম অ্যাপটাই এখনও আমার কাছে সবচেয়ে প্রিয়। কেন একটি বাংলা কীবোর্ড বানানো জরুরি মনে হয়েছিল, সেটাই এখানে।"],
    ["Bangla typing should feel native, not borrowed. I wanted a keyboard where Avro, Jatiya and Probhat layouts, emoji, stickers and GIFs live together without ads or tracking.", "বাংলা টাইপিং হওয়া উচিত নিজের মতো, ধার করা নয়। আমি এমন একটি কীবোর্ড চেয়েছিলাম যেখানে অভ্র, জাতীয় ও প্রভাত লেআউট, ইমোজি, স্টিকার আর GIF একসাথে থাকবে, বিজ্ঞাপন বা ট্র্যাকিং ছাড়া।"],
    ["Building it taught me Android fundamentals: input method services, layouts, themes, and shipping updates people actually install.", "এটি বানাতে গিয়ে অ্যান্ড্রয়েডের মূল বিষয়গুলো শিখেছি: ইনপুট মেথড সার্ভিস, লেআউট, থিম, আর মানুষ সত্যিই ইনস্টল করে এমন আপডেট প্রকাশ করা।"],
    ["Try Nokshi Keyboard", "নকশী কীবোর্ড দেখুন"],
    ["What building Nabbo taught me about Android", "Nabbo বানাতে গিয়ে অ্যান্ড্রয়েড সম্পর্কে যা শিখলাম"],
    ["Paste a link, pick a quality, download. The idea is simple; making it reliable on real phones was the lesson.", "লিংক বসান, কোয়ালিটি বেছে নিন, ডাউনলোড করুন। আইডিয়াটা সহজ; আসল ফোনে নির্ভরযোগ্য করাটাই ছিল শিক্ষা।"],
    ["Nabbo started as a small experiment with yt-dlp on Android. It grew into lessons about background work, storage permissions, formats, and honest beta labels.", "Nabbo শুরু হয়েছিল অ্যান্ড্রয়েডে yt-dlp নিয়ে ছোট্ট একটি পরীক্ষা হিসেবে। সেখান থেকে শিখেছি ব্যাকগ্রাউন্ড কাজ, স্টোরেজ অনুমতি, ফরম্যাট, আর সৎভাবে বেটা লেবেল দেওয়া।"],
    ["It is still in beta, and saying so clearly is part of building in public.", "এটি এখনও বেটায় আছে, আর সেটা স্পষ্ট করে বলাটাই প্রকাশ্যে বানানোর অংশ।"],
    ["See Nabbo", "Nabbo দেখুন"],
    ["Learning web development with AI as a helper", "AI-কে সহকারী করে ওয়েব ডেভেলপমেন্ট শেখা"],
    ["I use AI tools to move faster, but the goal is understanding: HTML, CSS and JavaScript first, shortcuts second.", "আমি দ্রুত এগোতে AI টুল ব্যবহার করি, কিন্তু লক্ষ্য হলো বোঝা: আগে HTML, CSS ও JavaScript, শর্টকাট পরে।"],
    ["This portfolio is plain HTML, CSS and JavaScript. AI helps me draft, debug and polish, while I stay responsible for structure, content and testing on phone and laptop.", "এই পোর্টফোলিওটি সাধারণ HTML, CSS ও JavaScript দিয়ে তৈরি। AI আমাকে খসড়া, ডিবাগ আর পালিশে সাহায্য করে, আর গঠন, কনটেন্ট এবং ফোন ও ল্যাপটপে পরীক্ষার দায়িত্ব আমার।"],
    ["The rule I keep: if I cannot explain it, I do not ship it.", "আমার নিয়ম একটাই: যা ব্যাখ্যা করতে পারি না, তা প্রকাশ করি না।"],
    ["More notes are on the way. Meanwhile, see", "আরও নোট আসছে। এর মধ্যে দেখুন"],
    ["what I have built", "আমি যা বানিয়েছি"],
    ["or say hello on", "অথবা হ্যালো বলুন"],
    ["min read", "মিনিটে পড়ুন"],
    ["Android", "অ্যান্ড্রয়েড"],
    ["Web", "ওয়েব"],
    ["AI tools", "AI টুল"],
    ["July", "জুলাই"],
    ["June", "জুন"],
    ["May", "মে"],
    // Nokshi
    ["Nokshi Keyboard — Free Bangla Keyboard for Android", "নকশী কীবোর্ড — অ্যান্ড্রয়েডের জন্য ফ্রি বাংলা কীবোর্ড"],
    ["Nokshi Keyboard", "নকশী কীবোর্ড"],
    ["A free, open-source Bangla keyboard for Android", "অ্যান্ড্রয়েডের জন্য ফ্রি, ওপেন সোর্স বাংলা কীবোর্ড"],
    ["Type Bangla your way: 12 layouts including Avro, Jatiya, Probhat and Bangla (Bangladesh), plus emoji, stickers, GIFs, themes and voice typing. No ads, no tracking.", "নিজের মতো করে বাংলা টাইপ করুন: অভ্র, জাতীয়, প্রভাত ও বাংলা (বাংলাদেশ) সহ ১২টি লেআউট, সঙ্গে ইমোজি, স্টিকার, GIF, থিম আর ভয়েস টাইপিং। বিজ্ঞাপন নেই, ট্র্যাকিং নেই।"],
    ["Download the app", "অ্যাপ ডাউনলোড করুন"],
    ["Get it on GitHub", "GitHub থেকে নিন"],
    ["12 layouts", "১২টি লেআউট"],
    ["Avro, Jatiya, Probhat, Bangla (Bangladesh) and more, so your fingers keep the layout they already know.", "অভ্র, জাতীয়, প্রভাত, বাংলা (বাংলাদেশ) আরও অনেক, যাতে আঙুল পরিচিত লেআউটেই থাকে।"],
    ["Emoji, stickers & GIFs", "ইমোজি, স্টিকার ও GIF"],
    ["Express yourself without leaving the keyboard: emoji panels, sticker packs and GIF search built in.", "কীবোর্ড না ছেড়েই মনের ভাব প্রকাশ করুন: ইমোজি প্যানেল, স্টিকার প্যাক আর GIF খোঁজা ভেতরেই আছে।"],
    ["Themes & voice typing", "থিম ও ভয়েস টাইপিং"],
    ["Make it yours with themes, and dictate Bangla with voice typing when typing is slow.", "থিম দিয়ে নিজের মতো সাজান, আর টাইপিং ধীর হলে ভয়েস টাইপিংয়ে বাংলা বলুন।"],
    ["Private by design", "নকশাতেই গোপনীয়তা"],
    ["Open source, no ads and no tracking. What you type stays on your phone.", "ওপেন সোর্স, বিজ্ঞাপন নেই, ট্র্যাকিং নেই। যা টাইপ করেন তা আপনার ফোনেই থাকে।"],
    ["Frequently asked questions", "সাধারণ জিজ্ঞাসা"],
    ["Is Nokshi Keyboard free?", "নকশী কীবোর্ড কি ফ্রি?"],
    ["Yes. Nokshi Keyboard is completely free and open source, with no ads and no tracking.", "হ্যাঁ। নকশী কীবোর্ড সম্পূর্ণ ফ্রি ও ওপেন সোর্স, বিজ্ঞাপন ও ট্র্যাকিং ছাড়া।"],
    ["Which Bangla layouts does it support?", "কোন কোন বাংলা লেআউট সমর্থন করে?"],
    ["It supports 12 layouts including Avro, Jatiya, Probhat and Bangla (Bangladesh).", "এটি অভ্র, জাতীয়, প্রভাত ও বাংলা (বাংলাদেশ) সহ ১২টি লেআউট সমর্থন করে।"],
    ["Does it collect what I type?", "আমি যা টাইপ করি তা কি সংগ্রহ করে?"],
    ["No. Nokshi Keyboard has no tracking, and what you type stays on your phone.", "না। নকশী কীবোর্ডে কোনো ট্র্যাকিং নেই, আর যা টাইপ করেন তা আপনার ফোনেই থাকে।"],
    ["Made by", "তৈরি করেছেন"],
    // Nabbo
    ["Nabbo — Free Video & Audio Downloader for Android (Beta)", "Nabbo — অ্যান্ড্রয়েডের জন্য ফ্রি ভিডিও ও অডিও ডাউনলোডার (বেটা)"],
    ["A free video and audio downloader for Android", "অ্যান্ড্রয়েডের জন্য ফ্রি ভিডিও ও অডিও ডাউনলোডার"],
    ["Paste a link, choose the quality, and download video or audio to your phone. Nabbo is in beta, so expect rough edges while it improves.", "লিংক বসান, কোয়ালিটি বেছে নিন, আর ভিডিও বা অডিও ফোনে ডাউনলোড করুন। Nabbo এখন বেটায়, তাই উন্নতির পথে কিছু খুঁত থাকতে পারে।"],
    ["Download the beta", "বেটা ডাউনলোড করুন"],
    ["Paste a link", "লিংক বসান"],
    ["Copy a video link from your favourite app and paste it into Nabbo.", "পছন্দের অ্যাপ থেকে ভিডিওর লিংক কপি করে Nabbo-তে বসান।"],
    ["Choose quality", "কোয়ালিটি বেছে নিন"],
    ["Pick video quality or audio-only, depending on what you need and your storage.", "প্রয়োজন ও স্টোরেজ অনুযায়ী ভিডিওর কোয়ালিটি বা শুধু অডিও বেছে নিন।"],
    ["Download & keep", "ডাউনলোড করে রাখুন"],
    ["Files save to your phone so you can watch or listen offline, anywhere.", "ফাইল ফোনে সেভ হয়, তাই যেকোনো জায়গায় অফলাইনে দেখতে বা শুনতে পারবেন।"],
    ["Beta, honestly labelled", "বেটা, সৎভাবে বলা"],
    ["Nabbo is a work in progress. Feedback on Telegram helps decide what to fix next.", "Nabbo এখনও তৈরির পথে। Telegram-এ মতামত দিলে পরের ঠিকটা ঠিক করতে সুবিধা হয়।"],
    ["Is Nabbo free?", "Nabbo কি ফ্রি?"],
    ["Yes. Nabbo is free to download and use while it is in beta.", "হ্যাঁ। বেটা চলাকালীন Nabbo ফ্রিতে ডাউনলোড ও ব্যবহার করা যায়।"],
    ["Can I download audio only?", "শুধু অডিও ডাউনলোড করা যায়?"],
    ["Yes. Choose the audio-only option when you paste a link, and Nabbo saves just the sound.", "হ্যাঁ। লিংক বসানোর সময় শুধু-অডিও অপশন বেছে নিন, Nabbo শুধু শব্দটাই সেভ করবে।"],
    ["Why is it called beta?", "বেটা বলা হচ্ছে কেন?"],
    ["Because it is still improving: some links or formats may fail, and updates are frequent. Please report problems on Telegram.", "কারণ এটি এখনও উন্নত হচ্ছে: কিছু লিংক বা ফরম্যাট কাজ নাও করতে পারে, আর আপডেট ঘন ঘন আসে। সমস্যা হলে Telegram-এ জানান।"],
    ["Please only download content you have the right to save, and respect creators and platform terms.", "অনুগ্রহ করে শুধু সেই কনটেন্ট ডাউনলোড করুন যা সেভ করার অধিকার আপনার আছে, আর নির্মাতা ও প্ল্যাটফর্মের শর্তকে সম্মান করুন।"],
    // 404
    ["404 — Page not found", "৪০৪ — পেজ পাওয়া যায়নি"],
    ["Page not found", "পেজ পাওয়া যায়নি"],
    ["This page wandered off. The link may be old, or the page may have moved.", "এই পেজটা হারিয়ে গেছে। লিংকটা পুরনো হতে পারে, অথবা পেজটা সরে গেছে।"],
    ["Back to home", "হোমে ফিরুন"],
    ["See my projects", "আমার প্রজেক্ট দেখুন"],
    ["Read the blog", "ব্লগ পড়ুন"],
    // Generic leftovers
    ["Free", "ফ্রি"],
    ["Beta", "বেটা"],
    ["Version", "সংস্করণ"],
    ["Sherpur, Bangladesh", "শেরপুর, বাংলাদেশ"],
    ["Bangladesh", "বাংলাদেশ"]
  ];
  PAIRS.sort(function (a, b) { return b[0].length - a[0].length; });
  var BN_DIGITS = "০১২৩৪৫৬৭৮৯";
  var changedNodes = [];
  var changedAttrs = [];
  var originalTitle = document.title;
  var current = "en";
  var button = null;

  function toBn(text) {
    var out = text;
    for (var i = 0; i < PAIRS.length; i++) {
      if (out.indexOf(PAIRS[i][0]) !== -1) out = out.split(PAIRS[i][0]).join(PAIRS[i][1]);
    }
    return out.replace(/[0-9]/g, function (d) { return BN_DIGITS[+d]; });
  }
  function toEn(text) {
    var out = text;
    for (var i = 0; i < PAIRS.length; i++) {
      if (PAIRS[i][0] !== PAIRS[i][1] && out.indexOf(PAIRS[i][1]) !== -1) {
        out = out.split(PAIRS[i][1]).join(PAIRS[i][0]);
      }
    }
    return out.replace(/[০-৯]/g, function (d) { return String(BN_DIGITS.indexOf(d)); });
  }

  function applyBn() {
    changedNodes = [];
    changedAttrs = [];
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentElement;
        if (!p || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        if (button && p === button) return NodeFilter.FILTER_REJECT;
        return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var next = toBn(node.nodeValue);
      if (next !== node.nodeValue) { node.nodeValue = next; changedNodes.push(node); }
    });
    document.querySelectorAll("[aria-label],[title],[placeholder],[alt]").forEach(function (el) {
      ["aria-label", "title", "placeholder", "alt"].forEach(function (attr) {
        var v = el.getAttribute(attr);
        if (v) {
          var next = toBn(v);
          if (next !== v) { el.setAttribute(attr, next); changedAttrs.push([el, attr]); }
        }
      });
    });
    document.title = toBn(originalTitle);
  }

  function applyEn() {
    changedNodes.forEach(function (node) { node.nodeValue = toEn(node.nodeValue); });
    changedAttrs.forEach(function (pair) {
      var v = pair[0].getAttribute(pair[1]);
      if (v) pair[0].setAttribute(pair[1], toEn(v));
    });
    changedNodes = [];
    changedAttrs = [];
    document.title = originalTitle;
  }

  function setLang(lang, save) {
    if (lang !== "bn") lang = "en";
    if (lang === current) { updateButton(); return; }
    current = lang;
    document.documentElement.lang = lang === "bn" ? "bn" : "en";
    document.documentElement.dataset.lang = lang;
    if (save) { try { localStorage.setItem("lang", lang); } catch (e) {} }
    if (lang === "bn") applyBn(); else applyEn();
    updateButton();
  }

  function updateButton() {
    if (button) button.textContent = current === "bn" ? "English" : "বাংলা";
  }

  function init() {
    var existing = document.querySelector("[data-lang-toggle], .lang-toggle");
    if (!existing) {
      document.querySelectorAll("button").forEach(function (b) {
        var t = b.textContent.trim();
        if (t === "বাংলা" || t === "English") existing = b;
      });
    }
    if (!existing) {
      button = document.createElement("button");
      button.type = "button";
      button.className = "chip lang-toggle";
      button.setAttribute("aria-label", "Language / ভাষা");
      button.style.cssText = "padding:6px 12px;border:1px solid currentColor;border-radius:999px;background:transparent;color:inherit;font:inherit;font-size:13px;cursor:pointer;margin-left:6px";
      button.addEventListener("click", function () {
        setLang(current === "bn" ? "en" : "bn", true);
      });
      var nav = document.querySelector("nav .nav__links, nav, header");
      if (nav) nav.appendChild(button); else document.body.appendChild(button);
    }
    var saved = "en";
    try { saved = localStorage.getItem("lang") || "en"; } catch (e) {}
    setLang(saved === "bn" ? "bn" : "en", false);
    updateButton();
    /* Stay in sync when the home page's own toggle changes data-lang. */
    new MutationObserver(function () {
      var lang = document.documentElement.dataset.lang;
      if ((lang === "bn" || lang === "en") && lang !== current) setLang(lang, false);
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
