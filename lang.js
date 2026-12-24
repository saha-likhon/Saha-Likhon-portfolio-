/* Shared English/Bangla language switch for sahalikhon.is-a.dev.
   English is the default. Choosing Bangla translates the whole page
   (including FAQ) and is remembered in localStorage under "lang",
   the same key the home page uses, so the choice carries site-wide. */
(function () {
  var PAIRS = [
    ["Rakesh Saha Likhon", "রাকেশ সাহা লিখন"],
    ["Saha Likhon", "সাহা লিখন"],
    ["More from Rakesh", "রাকেশের আরও কাজ"],
    ["Aspiring App and Web Developer", "অ্যাপ ও ওয়েব ডেভেলপার হতে আগ্রহী"],
    ["Let's talk", "কথা বলি"],
    ["Let’s talk", "কথা বলি"],
    ["Projects", "প্রজেক্ট"],
    ["Process", "প্রক্রিয়া"],
    ["About", "পরিচিতি"],
    ["Blog", "ব্লগ"],
    ["FAQ", "প্রশ্নোত্তর"],
    ["Work", "কাজ"],
    ["Services", "সেবা"],
    ["Skills", "দক্ষতা"],
    ["Toggle theme", "থিম বদলান"],
    ["Built with HTML, CSS & JavaScript — no frameworks.", "HTML, CSS ও JavaScript দিয়ে তৈরি — কোনো ফ্রেমওয়ার্ক নয়।"],
    ["Back to top", "উপরে ফিরুন"],
    ["Home", "হোম"],
    ["Contact", "যোগাযোগ"],
    ["Get in touch", "যোগাযোগ করুন"],
    ["Send message", "বার্তা পাঠান"],
    ["Your name", "আপনার নাম"],
    ["Your email", "আপনার ইমেইল"],
    ["Your message", "আপনার বার্তা"],
    ["Subject", "বিষয়"],
    ["Message", "বার্তা"],
    ["Email", "ইমেইল"],
    ["Phone", "ফোন"],
    ["Location", "অবস্থান"],
    ["Website", "ওয়েবসাইট"],
    ["Screenshots", "স্ক্রিনশট"],
    ["Features", "ফিচার"],
    ["Details", "বিস্তারিত"],
    ["Download", "ডাউনলোড"],
    ["December", "ডিসেম্বর"],
    ["3D button idea: Venom Button by", "3D বাটনের আইডিয়া: Venom Button, তৈরি করেছেন"],
    ["Questions", "প্রশ্নসমূহ"],
    ["Frequently asked questions", "সাধারণ জিজ্ঞাসা"],
    ["What it does", "এটি যা করে"],
    // Blog
    ["Blog — Rakesh Saha Likhon | Android, Web & Building in Public", "ব্লগ — রাকেশ সাহা লিখন | অ্যান্ড্রয়েড, ওয়েব ও প্রকাশ্যে তৈরি"],
    ["Notes from building in public", "প্রকাশ্যে বানানোর নোট"],
    ["Things I learn by building.", "বানাতে গিয়ে যা শিখি।"],
    ["Short notes on the Android apps and websites I make — what worked, what did not, and what I would do differently next time.", "আমার বানানো অ্যান্ড্রয়েড অ্যাপ ও ওয়েবসাইট নিয়ে ছোট নোট — কী কাজ করেছে, কী করেনি, আর পরের বার কী অন্যভাবে করব।"],
    ["Why I built a Bangla keyboard first", "কেন প্রথমে বাংলা কীবোর্ড বানালাম"],
    ["Most people around me type Bangla every day, but the keyboards I tried felt heavy, full of ads, or short on layouts. I wanted Avro, Jatiya and Probhat in one place, with themes I actually liked — so Nokshi became my first real Android project.", "আমার আশপাশের বেশিরভাগ মানুষ প্রতিদিন বাংলা টাইপ করেন, কিন্তু যেসব কীবোর্ড চেষ্টা করেছি সেগুলো ভারী, বিজ্ঞাপনে ভরা, অথবা লেআউটে কম মনে হয়েছে। আমি অভ্র, জাতীয় ও প্রভাত এক জায়গায় চেয়েছিলাম, পছন্দের থিমসহ — তাই নকশী হলো আমার প্রথম আসল অ্যান্ড্রয়েড প্রজেক্ট।"],
    ["Building a keyboard taught me more than any tutorial: input methods, layouts, and how small details like key height change how an app feels.", "কীবোর্ড বানাতে গিয়ে যেকোনো টিউটোরিয়ালের চেয়ে বেশি শিখেছি: ইনপুট মেথড, লেআউট, আর কী-এর উচ্চতার মতো ছোট বিষয় কীভাবে অ্যাপের অনুভূতি বদলে দেয়।"],
    ["Try Nokshi Keyboard", "নকশী কীবোর্ড দেখুন"],
    ["What I learned shipping a downloader app", "ডাউনলোডার অ্যাপ প্রকাশ করে যা শিখলাম"],
    ["Nabbo started as a simple idea: paste a link, save the video or audio. The hard parts were everything around it — background downloads, storage permissions, and keeping the interface calm while a lot happens underneath.", "Nabbo শুরু হয়েছিল সহজ একটি আইডিয়া দিয়ে: লিংক বসান, ভিডিও বা অডিও সেভ করুন। কঠিন ছিল চারপাশের সবকিছু — ব্যাকগ্রাউন্ড ডাউনলোড, স্টোরেজ অনুমতি, আর ভেতরে অনেক কিছু ঘটলেও ইন্টারফেস শান্ত রাখা।"],
    ["It is still in beta, and I label it that way on purpose. Shipping early and being honest about rough edges has brought better feedback than waiting for perfect.", "এটি এখনও বেটায়, আর আমি ইচ্ছে করেই সেভাবে লেবেল দিই। নিখুঁতের অপেক্ষা না করে আগেভাগে প্রকাশ করা আর খুঁত নিয়ে সৎ থাকায় ভালো মতামত পেয়েছি।"],
    ["See Nabbo", "Nabbo দেখুন"],
    ["Building this portfolio without a framework", "ফ্রেমওয়ার্ক ছাড়া এই পোর্টফোলিও বানানো"],
    ["This site is plain HTML, CSS and JavaScript. I skipped frameworks on purpose: fewer moving parts, faster pages, and I understand every line I ship. AI tools help me draft and debug, but the structure and decisions stay mine.", "এই সাইটটি সাধারণ HTML, CSS ও JavaScript দিয়ে তৈরি। ইচ্ছে করেই ফ্রেমওয়ার্ক বাদ দিয়েছি: কম ঝামেলা, দ্রুত পেজ, আর প্রকাশ করা প্রতিটি লাইন আমি বুঝি। AI টুল খসড়া ও ডিবাগে সাহায্য করে, কিন্তু গঠন আর সিদ্ধান্ত আমারই।"],
    ["The rule I keep: if I cannot explain it, I do not ship it.", "আমার নিয়ম একটাই: যা ব্যাখ্যা করতে পারি না, তা প্রকাশ করি না।"],
    ["More posts are coming. Until then, see", "আরও পোস্ট আসছে। ততদিন দেখুন"],
    ["the projects", "প্রজেক্টগুলো"],
    ["or say hello on", "অথবা হ্যালো বলুন"],
    ["min read", "মিনিটে পড়ুন"],
    ["Building in public", "প্রকাশ্যে তৈরি"],
    // Nokshi
    ["Nokshi Keyboard — Free Bangla Keyboard for Android", "নকশী কীবোর্ড — অ্যান্ড্রয়েডের জন্য ফ্রি বাংলা কীবোর্ড"],
    ["Nokshi Keyboard", "নকশী কীবোর্ড"],
    ["A modern Bangla keyboard for Android — 12 layouts, 160 themes, 84 text snippets, 35 fonts, emoji & GIF, smart suggestions. Free, open source, no ads.", "অ্যান্ড্রয়েডের জন্য আধুনিক বাংলা কীবোর্ড — ১২টি লেআউট, ১৬০টি থিম, ৮৪টি টেক্সট স্নিপেট, ৩৫টি ফন্ট, ইমোজি ও GIF, স্মার্ট সাজেশন। ফ্রি, ওপেন সোর্স, বিজ্ঞাপন নেই।"],
    ["Download APK", "APK ডাউনলোড করুন"],
    ["View source", "সোর্স দেখুন"],
    ["Everything you need to type Bangla beautifully.", "সুন্দরভাবে বাংলা টাইপ করতে যা যা দরকার।"],
    ["Bangla layouts", "বাংলা লেআউট"],
    ["12 layouts — Avro Phonetic, Jatiya, Probhat, fixed layouts and more, so you can type the way you learned.", "১২টি লেআউট — অভ্র ফোনেটিক, জাতীয়, প্রভাত, ফিক্সড লেআউট আরও অনেক, যাতে শেখা মতোই টাইপ করতে পারেন।"],
    ["160 themes with gradients, glass effects and dark modes. Make the keyboard look like yours.", "গ্রেডিয়েন্ট, গ্লাস ইফেক্ট ও ডার্ক মোডসহ ১৬০টি থিম। কীবোর্ডকে নিজের মতো করে তুলুন।"],
    ["Text snippets", "টেক্সট স্নিপেট"],
    ["84 ready-made snippets — greetings, wishes and common phrases, one tap away.", "৮৪টি তৈরি স্নিপেট — শুভেচ্ছা, অভিনন্দন ও সাধারণ বাক্য, এক ট্যাপ দূরে।"],
    ["35 fonts including Bangla and stylish English fonts for social posts.", "সোশ্যাল পোস্টের জন্য বাংলা ও স্টাইলিশ ইংরেজি ফন্টসহ ৩৫টি ফন্ট।"],
    ["Emoji & GIF", "ইমোজি ও GIF"],
    ["A full emoji panel with search, plus GIFs, stickers and a kaomoji collection.", "খোঁজাসহ পূর্ণ ইমোজি প্যানেল, সঙ্গে GIF, স্টিকার ও কাওমোজি সংগ্রহ।"],
    ["Smart suggestions", "স্মার্ট সাজেশন"],
    ["Bangla and English word suggestions that learn from how you type.", "আপনার টাইপিং থেকে শেখে এমন বাংলা ও ইংরেজি শব্দের সাজেশন।"],
    ["How to install", "কীভাবে ইনস্টল করবেন"],
    ["Download the APK.", "APK ডাউনলোড করুন।"],
    ["Allow installs from your browser if Android asks.", "অ্যান্ড্রয়েড চাইলে ব্রাউজার থেকে ইনস্টলের অনুমতি দিন।"],
    ["Open Nokshi, enable it in", "নকশী খুলুন, চালু করুন"],
    ["Settings → Languages & input", "সেটিংস → ভাষা ও ইনপুট"],
    [", then select it as your keyboard.", "থেকে, তারপর এটিকে আপনার কীবোর্ড হিসেবে বেছে নিন।"],
    ["Is Nokshi free?", "নকশী কি ফ্রি?"],
    ["Yes — completely free, open source, and there are no ads. The source code is on", "হ্যাঁ — সম্পূর্ণ ফ্রি, ওপেন সোর্স, আর বিজ্ঞাপন নেই। সোর্স কোড আছে"],
    ["Which Android versions are supported?", "কোন কোন অ্যান্ড্রয়েড সংস্করণ সমর্থিত?"],
    ["Nokshi works on Android 8.0 and newer.", "নকশী অ্যান্ড্রয়েড ৮.০ ও তার পরের সংস্করণে কাজ করে।"],
    ["Does it work offline?", "অফলাইনে কাজ করে?"],
    ["Yes. Typing, themes and suggestions all work offline. Only GIF search needs internet.", "হ্যাঁ। টাইপিং, থিম ও সাজেশন সবই অফলাইনে কাজ করে। শুধু GIF খুঁজতে ইন্টারনেট লাগে।"],
    ["layouts", "লেআউট"],
    ["themes", "থিম"],
    ["snippets", "স্নিপেট"],
    ["fonts", "ফন্ট"],
    ["Themes", "থিম"],
    ["Fonts", "ফন্ট"],
    ["Nokshi", "নকশী"],
    // Nabbo
    ["Nabbo — Free Video & Audio Downloader for Android (Beta)", "Nabbo — অ্যান্ড্রয়েডের জন্য ফ্রি ভিডিও ও অডিও ডাউনলোডার (বেটা)"],
    ["A video and audio downloader for Android — paste a link, pick a quality, save it. Powered by yt-dlp with support for 1000+ sites. Currently in beta.", "অ্যান্ড্রয়েডের জন্য ভিডিও ও অডিও ডাউনলোডার — লিংক বসান, কোয়ালিটি বেছে নিন, সেভ করুন। yt-dlp দিয়ে চালিত, ১০০০+ সাইটের সমর্থনসহ। এখন বেটায় আছে।"],
    ["Download beta APK", "বেটা APK ডাউনলোড করুন"],
    ["Report issues", "সমস্যা জানান"],
    ["sites supported", "সাইট সমর্থিত"],
    ["max quality", "সর্বোচ্চ কোয়ালিটি"],
    ["in beta", "বেটায় আছে"],
    ["Simple on the surface, capable underneath.", "বাইরে সহজ, ভেতরে সক্ষম।"],
    ["1000+ sites", "১০০০+ সাইট"],
    ["YouTube, Facebook, Instagram, TikTok and many more, thanks to the yt-dlp engine.", "yt-dlp ইঞ্জিনের কারণে YouTube, Facebook, Instagram, TikTok আরও অনেক।"],
    ["Video up to 4K", "4K পর্যন্ত ভিডিও"],
    ["Choose the quality you want, from small files to full 4K when the source offers it.", "পছন্দের কোয়ালিটি বেছে নিন, ছোট ফাইল থেকে সোর্সে থাকলে পূর্ণ 4K পর্যন্ত।"],
    ["Audio downloads", "অডিও ডাউনলোড"],
    ["Save just the audio as MP3 or M4A — perfect for music and lectures.", "শুধু অডিও MP3 বা M4A হিসেবে সেভ করুন — গান ও লেকচারের জন্য দারুণ।"],
    ["Background downloads", "ব্যাকগ্রাউন্ড ডাউনলোড"],
    ["Downloads continue with a progress notification while you use other apps.", "অন্য অ্যাপ ব্যবহারের সময় অগ্রগতির নোটিফিকেশনসহ ডাউনলোড চলতে থাকে।"],
    ["In-app browser login", "অ্যাপের ভেতরে ব্রাউজার লগইন"],
    ["Log in to sites inside Nabbo to download content that needs an account.", "অ্যাকাউন্ট লাগে এমন কনটেন্ট ডাউনলোড করতে Nabbo-র ভেতরেই সাইটে লগইন করুন।"],
    ["Download history", "ডাউনলোডের ইতিহাস"],
    ["Keep track of everything you saved, and re-open files in one tap.", "সেভ করা সবকিছুর হিসাব রাখুন, এক ট্যাপে ফাইল আবার খুলুন।"],
    ["Beta status", "বেটার অবস্থা"],
    ["Nabbo is in active beta. Some sites may break when they change, and updates come as I fix them. If something fails, please report it on Telegram or GitHub — it genuinely helps.", "Nabbo এখন সক্রিয় বেটায় আছে। কিছু সাইট বদলে গেলে কাজ নাও করতে পারে, ঠিক করলেই আপডেট আসে। কিছু ব্যর্থ হলে Telegram বা GitHub-এ জানান — সত্যিই সাহায্য হয়।"],
    ["Is Nabbo free?", "Nabbo কি ফ্রি?"],
    ["Yes, Nabbo is free to download and use.", "হ্যাঁ, Nabbo ফ্রিতে ডাউনলোড ও ব্যবহার করা যায়।"],
    ["Which sites are supported?", "কোন কোন সাইট সমর্থিত?"],
    ["Any site supported by yt-dlp — over 1000, including YouTube, Facebook, Instagram and TikTok.", "yt-dlp সমর্থন করে এমন যেকোনো সাইট — YouTube, Facebook, Instagram ও TikTok সহ ১০০০-এর বেশি।"],
    ["Is it on the Play Store?", "Play Store-এ আছে?"],
    ["Not yet. For now, download the APK directly from GitHub releases.", "এখনও নয়। আপাতত GitHub রিলিজ থেকে সরাসরি APK ডাউনলোড করুন।"],
    // 404
    ["404 — Page not found", "৪০৪ — পেজ পাওয়া যায়নি"],
    ["Page not found", "পেজ পাওয়া যায়নি"],
    ["The page you are looking for does not exist or may have moved.", "আপনি যে পেজটি খুঁজছেন তা নেই অথবা সরে গেছে।"],
    ["Back to homepage", "হোমপেজে ফিরুন"],
    // Generic
    ["Android", "অ্যান্ড্রয়েড"],
    ["Sherpur, Bangladesh", "শেরপুর, বাংলাদেশ"],
    ["Bangladesh", "বাংলাদেশ"],
    ["Version", "সংস্করণ"],
    ["Beta", "বেটা"],
    ["Free", "ফ্রি"],
    ["Web", "ওয়েব"]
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
      if (out.indexOf(PAIRS[i][1]) !== -1) out = out.split(PAIRS[i][1]).join(PAIRS[i][0]);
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
      if (nav) {
        nav.appendChild(button);
      } else {
        button.style.position = "fixed";
        button.style.top = "16px";
        button.style.right = "16px";
        document.body.appendChild(button);
      }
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
