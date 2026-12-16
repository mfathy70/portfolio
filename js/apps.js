/* ============================================================
 *  EDIT THIS FILE ONLY — everything on the page comes from here.
 *  Replace "yourname" with your GitHub username.
 * ============================================================ */

window.PROFILE = {
  name: "Mohamed Fathy",
  role: "Software Developer",
  photo: "",                  // optional portrait, e.g. "assets/me.jpg" (a transparent PNG stands out of the circle); empty hides it
  bio: "I build cross-platform mobile apps with Flutter and web platforms with Laravel and React. Everything below is live — tap “Try live” to use it right in your browser.",
  aboutSub: "Flutter developer with a Laravel backend · Port Said, Egypt · open to remote and relocation",
  // **text** is shown in bold white
  about:
    "I'm a software developer with **4+ years** shipping cross-platform apps for iOS, Android and the web. At Faradah Technology I built **Rwa**, a fintech app, end to end in Flutter — from the first screen to its production release.\n\nI also build and maintain Laravel APIs for **Sawaqif**, a digital waqf marketplace, and web platforms like **Top Ten**. Before that I led the three connected Flutter apps of **Super Be's** delivery platform and worked remotely with a Netherlands-based team on **Cabby**.\n\nBecause I work on both the mobile and backend layers, I can take a feature from the database to the screen without waiting on anyone.",
  // Shown as a timeline beside the About text (newest first)
  experience: [
    { when: "Jan 2025 – Present", title: "Flutter & Laravel Developer", where: "Faradah Technology · Riyadh", text: "Built Rwa end to end; Laravel APIs for Sawaqif; Top Ten platform." },
    { when: "Mar 2024 – Sep 2024", title: "Flutter Developer (Remote)", where: "Achieve.nl · Rotterdam", text: "Developed and maintained Cabby, a car rental app." },
    { when: "Mar 2023 – Jan 2025", title: "Flutter Developer", where: "Super Be · Port Said", text: "Led the Delivery, Admin and Vendor apps of a delivery platform." },
    { when: "Aug 2022 – Jan 2023", title: "Flutter Intern", where: "Super Be · Port Said", text: "Built features across the full app lifecycle." },
    { when: "2020 – 2024", title: "B.Sc. Computer Science", where: "Obour Higher Institute", text: "", edu: true }
  ],
  // Hero stats; numbers can be text ("4+")
  stats: [
    { value: "4+", label: "Years experience" },
    { value: "auto", label: "Live projects" },   // "auto" counts the projects on this page
    { value: "3", label: "Companies" }
  ],
  links: {
    github: "https://github.com/mfathy70",
    linkedin: "https://www.linkedin.com/in/mohammed-fathy-768b54205/",
    email: "mohamedfathy72002@gmail.com",
    phone: "+20 120 247 9600",
    cv: "assets/Mohamed_Fathy_CV.pdf"
  },
  servicesSub: "From the first screen to the store release — mobile and web, end to end",
  services: [
    { icon: "phone", title: "Flutter Apps", text: "Cross-platform Android & iOS apps from one codebase, built with GetX or Provider." },
    { icon: "globe", title: "Web Platforms", text: "Multi-role web platforms with Laravel APIs and React + TypeScript frontends." },
    { icon: "plug", title: "API Integration", text: "REST APIs, authentication, OTP login and clean data layers that handle errors well." },
    { icon: "bolt", title: "Realtime Features", text: "Live order tracking, chat and push notifications with Firebase and Pusher." },
    { icon: "card", title: "Payments", text: "Payment gateways, wallets and checkout flows that customers can trust." },
    { icon: "brush", title: "Pixel-perfect UI", text: "Figma designs turned into smooth, responsive screens — RTL Arabic included." }
  ],
  // icon: a slug from simpleicons.org
  skills: [
    { name: "Flutter", icon: "flutter" },
    { name: "Dart", icon: "dart" },
    { name: "Android", icon: "android" },
    { name: "iOS", icon: "apple" },
    { name: "Laravel", icon: "laravel" },
    { name: "PHP", icon: "php" },
    { name: "Firebase", icon: "firebase" },
    { name: "Supabase", icon: "supabase" },
    { name: "GraphQL", icon: "graphql" },
    { name: "Git", icon: "git" },
    { name: "Jira", icon: "jira" },
    { name: "Asana", icon: "asana" },
    { name: "Python", icon: "python" }
  ]
};

/*
 * One object per app. Only `name` is required — empty fields hide their buttons.
 *
 *  demo  : the Flutter web build URL   → https://mfathy70.github.io/<repo>/
 *  prototype : folder of a self-hosted clickable prototype, e.g. "rwa/"
 *  figma : Figma prototype share link  → used when there's no `demo` or `prototype`
 *  apk   : latest APK from Releases    → https://github.com/mfathy70/<repo>/releases/latest/download/<repo>.apk
 *  video : YouTube / Drive link (for features that don't work on web)
 *  repo  : source code link (leave empty if private)
 *  cover : screenshot path, e.g. "assets/food-app.png" (optional)
 *  coverBg: optional CSS background for the tile (e.g. a light one for a dark/colourful logo)
 *  logo  : app logo shown on the colored tile when there is no cover, e.g. "assets/rwa-logo.svg"
 *  color : accent color for the card
 */
window.APPS = [
  {
    name: "Rwa",
    tagline: "Give to the causes you care about — and see where it goes",
    description: "A donation platform for non-profit organizations. Discover and subscribe to charities, choose exactly which projects your donations fund, and follow their impact over time.",
    tags: ["Flutter"],
    color: "#06213E",
    cover: "",
    logo: "assets/rwa-logo.svg",
    demo: "rwa-app/", // the real Flutter app built for web, running on fake data (demo branch)
    prototype: "",
    figma: "",
    apk: "",
    video: "",
    repo: ""
  },
  {
    name: "B38 Fitness Club",
    tagline: "Your gym membership, classes and progress in one bold app",
    description: "The member app for a fitness club. Book classes, join and discuss club events, share workout stories and request a trainer, while tracking your membership, attendance, InBody results, PT sessions and nutrition plans.",
    tags: ["Flutter", "GetX"],
    color: "#3A1010",
    cover: "",
    logo: "assets/b38-logo.png",
    demo: "b38-app/",
    prototype: "",
    figma: "",
    apk: "",
    video: "",
    repo: ""
  },
  {
    name: "Cabby",
    tagline: "Rent a taxi by the hour, straight from your phone",
    description: "A Dutch rental app for taxi drivers. After signing up with their licences and signing the rental agreement, drivers book cars by the hour from a live availability and price chart, pay in the app, lock and unlock the car, report damage with photos and chat with support.",
    tags: ["Flutter", "Provider"],
    color: "#2D46C4",
    cover: "",
    logo: "assets/cabby-logo.png",
    demo: "cabby-app/",
    prototype: "",
    figma: "",
    apk: "",
    video: "",
    repo: ""
  },
  {
    name: "Fitness Factory",
    tagline: "Gym classes, membership and progress in one app",
    description: "A gym members' app to book group classes by date, coach or class type, and track membership, attendance, In-Body results and personal-training sessions. Members can freeze their membership, invite guests, top up credit and follow club news and offers.",
    tags: ["Flutter", "GetX"],
    color: "#2A2526",
    cover: "",
    logo: "assets/fitness-logo.png",
    demo: "fitness-app/",
    prototype: "",
    figma: "",
    apk: "",
    video: "",
    repo: ""
  },
  {
    name: "Sulok (سلوك)",
    tagline: "Daily spiritual programs guided by your sheikh",
    description: "A mentoring app where a sheikh builds programs of daily tasks (prayers, adhkar, Quran reading and memorization) for his students. Students tick off tasks, earn points and track progress; the sheikh manages students, reviews reports and messages each one directly.",
    tags: ["Flutter", "GetX"],
    color: "#027966",
    cover: "",
    logo: "assets/sulok-logo.svg",
    demo: "sulok-app/",
    prototype: "",
    figma: "",
    apk: "",
    video: "",
    repo: ""
  },
  {
    name: "SB Delivery",
    tagline: "The SuperBe captain's app: pick up, deliver, get paid",
    description: "Drivers on the SuperBe platform receive new orders in real time and move each one through acceptance, vendor pickup, invoice upload and delivery, adjusting the total when a customer adds items. They also manage their shift, cash, wallet, ratings and daily reports, and chat with support.",
    tags: ["Flutter", "Provider"],
    color: "#2764B4",
    cover: "",
    logo: "assets/sbadmin-logo.png",
    demo: "sbdelivery-app/",
    prototype: "",
    figma: "",
    apk: "",
    video: "",
    repo: ""
  },
  {
    name: "SB Admin",
    tagline: "The control room of the SuperBe delivery platform",
    description: "Admins watch every order across the platform and move it through its lifecycle, from new to delivered, cancelled or failed, and can place manual or super-services orders themselves. They also answer customer support chats in real time and manage customers' wallet and loyalty balances.",
    tags: ["Flutter", "Provider"],
    color: "#5E548E",
    cover: "",
    logo: "assets/sbadmin-logo.png",
    demo: "sbadmin-app/",
    prototype: "",
    figma: "",
    apk: "",
    video: "",
    repo: ""
  },
  {
    name: "SB Vendor",
    tagline: "The store side of the SuperBe delivery platform",
    description: "Restaurants and shops on SuperBe receive incoming orders, accept them with a preparation time and follow them to delivery with the assigned captain. They also manage their menu (categories, products, prices, offers, options, stock) and branch settings such as opening hours, delivery fees and busy status.",
    tags: ["Flutter", "Provider"],
    color: "#7FA876",
    cover: "",
    logo: "assets/sbadmin-logo.png",
    demo: "sbvendor-app/",
    prototype: "",
    figma: "",
    apk: "",
    video: "",
    repo: ""
  }
];

/*
 * Websites: same fields as APPS. `demo` opens in a desktop browser frame.
 *  url : the address shown in the frame's address bar (cosmetic)
 */
window.WEBSITES = [
  {
    name: "Top Ten (توب تن)",
    tagline: "Grant management as a service: vetted projects, funded in a few clicks",
    description:
      "A grant-management platform for donors in Saudi Arabia. Grant experts upload project proposals, AI scores them, trustee researchers review them, and approved projects join a ready pool. Each donor sets a budget and focus areas, gets AI-nominated projects and funds the one they pick. Separate portals for donors, grant experts and admins, Arabic-first (RTL) with English.",
    tags: ["Laravel", "React", "TypeScript"],
    color: "#0D0035",
    logo: "assets/topten-logo.svg",
    demo: "topten-app/",
    url: "Top Ten · live demo"
  }
];
