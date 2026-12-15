// Project data — taken from the existing laadligroup.com project pages.
// Do not add specifications, prices or approvals that are not verified.
import type { ImageName } from "@/components/Picture";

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
  /** Present only for projects that have a full page on the existing website. */
  detail?: {
    overviewTitle: string;
    overview: string[];
    highlightsTitle: string;
    highlights: { title: string; text: string }[];
    plots: { tier: string; name: string; size: string; text: string }[];
    plotNote: string;
    lifestyle: { title: string; text: string }[];
    location: string[];
    context: { image: ImageName; caption: string; credit: string };
  };
};

const lifestyle = (near: { title: string; text: string }) => [
  { title: "Gated Security", text: "Manned entrance, boundary wall and surveillance." },
  { title: "Power Backup", text: "Provision for uninterrupted township power." },
  { title: "Water Supply", text: "Planned water supply infrastructure across the layout." },
  { title: "Parks & Greens", text: "Landscaped open spaces within the community." },
  { title: "Paved Roads", text: "Wide, well-lit internal roads throughout." },
  { title: "CCTV Surveillance", text: "Monitored common areas for added safety." },
  near,
  { title: "Community Spaces", text: "Planned clubhouse and gathering areas." },
];

export const projects: Project[] = [
  {
    slug: "laadli-govindvan",
    name: "Laadli Govindvan",
    devanagari: "लाडली गोविंदवन",
    location: "Vrindavan, Mathura, Uttar Pradesh",
    category: "Gated Residential Plots",
    image: "govindvan",
    summary:
      "A gated community of plotted residences a short drive from Vrindavan's temples, framed by palm-lined avenues and a fortified, temple-style gateway.",
    facts: ["100% gated & walled", "24x7 security", "Wide internal roads"],
    detail: {
      overviewTitle: "A Grove Named After Govardhan",
      overview: [
        "Laadli Govindvan takes its name and spirit from Govardhan — the sacred hill Krishna is said to have lifted to shelter Vrindavan. It is a gated community of plotted residences a short drive from the town's temples, framed by palm-lined avenues and a fortified, templesque entrance.",
        "Every plot here is a blank canvas within a planned, secure township — wide internal roads, landscaped greens and round-the-clock security, so you can build a home of your own on sanctified ground.",
      ],
      highlightsTitle: "Crafted for Devotion & Design",
      highlights: [
        { title: "Grand Entrance", text: "A fortified, temple-style gateway with round-the-clock manned security." },
        { title: "Wide Avenues", text: "Palm-lined internal roads designed for easy, unhurried movement." },
        { title: "Clear Title", text: "Transparent documentation and plotting, ready for home construction." },
        { title: "Landscaped Greens", text: "Parks and planted avenues woven through the layout." },
      ],
      plots: [
        { tier: "Compact", name: "Starter Plots", size: "~100 – 150 sq. yd.", text: "Ideal first plot for a devoted Vrindavan retreat or starter home." },
        { tier: "Family", name: "Classic Plots", size: "~150 – 250 sq. yd.", text: "A balanced footprint for a full family residence with a garden." },
        { tier: "Estate", name: "Premium Plots", size: "250+ sq. yd.", text: "Generous corner and park-facing plots for a landmark home." },
      ],
      plotNote:
        "Plot sizes above are indicative. For exact dimensions, corner/park-facing options, pricing and the current layout plan, please speak with our sales team.",
      lifestyle: lifestyle({ title: "Near Temples", text: "Minutes from Vrindavan's revered temple circuit." }),
      location: [
        "Close to Vrindavan's temple town and the Parikrama Marg",
        "Convenient access from the Yamuna Expressway towards Mathura",
        "Near established schools, hospitals and daily-needs markets",
        "Minutes from the Banke Bihari and ISKCON temple precincts",
      ],
      context: {
        image: "kusum-sarovar-chhatris",
        caption: "Kusum Sarovar, on the Govardhan parikrama path — the sacred landscape that gives Govindvan its name.",
        credit: "Photograph: Ashishsharmaaa / Wikimedia Commons, CC BY-SA 4.0",
      },
    },
  },
  {
    slug: "laadli-shyamavan",
    name: "Laadli Shyamavan",
    location: "Khatu Shyam, Rajasthan",
    category: "Gated Residential Plots",
    image: "shyamavan",
    summary:
      "A gated plotted township just outside the pilgrim town of Khatu Shyam, entered through a grand arched gateway and a manicured avenue.",
    facts: ["100% gated & walled", "24x7 security", "Wide internal roads"],
    detail: {
      overviewTitle: "A Home Near Khatu Shyam",
      overview: [
        "Laadli Shyamavan is a gated plotted township just outside one of India's most visited pilgrim towns — Khatu Shyam in Rajasthan. Its grand arched gateway and manicured entrance avenue set the tone for a community designed around calm, order and devotion.",
        "With millions of devotees visiting Khatu Shyamji every year, a plot here is both a tranquil residence and a doorway to one of the country's great living pilgrimages.",
      ],
      highlightsTitle: "Crafted for a Pilgrim Town",
      highlights: [
        { title: "Grand Archway", text: "A stately stone gateway with a wrought-iron entrance gate." },
        { title: "Planned Layout", text: "Wide avenues laid out around open, landscaped medians." },
        { title: "Clear Title", text: "Transparent documentation, ready for home construction." },
        { title: "Green Medians", text: "Manicured hedges and planted avenues through the township." },
      ],
      plots: [
        { tier: "Compact", name: "Starter Plots", size: "~100 – 150 sq. yd.", text: "A pilgrim-town retreat or a compact starter home." },
        { tier: "Family", name: "Classic Plots", size: "~150 – 250 sq. yd.", text: "A comfortable footprint for a full family residence." },
        { tier: "Estate", name: "Premium Plots", size: "250+ sq. yd.", text: "Larger, avenue-facing plots for a statement home." },
      ],
      plotNote:
        "Plot sizes above are indicative. For exact dimensions, facing options, pricing and the current layout plan, please speak with our sales team.",
      lifestyle: lifestyle({ title: "Near Khatu Shyamji", text: "Minutes from the Khatu Shyam temple complex." }),
      location: [
        "Minutes from the Khatu Shyamji temple complex",
        "Well connected to Jaipur and the Delhi–Jaipur corridor",
        "Near the Reengus–Khatu road and regional highway network",
        "Close to local markets, schools and pilgrim infrastructure",
      ],
      context: {
        image: "masterplan",
        caption: "A Laadli township layout, seen from above.",
        credit: "Artist's impression",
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
