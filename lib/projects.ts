// Project data — taken from the existing laadligroup.com project pages.
// Do not add specifications, prices or approvals that are not verified.
import type { ImageName } from "@/components/Picture";

type Item = { title: string; text: string; image?: ImageName };
export type Distance = { time: string; place: string };

export type Project = {
  slug: string;
  name: string;
  devanagari?: string;
  location: string;
  category: string;
  status?: string;
  image: ImageName;
  summary: string;
  facts: string[];
  /** Full project page content, taken from the project's page on laadligroup.com. */
  detail?: {
    /** Wide entrance render used across the opening. */
    hero: ImageName;
    headline: string;
    address: string;
    keyFacts: { label: string; value: string }[];
    aboutTitle: string;
    about: string[];
    nearby: Distance[];
    whyPlace: { eyebrow: string; title: string; intro: string; image: ImageName; items: Item[] };
    highlights: { title: string; items: Item[] };
    story: { eyebrow: string; title: string; text: string[]; image: ImageName; caption: string };
    faith?: { title: string; items: Item[] };
    amenities: { title: string; intro: string; items: { name: string; image?: ImageName }[] };
    plan: { title: string; text: string; image: ImageName };
    map: ImageName;
    connectivity: Distance[];
    places?: { name: string; image: ImageName }[];
    nature?: { title: string; text: string[]; image: ImageName };
    growth?: { title: string; intro: string; stats: { value: string; label: string }[]; items: Item[]; note: string };
    gallery: { image: ImageName; label: string }[];
    promise: { title: string; text: string };
    faqs: { q: string; a: string }[];
    closing: { title: string; text: string; image: ImageName };
  };
};

export const projects: Project[] = [
  {
    slug: "laadli-govindvan",
    name: "Laadli Govindvan",
    devanagari: "लाडली गोविंदवन",
    location: "Vrindavan, Mathura, Uttar Pradesh",
    category: "Gated Residential Plots",
    image: "govindvan",
    summary:
      "A gated residential plotted township on the prime VIP Road–Sunrakh Road corridor of Vrindavan.",
    facts: ["100% gated & walled", "24x7 security", "Wide internal roads"],
    detail: {
      hero: "gv-hero",
      headline: "The Next Destination of Spiritual Living",
      address: "VIP Road–Sunrakh Road, Vrindavan",
      keyFacts: [
        { label: "Location", value: "VIP Road–Sunrakh Road, Vrindavan" },
        { label: "Project Type", value: "Gated Residential Plots" },
        { label: "Status", value: "Ongoing" },
        { label: "Developer", value: "Laadli Group, since 2010" },
      ],
      aboutTitle: "A Community for Meaningful Life",
      about: [
        "Laadli Govindvan is a landmark gated residential plotted township by Laadli Group, strategically located in the prime VIP Road–Sunrakh Road corridor of Vrindavan. Spread across a vast township, the project offers premium residential plots in a serene and spiritually enriching environment, thoughtfully designed for modern living.",
        "Envisioned as a residential sanctuary rooted in the spiritual soil of Vrindavan, it is a place where life slows down, where mornings begin with calm, and where the surroundings gently encourage mindful living. Every element of the township is planned to respect space, silence, and simplicity — wide internal roads, open green stretches, and an uncluttered layout ensure that the land feels open and alive, never crowded, never rushed.",
        "With well-planned infrastructure, landscaped surroundings, and excellent connectivity to major temples and key destinations, Laadli Govindvan presents an ideal opportunity for both peaceful living and long-term investment.",
      ],
      nearby: [
        { time: "5 min", place: "Delhi–Mathura Highway (NH-2)" },
        { time: "7 min", place: "Prem Mandir" },
        { time: "45 min", place: "Jewar International Airport" },
      ],
      whyPlace: {
        eyebrow: "Why Vrindavan",
        image: "gv-ghat",
        title: "Where Devotion Meets Growth",
        intro: "Vrindavan is not defined by monuments alone. It is defined by feeling — a city where devotion flows through everyday life, where faith is lived quietly, and where peace is not created; it already exists.",
        items: [
          { title: "Sacred Heritage", text: "Vrindavan’s 5,500+ Krishna temples and 5,000-year history make it a global pilgrimage magnet, drawing millions of devotees annually.", image: "gv-prem-mandir" },
          { title: "Tourism Boom", text: "Annual visitors jumped from ~7.7M (2018) to ~79M (2023), fuelling local commerce and projecting ₹42,000+ Cr in tourism income by 2030.", image: "gv-crowd" },
          { title: "Modern Infrastructure", text: "A new 15.3 km six-lane bypass will link NH-44, the Yamuna Expressway and NH-530B, slashing travel time to ~15 minutes and vastly improving access from Delhi–NCR.", image: "gv-road" },
          { title: "Emerging Market", text: "Government-led development and booming pilgrimage tourism underpin Vrindavan’s growth, with tourism revenue projected to exceed ₹42,000 Cr by 2030.", image: "gv-fields" },
          { title: "Quality of Life", text: "Now a short drive from Delhi–NCR, Vrindavan blends modern amenities with a timeless spiritual heritage, offering residents a serene, culturally rich community.", image: "gv-family-bal" },
          { title: "Tranquil Retreat", text: "Blessed by the Yamuna’s scenic riverbanks and lush groves, Vrindavan offers an idyllic, peaceful lifestyle enriched with devotional culture." },
        ],
      },
      highlights: {
        title: "Planned for Peaceful Living",
        items: [
          { title: "Spiritually Enriched Planning", text: "A thoughtfully designed layout inspired by the calm, order, and timeless rhythm of Vrindavan." },
          { title: "Peaceful Way of Living", text: "A serene residential environment where silence, space, and balance shape everyday life." },
          { title: "Nature-Led Design", text: "Homes and pathways planned around greenery and open skies, allowing nature to breathe freely." },
          { title: "Connected Yet Secluded", text: "Well-connected to essential routes, while remaining gently distanced from noise and congestion." },
          { title: "Sacred Open Spaces", text: "Open green pockets designed to invite reflection, calm walks, and moments of stillness." },
          { title: "Freedom to Create Your Home", text: "Open plots that allow you to build at your own pace, guided by intention rather than urgency." },
        ],
      },
      story: {
        eyebrow: "Design the Life You Imagine",
        title: "Land Chosen to Begin a Journey",
        text: [
          "At Laadli Govindvan, land is not acquired to rush construction — it is chosen to begin a journey. A journey where life unfolds gently, guided by peace, purpose, and inner balance.",
          "Owning a plot here allows you to shape a home that reflects your beliefs and rhythm of living. It offers space not only for walls and rooms, but for silence, prayer, togetherness, and mindful growth. The freedom to build comes with the grace to wait — until the moment feels right.",
        ],
        image: "gv-family-sofa",
        caption: "Representative image",
      },
      amenities: {
        title: "A Foundation of Faith, A Life of Comfort",
        intro: "Thoughtfully planned facilities that make everyday living easy, safe, and joyful.",
        items: [{ name: "Club House" }, { name: "Kids’ Play Area" }, { name: "Landscape Garden" }, { name: "Swimming Pool" }, { name: "Open Gym" }, { name: "24×7 Security" }, { name: "Wide Internal Roads" }, { name: "Jogging Tracks" }, { name: "Sports Complex" }, { name: "Gated Community" }],
      },
      plan: {
        title: "A New Beginning in a Place of Peace",
        text: "Let life unfold in harmony with nature and the sacred essence of Vrindavan. At Laadli Govindvan, your plot becomes a foundation for mindful living — where space invites reflection, surroundings inspire calm, and every day feels naturally aligned with purpose.",
        image: "gv-layout",
      },
      map: "gv-map",
      connectivity: [
        { time: "5 min", place: "Shri Garud Govind Mandir" },
        { time: "5 min", place: "Keshav Madhav Hospital" },
        { time: "5 min", place: "GLA University" },
        { time: "5 min", place: "Delhi–Mathura Highway (NH-2)" },
        { time: "7 min", place: "Prem Mandir" },
        { time: "7 min", place: "ISKCON Temple" },
        { time: "7 min", place: "Chandrodaya Mandir" },
        { time: "7 min", place: "Maa Vaishno Devi & Priyakant Ju (Lotus) Temple" },
        { time: "7 min", place: "KD Medical College" },
        { time: "10 min", place: "Banke Bihari Mandir" },
        { time: "20 min", place: "Yamuna Expressway" },
        { time: "45 min", place: "Jewar International Airport" },
      ],
      gallery: [
        { image: "gv-layout", label: "Township Layout" },
        { image: "gv-family-walk", label: "Open Greens" },
        { image: "gv-picnic", label: "Landscape Garden" },
        { image: "gv-ghat", label: "Vrindavan" },
        { image: "gv-bench", label: "Community Living" },
      ],
      nature: {
        title: "Living With the Rhythm of Vrindavan",
        text: [
          "Here, life unfolds gently with the rhythm of Vrindavan. Morning light filters through open skies, the air carries calm instead of noise, and nature becomes a quiet companion to everyday living.",
          "Green open spaces stretch freely, paths invite slow walks and reflection, and moments feel unhurried — meant to be lived, not rushed. At Laadli Govindvan, living close to nature is not a feature. It is a way of life.",
        ],
        image: "gv-bench",
      },
      promise: {
        title: "A Foundation of Faith, A Commitment Built on Devotion",
        text: "With every plot we offer, Laadli Group carries forward a tradition rooted in trust and spiritual integrity. Laadli Govindvan is not just a development — it’s a sacred responsibility. Here, your investment rests on land blessed by heritage, and your future is built on a foundation of peace, planning, and purpose.",
      },
      faqs: [
        { q: "Where is Laadli Govindvan located?", a: "Laadli Govindvan is located in the prime VIP Road–Sunrakh Road corridor of Vrindavan, Mathura (Uttar Pradesh) — about 7 minutes from Prem Mandir and ISKCON Temple, 10 minutes from Banke Bihari Mandir and 5 minutes from the Delhi–Mathura Highway (NH-2)." },
        { q: "What type of property is offered?", a: "Laadli Govindvan is a gated residential plotted township offering premium residential plots, so you can build a home at your own pace." },
        { q: "What amenities does the township offer?", a: "Planned amenities include a club house, kids’ play area, landscape garden, swimming pool, open gym, jogging tracks, sports complex, wide internal roads and 24×7 security." },
        { q: "How well connected is the project?", a: "The project is 20 minutes from the Yamuna Expressway and about 45 minutes from the upcoming Jewar International Airport, with temples, GLA University, KD Medical College and Keshav Madhav Hospital within 5–7 minutes." },
        { q: "What are the plot sizes and prices?", a: "Plot sizes, current availability and pricing are shared by our sales team. Use the enquiry form or call +91 703-703-0598 and we’ll send you the latest details." },
        { q: "Can I visit the site?", a: "Yes. Book a site visit through the enquiry form and our Relationship Manager will arrange a personalised tour of Laadli Govindvan." },
      ],
      closing: {
        title: "Take the First Step Toward a Life Rooted in Peace",
        image: "gv-picnic",
        text: "Surround yourself with nature, serenity, and the sacred rhythm of Vrindavan. At Laadli Govindvan, your future home is more than a destination — it’s a space to grow, reflect, and live with purpose.",
      },
    },
  },
  {
    slug: "laadli-shyamavan",
    name: "Laadli Shyamavan",
    location: "Khatu Shyam Ji, Sikar, Rajasthan",
    category: "Gated Residential Plots",
    image: "shyamavan",
    summary:
      "A gated plotted township on the NH-52 Jaipur–Sikar Highway, about 5 minutes from Shree Khatu Shyam Ji Mandir.",
    facts: ["100% gated & walled", "24x7 security", "Wide internal roads"],
    detail: {
      hero: "sv-hero",
      headline: "A Place to Invest in a Timeless Connection",
      address: "NH-52 Jaipur–Sikar Highway, near Shree Shyam Dwar, Khatu Shyam Ji, Sikar, Rajasthan",
      keyFacts: [
        { label: "Location", value: "Khatu Shyam Ji, Sikar, Rajasthan" },
        { label: "Project Type", value: "Gated Residential Plots" },
        { label: "Total Land Area", value: "12,14,052.91 sq. ft." },
        { label: "Developer", value: "Laadli Group, since 2010" },
      ],
      aboutTitle: "Where Faith Becomes Everyday Life",
      about: [
        "Across generations, seekers have been drawn to places where faith feels timeless and every visit feels meaningful. Khatu Shyam Ji is more than a destination — it is a place where devotion becomes a part of everyday life, where traditions live on, and where every journey carries a sense of purpose.",
        "Rooted in the spiritual essence of Khatu Shyam Ji, Laadli Shyamavan is envisioned for those who seek more than just a piece of land — a peaceful setting to connect, belong and create a life close to what truly matters.",
        "Thoughtfully planned and surrounded by the spirit of this sacred destination, the project brings together faith, nature and modern living in a setting designed for meaningful beginnings. A place to invest in land. A place to invest in a timeless connection.",
      ],
      nearby: [
        { time: "2 min", place: "Shree Shyam Dwar" },
        { time: "5 min", place: "Shree Khatu Shyam Ji Mandir" },
        { time: "5 min", place: "Baori Railway Station" },
      ],
      whyPlace: {
        eyebrow: "Why Khatu Shyam Ji",
        image: "sv-z-villas",
        title: "A Sacred Town on the Rise",
        intro: "One of India’s most revered pilgrimage destinations, Khatu Shyam Ji draws devotees throughout the year — and is now growing into a well-connected, well-planned town around its temple.",
        items: [
          { title: "Sacred Heritage", text: "One of India’s most revered pilgrimage destinations, rooted in the legacy of Barbarika and Lord Shyam.", image: "sv-khatu-temple" },
          { title: "Rising Destination", text: "Growing attention as a pilgrimage and tourism destination is opening opportunities in hospitality, retail, services and real estate.", image: "sv-aerial" },
          { title: "Quality of Life", text: "A peaceful setting shaped by devotion, culture and a simple, meaningful way of living.", image: "sv-hl-peace" },
          { title: "Tranquil Retreat", text: "A calm environment away from the rush, where nature and a spiritual atmosphere come together.", image: "sv-hl-nature" },
          { title: "Connected & Developing", text: "Improving connectivity and growing infrastructure make the town easier to reach every year.", image: "sv-hl-connect" },
          { title: "Devotion That Draws Millions", text: "The town’s growing spiritual importance attracts devotees all year round, peaking with the annual Phalgun Mela." },
        ],
      },
      highlights: {
        title: "Planned Around Faith & Nature",
        items: [
          { title: "Nature-Led Design", text: "Green avenues, gardens and open skies planned into every part of the township.", image: "sv-hl-nature" },
          { title: "Sacred Surroundings", text: "Minutes from Shree Khatu Shyam Ji and a wider circuit of revered shrines.", image: "sv-hl-sacred" },
          { title: "Peaceful Way of Living", text: "A calm, gated community where space, silence and balance shape everyday life.", image: "sv-hl-peace" },
          { title: "Well-Connected Location", text: "On the NH-52 Jaipur–Sikar Highway, close to rail, schools and healthcare.", image: "sv-hl-connect" },
        ],
      },
      story: {
        eyebrow: "Where Heritage Meets Home",
        title: "Rooted in Tradition. Designed for Tomorrow.",
        text: [
          "Inspired by the vibrant traditions of Rajasthan, Phad folk art transforms stories of faith and culture into timeless works of art.",
          "Laadli Shyamavan celebrates this artistic heritage, bringing the colours, stories and spirit of Rajasthan into a contemporary living experience — from the grand arched gateway to the named gardens and avenues within.",
        ],
        image: "sv-phad",
        caption: "Phad folk art of Shyam Ji",
      },
      faith: {
        title: "At the Heart of a Region of Faith",
        items: [
          { title: "Khatu Shyam Ji", text: "The heart of the pilgrimage, associated with Barbarika, the great warrior of the Mahabharata." },
          { title: "Shyam Kund", text: "The sacred origin beside the main temple, where the holy image of Shyam Ji was discovered." },
          { title: "A Region of Faith", text: "Home to several shrines that carry forward the Shyam Bhakti, Shakti and Sanatan traditions." },
          { title: "Salasar Balaji", text: "Part of the larger pilgrimage circuit and one of the most prominent Hanuman shrines in India." },
          { title: "Harshnath Temple", text: "The legacy of Mahadev on Harsh Parvat near Sikar, an ancient seat of Shiva worship." },
          { title: "Jeen Mata", text: "The Shakti connection, set in the Aravalli hills of the region near Khatu." },
        ],
      },
      amenities: {
        title: "Everyday Comforts, Thoughtfully Planned",
        intro: "Facilities that make life inside the township easy, safe and joyful for every generation.",
        items: [{ name: "Landscape Garden", image: "sv-am-garden" }, { name: "Kids’ Play Area", image: "sv-am-kids" }, { name: "24×7 Security", image: "sv-am-security" }, { name: "Swimming Pool", image: "sv-am-pool" }, { name: "Open Gym", image: "sv-am-gym" }, { name: "Meditation Centre", image: "sv-am-meditation" }],
      },
      plan: {
        title: "A Township Laid Out With Intention",
        text: "Wide avenues, landscaped medians and named gardens run through Laadli Shyamavan — from Padma Sarovar and Nandan Van to Mayur Chowk and Shyam Sarovar — so that every plot sits close to open green space.",
        image: "sv-masterplan",
      },
      map: "sv-map",
      connectivity: [
        { time: "1 min", place: "Old Rao Hotel" },
        { time: "2 min", place: "Shree Shyam Dwar" },
        { time: "2 min", place: "Novanta Multi Speciality Hospital" },
        { time: "5 min", place: "Shree Khatu Shyam Mandir" },
        { time: "5 min", place: "Panch Mukhi Hanuman Temple" },
        { time: "5 min", place: "Baori Railway Station" },
        { time: "10 min", place: "Shree Shyam Kund" },
        { time: "10 min", place: "Gurukripa Public School" },
        { time: "10 min", place: "Jeen Mata Mandir" },
        { time: "10 min", place: "Harshnath Temple" },
      ],
      places: [
        { name: "Padma Sarovar", image: "sv-z-padma" },
        { name: "Aviran", image: "sv-z-aviran" },
        { name: "Shyam Marg", image: "sv-z-marg" },
        { name: "Shyam Villas", image: "sv-z-villas" },
        { name: "Mayur Chowk", image: "sv-z-mayur" },
        { name: "Bal Vatika", image: "sv-z-bal" },
        { name: "Nandan Van", image: "sv-z-nandan" },
        { name: "Shyam Sarovar", image: "sv-z-sarovar" },
      ],
      growth: {
        title: "A Destination With Growing Momentum",
        intro: "Tourism, connectivity and civic infrastructure around Khatu Shyam Ji are developing together — strengthening the town for residents, pilgrims and investors alike.",
        stats: [
          { value: "₹87.87 Cr", label: "Temple & pilgrim works sanctioned under Swadesh Darshan 2.0" },
          { value: "28.13 km", label: "Proposed ring road around the town" },
          { value: "~11 km", label: "New railway station proposed from the temple" },
          { value: "17.49 km", label: "Proposed Ringas–Khatu Shyam Ji rail line" },
        ],
        items: [
          { title: "New Railway Connectivity", text: "A new station is planned at Sundarpura on the Sikar–Ringas section, with construction targeted for 2027." },
          { title: "Temple & Pilgrim Infrastructure", text: "₹87.87 crore sanctioned for an interpretation centre and digital museum, katha pandal, light & sound show, waiting hall, parking and food court." },
          { title: "Ring Road & Urban Infrastructure", text: "The town’s development plan includes a ring road, sewerage and underground electricity." },
          { title: "Stronger Pilgrimage Connectivity", text: "A proposed Ringas–Khatu Shyam Ji rail line of about 17.49 km, with land acquisition notified." },
          { title: "Growing Tourism Infrastructure", text: "Rising footfall, especially during the annual Phalgun Mela, is driving demand for hospitality, parking and visitor amenities." },
        ],
        note: "Infrastructure details are based on publicly announced plans and are subject to change by the respective authorities.",
      },
      gallery: [
        { image: "sv-hero", label: "Grand Arched Gateway" },
        { image: "sv-aerial", label: "Township, Aerial View" },
        { image: "sv-z-padma", label: "Padma Sarovar" },
        { image: "sv-z-marg", label: "Shyam Marg" },
        { image: "sv-z-mayur", label: "Mayur Chowk" },
      ],
      promise: {
        title: "A Foundation of Faith, A Commitment Built on Trust",
        text: "With every plot we offer, Laadli Group carries forward a tradition rooted in trust and spiritual integrity. Laadli Shyamavan brings that same care to the land of Shyam Ji — a township planned with patience, built on transparency, and created for families who want their future close to their faith.",
      },
      faqs: [
        { q: "Where is Laadli Shyamavan located?", a: "Laadli Shyamavan is on the NH-52 Jaipur–Sikar Highway near Shree Shyam Dwar, Khatu Shyam Ji, District Sikar, Rajasthan — about 5 minutes from Shree Khatu Shyam Ji Mandir and 2 minutes from Shree Shyam Dwar." },
        { q: "What type of property is offered?", a: "Laadli Shyamavan is a gated residential plotted township, so you can build your home at your own pace. The total land area of the project is 12,14,052.91 sq. ft." },
        { q: "What amenities does the township offer?", a: "Planned amenities include a landscape garden, kids’ play area, swimming pool, open gym, meditation centre and 24×7 security, along with named gardens and avenues across the township." },
        { q: "Which temples are close to the project?", a: "Shree Khatu Shyam Ji Mandir and Panch Mukhi Hanuman Temple are about 5 minutes away, while Shree Shyam Kund, Jeen Mata Mandir and Harshnath Temple are about 10 minutes away. Salasar Balaji is part of the wider pilgrimage circuit." },
        { q: "What are the plot sizes and prices?", a: "Plot sizes, current availability and pricing are shared by our sales team. Use the enquiry form or call +91 703-703-0598 and we’ll send you the latest details." },
        { q: "Can I visit the site?", a: "Yes. Book a site visit through the enquiry form and our Relationship Manager will arrange a personalised tour of Laadli Shyamavan." },
      ],
      closing: {
        title: "Make Your Home in the Land of Shyam Ji",
        image: "sv-z-padma",
        text: "A peaceful township, sacred surroundings and a town growing with purpose. Visit Laadli Shyamavan and see the place for yourself.",
      },
    },
  },
  {
    slug: "laadli-heights",
    name: "Laadli Heights",
    location: "Vrindavan, Mathura",
    category: "Residential Apartments",
    image: "heights",
    summary:
      "Residential apartments in Vrindavan, Mathura. Speak with our team for configurations and current availability.",
    facts: ["Residential apartments", "Vrindavan, Mathura"],
  },
  {
    slug: "laadli-radhavan",
    name: "Laadli Radhavan",
    location: "Vrindavan, Mathura",
    category: "Residential Plots",
    status: "Coming Soon",
    image: "radhavan",
    summary:
      "Our next plotted community in Vrindavan. Register your interest and our team will share details as they are announced.",
    facts: ["Residential plots", "Vrindavan, Mathura"],
  },
];

export const detailedProjects = projects.filter((p) => p.detail);
export const projectNames = projects.map((p) => p.name);

// The director names these delivered developments without plans or specifications.
// https://laadligroup.com/directors-message.html
export const delivered = [
  { slug: "chandroday-enclave", name: "Chandroday Enclave" },
  { slug: "shree-vrinda-garden", name: "Shree Vrinda Garden" },
  { slug: "vrindawali-farms", name: "Vrindawali Farms" },
  { slug: "shreeji-upvan", name: "Shreeji Upvan" },
  { slug: "shree-shyama-upvan", name: "Shree Shyama Upvan" },
];

export const portfolio = [...projects, ...delivered];
