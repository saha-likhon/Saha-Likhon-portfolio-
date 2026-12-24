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
  PAIRS.push( ["BLOG · NOTES FROM SHERPUR","ব্লগ · শেরপুর থেকে নোট"],["DECEMBER","ডিসেম্বর"],["ANDROID","অ্যান্ড্রয়েড"],["NOKSHI","নকশী"],["NABBO BETA","NABBO বেটা"],["PERFORMANCE","পারফরম্যান্স"],["WEB","ওয়েব"],["Short notes from building Android apps and a fast personal website — what I tried, what I learned, and what I would do next.","অ্যান্ড্রয়েড অ্যাপ ও দ্রুত ব্যক্তিগত ওয়েবসাইট বানানোর ছোট নোট — কী চেষ্টা করেছি, কী শিখেছি, আর এরপর কী করব।"],["Building Nokshi, a Bangla keyboard people can make their own","নকশী বানানো — একটি বাংলা কীবোর্ড যা সবাই নিজের মতো করে নিতে পারে"],["Nokshi started with a simple frustration: typing Bangla on Android often means accepting someone else's layout, theme and clutter. I wanted a keyboard where Avro, Jatiya and Probhat all feel at home — with themes, fonts and snippets that make it yours.","নকশী শুরু হয়েছিল সহজ এক বিরক্তি থেকে: অ্যান্ড্রয়েডে বাংলা টাইপ করা মানেই প্রায়ই অন্যের লেআউট, থিম আর জঞ্জাল মেনে নেওয়া। আমি এমন কীবোর্ড চেয়েছিলাম যেখানে অভ্র, জাতীয় ও প্রভাত সবই স্বস্তিতে থাকে — থিম, ফন্ট আর স্নিপেট দিয়ে নিজের মতো করে।"],["The result is 12 layouts, 160 themes, 84 text snippets and 35 fonts, plus emoji and GIF support — free, open source, and made in Bangladesh. The biggest lesson: small details like key height and suggestion quality decide whether people keep a keyboard.","ফলাফল হলো ১২টি লেআউট, ১৬০টি থিম, ৮৪টি টেক্সট স্নিপেট ও ৩৫টি ফন্ট, সঙ্গে ইমোজি ও GIF — ফ্রি, ওপেন সোর্স, বাংলাদেশে তৈরি। সবচেয়ে বড় শিক্ষা: কী-এর উচ্চতা ও সাজেশনের মানের মতো ছোট বিষয়ই ঠিক করে মানুষ কীবোর্ডটি রাখবে কি না।"],["About Nokshi & download","নকশী সম্পর্কে ও ডাউনলোড"],["Shipping Nabbo as an honest beta","Nabbo-কে সৎ বেটা হিসেবে প্রকাশ করা"],["Nabbo is a video and audio downloader for Android, powered by yt-dlp. It can save from 1000+ sites, in quality up to 4K, or as MP3 audio. It works — but sites change their pages often, so downloads can break without warning.","Nabbo অ্যান্ড্রয়েডের জন্য ভিডিও ও অডিও ডাউনলোডার, yt-dlp দিয়ে চালিত। এটি ১০০০+ সাইট থেকে, 4K পর্যন্ত কোয়ালিটিতে, অথবা MP3 অডিও হিসেবে সেভ করতে পারে। এটি কাজ করে — কিন্তু সাইটগুলো প্রায়ই পেজ বদলায়, তাই ডাউনলোড হঠাৎ ভেঙে যেতে পারে।"],["That is why Nabbo is labelled beta everywhere. Shipping early with honest labels beats pretending it is finished — and every bug report on Telegram or GitHub makes the next version better.","তাই Nabbo-কে সব জায়গায় বেটা বলা হয়েছে। শেষ হয়ে গেছে এমন ভান করার চেয়ে সৎ লেবেল দিয়ে আগেভাগে প্রকাশ করা ভালো — আর Telegram বা GitHub-এ প্রতিটি বাগ রিপোর্ট পরের সংস্করণকে ভালো করে।"],["About Nabbo & download the beta","Nabbo সম্পর্কে ও বেটা ডাউনলোড"],["Making this portfolio fast without a framework","ফ্রেমওয়ার্ক ছাড়া এই পোর্টফোলিওকে দ্রুত করা"],["This site is plain HTML, CSS and JavaScript — no framework, no build step. That keeps it light, easy to host anywhere, and honest: every line is something I can read and fix myself.","এই সাইটটি সাধারণ HTML, CSS ও JavaScript — কোনো ফ্রেমওয়ার্ক নেই, বিল্ড ধাপ নেই। এতে এটি হালকা, যেকোনো জায়গায় হোস্ট করা সহজ, আর সৎ: প্রতিটি লাইন আমি নিজে পড়ে ঠিক করতে পারি।"],["I still care about polish — a loader, scroll animations, a live GitHub stats panel and a small chatbot — but each feature has to earn its weight. If it slows the page down, it does not ship.","আমি এখনও পালিশের যত্ন নিই — লোডার, স্ক্রল অ্যানিমেশন, লাইভ GitHub পরিসংখ্যান প্যানেল ও ছোট চ্যাটবট — কিন্তু প্রতিটি ফিচারকে তার ওজন প্রমাণ করতে হয়। পেজ ধীর করলে তা প্রকাশ হয় না।"],["See the projects","প্রজেক্টগুলো দেখুন"],["© 2026 Rakesh Saha Likhon. All rights reserved.","© ২০২৬ রাকেশ সাহা লিখন। সর্বস্বত্ব সংরক্ষিত।"], ["ANDROID APP · FREE & OPEN SOURCE","অ্যান্ড্রয়েড অ্যাপ · ফ্রি ও ওপেন সোর্স"],["A modern Bangla keyboard for Android. Type in Avro, Jatiya, Probhat and 9 more layouts, then make it yours with 160 themes, 35 fonts, 84 text snippets, emoji and GIFs. Free, open source, no ads — made in Bangladesh.","অ্যান্ড্রয়েডের জন্য আধুনিক বাংলা কীবোর্ড। অভ্র, জাতীয়, প্রভাত ও আরও ৯টি লেআউটে টাইপ করুন, তারপর ১৬০টি থিম, ৩৫টি ফন্ট, ৮৪টি টেক্সট স্নিপেট, ইমোজি ও GIF দিয়ে নিজের মতো করুন। ফ্রি, ওপেন সোর্স, বিজ্ঞাপন নেই — বাংলাদেশে তৈরি।"],["View source code","সোর্স কোড দেখুন"],["What Nokshi does","নকশী যা করে"],["12 layouts, one keyboard.","১২টি লেআউট, একটি কীবোর্ড।"],["Avro Phonetic, Jatiya, Probhat and 9 more layouts, so you can type Bangla the way you already know.","অভ্র ফোনেটিক, জাতীয়, প্রভাত ও আরও ৯টি লেআউট, যাতে পরিচিতভাবেই বাংলা টাইপ করতে পারেন।"],["Themes & fonts","থিম ও ফন্ট"],["160 themes and 35 fonts to match your mood, your wallpaper, or the festival season.","আপনার মেজাজ, ওয়ালপেপার বা উৎসবের মৌসুমের সঙ্গে মেলাতে ১৬০টি থিম ও ৩৫টি ফন্ট।"],["Snippets, emoji & GIFs","স্নিপেট, ইমোজি ও GIF"],["84 ready text snippets, a full emoji panel and GIF search, without leaving the keyboard.","কীবোর্ড না ছেড়েই ৮৪টি তৈরি টেক্সট স্নিপেট, পূর্ণ ইমোজি প্যানেল ও GIF খোঁজা।"],["How to install Nokshi","নকশী কীভাবে ইনস্টল করবেন"],["Download the APK from GitHub releases (use the button above).","GitHub রিলিজ থেকে APK ডাউনলোড করুন (উপরের বাটন ব্যবহার করুন)।"],["Open the APK and allow installation if Android asks.","APK খুলুন এবং অ্যান্ড্রয়েড চাইলে ইনস্টলের অনুমতি দিন।"],["Open Nokshi, enable it in Android Settings, then select it as your keyboard.","নকশী খুলুন, অ্যান্ড্রয়েড সেটিংসে চালু করুন, তারপর এটিকে আপনার কীবোর্ড হিসেবে বেছে নিন।"],["Start typing Bangla in any app.","যেকোনো অ্যাপে বাংলা টাইপ করা শুরু করুন।"],["Is Nokshi Keyboard free?","নকশী কীবোর্ড কি ফ্রি?"],["Yes. Nokshi is completely free and open source, with no ads. You can read the source code on GitHub.","হ্যাঁ। নকশী সম্পূর্ণ ফ্রি ও ওপেন সোর্স, বিজ্ঞাপন ছাড়া। GitHub-এ সোর্স কোড পড়তে পারবেন।"],["Which layouts does Nokshi support?","নকশী কোন কোন লেআউট সমর্থন করে?"],["Nokshi supports 12 Bangla layouts, including Avro Phonetic, Jatiya and Probhat, so most Bangla typists can keep the layout they already know.","নকশী অভ্র ফোনেটিক, জাতীয় ও প্রভাতসহ ১২টি বাংলা লেআউট সমর্থন করে, তাই বেশিরভাগ বাংলা টাইপিস্ট পরিচিত লেআউটেই থাকতে পারেন।"],["Where do I download Nokshi?","নকশী কোথা থেকে ডাউনলোড করব?"],["Download the latest APK from the GitHub releases page using the Download APK button above.","উপরের APK ডাউনলোড বাটন দিয়ে GitHub রিলিজ পেজ থেকে সর্বশেষ APK ডাউনলোড করুন।"],["More from Rakesh Saha Likhon","রাকেশ সাহা লিখনের আরও কাজ"], ["ANDROID APP · BETA","অ্যান্ড্রয়েড অ্যাপ · বেটা"],["A video and audio downloader for Android, powered by yt-dlp. Save from 1000+ sites in quality up to 4K, or grab just the audio as MP3. Currently in beta — expect updates.","অ্যান্ড্রয়েডের জন্য ভিডিও ও অডিও ডাউনলোডার, yt-dlp দিয়ে চালিত। ১০০০+ সাইট থেকে 4K পর্যন্ত কোয়ালিটিতে সেভ করুন, অথবা শুধু অডিও MP3 হিসেবে নিন। এখন বেটায় আছে — আপডেট আসবে।"],["Download the beta (v0.1.0-beta)","বেটা ডাউনলোড করুন (v০.১.০-বেটা)"],["Report a bug","বাগ জানান"],["What Nabbo does","Nabbo যা করে"],["1000+ sites, one paste.","১০০০+ সাইট, একবার বসানো।"],["Paste a link from YouTube, Facebook, Instagram, TikTok and 1000+ other sites supported by yt-dlp.","YouTube, Facebook, Instagram, TikTok ও yt-dlp সমর্থিত আরও ১০০০+ সাইট থেকে লিংক বসান।"],["Quality up to 4K","4K পর্যন্ত কোয়ালিটি"],["Choose the quality you want, from small files for slow connections up to 4K when the source offers it.","পছন্দের কোয়ালিটি বেছে নিন, ধীর সংযোগের ছোট ফাইল থেকে সোর্সে থাকলে 4K পর্যন্ত।"],["Audio as MP3","MP3 হিসেবে অডিও"],["Only need the sound? Download audio as MP3 for music, lectures and podcasts.","শুধু শব্দ দরকার? গান, লেকচার ও পডকাস্টের জন্য অডিও MP3 হিসেবে ডাউনলোড করুন।"],["Why beta?","কেন বেটা?"],["Nabbo works, but it is still young. Sites change their pages, and downloads can break until the next update. I label it beta so expectations stay honest — and bug reports on Telegram or GitHub help me fix things faster.","Nabbo কাজ করে, কিন্তু এখনও নতুন। সাইটগুলো পেজ বদলায়, আর পরের আপডেট পর্যন্ত ডাউনলোড ভেঙে যেতে পারে। প্রত্যাশা সৎ রাখতে আমি একে বেটা বলি — আর Telegram বা GitHub-এ বাগ রিপোর্ট দিলে দ্রুত ঠিক করতে পারি।"],["Is Nabbo free?","Nabbo কি ফ্রি?"],["Yes. Nabbo is free to download and use. It is currently in beta, so some downloads may fail when sites change.","হ্যাঁ। Nabbo ফ্রিতে ডাউনলোড ও ব্যবহার করা যায়। এটি এখন বেটায় আছে, তাই সাইট বদলালে কিছু ডাউনলোড ব্যর্থ হতে পারে।"],["Which sites does Nabbo support?","Nabbo কোন কোন সাইট সমর্থন করে?"],["Nabbo uses yt-dlp, which supports 1000+ sites including YouTube, Facebook, Instagram and TikTok.","Nabbo yt-dlp ব্যবহার করে, যা YouTube, Facebook, Instagram ও TikTok সহ ১০০০+ সাইট সমর্থন করে।"],["Can Nabbo download audio only?","Nabbo কি শুধু অডিও ডাউনলোড করতে পারে?"],["Yes. Choose the audio option to save just the sound as an MP3 file.","হ্যাঁ। শুধু শব্দ MP3 ফাইল হিসেবে সেভ করতে অডিও অপশন বেছে নিন।"] ); PAIRS.push(["Notes on Android apps, web development, AI tools and learning in public — from Sherpur, Bangladesh.","অ্যান্ড্রয়েড অ্যাপ, ওয়েব ডেভেলপমেন্ট, AI টুল ও প্রকাশ্যে শেখা নিয়ে নোট — শেরপুর, বাংলাদেশ থেকে।"],["Building Nokshi, a Bangla keyboard people can make their own","নকশী বানানো — একটি বাংলা কীবোর্ড যা সবাই নিজের মতো করে নিতে পারে"],["Most Bangla keyboards force one way of typing on everyone. I wanted Avro, Jatiya and Probhat in one place, with themes and fonts that make the keyboard feel personal.","বেশিরভাগ বাংলা কীবোর্ড সবাইকে একভাবেই টাইপ করতে বাধ্য করে। আমি অভ্র, জাতীয় ও প্রভাত এক জায়গায় চেয়েছিলাম, থিম ও ফন্টসহ, যাতে কীবোর্ডটা নিজের মতো লাগে।"],["That became Nokshi: 12 layouts, 160 themes, 84 text snippets and 35 fonts, plus emoji and GIF support. It is free, open source, and built in Bangladesh. The lesson so far: small details — key height, suggestion quality, how a theme looks at night — decide whether people keep a keyboard or delete it.","সেটাই হলো নকশী: ১২টি লেআউট, ১৬০টি থিম, ৮৪টি টেক্সট স্নিপেট ও ৩৫টি ফন্ট, সঙ্গে ইমোজি ও GIF। এটি ফ্রি, ওপেন সোর্স, বাংলাদেশে তৈরি। এখন পর্যন্ত শিক্ষা: ছোট বিষয় — কী-এর উচ্চতা, সাজেশনের মান, রাতে থিম কেমন দেখায় — ঠিক করে মানুষ কীবোর্ড রাখবে নাকি মুছে ফেলবে।"],["Shipping Nabbo as an honest beta","Nabbo-কে সৎ বেটা হিসেবে প্রকাশ করা"],["Nabbo is a simple video and audio downloader for Android: paste a link, choose the quality, download. No ads, no account, and a Telegram bot for people who prefer that.","Nabbo অ্যান্ড্রয়েডের জন্য সহজ ভিডিও ও অডিও ডাউনলোডার: লিংক বসান, কোয়ালিটি বেছে নিন, ডাউনলোড করুন। বিজ্ঞাপন নেই, অ্যাকাউন্ট নেই, আর যারা পছন্দ করেন তাদের জন্য Telegram বট।"],["It is at version 0.2.4 beta, and I label it that way everywhere. Some links will fail, and features will change. Being honest about that builds more trust than pretending it is finished — and every bug report helps the next version.","এটি ০.২.৪ বেটা সংস্করণে আছে, আর আমি সব জায়গায় সেভাবেই লেবেল দিই। কিছু লিংক ব্যর্থ হবে, ফিচার বদলাবে। শেষ হয়ে গেছে এমন ভান করার চেয়ে এ নিয়ে সৎ থাকলে আস্থা বেশি হয় — আর প্রতিটি বাগ রিপোর্ট পরের সংস্করণকে সাহায্য করে।"],["Making this portfolio fast without a framework","ফ্রেমওয়ার্ক ছাড়া এই পোর্টফোলিওকে দ্রুত করা"],["This site is plain HTML, CSS and JavaScript. No framework, no build step — just files I can read end to end. AI tools help me draft and debug, but the structure stays mine.","এই সাইটটি সাধারণ HTML, CSS ও JavaScript। কোনো ফ্রেমওয়ার্ক নেই, বিল্ড ধাপ নেই — শুধু ফাইল যা আমি শুরু থেকে শেষ পড়তে পারি। AI টুল খসড়া ও ডিবাগে সাহায্য করে, কিন্তু গঠন আমারই থাকে।"],["That keeps the pages light and fast, even on a phone with a slow connection. When I add something heavy — 3D, animation, a chatbot — it has to earn its place.","এতে পেজগুলো হালকা ও দ্রুত থাকে, ধীর সংযোগের ফোনেও। ভারী কিছু যোগ করলে — 3D, অ্যানিমেশন, চ্যাটবট — তাকে জায়গা প্রমাণ করতে হয়।"],["© 2026 Rakesh Saha Likhon · Sherpur, Bangladesh","© ২০২৬ রাকেশ সাহা লিখন · শেরপুর, বাংলাদেশ"],["blog","ব্লগ"],["APP · V4.1.0 · FREE","অ্যাপ · V৪.১.০ · ফ্রি"],["A Bangla keyboard that feels like yours. Avro, Jatiya, Probhat and more layouts, with themes, fonts, snippets, emoji and GIFs — free, open source, no ads.","একটি বাংলা কীবোর্ড যা নিজের মতো লাগে। অভ্র, জাতীয়, প্রভাত ও আরও লেআউট, থিম, ফন্ট, স্নিপেট, ইমোজি ও GIF সহ — ফ্রি, ওপেন সোর্স, বিজ্ঞাপন নেই।"],["Why Nokshi?","কেন নকশী?"],["12 layouts","১২টি লেআউট"],["Avro, Jatiya, Probhat and more — type Bangla the way you learned it.","অভ্র, জাতীয়, প্রভাত আরও অনেক — শেখা মতোই বাংলা টাইপ করুন।"],["160 themes","১৬০টি থিম"],["Make the keyboard match your phone, your wallpaper, your mood.","কীবোর্ডকে আপনার ফোন, ওয়ালপেপার, মেজাজের সঙ্গে মেলান।"],["35 fonts","৩৫টি ফন্ট"],["Stylish Bangla and English fonts for posts, chats and captions.","পোস্ট, চ্যাট ও ক্যাপশনের জন্য স্টাইলিশ বাংলা ও ইংরেজি ফন্ট।"],["84 snippets","৮৪টি স্নিপেট"],["Ready-made text snippets for greetings, wishes and everyday phrases.","শুভেচ্ছা, অভিনন্দন ও দৈনন্দিন বাক্যের জন্য তৈরি টেক্সট স্নিপেট।"],["Emoji & GIFs","ইমোজি ও GIF"],["Express yourself without leaving the keyboard.","কীবোর্ড না ছেড়েই মনের ভাব প্রকাশ করুন।"],["No ads","বিজ্ঞাপন নেই"],["Free and open source. Just typing, nothing in the way.","ফ্রি ও ওপেন সোর্স। শুধু টাইপিং, পথে কিছু নেই।"],["How to install","কীভাবে ইনস্টল করবেন"],["Download the APK with the button above.","উপরের বাটন দিয়ে APK ডাউনলোড করুন।"],["Open it and allow installation if Android asks.","এটি খুলুন এবং অ্যান্ড্রয়েড চাইলে ইনস্টলের অনুমতি দিন।"],["Open Nokshi and enable it as your keyboard in Settings.","নকশী খুলুন এবং সেটিংসে এটিকে আপনার কীবোর্ড হিসেবে চালু করুন।"],["Start typing Bangla everywhere.","সব জায়গায় বাংলা টাইপ করা শুরু করুন।"],["Is Nokshi free?","নকশী কি ফ্রি?"],["Yes — completely free, open source, and with no ads.","হ্যাঁ — সম্পূর্ণ ফ্রি, ওপেন সোর্স, বিজ্ঞাপন ছাড়া।"],["Which layouts are included?","কোন কোন লেআউট আছে?"],["12 layouts, including Avro, Jatiya and Probhat, so you can keep the typing style you already know.","অভ্র, জাতীয় ও প্রভাতসহ ১২টি লেআউট, যাতে পরিচিত টাইপিং স্টাইলেই থাকতে পারেন।"],["Who made Nokshi?","নকশী কে বানিয়েছেন?"],["Rakesh Saha Likhon, a student and aspiring app and web developer from Sherpur, Bangladesh. More on the","রাকেশ সাহা লিখন, শেরপুর, বাংলাদেশের একজন শিক্ষার্থী ও অ্যাপ ও ওয়েব ডেভেলপার হতে আগ্রহী। আরও দেখুন"],["APP · V0.2.4 BETA · FREE","অ্যাপ · V০.২.৪ বেটা · ফ্রি"],["A simple video and audio downloader for Android. Paste a link, choose the quality, and download — no ads, no account.","অ্যান্ড্রয়েডের জন্য সহজ ভিডিও ও অডিও ডাউনলোডার। লিংক বসান, কোয়ালিটি বেছে নিন, ডাউনলোড করুন — বিজ্ঞাপন নেই, অ্যাকাউন্ট নেই।"],["Download beta","বেটা ডাউনলোড করুন"],["Why Nabbo?","কেন Nabbo?"],["Paste a link","লিংক বসান"],["Copy a video link, paste it into Nabbo, and you are almost done.","ভিডিওর লিংক কপি করে Nabbo-তে বসান, প্রায় হয়ে গেছে।"],["Choose the quality","কোয়ালিটি বেছে নিন"],["Pick the quality that fits your storage and your data plan.","আপনার স্টোরেজ ও ডেটা প্ল্যানের সঙ্গে মেলে এমন কোয়ালিটি বেছে নিন।"],["Video or audio","ভিডিও বা অডিও"],["Download the full video, or just the audio when that is all you need.","পুরো ভিডিও ডাউনলোড করুন, অথবা দরকার হলে শুধু অডিও।"],["No pop-ups and no interruptions between you and your download.","আপনার ও ডাউনলোডের মাঝে কোনো পপ-আপ বা বাধা নেই।"],["No account","অ্যাকাউন্ট নেই"],["Open the app and start downloading — no sign-up, no login.","অ্যাপ খুলুন ও ডাউনলোড শুরু করুন — সাইন-আপ নেই, লগইন নেই।"],["Telegram bot","Telegram বট"],["Prefer Telegram? The Nabbo bot can fetch downloads for you there too.","Telegram পছন্দ? Nabbo বট সেখানেও আপনার জন্য ডাউনলোড এনে দিতে পারে।"],["How it works","কীভাবে কাজ করে"],["Copy the link of the video you want.","পছন্দের ভিডিওর লিংক কপি করুন।"],["Paste it into Nabbo (or send it to the Telegram bot).","Nabbo-তে বসান (অথবা Telegram বটে পাঠান)।"],["Choose video or audio, and the quality.","ভিডিও বা অডিও, আর কোয়ালিটি বেছে নিন।"],["Download and enjoy offline.","ডাউনলোড করুন ও অফলাইনে উপভোগ করুন।"],["Still in beta","এখনও বেটায় আছে"],["Nabbo is at v0.2.4 beta, so some links may not work yet and things may change. Found a bug or have an idea? Feedback is very welcome through the","Nabbo এখন v০.২.৪ বেটায় আছে, তাই কিছু লিংক এখনও কাজ নাও করতে পারে এবং জিনিস বদলাতে পারে। বাগ পেয়েছেন বা আইডিয়া আছে? মতামত খুবই স্বাগত, যোগাযোগ করুন"],["contact section","যোগাযোগ অংশে"],["Yes — free, with no ads and no account needed.","হ্যাঁ — ফ্রি, বিজ্ঞাপন ছাড়া, অ্যাকাউন্ট লাগবে না।"],["What does beta mean here?","এখানে বেটা মানে কী?"],["The app works, but it is still being improved. New versions may change features and fix rough edges, so keep an eye on updates.","অ্যাপটি কাজ করে, কিন্তু এখনও উন্নত হচ্ছে। নতুন সংস্করণে ফিচার বদলাতে ও খুঁত ঠিক হতে পারে, তাই আপডেটের দিকে নজর রাখুন।"],["Who made Nabbo?","Nabbo কে বানিয়েছেন?"],["Rakesh Saha Likhon, a student and aspiring app and web developer from Sherpur, Bangladesh — also the maker of the","রাকেশ সাহা লিখন, শেরপুর, বাংলাদেশের একজন শিক্ষার্থী ও অ্যাপ ও ওয়েব ডেভেলপার হতে আগ্রহী — তিনিই বানিয়েছেন"],["More on the","আরও দেখুন"]);PAIRS.push(["Short notes on the Android apps and websites I make — what worked, what did not, and what I would do differently next time.","আমার বানানো অ্যান্ড্রয়েড অ্যাপ ও ওয়েবসাইট নিয়ে ছোট নোট — কী কাজ করেছে, কী করেনি, আর পরের বার কী অন্যভাবে করব।"],["Most Bangla keyboards force one way of typing.","বেশিরভাগ বাংলা কীবোর্ড একভাবেই টাইপ করতে বাধ্য করে।"],["Nokshi starts from the opposite idea: keep the layout you already know — Avro, Jatiya, Probhat, Bangla BD and eight more — and then make everything around it yours, with 160 themes, 35 fonts and 84 text snippets for the phrases you type every day.","নকশী উল্টো আইডিয়া থেকে শুরু: পরিচিত লেআউটই রাখুন — অভ্র, জাতীয়, প্রভাত, বাংলা BD ও আরও আটটি — তারপর চারপাশের সবকিছু নিজের মতো করুন, ১৬০টি থিম, ৩৫টি ফন্ট ও প্রতিদিনের বাক্যের জন্য ৮৪টি টেক্সট স্নিপেট দিয়ে।"],["It is free and open source, needs no account, and is now at v4.1.0.","এটি ফ্রি ও ওপেন সোর্স, অ্যাকাউন্ট লাগে না, এখন v৪.১.০-এ আছে।"],["The lesson so far: for a keyboard, small comforts — emoji, GIF, smart suggestions — matter as much as the layouts themselves.","এখন পর্যন্ত শিক্ষা: কীবোর্ডের ক্ষেত্রে ছোট আরাম — ইমোজি, GIF, স্মার্ট সাজেশন — লেআউটের মতোই গুরুত্বপূর্ণ।"],["Nabbo beta: downloading video and audio without the ads","Nabbo বেটা: বিজ্ঞাপন ছাড়া ভিডিও ও অডিও ডাউনলোড"],["Downloader apps are usually full of pop-ups and sign-up walls.","ডাউনলোডার অ্যাপ সাধারণত পপ-আপ ও সাইন-আপের দেয়ালে ভরা থাকে।"],["Nabbo tries to be the opposite: paste a link, choose a quality, download. No ads, no account.","Nabbo উল্টোটা হতে চায়: লিংক বসান, কোয়ালিটি বেছে নিন, ডাউনলোড করুন। বিজ্ঞাপন নেই, অ্যাকাউন্ট নেই।"],["It is still in beta at v0.2.4, so some links will fail and features will change.","এটি এখনও v০.২.৪ বেটায় আছে, তাই কিছু লিংক ব্যর্থ হবে ও ফিচার বদলাবে।"],["Shipping early and being honest about the rough edges has brought better feedback than waiting for perfect.","নিখুঁতের অপেক্ষার চেয়ে আগেভাগে প্রকাশ করা ও খুঁত নিয়ে সৎ থাকায় ভালো মতামত পেয়েছি।"],["Making this portfolio faster with WebP posters","WebP পোস্টার দিয়ে এই পোর্টফোলিওকে দ্রুত করা"],["The project posters on this site were PNG files of several hundred kilobytes each — fine on fast Wi-Fi, painful on mobile data in Sherpur.","এই সাইটের প্রজেক্ট পোস্টারগুলো ছিল কয়েকশ কিলোবাইটের PNG ফাইল — দ্রুত Wi-Fi-তে ঠিক আছে, শেরপুরে মোবাইল ডেটায় কষ্টকর।"],["Converting them to WebP cut each poster to a fraction of its size with no visible difference.","WebP-তে বদলে প্রতিটি পোস্টার আকারের ভগ্নাংশে নেমে এসেছে, চোখে পড়ার মতো পার্থক্য ছাড়া।"],["Same design, same fonts, noticeably less waiting.","একই ডিজাইন, একই ফন্ট, লক্ষণীয়ভাবে কম অপেক্ষা।"],["Speed is a feature, especially for visitors on slower connections.","গতি একটি ফিচার, বিশেষ করে ধীর সংযোগের দর্শনার্থীদের জন্য।"],["About Nokshi & download","নকশী সম্পর্কে ও ডাউনলোড"],["About Nabbo & download the beta","Nabbo সম্পর্কে ও বেটা ডাউনলোড"],["See the projects","প্রজেক্টগুলো দেখুন"],["APP","অ্যাপ"],["OPEN SOURCE","ওপেন সোর্স"],["Download App","অ্যাপ ডাউনলোড করুন"],["a modern Bangla keyboard for Android with 12 layouts, 160 themes, 84 text snippets, 35 fonts, emoji and GIFs — free, open source, and made in Bangladesh.","অ্যান্ড্রয়েডের জন্য আধুনিক বাংলা কীবোর্ড, ১২টি লেআউট, ১৬০টি থিম, ৮৪টি টেক্সট স্নিপেট, ৩৫টি ফন্ট, ইমোজি ও GIF সহ — ফ্রি, ওপেন সোর্স, বাংলাদেশে তৈরি।"],["Avro, Jatiya, Probhat, Bangla BD and more — type the way you already know.","অভ্র, জাতীয়, প্রভাত, বাংলা BD আরও অনেক — পরিচিতভাবেই টাইপ করুন।"],["Make the keyboard yours, from minimal to colourful, in a couple of taps.","মিনিমাল থেকে রঙিন — কয়েক ট্যাপে কীবোর্ডকে নিজের মতো করুন।"],["Save the phrases you type every day and insert them instantly.","প্রতিদিন টাইপ করা বাক্য সেভ করে সঙ্গে সঙ্গে বসান।"],["Stylish fonts for posts, captions and messages, built right in.","পোস্ট, ক্যাপশন ও বার্তার জন্য স্টাইলিশ ফন্ট, ভেতরেই আছে।"],["Helpful word suggestions while you type — and no account needed to start.","টাইপের সময় সহায়ক শব্দের সাজেশন — শুরু করতে অ্যাকাউন্ট লাগবে না।"],["Open the file and allow installation if Android asks.","ফাইলটি খুলুন এবং অ্যান্ড্রয়েড চাইলে ইনস্টলের অনুমতি দিন।"],["Open Nokshi, enable it in your keyboard settings, and pick your favourite Bangla layout.","নকশী খুলুন, কীবোর্ড সেটিংসে চালু করুন, পছন্দের বাংলা লেআউট বেছে নিন।"],["your keyboard settings, and pick your favourite Bangla layout.","আপনার কীবোর্ড সেটিংসে, এবং পছন্দের বাংলা লেআউট বেছে নিন।"],["Yes. Nokshi is free and open source, and you do not need an account to use it.","হ্যাঁ। নকশী ফ্রি ও ওপেন সোর্স, ব্যবহারে অ্যাকাউন্ট লাগবে না।"],["Which Bangla layouts does it support?","কোন কোন বাংলা লেআউট সমর্থন করে?"],["12 layouts, including Avro, Jatiya, Probhat and Bangla BD, so you can keep the typing style you are used to.","অভ্র, জাতীয়, প্রভাত ও বাংলা BD সহ ১২টি লেআউট, যাতে অভ্যস্ত টাইপিং স্টাইলেই থাকতে পারেন।"],["including Avro, Jatiya, Probhat and Bangla BD, so you can keep the typing style you are used to.","অভ্র, জাতীয়, প্রভাত ও বাংলা BD সহ, যাতে অভ্যস্ত টাইপিং স্টাইলেই থাকতে পারেন।"],["a student and aspiring app and web developer from Sherpur, Bangladesh. See more work on the","শেরপুর, বাংলাদেশের একজন শিক্ষার্থী ও অ্যাপ ও ওয়েব ডেভেলপার হতে আগ্রহী। আরও কাজ দেখুন"],["projects page","প্রজেক্ট পেজে"],["or read the","অথবা পড়ুন"],["Nabbo is at","Nabbo এখন"],["so some links may not work yet and things may change. Found a bug or have an idea? Feedback is very welcome through the","তাই কিছু লিংক এখনও কাজ নাও করতে পারে এবং জিনিস বদলাতে পারে। বাগ পেয়েছেন বা আইডিয়া আছে? মতামত খুবই স্বাগত, যোগাযোগ করুন"]);PAIRS.push(["Nokshi — a modern Bangla keyboard for Android with 12 layouts, 160 themes, 84 text snippets, 35 fonts, emoji, GIF and smart suggestions. No account needed.","নকশী — অ্যান্ড্রয়েডের জন্য আধুনিক বাংলা কীবোর্ড, ১২টি লেআউট, ১৬০টি থিম, ৮৪টি টেক্সট স্নিপেট, ৩৫টি ফন্ট, ইমোজি, GIF ও স্মার্ট সাজেশনসহ। অ্যাকাউন্ট লাগবে না।"],["Android app","অ্যান্ড্রয়েড অ্যাপ"],["Free & open source","ফ্রি ও ওপেন সোর্স"],["open source","ওপেন সোর্স"],["app","অ্যাপ"]);PAIRS.push(["Nabbo tries to be the opposite: paste a link, choose a quality and download — no ads, no account, and it works from more places than you would expect.","Nabbo উল্টোটা হতে চায়: লিংক বসান, কোয়ালিটি বেছে নিন, ডাউনলোড করুন — বিজ্ঞাপন নেই, অ্যাকাউন্ট নেই, আর প্রত্যাশার চেয়ে বেশি জায়গা থেকে কাজ করে।"],["Shipping early and listening to bug reports beats waiting until everything is perfect.","সব নিখুঁত হওয়ার অপেক্ষার চেয়ে আগেভাগে প্রকাশ করা ও বাগ রিপোর্ট শোনা ভালো।"],["The project posters on this site were PNG files of several hundred kilobytes each — fine on fast Wi-Fi, painful on mobile data. They are now converted to WebP, which keeps the same look at a fraction of the size, and they load lazily as you scroll.","এই সাইটের প্রজেক্ট পোস্টারগুলো ছিল কয়েকশ কিলোবাইটের PNG ফাইল — দ্রুত Wi-Fi-তে ঠিক আছে, মোবাইল ডেটায় কষ্টকর। এখন সেগুলো ওয়েবপি-তে বদলানো হয়েছে, যা আকারের ভগ্নাংশে একই রূপ রাখে, আর স্ক্রল করলে ধীরে ধীরে লোড হয়।"],["Making this portfolio faster with WebP posters","ওয়েবপি পোস্টার দিয়ে এই পোর্টফোলিওকে দ্রুত করা"],["Notes from Sherpur","শেরপুর থেকে নোট"],["Performance","পারফরম্যান্স"],["Nabbo beta","Nabbo বেটা"]);PAIRS.push(["tries to be the opposite: paste a link, choose a quality and download — no ads, no account, and it works from more places than you would expect.","উল্টোটা হতে চায়: লিংক বসান, কোয়ালিটি বেছে নিন, ডাউনলোড করুন — বিজ্ঞাপন নেই, অ্যাকাউন্ট নেই, আর প্রত্যাশার চেয়ে বেশি জায়গা থেকে কাজ করে।"],["Shipping early and listening to bug reports beats waiting until everything is perfect.","সব নিখুঁত হওয়ার অপেক্ষার চেয়ে আগেভাগে প্রকাশ করা ও বাগ রিপোর্ট শোনা ভালো।"],["ওয়েবP","ওয়েবপি"],["paste a link, choose a quality and download","লিংক বসান, কোয়ালিটি বেছে নিন, ডাউনলোড করুন"],["no ads, no account, and it works from more places than you would expect.","বিজ্ঞাপন নেই, অ্যাকাউন্ট নেই, আর প্রত্যাশার চেয়ে বেশি জায়গা থেকে কাজ করে।"]);PAIRS.sort(function (a, b) { return b[0].length - a[0].length; });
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
        if (!p || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(p.tagName) || p.closest('[translate="no"]')) return NodeFilter.FILTER_REJECT;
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
    document.querySelectorAll("[aria-label],[title],[placeholder],[alt]").forEach(function (el) { if (el.closest('[translate="no"]')) return;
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
        var themeBtn = nav.querySelector("button"); if (themeBtn) themeBtn.parentNode.insertBefore(button, themeBtn); else nav.appendChild(button);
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
