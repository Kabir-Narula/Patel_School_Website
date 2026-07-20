/**
 * Single source of truth for Patel Public School content.
 * All figures below are taken from the school's live site + CBSE Mandatory
 * Public Disclosure (patelpublic.com). Update here to update the whole site.
 */

export const school = {
  name: "Patel Public School",
  shortName: "PPS",
  tagline: "Affiliated to C.B.S.E., New Delhi",
  motto: "I can, I will — higher and higher still.",
  affiliationNo: "1630097",
  schoolCode: "20092",
  established: "Founded 1990 · A pioneer in quality education in Rajpura",
  medium: "English",
  principal: {
    name: "Ms. Chhaya Narula",
    qualification: "M.A., B.Ed.",
    title: "Principal",
    photo: "/images/leadership/principal.webp",
  },
  contact: {
    address: "P.M.N. College Road, Near P.M.N. College, Rajpura, Punjab 140401",
    locality: "Rajpura",
    region: "Punjab",
    postalCode: "140401",
    country: "IN",
    phones: ["01762-225298", "01762-225340"],
    mobile: "+91 97816 00557",
    email: "rajpura_pps@yahoo.co.in",
    // Approx. coordinates for Rajpura; refine with the exact campus pin.
    geo: { lat: 30.4839, lng: 76.5941 },
    mapEmbed:
      "https://www.google.com/maps?q=Patel+Public+School+Rajpura+Punjab&output=embed",
    mapLink: "https://www.google.com/maps/search/Patel+Public+School+Rajpura+Punjab",
  },
  social: {
    instagram: "https://www.instagram.com/patelpublicschoolrajpura/",
  },
} as const;

/** Headline stats used as trust proof across the site. */
export const stats = [
  { value: "100%", label: "Class X pass rate (2026)", sub: "145 of 145 students" },
  { value: "102", label: "Qualified teachers", sub: "1:35 teacher–section ratio" },
  { value: "12,140 m²", label: "Green campus", sub: "70 classrooms · 6 labs" },
  { value: "Nur–XII", label: "CBSE curriculum", sub: "Nursery through Class XII" },
] as const;

/** Board results — sourced from CBSE Mandatory Public Disclosure. */
export const results = {
  classX: [
    { year: "2026", registered: 145, passed: 145, pct: "100%" },
    { year: "2025", registered: 126, passed: 125, pct: "99.20%" },
    { year: "2024", registered: 171, passed: 171, pct: "100%" },
  ],
  classXII: [
    { year: "2026", registered: 205, passed: 195, pct: "95%" },
    { year: "2025", registered: 249, passed: 241, pct: "96.78%" },
    { year: "2024", registered: 260, passed: 252, pct: "97%" },
  ],
} as const;

/** Class XII 2025–26 stream toppers. */
export const toppers = [
  { name: "Daizy", score: "97%", stream: "Commerce", badge: "City Topper" },
  { name: "Harshul Garg", score: "95%", stream: "Medical" },
  { name: "Nishita", score: "94%", stream: "Non-Medical" },
  { name: "Nancy Tripathi", score: "88.4%", stream: "Humanities" },
] as const;

/** Class X 2025–26 academic achievers (from school announcement). */
export const classXToppers = [
  { name: "Aman", score: "98%", rank: "1st" },
  { name: "Abhinav Chawla", score: "95%", rank: "2nd" },
  { name: "Jivaish Bansal", score: "95%", rank: "3rd" },
] as const;

/** Senior secondary streams offered. */
export const streams = [
  {
    name: "Medical",
    desc: "Physics, Chemistry, Biology with well-equipped labs for aspiring doctors and life-science researchers.",
  },
  {
    name: "Non-Medical",
    desc: "Physics, Chemistry, Mathematics — the launchpad for engineering, architecture and pure sciences.",
  },
  {
    name: "Commerce",
    desc: "Accountancy, Business Studies and Economics, including Financial Market Management.",
  },
  {
    name: "Humanities",
    desc: "History, Political Science and the social sciences for law, civil services and the liberal arts.",
  },
] as const;

/** Campus facilities. */
export const facilities = [
  {
    name: "Laboratories",
    slug: "laboratories",
    icon: "flask",
    image: "/images/facilities/labs.webp",
    desc: "Physics, Chemistry, Biology, Mathematics, Social Science, Meal Planning and Electronics labs equipped with modern apparatus and appliances.",
  },
  {
    name: "Smart Classrooms",
    slug: "smart-classrooms",
    icon: "monitor",
    image: "/images/facilities/smart-class.webp",
    desc: "Digitally enabled classrooms that turn every lesson into an interactive, visual experience.",
  },
  {
    name: "Library & Reading Room",
    slug: "library",
    icon: "book",
    image: "/images/facilities/library.webp",
    desc: "A quiet, well-stocked library and reading room that nurtures independent reading and research.",
  },
  {
    name: "Computer Centre",
    slug: "computer-centre",
    icon: "cpu",
    image: "/images/facilities/computer.webp",
    desc: "Wi-Fi enabled computer labs building digital fluency from the earliest classes.",
  },
  {
    name: "Sports & Games",
    slug: "sports",
    icon: "trophy",
    image: "/images/facilities/sports.webp",
    desc: "Expansive play fields and coaching that produce district-level champions across disciplines.",
  },
  {
    name: "Societies & Clubs",
    slug: "clubs",
    icon: "users",
    image: "/images/facilities/clubs.webp",
    desc: "Clubs and societies where debate, art, music and leadership skills are discovered and honed.",
  },
  {
    name: "Transport Services",
    slug: "transport",
    icon: "bus",
    image: "/images/facilities/transport.webp",
    desc: "A safe, well-managed fleet connecting Rajpura and surrounding areas to the school gate.",
  },
  {
    name: "Art & Activity Rooms",
    slug: "art",
    icon: "palette",
    image: "/images/facilities/art.webp",
    desc: "A scintillating art room and thematic activity spaces that make creativity part of every day.",
  },
] as const;

/** "Our Strengths" — from the About page. */
export const strengths = [
  "Dynamic, dedicated and well-experienced staff",
  "Uniform stress on curricular and co-curricular activities",
  "Continuous comprehensive evaluation of every child",
  "Value-based education",
  "Well-equipped Physics, Chemistry, Biology, Maths & Social Science labs",
  "Wi-Fi computer labs",
  "A scintillating art room",
  "Smart classrooms",
] as const;

/** School management / office bearers. */
export const officeBearers = [
  { name: "Devki Nandan", role: "President", photo: "/images/leadership/devki-nandan.webp" },
  { name: "Harpreet Singh Dua", role: "Vice-President", photo: "/images/leadership/harpreet-singh.webp" },
  { name: "Amanjot Singh", role: "General Secretary", photo: "/images/leadership/amanjot-singh.webp" },
  { name: "Ritesh Bansal", role: "Finance Secretary", photo: "/images/leadership/ritesh-bansal.webp" },
  { name: "Vijay Arya", role: "Secretary", photo: "/images/leadership/vijay-arya.webp" },
] as const;

/** Faculty composition — CBSE Mandatory Public Disclosure. */
export const faculty = [
  { label: "Post Graduate Teachers (PGT)", value: 23 },
  { label: "Trained Graduate Teachers (TGT)", value: 35 },
  { label: "Primary Teachers (PRT)", value: 44 },
  { label: "Special Educator", value: 1 },
  { label: "Counsellor & Wellness Teacher", value: 1 },
] as const;

/** CBSE MPD (Appendix IX · A) — general information. */
export const generalInfo = [
  ["Name of the School", school.name],
  ["Affiliation No.", school.affiliationNo],
  ["School Code", school.schoolCode],
  ["Complete Address", "Near P.M.N. College, Rajpura, Punjab (140401)"],
  ["Principal", `${school.principal.name} (${school.principal.qualification})`],
  ["School Email", school.contact.email],
  ["Contact", school.contact.phones.join(", ")],
] as const;

/** CBSE MPD (Appendix IX · E) — infrastructure. */
export const infrastructure = [
  ["Total campus area", "12,140.57 sq. m"],
  ["No. & size of classrooms", "70 (21 × 19)"],
  ["No. & size of laboratories", "6 (25 × 13)"],
  ["Internet facility", "Yes"],
  ["Girls' toilets", "16"],
  ["Boys' toilets", "16"],
] as const;

/** Recent news / achievements (from the live site + Instagram). */
export const news = [
  {
    date: "Nov 2025",
    tag: "Awards",
    title: "Principal Chhaya Narula honoured with FAP Pride of School Award",
    excerpt:
      "Recognised by the Federation of Private Schools and Associations of Punjab for honesty, commitment and strengthening the foundation of the school.",
    image: "/images/awards/pride-of-school-2025.webp",
  },
  {
    date: "2025–26",
    tag: "Results",
    title: "Class X shining stars — Aman leads with 98%",
    excerpt:
      "100% pass rate with Aman (98%), Abhinav Chawla (95%) and Jivaish Bansal (95%) topping the Class X board cohort.",
    image: "/images/awards/class-x-toppers-2026.webp",
  },
  {
    date: "2025–26",
    tag: "Results",
    title: "Class XII: Daizy tops the city with 97% in Commerce",
    excerpt:
      "Stream toppers across Commerce, Medical, Non-Medical and Humanities capped a stellar board examination year.",
    image: "/images/awards/pride-of-india-2025.webp",
  },
] as const;

/** Photo-gallery albums referenced on the live site. */
export const galleryAlbums = [
  { title: "Campus life", count: 4, note: "Students and staff on campus", image: "/images/gallery/students-group.webp" },
  { title: "Our campus", count: 3, note: "Front lawn and playground", image: "/images/hero/students.webp" },
  { title: "Human Rights Day", count: 2, note: "Social Science quiz celebration", image: "/images/gallery/human-rights.webp" },
  { title: "Awards & ceremonies", count: 10, note: "Recognition and school events", image: "/images/gallery/event-2.webp" },
] as const;

/** Admissions process steps. */
export const admissionSteps = [
  {
    step: "01",
    title: "Enquire",
    desc: "Submit the enquiry form or call the school office to register your interest and preferred class.",
  },
  {
    step: "02",
    title: "Visit the campus",
    desc: "Take a guided tour, meet the faculty and see our classrooms, labs and play fields first-hand.",
  },
  {
    step: "03",
    title: "Interaction & assessment",
    desc: "A warm, age-appropriate interaction with the child and parents to understand learning needs.",
  },
  {
    step: "04",
    title: "Confirm admission",
    desc: "Complete the documentation and fee formalities to welcome your child to the Patel family.",
  },
] as const;

/** Grade levels available. */
export const grades = [
  "Nursery",
  "LKG",
  "UKG",
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
] as const;

/** Primary navigation. */
export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Life at PPS", href: "/life" },
  { label: "Parents", href: "/parents" },
  { label: "Contact", href: "/contact" },
] as const;
