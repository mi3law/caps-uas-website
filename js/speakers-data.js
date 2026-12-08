/* =========================================================
   CAPS UAS — GUEST SPEAKERS LIST
   Everything on the Speakers page comes from this file.

   You DON'T need to sort speakers into "upcoming" and "previous".
   The website checks each date against today's date and puts
   the speaker in the right section automatically.

   TO ADD A SPEAKER:
     1. Copy one whole block from { to }, including the comma after it
     2. Paste it anywhere in the list (order doesn't matter)
     3. Change the details

   What each line means:
     name      – the speaker's full name
     role      – their job title
     company   – where they work
     topic     – the title or subject of their talk
     date      – written as YEAR-MONTH-DAY, e.g. "2026-12-02"
     time      – e.g. "10:00 AM" (or "" if not known yet)
     location  – e.g. "CAPS Room" (or "")
     photo     – path to a photo in the images folder, or "" to show their initials
     bio       – two or three sentences about them
     takeaway  – (previous speakers) the main lesson students learned, or ""
     link      – their LinkedIn or website, or "" for none

   All the speakers below are PLACEHOLDERS. Replace them with real ones!
   Ask speakers for permission before posting their photo.
   ========================================================= */

const speakers = [
  /* ----- upcoming (dates after today) ----- */
  {
    name: "Speaker A",
    role: "Product Designer",
    company: "Design Studio",
    topic: "How great apps are designed",
    date: "2026-12-02",
    time: "10:00 AM",
    location: "CAPS Room",
    photo: "",
    bio: "Speaker A designs mobile apps used by thousands of people every day. They will walk through how an idea becomes a finished design, including the drafts that didn't work.",
    takeaway: "",
    link: "",
  },
  {
    name: "Speaker B",
    role: "Founder",
    company: "Local Start-up",
    topic: "Starting a business at a young age",
    date: "2027-01-20",
    time: "11:30 AM",
    location: "Auditorium",
    photo: "",
    bio: "Speaker B started their first business while still at university. They will share what it really takes to turn an idea into a company.",
    takeaway: "",
    link: "",
  },
  {
    name: "Speaker C",
    role: "Research Scientist",
    company: "Research Institute",
    topic: "What a career in research looks like",
    date: "2027-02-17",
    time: "",
    location: "CAPS Room",
    photo: "",
    bio: "Speaker C runs experiments on environmental issues in the region and will talk about how to ask good research questions.",
    takeaway: "",
    link: "",
  },

  /* ----- previous (dates before today) ----- */
  {
    name: "Speaker D",
    role: "Software Engineer",
    company: "Tech Company",
    topic: "From beginner to software engineer",
    date: "2026-10-14",
    time: "10:00 AM",
    location: "CAPS Room",
    photo: "",
    bio: "Speaker D taught themselves to code before studying computer science. They now build apps and websites for large companies.",
    takeaway: "Every expert was once a beginner who didn't quit after their first bug.",
    link: "",
  },
  {
    name: "Speaker E",
    role: "Marketing Manager",
    company: "Retail Brand",
    topic: "Telling a story people remember",
    date: "2026-09-23",
    time: "",
    location: "",
    photo: "",
    bio: "Speaker E leads marketing campaigns across the Gulf and showed students how brands plan a campaign from start to finish.",
    takeaway: "Know who you're talking to before you decide what to say.",
    link: "",
  },
  {
    name: "Speaker F",
    role: "Mechanical Engineer",
    company: "Engineering Firm",
    topic: "Building things that work in the real world",
    date: "2026-04-08",
    time: "",
    location: "",
    photo: "",
    bio: "Speaker F designs equipment for large construction projects and brought real prototypes for students to look at.",
    takeaway: "Your first prototype is supposed to fail. That's how you find out what to fix.",
    link: "",
  },
  {
    name: "Speaker G",
    role: "Doctor",
    company: "Hospital",
    topic: "Technology in modern healthcare",
    date: "2026-02-11",
    time: "",
    location: "",
    photo: "",
    bio: "Speaker G talked about how technology is changing hospitals, and the skills future doctors will need.",
    takeaway: "Curiosity matters more than having all the answers.",
    link: "",
  },
];
