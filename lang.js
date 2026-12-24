/* Shared English/Bangla language switch for sahalikhon.is-a.dev.
   English is the default. Choosing Bangla translates the whole page
   (including FAQ) and is remembered in localStorage under "lang",
   the same key the home page uses, so the choice carries site-wide. */
(function () {
  var PAIRS = [
    // Common navigation / footer
    ["Rakesh Saha Likhon", "রাকেশ সাহা লিখন"],
    ["Saha Likhon", "সাহা লিখন"],
    ["Let's talk", "কথা বলি"],
    ["Let’s talk", "কথা বলি"],
    ["Projects", "প্রজেক্ট"],
    ["Process", "প্রক্রিয়া"],
    ["About", "পরিচিতি"],
    ["Blog", "ব্লগ"],
    ["FAQ", "প্রশ্নোত্তর"],
    ["Toggle theme", "থিম বদলান"],
    ["Built with HTML, CSS & JavaScript — no frameworks.", "HTML, CSS ও JavaScript দিয়ে তৈরি — কোনো ফ্রেমওয়ার্ক নয়।"],
    ["Back to top", "উপরে ফিরুন"],
    ["Home", "হোম"],
    ["Contact", "যোগাযোগ"],
    ["Website", "ওয়েবসাইট"],
    ["Screenshots", "স্ক্রিনশট"],
    ["Features", "ফিচার"],
    ["Details", "বিস্তারিত"],
    ["Download", "ডাউনলোড"],
    ["December", "ডিসেম্বর"],
    ["3D button idea: Venom Button by", "3D বাটনের আইডিয়া: Venom Button, তৈরি করেছেন"],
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
    ["Web", "ওয়েব"],
    // Nokshi
    ["Nokshi Keyboard — Free Bangla Keyboard for Android", "নকশী কীবোর্ড — অ্যান্ড্রয়েডের জন্য ফ্রি বাংলা কীবোর্ড"],
    ["Nokshi Keyboard", "নকশী কীবোর্ড"],
    ["Nokshi", "নকশী"],
    ["— a modern Bangla keyboard for Android with 12 layouts, 160 themes, 84 text snippets, 35 fonts, emoji and GIFs — free, open source, and made in Bangladesh.", "— অ্যান্ড্রয়েডের জন্য আধুনিক বাংলা কীবোর্ড, ১২টি লেআউট, ১৬০টি থিম, ৮৪টি টেক্সট স্নিপেট, ৩৫টি ফন্ট, ইমোজি ও GIF সহ — ফ্রি, ওপেন সোর্স, আর বাংলাদেশে তৈরি।"],
    ["Download APK", "APK ডাউনলোড করুন"],
    ["Source on GitHub", "GitHub-এ সোর্স"],
    ["layouts", "লেআউট"],
    ["themes", "থিম"],
    ["snippets", "স্নিপেট"],
    ["fonts", "ফন্ট"],
    ["Why Nokshi?", "কেন নকশী?"],
    ["Type Bangla your way — Avro, Jatiya, Probhat and more, with themes, snippets, fonts and emoji built in. Free and open source.", "নিজের মতো করে বাংলা টাইপ করুন — অভ্র, জাতীয়, প্রভাত আরও অনেক, থিম, স্নিপেট, ফন্ট আর ইমোজিসহ। ফ্রি ও ওপেন সোর্স।"],
    ["12 Bangla layouts", "১২টি বাংলা লেআউট"],
    ["Avro, Jatiya, Probhat and more, so you can type the way you already know.", "অভ্র, জাতীয়, প্রভাত আরও অনেক, যাতে পরিচিতভাবেই টাইপ করতে পারেন।"],
    ["160 themes", "১৬০টি থিম"],
    ["Make the keyboard yours, from minimal light to bold dark styles.", "মিনিমাল লাইট থেকে বোল্ড ডার্ক স্টাইল — কীবোর্ডকে নিজের মতো করুন।"],
    ["84 text snippets", "৮৪টি টেক্সট স্নিপেট"],
    ["Save phrases you type often and insert them in a tap.", "বারবার টাইপ করা বাক্য সেভ করে এক ট্যাপে বসান।"],
    ["35 fonts", "৩৫টি ফন্ট"],
    ["Bangla and English fonts to match your style.", "আপনার স্টাইলের সঙ্গে মেলানো বাংলা ও ইংরেজি ফন্ট।"],
    ["Emoji & GIFs", "ইমোজি ও GIF"],
    ["Express yourself without leaving the keyboard.", "কীবোর্ড না ছেড়েই মনের ভাব প্রকাশ করুন।"],
    ["Free & open source", "ফ্রি ও ওপেন সোর্স"],
    ["No ads. The code is public on GitHub.", "বিজ্ঞাপন নেই। কোড GitHub-এ সবার জন্য খোলা।"],
    ["Frequently asked questions", "সাধারণ জিজ্ঞাসা"],
    ["Is Nokshi Keyboard free?", "নকশী কীবোর্ড কি ফ্রি?"],
    ["Yes. Nokshi Keyboard is completely free and open source, with no ads.", "হ্যাঁ। নকশী কীবোর্ড সম্পূর্ণ ফ্রি ও ওপেন সোর্স, বিজ্ঞাপন ছাড়া।"],
    ["Which layouts does it support?", "কোন কোন লেআউট সমর্থন করে?"],
    ["It supports 12 Bangla layouts including Avro, Jatiya and Probhat, plus English typing.", "এটি অভ্র, জাতীয় ও প্রভাতসহ ১২টি বাংলা লেআউট সমর্থন করে, সঙ্গে ইংরেজি টাইপিং।"],
    ["Where do I download it?", "কোথা থেকে ডাউনলোড করব?"],
    ["Download the latest APK from the", "সর্বশেষ APK ডাউনলোড করুন"],
    ["GitHub releases page", "GitHub রিলিজ পেজ থেকে"],
    ["More from", "আরও দেখুন:"],
    // Nabbo
    ["Nabbo — Free Video & Audio Downloader for Android (Beta)", "Nabbo — অ্যান্ড্রয়েডের জন্য ফ্রি ভিডিও ও অডিও ডাউনলোডার (বেটা)"],
    ["A video & audio downloader for Android — in beta.", "অ্যান্ড্রয়েডের জন্য ভিডিও ও অডিও ডাউনলোডার — বেটায় আছে।"],
    ["Paste a link, pick a quality, and save video or audio to your phone. Nabbo is my second Android app, built with yt-dlp and currently in beta.", "লিংক বসান, কোয়ালিটি বেছে নিন, আর ভিডিও বা অডিও ফোনে সেভ করুন। Nabbo আমার দ্বিতীয় অ্যান্ড্রয়েড অ্যাপ, yt-dlp দিয়ে তৈরি, এখন বেটায় আছে।"],
    ["Download beta APK", "বেটা APK ডাউনলোড করুন"],
    ["Report a bug", "বাগ জানান"],
    ["Platforms", "প্ল্যাটফর্ম"],
    ["Android 8.0+", "অ্যান্ড্রয়েড ৮.০+"],
    ["Beta", "বেটা"],
    ["How it works", "কীভাবে কাজ করে"],
    ["Paste a link, choose the quality, download. That is the whole flow.", "লিংক বসান, কোয়ালিটি বেছে নিন, ডাউনলোড করুন। পুরো প্রক্রিয়া এটাই।"],
    ["Paste a link", "লিংক বসান"],
    ["Copy a video link and paste it into Nabbo.", "ভিডিওর লিংক কপি করে Nabbo-তে বসান।"],
    ["Pick quality or audio", "কোয়ালিটি বা অডিও বেছে নিন"],
    ["Choose video quality, or save audio only as MP3.", "ভিডিওর কোয়ালিটি বেছে নিন, অথবা শুধু অডিও MP3 হিসেবে সেভ করুন।"],
    ["Download in background", "ব্যাকগ্রাউন্ডে ডাউনলোড"],
    ["Downloads keep going while you use other apps, with progress in the notification.", "অন্য অ্যাপ ব্যবহারের সময়ও ডাউনলোড চলতে থাকে, নোটিফিকেশনে অগ্রগতি দেখা যায়।"],
    ["1,000+ sites", "১,০০০+ সাইট"],
    ["Powered by yt-dlp, so most video sites just work.", "yt-dlp দিয়ে চালিত, তাই বেশিরভাগ ভিডিও সাইটই কাজ করে।"],
    ["WebView login", "WebView লগইন"],
    ["Sign in inside the app for sites that need an account.", "অ্যাকাউন্ট লাগে এমন সাইটের জন্য অ্যাপের ভেতরেই সাইন ইন করুন।"],
    ["Free, in beta", "ফ্রি, বেটায় আছে"],
    ["Expect rough edges. Feedback helps me fix them faster.", "কিছু খুঁত থাকতে পারে। মতামত দিলে দ্রুত ঠিক করতে পারব।"],
    ["Is Nabbo free?", "Nabbo কি ফ্রি?"],
    ["Yes, Nabbo is free. It is currently in beta, so some sites or downloads may fail.", "হ্যাঁ, Nabbo ফ্রি। এটি এখন বেটায় আছে, তাই কিছু সাইট বা ডাউনলোড ব্যর্থ হতে পারে।"],
    ["Which sites does it support?", "কোন কোন সাইট সমর্থন করে?"],
    ["Nabbo uses yt-dlp, which supports over 1,000 sites including YouTube, Facebook and TikTok.", "Nabbo yt-dlp ব্যবহার করে, যা YouTube, Facebook ও TikTok সহ ১,০০০-এর বেশি সাইট সমর্থন করে।"],
    ["Can I download audio only?", "শুধু অডিও ডাউনলোড করা যায়?"],
    ["Yes. Choose the audio option and Nabbo saves the sound as an MP3 file.", "হ্যাঁ। অডিও অপশন বেছে নিন, Nabbo শব্দটি MP3 ফাইল হিসেবে সেভ করবে।"],
    ["Please only download content you have the right to save, and respect creators and platform terms.", "অনুগ্রহ করে শুধু সেই কনটেন্ট ডাউনলোড করুন যা সেভ করার অধিকার আপনার আছে, আর নির্মাতা ও প্ল্যাটফর্মের শর্তকে সম্মান করুন।"],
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
    ["Free", "ফ্রি"]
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
