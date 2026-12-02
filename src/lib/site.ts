export const locationUrl = "https://maps.app.goo.gl/ba3wXxF43EkhN5uk6?g_st=ac";

// Owner-supplied phone numbers and email; working hours are still a placeholder.
export const contact = {
  phones: ["+91 95813 11155", "+91 95814 11155"],
  email: "sales@shreeramarmc.com",
  hours: "Mon – Sat, 8:00 AM – 7:00 PM",
  gst: "36AEVFS4408K1ZD",
};

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
export const mailHref = `mailto:${contact.email}`;

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Products", to: "/products" },
  { label: "Why Us", to: "/why-us" },
  { label: "Projects", to: "/projects" },
  { label: "Contact Us", to: "/contact" },
] as const;

export const grades = [
  { name: "M10 – M15", use: "PCC, levelling courses, flooring base and non-structural work." },
  { name: "M20 – M25", use: "Residential slabs, beams, columns, footings and RCC work." },
  { name: "M30 – M35", use: "Commercial buildings, heavy slabs, pavements and industrial floors." },
  { name: "M40", use: "Our highest standard grade — heavily loaded columns, beams and demanding structural work." },
  { name: "Customised", use: "Grades and mixes made to your engineer's specification, for work the standard grades do not cover." },
];

// From the owner's quotation sheet. Quantities are kg per cubic metre of concrete; prices are deliberately left out.
export const mixGrades = ["M-10", "M-15", "M-20", "M-25", "M-30"] as const;
export const mixDesign = [
  { material: "Cement (OPC 53)", values: ["140", "200", "250", "280", "320"] },
  { material: "Fly ash", values: ["90", "90", "80", "70", "80"] },
  { material: "20 mm aggregate", values: ["720", "695", "675", "670", "668"] },
  { material: "10 mm aggregate", values: ["465", "445", "438", "452", "452"] },
  { material: "M-sand", values: ["835", "818", "775", "755", "715"] },
  { material: "Water", values: ["144", "152", "158", "160", "165"] },
  { material: "Admixture", values: ["0.8", "1.2", "1.4", "1.65", "1.95"] },
  { material: "Water / cement ratio", values: ["0.53", "0.52", "0.48", "0.46", "0.43"] },
  { material: "Density", values: ["2394", "2400", "2376", "2387", "2400"] },
  { material: "7-day strength (N/mm²)", values: ["7", "11", "17", "21", "25"] },
  { material: "28-day strength (N/mm²)", values: ["13", "20", "27", "31.5", "36"] },
];
export const supplyTerms = [
  "Confirm your concrete schedule one day before the pour.",
  "Concrete is supplied on all working days.",
  "A pump for pours below 24 cubic metres is charged separately.",
];

export const services = [
  { title: "Concrete Pumping", text: "Our pumps place concrete exactly where it is needed — upper floors, deep foundations and hard-to-reach corners of the site. Pumping is faster and cleaner than moving concrete by hand, and it keeps the pour continuous so the structure sets as one solid piece." },
  { title: "Dispatch Services", text: "Our dispatch team plans every delivery around your pour. Trucks leave the plant in the right order and at the right gap, so concrete reaches your site fresh, your crew is never left waiting, and large pours carry on without a break." },
  { title: "Mix Consultation", text: "Not sure which mix suits your work? Our team studies your structure, site conditions and schedule, then recommends the right grade and mix. You get straightforward advice before you order, and guidance on placing and curing afterwards." },
  { title: "Customised Grades", text: "Beyond our standard M10 to M40 range, we design and supply customised grades to your engineer's specification — adjusted for strength, workability, setting time or durability, and tested before they leave the plant." },
];

export const specialties = [
  { title: "Self-Compacting Concrete", text: "Flows into dense rebar and complex forms without vibration." },
  { title: "Pump Mix Concrete", text: "Designed for smooth pumping to upper floors and long distances." },
  { title: "Waterproof Concrete", text: "Admixture-enhanced mixes for basements, tanks and roofs." },
  { title: "Fibre Reinforced Concrete", text: "Improved crack resistance for floors and pavements." },
  { title: "Early Strength Concrete", text: "Faster de-shuttering to keep tight schedules on track." },
  { title: "Light Weight Concrete", text: "Lower dead load for fillings, partitions and roof slopes." },
];

export const stats = [
  { value: "M10–M40", label: "Concrete grades" },
  { value: "100%", label: "Batch-tested mixes" },
  { value: "On-time", label: "Planned deliveries" },
  { value: "24×7", label: "Site support on request" },
];

export function pageHead(title: string, description: string) {
  const full = `${title} | Shree Rama Ready Mix Concrete`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

