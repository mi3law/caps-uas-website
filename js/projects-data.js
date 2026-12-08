/* =========================================================
   CAPS UAS — FIELDS & PROJECT LIST
   Everything on the Projects page comes from this file.
   ========================================================= */

/* ---------- FIELDS ----------
   Each field becomes its own section on the Projects page,
   in this order. To add a field, copy a line and change it.
     name  – must match the "category" of the projects in it
     icon  – any emoji
     blurb – one short sentence under the field's title       */
const fields = [
  { name: "Websites",    icon: "💻", blurb: "Websites designed and built from scratch." },
  { name: "Apps",        icon: "📱", blurb: "Mobile and web apps that solve everyday problems." },
  { name: "Business",    icon: "💼", blurb: "Business plans, start-up ideas and marketing campaigns." },
  { name: "Research",    icon: "🔬", blurb: "Studies and experiments that answer real questions." },
  { name: "Engineering", icon: "⚙️", blurb: "Physical builds, prototypes and gadgets." },
];

/* ---------- PROJECTS ----------
   TO ADD A PROJECT:
     1. Copy one whole block from { to }, including the comma after it
     2. Paste it at the end of the list (before the final ];)
     3. Change the details

   What each line means:
     title       – name of the project
     date        – when it was made, e.g. "May 2026"
     category    – which field it belongs to (must match a name in the fields list above)
     team        – student names
     summary     – one or two sentences shown on the card
     description – the longer text shown in the Details pop-up
     image       – path to a picture in the images folder
     video       – a YouTube "embed" link, or "" if there is no video
                   (example: "https://www.youtube.com/embed/VIDEO_ID")
     link        – a link to the project (website, app, etc.), or "" if none
     featured    – true = also show on the Home page (pick up to 3)

   All the projects below are PLACEHOLDERS. Replace them with real ones!
   ========================================================= */

const projects = [
  {
    title: "Campus Eats App",
    date: "April 2026",
    category: "Apps",
    team: "Student A & Student B",
    summary: "A mobile app that lets students pre-order cafeteria food and skip the line.",
    description:
      "The team interviewed students and cafeteria staff to understand why lunch lines were so long, then designed and built a prototype ordering app. They tested it with a group of 30 students and improved it based on their feedback.",
    image: "images/project-1.svg",
    video: "",
    link: "",
    featured: true,
  },
  {
    title: "Local Café Website",
    date: "March 2026",
    category: "Websites",
    team: "Student C",
    summary: "A brand-new website for a local café, including an online menu and booking form.",
    description:
      "This student planned, designed and built a full website for a local café, going through mock-ups, feedback rounds and a final launch. The first version had a lot of problems on phones, so it was rebuilt to work on every screen size.",
    image: "images/project-2.svg",
    video: "",
    link: "https://example.com",
    featured: true,
  },
  {
    title: "Smart Plant Monitor",
    date: "May 2026",
    category: "Engineering",
    team: "Student D, Student E & Student F",
    summary: "A small sensor that tells you when your plant needs water.",
    description:
      "Using a microcontroller and a soil moisture sensor, the team built a device that sends a phone notification when a plant needs water. They 3D-printed a case and presented it at the end-of-year showcase.",
    image: "images/project-3.svg",
    video: "",
    link: "",
    featured: true,
  },
  {
    title: "Sleep & Grades Study",
    date: "February 2026",
    category: "Research",
    team: "Student L & Student M",
    summary: "Does sleep affect test scores? This team surveyed students to find out.",
    description:
      "The team designed a survey, collected anonymous answers from students across several grades and compared hours of sleep with self-reported test results. They presented their findings with charts and suggestions for students.",
    image: "images/project-7.svg",
    video: "",
    link: "",
    featured: false,
  },
  {
    title: "Recycling Awareness Campaign",
    date: "May 2025",
    category: "Business",
    team: "Student G & Student H",
    summary: "A social media campaign that increased recycling at school.",
    description:
      "The team designed posters, short videos and an Instagram campaign to encourage recycling. They measured the results by counting recycling bin usage before and after the campaign.",
    image: "images/project-4.svg",
    video: "",
    link: "",
    featured: false,
  },
  {
    title: "Tutoring Match Platform",
    date: "April 2025",
    category: "Websites",
    team: "Student I",
    summary: "A website that connects students who need help with peer tutors.",
    description:
      "This project started with a survey of over 100 students. The final website lets students search for tutors by subject and book a session time.",
    image: "images/project-5.svg",
    video: "",
    link: "https://example.com",
    featured: false,
  },
  {
    title: "Student Merch Shop Plan",
    date: "March 2025",
    category: "Business",
    team: "Student J & Student K",
    summary: "A full business plan for a student-run merchandise shop.",
    description:
      "The team researched costs, suppliers and pricing, then pitched their business plan to a panel of guest speakers for feedback.",
    image: "images/project-6.svg",
    video: "",
    link: "",
    featured: false,
  },
  {
    title: "Water Quality Testing",
    date: "January 2025",
    category: "Research",
    team: "Student N",
    summary: "Testing tap and bottled water samples to compare their quality.",
    description:
      "This student collected water samples from different sources, tested them for pH and dissolved solids, and recorded the results in a clear report with photos of each experiment.",
    image: "images/project-8.svg",
    video: "",
    link: "",
    featured: false,
  },
];
