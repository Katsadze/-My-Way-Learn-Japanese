/* ==========================================================================
   僕の道 My Way — Anime & Manga Collection
   collection.js
   1. SITE_CONFIG   – switches you may change
   2. THEMES        – the six recurring ideas used by the Themes section
   3. collection    – ALL anime and manga entries (edit or add entries here)
   4. App code      – rendering, filters, modal, bookmarks, animations
   ========================================================================== */

// EDIT IMAGES HERE
// Replace only the path inside the quotes on the right of each title ID.
// Local paths start in the folder containing collection.html.
// For a web image, paste the full direct URL inside the same quotes.
// Example: "anime-monster": "https://example.com/monster.webp",
// Keep the ID on the left unchanged. Use "" to show a placeholder.
// Posters look best at 400 x 600 pixels or larger.
const COVER_IMAGES = {
  // ANIME COVERS
  "anime-monster": "images/anime/monster.webp", // Monster
  "anime-bleach": "images/anime/bleach.webp", // Bleach / Thousand-Year Blood War
  "anime-jujutsu-kaisen": "images/anime/jujutsu-kaisen.webp", // Jujutsu Kaisen
  "anime-death-note": "images/anime/death-note.webp", // Death Note
  "anime-attack-on-titan": "images/anime/attack-on-titan.webp", // Attack on Titan
  "anime-naruto-shippuden": "images/anime/naruto-shippuden.webp", // Naruto Shippuden
  "anime-one-piece": "images/anime/one-piece.webp", // One Piece
  "anime-hunter-x-hunter": "images/anime/hunter-x-hunter.webp", // Hunter × Hunter (2011)
  "anime-vinland-saga": "images/anime/vinland-saga.webp", // Vinland Saga
  "anime-solo-leveling": "images/anime/solo-leveling.webp", // Solo Leveling
  "anime-tokyo-ghoul": "images/anime/tokyo-ghoul.webp", // Tokyo Ghoul
  "anime-code-geass": "images/anime/code-geass.webp", // Code Geass: Lelouch of the Rebellion
  "anime-demon-slayer": "images/anime/demon-slayer.webp", // Demon Slayer: Kimetsu no Yaiba
  "anime-psycho-pass": "images/anime/psycho-pass.webp", // Psycho-Pass
  "anime-detective-conan": "images/anime/detective-conan.webp", // Detective Conan
  "anime-classroom-of-the-elite": "images/anime/classroom-of-the-elite.webp", // Classroom of the Elite
  "anime-dragon-ball-z": "images/anime/dragon-ball-z.webp", // Dragon Ball Z
  "anime-akame-ga-kill": "images/anime/akame-ga-kill.webp", // Akame ga Kill!
  "anime-bungo-stray-dogs": "images/anime/bungo-stray-dogs.webp", // Bungo Stray Dogs
  "anime-sakamoto-days": "images/anime/sakamoto-days.webp", // Sakamoto Days
  // MANGA COVERS
  "manga-tokyo-ghoul": "images/manga/tokyo-ghoul.webp", // Tokyo Ghoul / Tokyo Ghoul:re
  "manga-berserk": "images/manga/berserk.webp", // Berserk
  "manga-20th-century-boys": "images/manga/20th-century-boys.webp", // 20th Century Boys
  "manga-monster": "images/manga/monster.webp", // Monster
  "manga-vagabond": "images/manga/vagabond.webp", // Vagabond
  "manga-jujutsu-kaisen": "images/manga/jujutsu-kaisen.webp", // Jujutsu Kaisen
  "manga-bleach": "images/manga/bleach.webp", // Bleach
  "manga-sakamoto-days": "images/manga/sakamoto-days.webp", // Sakamoto Days
  "manga-one-piece": "images/manga/one-piece.webp", // One Piece
  "manga-vinland-saga": "images/manga/vinland-saga.webp", // Vinland Saga
  "manga-death-note": "images/manga/death-note.webp", // Death Note
  "manga-chainsaw-man": "images/manga/chainsaw-man.webp", // Chainsaw Man
  "manga-attack-on-titan": "images/manga/attack-on-titan.webp", // Attack on Titan
  "manga-oyasumi-punpun": "images/manga/oyasumi-punpun.webp", // Oyasumi Punpun
  "manga-pluto": "images/manga/pluto.webp", // Pluto
  "manga-the-climber": "images/manga/the-climber.webp", // The Climber
  "manga-usogui": "images/manga/usogui.webp", // Usogui
  "manga-naruto": "images/manga/naruto.webp", // Naruto
  "manga-hunter-x-hunter": "images/manga/hunter-x-hunter.webp", // Hunter × Hunter
  "manga-moriarty-the-patriot": "images/manga/moriarty-the-patriot.webp", // Moriarty the Patriot
};

// OPTIONAL CHARACTER PORTRAITS
// Inside a title's object, just below its id line, add a property like this:
// favoriteCharacters: [{ name: "Johan Liebert", image: "images/characters/johan-liebert.webp" }],
// Supply your own portrait file or direct image URL. No portraits are included.

const SITE_CONFIG = {
  /* Set to true after you add artwork to the /images folders.
     While false, designed placeholders are shown and no image is requested. */
  useLocalImages: true,
  /* Shows a small "Draft wording" tag next to the personal sections that
     still need your confirmation. Set an entry's reviewStatus to "confirmed"
     to remove the tag for that entry, or set this to false to hide all tags. */
  showDraftNotices: true,
  heroInterval: 7000,
  // HERO SLIDESHOW: replace each src value with a wide image path or URL.
  heroSlides: [
    { src: "one-piece (7).webp", alt: "Atmospheric artwork from my favourite anime and manga" },
    { src: "moriarty-the-patriot.webp", alt: "Atmospheric artwork from my favourite anime and manga" },
    { src: "bleach (2).webp", alt: "Atmospheric artwork from my favourite anime and manga" },
    { src: "berserk.webp", alt: "Atmospheric artwork from my favourite anime and manga" },
    { src: "20th-century-boys.webp", alt: "Atmospheric artwork from my favourite anime and manga" }
  ],
  storageKeys: { saved: "mywayCollectionSaved", view: "mywayCollectionView" }
};

const THEMES = {
  "human-nature": {
    label: "Human Nature", japanese: "人間の本質", icon: "fa-masks-theater",
    text: "Stories that look closely at what people are capable of, for cruelty and for kindness, without flattering either."
  },
  "morality-justice": {
    label: "Morality and Justice", japanese: "正義と倫理", icon: "fa-scale-balanced",
    text: "Works that test who gets to define right and wrong, and what justice costs the person who pursues it."
  },
  "psychological-warfare": {
    label: "Psychological Warfare", japanese: "心理戦", icon: "fa-chess",
    text: "Battles of information, nerve and persuasion, where the sharpest weapon is a well-timed idea."
  },
  "ambition-power": {
    label: "Ambition and Power", japanese: "野心と権力", icon: "fa-crown",
    text: "Characters driven to climb, command or surpass everyone else, and the price that ambition quietly collects."
  },
  "identity-existence": {
    label: "Identity and Existence", japanese: "自己と存在", icon: "fa-fingerprint",
    text: "Questions of who someone is when the world refuses to name them, and what it means to belong."
  },
  "freedom-sacrifice": {
    label: "Freedom and Sacrifice", japanese: "自由と犠牲", icon: "fa-dove",
    text: "The belief that freedom is never free, and the choices people make when protecting others costs them something."
  }
};

/* --------------------------------------------------------------------------
   Collection data. Only fill the fields you need; missing fields are ignored.
   Image files are expected at images/anime/<slug>.webp and
   images/manga/<slug>.webp, where <slug> is the id without "anime-"/"manga-".
   -------------------------------------------------------------------------- */
const collection = [
  /* ---------- ANIME ---------- */
  { 
    id: "anime-monster", coverImage: "https://m.media-amazon.com/images/M/MV5BYzU2MWQ5NGQtYmNlMC00ZjJkLWJmODItZDM5MDM3YmUyMWJkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", title: "Monster", japaneseTitle: "MONSTER モンスター", alternativeTitles: ["Monster (2004)"],
    type: "Anime", year: 2004, genres: ["Thriller", "Mystery", "Psychological", "Drama"], themes: ["morality-justice", "human-nature", "identity-existence"],
    author: "Naoki Urasawa", studio: "Madhouse", episodes: 74, status: "Completed (2004–2005)", favorite: true, rank: 1,
    pitch: "A slow, patient thriller that treats evil as a question instead of a spectacle.",
    shortDescription: "A gifted surgeon saves the wrong patient and spends years chasing the consequences across Europe in one of anime’s most restrained and unsettling thrillers.",
    synopsis: "In 1980s West Germany, Dr. Kenzo Tenma is a brilliant young neurosurgeon who chooses to operate on a critically wounded boy instead of a prominent figure. Years later, patients connected to that decision begin to die, and Tenma becomes convinced that the child he saved has grown into something terrifying. His search for the truth takes him through hospitals, orphanages and ordinary European towns.",
    personalOpinion: "What draws me to Monster is how calm it is. It never raises its voice, yet it keeps asking whether a single act of mercy can be wrong, and whether evil is born or built. I like stories that trust the viewer to sit with a moral question, and this one does it from the first episode to the last.",
    storyAnalysis: "The story is a long, patient chase structured as a series of encounters. Each episode introduces a new person whose life has been touched by the central mystery, so the world feels wide and lived in. Pacing is deliberate rather than fast, which lets suspense grow from atmosphere and dialogue instead of action.",
    characterAnalysis: "Tenma is a rare protagonist whose defining trait is conscience rather than power. Around him, the supporting cast is written with unusual care: even minor figures have clear motives and histories. Inspector Lunge, in particular, is a study in obsession and professional pride.",
    philosophy: "The series keeps returning to one uncomfortable idea: that the value of a life is not something anyone should be allowed to rank. It examines responsibility, the way institutions shape people, and whether a person can be held to account for what they might become.",
    visualAnalysis: "Madhouse keeps the visual language muted and realistic, favouring quiet interiors, European architecture and careful framing over flashy effects. The restraint is the point, because it makes the rare moments of menace feel far colder.",
    verdict: "A masterclass in slow-burn suspense and the anime I would recommend first to anyone who wants a thriller with real moral weight."
  },
  {
    id: "anime-bleach", coverImage: "https://m.media-amazon.com/images/M/MV5BMjgyM2QzMjAtOGZjOS00OGFkLTkxZGYtMDJjZGM5MzIzYmM3XkEyXkFqcGc@._V1_.jpg", title: "Bleach / Thousand-Year Blood War", japaneseTitle: "BLEACH ブリーチ / 千年血戦篇", alternativeTitles: ["Bleach", "Bleach: Thousand-Year Blood War", "TYBW"],
    type: "Anime", year: 2004, genres: ["Action", "Supernatural", "Adventure"], themes: ["freedom-sacrifice", "identity-existence", "ambition-power"],
    author: "Tite Kubo", studio: "Pierrot", episodes: "366 + 50", status: "Completed (2004–2012, 2022–2026)", favorite: true, rank: 2,
    pitch: "Style, heartbreak and a final war that finally got the adaptation it deserved.",
    shortDescription: "A teenager who can see ghosts becomes a Soul Reaper, and nearly two decades later the anime returns to finish the story with the Thousand-Year Blood War.",
    synopsis: "Ichigo Kurosaki, a high school student who can see spirits, is thrust into the role of a Substitute Soul Reaper after a chance meeting with Rukia Kuchiki. He begins protecting the living from Hollows and soon becomes entangled in the politics of the Soul Society. Years later, the Thousand-Year Blood War arc brings an old enemy back and puts every Soul Reaper at risk.",
    personalOpinion: "Bleach has a sense of style that very few series match, from its character introductions to the way a single panel of silence can feel like a statement. The return of the anime with Thousand-Year Blood War feels like a promise finally kept, and I admire how it treats its large cast with such affection.",
    storyAnalysis: "The original run builds slowly through a rescue mission and a large conflict inside the Soul Society, then settles into episodic and filler stretches. Thousand-Year Blood War is far tighter: a single, escalating war told over four parts, with the pacing of an event rather than a weekly series.",
    characterAnalysis: "Ichigo grows from a reluctant fighter into someone whose strength is tied to what he refuses to abandon. The supporting cast of captains and lieutenants is the real heart, with each one carrying a distinct philosophy of power, loyalty and duty.",
    philosophy: "Bleach is about the weight of protecting others and what a person is willing to give up to do so. It also asks what happens when identity is split between worlds, since Ichigo never fully belongs to only one of them.",
    visualAnalysis: "The adaptation of Thousand-Year Blood War is remarkable for its bold use of black, white and red, its sharp compositions and its confident, stylised action. Pierrot Films turned the manga’s graphic design sense into moving images.",
    verdict: "A stylish, emotional and beautifully animated story that rewards patience, especially in its final war."
  },
  {
    id: "anime-jujutsu-kaisen", coverImage: "https://m.media-amazon.com/images/M/MV5BMjBlNTExMDAtMWZjZi00MDc5LWFkMjgtZDU0ZWQ5ODk3YWY5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", title: "Jujutsu Kaisen", japaneseTitle: "呪術廻戦", alternativeTitles: ["JJK", "Sorcery Fight"],
    type: "Anime", year: 2020, genres: ["Dark Fantasy", "Action", "Supernatural"], themes: ["freedom-sacrifice", "human-nature"],
    author: "Gege Akutami", studio: "MAPPA", episodes: 59, status: "Season 4 in production", favorite: true, rank: 3,
    pitch: "Brutal, inventive fights built on a grim idea of what a good death looks like.",
    shortDescription: "A teenager swallows a cursed object to save his friends and joins a school of sorcerers, where curses born from human fear are hunted by those who barely survive them.",
    synopsis: "Yuji Itadori is an athletic high schooler who swallows a cursed finger to protect his classmates and becomes the vessel of a powerful curse. Instead of being executed, he is enrolled at Tokyo Jujutsu High, where he trains alongside Megumi Fushiguro and Nobara Kugisaki under the eccentric Satoru Gojo. The series follows their missions against curses, which are born from human negative emotion.",
    personalOpinion: "I like how Jujutsu Kaisen mixes inventive supernatural rules with a world that feels cruel without being cynical. Fights are about ideas as much as power, and the show is willing to make victories cost something. That honesty keeps it from feeling like a standard shonen.",
    storyAnalysis: "The narrative moves quickly and is organised into clear arcs, each raising the stakes. It uses short stretches of school life to make the later violence land harder, and it is not afraid to remove characters the audience has grown attached to.",
    characterAnalysis: "Yuji’s defining quality is a stubborn belief that every life deserves a proper death, which is tested constantly. The supporting cast, from the guarded Megumi to the unpredictable Gojo, adds contrast in temperament and philosophy.",
    philosophy: "The series reflects on how fear creates monsters, and on whether people can be both responsible for and victims of their own darkness. It also asks what it means to choose a cause when every option has a price.",
    visualAnalysis: "MAPPA’s animation is fluid and inventive, with heavy use of camera movement, impact frames and expressive effects. The darker colour palette and the design of the curses give the show a distinct identity.",
    verdict: "Kinetic, dark and intelligently structured, it stands among the strongest action anime of recent years."
  },
  {
    id: "anime-death-note", coverImage: "https://m.media-amazon.com/images/M/MV5BYTgyZDhmMTEtZDFhNi00MTc4LTg3NjUtYWJlNGE5Mzk2NzMxXkEyXkFqcGc@._V1_.jpg", title: "Death Note", japaneseTitle: "DEATH NOTE デスノート", alternativeTitles: [],
    type: "Anime", year: 2006, genres: ["Psychological", "Thriller", "Supernatural", "Mystery"], themes: ["morality-justice", "psychological-warfare", "ambition-power"],
    author: "Tsugumi Ohba, Takeshi Obata", studio: "Madhouse", episodes: 37, status: "Completed (2006–2007)", favorite: true, rank: 4,
    pitch: "A duel of minds where every move is a calculation and every victory feels uneasy.",
    shortDescription: "A brilliant student finds a notebook that kills anyone whose name is written in it, and a reclusive detective begins a battle of wits to stop him.",
    synopsis: "Light Yagami, a top student bored by the world, finds a notebook dropped by a Shinigami named Ryuk. Anyone whose name is written in it dies, and Light decides to use it to remake the world by eliminating criminals. As the deaths multiply, an enigmatic detective known only as L starts to close in on him.",
    personalOpinion: "Death Note appeals to the part of me that enjoys a clever plan. It turns a simple supernatural rule into a chess match, and it is fascinating to watch two intellects try to outthink each other. I also appreciate that the show never fully lets the viewer settle on whose side they are on.",
    storyAnalysis: "The series is structured around escalation. Each move by Light or L forces a counter-move, and the rules of the notebook are used with care so that the tension comes from logic, not luck. Its strongest stretch is the opening confrontation, where information is the real weapon.",
    characterAnalysis: "Light is a convincing study in how self-righteousness can corrupt, while L’s eccentric habits hide a formidable mind. Ryuk is an amused observer who gives the show its darkly comic tone.",
    philosophy: "The show asks who has the right to define justice, and what happens to a person given absolute power with no accountability. It never provides a comfortable answer, which keeps it unsettling.",
    visualAnalysis: "Madhouse uses stark contrast, deep shadows and tight close-ups to turn dialogue scenes into confrontations. The choral, gothic soundtrack adds to the sense that something ominous is always present.",
    verdict: "A defining psychological thriller, tense, stylish and endlessly debatable."
  },
  {
    id: "anime-attack-on-titan", coverImage: "https://m.media-amazon.com/images/M/MV5BZjliODY5MzQtMmViZC00MTZmLWFhMWMtMjMwM2I3OGY1MTRiXkEyXkFqcGc@._V1_.jpg", title: "Attack on Titan", japaneseTitle: "進撃の巨人", alternativeTitles: ["Shingeki no Kyojin", "AoT", "SNK"],
    type: "Anime", year: 2013, genres: ["Dark Fantasy", "Action", "Drama", "Mystery"], themes: ["freedom-sacrifice", "morality-justice", "human-nature"],
    author: "Hajime Isayama", studio: "Wit Studio, MAPPA", status: "Completed (2013–2023)", favorite: true, rank: 5,
    pitch: "A story that keeps changing its own questions and never lets the audience feel safe.",
    shortDescription: "Humanity lives behind enormous walls to survive giant man-eating Titans, until a breach forces a young survivor into a war that reshapes his understanding of the world.",
    synopsis: "Humanity has survived for a century behind three concentric walls, protected from giant humanoid creatures called Titans. When the outermost wall is breached, young Eren Yeager loses his home and vows to destroy the Titans. He joins the military alongside Mikasa Ackerman and Armin Arlert, and slowly discovers that the world beyond the walls is far more complicated than he was taught.",
    personalOpinion: "Attack on Titan is the kind of story that keeps rewarding attention. It starts as a survival thriller and gradually becomes a story about history, perspective and the cycle of violence. I admire how boldly it recontextualises what came before without cheating the viewer.",
    storyAnalysis: "Narratively ambitious, the series seeds mysteries early and pays them off across many seasons. Its tone shifts from claustrophobic horror to political drama and war, and the pacing is driven by revelations that force characters to reconsider their choices.",
    characterAnalysis: "Eren, Mikasa and Armin begin as a familiar trio but diverge in ways that test their bond. Levi stands out as a disciplined soldier carrying private grief, and many supporting characters are given surprising depth.",
    philosophy: "Freedom is the series’ central obsession, and it examines what people are willing to do in its name. It also explores prejudice, propaganda and inherited hatred, and refuses to pretend any side is purely right.",
    visualAnalysis: "The early seasons by Wit Studio emphasise scale and dread, with dynamic three-dimensional manoeuvre sequences. MAPPA’s final seasons bring a more cinematic, heavy and sombre look, matching the story’s change in tone.",
    verdict: "Ambitious, dark and thought-provoking, a modern landmark that earns its reputation."
  },
  {
    id: "anime-naruto-shippuden", coverImage: "https://m.media-amazon.com/images/M/MV5BNTk3MDA1ZjAtNTRhYS00YzNiLTgwOGEtYWRmYTQ3NjA0NTAwXkEyXkFqcGc@._V1_.jpg", title: "Naruto Shippuden", japaneseTitle: "NARUTO -ナルト- 疾風伝", alternativeTitles: ["Naruto: Shippuden", "Shippuden"],
    type: "Anime", year: 2007, genres: ["Action", "Adventure", "Martial Arts", "Fantasy"], themes: ["identity-existence", "morality-justice", "freedom-sacrifice"],
    author: "Masashi Kishimoto", studio: "Pierrot", episodes: 500, status: "Completed (2007–2017)", favorite: false, rank: 6,
    shortDescription: "A grown-up Naruto returns to his village and faces the organisation hunting those who carry the tailed beasts, in a story about breaking cycles of hatred.",
    synopsis: "After more than two years of training away from Konoha, Naruto Uzumaki returns stronger and determined to bring back his friend Sasuke Uchiha. At the same time, a mysterious organisation known as the Akatsuki begins hunting the tailed beasts, the powerful creatures sealed inside certain ninja, putting Naruto and his friends in danger.",
    personalOpinion: "What I value most about Naruto Shippuden is its emotional core. Beneath the battles it is a story about loneliness, being seen, and the choice to answer pain with understanding. Some arcs are uneven, but the best of them are genuinely moving.",
    storyAnalysis: "The long run allows many threads to develop, from personal rivalries to a world-spanning conflict. The pacing varies because of its length and some anime-original stretches, but the main storyline builds to a large, satisfying confrontation.",
    characterAnalysis: "Naruto’s optimism is tested by loss, while Sasuke’s path is a dark mirror. Characters such as Kakashi, Itachi and Jiraiya bring a mature perspective on duty and regret, which gives the show much of its weight.",
    philosophy: "The central question is how to end a cycle of revenge. The series explores how pain is inherited, and argues, sometimes imperfectly, that empathy is a form of strength.",
    visualAnalysis: "Pierrot’s animation varies by episode, but key fights are choreographed with real flair. The score and the soundtrack in particular give emotional moments an unmistakable identity.",
    verdict: "Uneven at times, but its heart and its major arcs make it an essential long-form shonen."
  },
  {
    id: "anime-one-piece", coverImage: "https://m.media-amazon.com/images/M/MV5BMTNjNGU4NTUtYmVjMy00YjRiLTkxMWUtNzZkMDNiYjZhNmViXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", title: "One Piece", japaneseTitle: "ONE PIECE ワンピース", alternativeTitles: ["Wan Pīsu"],
    type: "Anime", year: 1999, genres: ["Adventure", "Fantasy", "Action", "Comedy"], themes: ["freedom-sacrifice", "ambition-power", "morality-justice"],
    author: "Eiichiro Oda", studio: "Toei Animation", status: "Ongoing", favorite: false, rank: 7,
    shortDescription: "Monkey D. Luffy sets out to find the legendary treasure One Piece and become King of the Pirates, gathering a loyal crew across a world of seas and secrets.",
    synopsis: "Monkey D. Luffy ate a Devil Fruit that made his body rubber, and he dreams of becoming King of the Pirates. He assembles a crew known as the Straw Hats and sails the Grand Line in search of the legendary treasure called One Piece, meeting allies, rivals and powerful organisations along the way.",
    personalOpinion: "One Piece stands out for its generosity. It is a story about dreams, found family and the joy of discovery, and it is bold enough to be silly and moving within the same episode. The sheer scale of its world makes every new island feel like an event.",
    storyAnalysis: "The anime follows the manga through long arcs, each introducing a new setting with its own tone and stakes. Its weekly pacing is slower than the source, but the series builds a vast web of mysteries and consequences that pays off over many years.",
    characterAnalysis: "Luffy leads through trust, not strategy, and each Straw Hat carries a dream of their own. The world’s villains are equally vivid, and the show is generous about letting secondary characters have defining moments.",
    philosophy: "Freedom, loyalty and inherited will run through the series. It also looks critically at authority and at the systems that decide who deserves to dream, without losing its sense of fun.",
    visualAnalysis: "Toei’s recent work, especially in the biggest battles, has become remarkably expressive and colourful. Distinctive character designs and creative environments give each arc a strong visual identity.",
    verdict: "An enormous, warm-hearted adventure whose ambition keeps growing."
  },
  {
    id: "anime-hunter-x-hunter", coverImage: "https://m.media-amazon.com/images/M/MV5BYzYxOTlkYzctNGY2MC00MjNjLWIxOWMtY2QwYjcxZWIwMmEwXkEyXkFqcGc@._V1_.jpg", title: "Hunter × Hunter (2011)", japaneseTitle: "HUNTER×HUNTER ハンターハンター", alternativeTitles: ["Hunter x Hunter", "HxH"],
    type: "Anime", year: 2011, genres: ["Adventure", "Fantasy", "Action"], themes: ["psychological-warfare", "ambition-power", "morality-justice"],
    author: "Yoshihiro Togashi", studio: "Madhouse", episodes: 148, status: "Completed (2011–2014)", favorite: false, rank: 8,
    shortDescription: "Twelve-year-old Gon sets out to become a Hunter and find the father who left him, in a series that grows from a lively adventure into a sharp study of power.",
    synopsis: "Gon Freecss discovers that his father, Ging, is a legendary Hunter, and he sets out to become one himself in order to find him. During the gruelling Hunter Exam he befriends Killua Zoldyck, Kurapika and Leorio Paradinight. Their journey leads through new tests, a virtual-reality game, and a conflict with a swarm of dangerous creatures.",
    personalOpinion: "What I love about Hunter × Hunter is the intelligence of its fights. Power is governed by clear rules and clever strategy, so a battle is as much a puzzle as a spectacle. The tone shifts boldly between playful and unnerving, and it handles that range with confidence.",
    storyAnalysis: "Each arc has a different structure, from a survival exam to a gambling-style tournament to a large-scale conflict. This variety keeps the storytelling fresh, and the foundation of Nen, the series’ power system, rewards close attention.",
    characterAnalysis: "Gon’s single-minded determination has a darker side that the series is willing to explore. Killua’s struggle to define himself against his family and Kurapika’s driving grief give the cast emotional weight.",
    philosophy: "The show explores obsession, the cost of pursuing a goal at all costs, and the thin line between justice and revenge. It also questions what it means to be human when confronted with creatures who think differently.",
    visualAnalysis: "Madhouse’s adaptation is clean and expressive, with strong character designs and energetic fights. Its willingness to use stillness and unusual framing in key moments gives it a distinct cinematic feel.",
    verdict: "A brilliantly constructed adventure that grows steadily darker and smarter."
  },
  {
    id: "anime-vinland-saga", coverImage: "https://m.media-amazon.com/images/M/MV5BNDA3MGNmZTEtMzFiMy00ZmViLThhNmQtMjQ4ZDc5MDEyN2U1XkEyXkFqcGc@._V1_.jpg", title: "Vinland Saga", japaneseTitle: "ヴィンランド・サガ", alternativeTitles: [],
    type: "Anime", year: 2019, genres: ["Historical", "Action", "Drama", "Adventure"], themes: ["human-nature", "freedom-sacrifice", "morality-justice"],
    author: "Makoto Yukimura", studio: "Wit Studio, MAPPA", episodes: 48, status: "Two seasons aired (2019, 2023)", favorite: false, rank: 9,
    shortDescription: "A young Viking driven by revenge grows into a very different person in a historical epic that questions what it truly means to be a warrior.",
    synopsis: "In early eleventh-century Europe, young Thorfinn grows up in Iceland and joins the mercenary band of Askeladd, the man who killed his father. He fights to earn the right to duel him, and the first season follows his violent youth. The second season turns toward a quieter story of a man seeking a life beyond bloodshed.",
    personalOpinion: "Vinland Saga is one of the few stories I know that deliberately changes what it wants to be. It begins as a Viking revenge story and becomes a profound reflection on violence and what a meaningful life looks like. That ambition is rare, and it is carried out with great emotional honesty.",
    storyAnalysis: "The two seasons are almost different shows, which is the intention. The first is a brutal period drama of war and politics. The second slows down and deals with the aftermath, using quiet and patient storytelling to examine the consequences of a violent life.",
    characterAnalysis: "Thorfinn’s transformation is one of the most compelling in recent anime. Askeladd is a charismatic, morally complex figure, and the supporting cast, including Canute and Thors, add very different ideas of strength.",
    philosophy: "The series asks whether a person can truly be free while living by the sword, and what real courage looks like. It treats violence as a trap, and argues that building something is harder than destroying it.",
    visualAnalysis: "The first season has a gritty, kinetic look, and the second, by MAPPA, adopts a softer, more pastoral palette. Both support the emotional register of the story, and the music is understated and effective.",
    verdict: "Thoughtful, moving and unexpectedly profound, a standout of historical anime."
  },
  {
    id: "anime-solo-leveling", coverImage: "https://m.media-amazon.com/images/M/MV5BOWM2NzcxZjEtYjFjNC00NzQwLTg4MzQtMDZjYzcwMTdmYmY4XkEyXkFqcGc@._V1_.jpg", title: "Solo Leveling", japaneseTitle: "俺だけレベルアップな件", alternativeTitles: ["Ore dake Level Up na Ken", "Only I Level Up"],
    type: "Anime", year: 2024, genres: ["Action", "Fantasy", "Adventure"], themes: ["ambition-power", "identity-existence"],
    author: "Chugong, Dubu (Redice Studio)", studio: "A-1 Pictures", status: "Two seasons aired (2024–2025)", favorite: false, rank: 10,
    shortDescription: "The weakest hunter in the world gains the ability to level up alone and rises through increasingly dangerous dungeons in a stylish power-fantasy adaptation.",
    synopsis: "In a world where portals to dungeons have given certain people the power to fight monsters, Sung Jinwoo is the weakest of all hunters. After a near-fatal dungeon incident he gains a mysterious system that lets him level up in ways no one else can. He begins a solitary climb toward strength while hiding what has happened to him.",
    personalOpinion: "Solo Leveling appeals to the straightforward pleasure of watching someone grow stronger through effort. It is a pure power fantasy, and the best episodes capture the thrill of each new threshold with a strong sense of momentum and confidence.",
    storyAnalysis: "The structure is clear and propulsive, driven by dungeon challenges that raise the stakes. It does not dwell on subtlety, but it knows what it wants to deliver and keeps the pace brisk.",
    characterAnalysis: "Jinwoo begins as an exhausted, determined provider for his family and becomes increasingly isolated by his strength. The series is most interesting when it considers what that isolation costs.",
    philosophy: "Beneath the spectacle the story reflects on effort, worth and the loneliness of surpassing everyone else. It treats power as both a reward and a burden.",
    visualAnalysis: "A-1 Pictures delivers polished, high-contrast action with striking effects and a dramatic orchestral score. The shadow-based abilities are rendered with real flair.",
    verdict: "A slick and satisfying power fantasy with excellent production values."
  },
  {
    id: "anime-tokyo-ghoul",coverImage: "https://m.media-amazon.com/images/M/MV5BNmJkZjUyYjItNjM1MC00YTU1LTgwNjMtMDA4YjdlYzc4MWQzXkEyXkFqcGc@._V1_.jpg", title: "Tokyo Ghoul", japaneseTitle: "東京喰種トーキョーグール", alternativeTitles: ["Tokyo Ghoul √A", "Tokyo Ghoul:re"],
    type: "Anime", year: 2014, genres: ["Dark Fantasy", "Horror", "Psychological", "Action"], themes: ["identity-existence", "human-nature"],
    author: "Sui Ishida", studio: "Pierrot", episodes: 48, status: "Completed (2014–2018)", favorite: false, rank: 11,
    shortDescription: "A shy student is turned into a half-ghoul after a fateful encounter and must navigate two worlds that both fear him.",
    synopsis: "Ken Kaneki is a quiet university student whose life changes when a date ends in an attack by a ghoul, a creature that feeds on human flesh. After a life-saving transplant, he becomes a hybrid who belongs to neither world. He is taken in by a cafe of ghouls, where he learns how they live in secret.",
    personalOpinion: "I find Tokyo Ghoul compelling for its sorrow. It is a story about a person who is forced to redefine himself, and its best moments are about empathy for people who are treated as monsters. The first season captures that mood especially well.",
    storyAnalysis: "The anime compresses a very dense manga, so the later seasons move quickly and omit a lot. The opening season is the most coherent, building atmosphere and a clear emotional arc before the pace accelerates.",
    characterAnalysis: "Kaneki’s transformation is the centre of the series, and Touka Kirishima provides a grounded counterpoint. The ghoul characters are written with sympathy, which complicates every conflict.",
    philosophy: "The series explores identity, prejudice and what it means to survive at the expense of others. It also considers whether empathy is possible between groups that are built to oppose each other.",
    visualAnalysis: "The art direction is moody and desaturated, with elegant character designs and a haunting soundtrack. Its darker tone sets it apart from conventional action anime.",
    verdict: "Atmospheric and tragic, with a strong first season and a lasting emotional impression."
  },
  {
    id: "anime-code-geass", coverImage: "https://m.media-amazon.com/images/M/MV5BNTk4MWYwNmUtODFjNC00NWJhLWExNGYtMGU4YmRlNzEwOTY1XkEyXkFqcGc@._V1_.jpg", title: "Code Geass: Lelouch of the Rebellion", japaneseTitle: "コードギアス 反逆のルルーシュ", alternativeTitles: ["Code Geass", "Hangyaku no Lelouch"],
    type: "Anime", year: 2006, genres: ["Mecha", "Sci-Fi", "Drama", "Thriller"], themes: ["ambition-power", "morality-justice", "psychological-warfare"],
    author: "Gorō Taniguchi, Ichirō Ōkouchi (Sunrise)", studio: "Sunrise", episodes: 50, status: "Completed (2006–2008)", favorite: false, rank: 12,
    shortDescription: "An exiled prince gains the power to command anyone and launches a masked rebellion against a vast empire, using strategy as his greatest weapon.",
    synopsis: "In an alternate world where the Holy Empire of Britannia has conquered Japan, Lelouch vi Britannia is an exiled prince living in hiding. After a mysterious encounter with a girl named C.C., he gains the Geass, a power that lets him command anyone to obey. He uses it to lead a rebellion under the guise of the masked figure Zero.",
    personalOpinion: "Code Geass is dramatic in the best sense. It has strategic battles, theatrical speeches and reversals that feel earned, and it never shies away from the moral cost of Lelouch’s plans. I enjoy how it treats scheming as a form of storytelling.",
    storyAnalysis: "The plot is driven by escalating schemes, with each episode ending on a twist or a new problem. Sometimes the plot leans into melodrama, but the strong structure and clear sense of direction carry it.",
    characterAnalysis: "Lelouch is a charismatic, flawed strategist whose ideals and methods are always in conflict. Suzaku Kururugi, his friend and rival, represents the opposite approach to change, and their relationship anchors the story.",
    philosophy: "The series questions whether a just cause justifies unjust means and who has the right to decide the future. It also explores the responsibility of leaders and the burden of living with their choices.",
    visualAnalysis: "Character designs by CLAMP give the series a distinctive elegant look, balanced by tactical mecha action. The theatrical staging and dramatic musical score heighten its operatic tone.",
    verdict: "A gripping, theatrical strategy drama that remains endlessly rewatchable."
  },
  {
    id: "anime-demon-slayer", coverImage: "https://m.media-amazon.com/images/M/MV5BMWU1OGEwNmQtNGM3MS00YTYyLThmYmMtN2FjYzQzNzNmNTE0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", title: "Demon Slayer: Kimetsu no Yaiba", japaneseTitle: "鬼滅の刃", alternativeTitles: ["Kimetsu no Yaiba"],
    type: "Anime", year: 2019, genres: ["Action", "Dark Fantasy", "Historical"], themes: ["human-nature", "freedom-sacrifice"],
    author: "Koyoharu Gotouge", studio: "Ufotable", status: "Ongoing (Infinity Castle film trilogy)", favorite: false, rank: 13,
    shortDescription: "After his family is killed and his sister is turned into a demon, Tanjiro joins the Demon Slayer Corps to find a cure and fight the monsters who destroyed his home.",
    synopsis: "In Taishō-era Japan, Tanjiro Kamado returns home to find his family slaughtered by a demon, with only his sister Nezuko surviving, transformed into a demon herself. He trains to become a Demon Slayer to find a way to restore her humanity, encountering allies and powerful demons along the way.",
    personalOpinion: "Demon Slayer is a story that wears its heart on its sleeve. I appreciate how it treats compassion as a source of strength, and how even its villains are given tragic pasts. The emotional clarity makes its battles feel personal.",
    storyAnalysis: "The structure is straightforward and effective: a series of arcs, each with a distinct set of antagonists and a strong emotional centre. The pacing is clean, and the stories are told with clarity and confidence.",
    characterAnalysis: "Tanjiro is defined by empathy rather than aggression, which sets him apart. Nezuko communicates entirely without words, and the Hashira introduce a wide variety of personalities and fighting styles.",
    philosophy: "The series is about grief, family and the choice to remain kind in a cruel world. It also treats its demons as people who lost their humanity, which gives its conflicts a tragic undertone.",
    visualAnalysis: "Ufotable’s animation is exceptional, combining hand-drawn effects with digital compositing to create fluid, richly coloured sword fights. The breathing techniques are visualised with stunning imagination.",
    verdict: "Visually breathtaking and emotionally direct, a showcase of what modern animation can do."
  },
  {
    id: "anime-psycho-pass", coverImage: "https://m.media-amazon.com/images/M/MV5BNjQ1OTNkZGYtODVlMC00NWI0LWJiYjItMzM4M2U4NjY0ZTYwXkEyXkFqcGc@._V1_.jpg", title: "Psycho-Pass", japaneseTitle: "PSYCHO-PASS サイコパス", alternativeTitles: ["Psychopath"],
    type: "Anime", year: 2012, genres: ["Sci-Fi", "Crime", "Thriller", "Psychological"], themes: ["morality-justice", "psychological-warfare", "identity-existence"],
    author: "Production I.G (original story by Gen Urobuchi)", studio: "Production I.G", episodes: 22, status: "First season completed (2012–2013)", favorite: false, rank: 14,
    shortDescription: "In a future where a system measures every citizen’s mental state, a rookie inspector confronts a criminal the system cannot recognise.",
    synopsis: "In a near-future Japan, the Sibyl System measures citizens’ mental states and the likelihood that they will commit crimes. Akane Tsunemori is a new Inspector working with Enforcers, latent criminals who track others of their kind. Their pursuit of a mysterious figure, Shogo Makishima, challenges the foundations of the system itself.",
    personalOpinion: "Psycho-Pass interests me because it turns a thriller premise into a real debate. It asks whether a perfectly efficient society is a just one, and it keeps the question present in every case. The conversations between Akane and Makishima are the highlights for me.",
    storyAnalysis: "The first season is tightly constructed, moving from episodic cases to a larger conspiracy. Its pacing is efficient, and the ideas are presented through conflict rather than exposition.",
    characterAnalysis: "Akane begins as an idealist and gains resilience without losing her principles. Kogami’s hardened pursuit and Makishima’s philosophical menace are strongly drawn, and their dynamic forms the core of the series.",
    philosophy: "The series examines free will, the quantification of human beings and whether the elimination of risk is worth the loss of autonomy. It uses literature and philosophy as a backbone for its dystopian setting.",
    visualAnalysis: "Production I.G gives the series a cool, cyberpunk-inflected aesthetic with clean line work and clinical colours. The urban environments and holographic interfaces support its sense of surveillance.",
    verdict: "A sharp, cerebral dystopian thriller with ideas that remain relevant."
  },
  {
    id: "anime-detective-conan", coverImage: "https://m.media-amazon.com/images/M/MV5BNGNjMjVmODYtMGMzZi00MWUyLTk1ZDQtYzI2ZTk2MmYzYTZiXkEyXkFqcGc@._V1_.jpg", title: "Detective Conan", japaneseTitle: "名探偵コナン", alternativeTitles: ["Case Closed", "Meitantei Conan"],
    type: "Anime", year: 1996, genres: ["Mystery", "Crime", "Comedy"], themes: ["morality-justice", "identity-existence"],
    author: "Gosho Aoyama", studio: "TMS Entertainment", status: "Ongoing", favorite: false, rank: 15,
    shortDescription: "A teenage detective is shrunk into a child’s body and solves cases from the shadows while searching for the organisation responsible.",
    synopsis: "Shinichi Kudo is a brilliant high school detective who is poisoned by members of a mysterious organisation and shrinks into the body of a child. He takes the name Conan Edogawa and stays with Ran Mouri and her father, a detective, quietly solving cases while looking for a way to return to normal.",
    personalOpinion: "I enjoy Detective Conan as a series of well-built puzzles. Each case is a small mystery with fair clues, and the long-running story of the organisation gives it a satisfying backbone. It is a comfortable show that still respects the viewer’s intelligence.",
    storyAnalysis: "The anime combines standalone cases with a slow-moving overarching plot. Episodes follow a reliable structure of crime, investigation and deduction, and that predictability is part of its charm.",
    characterAnalysis: "Conan balances a sharp adult mind with a child’s circumstances, which creates both humour and tension. Ran and the recurring cast give the series warmth, and its rivals are memorable.",
    philosophy: "The show is committed to the idea that truth matters and that justice means understanding motives, not just punishing crimes. It also reflects on the cost of living behind a false identity.",
    visualAnalysis: "The visual style is clean and recognisable, with expressive character acting and clear staging for each reveal. The long run has gradually modernised its animation.",
    verdict: "A durable, intelligent detective series that has earned its decades-long run."
  },
  {
    id: "anime-classroom-of-the-elite", coverImage: "https://m.media-amazon.com/images/M/MV5BMDg3MGVhNWUtYTQ2NS00ZDdiLTg5MTMtZmM5MjUzN2IxN2I4XkEyXkFqcGc@._V1_.jpg", title: "Classroom of the Elite", japaneseTitle: "ようこそ実力至上主義の教室へ", alternativeTitles: ["Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e", "COTE"],
    type: "Anime", year: 2017, genres: ["Psychological", "Drama", "Thriller"], themes: ["psychological-warfare", "ambition-power", "human-nature"],
    author: "Shōgo Kinugasa", studio: "Lerche", status: "Four seasons aired (2017–2026)", favorite: false, rank: 16,
    shortDescription: "At a school that ranks students by merit, a seemingly average boy quietly manipulates events from behind the scenes.",
    synopsis: "Tokyo Metropolitan Advanced Nurturing High School promises its students a bright future, but ranks them in classes based on ability. Kiyotaka Ayanokōji is placed in Class D, a class of supposed failures, where he and his classmates compete through special exams that test strategy as much as academics.",
    personalOpinion: "I enjoy Classroom of the Elite for its game-like tension. Each special exam is a social puzzle with rules to exploit, and the series is at its best when it lets calculation and psychology decide the outcome instead of physical conflict.",
    storyAnalysis: "The story advances through a sequence of exams, each demanding different forms of cooperation and deception. Its pacing is steady, and its mysteries about the protagonist’s past are revealed gradually.",
    characterAnalysis: "Ayanokōji’s detachment and hidden ability drive the series, while Suzune Horikita and other classmates are shaped by the pressure around them. The cast is intentionally manipulated, which makes each choice more revealing.",
    philosophy: "The series asks what merit means, and whether a system that rewards results can be fair. It also explores trust, manipulation and the loneliness of a person who calculates every relationship.",
    visualAnalysis: "Lerche’s presentation is clean, with a restrained palette and a focus on expressions and dialogue. It uses visual tension to support its psychological scenes.",
    verdict: "A cool, calculating psychological drama for viewers who enjoy strategy."
  },
  {
    id: "anime-dragon-ball-z", coverImage: "https://m.media-amazon.com/images/M/MV5BN2VlNTdlMzQtYzE5OC00YmYwLTgyZTItYjEzMWY0ZDNjMTJhXkEyXkFqcGc@._V1_.jpg", title: "Dragon Ball Z", japaneseTitle: "ドラゴンボールZ", alternativeTitles: ["DBZ"],
    type: "Anime", year: 1989, genres: ["Action", "Adventure", "Martial Arts"], themes: ["freedom-sacrifice", "ambition-power"],
    author: "Akira Toriyama", studio: "Toei Animation", episodes: 291, status: "Completed (1989–1996)", favorite: false, rank: 17,
    shortDescription: "Goku defends Earth from an escalating series of threats from space in the series that defined the shonen battle formula.",
    synopsis: "Years after the events of the original Dragon Ball, Goku learns that he is a Saiyan, a warrior race from space. When his brother arrives and his son Gohan is endangered, he must protect Earth from increasingly powerful enemies, including the ruthless prince Vegeta, with allies and former rivals joining the fight.",
    personalOpinion: "Dragon Ball Z has a sense of pure spectacle that I still find irresistible. It is the origin of so much that came after, and its clear emotional stakes make even long fights easy to follow. The rivalry between Goku and Vegeta remains a favourite.",
    storyAnalysis: "The series is built around escalating sagas, each introducing a villain who surpasses the last. The pacing is famously stretched, with long battles, but the major turning points are memorable and iconic.",
    characterAnalysis: "Goku’s cheerful devotion to fighting contrasts with Vegeta’s pride and gradual change. Gohan’s growth and the ensemble of Earth’s defenders add depth to the cast.",
    philosophy: "Beneath the battles is a simple, sincere idea of striving to improve and protecting others. It also explores redemption through Vegeta’s journey from villain to ally.",
    visualAnalysis: "Its hand-drawn animation and bold design shaped the look of action anime. The exaggerated effects and expressive poses remain instantly recognisable.",
    verdict: "A foundational action classic whose influence is still felt."
  },
  {
    id: "anime-akame-ga-kill", coverImage: "https://m.media-amazon.com/images/M/MV5BYTQyZGQzMmUtNjcwMy00ZThiLWFmMzMtOTA0NTI3OWE0MTU0XkEyXkFqcGc@._V1_.jpg", title: "Akame ga Kill!", japaneseTitle: "アカメが斬る!", alternativeTitles: ["Akame ga Kiru"],
    type: "Anime", year: 2014, genres: ["Action", "Dark Fantasy", "Adventure"], themes: ["morality-justice", "ambition-power", "freedom-sacrifice"],
    author: "Takahiro, Tetsuya Tashiro", studio: "White Fox", episodes: 24, status: "Completed (2014)", favorite: false, rank: 18,
    shortDescription: "A young swordsman joins an assassin group fighting a corrupt empire, in a dark action story where no one is guaranteed to survive.",
    synopsis: "Tatsumi, a young fighter from a poor village, travels to the capital to earn money and discovers that the empire is deeply corrupt. He joins Night Raid, a group of assassins who kill those the law cannot touch, and begins fighting alongside them against the powerful forces holding the government.",
    personalOpinion: "Akame ga Kill! is notable for its willingness to take risks. It sets up a fairly familiar premise and then makes it clear that the stakes are real. That sense of danger keeps its action scenes more tense than in many comparable shows.",
    storyAnalysis: "The anime moves quickly, introducing enemy after enemy while building toward a larger confrontation. It adapts the early parts of the manga and then goes its own way for the ending.",
    characterAnalysis: "Tatsumi is an earnest lead, and Akame’s quiet resolve anchors the group. Night Raid’s members each have different motivations, and the antagonists are given distinctive, memorable designs.",
    philosophy: "The series poses a simple question: is it right to kill for justice? It does not examine the idea deeply, but it presents corruption, revenge and sacrifice with conviction.",
    visualAnalysis: "White Fox gives the series bold, high-energy action and expressive character designs. The darker moments are staged with a strong sense of impact.",
    verdict: "A fast, dark action story that is willing to be ruthless."
  },
  {
    id: "anime-bungo-stray-dogs", coverImage: "https://m.media-amazon.com/images/M/MV5BYzA5Y2MzNDAtZjBjZi00OTUzLWI5NDAtMTg1ODRhMmU2MGY3XkEyXkFqcGc@._V1_.jpg", title: "Bungo Stray Dogs", japaneseTitle: "文豪ストレイドッグス", alternativeTitles: ["BSD"],
    type: "Anime", year: 2016, genres: ["Action", "Mystery", "Supernatural"], themes: ["identity-existence", "morality-justice"],
    author: "Kafka Asagiri, Sango Harukawa", studio: "Bones", status: "Multiple seasons since 2016", favorite: false, rank: 19,
    shortDescription: "Gifted individuals named after famous authors fight in Yokohama, where a detective agency and a criminal mafia clash over the city’s fate.",
    synopsis: "Atsushi Nakajima, an orphan who has been cast out, meets Osamu Dazai and is taken in by the Armed Detective Agency, a group of people with extraordinary abilities who solve cases that the police cannot. Their work brings them into conflict with the Port Mafia, a criminal organisation with its own gifted members.",
    personalOpinion: "I like Bungo Stray Dogs for its combination of style and heart. The idea of characters inspired by literary figures is clever, and the series balances stylish action with a surprisingly sincere interest in belonging and purpose.",
    storyAnalysis: "The storytelling mixes episodic cases with a growing rivalry between organisations. Its tone can shift between light comedy and serious drama, and the larger arcs build to emotionally strong confrontations.",
    characterAnalysis: "Atsushi is searching for a reason to exist, while Dazai hides depth beneath his playful manner. The rivalry between characters such as Chuuya Nakahara and Ryunosuke Akutagawa gives the show some of its best scenes.",
    philosophy: "The series reflects on finding one’s place and on whether people with dark pasts can choose a different path. Its literary references add a layer for attentive viewers.",
    visualAnalysis: "Bones animates the action with fluid choreography and vivid supernatural effects. The urban Yokohama setting and the polished character designs give it a stylish look.",
    verdict: "A stylish and surprisingly heartfelt action series with a clever concept."
  },
  {
    id: "anime-sakamoto-days", coverImage: "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781974759002/sakamoto-days-vol-19-9781974759002_hr.jpg", title: "Sakamoto Days", japaneseTitle: "SAKAMOTO DAYS サカモトデイズ", alternativeTitles: [],
    type: "Anime", year: 2025, genres: ["Action", "Comedy", "Crime"], themes: ["identity-existence", "freedom-sacrifice"],
    author: "Yuto Suzuki", studio: "TMS Entertainment", episodes: 22, status: "Season 1 aired (2025); Season 2 premieres January 2027", favorite: false, rank: 20,
    shortDescription: "A legendary hitman retires to run a convenience store and start a family, but his past keeps finding him.",
    synopsis: "Taro Sakamoto was once the most feared hitman in the underworld. After falling in love, he retires, gains weight and opens a neighbourhood convenience store. When old enemies and bounty hunters come after him, he must protect his family and his quiet life using the skills he thought he had left behind.",
    personalOpinion: "Sakamoto Days has a joyful sense of fun. It takes a familiar premise and plays it with confidence, mixing slapstick with remarkably inventive action. I enjoy how it values the quiet, domestic side of its hero as much as the fights.",
    storyAnalysis: "The anime moves through a series of escalating encounters, each building on the last. The comedic setup makes the action feel playful, while the underlying threats keep a steady momentum.",
    characterAnalysis: "Sakamoto’s calm exterior and deadly competence make him a distinctive lead. Shin Asakura, a mind reader who joins him, brings warmth and humour, and the supporting cast is varied.",
    philosophy: "The series reflects on whether a person can leave a violent past behind, and what it costs to protect an ordinary life. Its themes are light in tone but sincere.",
    visualAnalysis: "TMS Entertainment delivers inventive, fluid choreography, with action that uses everyday objects in clever ways. The expressive animation suits its comic energy.",
    verdict: "A bright, inventive action comedy with real charm."
  },
  /* ---------- MANGA ---------- */


  {
    id: "manga-tokyo-ghoul", coverImage: "https://m.media-amazon.com/images/I/81gv-D-LqhL._AC_UF894,1000_QL80_.jpg", title: "Tokyo Ghoul / Tokyo Ghoul:re", japaneseTitle: "東京喰種トーキョーグール / 東京喰種:re", alternativeTitles: ["Tokyo Ghoul", "Tokyo Ghoul:re", "Tokyo Kushu"],
    type: "Manga", year: 2011, genres: ["Dark Fantasy", "Horror", "Psychological", "Action"], themes: ["identity-existence", "human-nature"],
    author: "Sui Ishida", volumes: "30 (14 + 16)", chapters: "323 (144 + 179)", status: "Completed (2011–2018)", favorite: true, rank: 1,
    pitch: "A haunting story about identity, drawn with an intensity that no adaptation fully captures.",
    shortDescription: "A shy student is changed forever after an encounter with a ghoul, and his search for a place to belong stretches across two connected series.",
    synopsis: "Ken Kaneki is a bookish university student who survives a deadly encounter with a ghoul only because a surgical transplant gives him some of her abilities. Neither fully human nor ghoul, he is drawn into a hidden society of ghouls living in Tokyo’s shadows. The story continues in Tokyo Ghoul:re, which follows a changed Kaneki years later.",
    personalOpinion: "Tokyo Ghoul is the manga I find most personal in its emotion. It is built around the feeling of not belonging anywhere, and Sui Ishida draws that loneliness with rare sincerity. Even when the plot becomes dense, the sadness at its centre keeps me invested.",
    storyAnalysis: "The two series work as a pair. The first is intimate and tragic, centred on a single transformation, while :re widens the scope into a political conflict with a very different tone. Its structure is ambitious, and some threads are intentionally left open for interpretation.",
    characterAnalysis: "Kaneki’s journey is the core of the work, shaped by Touka, Hide and a large supporting cast on both sides of the divide. Ishida gives ghouls and humans the same depth, which blurs the line between them.",
    philosophy: "The manga dwells on identity, prejudice and survival at someone else’s cost. It treats cruelty as something learned and asks whether empathy can exist between groups that are taught to fear one another.",
    visualAnalysis: "Ishida’s artwork is detailed and unsettling, with elegant character designs, intricate textures and striking use of black and white. Panel composition often leans into disorientation, mirroring the characters’ state of mind.",
    verdict: "A beautiful, painful and unforgettable manga that I place above everything else."
  },
  {
    id: "manga-berserk", coverImage: "https://upload.wikimedia.org/wikipedia/en/4/4a/Berserk_vol01.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original", title: "Berserk", japaneseTitle: "ベルセルク", alternativeTitles: [],
    type: "Manga", year: 1989, genres: ["Dark Fantasy", "Action", "Adventure", "Horror"], themes: ["freedom-sacrifice", "ambition-power", "human-nature"],
    author: "Kentaro Miura (continued by Studio Gaga, supervised by Kouji Mori)", status: "Ongoing", favorite: true, rank: 2,
    pitch: "An epic of survival and will whose artwork alone justifies the reputation.",
    shortDescription: "A lone swordsman with an enormous blade wanders a brutal medieval world, carrying a past that shaped him and an enemy he cannot escape.",
    synopsis: "Guts is a wandering mercenary who wields a massive sword and carries a mark that draws monsters to him. The series moves between his present-day travels and the years he spent among a mercenary company led by the charismatic Griffith, which explain how he became the person he is now.",
    personalOpinion: "Berserk is the manga I admire most for sheer craft. It is a dark story about people who keep going when the world gives them every reason to stop, and that stubborn will to live is what moves me. I treat it as a landmark of the medium.",
    storyAnalysis: "The narrative combines an extended flashback with a quest in the present, and it uses that contrast to build dread and sympathy. Its pacing is deliberate, with quiet chapters that let the characters breathe before the violence returns.",
    characterAnalysis: "Guts is defined by endurance, while Griffith embodies ambition and charisma. The relationships between them and the people around them drive the story, and the series is notable for giving even minor characters a sense of history.",
    philosophy: "Berserk contemplates fate, will and the cost of ambition. It also considers trauma and the strength it takes to keep living with it, and it pays unusual attention to the moral weight of choosing to fight.",
    visualAnalysis: "Miura’s linework is extraordinarily dense, with sweeping landscapes, intricate armour and frighteningly detailed creatures. His command of panel layout and atmosphere gives key pages the feel of paintings.",
    verdict: "A monumental dark fantasy and one of the most visually powerful works in manga."
  },
  {
    id: "manga-20th-century-boys", coverImage: "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781421535388/naoki-urasawas-20th-century-boys-vol-20-9781421535388_hr.jpg", title: "20th Century Boys", japaneseTitle: "20世紀少年", alternativeTitles: ["Nijusseiki Shonen", "21st Century Boys"],
    type: "Manga", year: 1999, genres: ["Mystery", "Sci-Fi", "Thriller", "Drama"], themes: ["human-nature", "ambition-power", "identity-existence"],
    author: "Naoki Urasawa", volumes: "22 (+ 2 in 21st Century Boys)", status: "Completed (1999–2007)", favorite: true, rank: 3,
    pitch: "A huge mystery built from childhood memories, and an ending worth the long road.",
    shortDescription: "A former rock-musician-turned-shopkeeper realises that a rising cult leader is using symbols from his childhood games, and the past begins to threaten the future.",
    synopsis: "In the late 1990s, Kenji Endo runs a convenience store and cares for his niece. When friends from his childhood begin to die and a mysterious cult leader known as Friend rises to prominence using a symbol Kenji recognises, he realises that the imaginary plans he wrote as a boy are being carried out in the real world.",
    personalOpinion: "I love how 20th Century Boys treats nostalgia as something both warm and dangerous. Urasawa builds a global conspiracy out of things anyone might have drawn as a child, and the mystery of who is behind it kept me guessing for years of reading.",
    storyAnalysis: "The story jumps across timelines and perspectives, and it relies on careful foreshadowing to tie together a very large cast. Its structure is complex, but the clarity of Urasawa’s storytelling keeps it readable and compelling.",
    characterAnalysis: "Kenji is an ordinary man who has to act when no one else will, and the supporting characters, particularly the group of old friends, give the story heart. Friend is a memorable antagonist because of what he represents more than what he does.",
    philosophy: "The manga examines memory, guilt and the way childhood choices echo through a lifetime. It also reflects on how charisma and fear can be used to control a society.",
    visualAnalysis: "Urasawa’s art is clean and cinematic, with expressive faces and clear, film-like staging. He uses ordinary settings and understated compositions to build suspense without relying on spectacle.",
    verdict: "A sprawling, clever and emotional mystery that rewards patience."
  },
  {
    id: "manga-monster", coverImage: "https://m.media-amazon.com/images/I/815xJbtOVfL._AC_UF894,1000_QL80_.jpg", title: "Monster", japaneseTitle: "MONSTER モンスター", alternativeTitles: [],
    type: "Manga", year: 1994, genres: ["Thriller", "Mystery", "Psychological", "Drama"], themes: ["morality-justice", "human-nature", "identity-existence"],
    author: "Naoki Urasawa", volumes: 18, chapters: 162, status: "Completed (1994–2001)", favorite: true, rank: 4,
    pitch: "The source of the thriller I admire most, with a patience few manga can match.",
    shortDescription: "A surgeon whose decision to save a boy’s life has terrible consequences pursues the person he saved across a shifting Europe.",
    synopsis: "Dr. Kenzo Tenma is a gifted Japanese neurosurgeon working in Düsseldorf. After he makes a decision that costs him his career, a series of murders begins in which the victims are people connected to it. Convinced that the boy he once saved is responsible, Tenma sets out to find him and stop him.",
    personalOpinion: "Reading Monster is an experience of constant, quiet tension. I admire how it stays patient and human, and how every small character matters. It makes me think about responsibility more than almost any other manga.",
    storyAnalysis: "The manga is structured as a long journey across central Europe, filled with episodes that feed the central mystery. Its pacing is slow but steady, and the story trusts the reader to keep track of many threads.",
    characterAnalysis: "Tenma’s moral clarity is the story’s anchor, and the antagonist is drawn with chilling restraint. Even briefly appearing characters feel like people with histories, which makes the world believable.",
    philosophy: "Monster asks whether any life can be weighed against another and whether evil can be explained. It also considers how guilt, fear and institutions can shape a person’s path.",
    visualAnalysis: "Urasawa’s style is realistic and restrained, with finely drawn faces and expressive body language. His panel composition builds suspense through pauses and silence rather than action.",
    verdict: "A near-perfect psychological thriller and a benchmark for serious storytelling in manga."
  },
  {
    id: "manga-vagabond", coverImage: "https://upload.wikimedia.org/wikipedia/en/9/99/Vagabond_%28manga%29_vol._1.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original", title: "Vagabond", japaneseTitle: "バガボンド", alternativeTitles: [],
    type: "Manga", year: 1998, genres: ["Historical", "Martial Arts", "Drama", "Action"], themes: ["identity-existence", "ambition-power"],
    author: "Takehiko Inoue (based on Eiji Yoshikawa’s novel Musashi)", volumes: 37, status: "On hiatus since 2015", favorite: true, rank: 5,
    pitch: "A meditation on strength painted in ink, quiet and overwhelming at once.",
    shortDescription: "Based on the life of the legendary swordsman Miyamoto Musashi, this is a story about the search for strength and what it means to become a master.",
    synopsis: "In early seventeenth-century Japan, young Shinmen Takezō survives a decisive battle and becomes an outcast. Taking the name Miyamoto Musashi, he begins a solitary journey in pursuit of strength, challenging renowned swordsmen along the way while confronting his own temper and doubts.",
    personalOpinion: "Vagabond is the most contemplative manga I know. It treats swordsmanship as a path to self-understanding, and the more it becomes quiet and introspective, the more I am drawn in. I read it slowly, because the pages deserve it.",
    storyAnalysis: "The story follows a loose pilgrimage rather than a fast plot, with duels punctuating long stretches of reflection. It is based on a famous novel but interprets it freely, and its slower pace is part of its identity.",
    characterAnalysis: "Musashi is a violent young man who gradually learns restraint, and the people he meets act as mirrors to his development. Sasaki Kojirō, his future rival, is drawn with equal care.",
    philosophy: "The manga explores the meaning of strength, ego and the discipline required to master oneself. It treats the sword as a way of asking what it means to live fully and what violence costs.",
    visualAnalysis: "Inoue’s brush-and-ink style is breathtaking, with large, sparse panels and sweeping lines. He often leaves space and silence on the page, which makes each duel feel like a work of art.",
    verdict: "A profound and beautiful manga, still unfinished, but already one of the finest."
  },
  {
    id: "manga-jujutsu-kaisen", coverImage: "https://m.media-amazon.com/images/I/81TmHlRleJL.jpg", title: "Jujutsu Kaisen", japaneseTitle: "呪術廻戦", alternativeTitles: ["JJK"],
    type: "Manga", year: 2018, genres: ["Dark Fantasy", "Action", "Supernatural"], themes: ["freedom-sacrifice", "human-nature"],
    author: "Gege Akutami", volumes: 30, chapters: 271, status: "Completed (2018–2024)", favorite: false, rank: 6,
    shortDescription: "A high schooler becomes the vessel of a powerful curse and joins a school of sorcerers in a story where power always has a price.",
    synopsis: "Yuji Itadori swallows a cursed finger to save a friend and becomes host to Ryomen Sukuna, the King of Curses. He is enrolled at Tokyo Jujutsu High, where he fights curses alongside Megumi Fushiguro and Nobara Kugisaki under the guidance of the powerful and unpredictable Satoru Gojo.",
    personalOpinion: "I read Jujutsu Kaisen for its energy. Akutami’s panels feel quick and sharp, and the story is not afraid to take big risks. I appreciate that it builds a grim world where every victory costs something.",
    storyAnalysis: "The manga is fast, structured in short arcs with escalating stakes. It makes frequent use of surprise and shifts the tone abruptly, which gives it unpredictability. The later chapters in particular deliver big, rapid-fire developments.",
    characterAnalysis: "Yuji, Megumi and Nobara form a believable group, while Gojo and Sukuna provide two very different views of power. The antagonists carry convincing motivations, which gives the conflicts moral complexity.",
    philosophy: "Beneath the action it asks what a good death looks like and how fear creates monsters. It also treats duty and sacrifice in a pointed way, without offering simple moral comfort.",
    visualAnalysis: "Akutami’s style is angular and kinetic, with sharp inking, bold use of black and expressive character acting. Fight pages use dynamic layouts, and some of them are among the most inventive in recent shonen.",
    verdict: "A sharp, dark and fast shonen that never plays it safe."
  },
  {
    id: "manga-bleach", coverImage: "https://upload.wikimedia.org/wikipedia/en/3/3f/Bleach_%28manga%29_1.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original", title: "Bleach", japaneseTitle: "BLEACH ブリーチ", alternativeTitles: [],
    type: "Manga", year: 2001, genres: ["Action", "Supernatural", "Adventure"], themes: ["freedom-sacrifice", "identity-existence"],
    author: "Tite Kubo", volumes: 74, chapters: 686, status: "Completed (2001–2016)", favorite: false, rank: 7,
    shortDescription: "A teenager who sees ghosts inherits the powers of a Soul Reaper and is drawn into a vast conflict between worlds.",
    synopsis: "Ichigo Kurosaki, a teenager who can see spirits, receives the powers of a Soul Reaper from Rukia Kuchiki and takes up her duty of protecting the living from Hollows. His new role pulls him into the affairs of the Soul Society and, eventually, into a much larger war involving the Quincy.",
    personalOpinion: "Bleach has a style that is entirely its own. Kubo’s love of design shows in every page, and I enjoy how it balances humour, cool characters and genuinely heartfelt moments. It is a series I return to for its atmosphere as much as its plot.",
    storyAnalysis: "The manga alternates between focused arcs and wider conflicts, building a very large cast. Its pacing is uneven toward the end, but the highlights, such as the rescue of Rukia, have real momentum and emotional payoff.",
    characterAnalysis: "Ichigo is a straightforward hero, but the supporting cast, from stoic captains to complicated antagonists, carries much of the appeal. Many characters have distinct philosophies that give fights meaning.",
    philosophy: "The series is concerned with protecting others and with the burden of inherited power. It also treats the idea of belonging to two worlds as a source of strength and conflict.",
    visualAnalysis: "Kubo’s art is graceful and distinctive, with a strong sense of composition, fashion and negative space. Full-page spreads and character introductions are memorable, and his use of black and white is bold.",
    verdict: "Stylish and heartfelt, with a visual identity few manga can match."
  },
  {
    id: "manga-sakamoto-days", coverImage: "https://m.media-amazon.com/images/I/81fNp2prCvL._AC_UF894,1000_QL80_.jpg", title: "Sakamoto Days", japaneseTitle: "SAKAMOTO DAYS サカモトデイズ", alternativeTitles: [],
    type: "Manga", year: 2020, genres: ["Action", "Comedy", "Crime"], themes: ["identity-existence", "freedom-sacrifice"],
    author: "Yuto Suzuki", volumes: 31, chapters: 284, status: "Completed (2020–2026)", favorite: false, rank: 8,
    shortDescription: "A legendary hitman retires to run a convenience store and fights to protect his new family from the world he left.",
    synopsis: "Taro Sakamoto was the most feared killer in the underworld until he fell in love, married and retired. Now an overweight shopkeeper, he lives quietly with his wife and daughter, but his past catches up with him. He has to rely on his old skills, and on his allies, to defend his everyday life.",
    personalOpinion: "Sakamoto Days is the manga I read when I want pure creativity. Suzuki turns every fight into a puzzle of improvisation, and the contrast between the cozy shop and the deadly threats is endlessly entertaining.",
    storyAnalysis: "The story advances through a series of escalating clashes with assassins and organisations. Its comic tone and its serious action blend well, and the manga ended in 2026 after a long final arc.",
    characterAnalysis: "Sakamoto’s warmth and competence make him a standout lead. Shin Asakura, who can read minds, and the colourful cast of killers give each arc distinct personality.",
    philosophy: "Beneath the jokes is a story about leaving violence behind and the cost of protecting an ordinary life. It never takes itself too seriously, but its sincerity comes through.",
    visualAnalysis: "Suzuki’s art is full of motion, with unusual camera angles, clean action choreography and creative use of everyday objects. Its layouts feel energetic and cinematic.",
    verdict: "Inventive, funny and thrilling, a modern Jump highlight."
  },
  {
    id: "manga-one-piece", coverImage: "https://m.media-amazon.com/images/I/91NxYvUNf6L.jpg", title: "One Piece", japaneseTitle: "ONE PIECE ワンピース", alternativeTitles: ["Wan Pīsu"],
    type: "Manga", year: 1997, genres: ["Adventure", "Fantasy", "Action", "Comedy"], themes: ["freedom-sacrifice", "ambition-power", "morality-justice"],
    author: "Eiichiro Oda", status: "Ongoing", favorite: false, rank: 9,
    shortDescription: "Monkey D. Luffy and his crew sail the Grand Line in search of the greatest treasure in the world in one of manga’s most ambitious adventures.",
    synopsis: "Luffy, a boy with a rubber body from a Devil Fruit, dreams of finding the legendary treasure One Piece and becoming King of the Pirates. He gathers the Straw Hat Pirates and sails across a world of islands, confronting rival pirates, the World Government and long-buried secrets.",
    personalOpinion: "The more I think about One Piece, the more impressed I am by its sense of long-term planning. Oda plants mysteries and emotional threads years in advance, and the payoff makes the journey feel meaningful. It is rare for a story this large to stay this imaginative.",
    storyAnalysis: "The manga is organised in arcs that each introduce a new setting, theme and set of villains. Its pace is generous and its world-building patient, and recent chapters have turned toward answers to its biggest questions.",
    characterAnalysis: "Each Straw Hat has a dream and a defining backstory, and the ensemble is among the most memorable in the medium. The antagonists and allies are equally vivid and often surprisingly sympathetic.",
    philosophy: "The story is about freedom, dreams and the bonds between people. It also questions authority and history, and shows how power can erase the truth.",
    visualAnalysis: "Oda’s art is unmistakable, with inventive character design, huge crowd scenes and fantastical environments. His pages are dense with detail, humour and emotional beats.",
    verdict: "A gigantic, joyful adventure and a monumental achievement."
  },
  {
    id: "manga-vinland-saga", coverImage: "https://upload.wikimedia.org/wikipedia/en/5/51/Vinland_Saga_volume_01_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original", title: "Vinland Saga", japaneseTitle: "ヴィンランド・サガ", alternativeTitles: [],
    type: "Manga", year: 2005, genres: ["Historical", "Action", "Drama", "Adventure"], themes: ["human-nature", "freedom-sacrifice", "morality-justice"],
    author: "Makoto Yukimura", volumes: 27, status: "Completed (2005–2022)", favorite: false, rank: 10,
    shortDescription: "A young Viking raised on revenge slowly becomes a man searching for a world without war.",
    synopsis: "Thorfinn grows up in a Viking-age Iceland and, after a tragedy, joins the mercenaries of the cunning Askeladd, who killed his father. He lives for the day he can challenge him to a fair duel. Over time the story follows Thorfinn’s struggle to find a different purpose and the idea of a peaceful land to the west.",
    personalOpinion: "Vinland Saga is one of the most mature stories I have read. It starts with bloodshed and ends up with a hard-earned gentleness, and the transition feels honest. I appreciate that it respects the weight of what its characters go through.",
    storyAnalysis: "The manga has two distinct movements: a violent saga of war and politics, followed by a quieter story of rebuilding. The shift is bold, and the later volumes reward readers who stay with the series.",
    characterAnalysis: "Thorfinn’s growth is the backbone, and Askeladd, Canute and Thors each present contrasting views of strength and leadership. The supporting characters are grounded and human.",
    philosophy: "It studies the nature of violence and the meaning of a true warrior, concluding that real strength is the ability to choose peace. It also looks at slavery, empire and the question of what makes a home.",
    visualAnalysis: "Yukimura’s art is grounded and detailed, with convincing period settings, strong figure drawing and powerful close-ups. The quieter panels are as important as the battles.",
    verdict: "A profound historical epic about violence and redemption."
  },
  {
    id: "manga-death-note", coverImage: "https://upload.wikimedia.org/wikipedia/en/6/6f/Death_Note_Vol_1.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original", title: "Death Note", japaneseTitle: "DEATH NOTE デスノート", alternativeTitles: [],
    type: "Manga", year: 2003, genres: ["Psychological", "Thriller", "Supernatural", "Mystery"], themes: ["morality-justice", "psychological-warfare", "ambition-power"],
    author: "Tsugumi Ohba, Takeshi Obata", volumes: 12, chapters: 108, status: "Completed (2003–2006)", favorite: false, rank: 11,
    shortDescription: "A student who finds a notebook that kills anyone whose name he writes in it enters a battle of intellects with the world’s greatest detective.",
    synopsis: "Light Yagami, a gifted high school student, finds a black notebook dropped by the Shinigami Ryuk. Anyone whose name is written in it dies, and Light decides to use it to cleanse the world of criminals. As the deaths mount, the enigmatic detective L begins to hunt the mysterious killer known as Kira.",
    personalOpinion: "Death Note is a masterclass in tension built from rules and reasoning. I enjoy how every chapter turns on a new calculation, and I like that it keeps the reader’s sympathies unstable. It is a story about ideas as much as plot.",
    storyAnalysis: "The manga is tightly paced and built around cat-and-mouse exchanges. It is at its best in the first half, where the central duel is most focused, and it uses its rules with precision.",
    characterAnalysis: "Light’s conviction and L’s eccentricity define the series, and Ryuk’s detached amusement adds a dark comic perspective. The supporting cast is largely drawn to show how their choices affect the central conflict.",
    philosophy: "The series examines justice, power and self-righteousness. It asks who has the right to judge and warns of what happens when someone does so without accountability.",
    visualAnalysis: "Obata’s art is detailed and dramatic, with polished character designs, gothic flourishes and a talent for expressive faces. The dense panels are tightly composed to keep dialogue scenes exciting.",
    verdict: "A razor-sharp thriller built on ideas, still thrilling to read."
  },
  {
    id: "manga-chainsaw-man", coverImage: "https://shop.viz.com/cdn/shop/files/white-9781974709939.jpg?v=1743521653", title: "Chainsaw Man", japaneseTitle: "チェンソーマン", alternativeTitles: ["CSM"],
    type: "Manga", year: 2018, genres: ["Dark Fantasy", "Action", "Horror", "Comedy"], themes: ["human-nature", "identity-existence"],
    author: "Tatsuki Fujimoto", volumes: 24, chapters: 232, status: "Completed (2018–2026)", favorite: false, rank: 12,
    shortDescription: "A young man in debt merges with a chainsaw devil and joins a government agency that hunts devils, in a story that is brutal, strange and unexpectedly tender.",
    synopsis: "Denji is a poor teenager who works with his devil companion Pochita to pay off his father’s debts. After a betrayal he merges with Pochita and becomes Chainsaw Man, a hybrid with a chainsaw heart. He is recruited by a Public Safety agency and is plunged into a world of devils, bureaucracy and shifting loyalties.",
    personalOpinion: "Chainsaw Man appeals to me because it is so unpredictable. It mixes grotesque action with surprisingly small human desires, and Fujimoto is not afraid to leave the reader unsettled. It feels like reading something genuinely new.",
    storyAnalysis: "The two parts of the story have different rhythms, with the first being fast and violent and the second quieter and more experimental. The manga ended in 2026, and its pacing is deliberately uneven, favouring mood and shock over convention.",
    characterAnalysis: "Denji’s ordinary wishes ground the story, while Makima, Power and Aki add contrasting personalities and conflicts. Fujimoto’s characters tend to be both funny and tragic in the same breath.",
    philosophy: "The series is about desire, loneliness and the longing for a normal life. It also questions control and manipulation, and it treats both love and violence as forms of hunger.",
    visualAnalysis: "Fujimoto draws with a cinematic, almost film-like approach, with sudden changes in scale and memorable use of silence. His character acting and chaotic action beats make the pages feel alive.",
    verdict: "Wild, imaginative and emotionally surprising, one of the most distinctive voices in modern manga."
  },
  {
    id: "manga-attack-on-titan", coverImage: "https://m.media-amazon.com/images/I/91F-m3Zm1xL._UF1000,1000_QL80_.jpg", title: "Attack on Titan", japaneseTitle: "進撃の巨人", alternativeTitles: ["Shingeki no Kyojin", "AoT"],
    type: "Manga", year: 2009, genres: ["Dark Fantasy", "Action", "Drama", "Mystery"], themes: ["freedom-sacrifice", "morality-justice", "human-nature"],
    author: "Hajime Isayama", volumes: 34, chapters: 139, status: "Completed (2009–2021)", favorite: false, rank: 13,
    shortDescription: "Humanity hides behind enormous walls from man-eating giants, and one boy’s vow of revenge opens the door to a far larger story.",
    synopsis: "Humanity lives inside walled cities to survive the Titans. When a colossal Titan breaches the outer wall, Eren Yeager loses his mother and joins the military with his friends Mikasa Ackerman and Armin Arlert. As they fight, they begin to uncover the truth about the Titans and the world beyond the walls.",
    personalOpinion: "Reading Attack on Titan as a long story is very different from watching it weekly. Isayama’s construction becomes visible, and the way early details turn out to matter makes the manga feel almost like a puzzle box with a heart.",
    storyAnalysis: "The manga is carefully planned, with clues planted from the first volume. It moves from a survival story to a political and military drama and finally to a meditation on history, and its ending remains widely discussed.",
    characterAnalysis: "Eren, Mikasa and Armin are given long, complicated arcs, and characters like Levi, Hange and Erwin add leadership and conviction. The series treats its antagonists with notable empathy.",
    philosophy: "It dwells on freedom, hatred and how cycles of violence repeat. It does not offer a simple moral, which is part of why it provokes debate.",
    visualAnalysis: "Isayama’s early art is rough but expressive, and it improves steadily. The unusual proportions and grotesque Titans create a unique, memorable atmosphere, and the large two-page spreads have great impact.",
    verdict: "A bold, carefully built saga whose ambition outweighs its rough edges."
  },
  {
    id: "manga-oyasumi-punpun", coverImage: "https://images.cdn3.buscalibre.com/fit-in/360x360/92/79/9279a0b61ac4fcb5c93feb2152bba13b.jpg", title: "Oyasumi Punpun", japaneseTitle: "おやすみプンプン", alternativeTitles: ["Goodnight Punpun", "Punpun"],
    type: "Manga", year: 2007, genres: ["Drama", "Psychological"], themes: ["identity-existence", "human-nature"],
    author: "Inio Asano", volumes: 13, chapters: 147, status: "Completed (2007–2013)", favorite: false, rank: 14,
    shortDescription: "A boy drawn as a simple bird grows up through adolescence and adulthood in a raw, painfully honest story about loneliness and growing up.",
    synopsis: "Punpun Onodera is an ordinary boy, drawn as a childlike bird while everyone else is drawn realistically. The manga follows him from elementary school through adulthood, tracing his friendships, his first love for Aiko Tanaka and the pressures of a troubled family life.",
    personalOpinion: "Oyasumi Punpun is not an easy read, but it is an honest one. It captures the awkwardness and sadness of growing up with unusual clarity, and I admire that it does not look away from difficult feelings. It stays with me for a long time.",
    storyAnalysis: "The story follows an extended coming-of-age arc, with a tone that shifts from gentle to heavy. It uses everyday events to build emotional weight, and it favours realism over resolution.",
    characterAnalysis: "Punpun is intentionally blank, which lets readers project themselves onto him, while the people around him are drawn with striking realism. Aiko is a central figure whose importance to Punpun shapes the whole story.",
    philosophy: "The manga explores loneliness, depression and the difficulty of connecting with others. It treats imagination and fantasy as ways of coping with reality, and it argues that growing up can be a form of loss.",
    visualAnalysis: "Asano’s contrast of a simple cartoon protagonist with detailed, photographic backgrounds is unforgettable. His panel pacing and use of surreal imagery heighten the emotional atmosphere.",
    verdict: "Painful, honest and deeply human, a modern classic of introspective manga."
  },
  {
    id: "manga-pluto", coverImage: "https://m.media-amazon.com/images/I/91R94bXZFFL._AC_UF894,1000_QL80_.jpg", title: "Pluto", japaneseTitle: "PLUTO プルートウ", alternativeTitles: ["Pluto: Urasawa x Tezuka"],
    type: "Manga", year: 2003, genres: ["Sci-Fi", "Mystery", "Drama", "Thriller"], themes: ["human-nature", "morality-justice", "identity-existence"],
    author: "Naoki Urasawa (with Takashi Nagasaki; based on Osamu Tezuka’s Astro Boy)", volumes: 8, status: "Completed (2003–2009)", favorite: false, rank: 15,
    shortDescription: "A reimagining of an Astro Boy story as a murder mystery, in which a robot detective investigates the deaths of the world’s greatest robots.",
    synopsis: "In a future where robots live alongside humans, the world’s most advanced robots are being destroyed one by one, each found marked with a pair of horns. Gesicht, a robot detective from Europol, investigates the case and gradually uncovers a story of war, memory and grief.",
    personalOpinion: "Pluto shows how much emotion a mystery can carry. I admire how respectfully it handles its source, and how it turns a children’s adventure into a mature meditation on loss. It is one of the most moving science fiction stories I know.",
    storyAnalysis: "The story is a thriller at first, but it gradually becomes a story about war and its aftermath. It is concise, at only eight volumes, and its structure is tight and satisfying.",
    characterAnalysis: "Gesicht is a reserved investigator with a deeply human interior, and robots such as Atom and Uran show how personhood can be defined by feeling. The cast is small but carefully developed.",
    philosophy: "The manga asks what separates robots from humans and whether hatred can be inherited. It explores grief, forgiveness and the human tendency to repeat the violence that hurt us.",
    visualAnalysis: "Urasawa’s clean linework and expressive faces suit the story’s gentle futurism. Robot designs are warm and varied, and the quiet, cinematic panel layouts bring emotional depth.",
    verdict: "A moving, elegantly told science fiction mystery."
  },
  {
    id: "manga-the-climber", coverImage: "https://upload.wikimedia.org/wikipedia/en/f/f6/Kokou_no_Hito_1.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original", title: "The Climber", japaneseTitle: "孤高の人", alternativeTitles: ["Kokō no Hito", "Kokou no Hito"],
    type: "Manga", year: 2007, genres: ["Drama", "Adventure", "Psychological"], themes: ["identity-existence", "freedom-sacrifice"],
    author: "Shin’ichi Sakamoto (based on the novel by Jirō Nitta)", volumes: 17, chapters: 170, status: "Completed (2007–2011)", favorite: false, rank: 16,
    shortDescription: "A solitary young man finds purpose in mountaineering and pushes himself toward some of the most dangerous peaks in the world.",
    synopsis: "Buntarō Mori is a withdrawn, isolated high school student who struggles to connect with others until he discovers rock climbing. As he grows obsessed with the sport, he turns inward and gradually becomes a mountaineer who seeks ever more difficult challenges, drawn by an almost uncontrollable need to push his limits.",
    personalOpinion: "The Climber affects me through its intensity. It treats obsession with absolute seriousness, and I am fascinated by how it makes a physical activity feel like a psychological journey. Its mountains feel both beautiful and threatening.",
    storyAnalysis: "The story follows a single character’s gradual path from isolation to extreme alpine climbing. Its pacing is focused, and it emphasises the tension of each ascent over side plots.",
    characterAnalysis: "Mori is a quiet and intense protagonist, whose relationships and rivalries are shaped by his need for solitude. The people around him remain realistic and sometimes frustrated by his single-mindedness.",
    philosophy: "The manga explores solitude, ambition and the question of what we owe to others when pursuing a personal goal. It treats climbing as a way of confronting oneself.",
    visualAnalysis: "Sakamoto’s detailed, realistic art captures cliffs, ice and weather with striking precision. Expressive faces and vertigo-inducing perspectives make climbs feel physically dangerous.",
    verdict: "A tense, immersive story of obsession and endurance."
  },
  {
    id: "manga-usogui", coverImage: "https://i.ebayimg.com/images/g/bXsAAeSwO2RooA0R/s-l400.jpg", title: "Usogui", japaneseTitle: "嘘喰い", alternativeTitles: ["Lie Eater"],
    type: "Manga", year: 2006, genres: ["Thriller", "Psychological", "Action"], themes: ["psychological-warfare", "ambition-power", "human-nature"],
    author: "Toshio Sako", volumes: 49, chapters: 539, status: "Completed (2006–2022)", favorite: false, rank: 17,
    shortDescription: "A legendary gambler who can see through any lie takes on a criminal organisation’s high-stakes underground games.",
    synopsis: "Baku Madarame, a gambler known as Usogui or the Lie Eater, can see through almost any deception. He enters a hidden world of illegal, high-stakes gambling run by a powerful secret organisation, where every game is a battle of nerve and ingenuity.",
    personalOpinion: "I love Usogui for the sheer inventiveness of its games. Each match feels like a battle of minds with its own rules, and I enjoy the way the manga turns a simple bet into a tense contest of nerves and logic.",
    storyAnalysis: "The manga is built around a sequence of games, each more elaborate than the last, with a longer story of conspiracies running through them. Its pacing is intense, and the plot often reverses expectations.",
    characterAnalysis: "Baku is clever, calm and mysterious, and the opponents are given personalities distinct enough to carry each game. Relationships between players often matter as much as the rules.",
    philosophy: "The story examines trust, deception and the price of winning. It treats gambling as a language through which people reveal what they truly value.",
    visualAnalysis: "Sako’s style is expressive and exaggerated, with intense faces and dramatic compositions. The layouts keep tension high, and the distinctive character designs make each rival memorable.",
    verdict: "A thrilling, inventive and endlessly clever battle of wits."
  },
  {
    id: "manga-naruto", coverImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFw6ipnNJmcwqRsvmVrAPYFfrQ15_BK9_BUrdvZJW-wYCKYSuzDs8kEg&s=10", title: "Naruto", japaneseTitle: "NARUTO -ナルト-", alternativeTitles: [],
    type: "Manga", year: 1999, genres: ["Action", "Adventure", "Martial Arts", "Fantasy"], themes: ["identity-existence", "morality-justice", "freedom-sacrifice"],
    author: "Masashi Kishimoto", volumes: 72, chapters: 700, status: "Completed (1999–2014)", favorite: false, rank: 18,
    shortDescription: "A lonely young ninja with a sealed beast inside him dreams of becoming Hokage, the leader of his village.",
    synopsis: "Naruto Uzumaki is an outcast in the Hidden Leaf Village because of the Nine-Tailed Fox sealed inside him. He dreams of becoming Hokage and earning the village’s respect. Along with his teammates Sasuke Uchiha and Sakura Haruno, and under the guidance of Kakashi Hatake, he grows from a mischievous student into a shinobi who shapes the fate of the world.",
    personalOpinion: "Naruto has a warmth I find hard to resist. It is a story about perseverance and about reaching out to people who are hurting, and I respect how it keeps that idea at its centre even as the world grows more complicated.",
    storyAnalysis: "The manga is structured as a long journey in two parts, with the second becoming a large-scale war story. Its themes build steadily, and the ending ties together the series’ long arc of rivalry and reconciliation.",
    characterAnalysis: "Naruto and Sasuke’s bond is the series’ heart, and secondary characters such as Kakashi, Itachi and Jiraiya each carry memorable arcs. Villains are often tragic, which supports the story’s ideas.",
    philosophy: "The central idea is breaking the cycle of hatred through understanding. It also considers how loneliness shapes a person and how a community treats those it fears.",
    visualAnalysis: "Kishimoto’s art grows from simple and expressive to remarkably dynamic and detailed. His character acting and well-staged duels give the later volumes real visual power.",
    verdict: "A heartfelt, influential shonen classic with a strong emotional centre."
  },
  {
    id: "manga-hunter-x-hunter", coverImage: "https://upload.wikimedia.org/wikipedia/en/e/e8/Hunter_%C3%97_Hunter_vol._1.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original", title: "Hunter × Hunter", japaneseTitle: "HUNTER×HUNTER ハンターハンター", alternativeTitles: ["Hunter x Hunter", "HxH"],
    type: "Manga", year: 1998, genres: ["Adventure", "Fantasy", "Action"], themes: ["psychological-warfare", "ambition-power", "morality-justice"],
    author: "Yoshihiro Togashi", status: "On hiatus (since chapter 420, 2026)", favorite: false, rank: 19,
    shortDescription: "A boy sets out to become a Hunter and find his father in a story that keeps reinventing itself and is always smarter than it looks.",
    synopsis: "Gon Freecss learns that his father, Ging, is a renowned Hunter, and he sets out to follow in his footsteps. Together with Killua, Kurapika and Leorio, he faces the Hunter Exam, the dangers of a virtual-reality game and a battle against terrifying creatures, all while the world reveals a much wider and darker scope.",
    personalOpinion: "Hunter × Hunter impresses me because it is always thinking. Every fight is built on rules and cunning, and Togashi’s imagination keeps surprising me. I also admire how the series is willing to become uncomfortable, and even unresolved, instead of settling for easy answers.",
    storyAnalysis: "The manga is told in distinct arcs that each reinvent the genre, from a survival exam to a large-scale conflict to political intrigue. Its long hiatuses affect the experience, but the written chapters are carefully constructed.",
    characterAnalysis: "Gon, Killua, Kurapika and Leorio each have clear motivations, and their different outlooks create believable friction. Togashi’s antagonists are unpredictable and have their own coherent logic.",
    philosophy: "The series explores obsession, the price of ambition and the line between justice and vengeance. It also asks how a society defines who counts as human.",
    visualAnalysis: "Togashi’s art is loose and expressive, with a tendency toward sketch-like pages that gradually grow more detailed. His layouts are clever and economical, conveying complex fights clearly.",
    verdict: "A brilliant and unpredictable adventure whose unfinished state adds to its legend."
  },
  {
    id: "manga-moriarty-the-patriot", coverImage: "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781974717156/moriarty-the-patriot-vol-1-9781974717156_hr.jpg", title: "Moriarty the Patriot", japaneseTitle: "憂国のモリアーティ", alternativeTitles: ["Yūkoku no Moriarty"],
    type: "Manga", year: 2016, genres: ["Mystery", "Historical", "Crime", "Thriller"], themes: ["morality-justice", "ambition-power", "psychological-warfare"],
    author: "Ryosuke Takeuchi, Hikaru Miyoshi (based on Arthur Conan Doyle’s Sherlock Holmes)", volumes: "19 (Part 1)", status: "Part 1 completed (2016–2022); Part 2 began December 2024", favorite: false, rank: 20,
    shortDescription: "A reimagining of Sherlock Holmes’ famous rival as a young mastermind who plans to reshape Victorian England’s class system.",
    synopsis: "In late nineteenth-century Britain, the rigid class system allows nobles to treat commoners with contempt. William James Moriarty, a brilliant young mathematician, decides to dismantle it through carefully planned crimes, with the help of his brother Albert and Louis. His path eventually crosses with that of the consulting detective Sherlock Holmes.",
    personalOpinion: "Moriarty the Patriot takes a familiar villain and gives him a surprisingly sympathetic cause. I enjoy the elegance of its plans and the way it plays with the original stories, and I like that it treats crime as a political and moral problem.",
    storyAnalysis: "The manga is episodic at first, with each case revealing a different aspect of social injustice, then builds into a larger confrontation. Its structure echoes classic detective tales while following the antagonist’s point of view.",
    characterAnalysis: "William is polite and ruthless, a figure who believes in a greater good, while Sherlock’s intellect and moral clarity provide a fascinating contrast. The supporting cast is full of well-known names from the original stories.",
    philosophy: "The series asks whether injustice can be answered with violence, and who decides when a system must change. It treats class and privilege as serious themes within a stylised mystery.",
    visualAnalysis: "Miyoshi’s art is elegant, with period costumes, refined character designs and polished compositions. Its refined style fits the tone of Victorian-era intrigue.",
    verdict: "Elegant, clever and morally intriguing, a stylish take on a classic rivalry."
  }
];

/* ==========================================================================
   Helpers
   ========================================================================== */
const TYPE_DIRECTORY = { Anime: "anime", Manga: "manga" };
const EMPTY_RATINGS = { story: null, characters: null, worldbuilding: null, visuals: null, emotionalImpact: null, enjoyment: null };

function normalizeEntry(raw, index) {
  const slug = raw.id.replace(/^(anime|manga)-/, "");
  const directory = TYPE_DIRECTORY[raw.type] || "anime";
  const entry = Object.assign({
    alternativeTitles: [], genres: [], themes: [], author: "", studio: "",
    episodes: null, chapters: null, volumes: null, status: "", rating: null,
    favorite: false, rank: null, coverImage: COVER_IMAGES[raw.id] ?? ("images/" + directory + "/" + slug + ".webp"),
    bannerImage: "", pitch: "", shortDescription: "", synopsis: "", personalOpinion: "",
    storyAnalysis: "", characterAnalysis: "", philosophy: "", visualAnalysis: "",
    verdict: "", spoilers: "", reviewStatus: "draft", favoriteCharacters: []
  }, raw);
  entry.ratings = Object.assign({}, EMPTY_RATINGS, raw.ratings || {});
  entry.slug = slug;
  entry.order = index;
  return entry;
}

function normalizeText(value) {
  return String(value == null ? "" : value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/×/g, "x")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHTML(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]
  ));
}

const hasText = (value) => typeof value === "string" ? value.trim().length > 0 : value !== null && value !== undefined;
const pad = (number) => String(number).padStart(2, "0");
const isNumber = (value) => typeof value === "number" && Number.isFinite(value);

function japaneseOnly(title) {
  const first = String(title || "").split("/")[0];
  const cleaned = first.replace(/[A-Za-z×:\-.]+/g, " ").replace(/\s+/g, " ").trim();
  return cleaned || first.trim();
}

function getOverallRating(entry) {
  if (isNumber(entry.rating)) return entry.rating;
  const values = Object.values(entry.ratings).filter(isNumber);
  if (!values.length) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

/* ==========================================================================
   Application
   ========================================================================== */
(() => {
  "use strict";

  const entries = collection.map(normalizeEntry);
  entries.forEach((entry) => {
    entry.searchText = normalizeText([entry.title, entry.japaneseTitle].concat(entry.alternativeTitles, entry.genres, [entry.author, entry.studio]).join(" "));
  });
  const entryById = new Map(entries.map((entry) => [entry.id, entry]));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const hasRatings = entries.some((entry) => getOverallRating(entry) !== null);

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const state = {
    query: "", type: "all", genre: "all", sort: "default", theme: null,
    view: "grid", filtered: [], saved: new Set(), favoriteType: "Anime", modalId: null
  };

  const els = {
    header: $("#siteHeader"), navToggle: $("#navToggle"), mainNav: $("#mainNav"),
    searchToggle: $("#searchToggle"), savedToggle: $("#savedToggle"), savedCount: $("#savedCount"),
    collectionGrid: $("#collectionGrid"), searchInput: $("#searchInput"), genreSelect: $("#genreSelect"),
    sortSelect: $("#sortSelect"), resultCount: $("#resultCount"), emptyState: $("#emptyState"),
    resetButtons: $$("[data-action='reset']"), activeTheme: $("#activeTheme"),
    favoritesGrid: $("#favoritesGrid"), favoriteTabs: $("#favoriteTabs"), favoritesNote: $("#favoritesNote"),
    charactersSection: $("#characters"), characterTrack: $("#characterTrack"),
    themesGrid: $("#themesGrid"), detailsModal: $("#detailsModal"), modalBody: $("#modalBody"),
    modalCounter: $("#modalCounter"), savedModal: $("#savedModal"), savedList: $("#savedList"),
    savedTitleCount: $("#savedTitleCount"), toastRegion: $("#toastRegion"), backToTop: $("#backToTop")
  };

  /* ------------------------------------------------------------------------
     Storage (safe against blocked or corrupted localStorage)
     ------------------------------------------------------------------------ */
  function storageRead(key) {
    try { return window.localStorage.getItem(key); } catch (error) { return null; }
  }
  function storageWrite(key, value) {
    try { window.localStorage.setItem(key, value); return true; } catch (error) { return false; }
  }

  function loadBookmarks() {
    const raw = storageRead(SITE_CONFIG.storageKeys.saved);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        parsed.forEach((id) => { if (typeof id === "string" && entryById.has(id)) state.saved.add(id); });
      }
    } catch (error) {
      storageWrite(SITE_CONFIG.storageKeys.saved, "[]");
    }
  }

  function saveBookmarks() {
    storageWrite(SITE_CONFIG.storageKeys.saved, JSON.stringify(Array.from(state.saved)));
  }

  /* ------------------------------------------------------------------------
     Notifications
     ------------------------------------------------------------------------ */
  function showNotification(message) {
    if (!els.toastRegion) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    els.toastRegion.appendChild(toast);
    while (els.toastRegion.children.length > 3) els.toastRegion.firstElementChild.remove();
    window.setTimeout(() => {
      toast.classList.add("is-leaving");
      window.setTimeout(() => toast.remove(), 350);
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     Artwork (local image with an automatic designed placeholder)
     ------------------------------------------------------------------------ */
  function artworkHTML(entry, eager) {
    const placeholder =
      '<div class="art-ph" aria-hidden="true">' +
        '<span class="art-ph-jp" lang="ja">' + escapeHTML(japaneseOnly(entry.japaneseTitle)) + "</span>" +
        '<span class="art-ph-title">' + escapeHTML(entry.title) + "</span>" +
        '<span class="art-ph-file">' + escapeHTML(entry.coverImage) + "</span>" +
      "</div>";
    const image = SITE_CONFIG.useLocalImages && entry.coverImage
      ? '<img data-art-img src="' + escapeHTML(entry.coverImage) + '" alt="' + escapeHTML(entry.title + " " + entry.type.toLowerCase() + " cover artwork") + '" width="400" height="600" decoding="async" loading="' + (eager ? "eager" : "lazy") + '">'
      : "";
    return '<div class="art">' + image + placeholder + "</div>";
  }

  function bookmarkButtonHTML(entry, extraClass) {
    const saved = state.saved.has(entry.id);
    return '<button type="button" class="bookmark-btn ' + (extraClass || "") + (saved ? " is-saved" : "") + '" data-action="bookmark" data-id="' + escapeHTML(entry.id) +
      '" aria-pressed="' + saved + '" aria-label="' + (saved ? "Remove " : "Save ") + escapeHTML(entry.title) + (saved ? " from" : " to") + ' saved collection">' +
      '<i class="' + (saved ? "fa-solid" : "fa-regular") + ' fa-bookmark" aria-hidden="true"></i></button>';
  }

  function ratingBadgeHTML(entry) {
    const rating = getOverallRating(entry);
    return rating === null ? "" : '<span class="rating-badge" title="My personal rating"><i class="fa-solid fa-star" aria-hidden="true"></i>' + rating.toFixed(1) + "</span>";
  }

  function tagListHTML(list, limit) {
    return list.slice(0, limit).map((tag) => '<li>' + escapeHTML(tag) + "</li>").join("");
  }

  /* ------------------------------------------------------------------------
     Cards
     ------------------------------------------------------------------------ */
  function createCard(entry, index) {
    const credit = entry.type === "Anime" ? entry.studio : entry.author;
    const hoverLines = [credit, entry.status].filter(hasText).map((line) => "<span>" + escapeHTML(line) + "</span>").join("");
    return '<article class="card" data-id="' + escapeHTML(entry.id) + '" style="--i:' + Math.min(index, 12) + '">' +
      '<div class="card-media" data-action="open" data-id="' + escapeHTML(entry.id) + '">' +
        artworkHTML(entry, index < 4) +
        '<div class="card-badges"><span class="badge badge--' + entry.type.toLowerCase() + '">' + escapeHTML(entry.type) + "</span>" +
          (entry.rank ? '<span class="badge badge--rank" title="Rank ' + entry.rank + " in my " + entry.type.toLowerCase() + ' list">#' + pad(entry.rank) + "</span>" : "") + "</div>" +
        bookmarkButtonHTML(entry, "bookmark-btn--card") +
        ratingBadgeHTML(entry) +
        (hoverLines ? '<div class="card-hover" aria-hidden="true">' + hoverLines + "</div>" : "") +
      "</div>" +
      '<div class="card-body">' +
        '<p class="card-meta">' + (isNumber(entry.year) ? "<span>" + entry.year + "</span>" : "") + "</p>" +
        '<h3 class="card-title">' + escapeHTML(entry.title) + "</h3>" +
        '<p class="card-jp" lang="ja">' + escapeHTML(entry.japaneseTitle) + "</p>" +
        '<ul class="tag-list">' + tagListHTML(entry.genres, 3) + "</ul>" +
        '<p class="card-desc">' + escapeHTML(entry.shortDescription) + "</p>" +
        '<button type="button" class="btn btn-ghost btn-sm card-cta" data-action="open" data-id="' + escapeHTML(entry.id) + '"><span>View Details</span><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>' +
      "</div>" +
    "</article>";
  }

  function createFavoriteCard(entry, position, ranked) {
    const lead = position === 0;
    return '<article class="fav-card' + (lead ? " fav-card--lead" : "") + ' reveal" style="--i:' + position + '">' +
      '<div class="fav-media">' + artworkHTML(entry, position === 0) + "</div>" +
      '<div class="fav-shade" aria-hidden="true"></div>' +
      (ranked ? '<span class="fav-rank" aria-hidden="true">' + pad(entry.rank) + "</span>" : "") +
      '<div class="fav-top"><span class="badge badge--' + entry.type.toLowerCase() + '">' + escapeHTML(entry.type) + "</span>" + ratingBadgeHTML(entry) + bookmarkButtonHTML(entry, "bookmark-btn--fav") + "</div>" +
      '<div class="fav-content">' +
        (ranked ? '<p class="visually-hidden">Rank ' + entry.rank + "</p>" : "") +
        '<h3 class="fav-title">' + escapeHTML(entry.title) + "</h3>" +
        '<p class="fav-jp" lang="ja">' + escapeHTML(entry.japaneseTitle) + "</p>" +
        '<ul class="tag-list tag-list--light">' + tagListHTML(entry.genres, 3) + "</ul>" +
        '<p class="fav-pitch">' + escapeHTML(entry.pitch || entry.shortDescription) + "</p>" +
        '<button type="button" class="btn btn-solid btn-sm fav-cta" data-action="open" data-id="' + escapeHTML(entry.id) + '"><span>View Details</span><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>' +
      "</div>" +
    "</article>";
  }

  function createCharacterCard(character) {
    const initial = escapeHTML(String(character.name || "?").charAt(0).toUpperCase());
    const image = SITE_CONFIG.useLocalImages && character.image
      ? '<img data-art-img src="' + escapeHTML(character.image) + '" alt="' + escapeHTML(character.name + " from " + character.series) + '" width="320" height="440" loading="lazy" decoding="async">'
      : "";
    return '<article class="character-card" role="listitem">' +
      '<div class="character-media"><div class="art">' + image +
        '<div class="art-ph" aria-hidden="true"><span class="art-ph-jp" lang="ja">' + escapeHTML(character.japaneseName || "") + '</span><span class="art-ph-initial">' + initial + "</span></div></div></div>" +
      '<div class="character-info">' +
        '<h3 class="character-name">' + escapeHTML(character.name) + "</h3>" +
        (hasText(character.japaneseName) ? '<p class="character-jp" lang="ja">' + escapeHTML(character.japaneseName) + "</p>" : "") +
        '<p class="character-series">' + escapeHTML(character.series) + (hasText(character.role) ? " · " + escapeHTML(character.role) : "") + "</p>" +
        (hasText(character.note) ? '<p class="character-note">' + escapeHTML(character.note) + "</p>" : "") +
      "</div>" +
    "</article>";
  }

  /* ------------------------------------------------------------------------
     Search, filter and sort
     ------------------------------------------------------------------------ */
  function searchCollection(list, query) {
    const tokens = normalizeText(query).split(" ").filter(Boolean);
    if (!tokens.length) return list;
    return list.filter((entry) => tokens.every((token) => entry.searchText.includes(token)));
  }

  function filterCollection() {
    const filtered = entries.filter((entry) => {
      if (state.type === "Anime" || state.type === "Manga") {
        if (entry.type !== state.type) return false;
      } else if (state.type === "favorites" && !entry.favorite) {
        return false;
      }
      if (state.genre !== "all" && !entry.genres.includes(state.genre)) return false;
      if (state.theme && !entry.themes.includes(state.theme)) return false;
      return true;
    });
    return searchCollection(filtered, state.query);
  }

  function sortCollection(list, sortKey) {
    const copy = list.slice();
    const byTitle = (a, b) => a.title.localeCompare(b.title, "en", { sensitivity: "base" });
    const numeric = (getter, direction) => (a, b) => {
      const x = getter(a);
      const y = getter(b);
      if (x === null && y === null) return a.order - b.order;
      if (x === null) return 1;
      if (y === null) return -1;
      return (x - y) * direction || a.order - b.order;
    };
    const rating = (entry) => getOverallRating(entry);
    const year = (entry) => (isNumber(entry.year) ? entry.year : null);
    switch (sortKey) {
      case "rating-desc": return copy.sort(numeric(rating, -1));
      case "rating-asc": return copy.sort(numeric(rating, 1));
      case "title-asc": return copy.sort(byTitle);
      case "title-desc": return copy.sort((a, b) => byTitle(b, a));
      case "year-desc": return copy.sort(numeric(year, -1));
      case "year-asc": return copy.sort(numeric(year, 1));
      default:
        return copy.sort((a, b) => {
          const rankA = isNumber(a.rank) ? a.rank : 999;
          const rankB = isNumber(b.rank) ? b.rank : 999;
          const typeA = a.type === "Anime" ? 0 : 1;
          const typeB = b.type === "Anime" ? 0 : 1;
          return rankA - rankB || typeA - typeB || a.order - b.order;
        });
    }
  }

  function filtersAreActive() {
    return Boolean(state.query.trim()) || state.type !== "all" || state.genre !== "all" || state.sort !== "default" || Boolean(state.theme);
  }

  function renderCollection() {
    state.filtered = sortCollection(filterCollection(), state.sort);
    const grid = els.collectionGrid;
    grid.dataset.view = state.view;
    grid.innerHTML = state.filtered.map(createCard).join("");
    grid.hidden = state.filtered.length === 0;
    els.emptyState.hidden = state.filtered.length > 0;
    els.resultCount.textContent = state.filtered.length === entries.length
      ? "Showing all " + entries.length + " titles"
      : "Showing " + state.filtered.length + " of " + entries.length + " titles";
    els.resetButtons.forEach((button) => { button.disabled = !filtersAreActive() && button.closest("#emptyState") === null; });
    if (state.theme && THEMES[state.theme]) {
      els.activeTheme.hidden = false;
      $(".active-theme-label", els.activeTheme).textContent = THEMES[state.theme].label;
    } else {
      els.activeTheme.hidden = true;
    }
    $$("[data-filter]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.filter === state.type)));
    $$(".view-toggle [data-view]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.view === state.view)));
  }

  function buildGenreOptions() {
    const genres = Array.from(new Set(entries.flatMap((entry) => entry.genres))).sort((a, b) => a.localeCompare(b));
    els.genreSelect.innerHTML = '<option value="all">All genres</option>' + genres.map((genre) => {
      const count = entries.filter((entry) => entry.genres.includes(genre)).length;
      return '<option value="' + escapeHTML(genre) + '">' + escapeHTML(genre) + " (" + count + ")</option>";
    }).join("");
  }

  function buildSortOptions() {
    const options = [["default", "Default Order"]];
    if (hasRatings) options.push(["rating-desc", "Highest Rated"], ["rating-asc", "Lowest Rated"]);
    options.push(["title-asc", "Alphabetical A–Z"], ["title-desc", "Alphabetical Z–A"], ["year-desc", "Newest Release"], ["year-asc", "Oldest Release"]);
    els.sortSelect.innerHTML = options.map((option) => '<option value="' + option[0] + '">' + option[1] + "</option>").join("");
  }

  function resetFilters() {
    state.query = "";
    state.type = "all";
    state.genre = "all";
    state.sort = "default";
    state.theme = null;
    els.searchInput.value = "";
    els.genreSelect.value = "all";
    els.sortSelect.value = "default";
    renderCollection();
  }

  function applyThemeFilter(key) {
    if (!THEMES[key]) return;
    state.theme = key;
    state.type = "all";
    state.genre = "all";
    state.query = "";
    els.searchInput.value = "";
    els.genreSelect.value = "all";
    renderCollection();
    scrollToSection("collection");
  }

  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
  }

  /* ------------------------------------------------------------------------
     Favourites, characters, themes and statistics
     ------------------------------------------------------------------------ */
  function renderFavorites() {
    const section = $("#favorites");
    const types = ["Anime", "Manga"].filter((type) => entries.some((entry) => entry.favorite && entry.type === type));
    if (!types.length) { section.hidden = true; return; }
    if (!types.includes(state.favoriteType)) state.favoriteType = types[0];
    const rankOf = (entry) => (isNumber(entry.rank) ? entry.rank : 999);
    const list = entries.filter((entry) => entry.favorite && entry.type === state.favoriteType)
      .sort((a, b) => rankOf(a) - rankOf(b) || a.order - b.order).slice(0, 5);
    const ranked = list.every((entry) => isNumber(entry.rank));
    els.favoriteTabs.hidden = types.length < 2;
    els.favoriteTabs.innerHTML = types.map((type) =>
      '<button type="button" class="tab" data-action="favorite-tab" data-type="' + type + '" aria-pressed="' + (type === state.favoriteType) + '">' +
      '<i class="fa-solid ' + (type === "Anime" ? "fa-film" : "fa-book-open") + '" aria-hidden="true"></i>' + type + "</button>").join("");
    els.favoritesGrid.dataset.count = String(list.length);
    els.favoritesGrid.innerHTML = list.map((entry, index) => createFavoriteCard(entry, index, ranked)).join("");
    els.favoritesNote.textContent = ranked
      ? "My " + list.length + " highest-ranked " + state.favoriteType.toLowerCase() + " titles, in order."
      : "A featured selection of my favourite " + state.favoriteType.toLowerCase() + " titles.";
    observeReveals(els.favoritesGrid);
  }

  function renderCharacters() {
    const characters = entries.flatMap((entry) => entry.favoriteCharacters.map((character) => Object.assign({ series: entry.title }, character)));
    if (!characters.length) { els.charactersSection.hidden = true; return; }
    els.charactersSection.hidden = false;
    els.characterTrack.innerHTML = characters.map(createCharacterCard).join("");
    updateCharacterArrows();
  }

  function updateCharacterArrows() {
    const track = els.characterTrack;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth - 2;
    const prev = $("[data-action='char-prev']");
    const next = $("[data-action='char-next']");
    if (prev) prev.disabled = track.scrollLeft <= 2;
    if (next) next.disabled = track.scrollLeft >= max;
  }

  function scrollCharacters(direction) {
    const track = els.characterTrack;
    track.scrollBy({ left: direction * Math.max(260, track.clientWidth * 0.8), behavior: reduceMotion.matches ? "auto" : "smooth" });
  }

  function renderThemes() {
    const rankOf = (entry) => (isNumber(entry.rank) ? entry.rank : 999);
    const blocks = Object.keys(THEMES).map((key) => ({
      key, def: THEMES[key],
      related: entries.filter((entry) => entry.themes.includes(key)).sort((a, b) => rankOf(a) - rankOf(b) || a.order - b.order)
    })).filter((block) => block.related.length);
    if (!blocks.length) { $("#themes").hidden = true; return; }
    els.themesGrid.innerHTML = blocks.map((block, index) => {
      const chips = block.related.slice(0, 4).map((entry) =>
        '<li><button type="button" class="chip" data-action="open" data-id="' + escapeHTML(entry.id) + '">' + escapeHTML(entry.title) + '<small>' + escapeHTML(entry.type) + "</small></button></li>").join("");
      const extra = block.related.length - 4;
      return '<article class="theme-card reveal" style="--i:' + index + '">' +
        '<div class="theme-head"><span class="theme-icon" aria-hidden="true"><i class="fa-solid ' + block.def.icon + '"></i></span><span class="theme-no" aria-hidden="true">' + pad(index + 1) + "</span></div>" +
        '<h3 class="theme-title">' + escapeHTML(block.def.label) + "</h3>" +
        '<p class="theme-jp" lang="ja">' + escapeHTML(block.def.japanese) + "</p>" +
        '<p class="theme-text">' + escapeHTML(block.def.text) + "</p>" +
        '<ul class="chip-list">' + chips + (extra > 0 ? '<li class="chip-more">+' + extra + " more</li>" : "") + "</ul>" +
        '<button type="button" class="theme-link" data-action="theme" data-theme="' + block.key + '">Explore ' + block.related.length + ' titles<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>' +
      "</article>";
    }).join("");
    observeReveals(els.themesGrid);
  }

  function updateStatistics() {
    const count = (predicate) => entries.filter(predicate).length;
    const rated = entries.map(getOverallRating).filter((value) => value !== null);
    const setValue = (id, value, decimals) => {
      const element = document.getElementById(id);
      if (!element) return;
      element.dataset.target = String(value);
      element.dataset.decimals = String(decimals || 0);
    };
    setValue("statAnime", count((entry) => entry.type === "Anime"));
    setValue("statManga", count((entry) => entry.type === "Manga"));
    setValue("statFavorites", count((entry) => entry.favorite));
    const ratingValue = document.getElementById("statRating");
    const ratingNote = document.getElementById("statRatingNote");
    if (rated.length) {
      setValue("statRating", rated.reduce((sum, value) => sum + value, 0) / rated.length, 1);
      if (ratingNote) ratingNote.textContent = "Average of " + rated.length + " rated titles";
    } else {
      delete ratingValue.dataset.target;
      ratingValue.textContent = "—";
      if (ratingNote) ratingNote.textContent = "No ratings added yet";
    }
  }

  /* ------------------------------------------------------------------------
     Dialog helpers (native <dialog>) with animated closing and scroll lock
     ------------------------------------------------------------------------ */
  let lastFocused = null;

  function updateScrollLock() {
    const locked = els.detailsModal.open || els.savedModal.open || document.body.classList.contains("menu-open");
    const gap = window.innerWidth - document.documentElement.clientWidth;
    if (locked && !document.body.classList.contains("is-locked")) document.documentElement.style.setProperty("--scrollbar-gap", Math.max(gap, 0) + "px");
    document.body.classList.toggle("is-locked", locked);
  }

  function openDialog(dialog, trigger) {
    if (!dialog.open) {
      lastFocused = trigger || document.activeElement;
      dialog.classList.remove("is-closing");
      dialog.showModal();
      updateScrollLock();
    }
  }

  function closeDialog(dialog, options) {
    const settings = Object.assign({ immediate: false, restoreFocus: true }, options);
    if (!dialog.open) return;
    const finish = () => {
      if (!dialog.open) return;
      dialog.classList.remove("is-closing");
      dialog.close();
      updateScrollLock();
      if (settings.restoreFocus && lastFocused && document.contains(lastFocused)) lastFocused.focus({ preventScroll: true });
    };
    if (settings.immediate || reduceMotion.matches) { finish(); return; }
    if (dialog.classList.contains("is-closing")) return;
    dialog.classList.add("is-closing");
    dialog.addEventListener("animationend", (event) => { if (event.target === dialog) finish(); });
    window.setTimeout(finish, 420);
  }

  /* ------------------------------------------------------------------------
     Details modal
     ------------------------------------------------------------------------ */
  function metaRowsHTML(entry) {
    const rows = [["Type", entry.type]];
    if (isNumber(entry.year)) rows.push(["Year", entry.year]);
    rows.push([entry.type === "Anime" ? "Original creator" : "Author", entry.author]);
    rows.push(["Studio", entry.studio], ["Episodes", entry.episodes], ["Chapters", entry.chapters], ["Volumes", entry.volumes], ["Status", entry.status]);
    return rows.filter((row) => hasText(row[1])).map((row) => "<div><dt>" + row[0] + "</dt><dd>" + escapeHTML(row[1]) + "</dd></div>").join("");
  }

  function ratingBarsHTML(entry) {
    const labels = [["story", "Story"], ["characters", "Characters"], ["worldbuilding", "Worldbuilding"],
      ["visuals", entry.type === "Anime" ? "Art and Animation" : "Artwork"], ["emotionalImpact", "Emotional Impact"], ["enjoyment", "Overall Enjoyment"]];
    const rows = labels.filter((item) => isNumber(entry.ratings[item[0]]));
    if (!rows.length) return "";
    return '<section class="rating-block" aria-label="My ratings"><h3 class="modal-subhead">My Ratings</h3>' + rows.map((item) => {
      const value = Math.max(0, Math.min(10, entry.ratings[item[0]]));
      return '<div class="rating-row"><div class="rating-label"><span>' + item[1] + '</span><span class="rating-number">' + value.toFixed(1) +
        ' / 10</span></div><div class="rating-track" role="img" aria-label="' + item[1] + " " + value.toFixed(1) + ' out of 10"><span style="--value:' + value * 10 + '%"></span></div></div>';
    }).join("") + "</section>";
  }

  function buildDetailsHTML(entry) {
    const rating = getOverallRating(entry);
    const draftTag = SITE_CONFIG.showDraftNotices && entry.reviewStatus !== "confirmed"
      ? '<span class="draft-tag" title="Suggested wording. Edit it so it reflects your own opinion.">Draft wording</span>' : "";
    const themeChips = entry.themes.filter((key) => THEMES[key]).map((key) => '<li>' + escapeHTML(THEMES[key].label) + "</li>").join("");
    const characters = entry.favoriteCharacters.length
      ? '<ul class="profile-list">' + entry.favoriteCharacters.map((character) =>
          '<li class="profile"><span class="profile-initial" aria-hidden="true">' + escapeHTML(String(character.name || "?").charAt(0)) + '</span><span><strong>' +
          escapeHTML(character.name) + "</strong>" + (hasText(character.role) ? "<small>" + escapeHTML(character.role) + "</small>" : "") + "</span></li>").join("") + "</ul>"
      : "";
    const sections = [
      ["Synopsis", entry.synopsis ? "<p>" + escapeHTML(entry.synopsis) + "</p>" : "", ""],
      ["Why I Love It", entry.personalOpinion ? "<p>" + escapeHTML(entry.personalOpinion) + "</p>" : "", draftTag],
      ["Story and Writing", entry.storyAnalysis ? "<p>" + escapeHTML(entry.storyAnalysis) + "</p>" : "", ""],
      ["Characters", entry.characterAnalysis ? "<p>" + escapeHTML(entry.characterAnalysis) + "</p>" : "", ""],
      ["Themes and Philosophy", (entry.philosophy ? "<p>" + escapeHTML(entry.philosophy) + "</p>" : "") + (themeChips ? '<ul class="tag-list tag-list--modal">' + themeChips + "</ul>" : ""), ""],
      [entry.type === "Anime" ? "Art and Animation" : "Artwork and Style", entry.visualAnalysis ? "<p>" + escapeHTML(entry.visualAnalysis) + "</p>" : "", ""],
      ["Favorite Characters", characters, ""],
      ["Personal Verdict", entry.verdict ? "<p>" + escapeHTML(entry.verdict) + "</p>" : "", draftTag]
    ].filter((section) => section[1]);
    let number = 0;
    const sectionHTML = sections.map((section) => {
      number += 1;
      return '<section class="modal-section"><h3><span class="section-no">' + pad(number) + "</span>" + section[0] + section[2] + "</h3>" + section[1] + "</section>";
    }).join("");
    const spoilers = entry.spoilers
      ? '<details class="spoiler-box"><summary>Spoiler section <small>Contains major plot details</small></summary><p>' + escapeHTML(entry.spoilers) + "</p></details>" : "";
    const alternatives = entry.alternativeTitles.length ? '<p class="modal-alt"><span>Also known as</span> ' + escapeHTML(entry.alternativeTitles.join(" · ")) + "</p>" : "";
    return '<div class="modal-grid">' +
      '<aside class="modal-side">' +
        '<div class="modal-poster">' + artworkHTML(entry, true) +
          '<div class="card-badges"><span class="badge badge--' + entry.type.toLowerCase() + '">' + escapeHTML(entry.type) + "</span>" +
          (entry.rank ? '<span class="badge badge--rank">#' + pad(entry.rank) + "</span>" : "") + "</div></div>" +
        (rating !== null ? '<p class="overall-rating"><i class="fa-solid fa-star" aria-hidden="true"></i><strong>' + rating.toFixed(1) + '</strong><span>/ 10 · my personal rating</span></p>' : "") +
        '<button type="button" class="btn btn-ghost btn-block bookmark-wide" data-action="bookmark" data-id="' + escapeHTML(entry.id) + '" aria-pressed="false"><i class="fa-regular fa-bookmark" aria-hidden="true"></i><span class="btn-label">Save to collection</span></button>' +
        '<dl class="meta-list">' + metaRowsHTML(entry) + "</dl>" +
      "</aside>" +
      '<div class="modal-main">' +
        '<p class="eyebrow">' + escapeHTML(entry.type) + (isNumber(entry.year) ? " · " + entry.year : "") + "</p>" +
        '<h2 class="modal-title" id="modalTitle" tabindex="-1">' + escapeHTML(entry.title) + "</h2>" +
        '<p class="modal-jp" lang="ja">' + escapeHTML(entry.japaneseTitle) + "</p>" + alternatives +
        '<ul class="tag-list tag-list--modal">' + tagListHTML(entry.genres, 8) + "</ul>" +
        ratingBarsHTML(entry) + sectionHTML + spoilers +
      "</div></div>";
  }

  function modalNavigationList() {
    return state.filtered.some((entry) => entry.id === state.modalId) ? state.filtered : sortCollection(entries, "default");
  }

  function renderModal(entry) {
    els.modalBody.innerHTML = buildDetailsHTML(entry);
    const list = modalNavigationList();
    const position = list.findIndex((item) => item.id === entry.id);
    els.modalCounter.textContent = pad(position + 1) + " / " + pad(list.length);
    $$("[data-action='modal-prev'], [data-action='modal-next']").forEach((button) => { button.disabled = list.length < 2; });
    els.detailsModal.querySelector(".modal-scroll").scrollTop = 0;
    syncBookmarkButtons();
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => els.modalBody.classList.add("is-ready")));
  }

  function openDetailsModal(id, trigger) {
    const entry = entryById.get(id);
    if (!entry) return;
    state.modalId = id;
    els.modalBody.classList.remove("is-ready");
    const origin = els.savedModal.open ? els.savedToggle : trigger;
    if (els.savedModal.open) closeDialog(els.savedModal, { immediate: true, restoreFocus: false });
    renderModal(entry);
    openDialog(els.detailsModal, origin || lastFocused);
  }

  function stepModal(direction) {
    const list = modalNavigationList();
    if (list.length < 2) return;
    const position = list.findIndex((item) => item.id === state.modalId);
    const next = list[(position + direction + list.length) % list.length];
    state.modalId = next.id;
    els.modalBody.classList.remove("is-ready");
    renderModal(next);
    const title = $("#modalTitle");
    if (title) title.focus({ preventScroll: true });
  }

  function closeDetailsModal() {
    closeDialog(els.detailsModal);
  }

  /* ------------------------------------------------------------------------
     Bookmarks and the saved collection
     ------------------------------------------------------------------------ */
  function syncBookmarkButtons() {
    els.savedCount.textContent = String(state.saved.size);
    els.savedCount.hidden = state.saved.size === 0;
    els.savedToggle.setAttribute("aria-label", "Open saved collection, " + state.saved.size + (state.saved.size === 1 ? " title saved" : " titles saved"));
    $$("[data-action='bookmark']").forEach((button) => {
      const entry = entryById.get(button.dataset.id);
      if (!entry) return;
      const saved = state.saved.has(entry.id);
      button.classList.toggle("is-saved", saved);
      button.setAttribute("aria-pressed", String(saved));
      const icon = $("i", button);
      if (icon) icon.className = (saved ? "fa-solid" : "fa-regular") + " fa-bookmark";
      const label = $(".btn-label", button);
      if (label) label.textContent = saved ? "Saved" : "Save to collection";
      else button.setAttribute("aria-label", (saved ? "Remove " : "Save ") + entry.title + (saved ? " from" : " to") + " saved collection");
    });
  }

  function toggleBookmark(id, sourceButton) {
    const entry = entryById.get(id);
    if (!entry) return;
    if (state.saved.has(id)) {
      state.saved.delete(id);
      showNotification("Removed from your saved collection.");
    } else {
      state.saved.add(id);
      showNotification("Added to your saved collection.");
    }
    saveBookmarks();
    syncBookmarkButtons();
    if (els.savedModal.open) renderSaved();
    if (sourceButton) {
      sourceButton.classList.remove("pulse");
      void sourceButton.offsetWidth;
      sourceButton.classList.add("pulse");
    }
  }

  function renderSaved() {
    const saved = Array.from(state.saved).map((id) => entryById.get(id)).filter(Boolean);
    els.savedTitleCount.textContent = saved.length ? "(" + saved.length + ")" : "";
    if (!saved.length) {
      els.savedList.innerHTML = '<li class="saved-empty"><i class="fa-regular fa-bookmark" aria-hidden="true"></i><p>Your saved collection is empty.</p><span>Use the bookmark icon on any title to keep it here. Saved titles stay in this browser.</span></li>';
      return;
    }
    els.savedList.innerHTML = saved.map((entry) =>
      '<li class="saved-item"><div class="saved-thumb">' + artworkHTML(entry, false) + "</div>" +
      '<div class="saved-info"><span class="badge badge--' + entry.type.toLowerCase() + '">' + escapeHTML(entry.type) + "</span><strong>" + escapeHTML(entry.title) + "</strong>" +
      '<span lang="ja">' + escapeHTML(entry.japaneseTitle) + "</span></div>" +
      '<div class="saved-actions"><button type="button" class="btn btn-ghost btn-sm" data-action="open" data-id="' + escapeHTML(entry.id) + '">Details</button>' +
      '<button type="button" class="icon-btn" data-action="bookmark" data-id="' + escapeHTML(entry.id) + '" aria-label="Remove ' + escapeHTML(entry.title) + ' from saved collection"><i class="fa-solid fa-bookmark" aria-hidden="true"></i></button></div></li>').join("");
  }

  function openSavedModal(trigger) {
    renderSaved();
    openDialog(els.savedModal, trigger);
  }

  function renderCollage() {
    const collage = $("#collage");
    if (!collage) return;
    const picks = sortCollection(entries.filter((entry) => entry.favorite), "default").slice(0, 3);
    $$(".collage-panel", collage).forEach((panel, index) => {
      if (picks[index]) panel.innerHTML = artworkHTML(picks[index], false);
    });
  }

  /* ------------------------------------------------------------------------
     Navigation
     ------------------------------------------------------------------------ */
  function initializeNavigation() {
    const toggle = els.navToggle;
    const nav = els.mainNav;

    function setMenu(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      updateScrollLock();
    }

    toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (event) => { if (event.target.closest("a")) setMenu(false); });
    document.addEventListener("click", (event) => {
      if (nav.classList.contains("is-open") && !nav.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
    });
    window.addEventListener("resize", () => { if (window.innerWidth > 760 && nav.classList.contains("is-open")) setMenu(false); });

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        els.header.classList.toggle("is-scrolled", window.scrollY > 10);
        els.backToTop.classList.toggle("is-visible", window.scrollY > 700);
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    els.searchToggle.addEventListener("click", () => {
      setMenu(false);
      scrollToSection("collection");
      window.setTimeout(() => els.searchInput.focus({ preventScroll: true }), reduceMotion.matches ? 0 : 550);
    });
    els.savedToggle.addEventListener("click", () => { setMenu(false); openSavedModal(els.savedToggle); });
    els.backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" }));
  }

  /* ------------------------------------------------------------------------
     Hero slideshow (only active when local hero images exist)
     ------------------------------------------------------------------------ */
  function initializeHeroSlider() {
    const hero = $("#hero");
    const stage = $("#heroSlides");
    const controls = $("#heroControls");
    if (!hero || !SITE_CONFIG.useLocalImages || !SITE_CONFIG.heroSlides.length) return;

    const preload = (slide) => new Promise((resolve) => {
      const image = new Image();
      image.onload = () => resolve(slide);
      image.onerror = () => resolve(null);
      image.src = slide.src;
    });

    Promise.all(SITE_CONFIG.heroSlides.map(preload)).then((results) => {
      const slides = results.filter(Boolean);
      if (!slides.length) return;
      stage.innerHTML = slides.map((slide, index) =>
        '<figure class="hero-slide' + (index === 0 ? " is-active" : "") + '" data-index="' + index + '"' + (index === 0 ? "" : ' aria-hidden="true"') + ">" +
        '<img src="' + escapeHTML(slide.src) + '" alt="' + escapeHTML(slide.alt || "") + '" decoding="async"' + (index === 0 ? ' fetchpriority="high"' : ' loading="lazy"') + "></figure>").join("");
      hero.classList.add("has-slides");
      if (slides.length < 2) return;

      const counter = $("#heroCounter");
      const playToggle = $("#heroToggle");
      const dots = $("#heroDots");
      const figures = $$(".hero-slide", stage);
      let current = 0;
      let playing = !reduceMotion.matches;
      let timer = null;

      dots.innerHTML = slides.map((_, index) => '<button type="button" class="hero-dot' + (index === 0 ? " is-active" : "") + '" data-slide="' + index + '" aria-label="Show slide ' + (index + 1) + ' of ' + slides.length + '"' + (index === 0 ? ' aria-current="true"' : "") + "></button>").join("");
      controls.hidden = false;

      function show(index) {
        current = (index + slides.length) % slides.length;
        figures.forEach((figure, i) => {
          figure.classList.toggle("is-active", i === current);
          if (i === current) figure.removeAttribute("aria-hidden"); else figure.setAttribute("aria-hidden", "true");
        });
        $$(".hero-dot", dots).forEach((dot, i) => {
          dot.classList.toggle("is-active", i === current);
          if (i === current) dot.setAttribute("aria-current", "true"); else dot.removeAttribute("aria-current");
        });
        counter.textContent = pad(current + 1) + " / " + pad(slides.length);
      }

      function stopTimer() { window.clearInterval(timer); timer = null; }
      function startTimer() {
        stopTimer();
        if (playing && !document.hidden) timer = window.setInterval(() => show(current + 1), SITE_CONFIG.heroInterval);
      }
      function restartTimer() { if (playing) startTimer(); }
      function updateToggle() {
        playToggle.setAttribute("aria-label", playing ? "Pause slideshow" : "Play slideshow");
        $("i", playToggle).className = "fa-solid " + (playing ? "fa-pause" : "fa-play");
      }

      controls.addEventListener("click", (event) => {
        const button = event.target.closest("button");
        if (!button) return;
        if (button.dataset.slide !== undefined) show(Number(button.dataset.slide));
        else if (button.id === "heroPrev") show(current - 1);
        else if (button.id === "heroNext") show(current + 1);
        else if (button.id === "heroToggle") { playing = !playing; updateToggle(); }
        restartTimer();
        if (!playing) stopTimer();
      });

      let touchStart = null;
      hero.addEventListener("touchstart", (event) => { touchStart = event.changedTouches[0].clientX; }, { passive: true });
      hero.addEventListener("touchend", (event) => {
        if (touchStart === null) return;
        const distance = event.changedTouches[0].clientX - touchStart;
        touchStart = null;
        if (Math.abs(distance) > 50) { show(current + (distance < 0 ? 1 : -1)); restartTimer(); }
      }, { passive: true });

      document.addEventListener("visibilitychange", () => { if (document.hidden) stopTimer(); else startTimer(); });
      show(0);
      updateToggle();
      startTimer();
    });
  }

  /* ------------------------------------------------------------------------
     Scroll animations and statistics
     ------------------------------------------------------------------------ */
  let revealObserver = null;

  function observeReveals(root) {
    const targets = $$(".reveal:not(.is-visible)", root || document);
    if (!revealObserver) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }
    targets.forEach((target) => revealObserver.observe(target));
  }

  function animateValue(element) {
    const target = Number(element.dataset.target);
    const decimals = Number(element.dataset.decimals || 0);
    if (!Number.isFinite(target)) return;
    if (reduceMotion.matches) { element.textContent = target.toFixed(decimals); return; }
    const duration = 1400;
    const start = performance.now();
    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = (target * eased).toFixed(decimals);
      if (progress < 1) window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }

  function initializeAnimations() {
    if ("IntersectionObserver" in window && !reduceMotion.matches) {
      revealObserver = new IntersectionObserver((records) => {
        records.forEach((record) => {
          if (record.isIntersecting) { record.target.classList.add("is-visible"); revealObserver.unobserve(record.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      document.documentElement.classList.add("reveal-ready");
    }
    observeReveals(document);

    const statValues = $$(".stat-value[data-target]");
    if ("IntersectionObserver" in window && !reduceMotion.matches) {
      const statObserver = new IntersectionObserver((records) => {
        records.forEach((record) => {
          if (record.isIntersecting) { animateValue(record.target); statObserver.unobserve(record.target); }
        });
      }, { threshold: 0.6 });
      statValues.forEach((element) => statObserver.observe(element));
    } else {
      statValues.forEach(animateValue);
    }
  }

  /* ------------------------------------------------------------------------
     Events
     ------------------------------------------------------------------------ */
  function debounce(callback, delay) {
    let timer = null;
    return (...args) => { window.clearTimeout(timer); timer = window.setTimeout(() => callback(...args), delay); };
  }

  function handleClick(event) {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;
    const id = target.dataset.id;
    switch (action) {
      case "open": {
        const origin = els.savedModal.open ? els.savedToggle : (target.classList.contains("card-media") ? $(".card-cta", target.closest(".card")) : target);
        openDetailsModal(id, origin);
        break;
      }
      case "bookmark": toggleBookmark(id, target); break;
      case "theme": applyThemeFilter(target.dataset.theme); break;
      case "clear-theme": state.theme = null; renderCollection(); break;
      case "reset": resetFilters(); break;
      case "favorite-tab": state.favoriteType = target.dataset.type; renderFavorites(); break;
      case "modal-close": closeDetailsModal(); break;
      case "modal-prev": stepModal(-1); break;
      case "modal-next": stepModal(1); break;
      case "saved-close": closeDialog(els.savedModal); break;
      case "char-prev": scrollCharacters(-1); break;
      case "char-next": scrollCharacters(1); break;
      default: break;
    }
  }

  function initializeEvents() {
    document.addEventListener("click", handleClick);

    els.searchInput.addEventListener("input", debounce(() => { state.query = els.searchInput.value; renderCollection(); }, 120));
    els.genreSelect.addEventListener("change", () => { state.genre = els.genreSelect.value; renderCollection(); });
    els.sortSelect.addEventListener("change", () => { state.sort = els.sortSelect.value; renderCollection(); });
    $$("[data-filter]").forEach((button) => button.addEventListener("click", () => { state.type = button.dataset.filter; renderCollection(); }));
    $$(".view-toggle [data-view]").forEach((button) => button.addEventListener("click", () => {
      state.view = button.dataset.view;
      storageWrite(SITE_CONFIG.storageKeys.view, state.view);
      renderCollection();
    }));

    [els.detailsModal, els.savedModal].forEach((dialog) => {
      dialog.addEventListener("cancel", (event) => { event.preventDefault(); closeDialog(dialog); });
      dialog.addEventListener("click", (event) => { if (event.target === dialog) closeDialog(dialog); });
      dialog.addEventListener("close", updateScrollLock);
    });
    els.detailsModal.addEventListener("keydown", (event) => {
      if (event.target.closest("input, select, textarea") || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowLeft") { event.preventDefault(); stepModal(-1); }
      if (event.key === "ArrowRight") { event.preventDefault(); stepModal(1); }
    });

    if (els.characterTrack) {
      els.characterTrack.addEventListener("scroll", () => window.requestAnimationFrame(updateCharacterArrows), { passive: true });
      els.characterTrack.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") { event.preventDefault(); scrollCharacters(1); }
        if (event.key === "ArrowLeft") { event.preventDefault(); scrollCharacters(-1); }
      });
      window.addEventListener("resize", debounce(updateCharacterArrows, 150));
    }

    document.addEventListener("load", (event) => {
      const image = event.target;
      if (image.matches && image.matches("img[data-art-img]")) image.closest(".art").classList.add("has-image");
    }, true);
    document.addEventListener("error", (event) => {
      const image = event.target;
      if (image.matches && image.matches("img[data-art-img]")) image.remove();
    }, true);
  }

  /* ------------------------------------------------------------------------
     Falling petals (same effect as the rest of the site)
     ------------------------------------------------------------------------ */
  function initializeSakura() {
    const canvas = document.getElementById("sakura");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    const palette = [["#ff7d95", "#c8102e"], ["#ff4d6d", "#a30b27"], ["#e8294d", "#7d0a1f"], ["#ff9aae", "#dc143c"]];
    let width = 0;
    let height = 0;
    let petals = [];
    const rand = (min, max) => min + Math.random() * (max - min);

    class Petal {
      constructor(scatter) { this.reset(scatter); }
      reset(scatter) {
        const fromLeft = Math.random() < 0.5;
        this.dir = fromLeft ? 1 : -1;
        this.size = rand(7, 15);
        this.x = scatter ? rand(0, width) : (fromLeft ? -30 : width + 30);
        this.y = scatter ? rand(-20, height) : rand(-20, height * 0.85);
        this.speedX = rand(0.5, 1.5) * this.dir;
        this.speedY = rand(0.25, 0.8);
        this.angle = rand(0, Math.PI * 2);
        this.spin = rand(-0.02, 0.02);
        this.flip = rand(0, Math.PI * 2);
        this.flipSpeed = rand(0.01, 0.035);
        this.sway = rand(0.4, 1.2);
        this.phase = rand(0, Math.PI * 2);
        this.alpha = rand(0.45, 0.85);
        const colors = palette[Math.floor(Math.random() * palette.length)];
        const gradient = ctx.createLinearGradient(0, -this.size, 0, this.size);
        gradient.addColorStop(0, colors[0]);
        gradient.addColorStop(1, colors[1]);
        this.fill = gradient;
      }
      update(time, step) {
        this.x += this.speedX * step;
        this.y += (this.speedY + Math.sin(time * 0.0012 + this.phase) * this.sway * 0.5) * step;
        this.angle += this.spin * step;
        this.flip += this.flipSpeed * step;
        if (this.x < -50 || this.x > width + 50 || this.y > height + 40) this.reset(false);
      }
      draw() {
        const s = this.size;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.scale(1, Math.max(0.25, Math.abs(Math.cos(this.flip))));
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.fill;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.9);
        ctx.bezierCurveTo(s, s * 0.4, s * 0.8, -s * 0.8, s * 0.18, -s);
        ctx.lineTo(0, -s * 0.76);
        ctx.lineTo(-s * 0.18, -s);
        ctx.bezierCurveTo(-s * 0.8, -s * 0.8, -s, s * 0.4, 0, s * 0.9);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(Math.min(34, Math.max(12, width / 40)));
      petals = Array.from({ length: count }, () => new Petal(true));
    }

    let last = performance.now();
    function frame(now) {
      const step = Math.min((now - last) / 16.67, 3);
      last = now;
      ctx.clearRect(0, 0, width, height);
      petals.forEach((petal) => { petal.update(now, step); petal.draw(); });
      window.requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", debounce(resize, 200));
    if (reduceMotion.matches) petals.forEach((petal) => petal.draw());
    else window.requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------------
     Start
     ------------------------------------------------------------------------ */
  function init() {
    loadBookmarks();
    state.view = storageRead(SITE_CONFIG.storageKeys.view) === "list" ? "list" : "grid";
    const typeParam = (new URLSearchParams(window.location.search).get("type") || "").toLowerCase();
    const typeMap = { anime: "Anime", manga: "Manga", favorites: "favorites", favourites: "favorites" };
    if (typeMap[typeParam]) state.type = typeMap[typeParam];
    buildGenreOptions();
    buildSortOptions();
    updateStatistics();
    renderFavorites();
    renderCharacters();
    renderThemes();
    renderCollection();
    renderCollage();
    syncBookmarkButtons();
    initializeNavigation();
    initializeHeroSlider();
    initializeAnimations();
    initializeEvents();
    initializeSakura();
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  init();
})();
