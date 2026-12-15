// Editorial content. Business facts (testimonials, amenities, values, jobs)
// are carried over from the existing laadligroup.com website.
import type { ImageName } from "@/components/Picture";

export const amenities: { name: string; image: ImageName; line: string }[] = [
  { name: "Gaushala", image: "amenity-gaushala", line: "A shelter for cows, kept in the spirit of seva that Braj has always known." },
  { name: "Meditation Center", image: "amenity-meditation", line: "Quiet, open space set aside for stillness, breath and morning light." },
  { name: "Mini Golf Course", image: "amenity-golf", line: "Rolling greens for an unhurried round, a few steps from home." },
  { name: "Resort", image: "amenity-resort", line: "Leisure and hospitality within the community, for family and guests." },
  { name: "Open Gym", image: "amenity-gym", line: "Outdoor fitness under the trees, for every age in the family." },
  { name: "Swimming Pool", image: "amenity-pool", line: "Clear water and open sky, for laps in the morning and calm in the evening." },
];

// Genuine testimonials as published on the existing website.
export const testimonials = [
  { quote: "Buying at Laadli Govindvan felt less like a transaction and more like coming home. The devotion in every detail is real.", name: "Ms. Seema Khurana", project: "Laadli Govindvan" },
  { quote: "From the first site visit to handover, the team was transparent and genuinely caring. Our family couldn't be happier.", name: "Mr. Sunny Kapoor", project: "Laadli Heights" },
  { quote: "The location, the peace, the quality of construction — everything exceeded what we were promised. Truly a sacred space.", name: "Mr. Rajan Mehta", project: "Laadli Govindvan" },
  { quote: "I've invested in property before, but never with a builder this attentive. The amenities alone make it worth every rupee.", name: "Mrs. Anita Sharma", project: "Laadli Heights" },
  { quote: "Living so close to Vrindavan's spiritual heart, in a home built with such care, has been a blessing for my parents.", name: "Mr. Vikram Singh", project: "Laadli Govindvan" },
  { quote: "What stood out was the honesty. No hidden costs, no delays — just a beautiful home delivered exactly as shown.", name: "Ms. Priya Nair", project: "Laadli Heights" },
  { quote: "A rare mix of modern comfort and devotional calm. My family finally has the sanctuary we always dreamed of.", name: "Mr. Arun Gupta", project: "Laadli Govindvan" },
];

export const values = [
  { letter: "C", title: "Customer Delight", text: "At Laadli, we create warm, transparent and truly differentiated experiences for every family that trusts us with their home." },
  { letter: "O", title: "Ownership", text: "We take ownership of business goals and collaborate with the organisation's best interests at heart." },
  { letter: "R", title: "Result Orientation", text: "We act with focus and deliver results consistently — on quality, on timelines and on every promise we make." },
  { letter: "E", title: "Empowerment", text: "We help our people reach their full potential through trust, active development and mentoring." },
  { letter: "E", title: "Ethics", text: "We work with honesty and full compliance to build an ethical, respectful work environment." },
];

export const stories: { title: string; text: string; href: string; image: ImageName; tag: string }[] = [
  { title: "Careers at Laadli", tag: "Company", text: "Join a purpose-driven team building sacred, thoughtfully crafted spaces in Vrindavan — where growth is rooted in devotion and care.", href: "/careers/", image: "careers-team" },
  { title: "Media Hub", tag: "News & Media", text: "Your go-to source for the latest updates, launches, and announcements from across the Laadli Group.", href: "/news-media/#media-hub", image: "media-hub" },
  { title: "Laadli Blog", tag: "Journal", text: "Insights, stories, and perspectives on sacred living, real estate, and life in Vrindavan.", href: "/news-media/#blog", image: "blog" },
];

export type Job = {
  title: string; dept: string; location: string[]; experience: string; salary: string; type: string;
  summary: string; duties: string[]; needs: string[];
};

/* EDIT OPENINGS HERE. Add, remove or change roles; filters and counts update
   automatically. An empty list shows the "no openings" message. */
export const jobs: Job[] = [
  {
    title: "Relationship Manager", dept: "Sales", location: ["Noida"], experience: "5–6 years", salary: "Based on interview", type: "Full-time",
    summary: "Build and manage relationships with home buyers and investors, guiding them from first enquiry to booking.",
    duties: ["Engage with prospective buyers and understand their requirements", "Present Laadli projects and arrange site visits", "Follow up on leads and convert them into bookings", "Maintain long-term relationships with customers"],
    needs: ["5–6 years of experience with a real estate developer firm", "Based in or willing to work from Noida", "Salary will be decided based on the interview"],
  },
  {
    title: "Pre-Sales Executive", dept: "Sales", location: ["Noida", "Vrindavan"], experience: "Sales experience", salary: "₹25,000 – ₹30,000 / month", type: "Full-time",
    summary: "Be the first point of contact for interested buyers, qualifying enquiries and setting up site visits for the sales team.",
    duties: ["Call and follow up on enquiries from campaigns and walk-ins", "Share project details and answer buyer questions", "Qualify leads and schedule site visits", "Keep lead records updated"],
    needs: ["Experience in sales", "Confident, well-groomed and presentable", "Good communication skills"],
  },
  {
    title: "Marketing Executive (Field)", dept: "Marketing", location: ["Vrindavan"], experience: "Real estate experience", salary: "₹20,000 – ₹25,000 / month", type: "Full-time",
    summary: "Promote Laadli projects on the ground through door-to-door and local field marketing.",
    duties: ["Carry out door-to-door marketing in assigned areas", "Distribute project information and generate leads", "Represent Laadli at local events and activations", "Report daily field activity and leads collected"],
    needs: ["Experience in real estate", "Own bike is mandatory", "Comfortable with door-to-door field marketing"],
  },
];

export const experienceOptions = ["No experience", "Less than 1 year", "1–3 years", "3–5 years", "5–8 years", "8+ years"];

// Places of Braj. Descriptions are limited to widely documented facts.
export const places: { name: string; where: string; image: ImageName; text: string; credit: string }[] = [
  {
    name: "Shri Banke Bihari Ji", where: "Vrindavan", image: "phool-bangla",
    text: "Among the most beloved temples of Vrindavan, home to Shri Krishna as Banke Bihari. Devotees fill its lanes from early morning, carrying flowers for darshan. Pictured: a phool bangla, the temple's summer decoration of fresh flowers.",
    credit: "Aliva Sahoo / Wikimedia Commons, CC BY-SA 3.0",
  },
  {
    name: "Prem Mandir", where: "Vrindavan", image: "prem-mandir",
    text: "A temple of white marble dedicated to Shri Radha Krishna, established by Jagadguru Shri Kripalu Ji Maharaj and opened to devotees in 2012.",
    credit: "Vijayanrajapuram / Wikimedia Commons, CC BY-SA 4.0",
  },
  {
    name: "The Yamuna at Keshi Ghat", where: "Vrindavan", image: "keshi-ghat",
    text: "The sandstone ghat where Vrindavan meets the Yamuna. Each evening the river is honoured here with lamps and aarti.",
    credit: "Aliva Sahoo / Wikimedia Commons, CC BY-SA 3.0",
  },
  {
    name: "Shri Krishna Janmasthan", where: "Mathura", image: "janmasthan-mathura",
    text: "The temple complex in Mathura revered as the birthplace of Shri Krishna, a short drive from Vrindavan.",
    credit: "Diego Delso / Wikimedia Commons, CC BY-SA 3.0",
  },
  {
    name: "Shri Radha Rani Temple", where: "Barsana", image: "radharani-temple-barsana",
    text: "On a hill above Barsana, the town revered as the home of Shri Radha Rani, stands the temple devotees lovingly call Shriji Mandir.",
    credit: "Kridha20 / Wikimedia Commons, CC BY-SA 4.0",
  },
  {
    name: "Kusum Sarovar", where: "Govardhan", image: "kusum-sarovar-chhatris",
    text: "Sandstone pavilions beside a sacred reservoir on the Govardhan parikrama path, still and golden at first light.",
    credit: "Ashishsharmaaa / Wikimedia Commons, CC BY-SA 4.0",
  },
];
