export type TeamMember = {
  index: string;
  name: string;
  role: string;
  yearsLabel?: string;
  bio: string;
  image: string;
};

// Bios reproduced verbatim from the Poolcorp company information document.
export const TEAM: TeamMember[] = [
  {
    index: "01",
    name: "Gabriel Gallo",
    role: "Owner / Director",
    yearsLabel: "15+ years leading the business",
    bio:
      "Gabriel is the founder of Poolcorp and has been leading the business for over 15 years. With extensive experience in pool restoration and construction, he has built a reputation for delivering high-quality workmanship and reliable service. Gabriel’s hands-on approach and commitment to excellence are what drive the standards Poolcorp is known for today.",
    image: "/team/gabriel-gallo.png",
  },
  {
    index: "02",
    name: "Lenny Gallo",
    role: "Business Development Manager",
    bio:
      "Lenny leads business development at Poolcorp, focusing on building strong relationships and expanding opportunities across both metropolitan and regional areas. With a hands-on understanding of the industry, he works closely with clients to deliver tailored solutions and ensure a smooth experience from initial enquiry through to project completion. Lenny plays a key role in driving the continued growth of Poolcorp.",
    image: "/team/lenny-gallo.png",
  },
  {
    index: "03",
    name: "Michael Wilkins",
    role: "Senior Technician",
    bio:
      "Michael brings a wealth of experience and a sharp eye for detail to every project he works on. With a focus on precision and quality workmanship, he consistently delivers outstanding results. Michael’s professionalism and dedication make him a valuable leader within the Poolcorp team.",
    image: "/team/michael-wilkins.png",
  },
  {
    index: "04",
    name: "Aaron Stephen",
    role: "Senior Technician",
    bio:
      "Aaron is a highly reliable and skilled technician with extensive hands-on experience across a range of pool projects. His strong work ethic and ability to problem-solve on-site ensure each job runs smoothly and is completed to a high standard. Aaron is a trusted part of the Poolcorp team.",
    image: "/team/aaron-stephen.png",
  },
  {
    index: "05",
    name: "Isaac Gallo",
    role: "Senior Technician",
    bio:
      "Isaac is a key member of the Poolcorp team, bringing strong experience in pool restoration. Known for his attention to detail and efficiency on site, he takes pride in delivering high quality results on every project. Isaac plays an important role in maintaining the standard Poolcorp is known for.",
    image: "/team/isaac-gallo.png",
  },
  {
    index: "06",
    name: "Lucaz Giordano",
    role: "Junior Technician",
    bio:
      "Lucaz is a motivated and hardworking member of the Poolcorp team who is developing strong hands-on experience in the industry. With a great attitude and willingness to learn, he brings energy and reliability to every project. Lucaz is a valued part of the team and continues to grow his skills on-site.",
    image: "/team/lucaz-giordano.png",
  },
];
