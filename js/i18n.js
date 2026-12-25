// Pixel Card Clash – Webseite: alle Texte (Englisch, Deutsch und seit 2026-12-14 vereinfachtes Chinesisch).
// Neue Texte immer in beiden Sprachen unter demselben Schlüssel eintragen;
// im HTML verweist data-i18n="schlüssel" (Text), data-i18n-html (HTML) oder
// data-i18n-aria (Bildschirmleser-Beschriftung) darauf.
"use strict";

// E-Mail-Adresse steht nicht im HTML-Quelltext, sondern wird erst im Browser
// zusammengesetzt — erschwert das automatische Einsammeln durch Spam-Bots.
const MAIL = ["pixelcardclash", "icloud.com"].join("@");
const MAIL_LINK = () => `<a class="js-mail" href="#">${MAIL.replace("@", "&#64;")}</a>`;

const I18N = {
  en: {
    "skip": "Skip to content",
    "nav.how": "How to play", "nav.worlds": "Worlds", "nav.rivals": "Rivals",
    "hero.steam": "Wishlist on Steam",
    "all.title": "Every feature at a glance", "all.lead": "Everything Pixel Card Clash has to offer – tap an area to open it.",
    "all.open": "Open all", "all.close": "Close all", "all.link": "See every feature ↓",
    "how.title": "How it works",
    "how.1.t": "Pick", "how.1.d": "Tap the strongest category on your top card.",
    "how.2.t": "Compare", "how.2.d": "Both cards go head to head with their values.",
    "how.3.t": "CLASH!", "how.3.d": "The higher value wins both cards – whoever ends up with all of them wins.",
    "rivals.title": "Your rivals",
    "rival.kiki.lvl": "Easy", "rival.rudi.lvl": "Medium", "rival.platine.lvl": "Hard", "rival.max.lvl": "Expert",
    "rival.kiki.t": "Plays from the gut – and has fun doing it.", "rival.rudi.t": "Solid tinkerer – knows his best cards.",
    "rival.platine.t": "Professor Platine watches your every move.", "rival.max.t": "Counts every card. Forgets nothing.",
    "worlds.title": "Nine retro worlds", "multi.title": "Play together",
    "worlds.cards": "32 cards per world",
    "nav.trailer": "Trailer", "nav.screens": "Screenshots", "nav.features": "Features", "nav.contact": "Contact",
    "hero.tagline": "Pick. Compare. CLASH!",
    "hero.lead": "The schoolyard stat-battle card game as a retro pixel duel – with rivals who talk back and arcade games in the middle of a match. Free, offline and ad-free.",
    "hero.soon": "Out January 11, 2027", "hero.watch": "Watch the trailer", "hero.follow": "Follow on Bluesky",
    "trailer.title": "Trailer",
    "shots.title": "Screenshots", "shots.hint": "Tap a screenshot to enlarge it.",
    "shots.prev": "Previous screenshot", "shots.next": "Next screenshot", "lb.close": "Close",
    "shots.caps": ["Pick. Compare. CLASH!", "Nine retro worlds – 3 included, 6 more in two theme packs (DLC)",
      "Every world has its own extra – here Padi plugs in a second controller", "Nine world extras to unlock",
      "Four rivals with personality", "Retro moments – sorcery, fairy, goblin, text adventure, retro arcade and more",
      "Low wins – with a bonus", "One of Three – flip through your top three cards", "Card Thief with a fuse",
      "Jokers – each one wins once", "Card swap – repeat your category at your own risk",
      "Tempus Fugit – race the clock", "Category lock – block a category for several rounds",
      "Discover every card – holo cards and a notch for every win", "A new duel every day", "Understand every match",
      "The Rival Tournament", "Multiplayer: online via Steam or on your local network – invited friends play for free",
      "Card backs to unlock", "Retro look – pixel level, “Retro monitor” screen filter, colour palettes and a table that changes its mood",
      "Retro arcade – six mini-games in the middle of a match, the winner's bonus jumps to 100%",
      "Mars landing – fire the thrusters and touch down gently", "Text adventure – north or south, safe or risky?",
      "Alien attack – the raiders close in and speed up, you press fire", "Asteroid hail – big rocks break apart, black fireballs can't be shot down"],
    "features.title": "What awaits you",
    "f1.t": "Pick. Compare. CLASH!", "f1.d": "Tap your strongest category – the higher value takes both cards. Lightning, knockouts and slow-motion finales make every comparison count.",
    "f2.t": "3 retro worlds to collect", "f2.d": "The base game is free and already includes three complete worlds with 32 cards each:",
    "f8.t": "Future Machines: 3 more worlds", "f8.d": "Optional theme pack with three invented worlds, each with 32 cards:",
    "f10.t": "Fantastic Creatures: 3 more worlds", "f10.d": "Optional theme pack with three invented worlds, each with 32 cards:",
    "free.badge": "Free to play", "free.note": "Free to play – three optional DLCs add six more worlds and multiplayer.",
    "dlc.tech": "Future Machines DLC", "dlc.creature": "Fantastic Creatures DLC", "dlc.multi": "Multiplayer DLC",
    "price.note": "Each DLC is bought separately – get only what you want. Multiplayer with a theme-pack world also needs that pack.",
    "w.retro_home_computer.n": "Home Computer", "w.retro_home_computer.d": "Legendary home computers from the 70s, 80s and early 90s",
    "w.retro_game_consoles.n": "Retro Game Consoles", "w.retro_game_consoles.d": "Great video game consoles from the 70s and 80s",
    "w.arcade_classics.n": "Arcade Classics", "w.arcade_classics.d": "From pixel pioneers to 3D giants – the golden age of arcades",
    "w.retro_futurism.n": "Retro Futurism", "w.retro_futurism.d": "Imaginative spaceships, as earlier generations dreamed up the future",
    "w.retro_superheroes.n": "Superheroes", "w.retro_superheroes.d": "Masked protectors with incredible powers from four comic eras",
    "w.retro_bmovie_monsters.n": "B-Movie Monsters", "w.retro_bmovie_monsters.d": "Spine-chilling creatures and cult icons from the golden age of B-movie horror",
    "w.retro_robots.n": "Retro Robots", "w.retro_robots.d": "Tin servants, pulp giants and household marvels from the clockwork era to the microchip",
    "w.alien_tech.n": "Alien Technology", "w.alien_tech.d": "Glowing crystals, hovering spheres and bronze star maps – mysterious relics, unearthed 1900–1980",
    "w.retro_fantasy.n": "Retro Fantasy", "w.retro_fantasy.d": "Barbarians, sorceresses and dragons – from 30s pulp magazines to 80s game boxes",
    
    "f3.t": "Four rivals with personality", "f3.d": "From cheerful Kiki to card-counting MAX-9000: every rival plays differently – and has something to say about it.",
    "f4.t": "Surprises, as many as you like", "f4.d": "Retro moments such as a text adventure on an old terminal and the Retro Arcade with six mini-games, from ping-pong to an asteroid hail, pop up mid-match – the winner's bonus jumps to 100%. Add special rules like low wins, a card thief with a fuse or jokers. Switch on as much as you like – or press “Classic” and play it just like back then.",
    "f5.t": "Daily Duel, challenges & collection", "f5.d": "A new duel every day with the same cards for everyone – share your result as a grid of squares, Wordle-style. Plus six handcrafted challenges and a collection with cards still to discover: earn up to three stars per card, collect shimmering holo cards from free booster packs and unlock ten card backs.",
    "f9.t": "The Rival Tournament", "f9.d": "Beat Kiki, Rudi, Platine and boss MAX-9000 in a row with your own deck. After every win, swap a card and pick a perk – and every rival you beat gives you an extra life.",
    "f6.t": "Learned in a minute", "f6.d": "No deckbuilding, no long tutorial: a match takes just a few minutes. A short practice duel with Kiki explains the basics; special rules are introduced the moment they first appear.",
    "f7.t": "Multiplayer: duel your friends", "f7.d": "Play against real people: online via Steam – create a lobby and invite a friend from your friends list – or directly over your local network, even without Steam. Your choice of rules, the opponent confirms the card split. Available as the Multiplayer DLC – only the host needs it, invited friends play for free.",
    "contact.title": "Stay in touch", "contact.lead": "Questions, feedback or press inquiries? We'd love to hear from you.",
    "contact.mail": "Send an email", "mode.lan": "Local network", "contact.bsky": "Bluesky",
    "footer.imprint": "Imprint", "footer.privacy": "Privacy", "footer.credits": "Credits",
    imprint: `<h2>Imprint</h2>
      <h3>Provider</h3>
      <p>Karl Henes<br>Cra 40 #4B-06<br>760043 Cali<br>Colombia</p>
      <p>Email: ${MAIL_LINK()}</p>
      <h3>Responsible for content</h3>
      <p>Karl Henes, Cra 40 #4B-06, 760043 Cali, Colombia</p>`,
    privacy: `<h2>Privacy</h2>
      <h3>Controller</h3><p>See imprint. Contact: ${MAIL_LINK()}</p>
      <h3>Hosting</h3><p>This website is hosted by GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA). When you visit it, GitHub processes technical access data such as your IP address in server log files to deliver the site and keep it secure (Art. 6(1)(f) GDPR). GitHub is certified under the EU–US Data Privacy Framework. Details: <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">GitHub Privacy Statement</a>.</p>
      <h3>No cookies, no tracking</h3><p>We use no cookies, no analytics and no third-party content. Fonts, images and videos are loaded from this site itself. Your language choice is stored only in your browser's local storage so the page remembers it.</p>
      <h3>Email</h3><p>If you write to us, we use your email address and message only to answer your request (Art. 6(1)(b) and (f) GDPR) and delete them when they are no longer needed.</p>
      <h3>Bluesky</h3><p>The Bluesky link takes you to an external site; its own privacy policy applies there. No data is transferred to Bluesky before you click.</p>
      <h3>The game “Pixel Card Clash”</h3><p>The following applies to the game itself (for example on Steam). The game stores game progress, settings, achievements and statistics on your device. Pixel Card Clash does not operate any servers of its own, uses no third-party tracking, analytics or advertising services, and we do not create user profiles.</p>
      <h3>Steam Cloud</h3><p>If you play via Steam and Steam Cloud is enabled for the game, Steam synchronises your save data (profile with statistics, achievements and card album, rule and personal settings such as player name, language and text size, running tournaments and interrupted matches, and stored Steam profile pictures, including the details of online opponents in your statistics) with Valve's servers. This data is processed by Valve Corporation (USA) under its own privacy policy. You can turn Steam Cloud off in Steam for this game or entirely; then all data stays on your device only.</p>
      <h3>Steam status and leaderboards</h3><p>Via Steam, your friends see what you are currently playing; you can turn this off in the game settings with “Show status to friends”. Results on the Steam leaderboards (Daily Duel, duel score) are stored at Valve together with your Steam name and are visible to other players.</p>
      <h3>Multiplayer via Steam</h3><p>When you play online, the game stores your opponent's Steam name, Steam ID and Steam profile picture as well as your own Steam profile picture on your device (and, with Steam Cloud, there as well) for the statistics. Steam provides this information; we do not pass it on. “Delete all statistics” in the game removes the stored opponent details and pictures.</p>
      <h3>Bug reports</h3><p>“Report a bug” in the game opens a prepared email in your email app or copies a report to your clipboard. It only contains technical details (game version, operating system, processor, graphics card, screen size, language, display settings, unlocked content, theme and round of the last match) and, when copied, the last lines of the log, without player name, Steam name or Steam ID. It is only sent if you send the email yourself.</p>
      <h3>Your rights</h3><p>You have the right to access, rectification, erasure, restriction of processing, data portability and objection, and the right to lodge a complaint with a data protection supervisory authority.</p>`,
    credits: `<h2>Credits</h2>
      <p>Trailer music: "Blue Ska" Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0 – <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">creativecommons.org/licenses/by/4.0</a></p>
      <p>Font: "Righteous" by Astigmatic, SIL Open Font License 1.1 (<a href="assets/fonts/OFL.txt">license</a>).</p>
      <p>All product and company names are trademarks of their respective owners; their mention implies no affiliation or endorsement.</p>`,
  },
  // Vereinfachtes Chinesisch (seit 2026-12-14 (4), `pixel-card-clash/UI_DRAFT.md` 588): Begriffe wie im
  // chinesischen Spiel (`CHINESISCH_GLOSSAR.md`) und im geprüften Shoptext (`promo/STORE_UEBERSETZUNGEN.md` 1).
  // Rechtstexte bleiben englisch (unten nach dem Objekt ergänzt), mit einem Hinweis davor.
  zh: {
    "skip": "跳到正文",
    "nav.how": "玩法", "nav.worlds": "世界", "nav.rivals": "对手",
    "hero.steam": "加入 Steam 愿望单",
    "all.title": "全部功能一览", "all.lead": "Pixel Card Clash 的全部内容—点一个分区即可展开。",
    "all.open": "全部展开", "all.close": "全部收起", "all.link": "查看全部功能 ↓",
    "how.title": "怎么玩",
    "how.1.t": "选择", "how.1.d": "在你最上面的卡牌上点出最强的属性。",
    "how.2.t": "比较", "how.2.d": "两张卡牌用数值正面交锋。",
    "how.3.t": "CLASH！", "how.3.d": "数值更高的一方赢走两张牌—最后拿到全部卡牌的人获胜。",
    "rivals.title": "你的对手",
    "rival.kiki.lvl": "简单", "rival.rudi.lvl": "中等", "rival.platine.lvl": "困难", "rival.max.lvl": "专家",
    "rival.kiki.t": "凭感觉出牌—而且玩得很开心。", "rival.rudi.t": "踏实的捣鼓达人—清楚自己最好的牌。",
    "rival.platine.t": "电路板教授盯着你的每一步。", "rival.max.t": "记住每一张牌，什么都不会忘。",
    "worlds.title": "九个复古世界", "multi.title": "一起玩",
    "worlds.cards": "每个世界 32 张卡牌",
    "nav.trailer": "预告片", "nav.screens": "截图", "nav.features": "特色", "nav.contact": "联系",
    "hero.tagline": "选择。比较。CLASH！",
    "hero.lead": "把校园里玩过的比数值卡牌游戏变成复古像素对决—对手会和你斗嘴，对局中还会冒出街机小游戏。免费、离线、无广告。",
    "hero.soon": "2027 年 1 月 11 日发售", "hero.watch": "观看预告片", "hero.follow": "在 Bluesky 上关注我们",
    "trailer.title": "预告片",
    "shots.title": "截图", "shots.hint": "点击截图即可放大。",
    "shots.prev": "上一张截图", "shots.next": "下一张截图", "lb.close": "关闭",
    "shots.caps": ["选择。比较。CLASH！", "九个复古世界—基础游戏包含 3 个，另有 6 个在两个主题包（DLC）中",
      "每个世界都有专属奇遇—这里是手柄小派插上第二个手柄", "九个世界奇遇等你解锁",
      "四位个性鲜明的对手", "复古时刻—魔法、仙尘、锤子时间、文字冒险、复古街机厅等等",
      "小者为胜—还有加成", "三选一—翻看你最上面的三张牌", "点着引线的卡牌小偷",
      "小丑牌—每张都能赢一次", "换牌—重复选择属性，风险自负",
      "光阴似箭—与时间赛跑", "属性锁定—将一项属性锁定几个回合",
      "发现每一张卡牌—全息卡牌，每次胜利刻下一道痕迹", "每天一场新对决", "读懂每一局",
      "对手锦标赛", "多人游戏：通过 Steam 在线或在局域网中对战—受邀的好友免费游玩",
      "可解锁的卡背", "复古风格—像素等级、“复古显示器”屏幕滤镜、调色板，以及会变换氛围的游戏桌",
      "复古街机厅—对局中的六款小游戏，获胜者的加成直接升到 100%",
      "火星着陆—点火推进，轻轻着陆", "文字冒险—向北还是向南，安全还是冒险？",
      "外星入侵—入侵者越来越近、越来越快，你按下开火键", "小行星冰雹—大块的会碎裂，黑色火球打不掉"],
    "features.title": "等着你的是什么",
    "f1.t": "选择。比较。CLASH！", "f1.d": "点出你最强的属性—数值更高的一方赢走两张牌。闪电、击倒和慢动作决胜让每一次比较都扣人心弦。",
    "f2.t": "3 个复古世界等你收集", "f2.d": "基础游戏免费，并且已包含三个完整的世界，每个世界 32 张卡牌：",
    "f8.t": "Future Machines：再加 3 个世界", "f8.d": "可选主题包，包含三个原创世界，每个世界 32 张卡牌：",
    "f10.t": "Fantastic Creatures：再加 3 个世界", "f10.d": "可选主题包，包含三个原创世界，每个世界 32 张卡牌：",
    "free.badge": "免费游玩", "free.note": "免费游玩—三个可选 DLC 带来另外六个世界和多人游戏。",
    "dlc.tech": "Future Machines DLC", "dlc.creature": "Fantastic Creatures DLC", "dlc.multi": "Multiplayer DLC",
    "price.note": "每个 DLC 单独购买—只买你想要的。在多人游戏中使用主题包里的世界，也需要拥有该主题包。",
    "w.retro_home_computer.n": "家用电脑", "w.retro_home_computer.d": "七八十年代和九十年代初的传奇家用电脑",
    "w.retro_game_consoles.n": "复古游戏主机", "w.retro_game_consoles.d": "七八十年代的经典电子游戏主机",
    "w.arcade_classics.n": "街机经典", "w.arcade_classics.d": "从像素先驱到 3D 巨作—街机的黄金年代",
    "w.retro_futurism.n": "复古未来", "w.retro_futurism.d": "前人梦想中的未来：充满想象力的宇宙飞船",
    "w.retro_superheroes.n": "超级英雄", "w.retro_superheroes.d": "来自四个漫画时代、拥有惊人能力的蒙面守护者",
    "w.retro_bmovie_monsters.n": "B 级片怪兽", "w.retro_bmovie_monsters.d": "B 级恐怖片黄金年代里令人毛骨悚然的怪物和邪典偶像",
    "w.retro_robots.n": "复古机器人", "w.retro_robots.d": "从发条时代到微芯片：铁皮仆人、低俗杂志巨人和家用奇迹",
    "w.alien_tech.n": "外星科技", "w.alien_tech.d": "发光的水晶、悬浮的球体和青铜星图—1900 至 1980 年出土的神秘遗物",
    "w.retro_fantasy.n": "复古奇幻", "w.retro_fantasy.d": "野蛮人、女巫和巨龙—从三十年代的低俗杂志到八十年代的游戏盒",

    "f3.t": "四位个性鲜明的对手", "f3.d": "从开朗的琪琪到会记牌的 MAX-9000：每位对手的打法都不一样—而且都有话要说。",
    "f4.t": "惊喜多少，由你决定", "f4.d": "老式终端上的文字冒险等复古时刻，以及复古街机厅里的六款小游戏（从行星乒乓到小行星冰雹），会在对局中突然出现—获胜者的加成直接升到 100%。再加上小者为胜、点着引线的卡牌小偷或小丑牌等特殊规则。想开多少就开多少—也可以选“经典”，像从前一样玩。",
    "f5.t": "每日对决、挑战与收藏", "f5.d": "每天一场新对决，所有人的卡牌都一样—像 Wordle 一样把成绩以方块图的形式分享出去。另有六个精心设计的挑战，以及等你发现的收藏图鉴：每张卡牌最多三颗星，从免费卡包中收集闪闪发光的全息卡牌，并解锁十款卡背。",
    "f9.t": "对手锦标赛", "f9.d": "带着你自己的牌组，连续击败琪琪、鲁迪、电路板教授和最终 Boss MAX-9000。每赢一场，交换一张牌并选择一项优势—每击败一位对手还能获得一条额外生命。",
    "f6.t": "一分钟就能上手", "f6.d": "无需构筑卡组，也没有冗长的教程：一局只需几分钟。和琪琪的简短练习对决会讲解基础，特殊规则会在第一次出现时再介绍。",
    "f7.t": "多人游戏：和好友对决", "f7.d": "和真人对战：通过 Steam 在线游玩—创建大厅并邀请好友列表中的好友—或者直接在局域网中对战，即使没有 Steam 也可以。规则由你决定，对手确认卡牌分配。作为 Multiplayer DLC 提供—只有房主需要，受邀的好友免费游玩。",
    "contact.title": "保持联系", "contact.lead": "有问题、反馈或媒体咨询？欢迎联系我们。",
    "contact.mail": "发送邮件", "mode.lan": "局域网", "contact.bsky": "Bluesky",
    "footer.imprint": "版权信息", "footer.privacy": "隐私", "footer.credits": "致谢",
  },
  de: {
    "all.title": "Alle Funktionen im Überblick", "all.lead": "Alles, was Pixel Card Clash zu bieten hat – tippe auf einen Bereich, um ihn aufzuklappen.",
    "all.open": "Alle aufklappen", "all.close": "Alle zuklappen", "all.link": "Alle Funktionen ansehen ↓",
    "skip": "Zum Inhalt springen",
    "nav.how": "So geht’s", "nav.worlds": "Welten", "nav.rivals": "Rivalen",
    "hero.steam": "Auf die Steam-Wunschliste",
    "how.title": "So wird gespielt",
    "how.1.t": "Wähle", "how.1.d": "Tippe die stärkste Kategorie deiner obersten Karte.",
    "how.2.t": "Vergleiche", "how.2.d": "Beide Karten treten mit ihrem Wert gegeneinander an.",
    "how.3.t": "CLASH!", "how.3.d": "Der höhere Wert gewinnt beide Karten – wer am Ende alle hat, siegt.",
    "rivals.title": "Deine Rivalen",
    "rival.kiki.lvl": "Leicht", "rival.rudi.lvl": "Mittel", "rival.platine.lvl": "Schwer", "rival.max.lvl": "Experte",
    "rival.kiki.t": "Spielt aus dem Bauch – und hat Spaß dabei.", "rival.rudi.t": "Solider Bastler – kennt seine besten Karten.",
    "rival.platine.t": "Professorin Platine beobachtet jeden deiner Züge.", "rival.max.t": "Zählt jede Karte. Vergisst nichts.",
    "worlds.title": "Neun Retro-Welten", "multi.title": "Gemeinsam spielen",
    "worlds.cards": "32 Karten pro Welt",
    "nav.trailer": "Trailer", "nav.screens": "Screenshots", "nav.features": "Funktionen", "nav.contact": "Kontakt",
    "hero.tagline": "Wähle. Vergleiche. CLASH!",
    "hero.lead": "Das Quartett vom Schulhof als Retro-Pixel-Duell – mit Rivalen, die frech werden, und Arcade-Spielen mitten in der Partie. Kostenlos, offline und ohne Werbung.",
    "hero.soon": "Erscheint am 11. Januar 2027", "hero.watch": "Trailer ansehen", "hero.follow": "Auf Bluesky folgen",
    "trailer.title": "Trailer",
    "shots.title": "Screenshots", "shots.hint": "Screenshot antippen zum Vergrößern.",
    "shots.prev": "Vorheriger Screenshot", "shots.next": "Nächster Screenshot", "lb.close": "Schließen",
    "shots.caps": ["Wähle. Vergleiche. CLASH!", "Neun Retro-Welten – 3 inklusive, 6 weitere in zwei Themen-Paketen (DLC)",
      "Jede Welt hat ihr Extra – hier steckt Padi einen zweiten Controller ein", "Neun Welt-Extras zum Freispielen",
      "Vier Rivalen mit Persönlichkeit", "Retro-Momente – Zauberei, Fee, Kobold, Textabenteuer, Retro-Arcade und mehr",
      "Niedrig gewinnt – mit Bonus", "Eine aus Drei – blättere durch deine drei obersten Karten", "Karten-Dieb mit Zeitzünder",
      "Joker – jeder gewinnt einmal", "Kartentausch – wer die Kategorie wiederholt, riskiert etwas",
      "Tempus Fugit – gegen die Uhr", "Kategoriesperre – eine Kategorie für mehrere Runden sperren",
      "Entdecke jede Karte – mit Holo-Karten und einer Scharte für jeden Sieg", "Jeden Tag ein neues Duell", "Verstehe jede Partie",
      "Das Rivalen-Turnier", "Multiplayer: online über Steam oder im lokalen Netzwerk – eingeladene Freunde spielen kostenlos mit",
      "Kartenrücken zum Freispielen", "Retro-Look – Pixelstufe, Bildschirmfilter „Retro-Monitor“, Farbpaletten und ein Spieltisch mit Stimmung",
      "Retro-Arcade – sechs Minispiele mitten in der Partie, der Gewinner bekommt 100 % Bonus",
      "Marslandung – Schub geben und sanft aufsetzen", "Textabenteuer – Nord oder Süd, sicher oder riskant?",
      "Alien Angriff – die Angreifer rücken näher und werden schneller, du drückst auf Feuer", "Asteroidenhagel – große Brocken zerfallen, schwarze Feuerkugeln lassen sich nicht abschießen"],
    "features.title": "Das erwartet dich",
    "f1.t": "Wähle. Vergleiche. CLASH!", "f1.d": "Tippe deine stärkste Kategorie – der höhere Wert gewinnt beide Karten. Blitze, Schubser und Zeitlupen-Finale machen jeden Vergleich zum Ereignis.",
    "f2.t": "3 Retro-Welten zum Sammeln", "f2.d": "Das Grundspiel ist kostenlos und enthält bereits drei komplette Welten mit je 32 Karten:",
    "f8.t": "Zukunftsmaschinen: 3 weitere Welten", "f8.d": "Optionales Themen-Paket mit drei erfundenen Welten mit je 32 Karten:",
    "f10.t": "Fantasiewesen: 3 weitere Welten", "f10.d": "Optionales Themen-Paket mit drei erfundenen Welten mit je 32 Karten:",
    "free.badge": "Kostenlos spielbar", "free.note": "Kostenlos spielbar – drei optionale DLCs bringen sechs weitere Welten und den Multiplayer.",
    "dlc.tech": "Zukunftsmaschinen DLC", "dlc.creature": "Fantasiewesen DLC", "dlc.multi": "Multiplayer DLC",
    "price.note": "Jedes DLC wird einzeln gekauft – nimm nur, was du möchtest. Multiplayer mit einer Welt aus einem Themen-Paket braucht zusätzlich dieses Paket.",
    "w.retro_home_computer.n": "Home Computer", "w.retro_home_computer.d": "Legendäre Heimcomputer der 70er, 80er und frühen 90er",
    "w.retro_game_consoles.n": "Retro-Spielkonsolen", "w.retro_game_consoles.d": "Großartige Videospielkonsolen der 70er und 80er",
    "w.arcade_classics.n": "Arcade Classics", "w.arcade_classics.d": "Von Pixel-Pionieren bis zu 3D-Giganten – die goldene Ära der Spielhallen",
    "w.retro_futurism.n": "Retro-Futurismus", "w.retro_futurism.d": "Fantasievolle Raumschiffe, wie sich frühere Generationen die Zukunft erträumten",
    "w.retro_superheroes.n": "Superhelden", "w.retro_superheroes.d": "Maskierte Beschützer mit unglaublichen Kräften aus vier Comic-Epochen",
    "w.retro_bmovie_monsters.n": "B-Movie-Monster", "w.retro_bmovie_monsters.d": "Schaurige Kreaturen und Kultklassiker aus der goldenen B-Movie-Ära",
    "w.retro_robots.n": "Retro Roboter", "w.retro_robots.d": "Blechdiener, Pulp-Kolosse und Haushaltswunder – vom Uhrwerk bis zum Mikrochip",
    "w.alien_tech.n": "Alien Technologie", "w.alien_tech.d": "Glühende Kristalle, schwebende Kugeln, Sternkarten aus Bronze – rätselhafte Fundstücke von 1900 bis 1980",
    "w.retro_fantasy.n": "Retro Fantasy", "w.retro_fantasy.d": "Barbaren, Zauberinnen und Drachen – von den Groschenheften der 30er bis zu den Spielepackungen der 80er",
    
    "f3.t": "Vier Rivalen mit Persönlichkeit", "f3.d": "Von der gut gelaunten Kiki bis zu MAX-9000 mit Kartengedächtnis: Jeder Rivale spielt anders – und hat etwas dazu zu sagen.",
    "f4.t": "Überraschungen, so viele du willst", "f4.d": "Retro-Momente wie ein Textabenteuer im alten Terminal und die Retro-Arcade mit sechs Minispielen vom Ping-Pong bis zum Asteroidenhagel tauchen mitten in der Partie auf – der Gewinner bekommt 100 % Bonus. Dazu Sonderregeln wie Niedrig gewinnt, Karten-Dieb mit Zeitzünder oder Joker. Schalte so viel dazu, wie du magst – oder drück auf „Klassisch“ und spiel wie früher.",
    "f5.t": "Tages-Duell, Herausforderungen & Sammelalbum", "f5.d": "Jeden Tag ein neues Duell mit denselben Karten für alle – teile dein Ergebnis als Kästchen-Raster wie bei Wordle. Dazu sechs knifflige Herausforderungen und ein Sammelalbum mit Karten zum Entdecken: Hole bis zu drei Sterne pro Karte, sammle schimmernde Holo-Karten aus kostenlosen Booster-Packs und schalte zehn Kartenrücken frei.",
    "f9.t": "Das Rivalen-Turnier", "f9.d": "Besiege Kiki, Rudi, Platine und Boss MAX-9000 nacheinander mit deinem eigenen Stapel. Nach jedem Sieg tauschst du eine Karte und wählst einen Vorteil – und jeder besiegte Rivale schenkt dir ein Extraleben.",
    "f6.t": "In einer Minute gelernt", "f6.d": "Kein Deckbau, keine lange Einführung: Eine Partie dauert nur ein paar Minuten. Ein kurzes Übungsduell mit Kiki erklärt die Grundlagen; Sonderregeln werden erklärt, sobald sie zum ersten Mal auftauchen.",
    "f7.t": "Multiplayer: Duelliere deine Freunde", "f7.d": "Spiele gegen echte Menschen: online über Steam – Lobby erstellen und einen Freund aus der Freundesliste einladen – oder direkt im lokalen Netzwerk, sogar ohne Steam. Du wählst die Regeln, der Gegner bestätigt die Kartenverteilung. Erhältlich als Multiplayer DLC – den braucht nur, wer einlädt; eingeladene Freunde spielen kostenlos mit.",
    "contact.title": "Bleib in Kontakt", "contact.lead": "Fragen, Feedback oder Presseanfragen? Wir freuen uns auf deine Nachricht.",
    "contact.mail": "E-Mail schreiben", "mode.lan": "Lokales Netzwerk", "contact.bsky": "Bluesky",
    "footer.imprint": "Impressum", "footer.privacy": "Datenschutz", "footer.credits": "Nachweise",
    imprint: `<h2>Impressum</h2>
      <h3>Anbieter</h3>
      <p>Karl Henes<br>Cra 40 #4B-06<br>760043 Cali<br>Kolumbien</p>
      <p>E-Mail: ${MAIL_LINK()}</p>
      <h3>Verantwortlich für den Inhalt</h3>
      <p>Karl Henes, Cra 40 #4B-06, 760043 Cali, Kolumbien</p>`,
    privacy: `<h2>Datenschutz</h2>
      <h3>Verantwortlicher</h3><p>Siehe Impressum. Kontakt: ${MAIL_LINK()}</p>
      <h3>Hosting</h3><p>Diese Webseite wird über GitHub Pages bereitgestellt (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA). Beim Aufruf verarbeitet GitHub technische Zugriffsdaten wie deine IP-Adresse in Server-Logdateien, um die Seite auszuliefern und abzusichern (Art. 6 Abs. 1 lit. f DSGVO). GitHub ist nach dem EU-US Data Privacy Framework zertifiziert. Details: <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">GitHub-Datenschutzerklärung</a>.</p>
      <h3>Keine Cookies, kein Tracking</h3><p>Wir verwenden keine Cookies, keine Analyse-Werkzeuge und keine Inhalte von Drittanbietern. Schrift, Bilder und Videos werden von dieser Seite selbst geladen. Deine Sprachwahl wird nur im lokalen Speicher deines Browsers abgelegt, damit die Seite sie sich merkt.</p>
      <h3>E-Mail</h3><p>Wenn du uns schreibst, verwenden wir deine E-Mail-Adresse und Nachricht ausschließlich zur Beantwortung deiner Anfrage (Art. 6 Abs. 1 lit. b und f DSGVO) und löschen sie, sobald sie nicht mehr benötigt werden.</p>
      <h3>Bluesky</h3><p>Der Bluesky-Link führt zu einer externen Seite; dort gilt deren Datenschutzerklärung. Vor dem Anklicken werden keine Daten an Bluesky übertragen.</p>
      <h3>Das Spiel „Pixel Card Clash“</h3><p>Das Folgende gilt für das Spiel selbst (zum Beispiel auf Steam). Das Spiel speichert Spielfortschritt, Einstellungen, Erfolge und Statistiken auf deinem Gerät. Pixel Card Clash betreibt keine eigenen Server, verwendet keine Tracking-, Analyse- oder Werbedienste von Drittanbietern und wir erstellen keine Nutzerprofile.</p>
      <h3>Steam Cloud</h3><p>Spielst du über Steam und ist Steam Cloud für das Spiel eingeschaltet, gleicht Steam deinen Spielstand (Profil mit Statistik, Erfolgen und Sammelalbum, Regel- und persönliche Einstellungen wie Spielername, Sprache und Textgröße, laufende Turniere und unterbrochene Partien sowie gespeicherte Steam-Profilbilder, auch die Angaben zu Online-Gegnern in deiner Statistik) mit den Servern von Valve ab. Die Daten verarbeitet Valve Corporation (USA) nach seiner eigenen Datenschutzerklärung. Steam Cloud lässt sich in Steam für dieses Spiel oder ganz abschalten; dann bleiben alle Daten nur auf deinem Gerät.</p>
      <h3>Steam-Status und Bestenlisten</h3><p>Über Steam sehen deine Freunde, was du gerade spielst; das kannst du in den Spieleinstellungen mit „Status für Freunde zeigen“ abschalten. Ergebnisse in den Steam-Bestenlisten (Tages-Duell, Duell-Wertung) werden mit deinem Steam-Namen bei Valve gespeichert und sind für andere Spieler sichtbar.</p>
      <h3>Multiplayer über Steam</h3><p>Spielst du online, speichert das Spiel für die Statistik auf deinem Gerät (und mit Steam Cloud auch dort) den Steam-Namen, die Steam-ID und das Steam-Profilbild deines Gegners sowie dein eigenes Steam-Profilbild. Diese Angaben stellt Steam bereit; wir geben sie nicht weiter. „Alle Statistiken löschen“ im Spiel entfernt die gespeicherten Gegner-Angaben und -Bilder.</p>
      <h3>Fehlerberichte</h3><p>„Fehler melden“ im Spiel öffnet eine vorbereitete E-Mail in deinem E-Mail-Programm bzw. kopiert einen Bericht in die Zwischenablage. Er enthält nur technische Angaben (Spielversion, Betriebssystem, Prozessor, Grafikkarte, Bildschirmgröße, Sprache, Anzeige-Einstellungen, freigeschaltete Inhalte, Thema und Runde der letzten Partie) und beim Kopieren die letzten Zeilen des Protokolls, ohne Spielernamen, Steam-Namen und Steam-ID. Gesendet wird nur, wenn du die E-Mail selbst abschickst.</p>
      <h3>Deine Rechte</h3><p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.</p>`,
    credits: `<h2>Nachweise</h2>
      <p>Trailer-Musik: "Blue Ska" Kevin MacLeod (incompetech.com), Licensed under Creative Commons: By Attribution 4.0 – <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">creativecommons.org/licenses/by/4.0</a></p>
      <p>Schrift: „Righteous“ von Astigmatic, SIL Open Font License 1.1 (<a href="assets/fonts/OFL.txt">Lizenz</a>).</p>
      <p>Alle genannten Produkt- und Firmennamen sind Marken ihrer jeweiligen Inhaber; ihre Nennung bedeutet keine Verbindung oder Empfehlung.</p>`,
  },
};

// Rechtstexte auf Chinesisch: englische Fassung mit einem Hinweis davor (keine maschinelle Übersetzung).
const ZH_LEGAL_NOTE = '<p class="legal-note">以下法律文本仅提供英文版（及德文版）。</p>';
for (const key of ["imprint", "privacy", "credits"]) I18N.zh[key] = ZH_LEGAL_NOTE + I18N.en[key];

window.PCC_I18N = I18N;
window.PCC_MAIL = MAIL;
