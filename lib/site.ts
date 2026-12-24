// Single source of truth for company details. All values are taken from
// the existing laadligroup.com website — do not edit without verification.
export const site = {
  name: "Laadli Group",
  legalName: "Laadli Infra Private Limited",
  tagline: "Where Dreams Come Home",
  url: "https://www.laadligroup.com",
  description:
    "Laadli Group creates thoughtfully planned homes and communities in Vrindavan, the sacred land of Shri Radha Krishna, where devotion, comfort and modern living come together.",
  phone: { display: "+91 703-703-0598", href: "tel:+917037030598" },
  whatsapp: "https://wa.me/917037030598",
  hours: "Mon – Sat: 10:00 AM – 7:00 PM",
  email: {
    sales: "sales@laadligroup.in",
    info: "info@laadligroup.com",
    careers: "hr@laadligroup.com",
    hr: "hr@laadligroup.com",
  },
  hrPhone: { display: "+91 8247-361-928", href: "tel:+918247361928" },
  // Enquiry forms post here (same handler as the existing website).
  formEndpoint: "https://formsubmit.co/ajax/info@laadligroup.com",
  offices: {
    corporate: {
      title: "Corporate Office",
      lines: ["Laadli Group Infra Pvt. Ltd.,", "Near Omaxe Eternity,", "Vrindavan, Uttar Pradesh – 281121"],
      map: "https://maps.app.goo.gl/hM65YTwyVA24okzZ6",
      embed: "https://maps.google.com/maps?q=27.5724625,77.6505469&z=16&output=embed",
    },
    noida: {
      title: "Noida Office",
      lines: ["2B, Tapasya Corp Heights,", "Noida–Greater Noida Expressway, Sector 126,", "Noida, Uttar Pradesh – 201313"],
      map: "https://www.google.com/maps/search/?api=1&query=Tapasya+Corp+Heights+Sector+126+Noida+201313",
      embed: "https://maps.google.com/maps?q=Tapasya+Corp+Heights,+Sector+126,+Noida+201313&z=16&output=embed",
    },
  },
  social: {
    instagram: "https://www.instagram.com/laadligroup.in/",
    facebook: "https://www.facebook.com/laadligroup.in",
    linkedin: "https://www.linkedin.com/company/laadligroup/",
  },
} as const;

export const nav = [
  { label: "Home", href: "/", image: "radha-krishna" },
  { label: "Our Story", href: "/about/", image: "keshi-ghat" },
  { label: "Our Projects", href: "/projects/", image: "govindvan" },
  { label: "Shri Radha Rani Ji", href: "/shri-radha/", image: "radharani-temple-barsana" },
  { label: "Vrindavan", href: "/vrindavan/", image: "keshi-ghat" },
  { label: "Life at Laadli", href: "/life-at-laadli/", image: "amenity-meditation" },
  { label: "News & Media", href: "/news-media/", image: "media-hub" },
  { label: "Leadership", href: "/leadership/", image: "madan-mohan-temple" },
  { label: "Director’s Message", href: "/directors-message/", image: "yamuna-dusk" },
  { label: "Why Trust Us", href: "/why-trust-us/", image: "gv-family-walk" },
  { label: "Careers", href: "/careers/", image: "careers-team" },
  { label: "Investors", href: "/investors/", image: "township-aerial" },
  { label: "Contact", href: "/contact/", image: "vishram-ghat" },
] as const;

export const stats = [
  { value: 5, suffix: "+", label: "Projects Delivered" },
  { value: 1200, suffix: "+", label: "Happy Families" },
  { value: 75, suffix: "+", label: "Team Members" },
  { value: 50, suffix: "+", label: "Acres Developed" },
  { value: 10, suffix: "+", label: "Acres Under Construction" },
] as const;
