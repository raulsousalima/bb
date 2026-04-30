export interface Project {
  id: string;
  slug: string;
  title: string;
  tags: string[];
  thumbnail: string;
  
  // Detail page specifics
  year?: string;
  heroImage?: string;
  overview?: {
    challenge: string;
    goal: string[];
    result: string;
    link?: string;
  };
  metadata?: {
    role: string;
    timeline: string;
    platform: string;
  };
  images?: string[];
}

export const projects: Project[] = [
  {
    id: "01",
    slug: "avon",
    title: "Avon - Virtual Experience",
    tags: ["Hybrid Experience + UI"],
    thumbnail: "/images/home/case_1.jpg",
    year: "2024",
    heroImage: "/images/projects/avon/bannerhero.png",
    overview: {
      challenge: "How can we hold a virtual experience without losing the “engagement” of in-person events? The biggest challenge was to show department managers, sales managers and the internal team, remotely, the biggest transformation Avon has undergone in its entire history in Brazil: a new brand, a new business model and a new positioning.",
      goal: [
        "For the Avon convention, we used TV1's Virtual Content Experience Platform to foster interaction and engagement among the cosmetics company's employees.",
        "The goal was to take digital experiences to the next level by building on TV1's Virtual Experience Platform. It allows everything to be done in a single window, extracting the best that the digital world has to offer: interaction and high personalization.",
        "I was responsible for ensuring the virtual experience."
      ],
      result: "We put all of this together and delivered it on four pillars: technology (augmented reality), content, interaction and scenography. All of this was supported by a robust platform that allowed for the transmission, over three days, of a hybrid experience that combined music, pampering, gamification, training and entertainment. During these three days, Avon presented the essence of the brand and a package of new features that included changes to the business model, the company structure, job titles, positioning and its identity.",
      link: "https://www.grupotv1.com.br/nossos-cases/avon"
    },
    metadata: {
      role: "Product Designer",
      timeline: "12 Weeks",
      platform: "Web & Mobile"
    },
    images: [
      "/images/projects/avon/img_1.avif",
      "/images/projects/avon/img_2.avif",
      "/images/projects/avon/img_3.avif",
      "/images/projects/avon/img_4.avif"
    ]
  },
  {
    id: "02",
    slug: "airbnb",
    title: "Airbnb",
    tags: ["Product Design"],
    thumbnail: "/images/home/case_2.jpg",
    heroImage: "/images/projects/airbnb/bannerhero.jpg",
    overview: {
      challenge: "The challenge was to create a dashboard that monitors, analyzes and displays all of the site's revenue data in a visual and easy-to-understand way, while respecting the brand's visual identity.",
      goal: [
        "The biggest challenge was to bring all the data together on a single page, identifying the best way to demonstrate each piece of data visually. I needed to understand where tables would be needed and where graphs and numbers would need to be."
      ],
      result: "Immediate approval from the contracting client, an agency, however as it was outsourced work I no longer had access to how it was used internally."
    },
    metadata: {
      role: "Product Design",
      timeline: "2 Days",
      platform: "Dashboard"
    },
    images: [
      "/images/projects/airbnb/img_1.avif",
      "/images/projects/airbnb/img_2.avif"
    ]
  },
  {
    id: "03",
    slug: "decathlon",
    title: "Decathlon",
    tags: ["E-commerce + UI"],
    thumbnail: "/images/home/case_3.jpg",
  },
  {
    id: "04",
    slug: "data-dashboard",
    title: "Data Intelligence Dashboard",
    tags: ["UX Research + Data"],
    thumbnail: "/images/home/case_4.jpg",
  },
  {
    id: "05",
    slug: "smart-retail",
    title: "Smart Retail App",
    tags: ["Mobile + AI"],
    thumbnail: "/images/home/case_5.jpg",
  },
  {
    id: "06",
    slug: "fintech-system",
    title: "Fintech Design System",
    tags: ["Design System"],
    thumbnail: "/images/home/case_6.jpg",
  }
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(currentSlug: string): Project {
  const currentIndex = projects.findIndex((p) => p.slug === currentSlug);
  if (currentIndex === -1 || currentIndex === projects.length - 1) {
    return projects[0]; // Loop back to the first project
  }
  return projects[currentIndex + 1];
}
