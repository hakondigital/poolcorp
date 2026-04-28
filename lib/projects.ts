export type CaseStudy = {
  index: string;
  slug: string;
  title: string;
  facility: string;
  duration: string;
  scope: string;
  category: string;
  /** Original heading from the company document. */
  heading: string;
  /** Body paragraphs reproduced verbatim from the Poolcorp company document. */
  body: string[];
  hero: string;
  gallery: string[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    index: "01",
    slug: "bathurst",
    title: "Bathurst Aquatic Centre",
    facility: "Bathurst, NSW",
    duration: "3 days",
    scope: "Surface preparation & repaint",
    category: "Remediation",
    heading: "Bathurst Aquatic Centre Project",
    body: [
      "Poolcorp recently completed a full surface preparation and repaint of the main pool at Bathurst Aquatic Centre. Our team sanded back the entire pool surface and applied a fresh high-quality coating, completing the entire project in just three days.",
      "This project is a great example of Poolcorp’s ability to deliver efficient turnaround times without compromising on workmanship or finish quality. Working on large-scale aquatic facilities requires careful planning, experienced trades, and a strong team to ensure the pool is returned to operation as quickly as possible.",
      "Although Poolcorp is based in Sydney, we regularly undertake projects in regional areas and interstate, providing the same high standard of remedial pool construction and resurfacing services wherever the job takes us.",
      "The Bathurst Aquatic Centre project highlights our commitment to reliability, speed, and professional results for councils, aquatic centres, and commercial pool facilities.",
    ],
    hero: "/projects/bathurst/06-finished.jpg",
    gallery: [
      "/projects/bathurst/01-empty-pool.jpg",
      "/projects/bathurst/02-paint-cans.jpg",
      "/projects/bathurst/03-masking.jpg",
      "/projects/bathurst/04-painters.jpg",
      "/projects/bathurst/05-pool-closed.jpg",
      "/projects/bathurst/06-finished.jpg",
    ],
  },
  {
    index: "02",
    slug: "kuringgai",
    title: "Ku-Ring-Gai Aquatic Centre",
    facility: "Ku-ring-gai, NSW",
    duration: "3 days",
    scope: "Children’s pool silicone joint replacement",
    category: "Waterproofing",
    heading: "Ku-Ring-Gai Aquatic centre",
    body: [
      "Poolcorp recently completed specialised remedial works at the Ku-ring-gai Fitness and Aquatic Centre, carrying out the replacement of all silicone joints throughout the children’s pool.",
      "Our team mobilised a full crew on site to ensure the works were completed efficiently and to the highest standard, with the entire scope delivered within just three days. The project highlights Poolcorp’s ability to execute detailed waterproofing and joint sealing works quickly while maintaining quality across high-use aquatic facilities.",
      "The client was extremely pleased with the final outcome, and the upgraded joints now provide improved durability and long term performance for the facility’s swimmers.",
    ],
    hero: "/projects/kuringgai/04-finished-bench.jpg",
    gallery: [
      "/projects/kuringgai/01-drained-pool.jpg",
      "/projects/kuringgai/02-joint-work.jpg",
      "/projects/kuringgai/03-silicone-gun.jpg",
      "/projects/kuringgai/04-finished-bench.jpg",
      "/projects/kuringgai/05-finished-floor.jpg",
      "/projects/kuringgai/06-tile-detail.jpg",
    ],
  },
  {
    index: "03",
    slug: "castle-hill",
    title: "Castle Hill Aquatic Centre",
    facility: "Castle Hill, NSW",
    duration: "1 week",
    scope: "Balance tank & pool trough waterproofing",
    category: "Structural Waterproofing",
    heading: "Castle Hill Aquatic centre",
    body: [
      "Poolcorp recently completed specialised waterproofing works to the balance tank servicing the recovery pools, along with the waterproofing of all associated pool troughs at Castle Hill Fitness and Aquatic Centre.",
      "Our team began by thoroughly cleaning and preparing all surfaces, ensuring previous waterproofing materials were fully removed and the substrate was properly prepared for long-term adhesion. We then applied a multi-layer waterproofing system across the balance tank and trough areas to deliver a durable, high-quality finish designed for ongoing performance in a demanding aquatic environment.",
      "Works were completed efficiently within one week, with our team working inside the balance tank and surrounding service areas to ensure all repairs met Poolcorp’s quality standards. The project reflects our capability to carry out detailed remedial waterproofing works safely, quickly, and to a high professional standard across operational aquatic facilities.",
    ],
    hero: "/projects/castlehill/02-recovery-pool.jpg",
    gallery: [
      "/projects/castlehill/01-trough-prep.jpg",
      "/projects/castlehill/02-recovery-pool.jpg",
      "/projects/castlehill/03-trough-rebuilt.jpg",
      "/projects/castlehill/04-hazmat-entry.jpg",
      "/projects/castlehill/05-trough-mid.jpg",
      "/projects/castlehill/06-near-completion.jpg",
    ],
  },
  {
    index: "04",
    slug: "sydney-olympic",
    title: "Sydney Olympic Park Aquatic Centre",
    facility: "Sydney Olympic Park, NSW",
    duration: "2 nights (overnight)",
    scope: "Plant room butterfly valve replacement",
    category: "Mechanical Upgrade",
    heading: "Sydney Olympic Pool Aquatic centre",
    body: [
      "Poolcorp recently completed specialised mechanical upgrade works within the main Olympic pool plant room at Sydney Olympic Park Aquatic Centre, involving the full replacement of ageing butterfly valves that had been in service for over 20 years.",
      "Due to signs of corrosion and wear on the existing valves, a complete changeover was required to restore reliability and maintain the performance of the pool’s circulation system. The project involved the installation of scaffolding supplied by our team, along with careful planning and execution to safely remove the original components without impacting surrounding infrastructure.",
      "To minimise disruption to the facility’s operations, the works were carried out overnight across two nights, allowing the Olympic pool to remain fully operational during the day. This flexible scheduling ensured the upgrade could be completed efficiently while supporting the centre’s ongoing public use.",
      "Our technicians completed a full valve replacement, including new sealing rings, installing brand-new butterfly valves and commissioning the system with zero leaks. The result is a fully sealed and reliable valve setup supporting the continued performance of one of Australia’s premier aquatic facilities.",
    ],
    hero: "/projects/sydneyolympic/04-new-valves-installed.jpg",
    gallery: [
      "/projects/sydneyolympic/01-old-valve-closeup.jpg",
      "/projects/sydneyolympic/02-plant-room-before.jpg",
      "/projects/sydneyolympic/03-new-valves-floor.jpg",
      "/projects/sydneyolympic/04-new-valves-installed.jpg",
    ],
  },
];

// Aquatic centre partners reproduced from the Poolcorp company document.
export const PARTNERS = [
  "Sydney Olympic Aquatic Centre",
  "Ku-Ring-Gai Aquatic Centre",
  "Druymone Aquatic Centre",
  "Cabarita Aquatic Centre",
];
